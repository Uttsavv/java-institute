/**
 * Audio player service using HTMLAudioElement for streaming.
 *
 * Uses WebAudioFader (MediaElementAudioSourceNode) for click-free fades and
 * AudioPreloader for bounded LRU HTTP cache warming.
 */
import { Context, Effect, Layer, type Stream, SubscriptionRef } from "effect"
import { WebAudioFader } from "./audio-player/fader"
import { AudioPreloader, buildAudioUrl, toPlayableUrl, warmPlayableUrl } from "./audio-player/preloader"

// =============================================================================
// Types
// =============================================================================

export type PlaybackState = "idle" | "loading" | "playing" | "paused" | "finished" | "unavailable"
export type PlaybackRate = 0.5 | 0.75 | 1 | 1.25 | 1.5 | 2 | 2.5 | 3

export const PLAYBACK_RATES: PlaybackRate[] = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]

export interface AudioPlayerState {
	playbackState: PlaybackState
	duration: number
	currentTime: number
	/** Which section this audio belongs to (section ids repeat across chapters: prefer loadedKey) */
	loadedSectionId: string | null
	/** `${chapter}/${sectionId}` of the loaded (or loading) audio, see audioKey() */
	loadedKey: string | null
}

/** Identity of a section's narration audio. Section ids repeat across chapters, so the chapter is part of it. */
export const audioKey = (chapter: string, sectionId: string): string => `${chapter}/${sectionId}`

export interface LoadSectionOptions {
	/** Start playing as soon as the new audio is attached (explicit user action, e.g. Continue). */
	readonly autoplay?: boolean | undefined
}

const INITIAL_STATE: AudioPlayerState = {
	playbackState: "idle",
	duration: 0,
	currentTime: 0,
	loadedSectionId: null,
	loadedKey: null,
}

/** HTMLMediaElement.HAVE_METADATA (inlined: the constant isn't available outside the DOM, e.g. in tests). */
const HAVE_METADATA = 1

const clampTime = (timeSec: number, duration: number | null) => {
	if (!duration || !Number.isFinite(duration) || duration <= 0) return Math.max(0, timeSec)
	return Math.max(0, Math.min(timeSec, duration))
}

// =============================================================================
// Service
// =============================================================================

export declare namespace AudioPlayer {
	export interface Service {
		readonly changes: Stream.Stream<AudioPlayerState>
		readonly stateRef: SubscriptionRef.SubscriptionRef<AudioPlayerState>
		readonly get: Effect.Effect<AudioPlayerState>
		readonly loadSection: (
			sectionId: string,
			chapter: string,
			audioFile: string | undefined,
			options?: LoadSectionOptions,
		) => Effect.Effect<void>
		/** Detach any audio and forget pending actions (leaving a chapter). */
		readonly unload: () => Effect.Effect<void>
		readonly preload: (chapter: string, audioFile: string) => Effect.Effect<void>
		readonly play: () => Effect.Effect<void>
		readonly pause: () => Effect.Effect<void>
		readonly toggle: () => Effect.Effect<void>
		readonly restart: () => Effect.Effect<void>
		readonly seekTo: (timeSec: number) => Effect.Effect<void>
		readonly seekBy: (deltaSec: number) => Effect.Effect<void>
		readonly setPlaybackRate: (rate: PlaybackRate) => Effect.Effect<void>
		readonly setVolume: (volume: number) => Effect.Effect<void>
	}

	export interface Options {
		/** Maps an audio URL to what the element plays (plain URL, or a blob: URL on the artifact host). */
		readonly toPlayableUrl?: ((url: string) => string | Promise<string>) | undefined
		/** Warms whatever cache toPlayableUrl reads (null when it has none: then the HTTP cache is warmed). */
		readonly warmPlayableUrl?: ((url: string) => Promise<void> | null) | undefined
	}
}

const make = (options: AudioPlayer.Options = {}) =>
	Effect.gen(function* () {
		const resolvePlayable = options.toPlayableUrl ?? toPlayableUrl
		const warmPlayable = options.warmPlayableUrl ?? warmPlayableUrl
		const stateRef = yield* SubscriptionRef.make<AudioPlayerState>(INITIAL_STATE)

		if (typeof window === "undefined") {
			return AudioPlayer.of({
				changes: SubscriptionRef.changes(stateRef),
				stateRef,
				get: SubscriptionRef.get(stateRef),
				loadSection: () => Effect.void,
				unload: () => Effect.void,
				preload: () => Effect.void,
				play: () => Effect.void,
				pause: () => Effect.void,
				toggle: () => Effect.void,
				restart: () => Effect.void,
				seekTo: () => Effect.void,
				seekBy: () => Effect.void,
				setPlaybackRate: () => Effect.void,
				setVolume: () => Effect.void,
			})
		}

		const context = yield* Effect.context<never>()
		const runSync = Effect.runSyncWith(context)
		const runFork = Effect.runForkWith(context)

		const fader = new WebAudioFader()
		const preloader = new AudioPreloader()

		const element = new Audio()
		element.preload = "auto"
		element.crossOrigin = "anonymous"
		element.setAttribute("playsinline", "true")
		fader.attach(element)

		let currentRate: PlaybackRate = 1
		/** Bumped by every load/unload: identifies the audio the state describes. */
		let loadSequence = 0
		/** loadSequence value whose src is attached to the element (null: nothing current attached). */
		let attachedLoadId: number | null = null
		/** Audio URL attached for attachedLoadId (set only after a successful attach). */
		let currentUrl: string | null = null
		/** Audio URL being resolved (blob fetch) for loadSequence. */
		let loadingUrl: string | null = null
		let rafId: number | null = null
		let lastPlaybackState: PlaybackState = "idle"
		/** Actions requested before the current load's audio was attached; only valid for pending.loadId. */
		const pending = {
			loadId: 0,
			play: false,
			seekTime: null as number | null,
		}

		const isAttached = () => attachedLoadId !== null && attachedLoadId === loadSequence

		const getCurrentTime = (): number => element.currentTime ?? 0

		const setPending = (next: Partial<Omit<typeof pending, "loadId">>) => {
			if (pending.loadId !== loadSequence) {
				pending.loadId = loadSequence
				pending.play = false
				pending.seekTime = null
			}
			Object.assign(pending, next)
		}

		const clearPendingPlay = () => {
			pending.play = false
		}

		const clearPendingSeek = () => {
			pending.seekTime = null
		}

		const updateState = (f: (s: AudioPlayerState) => AudioPlayerState) =>
			SubscriptionRef.update(stateRef, (s) => {
				const next = f(s)
				lastPlaybackState = next.playbackState
				return next
			})

		const updateCurrentTime = () => {
			if (!isAttached()) return
			runSync(
				updateState((s) => ({
					...s,
					currentTime: getCurrentTime(),
				})),
			)
		}

		const startRaf = () => {
			if (rafId !== null) return
			const loop = () => {
				updateCurrentTime()
				rafId = requestAnimationFrame(loop)
			}
			rafId = requestAnimationFrame(loop)
		}

		const stopRaf = () => {
			if (rafId === null) return
			cancelAnimationFrame(rafId)
			rafId = null
		}

		const markPendingSeek = (timeSec: number) => {
			setPending({ seekTime: timeSec })
		}

		const seekBaseTime = () =>
			pending.seekTime !== null && pending.loadId === loadSequence ? pending.seekTime : getCurrentTime()

		const tryApplyPendingSeek = () => {
			if (pending.seekTime === null || pending.loadId !== loadSequence) return
			if (!isAttached() || element.readyState < HAVE_METADATA) return

			const duration = Number.isFinite(element.duration) ? element.duration : null
			const target = clampTime(pending.seekTime, duration)

			try {
				element.currentTime = target
				clearPendingSeek()
			} catch {
				// Keep pending until media is ready to accept seeks.
			}
		}

		/** Stop and drop whatever the element holds, so nothing of a previous section/chapter can play. */
		const detachMedia = () => {
			stopRaf()
			fader.reset()
			attachedLoadId = null
			currentUrl = null
			if (!element.paused) element.pause()
			if (element.hasAttribute("src")) {
				element.removeAttribute("src")
				element.load()
			}
		}

		// -----------------------------------------------------------------------
		// DOM Event Listeners (cleaned up via Effect.addFinalizer)
		//
		// One element serves every section, so events queued for a previous source can arrive after a
		// new load started. Each handler checks that the element really is in the state the event claims
		// for the current load before touching the state.
		// -----------------------------------------------------------------------

		const listeners: Array<readonly [string, EventListener]> = []
		const on = (event: string, listener: EventListener) => {
			element.addEventListener(event, listener)
			listeners.push([event, listener])
		}

		on("loadedmetadata", () => {
			if (!isAttached() || element.readyState < HAVE_METADATA) return
			const duration = Number.isFinite(element.duration) ? element.duration : 0
			tryApplyPendingSeek()
			runSync(
				updateState((s) => ({
					...s,
					duration,
					currentTime: getCurrentTime(),
					playbackState: s.playbackState === "loading" ? "idle" : s.playbackState,
				})),
			)
		})

		on("playing", () => {
			if (!isAttached() || element.paused) return
			runSync(
				updateState((s) => ({
					...s,
					playbackState: "playing",
					currentTime: getCurrentTime(),
				})),
			)
			startRaf()
		})

		on("pause", () => {
			if (!isAttached() || !element.paused || element.ended) return
			if (lastPlaybackState === "loading") return
			runSync(
				updateState((s) => ({
					...s,
					playbackState: s.playbackState === "idle" ? "idle" : "paused",
					currentTime: getCurrentTime(),
				})),
			)
			stopRaf()
		})

		const onReady = () => {
			if (isAttached()) tryApplyPendingSeek()
		}
		on("loadeddata", onReady)
		on("canplay", onReady)
		on("progress", onReady)

		on("ended", () => {
			if (!isAttached() || !element.ended) return
			runSync(
				updateState((s) => ({
					...s,
					playbackState: "finished",
					currentTime: getCurrentTime(),
				})),
			)
			stopRaf()
		})

		on("error", () => {
			if (!isAttached() || !element.error || !element.hasAttribute("src")) return
			clearPendingPlay()
			clearPendingSeek()
			runSync(
				updateState((s) => ({
					...s,
					playbackState: "unavailable",
					duration: 0,
					currentTime: 0,
				})),
			)
			stopRaf()
		})

		yield* Effect.addFinalizer(() =>
			Effect.sync(() => {
				stopRaf()
				for (const [event, listener] of listeners) {
					element.removeEventListener(event, listener)
				}
				listeners.length = 0
				loadSequence += 1
				element.pause()
				element.removeAttribute("src")
				fader.dispose()
				preloader.clear()
			}),
		)

		// -----------------------------------------------------------------------
		// Transport operations
		// -----------------------------------------------------------------------

		const play = Effect.fn("AudioPlayer.play")(function* () {
			fader.attach(element)
			const state = yield* SubscriptionRef.get(stateRef)
			if (state.playbackState === "unavailable") return

			if (!isAttached()) {
				// The current section's audio is still being fetched: start it once attached.
				setPending({ play: true })
				return
			}

			clearPendingPlay()
			const loadId = loadSequence
			// Call element.play() synchronously (no await before it) so it stays inside the user gesture.
			fader.resumeNow()
			const fadeToken = fader.preparePlay()
			// playbackRate is set in loadSection() - don't set again here (triggers Safari pause bug)
			let playPromise: Promise<void>
			try {
				playPromise = element.play()
			} catch (error) {
				playPromise = Promise.reject(error)
			}

			yield* Effect.tryPromise(() => playPromise).pipe(
				Effect.matchEffect({
					onFailure: () =>
						Effect.gen(function* () {
							fader.cancelPlayFade(fadeToken)
							// A newer load/pause owns the state now; otherwise (e.g. NotAllowedError) show Play again.
							if (loadId !== loadSequence || !isAttached()) return
							yield* updateState((s) => (s.playbackState === "playing" ? { ...s, playbackState: "paused" } : s))
						}),
					onSuccess: () =>
						Effect.gen(function* () {
							fader.fadeInPlay(fadeToken)
							if (loadId !== loadSequence || element.paused) return
							yield* updateState((s) => ({ ...s, playbackState: "playing" }))
							startRaf()
						}),
				}),
			)
		})

		const pause = Effect.fn("AudioPlayer.pause")(function* () {
			clearPendingPlay()
			fader.attach(element)
			if (!isAttached()) return
			fader.fadePause(element)
			yield* updateState((s) =>
				s.playbackState === "playing" || s.playbackState === "finished"
					? { ...s, playbackState: s.playbackState === "finished" ? "finished" : "paused" }
					: s,
			)
		})

		/** Attach the resolved source for loadId. Returns false when a newer load/unload superseded it. */
		const attach = (loadId: number, url: string, playable: string): boolean => {
			if (loadId !== loadSequence) return false
			loadingUrl = null
			element.src = playable
			element.preload = "auto"
			element.playbackRate = currentRate
			element.load()
			attachedLoadId = loadId
			currentUrl = url
			return true
		}

		/** After attach: run a play requested while the audio was being fetched. */
		const takePendingPlay = (loadId: number) => {
			if (loadId !== loadSequence || pending.loadId !== loadId || !pending.play) return false
			clearPendingPlay()
			return true
		}

		const seekTo = Effect.fn("AudioPlayer.seekTo")(function* (timeSec: number) {
			fader.attach(element)
			const duration = isAttached() && Number.isFinite(element.duration) ? element.duration : null
			const nextTime = clampTime(timeSec, duration)

			if (!isAttached() || element.readyState < HAVE_METADATA) {
				markPendingSeek(nextTime)
				return
			}

			try {
				fader.fadeSeek(element, nextTime, () => markPendingSeek(nextTime))
			} catch {
				markPendingSeek(nextTime)
				return
			}

			const state = yield* SubscriptionRef.get(stateRef)
			if (state.playbackState === "finished" && duration !== null && nextTime < duration) {
				yield* updateState((s) => ({
					...s,
					playbackState: "paused",
					currentTime: nextTime,
				}))
			} else {
				yield* updateState((s) => ({
					...s,
					currentTime: nextTime,
				}))
			}
		})

		const unload = Effect.fn("AudioPlayer.unload")(function* () {
			loadSequence += 1
			loadingUrl = null
			pending.loadId = loadSequence
			clearPendingPlay()
			clearPendingSeek()
			detachMedia()
			yield* updateState(() => INITIAL_STATE)
		})

		// -----------------------------------------------------------------------
		// Public API
		// -----------------------------------------------------------------------

		return AudioPlayer.of({
			changes: SubscriptionRef.changes(stateRef),
			stateRef,
			get: SubscriptionRef.get(stateRef),

			loadSection: Effect.fn("AudioPlayer.loadSection")(function* (
				sectionId: string,
				chapter: string,
				audioFile: string | undefined,
				loadOptions?: LoadSectionOptions,
			) {
				fader.attach(element)
				const key = audioKey(chapter, sectionId)
				const autoplay = loadOptions?.autoplay === true

				if (!audioFile) {
					loadSequence += 1
					loadingUrl = null
					pending.loadId = loadSequence
					clearPendingPlay()
					clearPendingSeek()
					detachMedia()
					yield* updateState(() => ({
						playbackState: "unavailable",
						duration: 0,
						currentTime: 0,
						loadedSectionId: sectionId,
						loadedKey: key,
					}))
					return
				}

				const url = buildAudioUrl(chapter, audioFile)
				const state = yield* SubscriptionRef.get(stateRef)

				// Already attached (or being fetched) for this exact section: keep it.
				if (
					state.loadedKey === key &&
					state.playbackState !== "unavailable" &&
					currentUrl === url &&
					isAttached() &&
					element.hasAttribute("src")
				) {
					if (autoplay) yield* play()
					return
				}
				if (state.loadedKey === key && loadingUrl === url && attachedLoadId === null) {
					if (autoplay) setPending({ play: true })
					return
				}

				// New section: from here on the state describes it, and nothing of the old audio may play.
				const loadId = ++loadSequence
				pending.loadId = loadId
				pending.play = autoplay
				pending.seekTime = null
				detachMedia()
				loadingUrl = url
				yield* updateState(() => ({
					playbackState: "loading",
					duration: 0,
					currentTime: 0,
					loadedSectionId: sectionId,
					loadedKey: key,
				}))

				const playable = resolvePlayable(url)
				if (typeof playable === "string") {
					if (attach(loadId, url, playable) && takePendingPlay(loadId)) yield* play()
					return
				}

				// Attach from the promise callback rather than after the await, so an interrupted fiber
				// can't leave the element without its source (a newer load bumps loadSequence instead).
				yield* Effect.promise(() =>
					playable.then((resolved) => {
						if (attach(loadId, url, resolved) && takePendingPlay(loadId)) runFork(play())
					}),
				)
			}),

			unload,

			preload: Effect.fn("AudioPlayer.preload")(function* (chapter: string, audioFile: string) {
				const url = buildAudioUrl(chapter, audioFile)
				const warming = warmPlayable(url)
				if (warming) {
					yield* Effect.promise(() => warming)
					return
				}
				yield* preloader.preload(url)
			}),

			play,
			pause,

			toggle: Effect.fn("AudioPlayer.toggle")(function* () {
				const state = yield* SubscriptionRef.get(stateRef)
				if (state.playbackState === "playing") {
					yield* pause()
				} else if (!isAttached() && pending.loadId === loadSequence && pending.play) {
					// Second press while the audio is still downloading: cancel the queued play.
					clearPendingPlay()
				} else {
					yield* play()
				}
			}),

			restart: Effect.fn("AudioPlayer.restart")(function* () {
				if (!isAttached()) {
					setPending({ play: true, seekTime: 0 })
					return
				}
				try {
					element.currentTime = 0
				} catch {
					markPendingSeek(0)
				}
				yield* play()
			}),

			seekTo,

			seekBy: (deltaSec: number) => seekTo(seekBaseTime() + deltaSec),

			setPlaybackRate: (rate: PlaybackRate) =>
				Effect.sync(() => {
					currentRate = rate
					element.playbackRate = rate
				}),

			setVolume: (volume: number) =>
				Effect.sync(() => {
					fader.setVolume(volume, element)
				}),
		})
	})

export class AudioPlayer extends Context.Service<AudioPlayer, AudioPlayer.Service>()("AudioPlayer") {
	static readonly layer = Layer.effect(AudioPlayer, make())

	/** Layer with injected URL resolution (tests). */
	static readonly layerWith = (options: AudioPlayer.Options) => Layer.effect(AudioPlayer, make(options))
}

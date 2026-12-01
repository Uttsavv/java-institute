import { describe, expect, it, vi } from "@effect/vitest"
import { Context, Effect, Exit, Fiber, Layer, Scope } from "effect"
import { AudioPlayer } from "./AudioPlayer"
import { WebAudioFader } from "./audio-player/fader"
import { AudioPreloader, BlobUrlCache, buildAudioUrl } from "./audio-player/preloader"

describe("AudioPlayer (SSR)", () => {
	it.effect("returns a safe no-op service when window is undefined", () =>
		Effect.gen(function* () {
			const player = yield* AudioPlayer
			const initial = yield* player.get
			expect(initial).toEqual({
				playbackState: "idle",
				duration: 0,
				currentTime: 0,
				loadedSectionId: null,
				loadedKey: null,
			})

			yield* player.loadSection("s1", "intro", "s1.webm")
			yield* player.unload()
			yield* player.preload("intro", "s1.webm")
			yield* player.play()
			yield* player.pause()
			yield* player.toggle()
			yield* player.restart()
			yield* player.seekTo(5)
			yield* player.seekBy(2)
			yield* player.setPlaybackRate(1.5)
			yield* player.setVolume(0.5)

			expect(yield* player.get).toEqual(initial)
		}).pipe(Effect.provide(AudioPlayer.layer)),
	)
})

describe("AudioPreloader", () => {
	it("builds audio URLs from chapter and hashed filename", () => {
		expect(buildAudioUrl("intro", "clip.a1b2c3d4.webm")).toBe("/content/intro/clip.a1b2c3d4.webm")
	})

	it.effect("deduplicates cached URLs, enforces LRU bound, and handles fetch failures cleanly", () => {
		const originalFetch = globalThis.fetch
		const fetched: string[] = []
		globalThis.fetch = vi.fn(async (input) => {
			const url = String(input)
			fetched.push(url)
			if (url.includes("missing")) {
				return new Response(null, { status: 404, statusText: "Not Found" })
			}
			if (url.includes("throws")) {
				throw new Error("network down")
			}
			return new Response(new Uint8Array([1, 2, 3]), { status: 200 })
		}) as typeof fetch

		return Effect.gen(function* () {
			const preloader = new AudioPreloader(2)

			yield* preloader.preload("/a.webm")
			yield* preloader.preload("/a.webm") // cached hit
			yield* preloader.preload("/b.webm")
			yield* preloader.preload("/c.webm") // evicts /a.webm
			yield* preloader.preload("/a.webm") // fetched again after eviction

			yield* preloader.preload("/missing.webm")
			yield* preloader.preload("/throws.webm")

			expect(fetched).toEqual(["/a.webm", "/b.webm", "/c.webm", "/a.webm", "/missing.webm", "/throws.webm"])
		}).pipe(Effect.ensuring(Effect.sync(() => (globalThis.fetch = originalFetch))))
	})
})

describe("WebAudioFader", () => {
	it("clamps volume to [0, 1] and updates element volume without AudioContext", () => {
		const fader = new WebAudioFader()
		const fakeEl = { volume: 1, paused: true, currentTime: 0, pause: vi.fn() } as unknown as HTMLAudioElement

		fader.setVolume(1.8, fakeEl)
		expect(fakeEl.volume).toBe(1)

		fader.setVolume(-0.5, fakeEl)
		expect(fakeEl.volume).toBe(0)

		fader.setVolume(0.4, fakeEl)
		expect(fakeEl.volume).toBe(0.4)

		fader.fadePause(fakeEl)
		expect(fakeEl.pause).toHaveBeenCalledTimes(1)

		fader.dispose()
	})
})

// =============================================================================
// Fake DOM
// =============================================================================

/** Minimal HTMLAudioElement: src attribute, paused/ended/readyState, play()/pause()/load(), events. */
class FakeAudio {
	static instances: FakeAudio[] = []
	/** How the next play() calls settle (e.g. iOS refusing playback outside a gesture). */
	static playBehavior: "resolve" | "reject" = "resolve"

	readonly listeners = new Map<string, Set<EventListener>>()
	readonly removed: Array<[string, EventListener]> = []
	readonly calls: string[] = []
	private attrs = new Map<string, string>()
	preload = ""
	crossOrigin = ""
	currentTime = 0
	duration = Number.NaN
	playbackRate = 1
	volume = 1
	paused = true
	ended = false
	readyState = 0
	error: unknown = null

	constructor() {
		FakeAudio.instances.push(this)
	}

	get src() {
		return this.attrs.get("src") ?? ""
	}
	set src(value: string) {
		this.attrs.set("src", value)
		this.calls.push(`src=${value}`)
	}
	setAttribute(name: string, value: string) {
		this.attrs.set(name, value)
	}
	getAttribute(name: string) {
		return this.attrs.get(name) ?? null
	}
	hasAttribute(name: string) {
		return this.attrs.has(name)
	}
	removeAttribute(name: string) {
		this.attrs.delete(name)
		if (name === "src") this.calls.push("src-removed")
	}
	load() {
		this.calls.push("load")
		this.readyState = 0
		this.currentTime = 0
		this.ended = false
		this.duration = Number.NaN
		if (!this.paused) this.paused = true
	}
	play() {
		this.calls.push(`play:${this.src}`)
		if (FakeAudio.playBehavior === "reject") {
			return Promise.reject(new DOMException("not allowed", "NotAllowedError"))
		}
		this.paused = false
		this.emit("playing")
		return Promise.resolve()
	}
	pause() {
		this.calls.push("pause")
		if (this.paused) return
		this.paused = true
		this.emit("pause")
	}
	/** Simulate the browser finishing metadata for the attached source. */
	metadata(duration = 10) {
		this.readyState = 4
		this.duration = duration
		this.emit("loadedmetadata")
	}
	finish() {
		this.ended = true
		this.paused = true
		this.currentTime = this.duration
		this.emit("ended")
	}
	emit(event: string) {
		for (const fn of [...(this.listeners.get(event) ?? [])]) fn(new Event(event))
	}
	addEventListener(event: string, fn: EventListener) {
		if (!this.listeners.has(event)) this.listeners.set(event, new Set())
		this.listeners.get(event)!.add(fn)
	}
	removeEventListener(event: string, fn: EventListener) {
		this.removed.push([event, fn])
		this.listeners.get(event)?.delete(fn)
	}
}

const rafRequest = vi.fn(() => 42)
const rafCancel = vi.fn()

/** Run an effect with window/Audio/RAF faked and an AudioPlayer built from the given layer. */
const withFakeDom = <A, E>(
	layer: Layer.Layer<AudioPlayer>,
	body: (player: AudioPlayer.Service, element: () => FakeAudio, scope: Scope.Closeable) => Effect.Effect<A, E>,
) =>
	Effect.gen(function* () {
		const originals = {
			window: globalThis.window,
			Audio: globalThis.Audio,
			requestAnimationFrame: globalThis.requestAnimationFrame,
			cancelAnimationFrame: globalThis.cancelAnimationFrame,
			AudioContext: globalThis.AudioContext,
		}
		const define = (name: string, value: unknown) =>
			Object.defineProperty(globalThis, name, { value, configurable: true, writable: true })
		define("window", {})
		define("Audio", FakeAudio)
		define("requestAnimationFrame", rafRequest)
		define("cancelAnimationFrame", rafCancel)
		define("AudioContext", undefined)
		FakeAudio.instances = []
		FakeAudio.playBehavior = "resolve"
		rafRequest.mockClear()
		rafCancel.mockClear()

		const scope = yield* Scope.make()
		return yield* Effect.gen(function* () {
			const context = yield* Layer.buildWithScope(layer, scope)
			const player = Context.get(context, AudioPlayer)
			return yield* body(player, () => FakeAudio.instances[0]!, scope)
		}).pipe(
			Effect.ensuring(
				Effect.gen(function* () {
					yield* Scope.close(scope, Exit.void)
					for (const [name, value] of Object.entries(originals)) define(name, value)
				}),
			),
		)
	})

/** A promise you resolve by hand (a blob fetch that is still downloading). */
const deferred = <A>() => {
	let resolve!: (value: A) => void
	const promise = new Promise<A>((r) => {
		resolve = r
	})
	return { promise, resolve }
}

/** Let promise callbacks and forked fibers run. */
const flush = Effect.promise(() => new Promise<void>((r) => setTimeout(r, 0)))

/** Resolver that hands out blob URLs: immediately for urls in `ready`, otherwise when released. */
const blobResolver = () => {
	const waiting = new Map<string, ReturnType<typeof deferred<string>>>()
	const ready = new Set<string>()
	return {
		ready,
		toPlayableUrl: (url: string): string | Promise<string> => {
			if (ready.has(url)) return `blob:${url}`
			let d = waiting.get(url)
			if (!d) {
				d = deferred<string>()
				waiting.set(url, d)
			}
			return d.promise
		},
		release: (url: string) => {
			waiting.get(url)?.resolve(`blob:${url}`)
			waiting.delete(url)
		},
	}
}

const audio = (chapter: string, file: string) => buildAudioUrl(chapter, file)

describe("AudioPlayer (browser lifecycle)", () => {
	it.effect("removes all DOM listeners and cancels RAF when its layer scope closes", () =>
		withFakeDom(AudioPlayer.layer, (player, element, scope) =>
			Effect.gen(function* () {
				yield* player.loadSection("s1", "intro", "s1.webm")
				const el = element()
				el.metadata()
				yield* player.play()
				expect(rafRequest).toHaveBeenCalled()

				const totalAdded = Array.from(el.listeners.values()).reduce((sum, set) => sum + set.size, 0)
				expect(totalAdded).toBe(8)

				yield* Scope.close(scope, Exit.void)

				expect(rafCancel).toHaveBeenCalledWith(42)
				expect(el.removed.length).toBe(totalAdded)
				for (const remaining of el.listeners.values()) {
					expect(remaining.size).toBe(0)
				}
				expect(el.paused).toBe(true)
				expect(el.hasAttribute("src")).toBe(false)
			}),
		),
	)
})

describe("AudioPlayer (section switching)", () => {
	it.effect("detaches the old audio at once and plays the new source when Play is pressed during its download", () => {
		const resolver = blobResolver()
		resolver.ready.add(audio("first-steps", "hello.webm"))
		return withFakeDom(AudioPlayer.layerWith(resolver), (player, element) =>
			Effect.gen(function* () {
				yield* player.loadSection("hello", "first-steps", "hello.webm")
				const el = element()
				el.metadata()
				yield* player.play()
				expect((yield* player.get).playbackState).toBe("playing")

				// Open another chapter: its audio is still downloading
				const load = yield* Effect.forkChild(player.loadSection("declaring", "variables", "declaring.webm"))
				yield* flush
				expect(el.paused).toBe(true)
				expect(el.hasAttribute("src")).toBe(false)
				let state = yield* player.get
				expect(state.playbackState).toBe("loading")
				expect(state.loadedKey).toBe("variables/declaring")

				// The old chapter's late events can't flip the new state
				el.emit("playing")
				el.emit("pause")
				expect((yield* player.get).playbackState).toBe("loading")

				// Play while loading: nothing plays now (nothing of the old audio either)...
				yield* player.play()
				expect(el.calls.filter((c) => c.startsWith("play:"))).toEqual([
					`play:blob:${audio("first-steps", "hello.webm")}`,
				])

				// ...and the new audio starts once attached
				resolver.release(audio("variables", "declaring.webm"))
				yield* Fiber.join(load)
				yield* flush
				expect(el.src).toBe(`blob:${audio("variables", "declaring.webm")}`)
				expect(el.calls.at(-1)).toBe(`play:blob:${audio("variables", "declaring.webm")}`)
				state = yield* player.get
				expect(state.playbackState).toBe("playing")
				expect(state.loadedKey).toBe("variables/declaring")
			}),
		)
	})

	it.effect("reattaches when an interrupted load of a section is requested again", () => {
		const resolver = blobResolver()
		return withFakeDom(AudioPlayer.layerWith(resolver), (player, element) =>
			Effect.gen(function* () {
				const url = audio("loops", "while.webm")
				const first = yield* Effect.forkChild(player.loadSection("while", "loops", "while.webm"))
				yield* flush
				yield* Fiber.interrupt(first)

				// Something else loads meanwhile, then the same section again
				resolver.ready.add(audio("loops", "for.webm"))
				yield* player.loadSection("for", "loops", "for.webm")
				const again = yield* Effect.forkChild(player.loadSection("while", "loops", "while.webm"))
				yield* flush
				resolver.release(url)
				yield* Fiber.join(again)
				yield* flush
				expect(element().src).toBe(`blob:${url}`)
				expect((yield* player.get).loadedKey).toBe("loops/while")

				// Interrupted, then requested again right away (no other load in between)
				const url2 = audio("loops", "do-while.webm")
				const third = yield* Effect.forkChild(player.loadSection("do-while", "loops", "do-while.webm"))
				yield* flush
				yield* Fiber.interrupt(third)
				const fourth = yield* Effect.forkChild(player.loadSection("do-while", "loops", "do-while.webm"))
				yield* flush
				resolver.release(url2)
				yield* Fiber.join(fourth)
				yield* flush
				expect(element().src).toBe(`blob:${url2}`)
			}),
		)
	})

	it.effect("pause() cancels a play queued during a download; a new load never inherits it", () => {
		const resolver = blobResolver()
		return withFakeDom(AudioPlayer.layerWith(resolver), (player, element) =>
			Effect.gen(function* () {
				const load = yield* Effect.forkChild(player.loadSection("a", "ch", "a.webm"))
				yield* flush
				yield* player.play()
				yield* player.pause()
				resolver.release(audio("ch", "a.webm"))
				yield* Fiber.join(load)
				yield* flush
				expect(element().calls.some((c) => c.startsWith("play:"))).toBe(false)

				// Play queued for section b, then the learner moves on to c before b arrives
				const loadB = yield* Effect.forkChild(player.loadSection("b", "ch", "b.webm"))
				yield* flush
				yield* player.play()
				const loadC = yield* Effect.forkChild(player.loadSection("c", "ch", "c.webm"))
				yield* flush
				resolver.release(audio("ch", "b.webm"))
				resolver.release(audio("ch", "c.webm"))
				yield* Fiber.join(loadB)
				yield* Fiber.join(loadC)
				yield* flush
				expect(element().src).toBe(`blob:${audio("ch", "c.webm")}`)
				expect(element().calls.some((c) => c.startsWith("play:"))).toBe(false)
				expect((yield* player.get).playbackState).toBe("loading")
			}),
		)
	})

	it.effect("autoplay on load starts the new section; plain URLs attach synchronously", () =>
		withFakeDom(AudioPlayer.layer, (player, element) =>
			Effect.gen(function* () {
				yield* player.loadSection("a", "ch", "a.webm", { autoplay: true })
				expect(element().src).toBe(audio("ch", "a.webm"))
				expect(element().calls.at(-1)).toBe(`play:${audio("ch", "a.webm")}`)
				expect((yield* player.get).playbackState).toBe("playing")
			}),
		),
	)

	it.effect("a refused play() (NotAllowedError) leaves the UI paused, not playing", () =>
		withFakeDom(AudioPlayer.layer, (player, element) =>
			Effect.gen(function* () {
				yield* player.loadSection("a", "ch", "a.webm")
				element().metadata()
				FakeAudio.playBehavior = "reject"
				yield* player.play()
				expect((yield* player.get).playbackState).not.toBe("playing")
			}),
		),
	)

	it.effect("unload() detaches audio, forgets pending play and resets state", () => {
		const resolver = blobResolver()
		return withFakeDom(AudioPlayer.layerWith(resolver), (player, element) =>
			Effect.gen(function* () {
				const load = yield* Effect.forkChild(player.loadSection("a", "ch", "a.webm"))
				yield* flush
				yield* player.play()
				yield* player.unload()
				resolver.release(audio("ch", "a.webm"))
				yield* Fiber.join(load)
				yield* flush
				expect(element().hasAttribute("src")).toBe(false)
				expect(element().calls.some((c) => c.startsWith("play:"))).toBe(false)
				const state = yield* player.get
				expect(state.playbackState).toBe("idle")
				expect(state.loadedKey).toBe(null)

				// Reopening the same section loads it again
				resolver.ready.add(audio("ch", "a.webm"))
				yield* player.loadSection("a", "ch", "a.webm")
				expect(element().src).toBe(`blob:${audio("ch", "a.webm")}`)
			}),
		)
	})

	it.effect("a section without audio bumps the load sequence (a late download can't attach)", () => {
		const resolver = blobResolver()
		return withFakeDom(AudioPlayer.layerWith(resolver), (player, element) =>
			Effect.gen(function* () {
				const load = yield* Effect.forkChild(player.loadSection("a", "ch", "a.webm"))
				yield* flush
				yield* player.loadSection("b", "ch", undefined)
				resolver.release(audio("ch", "a.webm"))
				yield* Fiber.join(load)
				yield* flush
				expect(element().hasAttribute("src")).toBe(false)
				const state = yield* player.get
				expect(state.playbackState).toBe("unavailable")
				expect(state.loadedKey).toBe("ch/b")
			}),
		)
	})

	it.effect("ended/finished is keyed by chapter and section", () =>
		withFakeDom(AudioPlayer.layer, (player, element) =>
			Effect.gen(function* () {
				yield* player.loadSection("yield", "switch", "yield.webm")
				element().metadata(3)
				yield* player.play()
				element().finish()
				const state = yield* player.get
				expect(state.playbackState).toBe("finished")
				expect(state.loadedKey).toBe("switch/yield")
				expect(state.loadedSectionId).toBe("yield")
			}),
		),
	)
})

describe("AudioPlayer.preload", () => {
	it.effect("three back-to-back preloads all complete and warm the playable-url cache", () => {
		const warmed: string[] = []
		const gates = [deferred<void>(), deferred<void>(), deferred<void>()]
		let n = 0
		return withFakeDom(
			AudioPlayer.layerWith({
				warmPlayableUrl: (url) => {
					const gate = gates[n++]!
					return gate.promise.then(() => {
						warmed.push(url)
					})
				},
			}),
			(player) =>
				Effect.gen(function* () {
					const fibers = [
						yield* Effect.forkChild(player.preload("ch", "a.webm")),
						yield* Effect.forkChild(player.preload("ch", "b.webm")),
						yield* Effect.forkChild(player.preload("ch", "c.webm")),
					]
					yield* flush
					for (const gate of [...gates].reverse()) gate.resolve()
					yield* Fiber.joinAll(fibers)
					expect(warmed.sort()).toEqual([audio("ch", "a.webm"), audio("ch", "b.webm"), audio("ch", "c.webm")])
				}),
		)
	})
})

describe("BlobUrlCache", () => {
	const withObjectUrls = <A>(body: (revoked: string[]) => Promise<A>) => {
		const originalCreate = URL.createObjectURL
		const originalRevoke = URL.revokeObjectURL
		const revoked: string[] = []
		let n = 0
		URL.createObjectURL = () => `blob:${++n}`
		URL.revokeObjectURL = (url: string) => {
			revoked.push(url)
		}
		return body(revoked).finally(() => {
			URL.createObjectURL = originalCreate
			URL.revokeObjectURL = originalRevoke
		})
	}

	it("does not cache failed fetches", () =>
		withObjectUrls(async () => {
			let attempts = 0
			const cache = new BlobUrlCache(4, async () => {
				attempts += 1
				if (attempts === 1) throw new Error("404")
				return new Blob(["x"])
			})
			await expect(cache.get("/a.webm")).rejects.toThrow("404")
			expect(cache.has("/a.webm")).toBe(false)
			await expect(cache.get("/a.webm")).resolves.toMatch(/^blob:/)
			expect(attempts).toBe(2)
		}))

	it("keeps the most recent entries and revokes evicted object URLs", () =>
		withObjectUrls(async (revoked) => {
			const cache = new BlobUrlCache(2, async () => new Blob(["x"]))
			const a = await cache.get("/a.webm")
			const b = await cache.get("/b.webm")
			await cache.get("/a.webm") // a is now the most recent
			await cache.get("/c.webm") // evicts b
			expect(cache.size).toBe(2)
			expect(revoked).toEqual([b])
			expect(await cache.get("/a.webm")).toBe(a)
		}))
})

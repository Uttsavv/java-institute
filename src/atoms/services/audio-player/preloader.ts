/**
 * Bounded LRU preloader that warms the HTTP cache for upcoming narration audio files.
 */
import { Effect } from "effect"
import { ChapterPaths } from "@/lib/chapter-paths"

const DEFAULT_MAX_PRELOAD_CACHE = 20

export const buildAudioUrl = (chapter: string, audioFile: string): string => ChapterPaths.audioUrl(chapter, audioFile)

export class AudioPreloader {
	private readonly cache = new Set<string>()
	private readonly inFlight = new Set<string>()
	private readonly maxCache: number

	constructor(maxCache = DEFAULT_MAX_PRELOAD_CACHE) {
		this.maxCache = maxCache
	}

	private remember(url: string): void {
		if (this.cache.has(url)) {
			this.cache.delete(url)
		}
		this.cache.add(url)
		if (this.cache.size <= this.maxCache) return
		const oldest = this.cache.values().next().value
		if (oldest) this.cache.delete(oldest)
	}

	preload(url: string): Effect.Effect<void> {
		const self = this
		return Effect.gen(function* () {
			if (self.cache.has(url) || self.inFlight.has(url)) return
			self.inFlight.add(url)

			yield* Effect.gen(function* () {
				const response = yield* Effect.tryPromise(() => fetch(url, { cache: "force-cache" })).pipe(
					Effect.tapError((error) => Effect.logWarning("[AudioPlayer] preload fetch failed", error)),
					Effect.orElseSucceed(() => null),
				)

				if (response === null) return

				if (!response.ok) {
					yield* Effect.logWarning(`[AudioPlayer] preload fetch failed: ${response.status} ${response.statusText}`)
					return
				}

				yield* Effect.tryPromise(() => response.arrayBuffer()).pipe(Effect.catch(() => Effect.void))
				self.remember(url)
			}).pipe(
				Effect.ensuring(
					Effect.sync(() => {
						self.inFlight.delete(url)
					}),
				),
			)
		})
	}

	clear(): void {
		this.cache.clear()
		this.inFlight.clear()
	}
}

/**
 * Whether narration audio is handed to the <audio> element as blob: URLs. Only the build for the
 * sandboxed artifact host needs this (its content policy allows blob: media only); `bun run build:artifact`
 * sets VITE_BLOB_AUDIO. Everywhere else (dev, SSR site, Vercel static build) audio streams from its plain URL.
 */
export const BLOB_AUDIO: boolean =
	import.meta.env.VITE_BLOB_AUDIO === true || import.meta.env.VITE_BLOB_AUDIO === "true"

const MAX_BLOB_URLS = 10

type PackIndex = Record<string, readonly [pack: string, start: number, end: number]>

let packIndex: Promise<PackIndex> | undefined
const packs = new Map<string, Promise<Blob>>()
const MAX_PACKS = 3

const fetchOk = async (url: string): Promise<Response> => {
	const response = await fetch(url)
	if (!response.ok) throw new Error(`${response.status} ${response.statusText}`)
	return response
}

/**
 * The artifact build packs each chapter's narration into one file (scripts/pack-artifact-audio.ts)
 * listed in content/audio-packs.json. A section's audio is sliced out of its chapter's pack; files
 * missing from the index (or builds without one) are fetched directly.
 */
const fetchNarrationBlob = async (url: string): Promise<Blob> => {
	packIndex ??= fetch("./content/audio-packs.json")
		.then((response) => (response.ok ? (response.json() as Promise<PackIndex>) : {}))
		.catch(() => ({}))
	const index = await packIndex
	const base = new URL("./", window.location.href).href
	const path = new URL(url, window.location.href).href.replace(base, "").split("?")[0] ?? ""
	const entry = index[path]
	if (!entry) return (await fetchOk(url)).blob()
	const [pack, start, end] = entry
	let blob = packs.get(pack)
	if (blob) {
		packs.delete(pack)
	} else {
		blob = fetchOk(`./${pack}`).then((response) => response.blob())
		blob.catch(() => packs.delete(pack))
	}
	packs.set(pack, blob)
	while (packs.size > MAX_PACKS) {
		const oldest = packs.keys().next().value
		if (oldest === undefined) break
		packs.delete(oldest)
	}
	return (await blob).slice(start, end, "audio/webm")
}

/**
 * Small LRU of fetched narration blobs, keyed by audio URL. Failed fetches are not cached, and evicted
 * object URLs are revoked. A blob URL is only evicted after ten newer sections were requested, so the
 * one attached to the player (always among the most recent) stays valid.
 */
export class BlobUrlCache {
	private readonly entries = new Map<string, Promise<string>>()
	private readonly resolved = new Map<string, string>()

	constructor(
		private readonly maxEntries = MAX_BLOB_URLS,
		private readonly fetchBlob: (url: string) => Promise<Blob> = fetchNarrationBlob,
	) {}

	get(url: string): Promise<string> {
		const existing = this.entries.get(url)
		if (existing) {
			// Refresh recency
			this.entries.delete(url)
			this.entries.set(url, existing)
			return existing
		}
		const pending = this.fetchBlob(url).then(
			(blob) => {
				const objectUrl = URL.createObjectURL(new Blob([blob], { type: "audio/webm" }))
				// Entries evicted while in flight are not tracked (and so never revoked): the caller may still use them.
				if (this.entries.get(url) === pending) this.resolved.set(url, objectUrl)
				return objectUrl
			},
			(error: unknown) => {
				// Don't cache failures: the next request retries.
				if (this.entries.get(url) === pending) this.entries.delete(url)
				throw error
			},
		)
		this.entries.set(url, pending)
		this.evict()
		return pending
	}

	has(url: string): boolean {
		return this.entries.has(url)
	}

	get size(): number {
		return this.entries.size
	}

	private evict(): void {
		while (this.entries.size > this.maxEntries) {
			const oldest = this.entries.keys().next().value
			if (oldest === undefined) return
			this.entries.delete(oldest)
			const objectUrl = this.resolved.get(oldest)
			if (objectUrl) {
				this.resolved.delete(oldest)
				URL.revokeObjectURL(objectUrl)
			}
		}
	}

	clear(): void {
		for (const objectUrl of this.resolved.values()) URL.revokeObjectURL(objectUrl)
		this.resolved.clear()
		this.entries.clear()
	}
}

const blobUrls = new BlobUrlCache()

/**
 * The URL to give the <audio> element. Plain builds return the URL itself, synchronously, so a play()
 * in the same user gesture can start it. Blob builds fetch the file into an object URL (cached, see
 * BlobUrlCache); if that fetch fails the plain URL is returned so the element reports the error.
 */
export const toPlayableUrl = (url: string): string | Promise<string> => {
	if (!BLOB_AUDIO) return url
	return blobUrls.get(url).catch(() => url)
}

/** Warm the blob cache for an upcoming section (blob builds only). */
export const warmPlayableUrl = (url: string): Promise<void> | null => {
	if (!BLOB_AUDIO) return null
	return blobUrls.get(url).then(
		() => undefined,
		() => undefined,
	)
}

/**
 * Artifact build only. The artifact host caps a page at 512 files and only plays fully downloaded
 * (blob:) audio, so narration is:
 *   1. re-encoded to 32 kbps mono Opus (speech sounds the same, files are about 2.5x smaller), cached
 *      in .artifact-audio-cache by source hash;
 *   2. packed per chapter in lesson order: the first section alone (so the first play starts fast),
 *      then packs of about 1 MB;
 *   3. listed in content/audio-packs.json (file → pack byte range).
 * src/atoms/services/audio-player/preloader.ts slices each section back out as a blob.
 */
import { createHash } from "node:crypto"
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs"
import { cpus } from "node:os"
import { join } from "node:path"

const content = join("dist-spa", "content")
const cacheDir = ".artifact-audio-cache"
const PACK_BYTES = 1_000_000
mkdirSync(cacheDir, { recursive: true })

const bundle: Record<string, { sections?: { id: string; file: string }[]; audio?: string }> = JSON.parse(
	readFileSync(join(content, "bundle.json"), "utf8"),
)

/** Section audio files of a chapter, in lesson order, then any left over. */
const orderedAudio = (chapter: string, files: string[]): string[] => {
	const manifest = bundle[`content/${chapter}/manifest.json`]
	const ordered: string[] = []
	for (const section of manifest?.sections ?? []) {
		const audio = bundle[`content/${chapter}/${section.file}`]?.audio
		if (audio && files.includes(audio) && !ordered.includes(audio)) ordered.push(audio)
	}
	return [...ordered, ...files.filter((name) => !ordered.includes(name)).sort()]
}

const encode = async (source: string): Promise<Buffer> => {
	const input = readFileSync(source)
	const cached = join(cacheDir, `${createHash("sha256").update(input).digest("hex").slice(0, 16)}.webm`)
	if (!existsSync(cached)) {
		const proc = Bun.spawn([
			"ffmpeg",
			"-v",
			"error",
			"-y",
			"-i",
			source,
			"-c:a",
			"libopus",
			"-b:a",
			"32k",
			"-ac",
			"1",
			cached,
		])
		if ((await proc.exited) !== 0) throw new Error(`ffmpeg failed for ${source}`)
	}
	return readFileSync(cached)
}

/** Runs fn over items with a fixed number of workers. */
const pool = async <T, R>(items: T[], fn: (item: T) => Promise<R>): Promise<R[]> => {
	const results: R[] = new Array(items.length)
	let next = 0
	const worker = async () => {
		while (next < items.length) {
			const i = next++
			results[i] = await fn(items[i] as T)
		}
	}
	await Promise.all(Array.from({ length: Math.max(1, cpus().length) }, worker))
	return results
}

const index: Record<string, [string, number, number]> = {}
let packs = 0
let before = 0
let after = 0
for (const chapter of readdirSync(content).sort()) {
	const dir = join(content, chapter)
	if (!statSync(dir).isDirectory()) continue
	const files = orderedAudio(
		chapter,
		readdirSync(dir).filter((name) => name.endsWith(".webm")),
	)
	if (files.length === 0) continue
	const encoded = await pool(files, (name) => encode(join(dir, name)))
	for (const name of files) before += statSync(join(dir, name)).size

	// First section alone, then packs of about PACK_BYTES.
	const groups: number[][] = [[0]]
	let groupSize = PACK_BYTES
	for (let i = 1; i < files.length; i++) {
		const size = encoded[i]?.byteLength ?? 0
		const current = groups[groups.length - 1] ?? []
		if (groupSize + size > PACK_BYTES) {
			groups.push([i])
			groupSize = size
		} else {
			current.push(i)
			groupSize += size
		}
	}
	for (const group of groups) {
		const parts = group.map((i) => encoded[i] as Buffer)
		const all = Buffer.concat(parts)
		const pack = `audio-pack.${createHash("sha256").update(all).digest("hex").slice(0, 8)}.webm`
		let offset = 0
		group.forEach((i, n) => {
			const size = parts[n]?.byteLength ?? 0
			index[`content/${chapter}/${files[i]}`] = [`content/${chapter}/${pack}`, offset, offset + size]
			offset += size
		})
		writeFileSync(join(dir, pack), all)
		after += all.byteLength
		packs++
	}
	for (const name of files) rmSync(join(dir, name))
}
writeFileSync(join(content, "audio-packs.json"), JSON.stringify(index))
console.log(
	`Packed ${Object.keys(index).length} audio files into ${packs} packs (${(before / 1e6).toFixed(1)} MB → ${(after / 1e6).toFixed(1)} MB)`,
)

/**
 * Artifact build only: concatenates each chapter's narration .webm files into one
 * content/<chapter>/audio-pack.<hash>.webm and writes content/audio-packs.json (file → pack byte range),
 * so the published artifact stays under the host's file-count limit.
 * src/atoms/services/audio-player/preloader.ts slices the files back out as blobs.
 */
import { createHash } from "node:crypto"
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const content = join("dist-spa", "content")
const index: Record<string, [string, number, number]> = {}
let packs = 0
for (const chapter of readdirSync(content).sort()) {
	const dir = join(content, chapter)
	if (!statSync(dir).isDirectory()) continue
	const files = readdirSync(dir)
		.filter((name) => name.endsWith(".webm"))
		.sort()
	if (files.length === 0) continue
	// Packs of about 4 MB, so the first section of a chapter starts quickly on a slow connection.
	const groups: string[][] = [[]]
	let groupSize = 0
	for (const name of files) {
		const size = statSync(join(dir, name)).size
		const current = groups[groups.length - 1] ?? []
		if (current.length > 0 && groupSize + size > 4_000_000) {
			groups.push([name])
			groupSize = size
		} else {
			current.push(name)
			groupSize += size
		}
	}
	for (const group of groups) {
		const parts = group.map((name) => readFileSync(join(dir, name)))
		const all = Buffer.concat(parts)
		const pack = `audio-pack.${createHash("sha256").update(all).digest("hex").slice(0, 8)}.webm`
		let offset = 0
		group.forEach((name, i) => {
			const size = parts[i]?.byteLength ?? 0
			index[`content/${chapter}/${name}`] = [`content/${chapter}/${pack}`, offset, offset + size]
			offset += size
			rmSync(join(dir, name))
		})
		writeFileSync(join(dir, pack), all)
		packs++
	}
}
writeFileSync(join(content, "audio-packs.json"), JSON.stringify(index))
console.log(`Packed ${Object.keys(index).length} audio files into ${packs} packs`)

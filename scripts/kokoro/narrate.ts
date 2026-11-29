/**
 * Generate narration for every section with Kokoro (free, local neural TTS, no API key).
 *
 *   bun scripts/kokoro/narrate.ts [chapter ...] [--force] [--voice af_heart] [--speed 1.0]
 *
 * Writes assets/audio/<chapter>/<section>.webm and public/content/<chapter>/<section>.timings.json,
 * skipping sections whose timings already match the current transcript (unless --force).
 * Needs: python venv with kokoro-onnx (KOKORO_PYTHON), the Kokoro ONNX model (KOKORO_MODEL)
 * and a voices .npz (KOKORO_VOICES). See scripts/kokoro/README.md.
 */
import { spawn, spawnSync } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import path from "node:path"
import { makeTimingsFile } from "@/authoring/core/timings"
import type { ChapterDef, SectionDef } from "@/lib/content/dsl"
import { parseTranscript } from "@/lib/content/markdown"

const root = path.resolve(import.meta.dir, "../..")
const argv = process.argv.slice(2)
const flag = (name: string, fallback: string) => {
	const i = argv.indexOf(`--${name}`)
	return i >= 0 ? (argv.splice(i, 2)[1] ?? fallback) : fallback
}
const force = argv.includes("--force")
const voice = flag("voice", process.env.KOKORO_VOICE ?? "af_heart")
const speed = flag("speed", process.env.KOKORO_SPEED ?? "1.0")
const chapters = argv.filter((a) => !a.startsWith("--"))

const python = process.env.KOKORO_PYTHON ?? path.join(root, ".kokoro/venv/bin/python")
const model = process.env.KOKORO_MODEL ?? path.join(root, ".kokoro/model_quantized.onnx")
const voices = process.env.KOKORO_VOICES ?? path.join(root, ".kokoro/voices.npz")
for (const [label, file] of [
	["python", python],
	["model", model],
	["voices", voices],
]) {
	if (!existsSync(file)) throw new Error(`Kokoro ${label} not found at ${file}. See scripts/kokoro/README.md`)
}

const sectionsOf = (c: ChapterDef): SectionDef[] =>
	c.items.flatMap((item) => ("sections" in item ? [...item.sections] : [item as SectionDef]))

const contentDir = path.join(root, "content")
const chapterIds = chapters.length
	? chapters
	: readdirSync(contentDir, { withFileTypes: true })
			.filter((d) => d.isDirectory() && existsSync(path.join(contentDir, d.name, "index.ts")))
			.map((d) => d.name)

const work = mkdtempSync(path.join(tmpdir(), "kokoro-"))
const jobs: Array<{
	id: string
	chapter: string
	section: string
	words: ReturnType<typeof parseTranscript>["words"]
}> = []
for (const id of chapterIds) {
	const def = (await import(path.join(contentDir, id, "index.ts"))).default as ChapterDef
	for (const s of sectionsOf(def)) {
		const { words } = parseTranscript(s.transcript)
		const audio = path.join(root, "assets/audio", id, `${s.id}.webm`)
		const timingsPath = path.join(root, "public/content", id, `${s.id}.timings.json`)
		if (!force && existsSync(audio) && existsSync(timingsPath)) {
			const existing = JSON.parse(readFileSync(timingsPath, "utf8"))
			const fresh = makeTimingsFile(
				words,
				words.map(() => ({ start: 0, end: 0 })),
				"generated",
			)
			if (existing.textHash === fresh.textHash) continue
		}
		jobs.push({ id: `${id}/${s.id}`, chapter: id, section: s.id, words })
	}
}

if (jobs.length === 0) {
	console.log("All sections already have up-to-date narration.")
	process.exit(0)
}
console.log(`Generating ${jobs.length} section(s) with Kokoro voice ${voice}...`)

const pronunciations = JSON.parse(readFileSync(path.join(import.meta.dir, "pronunciations.json"), "utf8"))
const payload = {
	model,
	voices,
	voice,
	speed,
	pronunciations,
	jobs: jobs.map((j) => ({
		id: j.id,
		out: path.join(work, `${j.id.replace("/", "__")}.wav`),
		words: j.words.map((w) => ({
			word: w.word,
			code: Boolean(w.style?.code),
			paragraphBreak: Boolean(w.paragraphBreak),
		})),
	})),
}

const child = spawn(python, ["-I", path.join(import.meta.dir, "worker.py")], { stdio: ["pipe", "pipe", "inherit"] })
child.stdin.end(JSON.stringify(payload))
let buffer = ""
let done = 0
const handle = (line: string) => {
	if (!line.trim()) return
	const result = JSON.parse(line) as { id: string; spans: Array<[number, number]>; duration: number }
	const job = jobs.find((j) => j.id === result.id)!
	const wav = payload.jobs.find((j) => j.id === result.id)!.out
	const audioOut = path.join(root, "assets/audio", job.chapter, `${job.section}.webm`)
	mkdirSync(path.dirname(audioOut), { recursive: true })
	const ff = spawnSync(
		"ffmpeg",
		[
			"-y",
			"-hide_banner",
			"-loglevel",
			"error",
			"-i",
			wav,
			"-af",
			"loudnorm=I=-16:TP=-1:LRA=11",
			"-ar",
			"48000",
			"-ac",
			"1",
			"-c:a",
			"libopus",
			"-b:a",
			"64k",
			"-f",
			"webm",
			"-cues_to_front",
			"1",
			audioOut,
		],
		{ stdio: "inherit" },
	)
	if (ff.status !== 0) throw new Error(`ffmpeg failed for ${job.id}`)
	const timings = makeTimingsFile(
		job.words,
		result.spans.map(([start, end]) => ({ start, end })),
		"generated",
	)
	const timingsOut = path.join(root, "public/content", job.chapter, `${job.section}.timings.json`)
	mkdirSync(path.dirname(timingsOut), { recursive: true })
	writeFileSync(timingsOut, `${JSON.stringify(timings, null, "\t")}\n`)
	done++
	console.log(`  [${done}/${jobs.length}] ${job.id} (${result.duration.toFixed(1)}s)`)
}
child.stdout.on("data", (chunk) => {
	buffer += chunk
	const lines = buffer.split("\n")
	buffer = lines.pop() ?? ""
	lines.forEach(handle)
})
const code: number = await new Promise((resolve) => child.on("close", resolve))
if (buffer) handle(buffer)
if (code !== 0) throw new Error(`Kokoro worker exited with ${code}`)
console.log("Done. Run `bun narrate build` to rebuild content.")

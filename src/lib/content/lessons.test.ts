import { createHash } from "node:crypto"
import booleans from "@content/booleans/index.ts"
import characters from "@content/characters/index.ts"
import firstSteps from "@content/first-steps/index.ts"
import floatingPoint from "@content/floating-point/index.ts"
import integers from "@content/integers/index.ts"
import intro from "@content/intro/index.ts"
import setup from "@content/setup/index.ts"
import standardInput from "@content/standard-input/index.ts"
import strings from "@content/strings/index.ts"
import variables from "@content/variables/index.ts"
import { describe, expect, it } from "vitest"
import { compileSlideshow } from "@/lib/animated-code/animation"
import { expandFrame, type Frame } from "@/lib/animated-code/slideshow"
import { compileSectionsWithGroups } from "./compile"

/**
 * Every lesson's code animation, frame by frame, exactly as the player receives it.
 * Update a hash only for an intended visual change, and say which lesson and step changed.
 */
const expected: Record<string, string> = {
	"booleans/and": "c9f44890d320ebff",
	"booleans/not": "ecec84ded35dcbb3",
	"booleans/operator-precedence": "23c3d8f3da239598",
	"booleans/or": "48f5989409000435",
	"booleans/true-and-false": "83c50ad775a7fb8d",
	"characters/char": "96ea0713095c4e48",
	"characters/chars-are-numbers": "eb0706beb7449809",
	"characters/escape-sequences": "6f68e17832e21f0f",
	"first-steps/comments": "c9b2b1f7ee3b059d",
	"first-steps/formatting": "817ec2608c261ba7",
	"first-steps/hello-world": "0c8a49eb907809e6",
	"first-steps/print-and-println": "82b4ed921a399cd6",
	"first-steps/semicolons": "7260625a65348a08",
	"floating-point/accuracy": "671dbf86f8ae0c88",
	"floating-point/conversions": "279a7ce6a483dd8e",
	"floating-point/double": "dbe5696dc955b262",
	"floating-point/nan-and-infinity": "71d9ef5e847f92df",
	"floating-point/square-root": "22cb8889200510b2",
	"integers/arithmetic": "98c144a94917b6eb",
	"integers/comparison": "176b46abd8ee4a13",
	"integers/division": "95e48b3623663f1e",
	"integers/going-in-circles": "22f95d60dd392c0e",
	"integers/int": "414db99d62038718",
	"integers/limits": "186692c6291bff98",
	"integers/shorthands": "5f9ecae745681f69",
	"intro/about-the-book": "8116f00d84dcf8c7",
	"intro/welcome": "44136fa355b3678a",
	"intro/welcome-controls": "44136fa355b3678a",
	"intro/welcome-settings": "44136fa355b3678a",
	"setup/install-java": "4fdf31c3b23c8ac7",
	"setup/run-java-programs": "d5c8a0874812c76b",
	"setup/the-terminal": "6ca8ab6b9a708a67",
	"standard-input/prompting": "a3b9ce99553ccc21",
	"standard-input/reading-numbers": "32626b67454ae847",
	"strings/concatenation": "1540b2d1055b3101",
	"strings/length-and-charat": "49319318c1dfaa0e",
	"strings/string-equality": "6924248c886b041e",
	"strings/string-escapes": "562ddd5ba5e05dff",
	"strings/string-literals": "b4c3a092835d9997",
	"variables/declaring-variables": "c25c38887a43e86f",
	"variables/delayed-assignment": "c8ec884f96cec457",
	"variables/final-variables": "4daf0101446db122",
	"variables/inferred-types": "f4b914a29ad8afb3",
	"variables/naming": "3de830a66d16b0cf",
	"variables/reassignment": "dcb616dfda610899",
	"variables/types": "430f02c8f2061daa",
	"variables/using-variables": "6599111f1342836b",
}

/** The render frame with overlays resolved to line IDs, so the comparison survives wire-format changes. */
function normalize(frame: Frame) {
	const lineId = (index: number) => frame.lines[index]?.lineId ?? `#${index}`
	const byLineId = (ranges: Record<number, unknown>) =>
		Object.fromEntries(
			Object.entries(ranges)
				.map(([index, value]) => [lineId(Number(index)), value] as const)
				.sort(([a], [b]) => a.localeCompare(b)),
		)
	const overlay = ({ lineIndex, ...rest }: { lineIndex: number }) => ({ lineId: lineId(lineIndex), ...rest })
	return {
		...frame,
		marks: frame.marks.map(overlay),
		glows: frame.glows.map(overlay),
		squiggles: frame.squiggles.map(overlay),
		brightRanges: frame.brightRanges.map(overlay),
		bursts: frame.bursts.map(overlay),
		cursor: frame.cursor && overlay(frame.cursor),
		spotlight: frame.spotlight && { ...frame.spotlight, ranges: byLineId(frame.spotlight.ranges) },
		status: frame.status && { ...frame.status, ranges: byLineId(frame.status.ranges) },
	}
}

/** JSON with sorted keys, so property order never changes a hash. */
const canonical = (value: unknown): string =>
	JSON.stringify(value, (_key, v: unknown) =>
		v && typeof v === "object" && !Array.isArray(v)
			? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)))
			: v,
	)

const render = async () => {
	const hashes: Record<string, string> = {}
	for (const chapter of [
		intro,
		setup,
		firstSteps,
		variables,
		booleans,
		integers,
		floatingPoint,
		characters,
		strings,
		standardInput,
	]) {
		for (const section of compileSectionsWithGroups(chapter, { includeDrafts: true })) {
			const slideshowData = section.animation && (await compileSlideshow(section.animation))
			const steps = section.animation?.steps
			const frames = slideshowData?.frames.map((state) => normalize(expandFrame(state, slideshowData.template)))
			const digest = createHash("sha256").update(canonical({ frames, steps })).digest("hex")
			hashes[`${chapter.id}/${section.id}`] = digest.slice(0, 16)
		}
	}
	return hashes
}

describe("lesson code animations", () => {
	it("render every frame exactly as before", async () => {
		expect(await render()).toEqual(expected)
	}, 60_000)
})

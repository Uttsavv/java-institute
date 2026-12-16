import { describe, expect, it } from "vitest"
import type { ChapterMetadata } from "@/lib/tooling/types"
import { groupIntoParts, partIndexOfChapter } from "./parts"

const ch = (id: string) => ({ id, title: id, order: 0 }) as unknown as ChapterMetadata

describe("groupIntoParts", () => {
	const chapters = ["a", "b", "c", "d", "e", "end"].map(ch)
	const parts = [
		{ id: "p1", title: "P1", blurb: "", from: "a", to: "b" },
		{ id: "p2", title: "P2", blurb: "", from: "c", to: "e" },
		{ id: "missing", title: "M", blurb: "", from: "x", to: "y" },
	]

	it("splits chapters into inclusive ranges and keeps the rest as extras", () => {
		const result = groupIntoParts(chapters, parts)
		expect(result.parts.map((p) => p.chapters.map((c) => c.chapter.id))).toEqual([
			["a", "b"],
			["c", "d", "e"],
		])
		expect(result.extras.map((c) => c.chapter.id)).toEqual(["end"])
		expect(result.parts[1].chapters[0].index).toBe(2)
	})

	it("finds the part of a chapter position", () => {
		const { parts: grouped } = groupIntoParts(chapters, parts)
		expect(partIndexOfChapter(grouped, 3)).toBe(1)
		expect(partIndexOfChapter(grouped, 5)).toBe(-1)
	})
})

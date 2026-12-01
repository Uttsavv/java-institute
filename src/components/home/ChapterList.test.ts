import { describe, expect, it } from "@effect/vitest"
import { Schema } from "effect"
import {
	ChapterId,
	ChapterManifest,
	ChapterMetadata,
	GroupId,
	ManifestGroupEntry,
	ManifestSectionEntry,
	SectionId,
} from "@/lib/tooling/types"
import { computeChapterProgress, findResumeTarget, findSelectableChapterIndex } from "./ChapterList"

const chapterId = Schema.decodeSync(ChapterId)
const sectionId = Schema.decodeSync(SectionId)
const groupId = Schema.decodeSync(GroupId)

const chapters: ChapterMetadata[] = [
	new ChapterMetadata({ id: chapterId("intro"), title: "Intro", order: 1, sectionsCount: 2 }),
	new ChapterMetadata({ id: chapterId("coming"), title: "Coming", order: 2, comingSoon: true }),
	new ChapterMetadata({ id: chapterId("basics"), title: "Basics", order: 3, sectionsCount: 2 }),
]

describe("ChapterList helpers", () => {
	it("skips comingSoon chapters during keyboard navigation", () => {
		expect(findSelectableChapterIndex(chapters, -1, 1)).toBe(0)
		expect(findSelectableChapterIndex(chapters, -1, -1)).toBe(2)
		expect(findSelectableChapterIndex(chapters, 0, 1)).toBe(2)
		expect(findSelectableChapterIndex(chapters, 2, -1)).toBe(0)
		expect(findSelectableChapterIndex(chapters, 0, -1)).toBe(0)
		expect(findSelectableChapterIndex(chapters, 2, 1)).toBe(2)
	})

	it("computes per-chapter published progress and next continue target", () => {
		const manifests = new Map<string, ChapterManifest>([
			[
				"intro",
				new ChapterManifest({
					id: chapterId("intro"),
					title: "Intro",
					sections: [
						new ManifestSectionEntry({ id: sectionId("s1"), file: "s1.json" }),
						new ManifestSectionEntry({ id: sectionId("s2"), file: "s2.json" }),
					],
					groups: [
						new ManifestGroupEntry({
							id: groupId("g1"),
							title: "G1",
							sectionIds: [sectionId("s1"), sectionId("s2")],
						}),
					],
				}),
			],
			[
				"basics",
				new ChapterManifest({
					id: chapterId("basics"),
					title: "Basics",
					sections: [
						new ManifestSectionEntry({ id: sectionId("b1"), file: "b1.json" }),
						new ManifestSectionEntry({ id: sectionId("b2"), file: "b2.json" }),
					],
					groups: [
						new ManifestGroupEntry({
							id: groupId("g1"),
							title: "G1",
							sectionIds: [sectionId("b1"), sectionId("b2")],
						}),
					],
				}),
			],
		])

		const result = computeChapterProgress(chapters, { intro: ["s1", "s2"], basics: ["b1"] }, manifests)

		expect(result.progressMap.get("intro")).toEqual({ total: 2, completed: 2 })
		expect(result.progressMap.get("basics")).toEqual({ total: 2, completed: 1 })
		expect(result.continueTarget).toEqual({ chapterId: "basics", sectionId: "b2" })
	})

	describe("findResumeTarget", () => {
		const course: ChapterMetadata[] = [
			new ChapterMetadata({ id: chapterId("intro"), title: "Intro", order: 1 }),
			new ChapterMetadata({ id: chapterId("setup"), title: "Setup", order: 2 }),
			new ChapterMetadata({ id: chapterId("later"), title: "Later", order: 3, comingSoon: true }),
			new ChapterMetadata({ id: chapterId("strings"), title: "Strings", order: 4 }),
			new ChapterMetadata({ id: chapterId("loops"), title: "Loops", order: 5 }),
		]
		const manifest = (id: string, ids: string[]) =>
			new ChapterManifest({
				id: chapterId(id),
				title: id,
				sections: ids.map((s) => new ManifestSectionEntry({ id: sectionId(s), file: `${s}.json` })),
				groups: [new ManifestGroupEntry({ id: groupId("g"), title: "G", sectionIds: ids.map((s) => sectionId(s)) })],
			})
		const manifests = new Map<string, ChapterManifest>([
			["intro", manifest("intro", ["i1", "i2"])],
			["setup", manifest("setup", ["s1", "s2", "s3"])],
			["strings", manifest("strings", ["t1", "t2", "t3", "t4"])],
			["loops", manifest("loops", ["l1", "l2"])],
		])

		it("goes to the last-read section when it is unfinished, even with an earlier section skipped", () => {
			const done = { intro: ["i1", "i2"], setup: ["s1", "s2"], strings: ["t1", "t2", "t3"] }
			expect(
				findResumeTarget(course, done, manifests, { chapterId: "strings", lastSections: { strings: "t4" } }),
			).toEqual({ chapterId: "strings", sectionId: "t4" })
		})

		it("moves on to the next unfinished section after the last-read one, across chapters", () => {
			const done = { strings: ["t3", "t4"] }
			expect(
				findResumeTarget(course, done, manifests, { chapterId: "strings", lastSections: { strings: "t3" } }),
			).toEqual({ chapterId: "loops", sectionId: "l1" })
		})

		it("starts at the first unfinished section of the last chapter when it has no saved section", () => {
			expect(findResumeTarget(course, { setup: ["s1"] }, manifests, { chapterId: "setup", lastSections: {} })).toEqual({
				chapterId: "setup",
				sectionId: "s2",
			})
		})

		it("falls back to the first unfinished section anywhere when everything after the last read is done", () => {
			const done = { setup: ["s1", "s2", "s3"], strings: ["t1", "t2", "t3", "t4"], loops: ["l1", "l2"] }
			expect(
				findResumeTarget(course, done, manifests, { chapterId: "strings", lastSections: { strings: "t4" } }),
			).toEqual({ chapterId: "intro", sectionId: "i1" })
		})

		it("without a recorded last chapter, uses the furthest chapter with a saved position or progress", () => {
			const done = { intro: ["i1", "i2"], setup: ["s1"], strings: ["t1"] }
			expect(findResumeTarget(course, done, manifests, { chapterId: null, lastSections: { strings: "t3" } })).toEqual({
				chapterId: "strings",
				sectionId: "t3",
			})
			expect(findResumeTarget(course, {}, manifests)).toEqual({ chapterId: "intro", sectionId: "i1" })
		})

		it("returns null when the course is finished", () => {
			const all = {
				intro: ["i1", "i2"],
				setup: ["s1", "s2", "s3"],
				strings: ["t1", "t2", "t3", "t4"],
				loops: ["l1", "l2"],
			}
			expect(findResumeTarget(course, all, manifests, { chapterId: "loops", lastSections: {} })).toBe(null)
		})
	})
})

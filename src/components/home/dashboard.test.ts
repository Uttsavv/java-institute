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
import { describeNextSection, humanizeSectionId, sectionExcerpt, summarizeDashboard } from "./dashboard"

const chapterId = Schema.decodeSync(ChapterId)
const sectionId = Schema.decodeSync(SectionId)
const groupId = Schema.decodeSync(GroupId)

const chapters = [
	new ChapterMetadata({ id: chapterId("intro"), title: "Intro", order: 1, sectionsCount: 2 }),
	new ChapterMetadata({ id: chapterId("basics"), title: "Basics", order: 2, sectionsCount: 4 }),
	new ChapterMetadata({ id: chapterId("more"), title: "More", order: 3, sectionsCount: 2 }),
]

describe("home dashboard helpers", () => {
	it("summarizes chapters, sections and the latest finished chapters", () => {
		const summary = summarizeDashboard(
			chapters,
			new Map([
				["intro", { total: 2, completed: 2 }],
				["basics", { total: 4, completed: 1 }],
				["more", { total: 2, completed: 0 }],
			]),
		)
		expect(summary.chaptersDone).toBe(1)
		expect(summary.sectionsDone).toBe(3)
		expect(summary.sectionsTotal).toBe(8)
		expect(summary.percent).toBe(37)
		expect(summary.segments.map((s) => s.state)).toEqual(["done", "partial", "empty"])
		expect(summary.recentlyCompleted.map((s) => s.id)).toEqual(["intro"])
		expect(summary.hasAnyProgress).toBe(true)
	})

	it("reports a fresh learner with no progress", () => {
		const summary = summarizeDashboard(chapters, new Map([["intro", { total: 2, completed: 0 }]]))
		expect(summary.hasAnyProgress).toBe(false)
		expect(summary.percent).toBe(0)
		expect(summary.recentlyCompleted).toEqual([])
	})

	it("describes the next section with its position and group", () => {
		const manifest = new ChapterManifest({
			id: chapterId("basics"),
			title: "Basics",
			sections: ["a", "b-two", "c"].map((id) => new ManifestSectionEntry({ id: sectionId(id), file: `${id}.json` })),
			groups: [
				new ManifestGroupEntry({ id: groupId("g1"), title: "Start", sectionIds: [sectionId("a")] }),
				new ManifestGroupEntry({
					id: groupId("g2"),
					title: "Middle",
					sectionIds: [sectionId("b-two"), sectionId("c")],
				}),
			],
		})
		const next = describeNextSection(
			chapters,
			{ chapterId: "basics", sectionId: "b-two" },
			new Map([["basics", manifest]]),
		)
		expect(next).toMatchObject({
			chapterNumber: 2,
			sectionNumber: 2,
			sectionCount: 3,
			groupTitle: "Middle",
			sectionTitle: "B two",
		})
		expect(describeNextSection(chapters, null, new Map())).toBeNull()
	})

	it("formats section ids and excerpts", () => {
		expect(humanizeSectionId("welcome-controls")).toBe("Welcome controls")
		expect(sectionExcerpt("First one.  Second one.")).toBe("First one.")
		expect(sectionExcerpt("No full stop here")).toBe("No full stop here")
		expect(sectionExcerpt(`${"word ".repeat(60)}end.`, 50).endsWith("…")).toBe(true)
	})
})

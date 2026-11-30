import { getPublishedSectionIds } from "@/lib/content/manifest"
import type { ChapterManifest, ChapterMetadata } from "@/lib/tooling/types"
import type { ChapterProgress, ContinueTarget } from "./ChapterList"

export type SegmentState = "done" | "partial" | "empty" | "later"

export interface ChapterSegment {
	readonly id: string
	readonly number: number
	readonly title: string
	readonly state: SegmentState
	/** Completed share of the chapter's sections, 0 to 1. */
	readonly fraction: number
}

export interface NextSection {
	readonly chapter: ChapterMetadata
	readonly chapterNumber: number
	readonly sectionId: string
	/** 1-based position of the section within the chapter. */
	readonly sectionNumber: number
	readonly sectionCount: number
	readonly groupTitle: string | undefined
	readonly sectionTitle: string
}

export interface DashboardSummary {
	readonly chapterCount: number
	readonly chaptersDone: number
	readonly sectionsDone: number
	readonly sectionsTotal: number
	/** Whole percent of published sections completed (0 to 100, floored so 100 means everything). */
	readonly percent: number
	readonly segments: readonly ChapterSegment[]
	/** Up to `limit` completed chapters, latest in course order first. */
	readonly recentlyCompleted: readonly ChapterSegment[]
	readonly hasAnyProgress: boolean
}

/** "welcome-controls" -> "Welcome controls" */
export function humanizeSectionId(id: string): string {
	const words = id.split(/[-_]+/).filter(Boolean)
	if (words.length === 0) return id
	const text = words.join(" ")
	return text.charAt(0).toUpperCase() + text.slice(1)
}

/** First sentence of a narration transcript, trimmed to a readable teaser. */
export function sectionExcerpt(text: string, maxLength = 170): string {
	const clean = text.replace(/\s+/g, " ").trim()
	const match = clean.match(/^.+?[.!?](?=\s|$)/)
	const sentence = match ? match[0] : clean
	if (sentence.length <= maxLength) return sentence
	const cut = sentence.slice(0, maxLength)
	const lastSpace = cut.lastIndexOf(" ")
	return `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).replace(/[,;:]$/, "")}…`
}

export function summarizeDashboard(
	chapters: readonly ChapterMetadata[],
	chapterProgress: ReadonlyMap<string, ChapterProgress>,
	recentLimit = 3,
): DashboardSummary {
	let sectionsDone = 0
	let sectionsTotal = 0
	let hasAnyProgress = false

	const segments = chapters.map((chapter, index): ChapterSegment => {
		const progress = chapterProgress.get(chapter.id)
		let state: SegmentState = "empty"
		let fraction = 0
		if (chapter.comingSoon) state = "later"
		else if (progress && progress.total > 0) {
			const completed = Math.min(progress.completed, progress.total)
			sectionsDone += completed
			sectionsTotal += progress.total
			if (completed > 0) hasAnyProgress = true
			fraction = completed / progress.total
			state = completed >= progress.total ? "done" : completed > 0 ? "partial" : "empty"
		}
		return { id: chapter.id, number: index + 1, title: chapter.title, state, fraction }
	})

	const done = segments.filter((s) => s.state === "done")
	return {
		chapterCount: chapters.length,
		chaptersDone: done.length,
		sectionsDone,
		sectionsTotal,
		percent: sectionsTotal > 0 ? Math.floor((sectionsDone / sectionsTotal) * 100) : 0,
		segments,
		recentlyCompleted: done.slice(-recentLimit).reverse(),
		hasAnyProgress,
	}
}

export function describeNextSection(
	chapters: readonly ChapterMetadata[],
	target: ContinueTarget | null,
	manifestByChapter: ReadonlyMap<string, ChapterManifest>,
): NextSection | null {
	if (!target) return null
	const chapterIndex = chapters.findIndex((c) => c.id === target.chapterId)
	const chapter = chapters[chapterIndex]
	if (!chapter) return null
	const manifest = manifestByChapter.get(chapter.id)
	const sectionIds = manifest ? getPublishedSectionIds(manifest) : []
	const position = sectionIds.indexOf(target.sectionId)
	const group = manifest?.groups?.find((g) => g.sectionIds.some((id) => id === target.sectionId))
	return {
		chapter,
		chapterNumber: chapterIndex + 1,
		sectionId: target.sectionId,
		sectionNumber: position >= 0 ? position + 1 : 1,
		sectionCount: sectionIds.length || (chapter.sectionsCount ?? 0),
		groupTitle: group?.title,
		sectionTitle: humanizeSectionId(target.sectionId),
	}
}

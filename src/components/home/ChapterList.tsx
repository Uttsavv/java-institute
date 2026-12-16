import { getPublishedSectionCount, getPublishedSectionIds } from "@/lib/content/manifest"
import type { ChapterManifest, ChapterMetadata } from "@/lib/tooling/types"

export interface ChapterProgress {
	total: number
	completed: number
}

export interface ContinueTarget {
	chapterId: string
	sectionId: string
}

export function findSelectableChapterIndex(
	chapters: readonly ChapterMetadata[],
	from: number,
	direction: 1 | -1,
): number {
	if (from < 0) {
		if (direction === 1) return chapters.findIndex((c) => !c.comingSoon)
		for (let i = chapters.length - 1; i >= 0; i -= 1) {
			if (!chapters[i].comingSoon) return i
		}
		return -1
	}

	for (let next = from + direction; next >= 0 && next < chapters.length; next += direction) {
		if (!chapters[next].comingSoon) return next
	}
	return from
}

/** Where the learner was reading: the chapter opened last and each chapter's last section (localStorage). */
export interface LastRead {
	readonly chapterId: string | null
	readonly lastSections: Readonly<Record<string, string>>
}

const NO_LAST_READ: LastRead = { chapterId: null, lastSections: {} }

/**
 * Resume target: the section the learner was on in the chapter they read last, if unfinished; otherwise
 * the next unfinished section after it in course order; otherwise the first unfinished section anywhere.
 * Without a recorded last chapter (older saves), the furthest chapter with a saved position or completions
 * stands in for it. A skipped early section therefore never drags the learner back.
 */
export function findResumeTarget(
	chapters: readonly ChapterMetadata[],
	completedByChapter: Record<string, string[]>,
	manifestByChapter: ReadonlyMap<string, ChapterManifest>,
	lastRead: LastRead = NO_LAST_READ,
): ContinueTarget | null {
	const course = chapters
		.filter((c) => !c.comingSoon && manifestByChapter.has(c.id))
		.map((c) => {
			const manifest = manifestByChapter.get(c.id)!
			return {
				id: c.id,
				ids: getPublishedSectionIds(manifest),
				done: new Set(completedByChapter[c.id] ?? []),
			}
		})
		.filter((c) => c.ids.length > 0)

	const firstUnfinished = (from: number, fromSection: number): ContinueTarget | null => {
		for (let ci = from; ci < course.length; ci++) {
			const chapter = course[ci]
			const start = ci === from ? fromSection : 0
			for (let si = Math.max(0, start); si < chapter.ids.length; si++) {
				if (!chapter.done.has(chapter.ids[si])) return { chapterId: chapter.id, sectionId: chapter.ids[si] }
			}
		}
		return null
	}

	let anchor = lastRead.chapterId ? course.findIndex((c) => c.id === lastRead.chapterId) : -1
	if (anchor < 0) {
		for (let ci = course.length - 1; ci >= 0; ci--) {
			const c = course[ci]
			if (lastRead.lastSections[c.id] || c.done.size > 0) {
				anchor = ci
				break
			}
		}
	}

	if (anchor >= 0) {
		const chapter = course[anchor]
		const lastSection = lastRead.lastSections[chapter.id]
		const at = lastSection ? chapter.ids.indexOf(lastSection) : -1
		const target = firstUnfinished(anchor, Math.max(0, at))
		if (target) return target
	}
	return firstUnfinished(0, 0)
}

export function computeChapterProgress(
	chapters: readonly ChapterMetadata[],
	completedByChapter: Record<string, string[]>,
	manifestByChapter: ReadonlyMap<string, ChapterManifest>,
	lastRead: LastRead = NO_LAST_READ,
): {
	progressMap: Map<string, ChapterProgress>
	continueTarget: ContinueTarget | null
} {
	const progressMap = new Map<string, ChapterProgress>()

	for (const chapter of chapters) {
		const completedSectionIds = completedByChapter[chapter.id] ?? []
		const manifest = manifestByChapter.get(chapter.id)
		const total = chapter.sectionsCount ?? (manifest ? getPublishedSectionCount(manifest) : undefined)
		const publishedIds = manifest ? new Set(getPublishedSectionIds(manifest)) : null
		const completed = publishedIds
			? completedSectionIds.filter((id) => publishedIds.has(id)).length
			: completedSectionIds.length

		if (typeof total === "number") {
			progressMap.set(chapter.id, { total, completed })
		}
	}

	return {
		progressMap,
		continueTarget: findResumeTarget(chapters, completedByChapter, manifestByChapter, lastRead),
	}
}

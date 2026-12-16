import type { ChapterMetadata } from "@/lib/tooling/types"

/** The course split into a handful of parts, so the home page shows a short path instead of 87 rows. */
export interface PartDefinition {
	readonly id: string
	readonly title: string
	readonly blurb: string
	/** First and last chapter ids of the part, inclusive, in course order. */
	readonly from: string
	readonly to: string
}

export const PARTS: readonly PartDefinition[] = [
	{
		id: "first-steps",
		title: "First Steps",
		blurb: "Set up Java and write your first programs.",
		from: "intro",
		to: "standard-input",
	},
	{
		id: "control-flow",
		title: "Control Flow",
		blurb: "Decisions, loops, arrays and methods.",
		from: "branching",
		to: "project-ascii-art",
	},
	{
		id: "objects",
		title: "Objects",
		blurb: "Classes, enums, exceptions and switch.",
		from: "null",
		to: "project-tic-tac-toe",
	},
	{
		id: "bigger-programs",
		title: "Bigger Programs",
		blurb: "Files, packages, visibility and records.",
		from: "code-is-read",
		to: "project-data-visualization",
	},
	{
		id: "library",
		title: "The Library",
		blurb: "Generics, interfaces, collections and inheritance.",
		from: "object",
		to: "project-music-maker",
	},
	{
		id: "modern-java",
		title: "Modern Java",
		blurb: "Modules, lambdas, streams and what's new.",
		from: "modules",
		to: "java-27-previews",
	},
	{
		id: "dsa",
		title: "Collections & DSA",
		blurb: "Everything you reach for in coding interviews.",
		from: "collections-ii",
		to: "dynamic-programming",
	},
]

export interface IndexedChapter {
	readonly chapter: ChapterMetadata
	/** Position in the full course list (0-based). */
	readonly index: number
}

export interface CoursePart {
	readonly definition: PartDefinition
	readonly chapters: readonly IndexedChapter[]
}

/** Groups the ordered chapter list into parts. Chapters outside every part come back as `extras`. */
export function groupIntoParts(
	chapters: readonly ChapterMetadata[],
	parts: readonly PartDefinition[] = PARTS,
): { parts: CoursePart[]; extras: IndexedChapter[] } {
	const indexOf = new Map<string, number>(chapters.map((c, i) => [c.id, i]))
	const claimed = new Set<number>()
	const grouped: CoursePart[] = []
	for (const definition of parts) {
		const start = indexOf.get(definition.from)
		const end = indexOf.get(definition.to)
		if (start === undefined || end === undefined || end < start) continue
		const members: IndexedChapter[] = []
		for (let i = start; i <= end; i++) {
			if (claimed.has(i)) continue
			claimed.add(i)
			members.push({ chapter: chapters[i], index: i })
		}
		if (members.length > 0) grouped.push({ definition, chapters: members })
	}
	const extras = chapters.flatMap((chapter, index) => (claimed.has(index) ? [] : [{ chapter, index }]))
	return { parts: grouped, extras }
}

/** Index of the part holding the given course position, or -1. */
export function partIndexOfChapter(parts: readonly CoursePart[], chapterIndex: number): number {
	return parts.findIndex((p) => p.chapters.some((c) => c.index === chapterIndex))
}

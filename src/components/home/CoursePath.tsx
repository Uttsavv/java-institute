import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react"
import { Link } from "@tanstack/react-router"
import { ChapterProgressRing } from "@/components/chapters/progress/ChapterProgressRing"
import type { ChapterMetadata } from "@/lib/tooling/types"
import type { ChapterProgress } from "./ChapterList"
import { type CoursePart, groupIntoParts, type IndexedChapter } from "./parts"

interface CoursePathProps {
	chapters: readonly ChapterMetadata[]
	chapterProgress: ReadonlyMap<string, ChapterProgress>
	progressLoading: boolean
	/** Part ids currently open. */
	openParts: ReadonlySet<string>
	onTogglePart: (partId: string) => void
	/** Chapter id the learner will continue with, marked in the list. */
	currentChapterId: string | undefined
	selectedIndex: number
	registerItemRef: (index: number, el: HTMLElement | null) => void
	onChapterClick: () => void
}

function isDone(progress: ChapterProgress | undefined) {
	return !!progress && progress.total > 0 && progress.completed >= progress.total
}

/** The whole course as a short list of parts; each part opens to show its chapters. */
export function CoursePath(props: CoursePathProps) {
	const { parts, extras } = groupIntoParts(props.chapters)

	return (
		<section aria-label="Course" className="px-5 sm:px-8 pb-4">
			<h2 className="text-xs uppercase tracking-[0.25em] text-fg-subtle mb-3">The course</h2>
			<ol className="border-t border-[var(--border-subtle)]">
				{parts.map((part, i) => (
					<PartRow key={part.definition.id} part={part} number={i + 1} {...props} />
				))}
			</ol>
			{extras.length > 0 && (
				<ul className="mt-2">
					{extras.map((item) => (
						<ChapterRow key={item.chapter.id} item={item} {...props} />
					))}
				</ul>
			)}
		</section>
	)
}

function PartRow({ part, number, ...props }: CoursePathProps & { part: CoursePart; number: number }) {
	const { definition, chapters } = part
	const open = props.openParts.has(definition.id)
	const done = chapters.filter((c) => isDone(props.chapterProgress.get(c.chapter.id))).length
	const complete = !props.progressLoading && done === chapters.length
	const isCurrent = chapters.some((c) => c.chapter.id === props.currentChapterId)
	const panelId = `part-${definition.id}`

	return (
		<li className="border-b border-[var(--border-subtle)]">
			<button
				type="button"
				aria-expanded={open}
				aria-controls={panelId}
				onClick={() => props.onTogglePart(definition.id)}
				className="group w-full flex items-center gap-4 py-4 text-left cursor-default"
			>
				<span
					aria-hidden
					className={`flex-none size-8 flex items-center justify-center rounded-full text-xs tabular-nums border ${
						complete
							? "border-[var(--color-success)] text-[var(--color-success-bright)]"
							: isCurrent
								? "border-line-strong text-fg"
								: "border-line text-fg-subtle"
					}`}
				>
					{complete ? <CheckIcon size={14} weight="bold" /> : number}
				</span>
				<span className="flex-1 min-w-0">
					<span className="flex items-baseline gap-2">
						<span className={`text-base font-medium ${isCurrent || open ? "text-fg" : "text-fg"}`}>
							{definition.title}
						</span>
						{isCurrent && !open && <span className="text-[11px] text-fg-subtle">you're here</span>}
					</span>
					<span className="block mt-0.5 text-sm text-fg-subtle">{definition.blurb}</span>
				</span>
				<span className="flex-none flex items-center gap-3 text-xs tabular-nums text-fg-faint">
					{!props.progressLoading && (
						<span className={done > 0 ? "" : "hidden sm:inline"}>
							{done > 0 ? `${done}/${chapters.length}` : `${chapters.length} chapters`}
						</span>
					)}
					<CaretDownIcon
						size={14}
						weight="bold"
						className={`text-fg-faint group-hover:text-fg-muted transition-transform ${open ? "rotate-180" : ""}`}
					/>
				</span>
			</button>
			{open && (
				<ul id={panelId} className="pb-3 pl-12">
					{chapters.map((item) => (
						<ChapterRow key={item.chapter.id} item={item} {...props} />
					))}
				</ul>
			)}
		</li>
	)
}

function ChapterRow({ item, ...props }: CoursePathProps & { item: IndexedChapter }) {
	const { chapter, index } = item
	const progress = props.chapterProgress.get(chapter.id)
	const isSelected = index === props.selectedIndex
	const isCurrent = chapter.id === props.currentChapterId
	const started = !!progress && progress.completed > 0

	return (
		<li>
			<Link
				ref={(el) => props.registerItemRef(index, el)}
				to="/chapters/$chapter"
				params={{ chapter: chapter.id }}
				onClick={props.onChapterClick}
				title={chapter.description}
				className={`group flex items-center gap-3 px-3 -mx-3 py-2 cursor-default ${
					isSelected ? "bg-raised" : "hover:bg-surface"
				}`}
			>
				<span aria-hidden className="w-6 flex-none text-xs tabular-nums text-fg-faint">
					{index + 1}
				</span>
				<span
					className={`flex-1 min-w-0 truncate text-[15px] ${
						isCurrent ? "text-fg" : isDone(progress) ? "text-fg-subtle" : "text-fg group-hover:text-fg"
					}`}
				>
					{chapter.title}
				</span>
				{isCurrent && <span className="flex-none text-[11px] text-fg-subtle">next</span>}
				{!props.progressLoading && started && progress && (
					<span className="flex-none">
						<ChapterProgressRing completed={progress.completed} total={progress.total} size={14} />
					</span>
				)}
			</Link>
		</li>
	)
}

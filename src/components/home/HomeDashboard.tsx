import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon, PlayIcon } from "@phosphor-icons/react"
import { Link } from "@tanstack/react-router"
import type { Ref } from "react"
import { BOOK_URL } from "@/lib/site"
import type { ChapterManifest, ChapterMetadata } from "@/lib/tooling/types"
import type { ChapterProgress, ContinueTarget } from "./ChapterList"
import {
	type ChapterSegment,
	type DashboardSummary,
	describeNextSection,
	type NextSection,
	summarizeDashboard,
} from "./dashboard"

const JAVA_VERSION = 25

interface HomeDashboardProps {
	chapters: readonly ChapterMetadata[]
	chapterProgress: ReadonlyMap<string, ChapterProgress>
	continueTarget: ContinueTarget | null
	manifestByChapter: ReadonlyMap<string, ChapterManifest>
	nextExcerpt: string | null
	loading: boolean
	/** Show the "press Enter" hint (only when Enter would actually resume). */
	showEnterHint: boolean
	/** Attached to the primary call to action so the page can tell when it scrolls out of view. */
	ctaRef?: Ref<HTMLDivElement>
	onContinue: (target: ContinueTarget) => void
	onChapterClick: () => void
	onBrowseChapters: () => void
}

const labelClass = "text-[11px] uppercase tracking-[0.3em] text-white/45"

export function HomeDashboard(props: HomeDashboardProps) {
	const { chapters, chapterProgress, continueTarget, manifestByChapter, loading } = props

	if (loading) return <DashboardSkeleton />

	const summary = summarizeDashboard(chapters, chapterProgress)
	const next = describeNextSection(chapters, continueTarget, manifestByChapter)
	const finished = !next && summary.sectionsTotal > 0 && summary.sectionsDone >= summary.sectionsTotal

	return (
		<section aria-label="Your progress" className="border-b border-[var(--border-subtle)]">
			<div ref={props.ctaRef}>
				{next ? (
					<UpNextCard
						next={next}
						isNewLearner={!summary.hasAnyProgress}
						excerpt={props.nextExcerpt}
						showEnterHint={props.showEnterHint}
						onStart={() => props.onContinue({ chapterId: next.chapter.id, sectionId: next.sectionId })}
					/>
				) : finished ? (
					<FinishedCard summary={summary} onBrowseChapters={props.onBrowseChapters} />
				) : null}
			</div>

			<ProgressPanel
				summary={summary}
				nextChapterId={next?.chapter.id}
				isNewLearner={!summary.hasAnyProgress}
				onChapterClick={props.onChapterClick}
			/>

			{summary.recentlyCompleted.length > 0 && (
				<RecentlyCompleted summary={summary} onChapterClick={props.onChapterClick} />
			)}

			<p className="px-5 py-3 border-t border-[var(--border-subtle)] bg-white/[0.02] text-xs text-white/40 leading-relaxed">
				Following the free book{" "}
				<a
					href={BOOK_URL}
					target="_blank"
					rel="noopener noreferrer"
					className="underline underline-offset-2 hover:text-white/70"
				>
					Modern Java
				</a>{" "}
				by Ethan McCue. Progress is saved locally in your browser.
			</p>
		</section>
	)
}

function UpNextCard({
	next,
	isNewLearner,
	excerpt,
	showEnterHint,
	onStart,
}: {
	next: NextSection
	isNewLearner: boolean
	excerpt: string | null
	showEnterHint: boolean
	onStart: () => void
}) {
	const { chapter } = next
	const sectionLabel =
		next.sectionCount > 0 ? `Section ${next.sectionNumber} of ${next.sectionCount}` : `Section ${next.sectionNumber}`
	const showGroup = next.groupTitle && next.groupTitle.toLowerCase() !== next.sectionTitle.toLowerCase()

	return (
		<div className="px-5 pt-5 pb-5 sm:pt-6">
			<div className="flex items-center justify-between gap-4">
				<span className={labelClass}>{isNewLearner ? "Start here" : "Up next"}</span>
				<span className="text-xs tabular-nums text-white/35">
					{isNewLearner
						? `${next.sectionCount} short sections`
						: `Chapter ${String(next.chapterNumber).padStart(2, "0")}`}
				</span>
			</div>

			<h2 className="mt-3 text-2xl sm:text-[28px] leading-tight font-medium text-white">
				{isNewLearner ? `Chapter ${next.chapterNumber}: ${chapter.title}` : chapter.title}
			</h2>
			{chapter.description && <p className="mt-1.5 text-sm text-white/55 leading-relaxed">{chapter.description}</p>}

			{isNewLearner ? (
				<p className="mt-4 text-sm text-white/70 leading-relaxed">
					A voice-narrated walk through modern Java, one small idea at a time. Each lesson is read aloud while the code
					builds up beside it.
				</p>
			) : (
				<div className="mt-4 border-l-2 border-[var(--color-success)] pl-4 py-0.5">
					<p className="text-xs text-white/40 tabular-nums">
						{sectionLabel}
						{showGroup && <span className="text-white/30"> · {next.groupTitle}</span>}
					</p>
					<p className="mt-1 text-[15px] text-white/90">{next.sectionTitle}</p>
					<p className="mt-1 text-sm text-white/50 leading-relaxed min-h-[1.25rem]">{excerpt ?? "\u00a0"}</p>
				</div>
			)}

			<div className="mt-5 flex items-center gap-4">
				<button
					type="button"
					onClick={onStart}
					className="group inline-flex items-center gap-2 h-10 px-5 bg-white text-black text-xs font-medium uppercase tracking-[0.25em] hover:bg-white/85 cursor-default"
				>
					<PlayIcon size={12} weight="fill" />
					<span>{isNewLearner ? "Start" : "Resume"}</span>
					<ArrowRightIcon size={14} weight="bold" className="transition-transform group-hover:translate-x-0.5" />
				</button>
				{showEnterHint && (
					<span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-white/40">
						or press <kbd className="px-1.5 py-0.5 bg-white/10 text-white/60 text-[10px] font-medium">Enter</kbd>
					</span>
				)}
			</div>
		</div>
	)
}

function FinishedCard({ summary, onBrowseChapters }: { summary: DashboardSummary; onBrowseChapters: () => void }) {
	return (
		<div className="px-5 pt-6 pb-5">
			<span className={labelClass}>Course complete</span>
			<h2 className="mt-3 flex items-center gap-3 text-2xl sm:text-[28px] leading-tight font-medium text-white">
				<CheckIcon size={24} weight="bold" className="text-[var(--color-success-bright)] flex-none" />
				You finished all {summary.chapterCount} chapters
			</h2>
			<p className="mt-2 text-sm text-white/55 leading-relaxed">
				Every one of the {summary.sectionsTotal.toLocaleString()} sections is done. Revisit any chapter below, or keep
				going with the book for exercises and deeper detail.
			</p>
			<div className="mt-5 flex flex-wrap items-center gap-3">
				<a
					href={BOOK_URL}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-2 h-10 px-5 bg-white text-black text-xs font-medium uppercase tracking-[0.25em] hover:bg-white/85 cursor-default"
				>
					<span>Open the book</span>
					<ArrowUpRightIcon size={14} weight="bold" />
				</a>
				<button
					type="button"
					onClick={onBrowseChapters}
					className="inline-flex items-center gap-2 h-10 px-4 border border-[var(--border-subtle)] text-xs uppercase tracking-[0.25em] text-white/60 hover:text-white hover:bg-white/5 cursor-default"
				>
					<span>Browse chapters</span>
					<ArrowDownIcon size={14} weight="bold" />
				</button>
			</div>
		</div>
	)
}

function Stat({ value, unit, label }: { value: string; unit?: string; label: string }) {
	return (
		<div className="min-w-0">
			<div className="text-xl sm:text-2xl font-medium text-white tabular-nums leading-none whitespace-nowrap">
				{value}
				{unit && <span className="text-sm text-white/35 font-normal"> {unit}</span>}
			</div>
			<div className="mt-1.5 text-[11px] uppercase tracking-[0.2em] text-white/40 whitespace-nowrap">{label}</div>
		</div>
	)
}

function ProgressPanel({
	summary,
	nextChapterId,
	isNewLearner,
	onChapterClick,
}: {
	summary: DashboardSummary
	nextChapterId: string | undefined
	isNewLearner: boolean
	onChapterClick: () => void
}) {
	return (
		<div className="px-5 py-5 border-t border-[var(--border-subtle)]">
			<div className="flex items-center justify-between gap-4">
				<span className={labelClass}>Progress</span>
				{isNewLearner && (
					<span className="text-xs text-white/35 truncate">
						{summary.chapterCount} chapters · Java {JAVA_VERSION} · voice narrated
					</span>
				)}
			</div>

			<div className="mt-4 grid grid-cols-3 gap-4">
				<Stat value={`${summary.chaptersDone}`} unit={`/ ${summary.chapterCount}`} label="Chapters" />
				<Stat value={`${summary.percent}%`} label="Complete" />
				<Stat
					value={summary.sectionsDone.toLocaleString()}
					unit={`/ ${summary.sectionsTotal.toLocaleString()}`}
					label="Sections"
				/>
			</div>

			<ChapterMap segments={summary.segments} nextChapterId={nextChapterId} onChapterClick={onChapterClick} />
		</div>
	)
}

function segmentFill(segment: ChapterSegment) {
	if (segment.state === "done") return "100%"
	if (segment.state === "partial") return `${Math.max(segment.fraction * 100, 15)}%`
	return "0%"
}

function SegmentBar({ segment, isNext }: { segment: ChapterSegment; isNext: boolean }) {
	return (
		<span
			className={`relative block w-full overflow-hidden ${isNext ? "h-4 bg-white/25" : "h-3 bg-white/[0.09] group-hover:bg-white/25"}`}
		>
			<span
				className={`absolute inset-x-0 bottom-0 ${segment.state === "done" ? "bg-[var(--color-success)] group-hover:bg-[var(--color-success-bright)]" : "bg-[var(--color-success-mid)]"}`}
				style={{ height: segmentFill(segment) }}
			/>
		</span>
	)
}

function ChapterMap({
	segments,
	nextChapterId,
	onChapterClick,
}: {
	segments: readonly ChapterSegment[]
	nextChapterId: string | undefined
	onChapterClick: () => void
}) {
	if (segments.length === 0) return null
	return (
		<div className="mt-5">
			<nav aria-label="Chapter map" className="flex items-end gap-px sm:gap-[3px] h-4">
				{segments.map((segment) => {
					const isNext = segment.id === nextChapterId
					const label = `${segment.number}. ${segment.title}${
						segment.state === "done" ? " (done)" : segment.state === "partial" ? " (in progress)" : ""
					}`
					return segment.state === "later" ? (
						<span key={segment.id} title={label} className="flex-1 min-w-0 opacity-40">
							<SegmentBar segment={segment} isNext={isNext} />
						</span>
					) : (
						<Link
							key={segment.id}
							to="/chapters/$chapter"
							params={{ chapter: segment.id }}
							onClick={onChapterClick}
							title={label}
							aria-label={label}
							className="group flex-1 min-w-0 flex items-end h-full cursor-default"
						>
							<SegmentBar segment={segment} isNext={isNext} />
						</Link>
					)
				})}
			</nav>
			<div className="mt-2 flex justify-between text-[10px] tabular-nums text-white/30">
				<span>Ch 1</span>
				<span>Ch {segments.length}</span>
			</div>
		</div>
	)
}

function RecentlyCompleted({ summary, onChapterClick }: { summary: DashboardSummary; onChapterClick: () => void }) {
	const more = summary.chaptersDone - summary.recentlyCompleted.length
	return (
		<div className="px-5 py-4 border-t border-[var(--border-subtle)]">
			<div className="flex items-center justify-between gap-4">
				<span className={labelClass}>Finished</span>
				{more > 0 && <span className="text-xs text-white/35 tabular-nums">+{more} earlier</span>}
			</div>
			<ul className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--border-subtle)] border border-[var(--border-subtle)]">
				{summary.recentlyCompleted.map((segment) => (
					<li key={segment.id} className="bg-black">
						<Link
							to="/chapters/$chapter"
							params={{ chapter: segment.id }}
							onClick={onChapterClick}
							className="flex items-center gap-2.5 px-3 py-2 sm:py-2.5 hover:bg-white/[0.04] cursor-default min-w-0"
						>
							<CheckIcon size={13} weight="bold" className="flex-none text-[var(--color-success-bright)]" />
							<span className="flex-none text-xs tabular-nums text-white/30">
								{String(segment.number).padStart(2, "0")}
							</span>
							<span className="text-sm text-white/75 truncate">{segment.title}</span>
						</Link>
					</li>
				))}
			</ul>
		</div>
	)
}

function DashboardSkeleton() {
	return (
		<section aria-hidden className="border-b border-[var(--border-subtle)] animate-pulse">
			<div className="px-5 pt-6 pb-5">
				<div className="h-3 w-20 bg-white/10" />
				<div className="mt-4 h-7 w-56 bg-white/10" />
				<div className="mt-3 h-4 w-72 max-w-full bg-white/5" />
				<div className="mt-6 h-10 w-32 bg-white/10" />
			</div>
			<div className="px-5 py-5 border-t border-[var(--border-subtle)]">
				<div className="h-3 w-20 bg-white/10" />
				<div className="mt-4 h-6 w-full bg-white/5" />
				<div className="mt-5 h-3 w-full bg-white/5" />
			</div>
		</section>
	)
}

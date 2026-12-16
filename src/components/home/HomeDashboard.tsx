import { ArrowRightIcon, CheckIcon, PlayIcon } from "@phosphor-icons/react"
import { Link } from "@tanstack/react-router"
import { BOOK_URL } from "@/lib/site"
import type { ChapterManifest, ChapterMetadata } from "@/lib/tooling/types"
import type { ChapterProgress, ContinueTarget } from "./ChapterList"
import { describeNextSection, type NextSection, summarizeDashboard } from "./dashboard"

interface HomeDashboardProps {
	chapters: readonly ChapterMetadata[]
	chapterProgress: ReadonlyMap<string, ChapterProgress>
	continueTarget: ContinueTarget | null
	manifestByChapter: ReadonlyMap<string, ChapterManifest>
	nextExcerpt: string | null
	loading: boolean
	/** Show the "press Enter" hint (only when Enter would actually resume). */
	showEnterHint: boolean
	onContinue: (target: ContinueTarget) => void
	onChapterClick: () => void
}

/** The first chapter in course order that isn't finished: offered as a way back when resume points elsewhere. */
export function firstUnfinishedChapter(
	chapters: readonly ChapterMetadata[],
	chapterProgress: ReadonlyMap<string, ChapterProgress>,
): { chapter: ChapterMetadata; number: number } | null {
	for (let i = 0; i < chapters.length; i++) {
		const chapter = chapters[i]
		if (chapter.comingSoon) continue
		const progress = chapterProgress.get(chapter.id)
		if (!progress || progress.completed < progress.total) return { chapter, number: i + 1 }
	}
	return null
}

/** Top of the home page: one card that says what to do next, and nothing else competing with it. */
export function HomeDashboard(props: HomeDashboardProps) {
	const { chapters, chapterProgress, continueTarget, manifestByChapter, loading } = props
	if (loading) return <HeroSkeleton />

	const summary = summarizeDashboard(chapters, chapterProgress)
	const next = describeNextSection(chapters, continueTarget, manifestByChapter)
	const isNew = !summary.hasAnyProgress
	const earliest = firstUnfinishedChapter(chapters, chapterProgress)
	const showEarliest = next && earliest && earliest.number < next.chapterNumber

	return (
		<section aria-label="Continue learning" className="px-5 pt-8 pb-8 sm:px-8 sm:pt-12 sm:pb-10">
			<p className="text-sm text-fg-subtle">
				{isNew ? "Learn Java one short, narrated section at a time." : "Welcome back. Pick up where you left off."}
			</p>

			{next ? (
				<ContinueCard
					next={next}
					isNew={isNew}
					progress={chapterProgress.get(next.chapter.id)}
					excerpt={props.nextExcerpt}
					showEnterHint={props.showEnterHint}
					onStart={() => props.onContinue({ chapterId: next.chapter.id, sectionId: next.sectionId })}
				/>
			) : (
				<FinishedCard />
			)}

			{showEarliest && earliest && (
				<p className="mt-4 text-sm text-fg-subtle">
					Skipped ahead? Your first unfinished chapter is{" "}
					<Link
						to="/chapters/$chapter"
						params={{ chapter: earliest.chapter.id }}
						onClick={props.onChapterClick}
						className="text-fg-muted underline underline-offset-4 decoration-fg/25 hover:text-fg hover:decoration-fg/60 cursor-default"
					>
						{earliest.chapter.title}
					</Link>
					.
				</p>
			)}
		</section>
	)
}

function ContinueCard({
	next,
	isNew,
	progress,
	excerpt,
	showEnterHint,
	onStart,
}: {
	next: NextSection
	isNew: boolean
	progress: ChapterProgress | undefined
	excerpt: string | null
	showEnterHint: boolean
	onStart: () => void
}) {
	const fraction = progress && progress.total > 0 ? Math.min(1, progress.completed / progress.total) : 0
	const sectionLabel =
		next.sectionCount > 0 ? `Section ${next.sectionNumber} of ${next.sectionCount}` : `Section ${next.sectionNumber}`

	return (
		<button
			type="button"
			onClick={onStart}
			className="group mt-4 w-full text-left border border-line bg-surface hover:bg-raised hover:border-line-strong cursor-default transition-colors"
		>
			<div className="p-5 sm:p-6">
				<div className="flex items-center justify-between gap-4 text-xs text-fg-subtle">
					<span className="uppercase tracking-[0.25em]">{isNew ? "Start here" : "Continue"}</span>
					<span className="tabular-nums">Chapter {next.chapterNumber}</span>
				</div>
				<h2 className="mt-3 text-2xl sm:text-3xl leading-tight font-medium text-fg">{next.chapter.title}</h2>
				<p className="mt-2 text-sm text-fg-muted">
					{sectionLabel}
					{next.sectionTitle ? ` · ${next.sectionTitle}` : ""}
				</p>
				{excerpt && <p className="mt-4 text-[15px] leading-relaxed text-fg-muted line-clamp-2">{excerpt}</p>}

				<div className="mt-6 flex items-center gap-4">
					<span className="inline-flex items-center gap-2 px-4 h-10 bg-primary text-primary-fg text-sm font-medium tracking-wide group-hover:bg-primary/90">
						<PlayIcon size={14} weight="fill" />
						{isNew ? "Start" : "Continue"}
					</span>
					{showEnterHint && (
						<span className="hidden sm:inline text-xs text-fg-faint">
							or press <kbd className="px-1.5 py-0.5 bg-highlight text-fg-muted text-[10px] font-medium">Enter</kbd>
						</span>
					)}
				</div>
			</div>
			{fraction > 0 && (
				<div className="h-[3px] bg-raised" aria-hidden>
					<div className="h-full bg-[var(--color-success)]" style={{ width: `${fraction * 100}%` }} />
				</div>
			)}
		</button>
	)
}

function FinishedCard() {
	return (
		<div className="mt-4 border border-line bg-surface p-5 sm:p-6">
			<div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[var(--color-success-bright)]">
				<CheckIcon size={14} weight="bold" />
				Course complete
			</div>
			<h2 className="mt-3 text-2xl sm:text-3xl font-medium text-fg">You finished every chapter.</h2>
			<p className="mt-2 text-sm text-fg-muted">Revisit any chapter below, or read where to go from here.</p>
			<Link
				to="/chapters/$chapter"
				params={{ chapter: "what-now" }}
				className="mt-5 inline-flex items-center gap-2 text-sm text-fg hover:text-fg cursor-default"
			>
				What now <ArrowRightIcon size={14} weight="bold" />
			</Link>
		</div>
	)
}

function HeroSkeleton() {
	return (
		<section aria-hidden className="px-5 pt-8 pb-8 sm:px-8 sm:pt-12 sm:pb-10 animate-pulse">
			<div className="h-4 w-64 bg-highlight" />
			<div className="mt-4 h-56 border border-line-subtle bg-surface" />
		</section>
	)
}

export function CourseCredit() {
	return (
		<p className="px-5 sm:px-8 py-6 text-xs text-fg-faint leading-relaxed">
			Follows the free book{" "}
			<a
				href={BOOK_URL}
				target="_blank"
				rel="noopener noreferrer"
				className="underline underline-offset-2 hover:text-fg-muted"
			>
				Modern Java
			</a>{" "}
			by Ethan McCue. Your progress stays in this browser.
		</p>
	)
}

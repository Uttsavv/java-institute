import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useCallback, useEffect, useRef, useState } from "react"
import { NAV_BAR_HEIGHT } from "@/components/chapters/constants"
import { FooterEffectLink } from "@/components/chapters/FooterEffectLink"
import { IndexNavBar } from "@/components/chapters/header/IndexNavBar"
import { FooterLinks } from "@/components/FooterLinks"
import { type ContinueTarget, findSelectableChapterIndex } from "@/components/home/ChapterList"
import { CoursePath } from "@/components/home/CoursePath"
import { CourseCredit, HomeDashboard } from "@/components/home/HomeDashboard"
import { groupIntoParts, partIndexOfChapter } from "@/components/home/parts"
import { useHomeChapters } from "@/components/home/useHomeChapters"
import { useClickSound } from "@/hooks/useClickSound"
import { useHotkeys } from "@/hooks/useHotkeys"

export const Route = createFileRoute("/")({
	component: ChaptersIndexPage,
})

function ChaptersIndexPage() {
	const navigate = useNavigate()
	const [selectedIndex, setSelectedIndex] = useState(-1)
	const itemRefs = useRef<Map<number, HTMLElement>>(new Map())
	const playClick = useClickSound()

	const { chapters, chapterProgress, continueTarget, manifestByChapter, nextExcerpt, progressLoading, error } =
		useHomeChapters(setSelectedIndex)

	// Parts of the course that are open. The part holding the next chapter opens by itself once progress loads.
	const [openParts, setOpenParts] = useState<ReadonlySet<string>>(new Set())
	const autoOpened = useRef(false)
	useEffect(() => {
		if (autoOpened.current || progressLoading || chapters.length === 0) return
		autoOpened.current = true
		const { parts } = groupIntoParts(chapters)
		const index = chapters.findIndex((c) => c.id === continueTarget?.chapterId)
		const part = parts[index >= 0 ? partIndexOfChapter(parts, index) : 0] ?? parts[0]
		if (part) setOpenParts(new Set([part.definition.id]))
	}, [chapters, continueTarget, progressLoading])

	// Keyboard selection walks every chapter; open the part it lands in so the row is visible.
	useEffect(() => {
		if (selectedIndex < 0) return
		const { parts } = groupIntoParts(chapters)
		const part = parts[partIndexOfChapter(parts, selectedIndex)]
		if (!part) return
		setOpenParts((prev) => (prev.has(part.definition.id) ? prev : new Set([...prev, part.definition.id])))
		requestAnimationFrame(() => itemRefs.current.get(selectedIndex)?.scrollIntoView({ block: "nearest" }))
	}, [selectedIndex, chapters])

	const togglePart = useCallback(
		(partId: string) => {
			playClick()
			setOpenParts((prev) => {
				const next = new Set(prev)
				if (next.has(partId)) next.delete(partId)
				else next.add(partId)
				return next
			})
		},
		[playClick],
	)

	const clickAnd = useCallback(
		(action?: () => void) => {
			action?.()
			playClick()
		},
		[playClick],
	)

	const openContinue = useCallback(
		(target: ContinueTarget) => {
			clickAnd(() =>
				navigate({
					to: "/chapters/$chapter",
					params: { chapter: target.chapterId },
					search: { section: target.sectionId },
				}),
			)
		},
		[clickAnd, navigate],
	)

	const registerItemRef = useCallback((index: number, el: HTMLElement | null) => {
		if (el) itemRefs.current.set(index, el)
		else itemRefs.current.delete(index)
	}, [])

	useHotkeys({
		context: "home",
		enabled: chapters.length > 0,
		handlers: {
			"nav.nextItem": () => {
				clickAnd(() => {
					setSelectedIndex((prev) => {
						const next = findSelectableChapterIndex(chapters, prev, 1)
						return next
					})
				})
				return true
			},
			"nav.prevItem": () => {
				clickAnd(() => {
					setSelectedIndex((prev) => {
						const next = findSelectableChapterIndex(chapters, prev, -1)
						return next
					})
				})
				return true
			},
			"home.openSelected": () => {
				if (selectedIndex < 0) {
					// Nothing selected: Enter resumes where the learner left off.
					if (!continueTarget || progressLoading) return false
					openContinue(continueTarget)
					return true
				}
				const chapter = chapters[selectedIndex]
				if (!chapter || chapter.comingSoon) return false
				clickAnd(() => navigate({ to: "/chapters/$chapter", params: { chapter: chapter.id } }))
				return true
			},
			"home.clearSelection": () => {
				if (selectedIndex < 0) return false
				setSelectedIndex(-1)
				return true
			},
		},
	})

	if (error) {
		return (
			<div className="flex items-center justify-center min-h-screen bg-canvas text-danger">
				Error loading chapters: {error}
			</div>
		)
	}

	return (
		<div className="relative min-h-dvh bg-canvas flex justify-center">
			<div className="max-w-2xl lg:max-w-6xl w-full sm:border-x border-[var(--border-subtle)] sm:mx-8 flex flex-col min-h-dvh">
				<IndexNavBar />

				<main className="flex-1 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
					<div className="lg:border-r border-[var(--border-subtle)]">
						<div className="lg:sticky lg:top-0">
							<HomeDashboard
								chapters={chapters}
								chapterProgress={chapterProgress}
								continueTarget={continueTarget}
								manifestByChapter={manifestByChapter}
								nextExcerpt={nextExcerpt}
								loading={chapters.length === 0 || progressLoading}
								showEnterHint={selectedIndex < 0}
								onContinue={openContinue}
								onChapterClick={playClick}
							/>
							<div className="hidden lg:block">
								<CourseCredit />
							</div>
						</div>
					</div>
					<div className="lg:pt-12">
						<CoursePath
							chapters={chapters}
							chapterProgress={chapterProgress}
							progressLoading={progressLoading}
							openParts={openParts}
							onTogglePart={togglePart}
							currentChapterId={continueTarget?.chapterId}
							selectedIndex={selectedIndex}
							registerItemRef={registerItemRef}
							onChapterClick={playClick}
						/>
						<div className="lg:hidden">
							<CourseCredit />
						</div>
					</div>
				</main>

				<div
					className="flex-none bg-canvas border-t border-[var(--border-subtle)] flex items-center justify-between"
					style={{ height: NAV_BAR_HEIGHT }}
				>
					<FooterEffectLink />
					<div className="flex items-center h-full">
						<FooterLinks />
					</div>
				</div>
			</div>
		</div>
	)
}

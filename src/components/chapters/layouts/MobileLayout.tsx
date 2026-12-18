import { useAtomSet, useAtomValue } from "@effect/atom-react"
import { useNavigate } from "@tanstack/react-router"
import { AnimatePresence } from "motion/react"
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react"
import { activePlaybackStateAtom } from "@/atoms/activeAudio"
import { activeIndexAtom, lastChapterAtom, type SectionData } from "@/atoms/narration"
import { outlineModeAtom } from "@/atoms/outline"
import { responsiveSettingsAtom } from "@/atoms/responsiveSettings"
import { sectionPromptsFamily } from "@/atoms/sectionPrompts"
import { InlineGroupHeader } from "@/components/chapters/group-headers/InlineGroupHeader"
import { NextChapterPrompt } from "@/components/chapters/NextChapterPrompt"
import { SpacePrompt } from "@/components/chapters/SpacePrompt"
import { NarratedSection } from "@/components/narrated/NarratedText"
import type { AudioController } from "@/hooks/useAudioController"
import { useClickSound } from "@/hooks/useClickSound"
import { computeGroupBoundaries, type GroupBoundary } from "@/hooks/useDesktopLayoutScroll"
import { CompletionRingPortal } from "../../narrated/CompletionRingPortal"
import { CodePanel } from "../code-panel/CodePanel"
import { GROUP_HEADER_HEIGHT, NAV_BAR_HEIGHT } from "../constants"
import { ChapterTitleBar } from "../header/ChapterTitleBar"
import { SinceTag } from "../SinceTag"
import { GroupOutline } from "./GroupOutline"
import { SectionIndicator } from "./SectionIndicator"

interface MobileLayoutProps {
	chapter: string
	chapterTitle: string
	sections: readonly SectionData[]
	activeSection: SectionData | undefined
	restartTrigger?: number
	controller: AudioController
}

/**
 * Phone layout: the animated code sits on top, the narrated transcript scrolls below it, and the
 * playback bar stays at the bottom. Tap a section to jump to it, tap the active one to play or pause.
 */
export function MobileLayout({
	chapter,
	chapterTitle,
	sections,
	activeSection,
	restartTrigger = 0,
	controller,
}: MobileLayoutProps) {
	const activeIndex = useAtomValue(activeIndexAtom)
	const playbackState = useAtomValue(activePlaybackStateAtom)
	const outlineMode = useAtomValue(outlineModeAtom)
	const setOutlineMode = useAtomSet(outlineModeAtom)
	const setLastChapter = useAtomSet(lastChapterAtom)
	const navigate = useNavigate()
	const playClick = useClickSound()
	const { fontSize, lineHeightPx, lineHeightRatio } = useAtomValue(responsiveSettingsAtom)
	const [feedbackOpen, setFeedbackOpen] = useState(false)

	const groupBoundaries = useMemo(() => computeGroupBoundaries(sections), [sections])
	const groupByFirstIndex = useMemo(() => {
		const map = new Map<number, GroupBoundary>()
		for (const boundary of groupBoundaries) map.set(boundary.firstIndex, boundary)
		return map
	}, [groupBoundaries])

	// Keep the active section in view as narration moves on.
	const sectionRefs = useRef<(HTMLDivElement | null)[]>([])
	useEffect(() => {
		sectionRefs.current[activeIndex]?.scrollIntoView({ block: "start", behavior: "smooth" })
	}, [activeIndex])

	const clickAnd = useCallback(
		(action?: () => void) => {
			playClick()
			action?.()
		},
		[playClick],
	)

	const handleGoHome = useCallback(() => {
		clickAnd(() => {
			setLastChapter(chapter)
			navigate({ to: "/" })
		})
	}, [clickAnd, navigate, setLastChapter, chapter])

	const handleSelectGroup = useCallback(
		(firstIndex: number) => {
			setOutlineMode(false)
			controller.goToSection(firstIndex)
		},
		[controller, setOutlineMode],
	)

	return (
		<div
			className="h-dvh bg-canvas flex flex-col overflow-hidden relative"
			style={
				{
					"--left-text-size": `${fontSize}px`,
					"--code-text-size": `${Math.max(12, fontSize - 1)}px`,
					"--code-line-height": lineHeightRatio,
					"--code-line-height-px": `${lineHeightPx}px`,
				} as React.CSSProperties
			}
		>
			<div className="relative flex-none" style={{ height: NAV_BAR_HEIGHT }}>
				<ChapterTitleBar
					title={chapterTitle}
					chapterId={chapter}
					activeSectionId={activeSection?.id}
					feedbackOpen={feedbackOpen}
					onFeedbackOpenChange={setFeedbackOpen}
				/>
			</div>

			{activeSection && (
				<div
					className="relative flex-none flex flex-col border-b border-[var(--border-subtle)]"
					style={{ height: "38dvh" }}
				>
					<CodePanel section={activeSection} sectionIndex={activeIndex} compact />
				</div>
			)}

			<div className="relative flex-1 min-h-0">
				<div
					className="absolute inset-0 overflow-y-auto overscroll-contain"
					style={{ fontSize: "var(--left-text-size)", paddingBottom: NAV_BAR_HEIGHT }}
				>
					{sections.map((section, index) => {
						const group = groupByFirstIndex.get(index)
						const showDivider = index === sections.length - 1 || !sections[index + 1]?.isFirstInGroup
						return (
							<Fragment key={section.id}>
								{group && (
									<InlineGroupHeader
										title={group.groupTitle}
										firstIndex={group.firstIndex}
										lastIndex={group.lastIndex}
									/>
								)}
								<MobileSectionRow
									section={section}
									index={index}
									isActive={index === activeIndex}
									refCallback={(el) => {
										sectionRefs.current[index] = el
									}}
									onSelect={() => clickAnd(() => controller.goToSection(index))}
									onToggle={() => clickAnd(() => controller.toggle())}
									onNextSection={() => clickAnd(() => controller.continueToNext?.())}
									onNextChapter={() => clickAnd(() => controller.goToNextChapter?.())}
									onGoHome={handleGoHome}
								/>
								{showDivider && <div className="h-px w-full bg-[var(--border-subtle)]" />}
							</Fragment>
						)
					})}
				</div>

				<SectionIndicator
					activeIndex={activeIndex}
					totalSections={sections.length}
					isPlaying={playbackState === "playing"}
					isUnavailable={playbackState === "unavailable"}
					restartTrigger={restartTrigger}
					onPlayPause={() => controller.toggle()}
					onRestart={() => controller.restart()}
					onPrev={() => controller.prevSection()}
					onNext={() => controller.nextSection()}
					compact
				/>
			</div>

			{outlineMode && (
				<GroupOutline groupBoundaries={groupBoundaries} sections={sections} onSelectSection={handleSelectGroup} />
			)}

			<CompletionRingPortal />
		</div>
	)
}

interface MobileSectionRowProps {
	section: SectionData
	index: number
	isActive: boolean
	refCallback: (el: HTMLDivElement | null) => void
	onSelect: () => void
	onToggle: () => void
	onNextSection: () => void
	onNextChapter: () => void
	onGoHome: () => void
}

function MobileSectionRow({
	section,
	index,
	isActive,
	refCallback,
	onSelect,
	onToggle,
	onNextSection,
	onNextChapter,
	onGoHome,
}: MobileSectionRowProps) {
	const prompts = useAtomValue(sectionPromptsFamily(index))

	return (
		<>
			<AnimatePresence>
				{prompts.showPressSpace && <SpacePrompt variant="begin" onClick={onToggle} touch />}
			</AnimatePresence>

			<div
				ref={refCallback}
				aria-current={isActive ? "step" : undefined}
				className="w-full cursor-default bg-canvas active:bg-[var(--bg-hover)] relative"
				// Scrolling to the first section of a group also brings its group header into view.
				style={{ scrollMarginTop: section.isFirstInGroup ? GROUP_HEADER_HEIGHT : 0 }}
				onClick={isActive ? onToggle : onSelect}
			>
				<div className="px-5 py-6 relative">
					{section.since && <SinceTag since={section.since} />}
					<NarratedSection section={section} isActive={isActive} />
				</div>
			</div>

			<AnimatePresence>
				{prompts.showNextSection && <SpacePrompt variant="continue" onClick={onNextSection} touch />}
			</AnimatePresence>
			<AnimatePresence>
				{prompts.showNextChapter && prompts.nextChapterTitle && (
					<NextChapterPrompt chapterTitle={prompts.nextChapterTitle} onClick={onNextChapter} touch />
				)}
			</AnimatePresence>
			<AnimatePresence>{prompts.showGoHome && <SpacePrompt variant="home" onClick={onGoHome} touch />}</AnimatePresence>
		</>
	)
}

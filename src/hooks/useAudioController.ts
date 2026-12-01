/**
 * Hook that combines audio atoms with navigation logic.
 * Provides a unified controller interface for playback + navigation.
 * Audio state is managed entirely by AudioPlayer service.
 */
import { RegistryContext, useAtom, useAtomSet, useAtomValue } from "@effect/atom-react"
import { useNavigate } from "@tanstack/react-router"
import { startTransition, useCallback, useContext, useEffect, useRef } from "react"
import { activeIsFinishedAtom, activePlaybackStateAtom } from "@/atoms/activeAudio"
import {
	effectivePlaybackRateAtom,
	loadSectionAtom,
	preloadSectionsAtom,
	restartAtom,
	seekByAtom,
	seekToAtom,
	setPlaybackRateAtom,
	toggleAtom,
} from "@/atoms/audioPlayer"
import { completionTriggerAtom } from "@/atoms/completion"
import {
	addGlowingSection,
	glowingSectionsAtom,
	pendingCompletionSoundAtom,
	pendingRingSectionAtom,
	removeGlowingSection,
} from "@/atoms/completionEffects"
import {
	canGoNextChapterAtom,
	courseManifestLoadedAtom,
	fetchCourseManifestAtom,
	nextChapterAtom,
} from "@/atoms/course"
import {
	activeIndexAtom,
	activeSectionAtom,
	chapterAtom,
	completedSectionsFamily,
	goToSectionAtom,
	lastChapterAtom,
	markSectionCompleted,
	narrationAtom,
	type SectionTarget,
	sectionsAtom,
} from "@/atoms/narration"
import { markCompletedAtom } from "@/atoms/progress"
import { appSounds } from "@/sounds/AppSounds"

/**
 * @param routeChapter The chapter in the URL. Narration state is shared and may still hold the
 * previous chapter while the new one loads: until it holds routeChapter, every action is a no-op.
 */
export function useAudioController(routeChapter: string) {
	const navigate = useNavigate()
	const registry = useContext(RegistryContext)
	const setGoToSection = useAtomSet(goToSectionAtom)
	const narrationChapter = useAtomValue(chapterAtom)
	const sections = useAtomValue(sectionsAtom)
	const chapter = narrationChapter === routeChapter && sections.length > 0 ? narrationChapter : null
	const [completedSections, setCompleted] = useAtom(completedSectionsFamily(chapter ?? "__none__"))
	const activeSection = useAtomValue(activeSectionAtom)
	const activeIndex = useAtomValue(activeIndexAtom)
	const playbackState = useAtomValue(activePlaybackStateAtom)

	// Cross-chapter navigation
	const fetchCourseManifest = useAtomSet(fetchCourseManifestAtom)
	const canGoNextChapter = useAtomValue(canGoNextChapterAtom)
	const nextChapter = useAtomValue(nextChapterAtom)
	const courseManifestLoaded = useAtomValue(courseManifestLoadedAtom)

	// Audio action atoms
	const toggleAudio = useAtomSet(toggleAtom)
	const restartAudio = useAtomSet(restartAtom)
	const seekToAudio = useAtomSet(seekToAtom)
	const seekByAudio = useAtomSet(seekByAtom)
	const loadSection = useAtomSet(loadSectionAtom)
	const preloadSections = useAtomSet(preloadSectionsAtom)
	const effectiveRate = useAtomValue(effectivePlaybackRateAtom)
	const setPlaybackRateAction = useAtomSet(setPlaybackRateAtom)
	const markCompletedPersist = useAtomSet(markCompletedAtom)

	// Visual effect state atoms (state-driven, not event-driven)
	const setGlowingSections = useAtomSet(glowingSectionsAtom)
	const setPendingSound = useAtomSet(pendingCompletionSoundAtom)
	const setPendingRing = useAtomSet(pendingRingSectionAtom)

	// Track if we should play after navigating (explicit user action)
	const playAfterNavRef = useRef(false)
	const playbackRateRef = useRef(effectiveRate)
	// Track previous section ID and audioFile to know when to reload
	const prevAudioKeyRef = useRef<string | null>(null)
	// Glow timeout ref for cleanup
	const glowTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

	// Transport actions do nothing until this chapter's narration is loaded (e.g. a key press on the
	// next chapter's loading screen must not act on the previous chapter's audio).
	// Checked against live atom state at call time, not this render's values.
	const routeChapterRef = useRef(routeChapter)
	routeChapterRef.current = routeChapter
	const isReady = useCallback(() => {
		const state = registry.get(narrationAtom)
		return state.chapter === routeChapterRef.current && state.sections.length > 0
	}, [registry])
	const toggle = useCallback(() => {
		if (isReady()) toggleAudio()
	}, [isReady, toggleAudio])
	const restart = useCallback(() => {
		if (isReady()) restartAudio()
	}, [isReady, restartAudio])
	const seekTo = useCallback(
		(timeSec: number) => {
			if (isReady()) seekToAudio(timeSec)
		},
		[isReady, seekToAudio],
	)
	const seekBy = useCallback(
		(deltaSec: number) => {
			if (isReady()) seekByAudio(deltaSec)
		},
		[isReady, seekByAudio],
	)

	// Apply effective playback rate (considers temporary overrides)
	useEffect(() => {
		playbackRateRef.current = effectiveRate
		setPlaybackRateAction(effectiveRate)
	}, [effectiveRate, setPlaybackRateAction])

	// Fetch course manifest for cross-chapter navigation
	useEffect(() => {
		fetchCourseManifest()
	}, [fetchCourseManifest, chapter])

	// Load audio when section or hashed audioFile changes
	useEffect(() => {
		if (!activeSection || !chapter) {
			prevAudioKeyRef.current = null
			return
		}

		const audioKey = `${chapter}:${activeSection.id}:${activeSection.audioFile ?? ""}`
		if (prevAudioKeyRef.current === audioKey) return
		prevAudioKeyRef.current = audioKey

		// Play after navigation if requested (Continue): the player starts it as soon as it is attached.
		const autoplay = playAfterNavRef.current
		playAfterNavRef.current = false

		loadSection({
			sectionId: activeSection.id,
			chapter,
			audioFile: activeSection.audioFile,
			autoplay,
		})

		// Apply saved playback rate
		setPlaybackRateAction(playbackRateRef.current)
	}, [activeSection, chapter, loadSection, setPlaybackRateAction])

	useEffect(() => {
		if (!chapter || sections.length === 0) return

		const audioFiles: string[] = []
		for (const index of [activeIndex + 1, activeIndex - 1, activeIndex + 2]) {
			const audioFile = sections[index]?.audioFile
			if (audioFile) audioFiles.push(audioFile)
		}
		if (audioFiles.length > 0) preloadSections({ chapter, audioFiles })
	}, [chapter, sections, activeIndex, preloadSections])

	// Mark section complete when audio finishes
	// All condition logic is in completionTriggerAtom - effect just watches for null→non-null
	const completionTrigger = useAtomValue(completionTriggerAtom)
	const prevTriggerRef = useRef<typeof completionTrigger>(null)

	useEffect(() => {
		// Only fire when trigger transitions from null to non-null
		if (completionTrigger && !prevTriggerRef.current) {
			const { sectionId, activeIndex: triggerIndex, chapter: triggerChapter } = completionTrigger

			// Mark complete in state
			setCompleted(markSectionCompleted(triggerIndex))

			// Trigger visual effects (state-driven, not event-driven)
			setGlowingSections(addGlowingSection(sectionId))
			setPendingSound(true)
			setPendingRing(sectionId)

			// Clear glow after 1s
			if (glowTimeoutRef.current) clearTimeout(glowTimeoutRef.current)
			glowTimeoutRef.current = setTimeout(() => {
				setGlowingSections(removeGlowingSection(sectionId))
			}, 1000)

			// Persist to storage (localStorage or the account)
			markCompletedPersist({ chapter: triggerChapter, sectionId })
		}
		prevTriggerRef.current = completionTrigger
	}, [completionTrigger, setCompleted, setGlowingSections, setPendingSound, setPendingRing, markCompletedPersist])

	// Cleanup glow timeout on unmount
	useEffect(() => {
		return () => {
			if (glowTimeoutRef.current) clearTimeout(glowTimeoutRef.current)
		}
	}, [])

	// Navigation actions - uses goToSectionAtom which updates URL + state atomically.
	// Relative moves are resolved against the atom state at write time (not this render's activeIndex),
	// so rapid presses are never lost. Wrapped in startTransition to avoid blocking input during re-renders.
	const navigateTo = useCallback(
		(target: SectionTarget, autoplay: boolean) => {
			if (!isReady()) return
			const state = registry.get(narrationAtom)
			const index = typeof target === "number" ? target : state.activeIndex + target.delta
			if (index < 0 || index >= state.sections.length || index === state.activeIndex) return
			playAfterNavRef.current = autoplay
			startTransition(() => setGoToSection(index))
		},
		[isReady, registry, setGoToSection],
	)

	const goToSection = useCallback((index: number) => navigateTo(index, false), [navigateTo])
	const nextSection = useCallback(() => navigateTo({ delta: 1 }, false), [navigateTo])
	const continueToNext = useCallback(() => navigateTo({ delta: 1 }, true), [navigateTo])
	const prevSection = useCallback(() => navigateTo({ delta: -1 }, false), [navigateTo])

	// Navigate to next chapter (fresh=1 bypasses localStorage restoration)
	const goToNextChapter = useCallback(() => {
		if (!nextChapter || !isReady()) return
		appSounds.playKeyPress()
		navigate({
			to: "/chapters/$chapter",
			params: { chapter: nextChapter.id },
			search: { fresh: "1" },
		})
	}, [isReady, nextChapter, navigate])

	const setLastChapter = useAtomSet(lastChapterAtom)
	const goHome = useCallback(() => {
		setLastChapter(routeChapter)
		navigate({ to: "/" })
	}, [navigate, routeChapter, setLastChapter])

	// Combined action: if finished, advance and play; otherwise toggle
	// Play sound only when a prompt is visible (begin, continue, next chapter, home)
	const showBeginPrompt = activeIndex === 0 && completedSections.size === 0 && playbackState === "idle"

	const spaceAction = useCallback(() => {
		if (!isReady()) return
		// Read the live state (not this render's): a j/k press just before Space may not have rendered yet.
		const isFinished = registry.get(activeIsFinishedAtom)
		const state = registry.get(narrationAtom)
		const canGoNext = state.activeIndex < state.sections.length - 1
		if (isFinished && canGoNext) {
			appSounds.playKeyPress()
			continueToNext()
		} else if (isFinished && canGoNextChapter) {
			appSounds.playKeyPress()
			goToNextChapter()
		} else if (isFinished && !canGoNext && !canGoNextChapter && courseManifestLoaded) {
			// End of all available chapters, go home
			appSounds.playKeyPress()
			goHome()
		} else if (isFinished && !canGoNext && !courseManifestLoaded) {
			fetchCourseManifest()
		} else {
			if (showBeginPrompt) {
				appSounds.playKeyPress()
			}
			toggle()
		}
	}, [
		isReady,
		registry,
		canGoNextChapter,
		courseManifestLoaded,
		continueToNext,
		goToNextChapter,
		goHome,
		toggle,
		showBeginPrompt,
		fetchCourseManifest,
	])

	return {
		// Audio actions
		toggle,
		restart,
		seekTo,
		seekBy,
		// Navigation
		goToSection,
		nextSection,
		continueToNext,
		prevSection,
		spaceAction,
		// Cross-chapter navigation
		goToNextChapter,
		canGoNextChapter,
		nextChapter,
	}
}

export type AudioController = ReturnType<typeof useAudioController>

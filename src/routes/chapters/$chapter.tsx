import { useAtom, useAtomSet, useAtomValue } from "@effect/atom-react"
import { HandEyeIcon } from "@phosphor-icons/react"
import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router"
import { AnimatePresence, motion } from "motion/react"
import { useCallback, useEffect, useRef, useState } from "react"
import { activeIsFinishedAtom, activePlaybackStateAtom } from "@/atoms/activeAudio"
import { unloadAudioAtom } from "@/atoms/audioPlayer"
import { hoverSessionAtom } from "@/atoms/cursor"
import { debugModeAtom } from "@/atoms/debugMode"
import {
	activeSectionAtom,
	applyLoadedSections,
	chapterAtom,
	completedSectionsFamily,
	lastChapterAtom,
	lastSectionCache,
	lastSectionFamily,
	narrationAtom,
	progressHydratedFamily,
	resetNarration,
	sectionsAtom,
	setActiveIndex,
} from "@/atoms/narration"
import { loadChapterProgress } from "@/atoms/progress"
import { responsiveSettingsAtom } from "@/atoms/responsiveSettings"
import { volumeAtom } from "@/atoms/volume"
import { ChapterCursor } from "@/components/chapters/cursor/ChapterCursor"
import { CursorTooltipRenderer } from "@/components/chapters/cursor/CursorTooltipRenderer"
import { ChapterTitleBar } from "@/components/chapters/header/ChapterTitleBar"
import { DesktopLayout } from "@/components/chapters/layouts/DesktopLayout"
import { MobileLayout } from "@/components/chapters/layouts/MobileLayout"
import { CompletionEffects } from "@/components/narrated/CompletionEffects"
import { useAudioController } from "@/hooks/useAudioController"
import { useChapterControls } from "@/hooks/useChapterControls"
import { useNarrationHmr } from "@/hooks/useNarrationHmr"
import { usePreloadComponents } from "@/hooks/usePreloadComponents"
import { fetchChapterManifest, fetchChapterSections } from "@/lib/content/delivery"
import { LAST_SECTION_PREFIX, writeLastChapter } from "@/lib/last-read"
import type { ChapterManifest, SectionData } from "@/lib/tooling/types"

const CHAPTER_OG_IMAGES = new Set(["intro", "basics"])

export const Route = createFileRoute("/chapters/$chapter")({
	ssr: false,
	loader: async ({ params }): Promise<ChapterManifest | null> => {
		try {
			return await fetchChapterManifest(params.chapter)
		} catch {
			return null
		}
	},
	head: ({ params }) => {
		const chapterId = params.chapter
		const imageUrl = CHAPTER_OG_IMAGES.has(chapterId)
			? `https://java.institute/og/${chapterId}.png`
			: "https://java.institute/og/home.png"

		return {
			meta: [
				{
					property: "og:image",
					content: imageUrl,
				},
				{
					property: "og:image:width",
					content: "1200",
				},
				{
					property: "og:image:height",
					content: "630",
				},
				{
					property: "og:image:alt",
					content: `java.institute chapter ${chapterId}`,
				},
				{
					name: "twitter:image",
					content: imageUrl,
				},
			],
		}
	},
	component: ChapterPage,
})

// Cache lastSection values at module load time, BEFORE kvs atoms can overwrite them
// (kvs has a bug where it writes default value while async load is pending)
if (typeof window !== "undefined") {
	const prefix = LAST_SECTION_PREFIX
	for (const key of Object.keys(localStorage)) {
		if (!key.startsWith(prefix)) continue
		const chapter = key.slice(prefix.length)
		const raw = localStorage.getItem(key)
		if (raw) {
			try {
				const value = JSON.parse(raw) as string
				if (value) {
					lastSectionCache.set(chapter, value)
				}
			} catch {
				// Invalid JSON
			}
		}
	}
}

function ChapterPage() {
	const { chapter } = Route.useParams()
	const preloadedManifest = Route.useLoaderData()
	const navigate = useNavigate()
	const [error, setError] = useState<string | null>(null)
	// Title from the route's loader data (follows the chapter param); dev re-fetches it for HMR.
	const [devTitle, setDevTitle] = useState<{ chapter: string; title: string } | null>(null)
	const chapterTitle =
		(devTitle?.chapter === chapter ? devTitle.title : undefined) || preloadedManifest?.title || chapter
	const [debugMode, setDebugMode] = useAtom(debugModeAtom)

	const setLastChapter = useAtomSet(lastChapterAtom)

	// Read responsive settings from atom
	const responsiveSettings = useAtomValue(responsiveSettingsAtom)
	const isMobile = responsiveSettings.breakpoint === "mobile"

	// Atom state
	const setState = useAtomSet(narrationAtom)
	const sections = useAtomValue(sectionsAtom)
	const activeSection = useAtomValue(activeSectionAtom)
	const state = useAtomValue(narrationAtom)
	const playbackState = useAtomValue(activePlaybackStateAtom)
	const isFinished = useAtomValue(activeIsFinishedAtom)
	const currentChapter = useAtomValue(chapterAtom)
	const volume = useAtomValue(volumeAtom)

	// One-time deep link (?section=<id>) and ?fresh (next chapter from the end prompt: start at section 1).
	// Read from the router, not window.location: the static SPA build routes in memory.
	const routerSearch = useSearch({ strict: false }) as { section?: unknown; fresh?: unknown }
	const searchRef = useRef(routerSearch)
	searchRef.current = routerSearch
	// Persisted last section from localStorage (via kvs atom)
	const lastSection = useAtomValue(lastSectionFamily(chapter))

	const { activeIndex } = state

	// Preload components for adjacent sections (±2 sections)
	usePreloadComponents(sections, activeIndex, 2)

	// Controller for playback actions (audio service is singleton)
	const controller = useAudioController(chapter)

	// Restart trigger for flashing the restart button
	const [restartTrigger, setRestartTrigger] = useState(0)

	// Scroll hint visibility
	const [showScrollHint, setShowScrollHint] = useState(false)
	const scrollHintTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
	const lastSoundPlayedRef = useRef<number>(0)

	const handleScrollAttempt = useCallback(() => {
		// Phones scroll the transcript natively; the scroll-jack hint is for the desktop layout only.
		if (isMobile) return
		if (scrollHintTimeoutRef.current) {
			clearTimeout(scrollHintTimeoutRef.current)
		}
		setShowScrollHint(true)
		// Play the scroll-jacked sound effect (throttled to once per minute)
		const now = Date.now()
		if (now - lastSoundPlayedRef.current > 60_000) {
			lastSoundPlayedRef.current = now
			const audio = new Audio(import.meta.env.VITE_SPA ? "./sounds/scroll-jacked.webm" : "/sounds/scroll-jacked.webm")
			audio.volume = volume * 0.5
			audio.play().catch(() => {})
		}
		scrollHintTimeoutRef.current = setTimeout(() => {
			setShowScrollHint(false)
		}, 3500)
	}, [volume, isMobile])

	// Cleanup scroll hint timeout on unmount
	useEffect(() => {
		return () => {
			if (scrollHintTimeoutRef.current) {
				clearTimeout(scrollHintTimeoutRef.current)
			}
		}
	}, [])

	// Dismiss scroll hint when user navigates (arrow keys or click)
	useEffect(() => {
		if (showScrollHint) {
			setShowScrollHint(false)
			if (scrollHintTimeoutRef.current) {
				clearTimeout(scrollHintTimeoutRef.current)
				scrollHintTimeoutRef.current = null
			}
		}
	}, [activeIndex])

	// Progress persistence - use family atoms scoped to this chapter
	const setCompletedSections = useAtomSet(completedSectionsFamily(chapter))
	const setProgressHydrated = useAtomSet(progressHydratedFamily(chapter))

	// Reset hover session on unmount
	const setHoverSession = useAtomSet(hoverSessionAtom)
	useEffect(() => {
		return () => setHoverSession({ type: "inactive" })
	}, [setHoverSession])

	// Entering / leaving a chapter: drop the previous chapter's audio and narration state, so nothing
	// of it can play, complete or react to keys while this chapter loads.
	const unloadAudio = useAtomSet(unloadAudioAtom)
	/** Chapter whose sections were applied by the effect below (null until the first load). */
	const loadedChapterRef = useRef<string | null>(null)
	/** The start position came from ?fresh or ?section: late lastSection hydration must not override it. */
	const explicitStartRef = useRef<string | null>(null)
	useEffect(() => {
		loadedChapterRef.current = null
		explicitStartRef.current = null
		unloadAudio()
		setState(resetNarration())
		writeLastChapter(chapter)
		return () => {
			unloadAudio()
			setState(resetNarration(chapter))
		}
	}, [chapter, unloadAudio, setState])

	const [sectionsVersion, setSectionsVersion] = useState(0)
	const refreshSections = useCallback(() => setSectionsVersion((version) => version + 1), [])

	// Load chapter title in dev mode (HMR); prod uses the route's loader data
	useEffect(() => {
		if (!import.meta.env.DEV) return
		let ignore = false
		fetchChapterManifest(chapter)
			.then((manifest) => {
				if (!ignore) setDevTitle({ chapter, title: manifest.title || chapter })
			})
			.catch(() => {})
		return () => {
			ignore = true
		}
	}, [chapter])

	const setLastSection = useAtomSet(lastSectionFamily(chapter))

	/** Start index: ?fresh > ?section deep link > persisted lastSection > 0. Consumes the one-time params. */
	const takeStartIndex = (sections: readonly SectionData[]): { index: number; explicit: boolean } => {
		const search = searchRef.current
		const fresh = search.fresh !== undefined && search.fresh !== null && search.fresh !== false
		const deepLink = search.section !== undefined && search.section !== null ? String(search.section) : null
		if (fresh || deepLink !== null) {
			// Clear the one-time params (router state; the host page URL is never touched)
			navigate({ to: "/chapters/$chapter", params: { chapter }, search: {}, replace: true })
		}
		if (fresh) return { index: 0, explicit: true }
		if (deepLink !== null) {
			const idx = sections.findIndex((s) => s.id === deepLink)
			if (idx >= 0) return { index: idx, explicit: true }
		}
		// Use cached value from module load (before kvs could overwrite it)
		const cachedSection = lastSectionCache.get(chapter)
		if (cachedSection) {
			const idx = sections.findIndex((s) => s.id === cachedSection)
			if (idx >= 0) return { index: idx, explicit: true }
		}
		return { index: 0, explicit: false }
	}

	// Load the manifest-selected chapter snapshot. In development, HMR bumps
	// sectionsVersion after rebuilding the authoring artifacts.
	useEffect(() => {
		let ignore = false

		async function loadSections() {
			try {
				const manifest = import.meta.env.DEV
					? await fetchChapterManifest(chapter, { cache: "no-store" })
					: preloadedManifest
				if (!manifest) throw new Error("Manifest not loaded")

				const loadedSections = await fetchChapterSections(chapter, manifest, {
					cache: import.meta.env.DEV ? "no-store" : "default",
				})
				if (ignore) return

				// HMR refresh of the chapter already on screen: keep the position. Otherwise (mount or
				// chapter change) always start from the computed index, even if the narration state still
				// holds this chapter from an earlier visit (Resume into the last-read chapter).
				if (loadedChapterRef.current === chapter) {
					setState(applyLoadedSections(chapter, loadedSections, { hmrRefresh: true, startIndex: 0 }))
				} else {
					const start = takeStartIndex(loadedSections)
					loadedChapterRef.current = chapter
					explicitStartRef.current = start.explicit ? chapter : null
					setState(applyLoadedSections(chapter, loadedSections, { hmrRefresh: false, startIndex: start.index }))
					const startSection = loadedSections[start.index]
					if (startSection) {
						lastSectionCache.set(chapter, startSection.id)
						setLastSection(startSection.id)
					}
				}
				setError(null)
			} catch (err) {
				if (!ignore) {
					setError(String(err))
				}
			}
		}
		loadSections()
		return () => {
			ignore = true
		}
	}, [chapter, sectionsVersion, setState, preloadedManifest])

	useNarrationHmr({ chapter, refreshSections })

	// Handle late kvs hydration: if lastSection changes after sections are loaded,
	// and we're still at index 0 (haven't navigated), update to the hydrated position
	const initializedChapterRef = useRef<string | null>(null)
	useEffect(() => {
		// Only act if:
		// 1. We have a hydrated lastSection value
		// 2. This chapter's sections are loaded (not a previous chapter's still in the shared state)
		// 3. We're at the default position (index 0)
		// 4. We haven't already handled this for this chapter
		// 5. The start wasn't chosen explicitly (?fresh, ?section deep link, cached last section)
		if (
			lastSection &&
			sections.length > 0 &&
			currentChapter === chapter &&
			explicitStartRef.current !== chapter &&
			activeIndex === 0 &&
			initializedChapterRef.current !== chapter
		) {
			const idx = sections.findIndex((s) => s.id === lastSection)
			if (idx > 0) {
				setState(setActiveIndex(idx))
				initializedChapterRef.current = chapter
			}
		}
	}, [lastSection, sections, activeIndex, chapter, currentChapter, setState])

	// Load progress from storage when sections are ready
	useEffect(() => {
		if (sections.length === 0 || currentChapter !== chapter) return
		let ignore = false

		loadChapterProgress(chapter)
			.then((sectionIds) => {
				if (ignore) return
				// Convert section IDs to indices
				const indices = new Set<number>()
				for (const sectionId of sectionIds) {
					const idx = sections.findIndex((s) => s.id === sectionId)
					if (idx !== -1) indices.add(idx)
				}
				setCompletedSections(() => indices)
				// Delay hydration flag so RollingGroupHeader syncs refs first
				requestAnimationFrame(() => {
					if (!ignore) setProgressHydrated(() => true)
				})
			})
			.catch((err) => {
				if (ignore) return
				console.error("[Progress] Failed to load:", err)
				// Still mark hydrated so sounds work
				requestAnimationFrame(() => {
					if (!ignore) setProgressHydrated(() => true)
				})
			})

		return () => {
			ignore = true
		}
	}, [chapter, sections, currentChapter, setCompletedSections, setProgressHydrated])

	// Keyboard + scroll controls (j/k, arrows, space, etc.)
	const toggleDebugMode = useCallback(() => {
		setDebugMode(!debugMode)
	}, [debugMode, setDebugMode])

	useChapterControls({
		// No controls until this chapter's narration is loaded (the previous chapter's may still be in state)
		controller: currentChapter === chapter && sections.length > 0 ? controller : null,
		sectionCount: sections.length,
		onRestart: () => setRestartTrigger((prev) => prev + 1),
		onToggleDebug: toggleDebugMode,
		onGoHome: () => {
			setLastChapter(chapter)
			navigate({ to: "/" })
		},
		onScrollAttempt: handleScrollAttempt,
	})

	if (error) {
		return (
			<div className="flex items-center justify-center min-h-screen bg-canvas text-danger">
				Error loading narration: {error}
			</div>
		)
	}

	if (sections.length === 0 || currentChapter !== chapter) {
		return (
			<div className="min-h-screen bg-canvas">
				<ChapterTitleBar title={chapterTitle} chapterId={chapter} />
			</div>
		)
	}

	if (isMobile) {
		return (
			<>
				<CompletionEffects />
				<MobileLayout
					chapter={chapter}
					chapterTitle={chapterTitle}
					sections={sections}
					activeSection={activeSection}
					restartTrigger={restartTrigger}
					controller={controller}
				/>
			</>
		)
	}

	return (
		<>
			<ChapterCursor activeIndex={activeIndex} isPlaying={playbackState === "playing"} isFinished={isFinished} />
			<CursorTooltipRenderer />
			<CompletionEffects />
			<DesktopLayout
				chapter={chapter}
				chapterTitle={chapterTitle}
				sections={sections}
				activeSection={activeSection}
				restartTrigger={restartTrigger}
				controller={controller}
			/>
			{/* Scroll hint toast */}
			<AnimatePresence>
				{showScrollHint && (
					<motion.div
						initial={{
							opacity: 0,
							y: -20,
							filter: "blur(0px)",
							backgroundColor: "color-mix(in srgb, var(--color-highlight) 95%, transparent)",
						}}
						animate={{
							opacity: 1,
							y: 0,
							filter: "blur(0px)",
							backgroundColor: "color-mix(in srgb, var(--color-surface) 95%, transparent)",
							transition: {
								backgroundColor: { duration: 2, ease: "linear" },
								opacity: { duration: 0.2 },
								y: { duration: 0.2 },
							},
						}}
						exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
						className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex flex-col border border-line"
					>
						<div className="flex items-center gap-2 px-3 py-2 border-b border-line text-fg-muted text-xs uppercase tracking-wider">
							<HandEyeIcon size={14} weight="fill" />
							<span>Scroll-jacked!</span>
						</div>
						<div className="px-3 py-2 text-fg-muted text-sm">
							Use{" "}
							<kbd className="inline-flex items-center justify-center w-5 h-5 mx-0.5 bg-highlight border border-line text-xs">
								↑
							</kbd>
							<kbd className="inline-flex items-center justify-center w-5 h-5 mx-0.5 bg-highlight border border-line text-xs">
								↓
							</kbd>{" "}
							or click to navigate
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	)
}

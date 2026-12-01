import { Schema } from "effect"
import { Atom } from "effect/reactivity"
import type { SectionData } from "@/lib/tooling/types"
import { audioKey, sectionPlaybackAtom } from "./audioPlayer"
import { frontendKeyValueRuntime } from "./runtime"

export type { SectionData }

export const lastSectionCache = new Map<string, string>()

// --- Last visited chapter (for highlighting on home page) ---
export const lastChapterAtom = Atom.make<string | null>(null).pipe(Atom.keepAlive)

// --- Per-chapter last section (persisted to localStorage) ---
export const lastSectionFamily = Atom.family((chapter: string) =>
	Atom.kvs({
		runtime: frontendKeyValueRuntime,
		key: `java-institute:lastSection:${chapter}`,
		schema: Schema.String,
		defaultValue: () => "",
	}),
)

export interface NarrationState {
	/** Current chapter ID */
	chapter: string | null
	sections: readonly SectionData[]
	activeIndex: number
}

export const initialNarrationState: NarrationState = {
	chapter: null,
	sections: [],
	activeIndex: 0,
}

// --- Main Atom ---

export const narrationAtom = Atom.make(initialNarrationState).pipe(Atom.keepAlive)

// --- Derived Atoms ---

export const activeSectionAtom = Atom.map(
	narrationAtom,
	(s: NarrationState) => s.sections[s.activeIndex] as SectionData | undefined,
)

export const activeIndexAtom = Atom.map(narrationAtom, (s: NarrationState) => s.activeIndex)

export const sectionsAtom = Atom.map(narrationAtom, (s: NarrationState) => s.sections)

export const chapterAtom = Atom.map(narrationAtom, (s: NarrationState) => s.chapter)

/** audioKey of the active section (null while no chapter is loaded). */
export const activeAudioKeyAtom = Atom.map(narrationAtom, (s: NarrationState) => {
	const section = s.sections[s.activeIndex]
	return s.chapter && section ? audioKey(s.chapter, section.id) : null
})

export const canGoNextAtom = Atom.map(narrationAtom, (s: NarrationState) => s.activeIndex < s.sections.length - 1)

export const canGoPrevAtom = Atom.map(narrationAtom, (s: NarrationState) => s.activeIndex > 0)

/**
 * Create a derived atom that computes a step based on time thresholds.
 * Only triggers re-render when the step actually changes.
 * Uses per-section playback state to avoid stale time when switching sections.
 */
export function createStepAtom(sectionId: string, sectionIndex: number, stepTimes: readonly number[]) {
	return Atom.readable((get) => {
		if (sectionIndex !== get(activeIndexAtom)) return 0
		const chapter = get(chapterAtom)
		if (!chapter) return 0
		const { currentTime } = get(sectionPlaybackAtom(audioKey(chapter, sectionId)))
		for (let i = stepTimes.length - 1; i >= 0; i--) {
			if (currentTime >= stepTimes[i]) {
				return i
			}
		}
		return 0
	})
}

// --- Actions (pure functions returning updaters) ---

export const setSections =
	(chapter: string, sections: readonly SectionData[], startIndex = 0) =>
	(prev: NarrationState): NarrationState => ({
		...prev,
		chapter,
		sections,
		activeIndex: Math.max(0, Math.min(startIndex, sections.length - 1)),
	})

export const setActiveIndex =
	(activeIndex: number) =>
	(prev: NarrationState): NarrationState => ({
		...prev,
		activeIndex,
	})

/** Forget the chapter (leaving it): nothing reads the previous chapter's sections any more. */
export const resetNarration =
	(chapter?: string) =>
	(prev: NarrationState): NarrationState =>
		chapter === undefined || prev.chapter === chapter ? initialNarrationState : prev

/** Update sections in place without resetting activeIndex (for HMR) */
export const updateSections =
	(sections: readonly SectionData[]) =>
	(prev: NarrationState): NarrationState => ({
		...prev,
		sections,
		// Keep activeIndex, but clamp if sections were removed
		activeIndex: Math.min(prev.activeIndex, sections.length - 1),
	})

/**
 * Apply a chapter's freshly loaded sections. An HMR refresh of the chapter on screen keeps the
 * position; any other load (mount, chapter change) starts at startIndex, even when the state still
 * holds the same chapter from an earlier visit (e.g. Resume into the chapter read last).
 */
export const applyLoadedSections =
	(chapter: string, sections: readonly SectionData[], options: { hmrRefresh: boolean; startIndex: number }) =>
	(prev: NarrationState): NarrationState => {
		if (options.hmrRefresh) return prev.chapter === chapter ? updateSections(sections)(prev) : prev
		return setSections(chapter, sections, options.startIndex)(prev)
	}

// --- localStorage-synced navigation ---

/** Section to go to: an index, or a step relative to the current section (read at write time). */
export type SectionTarget = number | { readonly delta: number }

/**
 * Writable atom for section navigation.
 * Reading: returns current activeIndex from narrationAtom
 * Writing: updates localStorage (per-chapter) AND narrationAtom.activeIndex atomically
 *
 * Relative targets ({ delta }) are resolved against the state at write time, so rapid presses
 * (j j j) each move one section even before React re-renders.
 *
 * This keeps URLs clean while still persisting position per chapter.
 */
export const goToSectionAtom = Atom.writable(
	(get) => get(activeIndexAtom),
	(ctx, target: SectionTarget) => {
		const prev = ctx.get(narrationAtom)
		const { sections, chapter } = prev
		const index = typeof target === "number" ? target : prev.activeIndex + target.delta
		if (index < 0 || index >= sections.length) return
		const section = sections[index]
		if (section && chapter) {
			lastSectionCache.set(chapter, section.id)
			// Persist to localStorage via kvs atom
			ctx.set(lastSectionFamily(chapter), section.id)
			// Update narrationAtom.activeIndex immediately
			ctx.set(narrationAtom, { ...prev, activeIndex: index })
		}
	},
)

// --- Scroll cooldown (persists across re-renders) ---
export const scrollCooldownAtom = Atom.make(0)

// --- Completed sections (per-chapter, using families) ---

/** Per-chapter completed sections. Each chapter has its own isolated Set. */
export const completedSectionsFamily = Atom.family((_chapterId: string) => Atom.make(new Set<number>()))

/** Per-chapter hydration status. True once progress loaded from storage. */
export const progressHydratedFamily = Atom.family((_chapterId: string) => Atom.make(false))

const EMPTY_COMPLETED_SECTIONS = new Set<number>()

export const completedSectionsAtom = Atom.make((get) => {
	const chapter = get(chapterAtom)
	return chapter ? get(completedSectionsFamily(chapter)) : EMPTY_COMPLETED_SECTIONS
})

export const progressHydratedAtom = Atom.make((get) => {
	const chapter = get(chapterAtom)
	return chapter ? get(progressHydratedFamily(chapter)) : false
})

export const markSectionCompleted =
	(index: number) =>
	(prev: Set<number>): Set<number> =>
		new Set([...prev, index])

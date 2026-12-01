import { describe, expect, it } from "@effect/vitest"
import { AtomRegistry, AsyncResult as Result } from "effect/reactivity"
import { activeIsFinishedAtom } from "./activeAudio"
import { type AudioPlayerState, audioStateAtom, IDLE_PLAYBACK, sectionPlaybackAtom } from "./audioPlayer"
import { completionTriggerAtom } from "./completion"
import {
	applyLoadedSections,
	createStepAtom,
	goToSectionAtom,
	narrationAtom,
	progressHydratedFamily,
	resetNarration,
	type SectionData,
} from "./narration"
import { sectionPromptsFamily } from "./sectionPrompts"

describe("audioPlayer & narration atoms", () => {
	it("returns the shared frozen IDLE_PLAYBACK reference for inactive sections", () => {
		expect(Object.isFrozen(IDLE_PLAYBACK)).toBe(true)
		expect(IDLE_PLAYBACK).toEqual({ playbackState: "idle", currentTime: 0 })

		const registry = AtomRegistry.make()
		try {
			const a = registry.get(sectionPlaybackAtom("section-a"))
			const b = registry.get(sectionPlaybackAtom("section-b"))
			expect(a).toBe(IDLE_PLAYBACK)
			expect(b).toBe(IDLE_PLAYBACK)
		} finally {
			registry.dispose()
		}
	})

	it("computes step 0 for inactive sections without allocating intermediate state", () => {
		const registry = AtomRegistry.make()
		try {
			registry.set(narrationAtom, {
				chapter: "intro",
				sections: [],
				activeIndex: 1,
			})
			const inactiveStepAtom = createStepAtom("section-0", 0, [0, 2, 5])
			expect(registry.get(inactiveStepAtom)).toBe(0)
		} finally {
			registry.dispose()
		}
	})
})

describe("playback state keyed by chapter + section", () => {
	const section = (id: string) => ({ id }) as unknown as SectionData
	const finished = (loadedKey: string): AudioPlayerState => ({
		playbackState: "finished",
		duration: 3,
		currentTime: 3,
		loadedSectionId: loadedKey.split("/")[1] ?? null,
		loadedKey,
	})

	it("a finished section with the same id in another chapter doesn't complete or prompt the active one", async () => {
		const registry = AtomRegistry.make()
		try {
			registry.set(narrationAtom, { chapter: "switch", sections: [section("yield"), section("next")], activeIndex: 0 })
			registry.set(progressHydratedFamily("switch"), true)
			const unmountTrigger = registry.mount(completionTriggerAtom)
			const unmountPrompts = registry.mount(sectionPromptsFamily(0))
			registry.mount(audioStateAtom)

			registry.set(audioStateAtom, finished("generators/yield"))
			await new Promise((r) => setTimeout(r, 0))
			expect(Result.isSuccess(registry.get(audioStateAtom))).toBe(true)
			expect(registry.get(activeIsFinishedAtom)).toBe(false)
			expect(registry.get(completionTriggerAtom)).toBe(null)
			expect(registry.get(sectionPromptsFamily(0)).showNextSection).toBe(false)
			expect(registry.get(sectionPlaybackAtom("switch/yield"))).toBe(IDLE_PLAYBACK)

			registry.set(audioStateAtom, finished("switch/yield"))
			await new Promise((r) => setTimeout(r, 0))
			expect(registry.get(activeIsFinishedAtom)).toBe(true)
			expect(registry.get(completionTriggerAtom)).toEqual({ sectionId: "yield", activeIndex: 0, chapter: "switch" })
			expect(registry.get(sectionPromptsFamily(0)).showNextSection).toBe(true)
			unmountTrigger()
			unmountPrompts()
		} finally {
			registry.dispose()
		}
	})
})

describe("applyLoadedSections", () => {
	const sections = ["a", "b", "c", "d"].map((id) => ({ id }) as unknown as SectionData)

	it("honors the start index when (re)entering the chapter already in state (Resume into the last-read chapter)", () => {
		const prev = { chapter: "variables", sections, activeIndex: 3 }
		expect(applyLoadedSections("variables", sections, { hmrRefresh: false, startIndex: 1 })(prev).activeIndex).toBe(1)
	})

	it("keeps the position on an HMR refresh of the chapter on screen", () => {
		const prev = { chapter: "variables", sections, activeIndex: 3 }
		expect(applyLoadedSections("variables", sections, { hmrRefresh: true, startIndex: 0 })(prev).activeIndex).toBe(3)
	})

	it("resetNarration only forgets the chapter being left", () => {
		const prev = { chapter: "variables", sections, activeIndex: 3 }
		expect(resetNarration("strings")(prev)).toBe(prev)
		expect(resetNarration("variables")(prev).chapter).toBe(null)
		expect(resetNarration()(prev).sections).toEqual([])
	})
})

describe("goToSectionAtom", () => {
	it("resolves relative moves against the live state, so rapid presses all count", () => {
		const registry = AtomRegistry.make()
		try {
			const sections = ["a", "b", "c", "d", "e", "f"].map((id) => ({ id }) as unknown as SectionData)
			registry.set(narrationAtom, { chapter: "loops", sections, activeIndex: 0 })
			for (const delta of [1, 1, 1, -1, 1, 1]) registry.set(goToSectionAtom, { delta })
			expect(registry.get(narrationAtom).activeIndex).toBe(4)
			registry.set(goToSectionAtom, { delta: 5 })
			expect(registry.get(narrationAtom).activeIndex).toBe(4)
		} finally {
			registry.dispose()
		}
	})
})

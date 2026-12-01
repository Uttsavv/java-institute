/**
 * Playback state as seen by the active section.
 *
 * The player is a singleton that outlives chapters and sections, so its state may still describe a
 * previous section (or a section with the same id in another chapter) while the new one loads.
 * Prompts, completion, the space key and word highlighting must only trust it when the loaded audio
 * is the active section's: these atoms gate it on audioKey(chapter, sectionId).
 */
import { Atom, AsyncResult as Result } from "effect/reactivity"
import { audioStateAtom, type PlaybackState } from "./audioPlayer"
import { activeAudioKeyAtom } from "./narration"

/** True when the player's loaded audio belongs to the active section of the current chapter. */
export const activeAudioLoadedAtom = Atom.make((get) => {
	const key = get(activeAudioKeyAtom)
	const result = get(audioStateAtom)
	return key !== null && Result.isSuccess(result) && result.value.loadedKey === key
})

/** Playback state of the active section ("idle" while another section's audio is loaded). */
export const activePlaybackStateAtom = Atom.make((get): PlaybackState => {
	if (!get(activeAudioLoadedAtom)) return "idle"
	const result = get(audioStateAtom)
	return Result.isSuccess(result) ? result.value.playbackState : "idle"
})

/** The active section's audio finished playing. */
export const activeIsFinishedAtom = Atom.make((get) => get(activePlaybackStateAtom) === "finished")

/**
 * The chapter the learner opened most recently, persisted next to the per-chapter last section
 * (`java-institute:lastSection:<chapter>`). The home page's Resume / Continue start from it.
 */
export const LAST_CHAPTER_KEY = "java-institute:lastChapter"
export const LAST_SECTION_PREFIX = "java-institute:lastSection:"

const storage = (): Storage | null => {
	try {
		return typeof localStorage === "undefined" ? null : localStorage
	} catch {
		return null
	}
}

const readJsonString = (key: string): string | null => {
	const raw = storage()?.getItem(key)
	if (!raw) return null
	try {
		const value = JSON.parse(raw) as unknown
		return typeof value === "string" && value.length > 0 ? value : null
	} catch {
		return null
	}
}

export const readLastChapter = (): string | null => readJsonString(LAST_CHAPTER_KEY)

export const writeLastChapter = (chapter: string): void => {
	try {
		storage()?.setItem(LAST_CHAPTER_KEY, JSON.stringify(chapter))
	} catch {
		// Storage full or blocked: Resume falls back to the course order.
	}
}

export const clearLastChapter = (): void => {
	try {
		storage()?.removeItem(LAST_CHAPTER_KEY)
	} catch {
		// ignore
	}
}

/** Every chapter's persisted last section. */
export const readLastSections = (): Record<string, string> => {
	const out: Record<string, string> = {}
	const store = storage()
	if (!store) return out
	for (let i = 0; i < store.length; i++) {
		const key = store.key(i)
		if (!key?.startsWith(LAST_SECTION_PREFIX)) continue
		const value = readJsonString(key)
		if (value) out[key.slice(LAST_SECTION_PREFIX.length)] = value
	}
	return out
}

/** Forget where the learner was reading (used by "Reset progress"). */
export const clearLastRead = (): void => {
	const store = storage()
	if (!store) return
	try {
		for (let i = store.length - 1; i >= 0; i--) {
			const key = store.key(i)
			if (key && (key === LAST_CHAPTER_KEY || key.startsWith(LAST_SECTION_PREFIX))) store.removeItem(key)
		}
	} catch {
		// Storage blocked: nothing to clear.
	}
}

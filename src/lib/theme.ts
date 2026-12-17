/**
 * Colour themes and light/dark mode. A theme + mode pair is a set of CSS variables (src/styles.css,
 * `:root[data-theme][data-mode]`) plus a Shiki theme for lesson code. Lesson code is highlighted with
 * every pair at build time (see highlight.ts), so switching is instant.
 */
import { useSyncExternalStore } from "react"

export const THEMES = [
	{ id: "original", label: "Monochrome" },
	{ id: "tokyo-night", label: "Tokyo Night" },
	{ id: "night-owl", label: "Night Owl" },
] as const
export const MODES = ["dark", "light"] as const

export type ThemeId = (typeof THEMES)[number]["id"]
export type Mode = (typeof MODES)[number]
export interface Appearance {
	readonly theme: ThemeId
	readonly mode: Mode
}

/** Canvas, surface, text and accent per pair (swatches, page background); `glow` is the RGB of the halo on the word being read (none in light mode). */
export const PALETTES: Record<
	ThemeId,
	Record<Mode, { canvas: string; surface: string; fg: string; primary: string; glow: string | null }>
> = {
	original: {
		dark: { canvas: "#000000", surface: "#111111", fg: "#f1efe8", primary: "#f1efe8", glow: "255, 255, 100" },
		light: { canvas: "#fbfaf7", surface: "#eae8e2", fg: "#1a1a1a", primary: "#111111", glow: null },
	},
	"tokyo-night": {
		dark: { canvas: "#1f2335", surface: "#292e42", fg: "#c0caf5", primary: "#7aa2f7", glow: "224, 175, 104" },
		light: { canvas: "#e1e2e7", surface: "#cfd2df", fg: "#343b58", primary: "#2e7de9", glow: null },
	},
	"night-owl": {
		dark: { canvas: "#011627", surface: "#0e293f", fg: "#d6deeb", primary: "#82aaff", glow: "236, 196, 141" },
		light: { canvas: "#fbfbfb", surface: "#ebebeb", fg: "#403f53", primary: "#4876d6", glow: null },
	},
}

/** Order of the colours in a lesson code token ("c0|c1|...|c5"). */
export const CODE_VARIANTS: readonly Appearance[] = THEMES.flatMap((t) => MODES.map((mode) => ({ theme: t.id, mode })))

export const DEFAULT_APPEARANCE: Appearance = { theme: "original", mode: "dark" }
const THEME_KEY = "java-institute:theme"
const MODE_KEY = "java-institute:mode"
const listeners = new Set<() => void>()

const isTheme = (value: unknown): value is ThemeId => THEMES.some((t) => t.id === value)
const isMode = (value: unknown): value is Mode => value === "dark" || value === "light"

const read = (key: string): string | null => {
	try {
		return typeof localStorage === "undefined" ? null : localStorage.getItem(key)
	} catch {
		return null
	}
}

let cached: Appearance | null = null
export function readAppearance(): Appearance {
	const theme = read(THEME_KEY)
	const mode = read(MODE_KEY)
	const next = {
		theme: isTheme(theme) ? theme : DEFAULT_APPEARANCE.theme,
		mode: isMode(mode) ? mode : DEFAULT_APPEARANCE.mode,
	}
	if (!cached || cached.theme !== next.theme || cached.mode !== next.mode) cached = next
	return cached
}

/** Puts the pair on <html> (data-theme, data-mode), the page background and the browser's theme-color. */
export function applyAppearance(appearance: Appearance = readAppearance()): void {
	if (typeof document === "undefined") return
	const root = document.documentElement
	root.dataset.theme = appearance.theme
	root.dataset.mode = appearance.mode
	root.style.colorScheme = appearance.mode
	const canvas = PALETTES[appearance.theme][appearance.mode].canvas
	root.style.backgroundColor = canvas
	document.body?.style.setProperty("background-color", canvas)
	document.querySelector('meta[name="theme-color"]')?.setAttribute("content", canvas)
}

export function setAppearance(change: Partial<Appearance>): void {
	const next = { ...readAppearance(), ...change }
	try {
		localStorage.setItem(THEME_KEY, next.theme)
		localStorage.setItem(MODE_KEY, next.mode)
	} catch {
		// Storage blocked: the change still applies for this visit.
	}
	applyAppearance(next)
	for (const listener of listeners) listener()
}

const subscribe = (listener: () => void) => {
	listeners.add(listener)
	return () => listeners.delete(listener)
}

export function useAppearance(): Appearance {
	return useSyncExternalStore(subscribe, readAppearance, () => DEFAULT_APPEARANCE)
}

/** A token's colour per CODE_VARIANTS entry (a single colour applies to every variant). */
export function splitTokenColor(color: string): readonly string[] {
	return color.split("|")
}

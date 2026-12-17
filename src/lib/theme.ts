/**
 * Colour themes. Each theme is a set of CSS variables (src/styles.css, `[data-theme=...]`) plus a Shiki
 * theme for lesson code. Lesson code is highlighted with every theme at build time (see highlight.ts),
 * so switching is instant and needs no rebuild.
 */
import { useSyncExternalStore } from "react"

export const THEMES = [
	{ id: "tokyo-night", label: "Tokyo Night Storm", canvas: "#1f2335", swatch: ["#1f2335", "#7aa2f7", "#bb9af7"] },
	{ id: "night-owl", label: "Night Owl", canvas: "#011627", swatch: ["#011627", "#82aaff", "#c792ea"] },
] as const

export type ThemeId = (typeof THEMES)[number]["id"]

export const DEFAULT_THEME: ThemeId = "tokyo-night"
const STORAGE_KEY = "java-institute:theme"
const listeners = new Set<() => void>()

const isTheme = (value: unknown): value is ThemeId => THEMES.some((t) => t.id === value)

export function readTheme(): ThemeId {
	try {
		const stored = typeof localStorage === "undefined" ? null : localStorage.getItem(STORAGE_KEY)
		return isTheme(stored) ? stored : DEFAULT_THEME
	} catch {
		return DEFAULT_THEME
	}
}

/** Puts the theme on <html> (data-theme), the page background and the browser's theme-color. */
export function applyTheme(theme: ThemeId = readTheme()): void {
	if (typeof document === "undefined") return
	const root = document.documentElement
	root.dataset.theme = theme
	const canvas = THEMES.find((t) => t.id === theme)?.canvas ?? THEMES[0].canvas
	root.style.backgroundColor = canvas
	document.body?.style.setProperty("background-color", canvas)
	document.querySelector('meta[name="theme-color"]')?.setAttribute("content", canvas)
}

export function setTheme(theme: ThemeId): void {
	try {
		localStorage.setItem(STORAGE_KEY, theme)
	} catch {
		// Storage blocked: the theme still applies for this visit.
	}
	applyTheme(theme)
	for (const listener of listeners) listener()
}

const subscribe = (listener: () => void) => {
	listeners.add(listener)
	return () => listeners.delete(listener)
}

export function useTheme(): ThemeId {
	return useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME)
}

/**
 * Lesson code tokens carry one colour per theme, joined with "|" in THEMES order.
 * Returns the colour for each theme (a single colour applies to all).
 */
export function splitTokenColor(color: string): readonly string[] {
	return color.split("|")
}

/**
 * Tokyo Night Day for lesson code. Shiki ships only the dark Tokyo Night theme, so this derives the
 * light one by swapping each Tokyo Night colour for its Tokyo Night Day counterpart.
 */
import type { ThemeRegistration } from "shiki/core"
import tokyoNight from "shiki/themes/tokyo-night.mjs"

const DAY: Record<string, string> = {
	"#7aa2f7": "#2e7de9",
	"#bb9af7": "#9854f1",
	"#9d7cd8": "#7847bd",
	"#9ece6a": "#587539",
	"#e0af68": "#8c6c3e",
	"#ff9e64": "#b15c00",
	"#f7768e": "#f52a65",
	"#7dcfff": "#007197",
	"#2ac3de": "#07879d",
	"#73daca": "#387068",
	"#b4f9f8": "#3e6968",
	"#89ddff": "#006a83",
	"#0db9d7": "#118c74",
	"#de5971": "#c64343",
	"#db4b4b": "#c64343",
	"#c0caf5": "#3760bf",
	"#a9b1d6": "#6172b0",
	"#9aa5ce": "#6172b0",
	"#9abdf5": "#2e5857",
	"#565f89": "#848cb5",
	"#51597d": "#848cb5",
	"#1a1b26": "#e1e2e7",
}

const swap = (color: string): string => {
	const key = color.slice(0, 7).toLowerCase()
	const mapped = DAY[key]
	if (!mapped) return color
	return mapped + color.slice(7)
}

const theme = tokyoNight as unknown as ThemeRegistration
export const tokyoNightDay: ThemeRegistration = {
	...theme,
	name: "tokyo-night-day",
	type: "light",
	colors: Object.fromEntries(Object.entries(theme.colors ?? {}).map(([k, v]) => [k, swap(v)])),
	tokenColors: (theme.tokenColors ?? []).map((rule) => ({
		...rule,
		settings: {
			...rule.settings,
			...(rule.settings.foreground && { foreground: swap(rule.settings.foreground) }),
		},
	})),
}

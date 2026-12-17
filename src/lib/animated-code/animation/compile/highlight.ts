/**
 * Build-time TypeScript highlighting with Shiki (fine-grained core, JS regex engine).
 * Each token gets one colour per theme and mode, joined with "|" in the order of CODE_VARIANTS (src/lib/theme.ts).
 *
 * @module
 */

import { createHighlighterCore, type HighlighterCore } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"
import java from "shiki/langs/java.mjs"
import githubDark from "shiki/themes/github-dark.mjs"
import githubLight from "shiki/themes/github-light.mjs"
import nightOwl from "shiki/themes/night-owl.mjs"
import nightOwlLight from "shiki/themes/night-owl-light.mjs"
import tokyoNight from "shiki/themes/tokyo-night.mjs"
import type { Token } from "@/lib/animated-code/slideshow"
import { tokyoNightDay } from "./tokyo-night-day"

/** Shiki themes in the order of CODE_VARIANTS (src/lib/theme.ts). */
const VARIANT_THEMES = ["github-dark", "github-light", "tokyo-night", "tokyo-night-day", "night-owl", "night-owl-light"]

/** Tokens for one line of code */
export type Highlight = (code: string) => readonly Token[]

/** No highlighting: the whole text as one uncolored token */
export const plainText: Highlight = (code) => [{ text: code, type: "default" }]

let highlighterPromise: Promise<HighlighterCore> | null = null

/** Load Shiki once, then highlight synchronously. Results are cached by text. */
export async function typescriptHighlighter(): Promise<Highlight> {
	const highlighter = await (highlighterPromise ??= createHighlighterCore({
		themes: [githubDark, githubLight, tokyoNight, tokyoNightDay, nightOwl, nightOwlLight],
		langs: [java],
		engine: createJavaScriptRegexEngine(),
	}))
	const cache = new Map<string, readonly Token[]>()
	return (code) => {
		const cached = cache.get(code)
		if (cached) return cached
		const tokens: Token[] = []
		const lines = highlighter.codeToTokens(code, {
			lang: "java",
			themes: Object.fromEntries(VARIANT_THEMES.map((name, i) => [`v${i}`, name])),
			defaultColor: false,
		}).tokens
		for (const [index, line] of lines.entries()) {
			for (const token of line) {
				const style = token.htmlStyle ?? {}
				const colors = VARIANT_THEMES.map((_, i) => style[`--shiki-v${i}`]?.toUpperCase() ?? "")
				const color = colors.every((c) => c === colors[0]) ? colors[0] || undefined : colors.join("|")
				tokens.push(color ? { text: token.content, type: "default", color } : { text: token.content, type: "default" })
			}
			if (index < lines.length - 1) tokens.push({ text: "\n", type: "default" })
		}
		cache.set(code, tokens)
		return tokens
	}
}

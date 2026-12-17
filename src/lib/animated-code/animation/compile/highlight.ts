/**
 * Build-time TypeScript highlighting with Shiki (fine-grained core, JS regex engine).
 * Each token gets one colour per theme, joined with "|" in the order of THEMES (src/lib/theme.ts).
 *
 * @module
 */

import { createHighlighterCore, type HighlighterCore } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"
import java from "shiki/langs/java.mjs"
import nightOwl from "shiki/themes/night-owl.mjs"
import tokyoNight from "shiki/themes/tokyo-night.mjs"
import type { Token } from "@/lib/animated-code/slideshow"

/** Tokens for one line of code */
export type Highlight = (code: string) => readonly Token[]

/** No highlighting: the whole text as one uncolored token */
export const plainText: Highlight = (code) => [{ text: code, type: "default" }]

let highlighterPromise: Promise<HighlighterCore> | null = null

/** Load Shiki once, then highlight synchronously. Results are cached by text. */
export async function typescriptHighlighter(): Promise<Highlight> {
	const highlighter = await (highlighterPromise ??= createHighlighterCore({
		themes: [tokyoNight, nightOwl],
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
			themes: { a: "tokyo-night", b: "night-owl" },
			defaultColor: false,
		}).tokens
		for (const [index, line] of lines.entries()) {
			for (const token of line) {
				const style = token.htmlStyle ?? {}
				const a = style["--shiki-a"]
				const b = style["--shiki-b"]
				const color = a && b && a.toLowerCase() !== b.toLowerCase() ? `${a}|${b}` : (a ?? b)
				tokens.push(color ? { text: token.content, type: "default", color } : { text: token.content, type: "default" })
			}
			if (index < lines.length - 1) tokens.push({ text: "\n", type: "default" })
		}
		cache.set(code, tokens)
		return tokens
	}
}

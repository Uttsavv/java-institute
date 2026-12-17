import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import rules from "./contrast-rules.json"

/** WCAG relative luminance of a #rrggbb colour. */
const luminance = (hex: string) => {
	const [r, g, b] = [1, 3, 5].map((i) => {
		const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255
		return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
	})
	return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
	return (hi + 0.05) / (lo + 0.05)
}

const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8")
const blocks = [...css.matchAll(/(@theme|:root\[data-theme="[^"]+"\]\[data-mode="[^"]+"\])\s*\{([^}]*)\}/g)].map(
	([, name, body]) => ({
		name: name === "@theme" ? "monochrome dark (default)" : name,
		vars: Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map(([, k, v]) => [k, v])),
	}),
)

describe("theme contrast", () => {
	it("finds all six theme and mode pairs", () => {
		expect(blocks).toHaveLength(6)
	})

	for (const { name, vars } of blocks) {
		it(`${name} meets every rule in contrast-rules.json`, () => {
			const failures: string[] = []
			for (const [token, rule] of Object.entries(rules.tokens)) {
				for (const surface of rule.on) {
					const fg = vars[token]
					const bg = vars[surface]
					if (!fg || !bg) {
						failures.push(`${token} or ${surface} missing`)
						continue
					}
					const ratio = contrast(fg, bg)
					if (ratio < rule.min) failures.push(`${token} on ${surface}: ${ratio.toFixed(2)} < ${rule.min}`)
				}
			}
			expect(failures).toEqual([])
		})
	}
})

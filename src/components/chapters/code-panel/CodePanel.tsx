import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import type { SectionData } from "@/atoms/narration"
import { widestLineChars } from "@/lib/animated-code/slideshow"
import { NAV_BAR_HEIGHT } from "../constants"
import { CodeActionBar } from "../header/CodeActionBar"
import { CodePanelContent } from "./CodePanelContent"

interface CodePanelProps {
	section: SectionData
	sectionIndex: number
	/** Mobile layout: drop the action bar above the code to leave room for the code itself. */
	compact?: boolean
}

export function CodePanel({ section, sectionIndex, compact = false }: CodePanelProps) {
	const scrollRef = useRef<HTMLDivElement>(null)

	// Reset scroll position when section changes
	useEffect(() => {
		if (scrollRef.current) {
			scrollRef.current.scrollLeft = 0
		}
	}, [section.id])

	const fittedFontPx = useFitCodeWidth(scrollRef, section, compact)

	return (
		<div
			className="flex flex-col items-center justify-center flex-1 min-w-0 relative"
			style={{
				fontSize: fittedFontPx ? `${fittedFontPx}px` : "var(--code-text-size)",
				lineHeight: "var(--code-line-height)",
				paddingTop: compact ? 0 : NAV_BAR_HEIGHT,
			}}
		>
			{!compact && <CodeActionBar />}
			<div ref={scrollRef} className="w-full h-full overflow-auto hide-scrollbar flex items-center justify-center">
				<CodePanelContent section={section} sectionIndex={sectionIndex} />
			</div>

			{/* Right fade overlay */}
			<div
				className={`absolute top-0 right-0 bottom-0 ${compact ? "w-4" : "w-16"} pointer-events-none z-10`}
				style={{
					background:
						"linear-gradient(to right, transparent 0%, color-mix(in srgb, var(--color-canvas) 80%, transparent) 100%)",
				}}
			/>
			{/* Bottom gradient fade */}
			<div
				className={`absolute bottom-0 left-0 right-0 ${compact ? "h-6" : "h-24"} pointer-events-none z-10`}
				style={{
					background: "linear-gradient(to bottom, transparent 0%, var(--color-canvas) 100%)",
				}}
			/>
		</div>
	)
}

/** Smallest code size we shrink to on a phone before letting the line scroll */
const MIN_FIT_FONT_PX = 9
/** Horizontal padding around the code block on narrow screens (px-2 on each side) plus a little air */
const FIT_PADDING_PX = 32

/**
 * On narrow screens, shrink the code so the widest line of the whole section fits the panel.
 * Uses the widest line across every frame, so the size is fixed for the section and never jumps
 * when a long line animates in.
 */
function useFitCodeWidth(
	ref: React.RefObject<HTMLDivElement | null>,
	section: SectionData,
	enabled: boolean,
): number | undefined {
	const chars = useMemo(
		() => (enabled && section.slideshowData ? widestLineChars(section.slideshowData) : 0),
		[enabled, section.slideshowData],
	)
	const [fontPx, setFontPx] = useState<number | undefined>(undefined)

	useLayoutEffect(() => {
		const el = ref.current
		if (!el || chars === 0) {
			setFontPx(undefined)
			return
		}
		const measure = () => {
			const panel = el.parentElement
			if (!panel) return
			const rootStyle = getComputedStyle(panel.parentElement ?? panel)
			const base = Number.parseFloat(rootStyle.getPropertyValue("--code-text-size")) || 14
			// Width of one monospace character at the base size
			const probe = document.createElement("span")
			probe.textContent = "0".repeat(20)
			probe.style.cssText = `position:absolute;visibility:hidden;white-space:pre;font-size:${base}px;font-family:var(--font-mono, monospace)`
			el.appendChild(probe)
			const charPx = probe.getBoundingClientRect().width / 20
			probe.remove()
			if (!charPx) return
			const available = el.clientWidth - FIT_PADDING_PX
			const fit = Math.floor((available / (chars * charPx)) * base * 10) / 10
			setFontPx(fit >= base ? undefined : Math.max(MIN_FIT_FONT_PX, fit))
		}
		measure()
		const observer = new ResizeObserver(measure)
		observer.observe(el)
		return () => observer.disconnect()
	}, [ref, chars])

	return fontPx
}

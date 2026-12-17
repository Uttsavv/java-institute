import { useAtomSet } from "@effect/atom-react"
import { ArrowCounterClockwiseIcon, CheckIcon } from "@phosphor-icons/react"
import { useState } from "react"
import { resetAllProgressAtom } from "@/atoms/progress"
import { DropdownMenuLabel, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { useClickSound } from "@/hooks/useClickSound"
import { clearLastRead } from "@/lib/last-read"
import { setTheme, THEMES, useTheme } from "@/lib/theme"
import { NavDropdownItem } from "./NavDropdown"

const labelClass = "px-3 pt-2 pb-1 text-[11px] uppercase tracking-[0.18em] text-fg-subtle"

/** Theme choices, shown in both the home page's Settings menu and the lesson menu. */
export function ThemeItems() {
	const theme = useTheme()
	const playClick = useClickSound()
	return (
		<>
			<DropdownMenuLabel className={labelClass}>Theme</DropdownMenuLabel>
			{THEMES.map((t) => {
				const active = t.id === theme
				return (
					<NavDropdownItem
						key={t.id}
						onSelect={(event: Event) => {
							event.preventDefault()
							playClick()
							setTheme(t.id)
						}}
						className={active ? "text-fg bg-highlight" : undefined}
					>
						<span aria-hidden className="flex -space-x-1">
							{t.swatch.map((color) => (
								<span key={color} className="size-3 rounded-full ring-1 ring-line" style={{ background: color }} />
							))}
						</span>
						<span className="flex-1">{t.label}</span>
						{active && <CheckIcon size={14} weight="bold" className="text-primary" />}
					</NavDropdownItem>
				)
			})}
		</>
	)
}

/**
 * "Reset progress" asks for a second click before clearing anything, then reloads so every
 * view starts fresh. `onReset` runs extra clean-up first (the lesson view clears its own state).
 */
export function ResetProgressItem({ onReset }: { onReset?: () => void }) {
	const resetAllProgress = useAtomSet(resetAllProgressAtom, { mode: "promise" })
	const playClick = useClickSound()
	const [armed, setArmed] = useState(false)
	return (
		<>
			<DropdownMenuSeparator className="bg-[var(--border-subtle)]" />
			<NavDropdownItem
				onSelect={(event: Event) => {
					event.preventDefault()
					playClick()
					if (!armed) {
						setArmed(true)
						return
					}
					onReset?.()
					clearLastRead()
					void resetAllProgress().finally(() => window.location.reload())
				}}
				onPointerLeave={() => setArmed(false)}
				className={armed ? "text-danger bg-danger/10 hover:text-danger" : "text-fg-subtle hover:text-danger"}
			>
				<ArrowCounterClockwiseIcon size={16} weight="bold" />
				<span>{armed ? "Click again to erase all progress" : "Reset progress"}</span>
			</NavDropdownItem>
		</>
	)
}

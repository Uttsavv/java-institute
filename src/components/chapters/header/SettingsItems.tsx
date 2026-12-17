import { useAtomSet } from "@effect/atom-react"
import { ArrowCounterClockwiseIcon, CheckIcon, MoonIcon, SunIcon } from "@phosphor-icons/react"
import { type ReactNode, useState } from "react"
import { resetAllProgressAtom } from "@/atoms/progress"
import {
	DropdownMenuItem,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu"
import { useClickSound } from "@/hooks/useClickSound"
import { clearLastRead } from "@/lib/last-read"
import { MODES, type Mode, PALETTES, setAppearance, THEMES, type ThemeId, useAppearance } from "@/lib/theme"
import { cn } from "@/lib/utils"

/** Width shared by every menu that shows these sections, so nothing resizes while you use it. */
export const SETTINGS_MENU_WIDTH = "w-[288px]"

function Section({ label, children, first }: { label: string; children: ReactNode; first?: boolean | undefined }) {
	return (
		<div className={cn(!first && "border-t border-[var(--border-subtle)]")}>
			<div className="px-4 pt-3 pb-2 text-[11px] uppercase tracking-[0.2em] text-fg-muted">{label}</div>
			{children}
		</div>
	)
}

const MODE_ICONS: Record<Mode, typeof SunIcon> = { dark: MoonIcon, light: SunIcon }

/** Dark / light switch and the theme list. */
export function AppearanceSections({ first }: { first?: boolean | undefined }) {
	const { theme, mode } = useAppearance()
	const playClick = useClickSound()

	return (
		<>
			<Section label="Mode" first={first}>
				<div className="px-4 pb-4">
					<fieldset aria-label="Mode" className="m-0 p-0 grid grid-cols-2 border border-line">
						{MODES.map((m, i) => {
							const Icon = MODE_ICONS[m]
							const active = m === mode
							return (
								<button
									key={m}
									type="button"
									aria-pressed={active}
									onClick={() => {
										playClick()
										setAppearance({ mode: m })
									}}
									className={cn(
										"h-9 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.15em] cursor-default",
										i > 0 && "border-l border-line",
										active ? "bg-highlight text-fg" : "text-fg-subtle hover:text-fg hover:bg-raised",
									)}
								>
									<Icon size={14} weight={active ? "fill" : "regular"} />
									{m}
								</button>
							)
						})}
					</fieldset>
				</div>
			</Section>

			<Section label="Theme">
				<div role="radiogroup" aria-label="Theme" className="pb-2">
					{THEMES.map((t) => (
						<ThemeRow
							key={t.id}
							id={t.id}
							label={t.label}
							mode={mode}
							active={t.id === theme}
							onSelect={() => {
								playClick()
								setAppearance({ theme: t.id })
							}}
						/>
					))}
				</div>
			</Section>
		</>
	)
}

function ThemeRow(props: { id: ThemeId; label: string; mode: Mode; active: boolean; onSelect: () => void }) {
	const palette = PALETTES[props.id][props.mode]
	return (
		<DropdownMenuItem
			role="radio"
			aria-checked={props.active}
			onSelect={(event: Event) => {
				event.preventDefault()
				props.onSelect()
			}}
			className={cn(
				"mx-0 h-10 px-4 rounded-none flex items-center gap-3 text-sm cursor-default focus:bg-raised",
				props.active ? "text-fg" : "text-fg-muted hover:text-fg",
			)}
		>
			{/* Preview: the theme's page, a line of text and its accent */}
			<span
				aria-hidden
				className="flex-none w-8 h-5 border border-line flex flex-col justify-center gap-[3px] px-[5px]"
				style={{ background: palette.canvas }}
			>
				<span className="block h-[2px] w-4" style={{ background: palette.fg }} />
				<span className="block h-[2px] w-2.5" style={{ background: palette.primary }} />
			</span>
			<span className="flex-1">{props.label}</span>
			{props.active && <CheckIcon size={14} weight="bold" className="text-fg" />}
		</DropdownMenuItem>
	)
}

/**
 * Erase all progress. The row turns into an inline confirmation of the same size, then reloads so
 * every view starts fresh. `onReset` runs extra clean-up first (the lesson view clears its own state).
 */
export function ResetSection({ onReset }: { onReset?: () => void }) {
	const resetAllProgress = useAtomSet(resetAllProgressAtom, { mode: "promise" })
	const playClick = useClickSound()
	const [confirming, setConfirming] = useState(false)

	const erase = () => {
		playClick()
		onReset?.()
		clearLastRead()
		void resetAllProgress().finally(() => window.location.reload())
	}

	return (
		<Section label="Progress">
			<div className="px-4 pb-4">
				{confirming ? (
					<div className="h-9 flex items-center border border-danger/50">
						<span className="flex-1 px-3 text-xs text-danger truncate">Sure?</span>
						<button
							type="button"
							onClick={() => {
								playClick()
								setConfirming(false)
							}}
							className="h-full px-3 border-l border-danger/50 text-xs uppercase tracking-[0.15em] text-fg-subtle hover:text-fg hover:bg-raised cursor-default"
						>
							Cancel
						</button>
						<button
							type="button"
							onClick={erase}
							className="h-full px-3 border-l border-danger/50 text-xs uppercase tracking-[0.15em] text-danger hover:bg-danger/15 cursor-default"
						>
							Erase
						</button>
					</div>
				) : (
					<button
						type="button"
						onClick={() => {
							playClick()
							setConfirming(true)
						}}
						className="w-full h-9 flex items-center justify-center gap-2 border border-line text-xs uppercase tracking-[0.15em] text-fg-subtle hover:text-danger hover:border-danger/50 cursor-default"
					>
						<ArrowCounterClockwiseIcon size={14} weight="bold" />
						Reset progress
					</button>
				)}
			</div>
		</Section>
	)
}

/**
 * The same settings as three single rows, for the lesson menu where space is short:
 * mode as an icon switch, theme as a submenu, and reset with an inline confirmation.
 */
export function CompactSettingsRows({ onReset }: { onReset?: () => void }) {
	const { theme, mode } = useAppearance()
	const playClick = useClickSound()
	const resetAllProgress = useAtomSet(resetAllProgressAtom, { mode: "promise" })
	const [confirming, setConfirming] = useState(false)
	const [themeOpen, setThemeOpen] = useState(false)
	const current = THEMES.find((t) => t.id === theme) ?? THEMES[0]
	const row = "h-10 px-3 flex items-center gap-2 text-sm"

	return (
		<div className="border-t border-[var(--border-subtle)]">
			<div className={cn(row, "text-fg-muted")}>
				<span className="flex-1">Mode</span>
				<fieldset aria-label="Mode" className="m-0 p-0 flex border border-line">
					{MODES.map((m, i) => {
						const Icon = MODE_ICONS[m]
						const active = m === mode
						return (
							<button
								key={m}
								type="button"
								aria-pressed={active}
								aria-label={m}
								title={m === "dark" ? "Dark" : "Light"}
								onClick={() => {
									playClick()
									setAppearance({ mode: m })
								}}
								className={cn(
									"size-7 flex items-center justify-center cursor-default",
									i > 0 && "border-l border-line",
									active ? "bg-highlight text-fg" : "text-fg-subtle hover:text-fg",
								)}
							>
								<Icon size={13} weight={active ? "fill" : "regular"} />
							</button>
						)
					})}
				</fieldset>
			</div>

			<DropdownMenuSub open={themeOpen} onOpenChange={setThemeOpen}>
				<DropdownMenuSubTrigger
					className={cn(row, "rounded-none text-fg-muted hover:text-fg hover:bg-raised [&>svg:last-child]:hidden")}
					onPointerEnter={() => setThemeOpen(true)}
				>
					<span className="flex-1">Theme</span>
					<span className="text-fg-subtle">{current.label}</span>
				</DropdownMenuSubTrigger>
				<DropdownMenuSubContent className="w-[220px] bg-surface border border-line-strong rounded-none p-0 py-1">
					{THEMES.map((t) => (
						<ThemeRow
							key={t.id}
							id={t.id}
							label={t.label}
							mode={mode}
							active={t.id === theme}
							onSelect={() => {
								playClick()
								setAppearance({ theme: t.id })
							}}
						/>
					))}
				</DropdownMenuSubContent>
			</DropdownMenuSub>

			<div className="border-t border-[var(--border-subtle)]">
				{confirming ? (
					<div className={cn(row, "pr-0 text-danger")}>
						<span className="flex-1">Erase all progress?</span>
						<button
							type="button"
							onClick={() => {
								playClick()
								setConfirming(false)
							}}
							className="h-full px-3 border-l border-[var(--border-subtle)] text-xs uppercase tracking-[0.15em] text-fg-subtle hover:text-fg hover:bg-raised cursor-default"
						>
							No
						</button>
						<button
							type="button"
							onClick={() => {
								playClick()
								onReset?.()
								clearLastRead()
								void resetAllProgress().finally(() => window.location.reload())
							}}
							className="h-full px-3 border-l border-[var(--border-subtle)] text-xs uppercase tracking-[0.15em] text-danger hover:bg-danger/15 cursor-default"
						>
							Yes
						</button>
					</div>
				) : (
					<button
						type="button"
						onClick={() => {
							playClick()
							setConfirming(true)
						}}
						className={cn(row, "w-full text-left text-fg-subtle hover:text-danger hover:bg-raised cursor-default")}
					>
						<ArrowCounterClockwiseIcon size={16} weight="bold" />
						Reset progress
					</button>
				)}
			</div>
		</div>
	)
}

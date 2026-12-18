/**
 * Whiteboard-style data structure diagrams for the Collections & DSA lessons.
 *
 * State is a record of named rows (`a`, `b`, ...) drawn top to bottom in key order
 * (or `order` when given). Each step replaces whole rows, so a step can redraw one
 * structure without touching the others. Authoring helpers live in
 * `src/lib/content/diagram.ts`.
 */
import { AnimatePresence, motion } from "motion/react"
import type { StepDrivenComponentProps } from "./componentRegistry"

export type Tone = "on" | "good" | "bad" | "dim" | "warn" | "pick"

export interface ArrayRow {
	readonly kind: "array"
	readonly label?: string
	readonly cells: readonly (string | number | null)[]
	/** Show 0..n-1 under the cells (default true) */
	readonly indices?: boolean
	/** Tone per cell index */
	readonly tones?: Readonly<Record<string, Tone>>
	/** Pointer name -> cell index, drawn as a labelled arrow under the cell */
	readonly ptr?: Readonly<Record<string, number>>
	/** Bracket over cells [from, to] inclusive (a window) */
	readonly span?: readonly [number, number]
	/** Dashed slots drawn past the end (for out-of-bounds or spare capacity) */
	readonly ghosts?: number
	/** Arrows between cells (linked list) */
	readonly links?: boolean
	/** Small caption on the right */
	readonly note?: string
}

export interface StackRow {
	readonly kind: "stack"
	readonly label?: string
	/** Bottom first */
	readonly cells: readonly (string | number)[]
	readonly tones?: Readonly<Record<string, Tone>>
	readonly note?: string
}

export interface MapRow {
	readonly kind: "map"
	readonly label?: string
	readonly pairs: readonly (readonly [string | number, string | number])[]
	/** Tone per key (as string) */
	readonly tones?: Readonly<Record<string, Tone>>
	readonly note?: string
}

export interface GridRow {
	readonly kind: "grid"
	readonly label?: string
	readonly cells: readonly (readonly (string | number | null)[])[]
	/** Tone per "r,c" */
	readonly tones?: Readonly<Record<string, Tone>>
	readonly indices?: boolean
	readonly note?: string
}

export type DiagramRow = ArrayRow | StackRow | MapRow | GridRow

export type DiagramState = Record<string, DiagramRow | null | readonly string[] | undefined> & {
	readonly order?: readonly string[]
}

const toneStyle: Record<Tone, { bg: string; border: string; fg: string }> = {
	on: {
		bg: "color-mix(in srgb, var(--color-info) 18%, transparent)",
		border: "var(--color-info)",
		fg: "var(--color-fg)",
	},
	good: {
		bg: "color-mix(in srgb, var(--color-success-bright) 18%, transparent)",
		border: "var(--color-success-bright)",
		fg: "var(--color-fg)",
	},
	bad: {
		bg: "color-mix(in srgb, var(--color-danger) 18%, transparent)",
		border: "var(--color-danger)",
		fg: "var(--color-fg)",
	},
	warn: {
		bg: "color-mix(in srgb, var(--color-warning) 16%, transparent)",
		border: "var(--color-warning)",
		fg: "var(--color-fg)",
	},
	pick: {
		bg: "color-mix(in srgb, var(--color-magenta) 18%, transparent)",
		border: "var(--color-magenta)",
		fg: "var(--color-fg)",
	},
	dim: { bg: "transparent", border: "var(--color-line-subtle)", fg: "var(--color-fg-faint)" },
}
const plain = { bg: "var(--color-surface)", border: "var(--color-line-strong)", fg: "var(--color-fg)" }

const CELL = "2.3em"
const spring = { type: "spring" as const, visualDuration: 0.35, bounce: 0.15 }

function Cell({ value, tone, dashed, k }: { value: string; tone?: Tone | undefined; dashed?: boolean; k: string }) {
	const s = tone ? toneStyle[tone] : plain
	return (
		<motion.div
			layout
			key={k}
			initial={{ opacity: 0, scale: 0.6 }}
			animate={{ opacity: 1, scale: 1, backgroundColor: dashed ? "transparent" : s.bg, borderColor: s.border }}
			exit={{ opacity: 0, scale: 0.6 }}
			transition={spring}
			className="flex items-center justify-center tabular-nums"
			style={{
				width: CELL,
				height: CELL,
				borderWidth: 1.5,
				borderStyle: dashed ? "dashed" : "solid",
				color: s.fg,
				fontSize: value.length > 3 ? "0.75em" : "1em",
				whiteSpace: "nowrap",
			}}
		>
			{value}
		</motion.div>
	)
}

function Label({ text }: { text?: string | undefined }) {
	if (!text) return null
	return (
		<div className="text-fg-subtle" style={{ fontSize: "0.8em", minWidth: "3.5em", textAlign: "right" }}>
			{text}
		</div>
	)
}

function Note({ text }: { text?: string | undefined }) {
	return (
		<AnimatePresence mode="popLayout">
			{text && (
				<motion.div
					key={text}
					initial={{ opacity: 0, x: -6 }}
					animate={{ opacity: 1, x: 0 }}
					exit={{ opacity: 0 }}
					className="text-fg-muted"
					style={{ fontSize: "0.8em", whiteSpace: "nowrap" }}
				>
					{text}
				</motion.div>
			)}
		</AnimatePresence>
	)
}

const show = (v: string | number | null) => (v === null ? "" : String(v))

function ArrayView({ row }: { row: ArrayRow }) {
	const n = row.cells.length
	const ghosts = row.ghosts ?? 0
	const total = n + ghosts
	const indices = row.indices ?? true
	const ptrs = Object.entries(row.ptr ?? {})
	const gap = row.links ? "1.1em" : "0.25em"
	return (
		<div className="flex items-center gap-3">
			<Label text={row.label} />
			<div className="relative flex flex-col" style={{ gap: "0.25em" }}>
				{row.span && (
					<motion.div
						layout
						transition={spring}
						className="absolute"
						style={{
							top: "-0.45em",
							height: "0.3em",
							left: `calc(${row.span[0]} * (${CELL} + ${gap}))`,
							width: `calc(${row.span[1] - row.span[0] + 1} * (${CELL} + ${gap}) - ${gap})`,
							borderTop: "2px solid var(--color-warning)",
							borderLeft: "2px solid var(--color-warning)",
							borderRight: "2px solid var(--color-warning)",
						}}
					/>
				)}
				<div className="flex items-center" style={{ gap }}>
					<AnimatePresence mode="popLayout">
						{Array.from({ length: total }, (_, i) => {
							const isGhost = i >= n
							return (
								<div key={`c${i}`} className="relative flex items-center">
									<Cell k={`c${i}`} value={isGhost ? "" : show(row.cells[i])} tone={row.tones?.[i]} dashed={isGhost} />
									{row.links && i < total - 1 && (
										<span
											className="absolute text-fg-subtle"
											style={{ right: `calc(-1 * ${gap})`, width: gap, textAlign: "center", fontSize: "0.8em" }}
										>
											→
										</span>
									)}
								</div>
							)
						})}
					</AnimatePresence>
				</div>
				{indices && (
					<div className="flex" style={{ gap }}>
						{Array.from({ length: total }, (_, i) => (
							<div key={`i${i}`} className="text-center tabular-nums" style={{ width: CELL, lineHeight: 1 }}>
								<span style={{ fontSize: "0.7em", color: i >= n ? "var(--color-danger)" : "var(--color-fg-faint)" }}>
									{i}
								</span>
							</div>
						))}
					</div>
				)}
				{ptrs.length > 0 && (
					<div className="relative" style={{ height: "1.6em" }}>
						{ptrs.map(([name, idx]) => (
							<motion.div
								key={name}
								layout
								initial={{ opacity: 0 }}
								animate={{ opacity: 1, left: `calc(${idx} * (${CELL} + ${gap}))` }}
								transition={spring}
								className="absolute flex flex-col items-center"
								style={{ width: CELL, top: 0, color: "var(--color-info)", lineHeight: 1.1 }}
							>
								<span style={{ fontSize: "0.75em" }}>↑</span>
								<span style={{ fontSize: "0.75em", whiteSpace: "nowrap" }}>{name}</span>
							</motion.div>
						))}
					</div>
				)}
			</div>
			<Note text={row.note} />
		</div>
	)
}

function StackView({ row }: { row: StackRow }) {
	const top = row.cells.length - 1
	return (
		<div className="flex items-end gap-3">
			<Label text={row.label} />
			<div
				className="flex flex-col-reverse items-center"
				style={{
					gap: "0.2em",
					padding: "0.2em",
					borderLeft: "1.5px solid var(--color-line)",
					borderRight: "1.5px solid var(--color-line)",
					borderBottom: "1.5px solid var(--color-line)",
					minHeight: CELL,
				}}
			>
				<AnimatePresence mode="popLayout">
					{row.cells.map((v, i) => {
						const s = row.tones?.[i] ? toneStyle[row.tones[i]] : plain
						return (
							<motion.div
								layout
								key={`${i}:${v}`}
								initial={{ opacity: 0, y: -16 }}
								animate={{ opacity: 1, y: 0, backgroundColor: s.bg, borderColor: s.border }}
								exit={{ opacity: 0, y: -16 }}
								transition={spring}
								className="flex items-center justify-center"
								style={{ minWidth: "4.5em", padding: "0 0.5em", height: "1.8em", borderWidth: 1.5, color: s.fg }}
							>
								{v}
								{i === top && (
									<span className="text-fg-subtle" style={{ fontSize: "0.7em", marginLeft: "0.6em" }}>
										← top
									</span>
								)}
							</motion.div>
						)
					})}
				</AnimatePresence>
			</div>
			<Note text={row.note} />
		</div>
	)
}

function MapView({ row }: { row: MapRow }) {
	return (
		<div className="flex items-center gap-3">
			<Label text={row.label} />
			<div className="flex flex-col" style={{ gap: "0.2em" }}>
				<AnimatePresence mode="popLayout">
					{row.pairs.map(([k, v]) => {
						const tone = row.tones?.[String(k)]
						const s = tone ? toneStyle[tone] : plain
						return (
							<motion.div
								layout
								key={String(k)}
								initial={{ opacity: 0, x: -10 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0, x: 10 }}
								transition={spring}
								className="flex items-center"
								style={{ gap: "0.4em" }}
							>
								<motion.div
									animate={{ backgroundColor: s.bg, borderColor: s.border }}
									className="flex items-center justify-center"
									style={{ minWidth: "3.5em", padding: "0 0.4em", height: "1.7em", borderWidth: 1.5, color: s.fg }}
								>
									{k}
								</motion.div>
								<span className="text-fg-subtle">→</span>
								<motion.div
									key={String(v)}
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									className="flex items-center justify-center"
									style={{
										minWidth: "2.5em",
										padding: "0 0.4em",
										height: "1.7em",
										borderWidth: 1.5,
										borderColor: "var(--color-line)",
										color: "var(--color-fg-muted)",
									}}
								>
									{v}
								</motion.div>
							</motion.div>
						)
					})}
				</AnimatePresence>
			</div>
			<Note text={row.note} />
		</div>
	)
}

function GridView({ row }: { row: GridRow }) {
	const indices = row.indices ?? true
	const cols = row.cells[0]?.length ?? 0
	return (
		<div className="flex items-center gap-3">
			<Label text={row.label} />
			<div className="flex flex-col" style={{ gap: "0.25em" }}>
				{indices && (
					<div className="flex" style={{ gap: "0.25em", marginLeft: "1.45em" }}>
						{Array.from({ length: cols }, (_, c) => (
							<div key={c} className="text-center text-fg-faint tabular-nums" style={{ width: CELL, lineHeight: 1 }}>
								<span style={{ fontSize: "0.7em" }}>{c}</span>
							</div>
						))}
					</div>
				)}
				{row.cells.map((r, ri) => (
					<div key={ri} className="flex items-center" style={{ gap: "0.25em" }}>
						{indices && (
							<div className="text-fg-faint tabular-nums" style={{ width: "1.2em" }}>
								<span style={{ fontSize: "0.7em" }}>{ri}</span>
							</div>
						)}
						{r.map((v, ci) => (
							<Cell key={ci} k={`${ri},${ci}`} value={show(v)} tone={row.tones?.[`${ri},${ci}`]} />
						))}
					</div>
				))}
			</div>
			<Note text={row.note} />
		</div>
	)
}

function isRow(v: unknown): v is DiagramRow {
	return typeof v === "object" && v !== null && "kind" in v
}

export function DsaDiagram({ state }: StepDrivenComponentProps<DiagramState>) {
	const keys = state.order
		? [...state.order]
		: Object.keys(state)
				.filter((k) => k !== "order")
				.sort()
	const rows = keys.map((k) => [k, state[k]] as const).filter((e): e is [string, DiagramRow] => isRow(e[1]))
	return (
		<div
			className="flex flex-col items-start justify-center select-none"
			style={{ gap: "0.9em", paddingTop: "0.6em", minHeight: rows.length ? undefined : 0 }}
		>
			<AnimatePresence mode="popLayout">
				{rows.map(([k, row]) => (
					<motion.div
						key={k}
						layout
						initial={{ opacity: 0, y: 6 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0 }}
						transition={spring}
					>
						{row.kind === "array" && <ArrayView row={row} />}
						{row.kind === "stack" && <StackView row={row} />}
						{row.kind === "map" && <MapView row={row} />}
						{row.kind === "grid" && <GridView row={row} />}
					</motion.div>
				))}
			</AnimatePresence>
		</div>
	)
}

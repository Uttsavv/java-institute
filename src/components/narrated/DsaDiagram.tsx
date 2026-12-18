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
	/** Cells crossed out (kept on screen with a red strike, so the history stays visible) */
	readonly crossed?: readonly number[]
	/** Earlier pointer positions, drawn faint: pointer name -> indices */
	readonly trail?: Readonly<Record<string, readonly number[]>>
	/** Small text under a cell (what the number means) */
	readonly under?: Readonly<Record<string, string>>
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

/** Running-state box: named values, with the previous value struck through */
export interface VarsRow {
	readonly kind: "vars"
	readonly label?: string
	readonly vars: Readonly<Record<string, string | number>>
	/** Previous values to show struck through next to the new one */
	readonly prev?: Readonly<Record<string, string | number>>
	readonly tones?: Readonly<Record<string, Tone>>
	readonly note?: string
}

/** A pipeline of stages joined by arrows (e.g. key → hashCode → % 16 → bucket) */
export interface FlowRow {
	readonly kind: "flow"
	readonly label?: string
	readonly steps: readonly string[]
	/** Index of the lit stage; stages before it show as done */
	readonly active?: number
	readonly note?: string
}

/** A small family tree: one root and its children, with an optional separate node beside it */
export interface FamilyRow {
	readonly kind: "family"
	readonly root: string
	readonly children: readonly string[]
	/** A node drawn apart from the tree (e.g. Map next to Collection) */
	readonly apart?: string
	/** Names to light up */
	readonly lit?: readonly string[]
	readonly note?: string
}

/** Right vs wrong, side by side */
export interface CompareRow {
	readonly kind: "compare"
	readonly good: string
	readonly bad: string
	readonly goodNote?: string
	readonly badNote?: string
}

export type DiagramRow = ArrayRow | StackRow | MapRow | GridRow | VarsRow | FlowRow | FamilyRow | CompareRow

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
/** Word cells get a smaller font, and the whole row widens to fit its longest value. */
const cellFont = (len: number) => (len > 3 ? 0.8 : 1)
function rowCellWidth(values: readonly string[]): string {
	const longest = Math.max(0, ...values.map((v) => v.length))
	if (longest <= 3) return CELL
	return `${Math.max(2.3, longest * 0.62 * cellFont(longest) + 0.8).toFixed(2)}em`
}
const spring = { type: "spring" as const, visualDuration: 0.35, bounce: 0.15 }

function Cell({
	value,
	tone,
	dashed,
	crossed,
	k,
	width = CELL,
	font,
}: {
	value: string
	tone?: Tone | undefined
	dashed?: boolean
	crossed?: boolean
	k: string
	width?: string
	font?: number | undefined
}) {
	const s = crossed ? toneStyle.dim : tone ? toneStyle[tone] : plain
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
				width,
				height: CELL,
				borderWidth: 1.5,
				borderStyle: dashed ? "dashed" : "solid",
				color: s.fg,
				fontSize: `${font ?? cellFont(value.length)}em`,
				whiteSpace: "nowrap",
				position: "relative",
			}}
		>
			{value}
			<AnimatePresence>
				{crossed && (
					<motion.svg
						key="x"
						initial={{ pathLength: 0, opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						viewBox="0 0 10 10"
						preserveAspectRatio="none"
						className="absolute inset-0 pointer-events-none"
						style={{ width: "100%", height: "100%" }}
					>
						<motion.line
							x1="1.5"
							y1="1.5"
							x2="8.5"
							y2="8.5"
							stroke="var(--color-danger)"
							strokeWidth="0.8"
							initial={{ pathLength: 0 }}
							animate={{ pathLength: 1 }}
							transition={{ duration: 0.25 }}
						/>
						<motion.line
							x1="8.5"
							y1="1.5"
							x2="1.5"
							y2="8.5"
							stroke="var(--color-danger)"
							strokeWidth="0.8"
							initial={{ pathLength: 0 }}
							animate={{ pathLength: 1 }}
							transition={{ duration: 0.25, delay: 0.15 }}
						/>
					</motion.svg>
				)}
			</AnimatePresence>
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
	const CW = rowCellWidth(row.cells.map(show))
	const rowFont = cellFont(Math.max(0, ...row.cells.map((c) => show(c).length)))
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
							left: `calc(${row.span[0]} * (${CW} + ${gap}))`,
							width: `calc(${row.span[1] - row.span[0] + 1} * (${CW} + ${gap}) - ${gap})`,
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
									<Cell
										k={`c${i}`}
										value={isGhost ? "" : show(row.cells[i])}
										tone={row.tones?.[i]}
										dashed={isGhost}
										crossed={row.crossed?.includes(i) ?? false}
										width={CW}
										font={rowFont}
									/>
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
							<div key={`i${i}`} className="text-center tabular-nums" style={{ width: CW, lineHeight: 1 }}>
								<span style={{ fontSize: "0.7em", color: i >= n ? "var(--color-danger)" : "var(--color-fg-faint)" }}>
									{i}
								</span>
							</div>
						))}
					</div>
				)}
				{row.under && (
					<div className="flex" style={{ gap }}>
						{Array.from({ length: total }, (_, i) => (
							<div key={`u${i}`} className="text-center" style={{ width: CW, lineHeight: 1.1 }}>
								<span style={{ fontSize: "0.6em", color: "var(--color-fg-muted)", whiteSpace: "nowrap" }}>
									{row.under?.[i] ?? ""}
								</span>
							</div>
						))}
					</div>
				)}
				{(ptrs.length > 0 || row.trail) && (
					<div className="relative" style={{ height: "1.6em" }}>
						{Object.entries(row.trail ?? {}).flatMap(([name, spots]) =>
							spots.map((idx) => (
								<div
									key={`t-${name}-${idx}`}
									className="absolute flex flex-col items-center"
									style={{
										width: CW,
										top: 0,
										left: `calc(${idx} * (${CW} + ${gap}))`,
										color: "var(--color-fg-faint)",
										opacity: 0.55,
										lineHeight: 1.1,
									}}
								>
									<span style={{ fontSize: "0.75em", textDecoration: "line-through" }}>{name}</span>
								</div>
							)),
						)}
						{ptrs.map(([name, idx]) => (
							<motion.div
								key={name}
								layout
								initial={{ opacity: 0 }}
								animate={{ opacity: 1, left: `calc(${idx} * (${CW} + ${gap}))` }}
								transition={spring}
								className="absolute flex flex-col items-center"
								style={{ width: CW, top: 0, color: "var(--color-info)", lineHeight: 1.1 }}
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

function VarsView({ row }: { row: VarsRow }) {
	return (
		<div className="flex items-center gap-3">
			<Label text={row.label} />
			<div
				className="flex items-center"
				style={{ gap: "0.9em", padding: "0.3em 0.7em", border: "1.5px dashed var(--color-line-strong)" }}
			>
				{Object.entries(row.vars).map(([name, value]) => {
					const tone = row.tones?.[name]
					const prev = row.prev?.[name]
					return (
						<div key={name} className="flex items-baseline" style={{ gap: "0.35em", whiteSpace: "nowrap" }}>
							<span className="text-fg-subtle" style={{ fontSize: "0.8em" }}>
								{name}
							</span>
							{prev !== undefined && (
								<span style={{ fontSize: "0.75em", color: "var(--color-danger)", textDecoration: "line-through" }}>
									{prev}
								</span>
							)}
							<motion.span
								key={String(value)}
								initial={{ opacity: 0, y: -4 }}
								animate={{ opacity: 1, y: 0 }}
								transition={spring}
								style={{ color: tone ? toneStyle[tone].border : "var(--color-fg)", fontWeight: 600 }}
							>
								{value}
							</motion.span>
						</div>
					)
				})}
			</div>
			<Note text={row.note} />
		</div>
	)
}

function FlowView({ row }: { row: FlowRow }) {
	const active = row.active ?? -1
	return (
		<div className="flex items-center gap-3">
			<Label text={row.label} />
			<div className="flex items-center" style={{ gap: "0.35em", flexWrap: "nowrap" }}>
				{row.steps.map((step, i) => {
					const tone: Tone | undefined = i === active ? "on" : i < active ? "good" : undefined
					const s = tone ? toneStyle[tone] : plain
					return (
						<div key={i} className="flex items-center" style={{ gap: "0.35em" }}>
							{i > 0 && (
								<span className="text-fg-subtle" style={{ fontSize: "0.8em" }}>
									→
								</span>
							)}
							<motion.div
								animate={{
									backgroundColor: s.bg,
									borderColor: s.border,
									opacity: i > active && active >= 0 ? 0.55 : 1,
								}}
								transition={spring}
								style={{
									padding: "0.15em 0.45em",
									borderWidth: 1.5,
									color: s.fg,
									fontSize: "0.85em",
									whiteSpace: "nowrap",
								}}
							>
								{step}
							</motion.div>
						</div>
					)
				})}
			</div>
			<Note text={row.note} />
		</div>
	)
}

function FamilyNode({ name, lit }: { name: string; lit: boolean }) {
	const s = lit ? toneStyle.on : plain
	return (
		<motion.div
			animate={{ backgroundColor: s.bg, borderColor: s.border }}
			transition={spring}
			style={{ padding: "0.15em 0.5em", borderWidth: 1.5, color: s.fg, fontSize: "0.85em", whiteSpace: "nowrap" }}
		>
			{name}
		</motion.div>
	)
}

function FamilyView({ row }: { row: FamilyRow }) {
	const lit = new Set(row.lit ?? [])
	return (
		<div className="flex items-start gap-6">
			<div className="flex flex-col items-center" style={{ gap: "0.35em" }}>
				<FamilyNode name={row.root} lit={lit.has(row.root)} />
				<div style={{ width: 1.5, height: "0.6em", background: "var(--color-line-strong)" }} />
				<div
					className="flex"
					style={{ gap: "0.5em", borderTop: "1.5px solid var(--color-line-strong)", paddingTop: "0.35em" }}
				>
					{row.children.map((c) => (
						<FamilyNode key={c} name={c} lit={lit.has(c)} />
					))}
				</div>
			</div>
			{row.apart && (
				<div className="flex flex-col items-center" style={{ gap: "0.35em" }}>
					<FamilyNode name={row.apart} lit={lit.has(row.apart)} />
					<span className="text-fg-faint" style={{ fontSize: "0.65em" }}>
						separate
					</span>
				</div>
			)}
			<Note text={row.note} />
		</div>
	)
}

function CompareView({ row }: { row: CompareRow }) {
	const side = (text: string, ok: boolean, note?: string) => (
		<div className="flex flex-col items-center" style={{ gap: "0.25em" }}>
			<div
				style={{
					padding: "0.2em 0.6em",
					borderWidth: 1.5,
					borderColor: ok ? toneStyle.good.border : toneStyle.bad.border,
					background: ok ? toneStyle.good.bg : toneStyle.bad.bg,
					whiteSpace: "nowrap",
					fontSize: "0.85em",
				}}
			>
				<span style={{ color: ok ? toneStyle.good.border : toneStyle.bad.border, marginRight: "0.4em" }}>
					{ok ? "✓" : "✗"}
				</span>
				{text}
			</div>
			{note && (
				<span className="text-fg-muted" style={{ fontSize: "0.7em" }}>
					{note}
				</span>
			)}
		</div>
	)
	return (
		<div className="flex items-start" style={{ gap: "1.2em" }}>
			{side(row.bad, false, row.badNote)}
			{side(row.good, true, row.goodNote)}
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
						{row.kind === "vars" && <VarsView row={row} />}
						{row.kind === "flow" && <FlowView row={row} />}
						{row.kind === "family" && <FamilyView row={row} />}
						{row.kind === "compare" && <CompareView row={row} />}
					</motion.div>
				))}
			</AnimatePresence>
		</div>
	)
}

/**
 * Whiteboard-style data structure diagrams for the Collections & DSA lessons.
 *
 * State is a record of named rows (`a`, `b`, ...) drawn top to bottom in key order
 * (or `order` when given). Each step replaces whole rows, so a step can redraw one
 * structure without touching the others. Authoring helpers live in
 * `src/lib/content/diagram.ts`.
 */
import { AnimatePresence, motion } from "motion/react"
import { createContext, useContext, useEffect, useRef } from "react"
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
	/** Arrows between cells (linked list); "both" draws two-way links */
	readonly links?: boolean | "both"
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
	/** Number of columns to number across the top (default: the first row's length) */
	readonly cols?: number
	/** Light up row and column numbers */
	readonly heads?: { readonly rows?: readonly number[]; readonly cols?: readonly number[] }
	/** Smaller cells (for a 4 by 4 matrix beside a graph) */
	readonly compact?: boolean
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

/** One node of a graph row: its text, an optional small caption, and an optional fixed spot (in em) */
export interface GraphNode {
	readonly text: string | number
	readonly caption?: string
	readonly at?: readonly [number, number]
}

/**
 * Nodes joined by edges (circles and lines). Nodes are referred to by their index in `nodes`;
 * edges by "a-b" (either order for undirected graphs).
 */
export interface GraphRow {
	readonly kind: "graph"
	readonly label?: string
	readonly nodes: readonly GraphNode[]
	readonly edges: readonly (readonly [number, number])[]
	/** Spots for the nodes, in em (overrides each node's `at`; missing ones get an automatic layout) */
	readonly layout?: readonly (readonly [number, number])[]
	/** Arrowheads on edges, pointing from the first node to the second */
	readonly directed?: boolean
	/** Tone per node index */
	readonly tones?: Readonly<Record<string, Tone>>
	/** Tone per edge ("a-b") */
	readonly edgeTones?: Readonly<Record<string, Tone>>
	/** Small text beside an edge's middle ("a-b" → text) */
	readonly edgeTags?: Readonly<Record<string, string>>
	/** Edges drawn dashed */
	readonly dashed?: readonly string[]
	/** Edges not drawn yet (they draw in when they leave this list) */
	readonly hidden?: readonly string[]
	/** Nodes not drawn yet */
	readonly hiddenNodes?: readonly number[]
	/** Nodes with a dashed outline (e.g. "not yet", "reachable") */
	readonly outlined?: readonly number[]
	/** Draw node text only, without circles (names before they become nodes) */
	readonly bare?: boolean
	/** Small badge at a node's top right (a tick, a distance, a "?") */
	readonly badges?: Readonly<Record<string, string | number>>
	readonly badgeTones?: Readonly<Record<string, Tone>>
	/** Small text to the right of a node ("start", "skip") */
	readonly tags?: Readonly<Record<string, string>>
	/** A walker dot sitting on this node (moves smoothly between nodes) */
	readonly dot?: number
	/** Room around the nodes in em: [top, right, bottom, left]. Right leaves space for tags. */
	readonly pad?: readonly [number, number, number, number]
	/** Draw the whole picture this many times larger (for a graph alone on the stage) */
	readonly scale?: number
	readonly note?: string
}

/** Each node's neighbours in a row: an adjacency list drawn as `0 → 1 2` */
export interface ListsRow {
	readonly kind: "lists"
	readonly label?: string
	readonly rows: readonly (readonly (string | number)[])[]
	/** Head text per row (default: the row index) */
	readonly heads?: readonly (string | number)[]
	/** Tone per row (the head cell) */
	readonly tones?: Readonly<Record<string, Tone>>
	/** Tone per entry, keyed "row,i" */
	readonly cellTones?: Readonly<Record<string, Tone>>
	/** Entries crossed out, keyed "row,i" */
	readonly crossed?: readonly string[]
	/** A dashed empty slot at the end of every row (room to grow) */
	readonly track?: boolean
	/** Draw the arrow from the head even when the row is empty */
	readonly arrows?: boolean
	readonly note?: string
}

/** One line typed at a terminal prompt, with what it printed */
export interface TermLine {
	readonly cmd: string
	/** Printed output, one string per line */
	readonly out?: readonly string[]
	/** Folder shown in the prompt before this command (default: the row's cwd) */
	readonly cwd?: string
	readonly tone?: Tone
}

/** A terminal window: a title bar, prompts, commands and their output */
export interface TermRow {
	readonly kind: "term"
	readonly label?: string
	readonly lines: readonly TermLine[]
	/** Folder shown in the waiting prompt at the bottom */
	readonly cwd?: string
	/** Show a blinking cursor at an empty prompt after the last line (default true) */
	readonly prompt?: boolean
	readonly note?: string
}

/** One file or folder in a folder tree */
export interface FileEntry {
	readonly name: string
	readonly depth: number
	readonly dir: boolean
}

/** A folder tree, with a "you are here" marker */
export interface FilesRow {
	readonly kind: "files"
	readonly label?: string
	readonly entries: readonly FileEntry[]
	/** Name of the folder you are in */
	readonly here?: string
	readonly tones?: Readonly<Record<string, Tone>>
	readonly note?: string
}

/** A variable in a refs row: a primitive value, a reference to an object (`to`: its id) or null */
export interface RefVar {
	readonly name: string
	/** A primitive value shown in the box */
	readonly value?: string | number
	/** The id of the object it refers to; null draws an arrow to a "null" end */
	readonly to?: string | null
}

/** An object in a refs row: a card with a title (its type) and fields */
export interface RefObject {
	readonly id: string
	readonly title: string
	/** Field name and value; an empty name shows the value alone, an empty value the name alone */
	readonly fields: readonly (readonly [string, string | number])[]
}

/**
 * References: variables on the left, objects on the right, an arrow from each reference to its
 * object. Objects fade in and out, arrows move smoothly when a variable changes object.
 */
export interface RefsRow {
	readonly kind: "refs"
	readonly label?: string
	readonly vars: readonly RefVar[]
	readonly objects: readonly RefObject[]
	/** Tone per variable name or object id */
	readonly tones?: Readonly<Record<string, Tone>>
	/** Tone per field, keyed "id.field" */
	readonly fieldTones?: Readonly<Record<string, Tone>>
	/** Variables whose arrow is crossed out (a reference you can't follow) */
	readonly crossed?: readonly string[]
	readonly note?: string
}

export type DiagramRow =
	| TermRow
	| RefsRow
	| FilesRow
	| ArrayRow
	| StackRow
	| MapRow
	| GridRow
	| VarsRow
	| FlowRow
	| FamilyRow
	| CompareRow
	| GraphRow
	| ListsRow

export type DiagramState = Record<string, DiagramRow | null | readonly string[] | undefined> & {
	readonly order?: readonly string[]
	/** Rows drawn to the right of the row before them, instead of below it */
	readonly beside?: readonly string[]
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

const CELL_EM = 2.3
const CELL = `${CELL_EM}em`
/** Advance of one character of the (monospace) diagram font, letter spacing included, in em of its own size */
const CH = 0.64
/** Word cells get a smaller font */
const cellFont = (len: number) => (len > 3 ? 0.8 : 1)
/** Font size of the small captions under array cells */
const UNDER_FONT = 0.6
/** Width in em of a cell holding `text` at `font`, with room on both sides */
const textCellWidth = (text: string, font: number) =>
	text.length <= 3 ? CELL_EM : Math.max(CELL_EM, text.length * CH * font + 0.75)
const longestWord = (text: string) => Math.max(0, ...text.split(/\s+/).map((w) => w.length))
const em = (n: number) => `${n.toFixed(3)}em`
const spring = { type: "spring" as const, visualDuration: 0.35, bounce: 0.15 }
/** Lets a row's side note wrap beside the row, or drop under it when there is no room (no clipping on phones) */
const wrapRow = { flexWrap: "wrap", rowGap: "0.3em" } as const

function Cell({
	value,
	tone,
	dashed,
	crossed,
	k,
	width = CELL,
	font,
	delay,
}: {
	value: string
	tone?: Tone | undefined
	dashed?: boolean
	crossed?: boolean
	k: string
	width?: string
	font?: number | undefined
	/** Set when several cells change in one step: they then change one after another */
	delay?: number | undefined
}) {
	const s = crossed ? toneStyle.dim : tone ? toneStyle[tone] : plain
	return (
		<motion.div
			layout
			key={k}
			initial={{ opacity: 0, scale: 0.6 }}
			animate={{ opacity: 1, scale: 1, backgroundColor: dashed ? "transparent" : s.bg, borderColor: s.border }}
			exit={{ opacity: 0, scale: 0.6 }}
			transition={delay ? { ...spring, delay } : spring}
			className="flex items-center justify-center tabular-nums"
			style={{
				width,
				height: CELL,
				flexShrink: 0,
				borderWidth: 1.5,
				borderStyle: dashed ? "dashed" : "solid",
				color: s.fg,
				whiteSpace: "nowrap",
				position: "relative",
			}}
		>
			<motion.span
				key={value}
				initial={delay === undefined ? false : { opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ duration: 0.2, delay: delay ?? 0 }}
				style={{ fontSize: `${font ?? cellFont(value.length)}em` }}
			>
				{value}
			</motion.span>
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
		<div
			className="text-fg-subtle"
			style={{ fontSize: "0.8em", minWidth: "3.5em", flexShrink: 0, textAlign: "right", whiteSpace: "pre-line" }}
		>
			{text}
		</div>
	)
}

/** True inside a row drawn beside another one: its note wraps in a narrower column */
const NarrowNote = createContext(false)

/**
 * A row's side caption. It takes what is left of the line, wrapping onto more lines when that is
 * narrow; when even its longest word doesn't fit, it drops under the row (the row wraps). Plain CSS
 * flex wrapping, so nothing is measured or animated for it.
 */
function Note({ text }: { text?: string | undefined }) {
	const narrow = useContext(NarrowNote)
	const len = text?.length ?? 0
	const min = Math.max(longestWord(text ?? ""), Math.min(len, 10)) * CH
	const max = Math.max(min, narrow ? Math.min(len, 10) * CH + 0.3 : len * CH + 0.3)
	return (
		<AnimatePresence mode="popLayout">
			{text && (
				<motion.div
					key={text}
					initial={{ opacity: 0, x: -6 }}
					animate={{ opacity: 1, x: 0 }}
					exit={{ opacity: 0 }}
					className="text-fg-muted"
					style={{
						fontSize: "0.8em",
						flex: "1 1 0%",
						minWidth: em(min),
						maxWidth: em(max),
						lineHeight: 1.25,
						textWrap: "balance",
					}}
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
	const gapEm = row.links ? 1.1 : 0.25
	const gap = em(gapEm)
	const values = row.cells.map(show)
	// When several cells change in one step (a copy, a fill, a sort), they change left to right
	const prev = useRef(values)
	useEffect(() => {
		prev.current = values
	})
	const changed = values.flatMap((v, i) => (prev.current[i] !== v ? [i] : []))
	const delayOf = (i: number) => {
		if (changed.length < 2) return undefined
		const rank = changed.indexOf(i)
		return rank < 0 ? undefined : rank * 0.12
	}
	const rowFont = cellFont(Math.max(0, ...values.map((v) => v.length)))
	// Each column fits its own value and the longest word of its caption (captions wrap at spaces)
	const widths = Array.from({ length: total }, (_, i) => {
		const cell = i < n ? textCellWidth(values[i] ?? "", rowFont) : CELL_EM
		const under = row.under?.[i]
		return under ? Math.max(cell, longestWord(under) * CH * UNDER_FONT + 0.2) : cell
	})
	const offsets = widths.map((_, i) => widths.slice(0, i).reduce((a, w) => a + w + gapEm, 0))
	const left = (i: number) => em(offsets[i] ?? 0)
	const width = (i: number) => em(widths[i] ?? CELL_EM)
	const arrow =
		row.links === "both" ? (
			// A link each way: forward on top, back underneath
			<svg viewBox="0 0 10 8" style={{ width: "0.85em", height: "0.7em" }} aria-hidden="true">
				<path
					d="M0.5 2.5H9M6.8 0.6L9.2 2.5L6.8 4.4M9.5 5.5H1M3.2 3.6L0.8 5.5L3.2 7.4"
					fill="none"
					stroke="currentColor"
					strokeWidth="0.9"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		) : (
			<span style={{ fontSize: "0.8em" }}>→</span>
		)
	return (
		<div className="flex items-center gap-3" style={wrapRow}>
			<Label text={row.label} />
			<div className="relative flex flex-col" style={{ gap: "0.25em", flexShrink: 0 }}>
				{row.span && (
					<motion.div
						layout
						transition={spring}
						className="absolute"
						style={{
							top: "-0.45em",
							height: "0.3em",
							left: left(row.span[0]),
							width: em((offsets[row.span[1]] ?? 0) + (widths[row.span[1]] ?? 0) - (offsets[row.span[0]] ?? 0)),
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
										value={isGhost ? "" : (values[i] ?? "")}
										tone={row.tones?.[i]}
										dashed={isGhost}
										crossed={row.crossed?.includes(i) ?? false}
										width={width(i)}
										font={rowFont}
										delay={isGhost ? undefined : delayOf(i)}
									/>
									{row.links && i < total - 1 && (
										<span
											className="absolute flex justify-center text-fg-subtle"
											style={{ right: `calc(-1 * ${gap})`, width: gap }}
										>
											{arrow}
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
							<div key={`i${i}`} className="text-center tabular-nums" style={{ width: width(i), lineHeight: 1 }}>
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
							<div key={`u${i}`} className="text-center" style={{ width: width(i), lineHeight: 0.75 }}>
								<span style={{ fontSize: `${UNDER_FONT}em`, color: "var(--color-fg-muted)" }}>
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
										width: width(idx),
										top: 0,
										left: left(idx),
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
								initial={{ opacity: 0 }}
								animate={{ opacity: 1, left: left(idx) }}
								transition={spring}
								className="absolute flex flex-col items-center"
								style={{ width: width(idx), top: 0, color: "var(--color-info)", lineHeight: 1.1 }}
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
		<div className="flex items-end gap-3" style={wrapRow}>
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
		<div className="flex items-center gap-3" style={wrapRow}>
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
									style={{
										minWidth: "3.5em",
										padding: "0 0.4em",
										height: "1.7em",
										borderWidth: 1.5,
										color: s.fg,
										whiteSpace: "nowrap",
										flexShrink: 0,
									}}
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
										whiteSpace: "nowrap",
										flexShrink: 0,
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

/** A grid cell that only changes colour (no layout animation, so a 4 by 4 grid stays cheap) */
function GridCell({ value, tone, size }: { value: string; tone?: Tone | undefined; size: string }) {
	const s = tone ? toneStyle[tone] : plain
	return (
		<div
			className="flex items-center justify-center tabular-nums"
			style={{
				width: size,
				height: size,
				borderWidth: 1.5,
				borderStyle: "solid",
				backgroundColor: s.bg,
				borderColor: s.border,
				color: s.fg,
				fontSize: `${cellFont(value.length)}em`,
				transition: "background-color 0.3s, border-color 0.3s, color 0.3s",
			}}
		>
			<motion.span key={value} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
				{value}
			</motion.span>
		</div>
	)
}

function GridView({ row }: { row: GridRow }) {
	const indices = row.indices ?? true
	const cols = row.cols ?? row.cells[0]?.length ?? 0
	const size = row.compact ? "1.75em" : CELL
	const gap = row.compact ? "0.2em" : "0.25em"
	const litRows = new Set(row.heads?.rows ?? [])
	const litCols = new Set(row.heads?.cols ?? [])
	const head = (lit: boolean) => ({
		color: lit ? "var(--color-info)" : "var(--color-fg-faint)",
		fontWeight: lit ? 700 : 400,
		transition: "color 0.3s",
	})
	return (
		<div className="flex items-center gap-3" style={wrapRow}>
			<Label text={row.label} />
			<div className="flex flex-col" style={{ gap }}>
				{indices && (
					<div className="flex" style={{ gap, marginLeft: "1.45em" }}>
						{Array.from({ length: cols }, (_, c) => (
							<div
								key={c}
								className="text-center tabular-nums"
								style={{ width: size, lineHeight: 1, ...head(litCols.has(c)) }}
							>
								<span style={{ fontSize: "0.7em" }}>{c}</span>
							</div>
						))}
					</div>
				)}
				{row.cells.map((r, ri) => (
					<div key={ri} className="flex items-center" style={{ gap, minHeight: size }}>
						{indices && (
							<div className="tabular-nums" style={{ width: "1.2em", ...head(litRows.has(ri)) }}>
								<span style={{ fontSize: "0.7em" }}>{ri}</span>
							</div>
						)}
						{r.map((v, ci) => (
							<GridCell key={ci} value={show(v)} tone={row.tones?.[`${ri},${ci}`]} size={size} />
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
		<div className="flex items-center gap-3" style={wrapRow}>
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
		<div className="flex items-center gap-3" style={wrapRow}>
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
		<div className="flex items-start gap-6" style={wrapRow}>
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

const R = 0.95
type Pt = readonly [number, number]

/** Spots on a circle (top first) for nodes without a fixed spot; 2 nodes sit side by side */
function autoLayout(n: number): Pt[] {
	if (n <= 1) return [[0, 0]]
	if (n === 2)
		return [
			[0, 0],
			[3.2, 0],
		]
	const rad = 1.6 / Math.sin(Math.PI / n)
	return Array.from({ length: n }, (_, i) => {
		const a = -Math.PI / 2 + (2 * Math.PI * i) / n
		return [rad + rad * Math.cos(a), rad + rad * Math.sin(a)] as const
	})
}

const strokeOf = (tone: Tone | undefined) => (tone ? toneStyle[tone].border : "var(--color-line-strong)")
const halo = {
	paintOrder: "stroke",
	stroke: "var(--color-canvas)",
	strokeWidth: 0.32,
	strokeLinejoin: "round",
} as const
const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.25 } }

function GraphView({ row }: { row: GraphRow }) {
	const auto = autoLayout(row.nodes.length)
	const pos = row.nodes.map((n, i) => row.layout?.[i] ?? n.at ?? auto[i] ?? ([0, 0] as const))
	const [padT, padR, padB, padL] = row.pad ?? [0.55, 3.6, 0.35, 0.6]
	const xs = pos.map((p) => p[0])
	const ys = pos.map((p) => p[1])
	const minX = Math.min(...xs) - R - padL
	const minY = Math.min(...ys) - R - padT
	const W = Math.max(...xs) + R + padR - minX
	const H = Math.max(...ys) + R + padB - minY
	const edgeKey = (a: number, b: number) => `${a}-${b}`
	const lookup = <T,>(m: Readonly<Record<string, T>> | undefined, a: number, b: number) =>
		m?.[edgeKey(a, b)] ?? (row.directed ? undefined : m?.[edgeKey(b, a)])
	const inList = (l: readonly string[] | undefined, a: number, b: number) =>
		!!l && (l.includes(edgeKey(a, b)) || (!row.directed && l.includes(edgeKey(b, a))))
	const hiddenNodes = new Set(row.hiddenNodes ?? [])
	const outlined = new Set(row.outlined ?? [])
	const dotAt = row.dot !== undefined ? pos[row.dot] : undefined
	const scale = row.scale ?? 1
	return (
		<div className="flex items-center gap-3" style={wrapRow}>
			<Label text={row.label} />
			<svg
				viewBox={`${minX} ${minY} ${W} ${H}`}
				// 1 unit = 1em; inherited px lengths (letter spacing) would be scaled up, so reset them
				style={{
					width: em(W * scale),
					height: em(H * scale),
					overflow: "visible",
					flexShrink: 0,
					letterSpacing: "normal",
					transition: "width 0.4s, height 0.4s",
				}}
				role="img"
				aria-label={row.label ?? "graph"}
			>
				{row.edges.map(([a, b]) => {
					const p = pos[a]
					const q = pos[b]
					if (!p || !q) return null
					const dx = q[0] - p[0]
					const dy = q[1] - p[1]
					const len = Math.hypot(dx, dy) || 1
					const ux = dx / len
					const uy = dy / len
					const head = row.directed ? 0.42 : 0
					const x1 = p[0] + ux * R
					const y1 = p[1] + uy * R
					const tipX = q[0] - ux * (R + 0.04)
					const tipY = q[1] - uy * (R + 0.04)
					const x2 = tipX - ux * head * 0.8
					const y2 = tipY - uy * head * 0.8
					const tone = lookup(row.edgeTones, a, b)
					const hidden = inList(row.hidden, a, b)
					const dashed = inList(row.dashed, a, b)
					const color = strokeOf(tone)
					const nx = -uy
					const ny = ux
					return (
						<g key={edgeKey(a, b)}>
							<line
								x1={x1}
								y1={y1}
								x2={x2}
								y2={y2}
								pathLength={dashed ? undefined : 1}
								strokeLinecap="round"
								style={{
									stroke: color,
									strokeWidth: tone && tone !== "dim" ? 0.15 : 0.11,
									strokeDasharray: dashed ? "0.22 0.17" : "1 1",
									strokeDashoffset: hidden ? 1 : 0,
									opacity: hidden ? 0 : 1,
									transition: "stroke-dashoffset 0.55s ease-out, opacity 0.2s, stroke 0.3s, stroke-width 0.3s",
								}}
							/>
							{row.directed && (
								<polygon
									points={`${tipX},${tipY} ${tipX - ux * head + nx * 0.2},${tipY - uy * head + ny * 0.2} ${tipX - ux * head - nx * 0.2},${tipY - uy * head - ny * 0.2}`}
									style={{
										fill: color,
										opacity: hidden ? 0 : 1,
										transition: hidden ? "opacity 0.15s" : "opacity 0.2s 0.4s, fill 0.3s",
									}}
								/>
							)}
						</g>
					)
				})}
				<AnimatePresence>
					{row.edges.map(([a, b]) => {
						const text = lookup(row.edgeTags, a, b)
						const p = pos[a]
						const q = pos[b]
						if (!text || !p || !q) return null
						// Beside the edge's middle (clear of the line), on its upper or right side; on the line while it is hidden or dashed
						const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1
						let nx = -(q[1] - p[1]) / len
						let ny = (q[0] - p[0]) / len
						if (ny > 0.01 || (Math.abs(ny) <= 0.01 && nx < 0)) {
							nx = -nx
							ny = -ny
						}
						const off =
							inList(row.hidden, a, b) || inList(row.dashed, a, b)
								? 0
								: (Math.abs(nx) * text.length * 0.6 * 0.68 + Math.abs(ny) * 0.68) / 2 + 0.12
						const mx = (p[0] + q[0]) / 2 + nx * off
						const my = (p[1] + q[1]) / 2 + ny * off
						return (
							<motion.text
								key={`t${edgeKey(a, b)}:${text}`}
								{...fade}
								x={mx}
								y={my}
								textAnchor="middle"
								dominantBaseline="central"
								fontSize={0.68}
								style={{ fill: "var(--color-fg-muted)", ...halo, strokeWidth: 0.45 }}
							>
								{text}
							</motion.text>
						)
					})}
				</AnimatePresence>
				{row.nodes.map((n, i) => {
					const p = pos[i] ?? ([0, 0] as const)
					const tone = row.tones?.[i]
					const s = tone ? toneStyle[tone] : plain
					const text = String(n.text)
					return (
						<g
							key={`n${i}`}
							transform={`translate(${p[0]} ${p[1]})`}
							style={{ opacity: hiddenNodes.has(i) ? 0 : 1, transition: "opacity 0.3s" }}
						>
							<circle
								r={R}
								style={{
									fill: row.bare ? "transparent" : s.bg,
									stroke: row.bare ? "transparent" : s.border,
									strokeWidth: 0.11,
									strokeDasharray: outlined.has(i) ? "0.2 0.14" : "none",
									transition: "fill 0.3s, stroke 0.3s",
								}}
							/>
							<motion.text
								key={text}
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ duration: 0.3 }}
								textAnchor="middle"
								dominantBaseline="central"
								fontSize={text.length > 2 ? (row.bare ? 0.9 : 0.68) : 0.92}
								style={{ fill: s.fg, transition: "fill 0.3s" }}
							>
								{text}
							</motion.text>
						</g>
					)
				})}
				<AnimatePresence>
					{row.nodes.map((n, i) => {
						const p = pos[i]
						if (!n.caption || !p) return null
						return (
							<motion.text
								key={`c${i}:${n.caption}`}
								{...fade}
								x={p[0] - R - 0.18}
								y={p[1]}
								textAnchor="end"
								dominantBaseline="central"
								fontSize={0.62}
								style={{ fill: "var(--color-fg-subtle)" }}
							>
								{n.caption}
							</motion.text>
						)
					})}
					{Object.entries(row.tags ?? {}).map(([i, text]) => {
						const p = pos[Number(i)]
						if (!p) return null
						return (
							<motion.text
								key={`g${i}:${text}`}
								{...fade}
								x={p[0] + R + 0.32}
								y={p[1]}
								dominantBaseline="central"
								fontSize={0.7}
								style={{ fill: "var(--color-fg-muted)", ...halo }}
							>
								{text}
							</motion.text>
						)
					})}
					{Object.entries(row.badges ?? {}).map(([i, value]) => {
						const p = pos[Number(i)]
						if (!p) return null
						const tone = row.badgeTones?.[i]
						const text = String(value)
						return (
							<motion.g key={`b${i}:${text}`} {...fade} transform={`translate(${p[0] + R * 0.8} ${p[1] - R * 0.8})`}>
								<circle r={0.42} style={{ fill: "var(--color-canvas)" }} />
								<circle
									r={0.42}
									style={{
										fill: tone ? toneStyle[tone].bg : "var(--color-surface)",
										stroke: strokeOf(tone),
										strokeWidth: 0.08,
									}}
								/>
								<text
									textAnchor="middle"
									dominantBaseline="central"
									fontSize={0.54}
									style={{ fill: tone ? toneStyle[tone].border : "var(--color-fg)", fontWeight: 700 }}
								>
									{text}
								</text>
							</motion.g>
						)
					})}
				</AnimatePresence>
				{dotAt && (
					// The walker: a ring centred on its node (it keeps the node's number readable)
					<circle
						r={R + 0.2}
						style={{
							fill: "none",
							stroke: "var(--color-info)",
							strokeWidth: 0.16,
							transform: `translate(${dotAt[0]}px, ${dotAt[1]}px)`,
							transition: "transform 0.45s ease-in-out",
						}}
					/>
				)}
			</svg>
			<Note text={row.note} />
		</div>
	)
}

function ListsView({ row }: { row: ListsRow }) {
	const size = "1.65em"
	const crossed = new Set(row.crossed ?? [])
	const box = (s: { bg: string; border: string; fg: string }, dashed = false) =>
		({
			minWidth: size,
			height: size,
			padding: "0 0.3em",
			borderWidth: 1.5,
			borderStyle: dashed ? "dashed" : "solid",
			backgroundColor: dashed ? "transparent" : s.bg,
			borderColor: s.border,
			color: s.fg,
			transition: "background-color 0.3s, border-color 0.3s, color 0.3s",
		}) as const
	return (
		<div className="flex items-center gap-3" style={wrapRow}>
			<Label text={row.label} />
			<div className="flex flex-col" style={{ gap: "0.2em" }}>
				{row.rows.map((cells, r) => {
					const tone = row.tones?.[r]
					const headStyle = tone ? toneStyle[tone] : { ...plain, fg: "var(--color-fg-subtle)" }
					return (
						<div key={r} className="flex items-center" style={{ gap: "0.25em" }}>
							<div className="flex items-center justify-center tabular-nums" style={box(headStyle)}>
								{row.heads?.[r] ?? r}
							</div>
							<span
								className="text-fg-subtle"
								style={{
									fontSize: "0.8em",
									width: "1.1em",
									textAlign: "center",
									opacity: cells.length > 0 || row.arrows || row.track ? 1 : 0,
									transition: "opacity 0.3s",
								}}
							>
								→
							</span>
							{cells.map((v, i) => {
								const k = `${r},${i}`
								const isCrossed = crossed.has(k)
								const t = row.cellTones?.[k]
								const s = isCrossed ? toneStyle.dim : t ? toneStyle[t] : plain
								return (
									<motion.div
										key={`${i}:${v}`}
										initial={{ opacity: 0, x: -6 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ duration: 0.25 }}
										className="flex items-center justify-center tabular-nums"
										style={{
											...box(s),
											textDecoration: isCrossed ? "line-through" : "none",
											textDecorationColor: "var(--color-danger)",
										}}
									>
										{v}
									</motion.div>
								)
							})}
							{row.track && <div style={box(toneStyle.dim, true)} />}
						</div>
					)
				})}
			</div>
			<Note text={row.note} />
		</div>
	)
}

const TERM_BG = "color-mix(in srgb, var(--color-surface) 70%, black)"

function TermView({ row }: { row: TermRow }) {
	const cwd = row.cwd ?? "~"
	const promptFor = (dir: string) => (
		<span style={{ color: "var(--color-success-bright)" }}>
			{dir}
			<span className="text-fg-subtle"> $ </span>
		</span>
	)
	return (
		<div className="flex items-center gap-3" style={wrapRow}>
			<Label text={row.label} />
			<div
				style={{
					minWidth: "17em",
					border: "1.5px solid var(--color-line-strong)",
					borderRadius: "0.5em",
					overflow: "hidden",
					background: TERM_BG,
				}}
			>
				<div
					className="flex items-center"
					style={{
						gap: "0.35em",
						padding: "0.35em 0.6em",
						borderBottom: "1.5px solid var(--color-line-subtle)",
						background: "var(--color-surface)",
					}}
				>
					{["var(--color-danger)", "var(--color-warning)", "var(--color-success-bright)"].map((c) => (
						<span
							key={c}
							style={{ width: "0.6em", height: "0.6em", borderRadius: "50%", background: c, opacity: 0.8 }}
						/>
					))}
					<span className="text-fg-subtle" style={{ fontSize: "0.7em", marginLeft: "0.6em" }}>
						Terminal
					</span>
				</div>
				<div style={{ padding: "0.55em 0.8em", fontSize: "0.85em", lineHeight: 1.5, whiteSpace: "pre" }}>
					<AnimatePresence initial={false}>
						{row.lines.map((l, i) => (
							<motion.div
								key={`${i}:${l.cmd}`}
								initial={{ opacity: 0, y: 4 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0 }}
								transition={spring}
							>
								<div>
									{promptFor(l.cwd ?? cwd)}
									<span style={{ color: l.tone ? toneStyle[l.tone].border : "var(--color-fg)" }}>{l.cmd}</span>
								</div>
								{l.out?.map((o, j) => (
									<motion.div
										key={j}
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}
										transition={{ duration: 0.25, delay: 0.15 + j * 0.08 }}
										{...(l.tone ? { style: { color: toneStyle[l.tone].border } } : { className: "text-fg-muted" })}
									>
										{o}
									</motion.div>
								))}
							</motion.div>
						))}
					</AnimatePresence>
					{row.prompt !== false && (
						<div>
							{promptFor(cwd)}
							<motion.span
								animate={{ opacity: [1, 1, 0, 0] }}
								transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, times: [0, 0.5, 0.5, 1] }}
								style={{
									display: "inline-block",
									width: "0.55em",
									height: "1.05em",
									verticalAlign: "text-bottom",
									background: "var(--color-fg-muted)",
								}}
							/>
						</div>
					)}
				</div>
			</div>
			<Note text={row.note} />
		</div>
	)
}

function FolderIcon({ open }: { open: boolean }) {
	return (
		<svg viewBox="0 0 16 12" style={{ width: "1.05em", height: "0.8em", flexShrink: 0 }} aria-hidden>
			<path
				d="M1 2.2 Q1 1 2.2 1 H6 L7.4 2.6 H13.8 Q15 2.6 15 3.8 V9.8 Q15 11 13.8 11 H2.2 Q1 11 1 9.8 Z"
				fill={open ? "color-mix(in srgb, var(--color-info) 30%, transparent)" : "transparent"}
				stroke="var(--color-info)"
				strokeWidth="1.2"
			/>
		</svg>
	)
}

function FileIcon() {
	return (
		<svg viewBox="0 0 12 14" style={{ width: "0.8em", height: "0.9em", flexShrink: 0 }} aria-hidden>
			<path d="M1.5 1 H7.5 L10.5 4 V13 H1.5 Z" fill="transparent" stroke="var(--color-fg-subtle)" strokeWidth="1.1" />
		</svg>
	)
}

function FilesView({ row }: { row: FilesRow }) {
	return (
		<div className="flex items-center gap-3" style={wrapRow}>
			<Label text={row.label} />
			<div className="flex flex-col" style={{ gap: "0.15em" }}>
				<AnimatePresence initial={false}>
					{row.entries.map((e) => {
						const tone = row.tones?.[e.name]
						const here = row.here === e.name
						const s = tone ? toneStyle[tone] : here ? toneStyle.on : undefined
						return (
							<motion.div
								key={`${e.depth}:${e.name}`}
								layout="position"
								initial={{ opacity: 0, x: -8 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0 }}
								transition={spring}
								className="flex items-center"
								style={{ gap: "0.5em", paddingLeft: `${e.depth * 1.3}em`, whiteSpace: "nowrap" }}
							>
								<motion.div
									className="flex items-center"
									animate={{
										backgroundColor: s ? s.bg : "rgba(0,0,0,0)",
										borderColor: s ? s.border : "rgba(0,0,0,0)",
									}}
									transition={spring}
									style={{ gap: "0.4em", padding: "0.1em 0.45em", borderWidth: 1.5, fontSize: "0.85em" }}
								>
									{e.name.startsWith("(") ? null : e.dir ? <FolderIcon open={here} /> : <FileIcon />}
									<span
										style={{
											color: e.dir
												? "var(--color-fg)"
												: e.name.startsWith("(")
													? "var(--color-fg-faint)"
													: "var(--color-fg-muted)",
											fontStyle: e.name.startsWith("(") ? "italic" : undefined,
										}}
									>
										{e.name}
									</span>
								</motion.div>
								<AnimatePresence>
									{here && (
										<motion.span
											key="here"
											layoutId="files-here"
											initial={{ opacity: 0 }}
											animate={{ opacity: 1 }}
											exit={{ opacity: 0 }}
											transition={spring}
											style={{ fontSize: "0.7em", color: "var(--color-info)" }}
										>
											← you are here
										</motion.span>
									)}
								</AnimatePresence>
							</motion.div>
						)
					})}
				</AnimatePresence>
			</div>
			<Note text={row.note} />
		</div>
	)
}

/** Refs row sizes, in em of the row's font */
const REF = {
	/** Variable font, box height and gap between boxes */
	varFont: 0.85,
	varH: 1.7,
	varGap: 0.5,
	/** Room between the variables and the objects, for the arrows */
	gap: 3.4,
	/** Object card: title font and line height, field font and line height, padding */
	titleFont: 0.9,
	titleH: 1.4,
	fieldFont: 0.8,
	fieldH: 1.1,
	pad: 0.3,
	objGap: 0.6,
	/** Where a null arrow ends, past the variable boxes */
	nullAt: 1,
} as const

const fieldText = (k: string, v: string | number) => (v === "" ? k : k ? `${k} = ${v}` : String(v))
const cardHeight = (o: RefObject) => REF.titleH + o.fields.length * REF.fieldH + REF.pad
const f3 = (n: number) => n.toFixed(3)

function RefsView({ row }: { row: RefsRow }) {
	const nameW = Math.max(0, ...row.vars.map((v) => v.name.length)) * CH * REF.varFont + 0.45
	const cellW = Math.max(
		REF.varH,
		...row.vars.map((v) => (v.value === undefined ? 0 : String(v.value).length * CH * REF.varFont + 0.7)),
	)
	const leftW = nameW + cellW
	const cardW = Math.max(
		3.5,
		...row.objects.map(
			(o) =>
				Math.max(
					o.title.length * CH * REF.titleFont,
					...o.fields.map(([k, v]) => fieldText(k, v).length * CH * REF.fieldFont),
				) + 1,
		),
	)
	const heights = row.objects.map(cardHeight)
	const objsH = heights.reduce((a, b) => a + b, 0) + Math.max(0, row.objects.length - 1) * REF.objGap
	const varsH = row.vars.length * REF.varH + Math.max(0, row.vars.length - 1) * REF.varGap
	const H = Math.max(varsH, objsH, REF.varH)
	const objX = row.vars.length ? leftW + REF.gap : 0
	const anyNull = row.vars.some((v) => v.to === null)
	const W = Math.max(row.objects.length ? objX + cardW : leftW, anyNull ? leftW + REF.nullAt + 2.7 : 0)
	const objTop = new Map<string, number>()
	let y = (H - objsH) / 2
	row.objects.forEach((o, i) => {
		objTop.set(o.id, y)
		y += (heights[i] ?? 0) + REF.objGap
	})
	const varTop = (i: number) => (H - varsH) / 2 + i * (REF.varH + REF.varGap)
	// Arrows into one object land spread over its left edge
	const incoming = new Map<string, string[]>()
	for (const v of row.vars) if (v.to && objTop.has(v.to)) incoming.set(v.to, [...(incoming.get(v.to) ?? []), v.name])
	const crossed = new Set(row.crossed ?? [])
	const arrows = row.vars.flatMap((v, i) => {
		if (v.to === undefined) return []
		const sx = nameW + cellW / 2
		const sy = varTop(i) + REF.varH / 2
		let ex: number
		let ey: number
		if (v.to === null) {
			ex = leftW + REF.nullAt
			ey = sy
		} else {
			const top = objTop.get(v.to)
			const into = incoming.get(v.to) ?? []
			if (top === undefined) return []
			const h = heights[row.objects.findIndex((o) => o.id === v.to)] ?? 0
			ex = objX - 0.08
			ey = top + (h * (into.indexOf(v.name) + 1)) / (into.length + 1)
		}
		const dx = ex - sx
		const d = `M ${f3(sx)} ${f3(sy)} C ${f3(sx + dx * 0.45)} ${f3(sy)} ${f3(ex - dx * 0.45)} ${f3(ey)} ${f3(ex)} ${f3(ey)}`
		// Arrowhead: the curve always arrives level, so it points right
		const head = `M ${f3(ex)} ${f3(ey)} L ${f3(ex - 0.42)} ${f3(ey - 0.2)} L ${f3(ex - 0.42)} ${f3(ey + 0.2)} Z`
		const mx = (sx + 3 * (sx + dx * 0.45) + 3 * (ex - dx * 0.45) + ex) / 8
		const my = (sy + 3 * sy + 3 * ey + ey) / 8
		const tone = row.tones?.[v.name]
		return [{ v, sx, sy, ex, ey, d, head, mx, my, color: tone ? toneStyle[tone].border : "var(--color-fg-muted)" }]
	})
	return (
		<div className="flex items-center gap-3" style={wrapRow}>
			<Label text={row.label} />
			<div
				style={{
					position: "relative",
					width: em(W),
					height: em(H),
					flexShrink: 0,
					transition: "width 0.4s, height 0.4s",
				}}
			>
				<AnimatePresence>
					{row.vars.map((v, i) => {
						const tone = row.tones?.[v.name]
						const s = tone ? toneStyle[tone] : plain
						const top = em(varTop(i))
						return (
							<motion.div
								key={`v:${v.name}`}
								initial={{ opacity: 0, x: -8, top }}
								animate={{ opacity: 1, x: 0, top }}
								exit={{ opacity: 0 }}
								transition={spring}
								className="flex items-center"
								style={{ position: "absolute", left: 0, height: em(REF.varH), whiteSpace: "nowrap" }}
							>
								<span
									className="text-fg-subtle"
									style={{
										width: em(nameW / REF.varFont),
										paddingRight: "0.45em",
										textAlign: "right",
										fontSize: `${REF.varFont}em`,
									}}
								>
									{v.name}
								</span>
								<motion.div
									animate={{ backgroundColor: s.bg, borderColor: s.border }}
									transition={spring}
									className="flex items-center justify-center tabular-nums"
									style={{
										width: em(cellW),
										height: em(REF.varH),
										borderWidth: 1.5,
										color: s.fg,
									}}
								>
									{v.value !== undefined && (
										<motion.span
											key={String(v.value)}
											initial={{ opacity: 0, y: -4 }}
											animate={{ opacity: 1, y: 0 }}
											transition={spring}
											style={{ fontSize: `${REF.varFont}em` }}
										>
											{v.value}
										</motion.span>
									)}
								</motion.div>
							</motion.div>
						)
					})}
				</AnimatePresence>
				<AnimatePresence>
					{row.objects.map((o) => {
						const tone = row.tones?.[o.id]
						const s = tone ? toneStyle[tone] : plain
						const top = em(objTop.get(o.id) ?? 0)
						return (
							<motion.div
								key={`o:${o.id}`}
								initial={{ opacity: 0, scale: 0.85, top }}
								animate={{ opacity: 1, scale: 1, top, backgroundColor: s.bg, borderColor: s.border }}
								exit={{ opacity: 0, scale: 0.85 }}
								transition={spring}
								style={{
									position: "absolute",
									left: em(objX),
									width: em(cardW),
									borderWidth: 1.5,
									color: s.fg,
									whiteSpace: "nowrap",
									paddingBottom: em(REF.pad),
								}}
							>
								<div
									className="text-fg-subtle"
									style={{
										height: em(REF.titleH / REF.titleFont),
										lineHeight: em(REF.titleH / REF.titleFont),
										fontSize: `${REF.titleFont}em`,
										padding: "0 0.6em",
										borderBottom: "1px solid var(--color-line-subtle)",
									}}
								>
									{o.title}
								</div>
								{o.fields.map(([k, val]) => {
									const ft = row.fieldTones?.[`${o.id}.${k}`]
									return (
										<motion.div
											key={k}
											animate={{ backgroundColor: ft ? toneStyle[ft].bg : "rgba(0,0,0,0)" }}
											transition={spring}
											className="flex items-center"
											style={{ height: em(REF.fieldH), padding: "0 0.45em" }}
										>
											<span style={{ fontSize: `${REF.fieldFont}em` }}>
												{k && val !== "" && (
													<span className="text-fg-subtle">
														{k}
														{" = "}
													</span>
												)}
												<motion.span
													key={String(val)}
													initial={{ opacity: 0 }}
													animate={{ opacity: 1 }}
													transition={{ duration: 0.25 }}
													style={{
														color: ft ? toneStyle[ft].border : tone === "dim" ? s.fg : "var(--color-fg)",
														fontWeight: 600,
													}}
												>
													{val === "" ? k : val}
												</motion.span>
											</span>
										</motion.div>
									)
								})}
							</motion.div>
						)
					})}
				</AnimatePresence>
				<svg
					viewBox={`0 0 ${f3(W)} ${f3(H)}`}
					style={{
						position: "absolute",
						inset: 0,
						width: em(W),
						height: em(H),
						overflow: "visible",
						pointerEvents: "none",
						letterSpacing: "normal",
						transition: "width 0.4s, height 0.4s",
					}}
					aria-hidden
				>
					<AnimatePresence>
						{arrows.map((a) => (
							<motion.g key={`a:${a.v.name}`} {...fade}>
								<motion.circle
									initial={{ cx: a.sx, cy: a.sy }}
									animate={{ cx: a.sx, cy: a.sy, fill: a.color }}
									transition={spring}
									r={0.16}
								/>
								<motion.path
									initial={{ d: a.d, pathLength: 0 }}
									animate={{ d: a.d, pathLength: 1, stroke: a.color }}
									transition={{ ...spring, pathLength: { duration: 0.4 } }}
									fill="none"
									strokeWidth={0.1}
									strokeLinecap="round"
								/>
								<motion.path
									initial={{ d: a.head, opacity: 0 }}
									animate={{ d: a.head, opacity: a.v.to === null ? 0 : 1, fill: a.color }}
									transition={spring}
								/>
							</motion.g>
						))}
					</AnimatePresence>
					<AnimatePresence>
						{arrows
							.filter((a) => a.v.to === null)
							.map((a) => (
								<motion.g key={`n:${a.v.name}`} {...fade} style={{ stroke: a.color }} strokeWidth={0.1}>
									{[0.42, 0.27, 0.12].map((h, k) => (
										<line
											key={h}
											x1={a.ex + k * 0.17}
											x2={a.ex + k * 0.17}
											y1={a.ey - h}
											y2={a.ey + h}
											strokeLinecap="round"
										/>
									))}
									<text x={a.ex + 0.5} y={a.ey + 0.27} fontSize={0.8} stroke="none" fill="var(--color-fg-subtle)">
										null
									</text>
								</motion.g>
							))}
					</AnimatePresence>
					<AnimatePresence>
						{arrows
							.filter((a) => crossed.has(a.v.name))
							.map((a) => (
								<motion.g
									key={`x:${a.v.name}`}
									{...fade}
									stroke="var(--color-danger)"
									strokeWidth={0.13}
									strokeLinecap="round"
								>
									<line x1={a.mx - 0.28} y1={a.my - 0.28} x2={a.mx + 0.28} y2={a.my + 0.28} />
									<line x1={a.mx + 0.28} y1={a.my - 0.28} x2={a.mx - 0.28} y2={a.my + 0.28} />
								</motion.g>
							))}
					</AnimatePresence>
				</svg>
			</div>
			<Note text={row.note} />
		</div>
	)
}

function RowView({ row }: { row: DiagramRow }) {
	switch (row.kind) {
		case "refs":
			return <RefsView row={row} />
		case "term":
			return <TermView row={row} />
		case "files":
			return <FilesView row={row} />
		case "array":
			return <ArrayView row={row} />
		case "stack":
			return <StackView row={row} />
		case "map":
			return <MapView row={row} />
		case "grid":
			return <GridView row={row} />
		case "vars":
			return <VarsView row={row} />
		case "flow":
			return <FlowView row={row} />
		case "family":
			return <FamilyView row={row} />
		case "compare":
			return <CompareView row={row} />
		case "graph":
			return <GraphView row={row} />
		case "lists":
			return <ListsView row={row} />
	}
}

function isRow(v: unknown): v is DiagramRow {
	return typeof v === "object" && v !== null && "kind" in v
}

export function DsaDiagram({ state }: StepDrivenComponentProps<DiagramState>) {
	const keys = state.order
		? [...state.order]
		: Object.keys(state)
				.filter((k) => k !== "order" && k !== "beside")
				.sort()
	const rows = keys.map((k) => [k, state[k]] as const).filter((e): e is [string, DiagramRow] => isRow(e[1]))
	// Group rows into lines: a row listed in `beside` joins the line of the row before it
	const beside = new Set(state.beside ?? [])
	const lines: [string, DiagramRow][][] = []
	for (const entry of rows) {
		const last = lines[lines.length - 1]
		if (last && beside.has(entry[0])) last.push(entry)
		else lines.push([entry])
	}
	return (
		<div
			className="flex flex-col items-start justify-center select-none"
			style={{ gap: "0.9em", paddingTop: "0.6em", minHeight: rows.length ? undefined : 0 }}
		>
			<AnimatePresence mode="popLayout">
				{lines.map((line) => (
					<motion.div
						key={line[0][0]}
						layout="position"
						initial={{ opacity: 0, y: 6 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0 }}
						transition={spring}
						className="flex items-center"
						style={{ gap: "1.1em" }}
					>
						<AnimatePresence mode="popLayout" initial={false}>
							{line.map(([k, row], i) => (
								<motion.div
									key={k}
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									exit={{ opacity: 0 }}
									transition={{ duration: 0.3 }}
								>
									<NarrowNote.Provider value={i > 0}>
										<RowView row={row} />
									</NarrowNote.Provider>
								</motion.div>
							))}
						</AnimatePresence>
					</motion.div>
				))}
			</AnimatePresence>
		</div>
	)
}

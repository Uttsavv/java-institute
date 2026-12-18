/**
 * Authoring helpers for the `DsaDiagram` component (whiteboard-style data structure pictures).
 *
 * A diagram's state is a record of named rows drawn top to bottom in key order. Each flow step
 * replaces whole rows: `on("word").state({ a: arr([1, 2, 3], { tones: { 0: "on" } }) })`.
 * Pass `null` for a row to remove it.
 *
 * Arrays also take `crossed: [i]` (red X, kept visible), `trail: { L: [0, 1] }` (faint earlier
 * pointer spots) and `under: { 2: "eat" }` (small text under a cell).
 *
 * Tones: "on" (looking at it), "good" (kept / answer), "bad" (error / removed), "warn", "pick", "dim".
 */
import type {
	ArrayRow,
	CompareRow,
	FamilyRow,
	FlowRow,
	GridRow,
	MapRow,
	StackRow,
	VarsRow,
} from "@/components/narrated/DsaDiagram"

type Opts<T> = Omit<T, "kind" | "cells" | "pairs">

/** A row of cells with index numbers under them */
export const arr = (cells: ArrayRow["cells"], opts: Opts<ArrayRow> = {}): ArrayRow => ({
	kind: "array",
	cells,
	...opts,
})

/** A linked list: cells joined by arrows, no index numbers */
export const linked = (cells: ArrayRow["cells"], opts: Opts<ArrayRow> = {}): ArrayRow => ({
	kind: "array",
	cells,
	links: true,
	indices: false,
	...opts,
})

/** A vertical pile, bottom first; the last cell is the top */
export const pile = (cells: StackRow["cells"], opts: Opts<StackRow> = {}): StackRow => ({
	kind: "stack",
	cells,
	...opts,
})

/** Key → value rows */
export const kv = (pairs: MapRow["pairs"], opts: Opts<MapRow> = {}): MapRow => ({ kind: "map", pairs, ...opts })

/** A 2D grid with row and column numbers */
export const grid = (cells: GridRow["cells"], opts: Opts<GridRow> = {}): GridRow => ({ kind: "grid", cells, ...opts })

/** Running-state box: `vars({ best: 9 }, { prev: { best: 7 } })` shows the old value struck through */
export const vars = (values: VarsRow["vars"], opts: Omit<VarsRow, "kind" | "vars"> = {}): VarsRow => ({
	kind: "vars",
	vars: values,
	...opts,
})

/** Stages joined by arrows; `active` lights one stage, earlier ones show as done */
export const flow = (steps: FlowRow["steps"], opts: Omit<FlowRow, "kind" | "steps"> = {}): FlowRow => ({
	kind: "flow",
	steps,
	...opts,
})

/** A small family tree (roadmap): root with children, plus an optional separate node */
export const family = (
	root: string,
	children: FamilyRow["children"],
	opts: Omit<FamilyRow, "kind" | "root" | "children"> = {},
): FamilyRow => ({ kind: "family", root, children, ...opts })

/** Right vs wrong, side by side (✗ on the left, ✓ on the right) */
export const compare = (
	bad: string,
	good: string,
	opts: Omit<CompareRow, "kind" | "bad" | "good"> = {},
): CompareRow => ({
	kind: "compare",
	bad,
	good,
	...opts,
})

/** Build a step-driven DsaDiagram component definition */
export const diagram = <F>(base: Record<string, unknown>, flow: F) => ({ name: "DsaDiagram", base, flow })

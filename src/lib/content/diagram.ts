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
 *
 * Graphs: `graph([0, 1, 2], [[0, 1], [1, 2]], { tones: { 0: "on" }, badges: { 1: "✓" } })`. Nodes and
 * edges stay put between steps; tones, tags, badges and hidden edges change smoothly. Put a row next
 * to the one before it with `beside: ["b"]` in the diagram state.
 *
 * References: `refs({ a: "@rex", n: 3, b: null }, { rex: obj("Dog", { name: '"Rex"' }) })`. A var
 * written "@id" points at that object, `null` points at a null end, anything else is a plain value.
 */
import type {
	ArrayRow,
	CompareRow,
	FamilyRow,
	FilesRow,
	FlowRow,
	GraphNode,
	GraphRow,
	GridRow,
	ListsRow,
	MapRow,
	RefObject,
	RefsRow,
	RefVar,
	StackRow,
	TermLine,
	TermRow,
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

/**
 * Nodes and edges. Nodes are given as text (a name or number) or `{ text, caption, at }`, and are
 * referred to by their index; edges are index pairs, and options key edges as "a-b".
 * Without `layout` or `at`, up to 8 nodes are spread on a circle.
 */
export const graph = (
	nodes: readonly (string | number | GraphNode)[],
	edges: GraphRow["edges"],
	opts: Omit<GraphRow, "kind" | "nodes" | "edges"> = {},
): GraphRow => ({
	kind: "graph",
	nodes: nodes.map((n) => (typeof n === "object" ? n : { text: n })),
	edges,
	...opts,
})

/** An adjacency list: row i holds the neighbours of node i, drawn `0 → 1 2` */
export const adjList = (rows: ListsRow["rows"], opts: Omit<ListsRow, "kind" | "rows"> = {}): ListsRow => ({
	kind: "lists",
	rows,
	...opts,
})

/**
 * A terminal window. Lines are `"$ ls"`-free commands with optional output:
 * `term([{ cmd: "ls", out: ["Desktop  Documents"] }], { cwd: "~" })`.
 */
export const term = (lines: readonly TermLine[], opts: Omit<TermRow, "kind" | "lines"> = {}): TermRow => ({
	kind: "term",
	lines,
	...opts,
})

/**
 * A folder tree from indented names; a trailing "/" marks a folder:
 * `files(["~/", "  Desktop/", "  notes.txt"], { here: "Desktop" })`. Names drop the "/".
 */
export const files = (paths: readonly string[], opts: Omit<FilesRow, "kind" | "entries"> = {}): FilesRow => ({
	kind: "files",
	entries: paths.map((p) => {
		const depth = Math.floor((p.length - p.trimStart().length) / 2)
		const name = p.trim()
		const dir = name.endsWith("/")
		return { name: dir ? name.slice(0, -1) : name, depth, dir }
	}),
	...opts,
})

/**
 * An object card for `refs`: its type and its fields (`{ name: '"Rex"' }`; an empty key shows the value
 * alone). A list of lines (`["String name", "int height"]`) draws a class card with declarations.
 */
export const obj = (
	title: string,
	fields: Readonly<Record<string, string | number>> | readonly string[] = {},
): { readonly title: string; readonly fields: Readonly<Record<string, string | number>> } => ({
	title,
	fields: Array.isArray(fields)
		? Object.fromEntries(fields.map((f) => [f, ""]))
		: (fields as Record<string, string | number>),
})

/**
 * Variables (left) with arrows to objects (right). A var value "@id" refers to object `id`, `null` is
 * a null reference, a number or other text is a primitive in the box. Options: `tones` (by var
 * name or object id), `fieldTones` ("id.field"), `crossed` (var names), `note`, `label`.
 */
export const refs = (
	vars: Readonly<Record<string, string | number | null>>,
	objects: Readonly<Record<string, ReturnType<typeof obj>>> = {},
	opts: Omit<RefsRow, "kind" | "vars" | "objects"> = {},
): RefsRow => ({
	kind: "refs",
	vars: Object.entries(vars).map(([name, v]): RefVar => {
		if (v === null) return { name, to: null }
		if (typeof v === "string" && v.startsWith("@")) return { name, to: v.slice(1) }
		return v === "" ? { name } : { name, value: v }
	}),
	objects: Object.entries(objects).map(
		([id, o]): RefObject => ({ id, title: o.title, fields: Object.entries(o.fields) }),
	),
	...opts,
})

/** A class drawn as a blueprint card in a `refs` row: `class Robot` with its declarations, no variables */
export const classCard = (
	name: string,
	lines: readonly string[] = [],
	opts: Omit<RefsRow, "kind" | "vars" | "objects"> = {},
): RefsRow => refs({}, { k: obj(`class ${name}`, lines) }, { ...opts, tones: { k: "pick", ...opts.tones } })

/** Build a step-driven DsaDiagram component definition */
export const diagram = <F>(base: Record<string, unknown>, flow: F) => ({ name: "DsaDiagram", base, flow })

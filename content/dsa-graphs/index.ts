import {
	adjList,
	arr,
	chapter,
	compare,
	diagram,
	empty,
	flow,
	graph,
	grid,
	group,
	kv,
	line,
	on,
	output,
	section,
	slot,
	stack,
	vars,
} from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

// ---------------------------------------------------------------------------
// The friends app: 4 people, 0 Ana, 1 Raj, 2 Mei, 3 Dev. The drawing keeps the
// same spots everywhere: 0 at the top, 1 lower left, 2 lower right, 3 below 1.
// ---------------------------------------------------------------------------

type GraphOpts = NonNullable<Parameters<typeof graph>[2]>
type Tone = NonNullable<GraphOpts["tones"]>[string]
type Edge = readonly [number, number]
type ArrOpts = NonNullable<Parameters<typeof arr>[1]>
type GridOpts = NonNullable<Parameters<typeof grid>[1]>
type ListOpts = NonNullable<Parameters<typeof adjList>[1]>

const spots = [
	[3.8, 0],
	[0, 2.8],
	[7.6, 2.8],
	[0, 6.2],
] as const
const E3: readonly Edge[] = [
	[0, 1],
	[0, 2],
	[1, 3],
]
const E4: readonly Edge[] = [...E3, [2, 3]]
const people = ["Ana", "Raj", "Mei", "Dev"]

/** The same tone on several nodes (or edges, or cells) */
const each = (keys: readonly (string | number)[], tone: Tone) => Object.fromEntries(keys.map((k) => [k, tone]))
const four = [0, 1, 2, 3]

/** The friends graph with names */
const named = (opts: GraphOpts = {}) => graph(people, E3, { layout: spots, ...opts })
/** The friends graph with numbers (pass E4 for the extra friendship 2-3) */
const friends = (opts: GraphOpts = {}, edges: readonly Edge[] = E3) => graph(four, edges, { layout: spots, ...opts })
/** A smaller copy of the drawing, for sections that also show code */
const smallSpots = spots.map(([x, y]) => [x * 0.8, y * 0.8] as const)
const small = (opts: GraphOpts = {}, edges: readonly Edge[] = E3) => graph(four, edges, { layout: smallSpots, ...opts })
/** Narrow graph for sitting beside a matrix or list (no room for tags on the right) */
const slim = (opts: GraphOpts = {}, edges: readonly Edge[] = E3) =>
	friends({ pad: [0.55, 0.6, 0.35, 0.6], ...opts }, edges)
/** Ticks on visited nodes */
const ticked = (ids: readonly number[], extra: Partial<GraphOpts> = {}): Partial<GraphOpts> => ({
	badges: { ...Object.fromEntries(ids.map((i) => [i, "✓"])), ...extra.badges },
	badgeTones: { ...each(ids, "good"), ...extra.badgeTones },
})

// ---------------------------------------------------------------------------
// What a graph is
// ---------------------------------------------------------------------------

const strip = (opts: ArrOpts = {}) => arr(people, { indices: false, ...opts })
/** The first sections show the graph alone on the stage, so it is drawn larger */
const BIG = 1.3
const namedL = (opts: GraphOpts = {}) => named({ scale: BIG, ...opts })
const friendsL = (opts: GraphOpts = {}) => friends({ scale: BIG, ...opts })

const whatIsAGraph = section("what-is-a-graph", {
	transcript: `
		So far, most of our data has sat in a row. An array is a row of cells, and an ArrayList is a row that can grow. Some data doesn't fit in a row at all. Friendships are like that, because one person can be friends with several others.

		Take a small friends app that has 4 people. They're Ana, Raj, Mei and Dev. Ana is friends with Raj, and she's also friends with Mei. Raj is friends with Dev. We can draw each person as a circle, and each friendship as a line between 2 circles.

		A picture like this, where things are joined by connections, is called a **graph**. It has nothing to do with bar charts.
	`,
	component: diagram({ a: strip(), b: null }, [
		on("row").state({ a: strip({ note: "a row" }) }),
		on("array").state({ a: strip({ indices: true, note: "array" }) }),
		on("ArrayList").state({ a: strip({ indices: true, ghosts: 1, note: "ArrayList grows" }) }),
		on("Some").state({ a: namedL({ bare: true, hidden: E3.map(([x, y]) => `${x}-${y}`) }) }),
		on("Friendships").state({
			a: namedL({ bare: true, hidden: ["0-1", "0-2", "1-3"], tones: { 0: "on" } }),
		}),
		on("several").state({
			a: namedL({
				bare: true,
				hidden: ["1-3"],
				dashed: ["0-1", "0-2"],
				tones: { 0: "on" },
				edgeTags: { "0-1": "friends", "0-2": "friends" },
			}),
		}),
		on("app").state({ a: namedL({ bare: true, hidden: ["0-1", "0-2", "1-3"], note: "friends app" }) }),
		on("Ana").state({
			a: namedL({ bare: true, hidden: ["0-1", "0-2", "1-3"], tones: { 0: "on", 1: "on" }, note: "friends app" }),
		}),
		on("Mei").state({
			a: namedL({ bare: true, hidden: ["0-1", "0-2", "1-3"], tones: { 2: "on", 3: "on" }, note: "friends app" }),
		}),
		on("Ana")
			.nth(2)
			.state({
				a: namedL({
					bare: true,
					hidden: ["0-1", "0-2", "1-3"],
					tones: { 0: "on", 1: "on" },
					edgeTags: { "0-1": "friends" },
				}),
			}),
		on("also").state({
			a: namedL({
				bare: true,
				hidden: ["0-1", "0-2", "1-3"],
				tones: { 0: "on", 2: "on" },
				edgeTags: { "0-1": "friends", "0-2": "friends" },
			}),
		}),
		on("Raj")
			.nth(3)
			.state({
				a: namedL({
					bare: true,
					hidden: ["0-1", "0-2", "1-3"],
					tones: { 1: "on", 3: "on" },
					edgeTags: { "0-1": "friends", "0-2": "friends", "1-3": "friends" },
				}),
			}),
		on("draw").state({
			a: namedL({ hidden: ["0-1", "0-2", "1-3"], edgeTags: { "0-1": "friends", "0-2": "friends", "1-3": "friends" } }),
		}),
		on("friendship")
			.nth(2)
			.state({ a: namedL({ hidden: ["0-2", "1-3"], edgeTags: { "0-2": "friends", "1-3": "friends" } }) }),
		on("line").state({ a: namedL({ hidden: ["1-3"], edgeTags: { "1-3": "friends" } }) }),
		on("circles").state({ a: namedL() }),
		on("joined").state({ a: namedL({ edgeTones: each(["0-1", "0-2", "1-3"], "on") }) }),
		on("graph").state({ a: namedL({ label: "graph" }) }),
		on("bar").state({ a: namedL({ label: "graph" }), b: compare("bar chart", "graph") }),
	]),
})

const nodesAndEdges = section("nodes-and-edges", {
	transcript: `
		Our graph is made of only 2 kinds of parts, and each kind has a name.

		Every circle is a **node**. A node is one item in the graph. In our app each node is a person, so we have 4 nodes.

		Every line is an **edge**. An edge joins 2 nodes, and in our app it means those 2 people are friends. Count the lines and you'll find 3 edges.

		So this graph is 4 nodes and 3 edges. Every graph we meet is built from those 2 kinds of parts.
	`,
	component: diagram({ a: namedL() }, [
		on("kinds").state({ a: namedL({ note: "2 kinds of parts" }) }),
		on("circle").state({
			a: namedL({ tones: each(four, "on"), edgeTones: each(["0-1", "0-2", "1-3"], "dim"), tags: { 0: "node" } }),
		}),
		on("item").state({
			a: namedL({
				tones: { 0: "on", 1: "dim", 2: "dim", 3: "dim" },
				edgeTones: each(["0-1", "0-2", "1-3"], "dim"),
				tags: { 0: "node" },
			}),
		}),
		on("person").state({
			a: namedL({ tones: each(four, "on"), edgeTones: each(["0-1", "0-2", "1-3"], "dim"), tags: { 0: "node" } }),
		}),
		on("4").state({
			a: namedL({
				tones: each(four, "on"),
				edgeTones: each(["0-1", "0-2", "1-3"], "dim"),
				badges: { 0: 1, 1: 2, 2: 3, 3: 4 },
				note: "4 nodes",
			}),
		}),
		on("line").state({
			a: namedL({
				tones: each(four, "dim"),
				edgeTones: each(["0-1", "0-2", "1-3"], "on"),
				edgeTags: { "0-1": "edge" },
			}),
		}),
		on("joins").state({
			a: namedL({
				tones: { 0: "on", 1: "on", 2: "dim", 3: "dim" },
				edgeTones: { "0-1": "on" },
				edgeTags: { "0-1": "edge" },
			}),
		}),
		on("means").state({
			a: namedL({
				tones: { 0: "on", 1: "on", 2: "dim", 3: "dim" },
				edgeTones: { "0-1": "on" },
				edgeTags: { "0-1": "friends" },
			}),
		}),
		on("Count").state({
			a: namedL({ tones: each(four, "dim"), edgeTones: each(["0-1", "0-2", "1-3"], "on"), edgeTags: { "0-1": "1" } }),
		}),
		on("3").state({
			a: namedL({
				tones: each(four, "dim"),
				edgeTones: each(["0-1", "0-2", "1-3"], "on"),
				edgeTags: { "0-1": "1", "0-2": "2", "1-3": "3" },
				note: "3 edges",
			}),
		}),
		on("4")
			.nth(2)
			.state({ a: namedL({ note: "4 nodes, 3 edges" }) }),
		on("Every")
			.nth(3)
			.state({ a: namedL({ tags: { 0: "node" }, edgeTags: { "0-1": "edge" }, note: "4 nodes, 3 edges" }) }),
		on("built").state({
			a: namedL({
				tones: { 0: "on" },
				edgeTones: { "0-1": "on" },
				tags: { 0: "node" },
				edgeTags: { "0-1": "edge" },
				note: "4 nodes, 3 edges",
			}),
		}),
	]),
})

/** Named nodes that have taken their numbers (captions keep the names) */
const renamed = (done: number, opts: GraphOpts = {}) =>
	graph(
		people.map((name, i) => (i < done ? { text: i, caption: name } : { text: name })),
		E3,
		{ layout: spots, pad: [0.55, 2.6, 0.35, 1.7], ...opts },
	)
const renamedL = (done: number, opts: GraphOpts = {}) => renamed(done, { scale: BIG, ...opts })
const blank = (opts: ArrOpts = {}) => arr([null, null, null, null], { tones: each(four, "dim"), ...opts })

const nodeNumbers = section("node-numbers", {
	transcript: `
		Before we go further, we'll change the picture a little. Names are awkward for a program to work with, so the app gives each person a number. The numbers start from 0, the same way array indexes do.

		Ana becomes 0, Raj becomes 1, Mei becomes 2 and Dev becomes 3. Our 3 friendships are now 0 with 1, 0 with 2, and 1 with 3.

		Starting from 0 will pay off later. When we store the graph in an array or a list, a node's number will also be its index.
	`,
	component: diagram({ a: renamedL(0), b: null }, [
		on("change").state({ a: renamedL(0, { note: "a small change" }) }),
		on("awkward").state({ a: renamedL(0, { tones: each(four, "warn"), note: "names: awkward" }) }),
		on("gives").state({ a: renamedL(0, { badges: { 0: "", 1: "", 2: "", 3: "" } }) }),
		on("0").state({
			a: renamedL(0, { badges: { 0: 0, 1: "", 2: "", 3: "" }, badgeTones: { 0: "on" } }),
			b: blank(),
		}),
		on("Ana").state({ a: renamedL(1, { tones: { 0: "on" } }) }),
		on("Raj").state({ a: renamedL(2, { tones: { 1: "on" } }) }),
		on("Mei").state({ a: renamedL(3, { tones: { 2: "on" } }) }),
		on("Dev").state({ a: renamedL(4, { tones: { 3: "on" } }) }),
		on("0")
			.nth(3)
			.state({ a: renamedL(4, { edgeTones: { "0-1": "on" }, note: "0-1" }) }),
		on("2")
			.nth(2)
			.state({ a: renamedL(4, { edgeTones: { "0-2": "on" }, note: "0-1  0-2" }) }),
		on("3")
			.nth(3)
			.state({ a: renamedL(4, { edgeTones: { "1-3": "on" }, note: "0-1  0-2  1-3" }) }),
		on("pay").state({ a: renamedL(4, { note: "0-1  0-2  1-3" }) }),
		on("store").state({ b: blank({ tones: {}, note: "array" }) }),
		on("node's").state({ a: renamedL(4, { tones: { 2: "on" } }), b: blank({ tones: { 2: "on" }, note: "array" }) }),
		on("index")
			.after("its")
			.state({
				a: renamedL(4, { tones: { 2: "good" } }),
				b: blank({ tones: { 2: "good" }, note: "number = index" }),
			}),
	]),
})

const neighbours = section("neighbours", {
	transcript: `
		With the graph drawn and numbered, we can start asking it questions. The most common question is who a node is directly connected to.

		Look at node 0. It has an edge to 1 and an edge to 2, so we call 1 and 2 the **neighbours** of 0. A neighbour is any node we can reach by crossing a single edge.

		Node 3 is not a neighbour of 0, because getting there takes 2 edges, through node 1. In our app, the neighbours of a person are that person's friends.
	`,
	component: diagram({ a: friendsL() }, [
		on("asking").state({ a: friendsL({ note: "questions?" }) }),
		on("connected").state({ a: friendsL({ note: "connected to?" }) }),
		on("Look").state({ a: friendsL({ tones: { 0: "on", 1: "dim", 2: "dim", 3: "dim" }, note: "connected to?" }) }),
		on("edge").state({
			a: friendsL({ tones: { 0: "on", 1: "good", 2: "dim", 3: "dim" }, edgeTones: { "0-1": "on" } }),
		}),
		on("edge")
			.nth(2)
			.state({
				a: friendsL({ tones: { 0: "on", 1: "good", 2: "good", 3: "dim" }, edgeTones: { "0-1": "on", "0-2": "on" } }),
			}),
		on("neighbours").state({
			a: friendsL({
				tones: { 0: "on", 1: "good", 2: "good", 3: "dim" },
				edgeTones: { "0-1": "on", "0-2": "on" },
				note: "neighbours of 0: 1, 2",
			}),
		}),
		on("reach").state({
			a: friendsL({ tones: { 0: "on", 1: "good", 2: "good", 3: "dim" }, dot: 0, note: "neighbours of 0: 1, 2" }),
		}),
		on("single").state({
			a: friendsL({
				tones: { 0: "on", 1: "good", 2: "good", 3: "dim" },
				edgeTones: { "0-1": "on" },
				edgeTags: { "0-1": "1 edge" },
				dot: 1,
				note: "neighbours of 0: 1, 2",
			}),
		}),
		on("3").state({
			a: friendsL({
				tones: { 0: "on", 1: "good", 2: "good" },
				outlined: [3],
				dot: 0,
				note: "neighbours of 0: 1, 2",
			}),
		}),
		on("getting").state({
			a: friendsL({
				tones: { 0: "on", 1: "good", 2: "good" },
				outlined: [3],
				edgeTones: { "0-1": "on" },
				dot: 1,
				note: "neighbours of 0: 1, 2",
			}),
		}),
		on("edges").state({
			a: friendsL({
				tones: { 0: "on", 1: "good", 2: "good" },
				outlined: [3],
				edgeTones: { "0-1": "on", "1-3": "on" },
				edgeTags: { "1-3": "2 edges" },
				dot: 3,
				note: "neighbours of 0: 1, 2",
			}),
		}),
		on("neighbours")
			.nth(2)
			.state({ a: friendsL({ tones: { 0: "on", 1: "good", 2: "good" }, note: "friends of 0: 1, 2" }) }),
		on("friends").state({
			a: friendsL({ tones: { 0: "on", 1: "good", 2: "good" }, tags: { 1: "friend" }, note: "friends of 0: 1, 2" }),
		}),
	]),
})

const follow = (opts: GraphOpts = {}) =>
	graph([0, 1], [[0, 1]], {
		directed: true,
		layout: [
			[0, 0],
			[3.6, 0],
		],
		pad: [0.3, 0.6, 0.2, 0.6],
		scale: BIG,
		...opts,
	})

/** Holds the room of the "undirected" label from the start, so the drawing doesn't slide when it appears */
const undirectedG = (opts: GraphOpts = {}) => friendsL({ label: "\u00a0".repeat(10), ...opts })

const directedUndirected = section("directed-undirected", {
	transcript: `
		Every edge we've drawn works in both directions. If 0 is friends with 1, then 1 is friends with 0. A graph like that is called **undirected**, because its edges don't point anywhere.

		Not every app works that way. Think of an app where people follow accounts. There, 0 can follow 1 while 1 never follows back. We draw that as an arrow from 0 to 1, and a graph made of arrows is called **directed**.

		Our friends app stays undirected. Keep the both ways idea in mind, because it will matter as soon as we store the edges.
	`,
	component: diagram({ a: undirectedG({ note: "friends of 0: 1, 2" }), b: null }, [
		on("edge").state({ a: undirectedG({ edgeTones: { "0-1": "on" } }) }),
		on("0").state({ a: undirectedG({ edgeTones: { "0-1": "on" }, dot: 0 }) }),
		on("1").state({ a: undirectedG({ edgeTones: { "0-1": "on" }, dot: 1, note: "0 → 1" }) }),
		on("0")
			.nth(2)
			.state({ a: undirectedG({ edgeTones: { "0-1": "on" }, dot: 0, note: "0 → 1, 1 → 0" }) }),
		on("undirected").state({ a: undirectedG({ edgeTones: { "0-1": "on" }, label: "undirected" }) }),
		on("Not").state({ a: undirectedG({ label: "undirected", note: "every app?" }) }),
		on("follow").state({
			a: undirectedG({ label: "undirected", tones: each(four, "dim") }),
			b: follow({ hidden: ["0-1"], note: "follow app" }),
		}),
		on("follow")
			.nth(2)
			.state({ b: follow({ note: "follow app" }) }),
		on("arrow").state({ b: follow({ edgeTones: { "0-1": "on" }, tags: { 1: "no follow back" } }) }),
		on("graph")
			.nth(2)
			.state({ b: follow({ edgeTones: { "0-1": "on" }, note: "arrows" }) }),
		on("directed").state({ b: follow({ edgeTones: { "0-1": "on" }, label: "directed" }) }),
		on("stays").state({ a: undirectedG({ label: "undirected" }), b: null }),
		on("both")
			.nth(2)
			.state({ a: undirectedG({ label: "undirected", edgeTones: { "0-1": "on" }, edgeTags: { "0-1": "both ways" } }) }),
		on("store").state({
			a: undirectedG({
				label: "undirected",
				edgeTones: { "0-1": "on" },
				edgeTags: { "0-1": "both ways" },
				note: "store it next",
			}),
		}),
	]),
})

// ---------------------------------------------------------------------------
// Adjacency matrix
// ---------------------------------------------------------------------------

type Cells = (string | number | null)[][]
const M0: Cells = four.map(() => [0, 0, 0, 0])
const M: Cells = [
	[0, 1, 1, 0],
	[1, 0, 0, 1],
	[1, 0, 0, 0],
	[0, 1, 0, 0],
]
const ONES = ["0,1", "0,2", "1,0", "1,3", "2,0", "3,1"]
const ZEROS = four.flatMap((r) => four.map((c) => `${r},${c}`)).filter((k) => !ONES.includes(k))
/** A copy of `cells` with some cells changed: `put(M0, [0, 1, 1])` */
const put = (cells: Cells, ...changes: [number, number, string | number | null][]): Cells => {
	const next = cells.map((r) => [...r])
	for (const [r, c, v] of changes) {
		const row = next[r]
		if (row) row[c] = v
	}
	return next
}
const mx = (cells: Cells, opts: GridOpts = {}) => grid(cells, { compact: true, label: "matrix", ...opts })
const empty4: Cells = four.map(() => [null, null, null, null])
const noCells: Cells = four.map(() => [])
const handGrid = (cells: Cells, opts: GridOpts = {}) => mx(cells, { label: "", ...opts })

const pairsCode = line("edges", [
	"int[][] edges = { ",
	slot.optional("p1", "{0, 1}"),
	slot.optional("p2", ", {0, 2}"),
	slot.optional("p3", ", {1, 3}"),
	" };",
])
const pairStrip = (cells: (string | null)[], opts: ArrOpts = {}) =>
	arr(cells, { indices: false, label: "edges", ...opts })

const graphRepresentation = section("graph-representation", {
	transcript: `
		The drawing helps us, but a program can't look at a picture. We need a way to store the graph in memory. Each way of storing a graph is called a **representation**, and we'll meet 2 of them.

		We might try a plain array of the friendships first. Each friendship is a pair of nodes, so we get \`{0, 1}\`, \`{0, 2}\` and \`{1, 3}\`.

		Now we want the neighbours of 2. We have to read every pair and check whether 2 is in it. With 3 pairs that's quick, but an app with millions of friendships would read millions of pairs to answer a single question. We want each node's neighbours waiting in one place.
	`,
	code: {
		animation: stack(slot.optional("el", pairsCode)),
		flow: [
			on("friendships").slots({ el: "shown" }).focus("edges"),
			on("get").slots({ p1: "shown" }).bright("{0, 1}"),
			on("{0, 2}").slots({ p2: "shown" }).bright("{0, 2}"),
			on("{1, 3}").slots({ p3: "shown" }).bright("{1, 3}"),
			on("millions").focus("edges"),
		],
	},
	component: diagram({ a: slim(), b: null }, [
		on("program").state({ a: slim({ note: "a picture" }) }),
		on("store").state({ a: slim(), b: arr([], { ghosts: 3, indices: false, label: "memory" }) }),
		on("storing").state({ a: slim({ tones: each(four, "dim"), edgeTones: each(["0-1", "0-2", "1-3"], "dim") }) }),
		on("representation").state({ b: arr([], { ghosts: 3, indices: false, label: "memory", note: "representation" }) }),
		on("2").state({ b: arr([], { ghosts: 3, indices: false, label: "memory", note: "2 of them" }) }),
		on("array").state({ a: slim(), b: pairStrip([], { ghosts: 3 }) }),
		on("pair").state({ b: pairStrip([], { ghosts: 3, note: "pairs" }) }),
		on("get").state({ a: slim({ edgeTones: { "0-1": "on" } }), b: pairStrip(["0-1"], { ghosts: 2 }) }),
		on("{0, 2}").state({ a: slim({ edgeTones: { "0-2": "on" } }), b: pairStrip(["0-1", "0-2"], { ghosts: 1 }) }),
		on("{1, 3}").state({ a: slim({ edgeTones: { "1-3": "on" } }), b: pairStrip(["0-1", "0-2", "1-3"]) }),
		on("neighbours").state({
			a: slim({ tones: { 2: "on" } }),
			b: pairStrip(["0-1", "0-2", "1-3"], { note: "neighbours of 2?" }),
		}),
		on("read").state({ b: pairStrip(["0-1", "0-2", "1-3"], { ptr: { read: 0 }, tones: { 0: "dim" } }) }),
		on("check").state({
			b: pairStrip(["0-1", "0-2", "1-3"], { ptr: { read: 1 }, tones: { 0: "dim", 1: "good" } }),
		}),
		on("2")
			.nth(3)
			.state({ b: pairStrip(["0-1", "0-2", "1-3"], { ptr: { read: 2 }, tones: { 0: "dim", 1: "good", 2: "dim" } }) }),
		on("3").state({ b: pairStrip(["0-1", "0-2", "1-3"], { tones: { 1: "good" }, note: "3 pairs: quick" }) }),
		on("millions").state({
			b: pairStrip(["0-1", "0-2", "1-3", "…"], { ptr: { read: 0 }, note: "millions" }),
		}),
		on("millions")
			.nth(2)
			.state({
				b: pairStrip(["0-1", "0-2", "1-3", "…"], { ptr: { read: 3 }, tones: each([0, 1, 2], "dim"), note: "millions" }),
			}),
		on("single").state({
			b: pairStrip(["0-1", "0-2", "1-3", "…"], { tones: each([0, 1, 2, 3], "dim"), note: "slow" }),
		}),
		on("waiting").state({
			a: slim({ tones: { 2: "on" }, note: "in one place?" }),
			b: pairStrip(["0-1", "0-2", "1-3", "…"], { tones: each([0, 1, 2, 3], "dim") }),
		}),
	]),
})

const matrixIdea = section("matrix-idea", {
	transcript: `
		Here's the first representation, and it keeps the answers ready. We draw a grid with one row for each node and one column for each node. With 4 nodes, that's 4 rows and 4 columns.

		Each cell answers a yes or no question. Are the row's node and the column's node joined by an edge? A 1 means yes, and a 0 means no. Every cell starts at 0, because we haven't recorded any edges yet.

		This grid is called the **adjacency matrix**. Adjacent means next to each other, and a matrix is a grid of numbers.
	`,
	component: diagram({ a: slim(), b: null, c: null, beside: ["b"] }, [
		on("keeps").state({ a: slim({ note: "answers ready" }) }),
		on("row").state({ a: slim(), b: handGrid(noCells, { cols: 0 }) }),
		on("column").state({ b: handGrid(noCells, { cols: 4 }) }),
		on("rows").state({ b: handGrid(empty4) }),
		on("columns").state({ c: vars({ cells: 16 }) }),
		on("cell").state({ b: handGrid(empty4, { tones: { "0,1": "on" } }), c: null }),
		on("row's")
			.nth(2)
			.state({ b: handGrid(empty4, { tones: { "0,1": "on" }, heads: { rows: [0] } }) }),
		on("column's")
			.nth(2)
			.state({ b: handGrid(empty4, { tones: { "0,1": "on" }, heads: { rows: [0], cols: [1] } }) }),
		on("joined").state({
			a: slim({ edgeTones: { "0-1": "on" }, tones: { 0: "on", 1: "on" } }),
			c: vars({ "0 and 1": "joined?" }),
		}),
		on("1").state({ a: slim(), b: handGrid(empty4), c: vars({ "1": "edge" }) }),
		on("0").state({ c: vars({ "1": "edge", "0": "no edge" }) }),
		on("starts").state({ b: handGrid(M0) }),
		on("edges").state({
			a: slim({ edgeTones: each(["0-1", "0-2", "1-3"], "dim") }),
			c: vars({ recorded: "none yet" }),
		}),
		on("adjacency").state({ a: slim(), c: vars({ name: "adjacency matrix" }) }),
		on("Adjacent").state({ c: vars({ adjacent: "next to" }) }),
		on("matrix")
			.nth(2)
			.state({ c: vars({ adjacent: "next to", matrix: "grid of numbers" }) }),
	]),
})

const M1 = put(M0, [0, 1, 1])
const M2 = put(M1, [1, 0, 1])
const M3 = put(M2, [0, 2, 1], [2, 0, 1])

const matrixByHand = section("matrix-by-hand", {
	transcript: `
		Now we fill the grid, one edge at a time. The first edge joins 0 and 1, so we go to row 0, column 1, and write a 1.

		We're not done with that edge, though. The friendship goes both ways, so row 1, column 0 gets a 1 too. Every edge in an undirected graph fills 2 cells.

		The edge between 0 and 2 fills 2 more cells, and the edge between 1 and 3 fills the last 2. That leaves 6 cells holding a 1, while the other 10 stay at 0.
	`,
	component: diagram({ a: slim(), b: handGrid(M0), c: null, beside: ["b"] }, [
		on("fill").state({ a: slim({ edgeTones: each(["0-1", "0-2", "1-3"], "dim") }) }),
		on("joins").state({
			a: slim({ tones: { 0: "on", 1: "on" }, edgeTones: { "0-1": "on", "0-2": "dim", "1-3": "dim" } }),
		}),
		on("row").state({ b: handGrid(M0, { heads: { rows: [0] } }) }),
		on("column").state({ b: handGrid(M0, { heads: { rows: [0], cols: [1] }, tones: { "0,1": "on" } }) }),
		on("write").state({ b: handGrid(M1, { heads: { rows: [0], cols: [1] }, tones: { "0,1": "good" } }) }),
		on("done").state({ b: handGrid(M1, { tones: { "0,1": "good", "1,0": "warn" } }) }),
		on("both").state({ c: vars({ friendship: "both ways" }) }),
		on("row")
			.nth(2)
			.state({ b: handGrid(M1, { heads: { rows: [1] }, tones: { "0,1": "good", "1,0": "warn" } }) }),
		on("column")
			.nth(2)
			.state({ b: handGrid(M1, { heads: { rows: [1], cols: [0] }, tones: { "0,1": "good", "1,0": "on" } }) }),
		on("gets").state({ b: handGrid(M2, { heads: { rows: [1], cols: [0] }, tones: { "0,1": "good", "1,0": "good" } }) }),
		on("edge")
			.nth(4)
			.state({ b: handGrid(M2, { tones: { "0,1": "pick", "1,0": "pick" } }), c: vars({ "1 edge": "2 cells" }) }),
		on("between").state({
			a: slim({ tones: { 0: "on", 2: "on" }, edgeTones: { "0-1": "dim", "0-2": "on", "1-3": "dim" } }),
			b: handGrid(M3, { tones: { "0,2": "good", "2,0": "good" } }),
		}),
		on("between")
			.nth(2)
			.state({
				a: slim({ tones: { 1: "on", 3: "on" }, edgeTones: { "0-1": "dim", "0-2": "dim", "1-3": "on" } }),
				b: handGrid(M, { tones: { "1,3": "good", "3,1": "good" } }),
			}),
		on("6").state({ a: slim(), b: handGrid(M, { tones: each(ONES, "good") }), c: vars({ ones: 6 }) }),
		on("10").state({
			b: handGrid(M, { tones: { ...each(ONES, "good"), ...each(ZEROS, "dim") } }),
			c: vars({ ones: 6, zeros: 10 }),
		}),
	]),
})

const matrixRead = section("matrix-read", {
	transcript: `
		The grid is full, so we can go back to the question that was slow before. Who are the neighbours of 2?

		This time we go straight to row 2 and read across. It holds 1, 0, 0, 0. The only 1 sits in column 0, so node 2 has a single neighbour, which is 0.

		The grid can answer a second question even faster. Are 1 and 3 friends? Row 1, column 3 holds a 1, so they are. We looked at a single cell, and it would still be a single cell in a much bigger graph.
	`,
	component: diagram({ a: slim(), b: handGrid(M), c: null, beside: ["b"] }, [
		on("full").state({ b: handGrid(M, { tones: each(ONES, "good") }) }),
		on("slow").state({ b: handGrid(M), c: vars({ "pairs list": "slow" }) }),
		on("neighbours").state({ a: slim({ tones: { 2: "on" } }), c: vars({ "neighbours of 2": "?" }) }),
		on("row").state({ b: handGrid(M, { heads: { rows: [2] }, tones: each(["2,0", "2,1", "2,2", "2,3"], "on") }) }),
		on("holds").state({
			b: handGrid(M, { heads: { rows: [2] }, tones: each(["2,0", "2,1", "2,2", "2,3"], "on") }),
			c: vars({ "row 2": "1 0 0 0" }),
		}),
		on("sits").state({
			b: handGrid(M, {
				heads: { rows: [2], cols: [0] },
				tones: { "2,0": "good", "2,1": "dim", "2,2": "dim", "2,3": "dim" },
			}),
		}),
		on("neighbour")
			.nth(2)
			.state({
				a: slim({ tones: { 2: "on", 0: "good" }, edgeTones: { "0-2": "good" } }),
				c: vars({ "neighbours of 2": 0 }),
			}),
		on("second").state({ a: slim(), b: handGrid(M), c: null }),
		on("1")
			.nth(3)
			.state({ a: slim({ tones: { 1: "on", 3: "on" } }), c: vars({ "1 and 3": "friends?" }) }),
		on("Row")
			.nth(2)
			.state({ b: handGrid(M, { heads: { rows: [1] } }) }),
		on("column")
			.nth(2)
			.state({ b: handGrid(M, { heads: { rows: [1], cols: [3] }, tones: { "1,3": "on" } }) }),
		on("holds")
			.nth(2)
			.state({
				a: slim({ tones: { 1: "on", 3: "on" }, edgeTones: { "1-3": "good" } }),
				b: handGrid(M, { heads: { rows: [1], cols: [3] }, tones: { "1,3": "good" } }),
				c: vars({ "1 and 3": "yes" }),
			}),
		on("cell").state({ c: vars({ "1 and 3": "yes", looked: "1 cell" }) }),
		on("cell")
			.nth(2)
			.state({ c: vars({ looked: "1 cell", "bigger graph": "still 1 cell" }) }),
	]),
})

const matrixInJava = section("matrix-in-java", {
	transcript: `
		Now we can build the same grid in Java. You've met the 2D array already, and a grid of numbers is what it's for.

		We write \`int[][] matrix = new int[4][4]\`. The first 4 is the number of rows, and the second 4 is the number of columns. So every node gets a row and a column.

		Java fills a new \`int\` array with zeros. That's the starting grid we drew by hand, with no edges recorded yet. We didn't even need a loop.
	`,
	code: {
		animation: stack(slot.optional("ml", line("decl", "int[][] matrix = new int[4][4];"))),
		flow: [
			on("int[][]").slots({ ml: "shown" }).focus("decl"),
			on("4").bright("[4]", { nth: 1 }),
			on("4").nth(2).bright("[4]", { nth: 2 }),
			on("zeros").bright("new int[4][4]"),
		],
	},
	component: diagram({ a: handGrid(M, { label: "by hand" }), b: null }, [
		on("build").state({ a: handGrid(M, { label: "by hand", tones: each([...ONES, ...ZEROS], "dim") }) }),
		on("2D").state({ a: handGrid(M, { label: "2D array", tones: each([...ONES, ...ZEROS], "dim") }) }),
		on("grid")
			.nth(2)
			.state({
				a: handGrid(M, { label: "2D array", note: "grid of numbers", tones: each([...ONES, ...ZEROS], "dim") }),
			}),
		on("int[][]").state({ a: null, b: mx(noCells, { cols: 0, label: "matrix" }) }),
		on("4").state({ b: mx(noCells, { cols: 0, heads: { rows: four }, note: "4 rows" }) }),
		on("4")
			.nth(2)
			.state({ b: mx(noCells, { cols: 4, heads: { cols: four }, note: "4 columns" }) }),
		on("node").state({ b: mx(noCells, { cols: 4, heads: { rows: four, cols: four }, note: "row + column each" }) }),
		on("fills").state({ b: mx(empty4) }),
		on("zeros").state({ b: mx(M0, { note: "all 0" }) }),
		on("drew").state({ b: mx(M0, { note: "as we started by hand" }) }),
		on("even").state({ b: mx(M0, { note: "zeros for free" }) }),
	]),
})

const eRow = (cells: number[], opts: ArrOpts = {}) => arr(cells, { label: "e", indices: false, ...opts })

const matrixFill = section("matrix-fill", {
	transcript: `
		Next we record the friendships. They sit in the \`edges\` array from before, and each entry is one pair of nodes.

		A loop goes over the pairs. In each pair \`e\`, \`e[0]\` is the first node and \`e[1]\` is the second. The first line inside the loop writes a 1 in the first node's row, at the second node's column.

		Then comes the line people forget. The second line writes the same edge from the other side, the way we filled 2 cells by hand. Without it, the grid would claim that 0 is friends with 1 while 1 isn't friends with 0.
	`,
	code: {
		animation: stack(
			slot.optional("el", line("edges", "int[][] edges = { {0, 1}, {0, 2}, {1, 3} };")),
			line("decl", "int[][] matrix = new int[4][4];"),
			slot.optional("fl", line("for", "for (int[] e : edges) {")),
			slot.optional("abl", line("ab", "    matrix[e[0]][e[1]] = 1;")),
			slot.optional("bal", line("ba", "    matrix[e[1]][e[0]] = 1; // both ways")),
			slot.optional("fl", line("forEnd", "}")),
		),
		flow: [
			on("record").focus("decl"),
			on("edges").slots({ el: "shown" }).focus("edges").bright("{0, 1}, {0, 2}, {1, 3}"),
			on("loop").slots({ fl: "shown" }).focus("for", "forEnd"),
			on("pair").nth(3).focus("edges", "for").bright("{0, 1}"),
			on("line").slots({ abl: "shown" }).focus("ab"),
			on("forget").focus("ab", "forEnd"),
			on("line").nth(3).slots({ bal: "shown" }).focus("ba"),
			on("friends").nth(2).focus("edges", "for", "ab", "ba").bright("{0, 2}"),
			on("friends").nth(3).bright("{1, 3}"),
		],
	},
	component: diagram({ a: mx(M0), b: null, beside: ["b"] }, [
		on("record").state({ a: mx(M0, { tones: each([...ONES, ...ZEROS], "dim"), note: "no edges yet" }) }),
		on("edges").state({ a: mx(M0) }),
		on("pair")
			.nth(3)
			.state({ b: eRow([0, 1], { tones: { 0: "on", 1: "on" } }) }),
		on("e[0]").state({ b: eRow([0, 1], { tones: { 0: "on" }, under: { 0: "e[0]" } }) }),
		on("e[1]").state({ b: eRow([0, 1], { tones: { 1: "on" }, under: { 0: "e[0]", 1: "e[1]" } }) }),
		on("row").state({
			a: mx(M0, { heads: { rows: [0] } }),
			b: eRow([0, 1], { tones: { 0: "on" }, under: { 0: "e[0]", 1: "e[1]" } }),
		}),
		on("column").state({
			a: mx(M1, { heads: { rows: [0], cols: [1] }, tones: { "0,1": "good" } }),
			b: eRow([0, 1], { tones: { 1: "on" }, under: { 0: "e[0]", 1: "e[1]" } }),
		}),
		on("forget").state({ a: mx(M1, { tones: { "0,1": "good", "1,0": "warn" } }) }),
		on("side").state({
			a: mx(M2, { heads: { rows: [1], cols: [0] }, tones: { "0,1": "good", "1,0": "good" } }),
			b: eRow([0, 1], { under: { 0: "e[0]", 1: "e[1]" } }),
		}),
		on("Without").state({ a: mx(M1, { tones: { "0,1": "good", "1,0": "bad" } }) }),
		on("friends")
			.nth(2)
			.state({
				a: mx(M3, { tones: { "0,2": "good", "2,0": "good" } }),
				b: eRow([0, 2], { under: { 0: "e[0]", 1: "e[1]" } }),
			}),
		on("friends")
			.nth(3)
			.state({
				a: mx(M, { tones: { "1,3": "good", "3,1": "good" } }),
				b: eRow([1, 3], { under: { 0: "e[0]", 1: "e[1]" } }),
			}),
	]),
})

const matrixOutput = section("matrix-output", {
	transcript: `
		We should check our work by printing the grid. A second loop goes over the rows, and \`Arrays.toString\` turns each row into text.

		The output has 4 lines. The first is \`[0, 1, 1, 0]\`, which tells us node 0 is joined to 1 and 2. The third is \`[1, 0, 0, 0]\`, the same row 2 we read by hand.

		To check one friendship, we read one cell. \`matrix[1][3]\` gives 1, so nodes 1 and 3 are friends.
	`,
	code: {
		animation: stack(
			slot.optional("fold", line("fold", "// matrix filled as before")),
			slot.optional("fl", line("for", "for (int[] row : matrix) {")),
			slot.optional("pl", line("print", "    IO.println(Arrays.toString(row));")),
			slot.optional("fl", line("forEnd", "}")),
			slot.optional("o1", line("o1", output("[0, 1, 1, 0]"))),
			slot.optional("o2", line("o2", output("[1, 0, 0, 1]"))),
			slot.optional("o3", line("o3", output("[1, 0, 0, 0]"))),
			slot.optional("o4", line("o4", output("[0, 1, 0, 0]"))),
			slot.optional("cl", line("cell", ["IO.println(matrix[1][3]);", slot.optional("c1", output("1"))])),
		),
		base: { fold: "shown" },
		flow: [
			on("printing").focus("fold"),
			on("loop").slots({ fold: "hidden", fl: "shown" }).focus("for", "forEnd"),
			on("Arrays.toString").slots({ pl: "shown" }).focus("print").bright("Arrays.toString(row)"),
			on("output").slots({ o1: "shown", o2: "shown" }).focus("o1", "o2"),
			on("lines").slots({ o3: "shown", o4: "shown" }).focus("o3", "o4"),
			on("[0, 1, 1, 0]").focus("o1"),
			on("[1, 0, 0, 0]").focus("o3"),
			on("check").nth(2).slots({ o1: "hidden", o2: "hidden", o3: "hidden", o4: "hidden", cl: "shown" }).focus("cell"),
			on("matrix[1][3]").slots({ c1: "shown" }).sound("pop"),
		],
	},
	component: diagram({ a: slim(), b: mx(M), beside: ["b"] }, [
		on("printing").state({ b: mx(M, { heads: { rows: four } }) }),
		on("rows").state({ b: mx(M, { heads: { rows: [0] }, tones: each(["0,0", "0,1", "0,2", "0,3"], "on") }) }),
		on("output").state({ b: mx(M, { tones: each(["1,0", "1,1", "1,2", "1,3"], "on") }) }),
		on("lines").state({ b: mx(M, { tones: each(["3,0", "3,1", "3,2", "3,3"], "on") }) }),
		on("[0, 1, 1, 0]").state({
			a: slim({ tones: { 0: "on", 1: "good", 2: "good" } }),
			b: mx(M, { heads: { rows: [0] }, tones: each(["0,0", "0,1", "0,2", "0,3"], "on") }),
		}),
		on("joined").state({
			a: slim({ tones: { 0: "on", 1: "good", 2: "good" }, edgeTones: { "0-1": "good", "0-2": "good" } }),
		}),
		on("[1, 0, 0, 0]").state({
			a: slim({ tones: { 2: "on" } }),
			b: mx(M, { heads: { rows: [2] }, tones: each(["2,0", "2,1", "2,2", "2,3"], "on") }),
		}),
		on("read").state({ a: slim({ tones: { 2: "on", 0: "good" }, edgeTones: { "0-2": "good" } }) }),
		on("check")
			.nth(2)
			.state({ a: slim(), b: mx(M, { heads: { rows: [1], cols: [3] }, tones: { "1,3": "on" } }) }),
		on("matrix[1][3]").state({ b: mx(M, { heads: { rows: [1], cols: [3] }, tones: { "1,3": "good" } }) }),
		on("1")
			.nth(3)
			.state({ a: slim({ tones: { 1: "good", 3: "good" }, edgeTones: { "1-3": "good" } }) }),
	]),
})

const mesh: Cells = [
	[0, 0, "…", 0, 1],
	[1, 0, "…", 0, 0],
	["…", "…", "…", "…", "…"],
	[0, 0, "…", 0, 0],
	[0, 1, "…", 0, 0],
]
const MESH_ONES = ["0,4", "1,0", "4,1"]
const MESH_ZEROS = ["0,0", "0,1", "0,3", "1,1", "1,3", "3,0", "3,1", "3,3", "4,0", "4,3"]
const bigGrid = (opts: GridOpts = {}, cells: Cells = mesh) =>
	grid(cells, { compact: true, indices: false, label: "1,000 ×\n1,000", ...opts })

const matrixCost = section("matrix-cost", {
	transcript: `
		The matrix answers quickly, but look at what it costs. We stored 3 friendships, and it took 16 cells to do it. Of those cells, 10 hold a 0, and each 0 only says that 2 people aren't friends.

		That gets worse as the app grows. With 1,000 people the grid has 1,000 rows and 1,000 columns, which comes to 1,000,000 cells. Most people have only a handful of friends, so nearly every cell would be a 0.

		It would be better to store only the friendships that exist.
	`,
	component: diagram({ a: mx(M), b: null }, [
		on("costs").state({ a: mx(M, { note: "cost?" }) }),
		on("friendships").state({ a: mx(M, { tones: each(ONES, "good") }), b: vars({ friendships: 3 }) }),
		on("16").state({ a: mx(M, { tones: each(ONES, "good") }), b: vars({ friendships: 3, cells: 16 }) }),
		on("10").state({ a: mx(M, { tones: each(ZEROS, "dim") }), b: vars({ friendships: 3, cells: 16, zeros: 10 }) }),
		on("says").state({ a: mx(M, { tones: { ...each(ZEROS, "dim"), "0,3": "on" }, note: "0 and 3: not friends" }) }),
		on("worse").state({ a: mx(M, { note: "as the app grows?" }), b: null }),
		on("1,000").state({ a: bigGrid(), b: vars({ people: "1,000" }) }),
		on("1,000")
			.nth(2)
			.state({ b: vars({ people: "1,000", rows: "1,000" }) }),
		on("1,000")
			.nth(3)
			.state({ b: vars({ people: "1,000", rows: "1,000", columns: "1,000" }) }),
		on("1,000,000").state({ b: vars({ cells: "1,000,000" }, { tones: { cells: "bad" } }) }),
		on("handful").state({ a: bigGrid({ tones: each(MESH_ONES, "good") }) }),
		on("0")
			.nth(3)
			.state({ a: bigGrid({ tones: { ...each(MESH_ONES, "good"), ...each(MESH_ZEROS, "dim") } }) }),
		on("better").state({
			a: bigGrid(
				{ tones: each(MESH_ONES, "good") },
				mesh.map((r) => r.map((v) => (v === 0 ? null : v))),
			),
			b: vars({ keep: "only the friendships" }, { tones: { keep: "good" } }),
		}),
	]),
})

// ---------------------------------------------------------------------------
// Adjacency list
// ---------------------------------------------------------------------------

type Rows = (string | number)[][]
const A: Rows = [[1, 2], [0, 3], [0], [1]]
const A4: Rows = [
	[1, 2],
	[0, 3],
	[0, 3],
	[1, 2],
]
const NONE: Rows = [[], [], [], []]
const adj = (rows: Rows, opts: ListOpts = {}) => adjList(rows, { label: "adj", ...opts })
/** Tone every entry of the given rows */
const entries = (rows: Rows, tone: Tone, only?: readonly number[]) =>
	Object.fromEntries(
		rows.flatMap((r, ri) => (only && !only.includes(ri) ? [] : r.map((_, i) => [`${ri},${i}`, tone] as const))),
	)
const hand = (rows: Rows, opts: ListOpts = {}) => adjList(rows, { track: true, ...opts })

const listByHand = section("list-by-hand", {
	transcript: `
		Here's the second representation, and it stores only what exists. We write the 4 nodes down the left side, and next to each node we'll keep a row of its neighbours.

		The first edge joins 0 and 1. In row 0 we draw an arrow to 1, and because the friendship goes both ways, row 1 gets an arrow to 0. The edge between 0 and 2 puts 2 in row 0 and 0 in row 2. The last edge puts 3 in row 1 and 1 in row 3.

		This representation is called the **adjacency list**. Each node keeps a list of its neighbours, and nothing else.
	`,
	component: diagram({ a: slim(), b: null, beside: ["b"] }, [
		on("stores").state({ a: slim({ edgeTones: each(["0-1", "0-2", "1-3"], "on") }) }),
		on("nodes").state({ a: slim(), b: adjList(NONE) }),
		on("keep").state({ b: hand(NONE, { arrows: true }) }),
		on("edge").state({ a: slim({ edgeTones: { "0-1": "on" }, tones: { 0: "on", 1: "on" } }) }),
		on("arrow").state({ b: hand([[1], [], [], []], { tones: { 0: "on" }, cellTones: { "0,0": "good" } }) }),
		on("gets").state({ b: hand([[1], [0], [], []], { tones: { 1: "on" }, cellTones: { "1,0": "good" } }) }),
		on("edge")
			.nth(2)
			.state({ a: slim({ edgeTones: { "0-2": "on" }, tones: { 0: "on", 2: "on" } }) }),
		on("puts").state({
			b: hand([[1, 2], [0], [0], []], { tones: { 0: "on", 2: "on" }, cellTones: { "0,1": "good", "2,0": "good" } }),
		}),
		on("last").state({ a: slim({ edgeTones: { "1-3": "on" }, tones: { 1: "on", 3: "on" } }) }),
		on("puts")
			.nth(2)
			.state({ b: hand(A, { tones: { 1: "on", 3: "on" }, cellTones: { "1,1": "good", "3,0": "good" } }) }),
		on("representation")
			.nth(2)
			.state({ a: slim(), b: hand(A) }),
		on("adjacency").state({ b: hand(A, { label: "adjacency\nlist" }) }),
		on("neighbours")
			.nth(2)
			.state({ b: hand(A, { label: "adjacency\nlist", cellTones: entries(A, "on") }) }),
		on("nothing").state({ b: adjList(A, { label: "adjacency\nlist" }) }),
	]),
})

const listVsMatrix = section("list-vs-matrix", {
	transcript: `
		With both representations on screen, we can compare them. The matrix used 16 cells. The adjacency list has 6 entries, 2 for each of our 3 friendships, and there isn't a 0 anywhere.

		Finding the neighbours of 2 is as quick as before. We go to row 2, and the answer is right there. It's 0.

		Think back to the app with 1,000 people. If each person has about 10 friends, the list holds about 10,000 entries, against 1,000,000 cells for the matrix.

		The matrix still wins at checking whether 2 particular people are friends, because that takes a single cell. But most real graphs have few friendships per person, so from here on we'll use the adjacency list.
	`,
	component: diagram({ a: mx(M), b: adjList(A, { label: "list" }), c: null, beside: ["b"] }, [
		on("compare").state({ c: vars({ matrix: "?", list: "?" }) }),
		on("16").state({
			a: mx(M, { tones: each([...ONES, ...ZEROS], "on") }),
			c: vars({ matrix: "16 cells", list: "?" }),
		}),
		on("6").state({
			a: mx(M),
			b: adjList(A, { label: "list", cellTones: entries(A, "on") }),
			c: vars({ matrix: "16 cells", list: "6 entries" }),
		}),
		on("0").state({ a: mx(M, { tones: each(ZEROS, "dim") }), b: adjList(A, { label: "list" }) }),
		on("neighbours").state({ c: vars({ "neighbours of 2": "?" }) }),
		on("row").state({ b: adjList(A, { label: "list", tones: { 2: "on" } }) }),
		on("0")
			.nth(2)
			.state({
				b: adjList(A, { label: "list", tones: { 2: "on" }, cellTones: { "2,0": "good" } }),
				c: vars({ "neighbours of 2": 0 }),
			}),
		on("1,000").state({ a: mx(M), b: adjList(A, { label: "list" }), c: vars({ people: "1,000" }) }),
		on("10").state({ c: vars({ people: "1,000", friends: "~10 each" }) }),
		on("10,000").state({ c: vars({ list: "~10,000" }, { tones: { list: "good" } }) }),
		on("1,000,000").state({
			c: vars({ list: "~10,000", matrix: "1,000,000" }, { tones: { list: "good", matrix: "bad" } }),
		}),
		on("wins").state({ a: mx(M, { heads: { rows: [1], cols: [3] }, tones: { "1,3": "on" } }), c: null }),
		on("single").state({
			a: mx(M, { heads: { rows: [1], cols: [3] }, tones: { "1,3": "good" } }),
			c: vars({ "1 and 3?": "1 cell" }),
		}),
		on("few").state({ a: mx(M), c: vars({ "real graphs": "few edges each" }) }),
		on("here").state({ a: null, b: adjList(A, { label: "adj list", tones: each(four, "good") }), c: null }),
	]),
})

const declAdj = line("adj", "List<List<Integer>> adj = new ArrayList<>();")

const listOfLists = section("list-of-lists", {
	transcript: `
		To build the adjacency list in Java, we need a row of neighbours for each node. A row that grows as we add to it is an \`ArrayList<Integer>\`, which you already know.

		We need 4 of those rows, and we need to keep them together. So we store them inside one more ArrayList. That gives us a list whose items are lists, and its type is written \`List<List<Integer>>\`. We'll call it \`adj\`.

		Once it holds 4 rows, its indexes will be 0 to 3, and those match our node numbers. So \`adj.get(2)\` will be the row for node 2.
	`,
	code: {
		animation: stack(slot.optional("al", declAdj)),
		flow: [
			on("List<List<Integer>>").slots({ al: "shown" }).focus("adj").bright("List<Integer>"),
			on("adj").nth(2).bright("adj"),
		],
	},
	component: diagram({ b: adjList(A) }, [
		on("row").state({ b: adjList(A, { tones: { 0: "on" } }) }),
		on("grows").state({ b: adjList(A, { tones: { 0: "on" }, track: true }) }),
		on("ArrayList<Integer>").state({
			b: adjList(A, { tones: { 0: "pick" }, cellTones: entries(A, "pick", [0]), note: "ArrayList<Integer>" }),
		}),
		on("4").state({
			b: adjList(A, { tones: { 0: "pick", 1: "pick" }, cellTones: entries(A, "pick", [0, 1]), note: "4 rows" }),
		}),
		on("rows").state({ b: adjList(A, { tones: each(four, "pick"), cellTones: entries(A, "pick"), note: "4 rows" }) }),
		on("together").state({
			b: adjList(A, { tones: each(four, "pick"), cellTones: entries(A, "pick"), note: "kept together?" }),
		}),
		on("more").state({ b: adjList(A, { label: "outer\nArrayList", cellTones: entries(A, "pick") }) }),
		on("lists").state({
			b: adjList(A, { label: "outer\nArrayList", cellTones: entries(A, "pick"), note: "list of lists" }),
		}),
		on("List<List<Integer>>").state({ b: adjList(A, { label: "outer\nArrayList", cellTones: entries(A, "pick") }) }),
		on("adj")
			.nth(2)
			.state({ b: adjList(A, { label: "adj", cellTones: entries(A, "pick") }) }),
		on("indexes").state({ b: adjList(A, { label: "adj", heads: ["[0]", "[1]", "[2]", "[3]"] }) }),
		on("match").state({ b: adjList(A, { label: "adj", heads: ["[0]", "[1]", "[2]", "[3]"], note: "index = node" }) }),
		on("adj.get(2)").state({
			b: adjList(A, {
				label: "adj",
				heads: ["[0]", "[1]", "[2]", "[3]"],
				tones: { 2: "on" },
				cellTones: entries(A, "on", [2]),
				note: "adj.get(2)",
			}),
		}),
	]),
})

const emptyAdj = (opts: ArrOpts = {}) => arr([], { label: "adj", ghosts: 1, indices: false, ...opts })

const listEmptyRows = section("list-empty-rows", {
	transcript: `
		A new \`adj\` is completely empty. It has no rows inside it yet, so asking for \`adj.get(0)\` right now would throw an exception.

		We fix that with a short loop. It runs 4 times, and each time it adds one new, empty ArrayList to \`adj\`.

		If we print \`adj\` after the loop, we see \`[[], [], [], []]\`. Those are 4 empty rows, with one waiting for each node. Nobody has any friends recorded yet, which is how the matrix started too, with all its zeros.
	`,
	code: {
		animation: stack(
			declAdj,
			slot.optional("fl", line("for", "for (int i = 0; i < 4; i++) {")),
			slot.optional("addl", line("add", "    adj.add(new ArrayList<>());")),
			slot.optional("fl", line("forEnd", "}")),
			slot.optional("pl", line("print", ["IO.println(adj);", slot.optional("o", output("[[], [], [], []]"))])),
		),
		flow: [
			on("completely").focus("adj"),
			on("loop").slots({ fl: "shown" }).focus("for", "forEnd"),
			on("runs").slots({ addl: "shown" }).focus("add").bright("adj.add(new ArrayList<>())"),
			on("print").slots({ pl: "shown" }).focus("print"),
			on("see").slots({ o: "shown" }).sound("pop"),
		],
	},
	component: diagram({ b: emptyAdj(), c: null }, [
		on("completely").state({ b: emptyAdj({ note: "empty" }) }),
		on("rows").state({ b: emptyAdj({ note: "no rows yet" }) }),
		on("adj.get(0)").state({ b: emptyAdj({ tones: {}, note: "adj.get(0)?" }) }),
		on("throw").state({
			b: emptyAdj({ note: "adj.get(0)" }),
			c: vars({ "adj.get(0)": "exception" }, { tones: { "adj.get(0)": "bad" } }),
		}),
		on("loop").state({ c: null }),
		on("each").state({ b: adjList([[]], { label: "adj", arrows: true, tones: { 0: "good" } }) }),
		on("adds").state({ b: adjList([[], []], { label: "adj", arrows: true, tones: { 1: "good" } }) }),
		on("empty")
			.nth(2)
			.state({ b: adjList([[], [], []], { label: "adj", arrows: true, tones: { 2: "good" } }) }),
		on("adj")
			.nth(3)
			.state({ b: adjList(NONE, { label: "adj", arrows: true, tones: { 3: "good" } }) }),
		on("4")
			.nth(2)
			.state({ b: adjList(NONE, { label: "adj", arrows: true, tones: each(four, "on") }) }),
		on("waiting").state({ b: adjList(NONE, { label: "adj", arrows: true, note: "one per node" }) }),
		on("friends").state({ b: adjList(NONE, { label: "adj", arrows: true, note: "no friends yet" }) }),
		on("matrix").state({ c: vars({ matrix: "all zeros" }) }),
	]),
})

const listAddEdge = section("list-add-edge", {
	transcript: `
		Now we record our first friendship, the edge between 0 and 1. The line \`adj.get(0).add(1)\` does it in 2 moves. First \`adj.get(0)\` fetches the row for node 0, and then \`add(1)\` puts a 1 into that row.

		Print \`adj\` and we get \`[[1], [], [], []]\`. Node 0 knows about 1, but row 1 is still empty, so 1 doesn't know about 0.

		That's the both ways rule again. We add a second line, \`adj.get(1).add(0)\`, and the output becomes \`[[1], [0], [], []]\`.
	`,
	code: {
		animation: stack(
			slot.optional("l1", line("ab", "adj.get(0).add(1);")),
			slot.optional("l2", line("ba", "adj.get(1).add(0); // both ways")),
			slot.optional(
				"pl",
				line("print", [
					"IO.println(adj);",
					slot.optional("o1", output("[[1], [], [], []]")),
					slot.optional("o2", output("[[1], [0], [], []]")),
				]),
			),
		),
		flow: [
			on("adj.get(0).add(1)").slots({ l1: "shown" }).focus("ab"),
			on("adj.get(0)").nth(2).bright("adj.get(0)"),
			on("add(1)").bright(".add(1)"),
			on("Print").slots({ pl: "shown" }).focus("print"),
			on("get").slots({ o1: "shown" }).sound("pop"),
			on("adj.get(1).add(0)").slots({ l2: "shown", o1: "hidden" }).focus("ba"),
			on("becomes").slots({ o2: "shown" }).focus("print").sound("success"),
		],
	},
	component: diagram({ a: slim({ edgeTones: { "0-1": "on" } }), b: adj(NONE, { arrows: true }), beside: ["b"] }, [
		on("edge").state({ a: slim({ edgeTones: { "0-1": "on" }, tones: { 0: "on", 1: "on" } }) }),
		on("adj.get(0)")
			.nth(2)
			.state({ b: adj(NONE, { arrows: true, tones: { 0: "on" } }) }),
		on("add(1)").state({
			b: adj([[1], [], [], []], { arrows: true, tones: { 0: "on" }, cellTones: { "0,0": "good" } }),
		}),
		on("row")
			.nth(3)
			.state({ b: adj([[1], [], [], []], { arrows: true, tones: { 1: "warn" }, note: "1 knows nothing" }) }),
		on("both").state({
			a: slim({ edgeTones: { "0-1": "on" }, edgeTags: { "0-1": "both" }, tones: { 0: "on", 1: "on" } }),
		}),
		on("adj.get(1).add(0)").state({
			b: adj([[1], [0], [], []], { arrows: true, tones: { 1: "on" }, cellTones: { "1,0": "good" } }),
		}),
		on("becomes").state({ b: adj([[1], [0], [], []], { arrows: true }) }),
	]),
})

const listInJava = section("list-in-java", {
	transcript: `
		Writing 2 lines for every friendship would be a lot of typing. So we bring back the \`edges\` array and a loop, as we did for the matrix.

		For each pair, the loop adds the second node to the first node's row, and then the first node to the second node's row.

		Printing \`adj\` now gives \`[[1, 2], [0, 3], [0], [1]]\`, which matches the rows we drew by hand. And the question we started with takes a single call. \`adj.get(2)\` returns \`[0]\`, the neighbours of 2.
	`,
	code: {
		animation: stack(
			slot.optional("handl", stack(line("h1", "adj.get(0).add(1);"), line("h2", "adj.get(1).add(0); // both ways"))),
			slot.optional("el", line("edges", "int[][] edges = { {0, 1}, {0, 2}, {1, 3} };")),
			slot.optional("fl", line("for", "for (int[] e : edges) {")),
			slot.optional("abl", line("ab", "    adj.get(e[0]).add(e[1]);")),
			slot.optional("bal", line("ba", "    adj.get(e[1]).add(e[0]); // both ways")),
			slot.optional("fl", line("forEnd", "}")),
			slot.optional("pl", stack(line("print", "IO.println(adj);"), line("out", output("[[1, 2], [0, 3], [0], [1]]")))),
			slot.optional("gl", line("get2", ["IO.println(adj.get(2));", slot.optional("o2", output("[0]"))])),
		),
		base: { handl: "shown" },
		flow: [
			on("lines").focus("h1", "h2"),
			on("bring").slots({ handl: "hidden", el: "shown" }).focus("edges"),
			on("loop").slots({ fl: "shown" }).focus("for", "forEnd"),
			on("pair").bright("{0, 1}"),
			on("adds").slots({ abl: "shown" }).focus("ab"),
			on("then").slots({ bal: "shown" }).focus("ba"),
			on("row").nth(2).bright("{0, 2}").bright("{1, 3}"),
			on("gives").slots({ el: "hidden", pl: "shown" }).focus("print", "out"),
			on("takes").slots({ gl: "shown" }).focus("get2"),
			on("adj.get(2)").slots({ o2: "shown" }).sound("success"),
		],
	},
	component: diagram({ b: adj([[1], [0], [], []]) }, [
		on("lines").state({ b: adj([[1], [0], [], []], { cellTones: { "0,0": "dim", "1,0": "dim" } }) }),
		on("bring").state({ b: adj(NONE, { arrows: true }) }),
		on("row").state({ b: adj([[1], [], [], []], { arrows: true, cellTones: { "0,0": "good" } }) }),
		on("then").state({ b: adj([[1], [0], [], []], { arrows: true, cellTones: { "1,0": "good" } }) }),
		on("row")
			.nth(2)
			.state({ b: adj(A, { cellTones: { "0,1": "good", "2,0": "good", "1,1": "good", "3,0": "good" } }) }),
		on("gives").state({ b: adj(A) }),
		on("rows").state({ b: adj(A, { cellTones: entries(A, "on"), note: "as drawn by hand" }) }),
		on("question").state({ b: adj(A, { tones: { 2: "on" } }) }),
		on("neighbours").state({ b: adj(A, { tones: { 2: "good" }, cellTones: { "2,0": "good" } }) }),
	]),
})

// ---------------------------------------------------------------------------
// Breadth first search
// ---------------------------------------------------------------------------

/** The queue, front on the left */
const q = (cells: (number | string)[], opts: ArrOpts = {}) =>
	arr(cells, {
		label: "queue",
		indices: false,
		ghosts: cells.length ? 0 : 1,
		under: cells.length ? { 0: "front" } : {},
		...opts,
	})
const order = (cells: (number | string)[], opts: ArrOpts = {}) =>
	arr(cells, { label: "order", indices: false, ...opts })
const visitedRow = (marked: readonly number[], opts: ArrOpts = {}) =>
	arr(
		four.map((i) => (marked.includes(i) ? "true" : "false")),
		{ label: "visited", ...opts },
	)

const traversal = section("traversal", {
	transcript: `
		Our graph is stored, so we can put it to work. Person 0 is throwing a party and posts an invite. The app should show it to everyone connected to 0, whether that's a friend or a friend of a friend.

		To do that, the program has to start at node 0 and visit every node it can reach by following edges. Visiting the nodes of a graph this way, one by one, is called a **traversal**.

		It sounds like a small job. There's a trap in it, though, and we're going to walk straight into it.
	`,
	component: diagram({ a: friends(), b: adj(A), beside: ["b"] }, [
		on("stored").state({ b: adj(A, { cellTones: entries(A, "on") }) }),
		on("party").state({
			a: friends({ badges: { 0: "✉" }, badgeTones: { 0: "pick" }, tags: { 0: "party" } }),
			b: adj(A),
		}),
		on("connected").state({
			a: friends({ badges: { 0: "✉" }, badgeTones: { 0: "pick" }, tones: { 1: "on", 2: "on", 3: "on" } }),
		}),
		on("friend").state({
			a: friends({
				badges: { 0: "✉" },
				badgeTones: { 0: "pick" },
				tones: { 1: "on", 2: "on", 3: "on" },
				tags: { 1: "friend", 2: "friend" },
			}),
		}),
		on("friend")
			.nth(3)
			.state({
				a: friends({
					badges: { 0: "✉" },
					badgeTones: { 0: "pick" },
					tones: { 1: "on", 2: "on", 3: "on" },
					tags: { 1: "friend", 2: "friend", 3: "friend of a friend" },
				}),
			}),
		on("start").state({ a: friends({ tones: { 0: "on" }, tags: { 0: "start" } }) }),
		on("reach").state({
			a: friends({ tones: { 0: "on" }, tags: { 0: "start", 3: "reachable" }, outlined: [1, 2, 3] }),
			b: adj(A),
		}),
		on("Visiting").state({ a: friends({ tones: { 0: "on" }, dot: 0, tags: { 0: "visit" } }), b: null }),
		on("one").state({
			a: friends({ tones: { 0: "good", 1: "on" }, dot: 1, tags: { 1: "visit" }, note: "one by one" }),
		}),
		on("traversal").state({
			a: friends({ tones: { 0: "good", 1: "good", 2: "good", 3: "good" }, note: "traversal" }),
		}),
		on("trap").state({
			a: friends({ note: "traversal", edgeTones: { "0-1": "warn" }, edgeTags: { "0-1": "trap?" } }),
		}),
	]),
})

const walk = (steps: (number | string)[], opts: ArrOpts = {}) => arr(steps, { label: "walk", indices: false, ...opts })

const visited = section("visited", {
	transcript: `
		Here's the obvious plan. We start at 0, look up its neighbours, and move to the first one. Then we do the same from there.

		From 0, the first neighbour is 1, so we move to 1. The neighbours of 1 are 0 and 3, and the first of those is 0, so we move back to 0. From 0 we go to 1 again, and the walk never ends.

		The fix is to remember where we've been. Each node gets a **visited** mark the first time we reach it, and we never go to a marked node again.
	`,
	component: diagram({ a: friends({ dot: 0 }), b: adj(A), c: null, beside: ["b"] }, [
		on("obvious").state({ a: friends({ dot: 0, tags: { 0: "start" } }) }),
		on("neighbours").state({ a: friends({ dot: 0, tones: { 0: "on" } }), b: adj(A, { tones: { 0: "on" } }) }),
		on("first").state({ b: adj(A, { tones: { 0: "on" }, cellTones: { "0,0": "on" } }) }),
		on("same").state({ a: friends({ dot: 0, tones: { 0: "on" }, tags: { 1: "next" } }) }),
		on("move")
			.nth(2)
			.state({ a: friends({ dot: 1, tones: { 1: "on" }, edgeTones: { "0-1": "on" } }), b: adj(A), c: walk([0, 1]) }),
		on("neighbours")
			.nth(2)
			.state({ b: adj(A, { tones: { 1: "on" } }) }),
		on("first")
			.nth(3)
			.state({ b: adj(A, { tones: { 1: "on" }, cellTones: { "1,0": "on" } }) }),
		on("back").state({
			a: friends({ dot: 0, tones: { 0: "on" }, edgeTones: { "0-1": "on" } }),
			b: adj(A),
			c: walk([0, 1, 0]),
		}),
		on("again").state({
			a: friends({ dot: 1, tones: { 1: "on" }, edgeTones: { "0-1": "warn" } }),
			c: walk([0, 1, 0, 1, 0, 1, "…"], { tones: { 6: "bad" } }),
		}),
		on("never").state({
			a: friends({ dot: 0, tones: { 2: "dim", 3: "dim" }, edgeTones: { "0-1": "bad" } }),
			c: walk([0, 1, 0, 1, 0, 1, "…"], { tones: each([0, 1, 2, 3, 4, 5, 6], "bad"), note: "never ends" }),
		}),
		on("fix").state({ a: friends({ dot: 0 }), c: null }),
		on("visited").state({ a: friends({ dot: 0, tones: { 0: "good" }, ...ticked([0]) }) }),
		on("reach").state({
			a: friends({ dot: 1, tones: { 0: "good", 1: "good" }, edgeTones: { "0-1": "on" }, ...ticked([0, 1]) }),
		}),
		on("marked").state({
			a: friends({ dot: 1, tones: { 0: "good", 1: "good" }, ...ticked([0, 1]) }),
			b: adj(A, { tones: { 1: "on" }, crossed: ["1,0"], cellTones: { "1,1": "on" } }),
		}),
	]),
})

const level = (n: number) => (n === 0 ? "pick" : n === 1 ? "on" : "warn") as Tone

const bfsIdea = section("bfs-idea", {
	transcript: `
		With the visited mark, we can't walk in circles anymore. But following only the first neighbour would still skip node 2. So we need a plan for which node to visit next.

		A natural plan is closest first. We visit the start, then every node 1 edge away, then every node 2 edges away. It moves outward like a ripple when a stone drops into water.

		On our graph, that means 0 first, then its friends 1 and 2, and then 3, who is a friend of a friend. Visiting in this order is called **breadth first search**, or **BFS** for short.
	`,
	component: diagram({ a: friends({ dot: 1, tones: { 0: "good", 1: "good" }, ...ticked([0, 1]) }), c: null }, [
		on("circles").state({
			a: friends({ dot: 1, tones: { 0: "good", 1: "good" }, ...ticked([0, 1]), note: "no circles" }),
		}),
		on("neighbour").state({
			a: friends({
				dot: 3,
				tones: { 0: "good", 1: "good", 3: "good" },
				edgeTones: { "1-3": "on" },
				...ticked([0, 1, 3]),
			}),
		}),
		on("skip").state({
			a: friends({
				dot: 3,
				tones: { 0: "good", 1: "good", 2: "dim", 3: "good" },
				...ticked([0, 1, 3]),
				tags: { 2: "skipped" },
			}),
		}),
		on("plan").state({ a: friends(), c: order([], { ghosts: 4, label: "visit next" }) }),
		on("closest").state({ a: friends({ tags: { 0: "start" } }) }),
		on("visit")
			.nth(3)
			.state({ a: friends({ tones: { 0: level(0) }, badges: { 0: 0 }, tags: { 0: "start" } }) }),
		on("away").state({
			a: friends({
				tones: { 0: level(0), 1: level(1), 2: level(1) },
				badges: { 0: 0, 1: 1, 2: 1 },
				tags: { 2: "1 edge away" },
			}),
		}),
		on("away")
			.nth(2)
			.state({
				a: friends({
					tones: { 0: level(0), 1: level(1), 2: level(1), 3: level(2) },
					badges: { 0: 0, 1: 1, 2: 1, 3: 2 },
					tags: { 3: "2 edges away" },
				}),
			}),
		on("ripple").state({
			a: friends({
				tones: { 0: level(0), 1: level(1), 2: level(1), 3: level(2) },
				badges: { 0: 0, 1: 1, 2: 1, 3: 2 },
				note: "a ripple",
			}),
		}),
		on("0").state({ c: order([0], { ghosts: 3, label: "visit next", tones: { 0: level(0) } }) }),
		on("2")
			.nth(3)
			.state({
				c: order([0, 1, 2], { ghosts: 1, label: "visit next", tones: { 0: level(0), 1: level(1), 2: level(1) } }),
			}),
		on("3").state({
			c: order([0, 1, 2, 3], {
				label: "visit next",
				tones: { 0: level(0), 1: level(1), 2: level(1), 3: level(2) },
			}),
		}),
		on("friend")
			.nth(3)
			.state({
				a: friends({
					tones: { 0: level(0), 1: level(1), 2: level(1), 3: level(2) },
					badges: { 0: 0, 1: 1, 2: 1, 3: 2 },
					tags: { 3: "friend of a friend" },
				}),
			}),
		on("breadth").state({
			a: friends({
				tones: { 0: level(0), 1: level(1), 2: level(1), 3: level(2) },
				badges: { 0: 0, 1: 1, 2: 1, 3: 2 },
				note: "breadth first search",
			}),
		}),
		on("BFS").state({
			a: friends({
				tones: { 0: level(0), 1: level(1), 2: level(1), 3: level(2) },
				badges: { 0: 0, 1: 1, 2: 1, 3: 2 },
				note: "BFS",
			}),
		}),
	]),
})

const bfsQueue = section("bfs-queue", {
	transcript: `
		To visit in that order, we need to remember who is waiting for a visit. A queue does that for us. You met it as the line after class, where people join at the back and leave from the front.

		We start by marking 0 as visited and putting it in the queue. Then we take 0 out of the front and look at its neighbours, 1 and 2. Neither has a mark, so we mark them both and add them to the back.

		The queue now holds 1 and 2. Because the friends of 0 went in first, they'll come out before anyone further away.
	`,
	component: diagram({ a: friends(), b: null, c: null, beside: ["b"] }, [
		on("remember").state({ b: arr([], { ghosts: 1, indices: false, label: "waiting" }) }),
		on("queue").state({ b: q([], { note: "front ← → back" }) }),
		on("line").state({ b: q([], { note: "like a line" }) }),
		on("join").state({ b: q([], { note: "join at the back" }) }),
		on("leave").state({ b: q([], { note: "leave from the front" }) }),
		on("visited").state({ a: friends({ ...ticked([0]) }), b: q([]) }),
		on("queue")
			.nth(2)
			.state({ b: q([0]) }),
		on("out").state({ a: friends({ tones: { 0: "on" }, ...ticked([0]) }), b: q([]), c: order([0]) }),
		on("neighbours").state({
			a: friends({ tones: { 0: "on" }, edgeTones: { "0-1": "on", "0-2": "on" }, ...ticked([0]) }),
		}),
		on("mark")
			.nth(2)
			.state({
				a: friends({ tones: { 0: "on" }, edgeTones: { "0-1": "on", "0-2": "on" }, ...ticked([0, 1]) }),
				b: q([1]),
			}),
		on("add").state({
			a: friends({ tones: { 0: "on" }, edgeTones: { "0-1": "on", "0-2": "on" }, ...ticked([0, 1, 2]) }),
			b: q([1, 2]),
		}),
		on("holds").state({ a: friends({ ...ticked([0, 1, 2]) }), b: q([1, 2], { tones: { 0: "on", 1: "on" } }) }),
		on("first").state({ b: q([1, 2], { tones: { 0: "good", 1: "good" }, note: "come out first" }) }),
		on("away").state({ a: friends({ tones: { 3: "dim" }, ...ticked([0, 1, 2]), tags: { 3: "later" } }) }),
	]),
})

const card = (active: number) => flow(["take front", "look", "mark + add"], { active })
const at = (current: number | undefined, marked: readonly number[], opts: GraphOpts = {}) =>
	friends({ ...(current === undefined ? {} : { tones: { [current]: "on" } }), ...ticked(marked), ...opts })

const bfsByHand = section("bfs-by-hand", {
	transcript: `
		We keep going with the same 3 moves. Take a node from the front, look at its neighbours, then mark and add the ones without a mark.

		Node 1 comes out. Its neighbours are 0 and 3. We skip 0 because it's marked. Node 3 gets a mark and joins the queue, which now holds 2 and 3.

		What happens when 2 comes out? Its only neighbour is 0, which is marked, so nothing is added. Then 3 comes out and finds 1 already marked. The queue is empty, and that's our signal to stop. We visited 0, 1, 2 and 3, in that order.
	`,
	component: diagram({ a: at(undefined, [0, 1, 2]), b: q([1, 2]), c: order([0]), beside: ["b"] }, [
		on("3").state({ c: card(-1) }),
		on("Take").state({ c: card(0) }),
		on("look").state({ c: card(1) }),
		on("mark").state({ c: card(2) }),
		on("comes").state({ a: at(1, [0, 1, 2]), b: q([2]), c: order([0, 1]) }),
		on("skip").state({ a: at(1, [0, 1, 2], { edgeTones: { "0-1": "on" }, tags: { 0: "skip" } }) }),
		on("3")
			.nth(3)
			.state({ a: at(1, [0, 1, 2, 3], { edgeTones: { "1-3": "on" } }) }),
		on("queue").state({ b: q([2, 3], { tones: { 1: "good" } }) }),
		on("2")
			.nth(2)
			.state({ b: q([2, 3], { tones: { 0: "warn" }, under: { 0: "?" } }) }),
		on("only").state({
			a: at(2, [0, 1, 2, 3], { edgeTones: { "0-2": "on" }, tags: { 0: "skip" } }),
			b: q([3]),
			c: order([0, 1, 2]),
		}),
		on("nothing").state({ b: q([3], { note: "nothing added" }) }),
		on("comes")
			.nth(3)
			.state({
				a: at(3, [0, 1, 2, 3], { edgeTones: { "1-3": "on" }, tags: { 1: "skip" } }),
				b: q([]),
				c: order([0, 1, 2, 3]),
			}),
		on("queue")
			.nth(2)
			.state({ b: q([], { note: "empty" }) }),
		on("stop").state({ a: at(undefined, [0, 1, 2, 3]), b: q([], { note: "empty: stop" }) }),
		on("visited").state({ c: order([0, 1, 2, 3], { tones: each([0, 1, 2, 3], "good") }) }),
	]),
})

const setupLines = stack(
	slot.optional("vl", line("vis", "boolean[] visited = new boolean[4];")),
	slot.optional("ql", line("queue", "var queue = new ArrayDeque<Integer>();")),
	slot.optional("sl", line("start", "visited[0] = true;")),
	slot.optional("ol", line("offer0", "queue.offer(0);")),
)

const bfsSetup = section("bfs-setup", {
	since: { version: 10, feature: "var" },
	transcript: `
		Now we translate those moves into Java, starting with the 2 things we tracked by hand.

		The marks go in \`boolean[] visited = new boolean[4]\`. A new \`boolean\` array starts with every entry \`false\`, so nobody is marked yet.

		The queue is an \`ArrayDeque<Integer>\`, which is Java's everyday queue. Its \`offer\` method adds an item at the back.

		Then we set up the start the way we did on paper. \`visited[0] = true\` marks node 0, and \`queue.offer(0)\` puts it in the queue.
	`,
	code: {
		animation: setupLines,
		flow: [
			on("boolean[]").slots({ vl: "shown" }).focus("vis"),
			on("false").bright("new boolean[4]"),
			on("ArrayDeque<Integer>").slots({ ql: "shown" }).focus("queue"),
			on("offer").bright("ArrayDeque<Integer>"),
			on("visited[0]").slots({ sl: "shown" }).focus("start"),
			on("queue.offer(0)").slots({ ol: "shown" }).focus("offer0"),
		],
	},
	component: diagram({ a: small(), b: null, c: null, beside: ["b"] }, [
		on("tracked").state({ a: small({ badges: { 0: "", 1: "", 2: "", 3: "" }, note: "marks, queue" }) }),
		on("boolean[]").state({ a: small() }),
		on("false").state({ c: visitedRow([]) }),
		on("ArrayDeque<Integer>").state({ b: q([]) }),
		on("offer").state({ b: q([], { note: "offer" }) }),
		on("back").state({ b: q([], { note: "offer → back" }) }),
		on("way").state({ a: small({ tags: { 0: "start" } }) }),
		on("visited[0]").state({ a: small({ ...ticked([0]) }), c: visitedRow([0], { tones: { 0: "good" } }) }),
		on("queue.offer(0)").state({ b: q([0], { tones: { 0: "good" } }), c: visitedRow([0]) }),
	]),
})

const loopLines = (inner: ReturnType<typeof stack>) =>
	stack(
		slot.optional("fold", line("fold", "// visited and queue, as before")),
		slot.optional("wl", line("while", "while (!queue.isEmpty()) {")),
		slot.optional("pl", line("poll", "    int person = queue.poll();")),
		slot.optional(
			"prl",
			line("print", [
				'    IO.print(person + " ");',
				slot.optional("o0", output("0")),
				slot.optional("o", output("0 1 2 3")),
			]),
		),
		inner,
		slot.optional("wl", line("wEnd", "}")),
	)

const bfsLoop = section("bfs-loop", {
	transcript: `
		Our walk by hand ended when the queue was empty, so the loop is written the same way. \`while (!queue.isEmpty())\` keeps going as long as somebody is waiting.

		Inside the loop, \`queue.poll()\` takes the node at the front out of the queue and hands it to us. We store it in a variable called \`person\`.

		For now we print \`person\`, so we can see the visiting order. If we ran the code at this point, it would print 0 and stop, because nothing puts anyone else into the queue. That's the piece we add next.
	`,
	code: {
		animation: stack(
			slot("setup", {
				full: stack(
					line("vis", "boolean[] visited = new boolean[4];"),
					line("queue", "var queue = new ArrayDeque<Integer>();"),
					line("start", "visited[0] = true;"),
					line("offer0", "queue.offer(0);"),
				),
				fold: line("fold", "// visited and queue, as before"),
			}),
			slot.optional("wl", line("while", "while (!queue.isEmpty()) {")),
			slot.optional("pl", line("poll", "    int person = queue.poll();")),
			slot.optional("prl", line("print", ['    IO.print(person + " ");', slot.optional("o0", output("0"))])),
			slot.optional("todol", line("todo", "    // neighbours go here")),
			slot.optional("wl", line("wEnd", "}")),
		),
		base: { setup: "full" },
		flow: [
			on("ended").slots({ setup: "fold" }),
			on("while").slots({ wl: "shown" }).focus("while", "wEnd").bright("queue.isEmpty()"),
			on("queue.poll()").slots({ pl: "shown" }).focus("poll").bright("queue.poll()"),
			on("person").focus("poll").bright("person"),
			on("print").slots({ prl: "shown" }).focus("print"),
			on("ran").focus("while", "poll", "print", "wEnd"),
			on("0").slots({ o0: "shown" }).sound("pop"),
			on("piece").slots({ todol: "shown" }).focus("todo"),
		],
	},
	component: diagram({ a: small({ ...ticked([0]) }), b: q([0]), beside: ["b"] }, [
		on("empty").state({ b: q([0], { note: "until empty" }) }),
		on("while").state({ b: q([0], { note: "not empty" }) }),
		on("out").state({ b: q([]) }),
		on("us").state({ a: small({ tones: { 0: "on" }, ...ticked([0]) }) }),
		on("person").state({ a: small({ tones: { 0: "on" }, tags: { 0: "person" }, ...ticked([0]) }) }),
		on("0").state({ b: q([], { note: "empty: stop" }) }),
	]),
})

const bfsNeighbours = section("bfs-neighbours", {
	since: { version: 10, feature: "var" },
	transcript: `
		The last piece handles the neighbours. \`adj.get(person)\` is that person's row in the adjacency list, and a for-each loop goes through it, calling each neighbour \`friend\`.

		The first line inside checks the mark. When \`visited[friend]\` is \`true\`, \`continue\` moves on to the next friend.

		Otherwise the friend is new to us. We set \`visited[friend] = true\` and then call \`queue.offer(friend)\`, which is the same mark and add we did by hand.

		Run the program, and it prints \`0 1 2 3\`. That's the order we found on paper.
	`,
	code: {
		animation: loopLines(
			stack(
				slot.optional("todol", line("todo", "    // neighbours go here")),
				slot.optional("forl", line("for", "    for (int friend : adj.get(person)) {")),
				slot.optional("ifl", line("if", "        if (visited[friend]) continue;")),
				slot.optional("mkl", line("mark", "        visited[friend] = true;")),
				slot.optional("ofl", line("offer", "        queue.offer(friend);")),
				slot.optional("forl", line("forEnd", "    }")),
				slot.optional("innerl", line("inner", "    // mark and add new friends")),
			),
		),
		base: { wl: "shown", pl: "shown", prl: "shown", todol: "shown" },
		flow: [
			on("piece").focus("todo"),
			on("adj.get(person)").slots({ todol: "hidden", forl: "shown" }).focus("for", "forEnd"),
			on("loop").focus("for").bright("friend"),
			on("line").slots({ wl: "hidden", pl: "hidden", prl: "hidden", ifl: "shown" }).focus("if"),
			on("visited[friend]").bright("visited[friend]"),
			on("continue").bright("continue"),
			on("visited[friend]").nth(2).slots({ mkl: "shown" }).focus("mark"),
			on("queue.offer(friend)").slots({ ofl: "shown" }).focus("offer"),
			on("add").focus("mark", "offer"),
			on("Run")
				.slots({ forl: "hidden", ifl: "hidden", mkl: "hidden", ofl: "hidden", innerl: "shown", pl: "shown" })
				.focus.all(),
			on("program").slots({ wl: "shown" }).focus.all(),
			on("0 1 2 3").slots({ prl: "shown", o: "shown" }).focus.all().sound("success"),
		],
	},
	component: diagram(
		{
			a: small({ tones: { 0: "on" }, tags: { 0: "person" }, ...ticked([0]) }),
			b: q([]),
			c: null,
			beside: ["b"],
		},
		[
			on("adj.get(person)").state({
				a: small({
					tones: { 0: "on" },
					tags: { 0: "person" },
					edgeTones: { "0-1": "on", "0-2": "on" },
					...ticked([0]),
				}),
			}),
			on("friend").state({
				a: small({
					tones: { 0: "on", 1: "on" },
					tags: { 0: "person", 1: "friend" },
					edgeTones: { "0-1": "on" },
					...ticked([0]),
				}),
			}),
			on("line").state({ c: visitedRow([0], { tones: { 1: "on" } }) }),
			on("new").state({
				a: small({
					tones: { 0: "on", 1: "on" },
					tags: { 0: "person", 1: "new" },
					edgeTones: { "0-1": "on" },
					...ticked([0]),
				}),
			}),
			on("visited[friend]")
				.nth(2)
				.state({
					a: small({
						tones: { 0: "on", 1: "good" },
						tags: { 0: "person", 1: "friend" },
						edgeTones: { "0-1": "on" },
						...ticked([0, 1]),
					}),
					c: visitedRow([0, 1], { tones: { 1: "good" } }),
				}),
			on("queue.offer(friend)").state({ b: q([1], { tones: { 0: "good" } }) }),
			on("Run").state({ a: small({ ...ticked([0, 1, 2, 3]) }), b: q([], { note: "empty" }), c: visitedRow(four) }),
			on("0 1 2 3").state({ a: small({ tones: each(four, "good"), ...ticked([0, 1, 2, 3]) }) }),
			on("found").state({ b: null, c: order([0, 1, 2, 3], { tones: each(four, "good"), note: "as on paper" }) }),
		],
	),
})

// ---------------------------------------------------------------------------
// Later groups
// ---------------------------------------------------------------------------

const gridGraphs = section("grid-graphs", {
	transcript: `
		Mazes and game boards are grids: graphs in disguise. A cell's **neighbors** are up, down, left and right.

		Two little arrays hold those moves. The same position in both is one move, so one loop tries all 4.

		From the middle, you get \`b h d f\`.

		From the top left corner, the first move goes off the board, and Java throws. Check the bounds first, and the corner gets just \`d b\`.
	`,
	code: {
		animation: stack(
			line("g", 'String[] g = { "abc", "def", "ghi" };'),
			line("dr", "int[] dr = { -1, 1, 0, 0 }; // up, down"),
			line("dc", "int[] dc = { 0, 0, -1, 1 }; // left, right"),
			line("start", [
				"int r = ",
				slot("pos", { mid: "1", corner: "0" }),
				", c = ",
				slot("pos", { mid: "1", corner: "0" }),
				";",
			]),
			line("for", "for (int k = 0; k < 4; k++) {"),
			line("nb", "    int nr = r + dr[k], nc = c + dc[k];"),
			slot.optional(
				"bounds",
				stack(
					line("bounds", "    if (nr < 0 || nc < 0) continue;"),
					line("bounds2", "    if (nr > 2 || nc > 2) continue;"),
				),
			),
			line("print", [
				"    IO.print(g[nr].charAt(nc));",
				slot.optional("o1", output("bhdf")),
				slot.optional("o3", output("db")),
			]),
			line("forEnd", "}"),
			slot.optional("crash", line("crash", output("ArrayIndexOutOfBoundsException"))),
		),
		flow: [
			on("Mazes").focus("g"),
			on("neighbors").focus("g", "dr", "dc"),
			on("arrays").focus("dr", "dc"),
			on("position").bright("-1, 1, 0, 0").bright("0, 0, -1, 1"),
			on("loop").focus("for", "nb").cursor("dr[k]"),
			on("middle").focus("start"),
			on("get").nth(1).slots({ o1: "shown" }).focus("print"),
			on("corner").nth(1).slots({ pos: "corner", o1: "hidden" }).focus("start").sound("whoosh"),
			on("off").focus("nb", "print").squiggle("g[nr]"),
			on("Java").slots({ crash: "shown" }).focus("crash").sound("derp"),
			on("check").slots({ bounds: "shown", crash: "hidden" }).focus("bounds", "bounds2").sound("whoosh"),
			on("just").slots({ o3: "shown" }).focus("print").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("Mazes").state({
			a: grid(
				[
					["a", "b", "c"],
					["d", "e", "f"],
					["g", "h", "i"],
				],
				{ label: "g" },
			),
		}),
		on("neighbors").state({
			a: grid(
				[
					["a", "b", "c"],
					["d", "e", "f"],
					["g", "h", "i"],
				],
				{ label: "g", tones: { "1,1": "on", "0,1": "pick", "2,1": "pick", "1,0": "pick", "1,2": "pick" } },
			),
		}),
		on("arrays").state({
			a: grid(
				[
					["a", "b", "c"],
					["d", "e", "f"],
					["g", "h", "i"],
				],
				{ label: "g" },
			),
		}),
		on("middle").state({
			a: grid(
				[
					["a", "b", "c"],
					["d", "e", "f"],
					["g", "h", "i"],
				],
				{ label: "g", tones: { "1,1": "on" } },
			),
		}),
		on("get")
			.nth(1)
			.state({
				a: grid(
					[
						["a", "b", "c"],
						["d", "e", "f"],
						["g", "h", "i"],
					],
					{ label: "g", tones: { "1,1": "on", "0,1": "good", "2,1": "good", "1,0": "good", "1,2": "good" } },
				),
			}),
		on("corner")
			.nth(1)
			.state({
				a: grid(
					[
						["a", "b", "c"],
						["d", "e", "f"],
						["g", "h", "i"],
					],
					{ label: "g", tones: { "0,0": "on" } },
				),
			}),
		on("off").state({
			a: grid(
				[
					["a", "b", "c"],
					["d", "e", "f"],
					["g", "h", "i"],
				],
				{ label: "g", tones: { "0,0": "bad" }, note: "up: row -1" },
			),
		}),
		on("just").state({
			a: grid(
				[
					["a", "b", "c"],
					["d", "e", "f"],
					["g", "h", "i"],
				],
				{ label: "g", tones: { "0,0": "on", "1,0": "good", "0,1": "good" } },
			),
		}),
	]),
})

const dfs = section("dfs-islands", {
	transcript: `
		A map seen from above: \`1\` is land and \`0\` is water. How many islands are there?

		Walk over every cell. Stepping on land means a new island, so add 1 to \`count\`.

		An island has many cells, though, and you don't want to count it again. So right away, **sink** it: turn all its land into water. Each island is counted exactly once.

		The answer is \`3\`.
	`,
	code: {
		animation: stack(
			line("m1", 'char[][] map = { "11001".toCharArray(),'),
			line("m2", '                 "10011".toCharArray(),'),
			line("m3", '                 "00100".toCharArray() };'),
			line("count", "int count = 0;"),
			line("r", "for (int r = 0; r < 3; r++)"),
			line("c", "    for (int c = 0; c < 5; c++)"),
			line("hit", "        if (map[r][c] == '1') {"),
			line("inc", "            count++;"),
			line("sink", "            sink(map, r, c);"),
			line("hitEnd", "        }"),
			line("print", ["IO.println(count);", slot.optional("out", output("3"))]),
		),
		flow: [
			on("map").focus("m1", "m2", "m3"),
			on("Walk").focus("r", "c"),
			on("land").nth(2).focus("hit"),
			on("add").focus("inc").cursor("count++"),
			on("again").focus("m1", "m2"),
			on("sink").nth(1).focus("sink").cursor("sink(map, r, c)"),
			on("exactly").focus("hit", "inc", "sink"),
			on("answer").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("map").state({
			a: grid(
				[
					["1", "1", "0", "0", "1"],
					["1", "0", "0", "1", "1"],
					["0", "0", "1", "0", "0"],
				],
				{ label: "map" },
			),
		}),
		on("Walk").state({
			a: grid(
				[
					["1", "1", "0", "0", "1"],
					["1", "0", "0", "1", "1"],
					["0", "0", "1", "0", "0"],
				],
				{ label: "map", tones: { "0,0": "on" } },
			),
		}),
		on("add").state({
			a: grid(
				[
					["1", "1", "0", "0", "1"],
					["1", "0", "0", "1", "1"],
					["0", "0", "1", "0", "0"],
				],
				{ label: "map", tones: { "0,0": "good" }, note: "count 1" },
			),
		}),
		on("again").state({
			a: grid(
				[
					["1", "1", "0", "0", "1"],
					["1", "0", "0", "1", "1"],
					["0", "0", "1", "0", "0"],
				],
				{ label: "map", tones: { "0,0": "warn", "0,1": "warn", "1,0": "warn" }, note: "count 1" },
			),
		}),
		on("sink")
			.nth(1)
			.state({
				a: grid(
					[
						["0", "0", "0", "0", "1"],
						["0", "0", "0", "1", "1"],
						["0", "0", "1", "0", "0"],
					],
					{ label: "map", tones: { "0,0": "dim", "0,1": "dim", "1,0": "dim" }, note: "count 1" },
				),
			}),
		on("answer").state({
			a: grid(
				[
					["0", "0", "0", "0", "0"],
					["0", "0", "0", "0", "0"],
					["0", "0", "0", "0", "0"],
				],
				{
					label: "map",
					tones: { "0,0": "dim", "0,1": "dim", "1,0": "dim", "0,4": "dim", "1,3": "dim", "1,4": "dim", "2,2": "dim" },
					note: "count 3",
				},
			),
		}),
	]),
})

const sink = section("dfs-sink", {
	transcript: `
		How does \`sink\` work? Off the map, or on water? Stop. Otherwise, turn this cell into water.

		Then call \`sink\` on all 4 neighbors. Each does the same, so the island disappears cell by cell.

		Sink the top left island, and row \`0\` becomes \`00001\`.

		This is **depth first search**: go down one path as far as possible, then back up and try the next. Recursion does the backing up.
	`,
	code: {
		animation: stack(
			line("sig", "void sink(char[][] g, int r, int c) {"),
			line("oob1", "    if (r < 0 || c < 0) return;"),
			line("oob2", "    if (r >= g.length) return;"),
			line("oob3", "    if (c >= g[0].length) return;"),
			line("water", "    if (g[r][c] != '1') return;"),
			line("mark", "    g[r][c] = '0';"),
			line("rec", "    for (int k = 0; k < 4; k++)"),
			line("rec2", "        sink(g, r + dr[k], c + dc[k]);"),
			line("end", "}"),
			slot.optional("call", line("call", "sink(map, 0, 0);")),
			slot.optional("print", line("print", ["IO.println(new String(map[0]));", slot.optional("out", output("00001"))])),
		),
		flow: [
			on("does").focus("sig"),
			on("off").focus("oob1", "oob2", "oob3"),
			on("water").nth(1).focus("water").bright("!= '1'"),
			on("Otherwise").focus("mark").cursor("'0'"),
			on("neighbors").focus("rec", "rec2"),
			on("disappears").sound("pop"),
			on("top").slots({ call: "shown" }).focus("call"),
			on("row").slots({ print: "shown" }).focus("print"),
			on("becomes").slots({ out: "shown" }).sound("success"),
			on("depth").focus.range("sig", "end"),
			on("back").nth(1).focus("rec2"),
		],
	},
	component: diagram({ a: null }, [
		on("does").state({
			a: grid(
				[
					["1", "1", "0", "0", "1"],
					["1", "0", "0", "1", "1"],
					["0", "0", "1", "0", "0"],
				],
				{ label: "map" },
			),
		}),
		on("Otherwise").state({
			a: grid(
				[
					["0", "1", "0", "0", "1"],
					["1", "0", "0", "1", "1"],
					["0", "0", "1", "0", "0"],
				],
				{ label: "map", tones: { "0,0": "on" } },
			),
		}),
		on("neighbors").state({
			a: grid(
				[
					["0", "1", "0", "0", "1"],
					["1", "0", "0", "1", "1"],
					["0", "0", "1", "0", "0"],
				],
				{ label: "map", tones: { "0,0": "dim", "0,1": "pick", "1,0": "pick" } },
			),
		}),
		on("disappears").state({
			a: grid(
				[
					["0", "0", "0", "0", "1"],
					["0", "0", "0", "1", "1"],
					["0", "0", "1", "0", "0"],
				],
				{ label: "map", tones: { "0,0": "dim", "0,1": "dim", "1,0": "dim" } },
			),
		}),
		on("becomes").state({
			a: grid(
				[
					["0", "0", "0", "0", "1"],
					["0", "0", "0", "1", "1"],
					["0", "0", "1", "0", "0"],
				],
				{
					label: "map",
					tones: { "0,0": "good", "0,1": "good", "0,2": "good", "0,3": "good", "0,4": "good" },
					note: "00001",
				},
			),
		}),
	]),
})

const trees = section("binary-trees", {
	since: { version: 16, note: "Records" },
	transcript: `
		Family trees and folders branch out. That shape is a **tree**.

		In a **binary tree**, each node has at most 2 children, left and right. A small record says exactly that, with \`null\` for a missing child.

		Build one. The top node, \`8\`, is the **root**. Its left child is \`3\`. Its right child is \`10\`, with \`9\` and \`12\` below.

		Going left from the root gives \`3\`. Right, then left, gives \`9\`.
	`,
	code: {
		animation: stack(
			line("rec", "record Node(int val, Node left, Node right) {"),
			line("leaf", "    Node(int val) { this(val, null, null); }"),
			line("recEnd", "}"),
			slot.optional("n8", line("root", "Node root = new Node(8,")),
			slot.optional("n3", line("n3", "        new Node(3),")),
			slot.optional("n10", line("n10", "        new Node(10,")),
			slot.optional("kids", line("kids", "            new Node(9), new Node(12)));")),
			slot.optional("p1", line("p1", ["IO.println(root.left().val());", slot.optional("o1", output("3"))])),
			slot.optional("p2", line("p2", ["IO.println(root.right().left().val());", slot.optional("o2", output("9"))])),
		),
		flow: [
			on("branch").focus.all(),
			on("binary").focus("rec"),
			on("record").cursor("Node left, Node right"),
			on("null").nth(1).focus("leaf").cursor("null, null"),
			on("Build").slots({ n8: "shown" }).focus("root"),
			on("root").nth(1).cursor("new Node(8"),
			on("3").nth(1).slots({ n3: "shown" }).focus("n3"),
			on("10").slots({ n10: "shown" }).focus("n10"),
			on("9").nth(1).slots({ kids: "shown" }).focus("kids"),
			on("Going").slots({ p1: "shown" }).focus("p1"),
			on("3").nth(2).slots({ o1: "shown" }).sound("pop"),
			on("9").nth(2).slots({ p2: "shown", o2: "shown" }).focus("p2").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("root")
			.nth(1)
			.state({ a: arr([8], { label: "level 1", indices: false, tones: { 0: "on" } }) }),
		on("3")
			.nth(1)
			.state({ a: arr([8], { label: "level 1", indices: false }), b: arr([3], { label: "level 2", indices: false }) }),
		on("10").state({ b: arr([3, 10], { label: "level 2", indices: false }) }),
		on("9")
			.nth(1)
			.state({ c: arr([9, 12], { label: "level 3", indices: false }) }),
		on("3")
			.nth(2)
			.state({ b: arr([3, 10], { label: "level 2", indices: false, tones: { 0: "good" } }) }),
		on("9")
			.nth(2)
			.state({
				b: arr([3, 10], { label: "level 2", indices: false }),
				c: arr([9, 12], { label: "level 3", indices: false, tones: { 0: "good" } }),
			}),
	]),
})

const height = section("tree-height", {
	transcript: `
		How tall is this tree? Count the floors from the root down to the deepest node.

		Trust the recursion. An empty tree has height \`0\`: the **base case**.

		A real node asks both children for their heights, takes the taller, and adds 1 for itself.

		A lone node says \`1\`. Node \`10\` says \`2\`. The root says \`3\`.

		Most tree problems work this way: ask the children, then combine.
	`,
	code: {
		animation: stack(
			line("sig", "int height(Node n) {"),
			line("base", "    if (n == null) return 0;"),
			line("left", "    int left = height(n.left());"),
			line("right", "    int right = height(n.right());"),
			line("ret", "    return 1 + Math.max(left, right);"),
			line("end", "}"),
			slot.optional("p1", line("p1", ["IO.println(height(new Node(3)));", slot.optional("o1", output("1"))])),
			slot.optional("p2", line("p2", ["IO.println(height(root.right()));", slot.optional("o2", output("2"))])),
			slot.optional("p3", line("p3", ["IO.println(height(root));", slot.optional("o3", output("3"))])),
		),
		flow: [
			on("tall").focus("sig"),
			on("trust").focus("base", "left", "right", "ret"),
			on("empty").focus("base").cursor("return 0"),
			on("children").nth(1).focus("left", "right"),
			on("taller").focus("ret").cursor("Math.max"),
			on("itself").bright("1 +"),
			on("lone").slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("10").slots({ p2: "shown", o2: "shown" }).focus("p2"),
			on("root").nth(2).slots({ p3: "shown", o3: "shown" }).focus("p3").sound("success"),
			on("combine").focus("left", "right", "ret"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("floors").state({
			a: arr([8], { label: "level 1", indices: false }),
			b: arr([3, 10], { label: "level 2", indices: false }),
			c: arr([9, 12], { label: "level 3", indices: false }),
		}),
		on("lone").state({ b: arr([3, 10], { label: "level 2", indices: false, tones: { 0: "good" }, note: "height 1" }) }),
		on("10").state({ b: arr([3, 10], { label: "level 2", indices: false, tones: { 1: "good" }, note: "height 2" }) }),
		on("root")
			.nth(2)
			.state({
				a: arr([8], { label: "level 1", indices: false, tones: { 0: "good" }, note: "height 3" }),
				b: arr([3, 10], { label: "level 2", indices: false }),
			}),
	]),
})

const visit = line("visit", "    order.add(n.val());")

const traversals = section("tree-traversals", {
	transcript: `
		You want every value in a list. Each node is visited once, but when: before its children, between them, or after?

		Visit first, and you get \`[8, 3, 10, 9, 12]\`. That's **preorder**.

		Slide the visit between the two calls for **inorder**: \`[3, 8, 9, 10, 12]\`. Sorted, because this tree keeps smaller numbers on the left.

		Slide it to the end for **postorder**. Children report before their parent, just like \`height\`.
	`,
	code: {
		animation: stack(
			line("list", "List<Integer> order = new ArrayList<>();"),
			line("sig", "void walk(Node n) {"),
			line("base", "    if (n == null) return;"),
			slot("when", { pre: visit, in: empty, post: empty }),
			line("left", "    walk(n.left());"),
			slot("when", { pre: empty, in: visit, post: empty }),
			line("right", "    walk(n.right());"),
			slot("when", { pre: empty, in: empty, post: visit }),
			line("end", "}"),
			line("walk", "walk(root);"),
			line("print", [
				"IO.println(order);",
				slot.optional("o1", output("[8, 3, 10, 9, 12]")),
				slot.optional("o2", output("[3, 8, 9, 10, 12]")),
				slot.optional("o3", output("[3, 9, 12, 10, 8]")),
			]),
		),
		flow: [
			on("list").focus("list"),
			on("visit").nth(1).focus("sig", "base", "left", "right"),
			on("Visit").nth(2).focus("visit").cursor("order.add"),
			on("get").slots({ o1: "shown" }).focus("print"),
			on("preorder").sound("pop"),
			on("Slide").nth(1).slots({ when: "in", o1: "hidden" }).focus("left", "visit", "right").sound("whoosh"),
			on("inorder").slots({ o2: "shown" }).focus("print"),
			on("Sorted").sound("success"),
			on("smaller").focus("left"),
			on("Slide").nth(2).slots({ when: "post", o2: "hidden" }).focus("right", "visit").sound("whoosh"),
			on("postorder").slots({ o3: "shown" }).focus("print"),
			on("height").focus("visit"),
		],
	},
})

const levelOrder = section("level-order", {
	since: { version: 16, feature: "Records", note: "Records: Java 16. var: Java 10" },
	transcript: `
		Print the tree one floor at a time, top down.

		Use a queue again, starting with the root.

		The trick is one line: before each pass, read the queue's **size**. Right then, it holds exactly one floor. Take out that many nodes, and add their children for the next pass.

		It prints \`[8]\`. Then \`[3, 10]\`. Then \`[9, 12]\`. This is **level order**: breadth first search on a tree.
	`,
	code: {
		animation: stack(
			line("q", "var q = new ArrayDeque<Node>();"),
			line("seed", "q.offer(root);"),
			line("while", "while (!q.isEmpty()) {"),
			line("level", "    List<Integer> level = new ArrayList<>();"),
			line("for", "    for (int i = q.size(); i > 0; i--) {"),
			line("poll", "        Node n = q.poll();"),
			line("add", "        level.add(n.val());"),
			line("left", "        if (n.left() != null)"),
			line("left2", "            q.offer(n.left());"),
			line("right", "        if (n.right() != null)"),
			line("right2", "            q.offer(n.right());"),
			line("forEnd", "    }"),
			line("print", [
				"    IO.println(level);",
				slot.optional("o1", output("[8]")),
				slot.optional("o2", output("[3, 10]")),
				slot.optional("o3", output("[9, 12]")),
			]),
			line("wEnd", "}"),
		),
		flow: [
			on("floor").nth(1).focus("level", "print"),
			on("queue").nth(1).focus("q", "seed"),
			on("trick").focus("for"),
			on("size").cursor("q.size()"),
			on("exactly").bright("q.size()"),
			on("Take").focus("poll", "add"),
			on("children").focus("left", "left2", "right", "right2"),
			on("It").nth(2).slots({ o1: "shown" }).focus("print").sound("ping1"),
			on("Then").nth(2).slots({ o1: "hidden", o2: "shown" }).sound("ping2"),
			on("Then").nth(3).slots({ o2: "hidden", o3: "shown" }).sound("ping3"),
			on("breadth").focus.all(),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("queue")
			.nth(1)
			.state({ a: arr([8], { label: "queue", indices: false }) }),
		on("size").state({ a: arr([8], { label: "queue", indices: false, note: "size 1" }) }),
		on("Take").state({ a: arr([8], { label: "queue", indices: false, tones: { 0: "on" }, note: "size 1" }) }),
		on("children").state({ a: arr([3, 10], { label: "queue", indices: false, note: "size 2" }) }),
		on("It")
			.nth(2)
			.state({ b: arr([8], { label: "level", indices: false, tones: { 0: "good" } }) }),
		on("Then")
			.nth(2)
			.state({
				a: arr([9, 12], { label: "queue", indices: false, note: "size 2" }),
				b: arr([3, 10], { label: "level", indices: false, tones: { 0: "good", 1: "good" } }),
			}),
		on("Then")
			.nth(3)
			.state({
				a: arr([], { label: "queue", indices: false, note: "empty" }),
				b: arr([9, 12], { label: "level", indices: false, tones: { 0: "good", 1: "good" } }),
			}),
	]),
})

const topo = section("topological-sort", {
	since: { version: 10, feature: "var" },
	transcript: `
		Getting dressed has rules. Underwear before pants. Pants and socks before shoes. What order works?

		**Count** what each job still waits on. Shoes wait on 2 things. Underwear and socks wait on nothing.

		Put those free jobs in a queue. Finishing a job gives the jobs after it one less thing to wait for. Any job that hits \`0\` joins the queue.

		The result is a **topological sort**: \`[underwear, socks, pants, shoes]\`. Fashion, solved.
	`,
	code: {
		animation: stack(
			line("job", 'String[] job = { "underwear", "pants",'),
			line("job2", '                 "socks", "shoes" };'),
			line("before", "int[][] before = { {0, 1}, {1, 3}, {2, 3} };"),
			slot("phase", {
				build: stack(
					line("waits", "int[] waits = new int[4];"),
					line("bfor", "for (int[] e : before) {"),
					line("badj", "    adj.get(e[0]).add(e[1]);"),
					line("binc", "    waits[e[1]]++;"),
					line("bend", "}"),
					line("pin", "IO.println(Arrays.toString(waits));"),
					slot.optional("oin", line("oin", output("[0, 1, 0, 2]"))),
				),
				run: stack(
					line("q", "var q = new ArrayDeque<Integer>();"),
					line("order", "List<String> order = new ArrayList<>();"),
					slot.optional(
						"seed",
						stack(line("seed", "for (int i = 0; i < 4; i++)"), line("seed2", "    if (waits[i] == 0) q.offer(i);")),
					),
					slot.optional("loop", line("while", "while (!q.isEmpty()) {")),
					slot.optional("take", stack(line("poll", "    int u = q.poll();"), line("add", "    order.add(job[u]);"))),
					slot.optional(
						"next",
						stack(
							line("rfor", "    for (int v : adj.get(u))"),
							line("relax", "        if (--waits[v] == 0) q.offer(v);"),
						),
					),
					slot.optional("loop", line("wEnd", "}")),
					slot.optional("print", line("print", "IO.println(order);")),
					slot.optional("out", line("out", output("[underwear, socks, pants, shoes]"))),
				),
			}),
		),
		flow: [
			on("rules").focus("job", "job2", "before"),
			on("count").focus("waits", "bfor", "binc").cursor("waits[e[1]]++"),
			on("Shoes").nth(2).slots({ oin: "shown" }).focus("oin"),
			on("Put").slots({ phase: "run" }).focus("q", "order").sound("whoosh"),
			on("jobs").slots({ seed: "shown" }).focus("seed", "seed2").cursor("waits[i] == 0"),
			on("Finishing").slots({ loop: "shown" }).focus("while"),
			on("job").nth(3).slots({ take: "shown" }).focus("poll", "add"),
			on("jobs").nth(2).slots({ next: "shown" }).focus("rfor", "relax"),
			on("less").cursor("--waits[v]"),
			on("joins").bright("q.offer(v)"),
			on("result").slots({ print: "shown" }).focus("print"),
			on("sort").slots({ out: "shown" }).focus("out").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("count").state({
			a: kv(
				[
					["underwear", 0],
					["pants", 1],
					["socks", 0],
					["shoes", 2],
				],
				{ label: "waits" },
			),
		}),
		on("Shoes")
			.nth(2)
			.state({
				a: kv(
					[
						["underwear", 0],
						["pants", 1],
						["socks", 0],
						["shoes", 2],
					],
					{ label: "waits", tones: { shoes: "on" } },
				),
			}),
		on("nothing").state({
			a: kv(
				[
					["underwear", 0],
					["pants", 1],
					["socks", 0],
					["shoes", 2],
				],
				{ label: "waits", tones: { underwear: "good", socks: "good" } },
			),
		}),
		on("Finishing").state({
			a: kv(
				[
					["underwear", 0],
					["pants", 1],
					["socks", 0],
					["shoes", 2],
				],
				{ label: "waits", tones: { underwear: "dim", socks: "good" } },
			),
		}),
		on("less").state({
			a: kv(
				[
					["underwear", 0],
					["pants", 0],
					["socks", 0],
					["shoes", 2],
				],
				{ label: "waits", tones: { underwear: "dim", pants: "on", socks: "good" } },
			),
		}),
		on("joins").state({
			a: kv(
				[
					["underwear", 0],
					["pants", 0],
					["socks", 0],
					["shoes", 2],
				],
				{ label: "waits", tones: { underwear: "dim", pants: "good", socks: "good" } },
			),
		}),
		on("result").state({
			a: kv(
				[
					["underwear", 0],
					["pants", 0],
					["socks", 0],
					["shoes", 0],
				],
				{ label: "waits", tones: { underwear: "dim", pants: "dim", socks: "dim", shoes: "dim" } },
			),
		}),
	]),
})

const dijkstra = section("dijkstra", {
	since: { version: 10, feature: "var" },
	transcript: `
		Now roads have lengths, and you want the shortest drive from town \`0\`. One long road can lose to two short ones.

		Always finish the closest unfinished town. A \`PriorityQueue\` always hands you its smallest entry.

		Found a shorter way to a town? Add a **fresh entry**, and skip the old one when it comes out.

		Town \`1\` first gets \`4\`, then \`3\` through town \`2\`. This is **Dijkstra's algorithm**.
	`,
	code: {
		animation: stack(
			line("roads", "int[][] roads = { {0,1,4}, {0,2,1},"),
			line("roads2", "                  {2,1,2}, {1,3,1} };"),
			slot("phase", {
				setup: stack(
					line("dist", "int[] dist = new int[4];"),
					line("inf", "Arrays.fill(dist, Integer.MAX_VALUE);"),
					line("zero", "dist[0] = 0;"),
					line("pq1", "var pq = new PriorityQueue<int[]>("),
					line("pq2", "        Comparator.comparingInt(a -> a[1]));"),
					line("note", "// each entry is {town, km}"),
					line("seed", "pq.offer(new int[] { 0, 0 });"),
				),
				loop: stack(
					line("while", "while (!pq.isEmpty()) {"),
					slot.optional(
						"take",
						stack(line("poll", "    int[] t = pq.poll();"), line("ud", "    int u = t[0], d = t[1];")),
					),
					slot.optional("stale", line("stale", "    if (d > dist[u]) continue; // old entry")),
					slot.optional("edges", line("for", "    for (int[] e : adj.get(u)) { // {to, km}")),
					slot.optional(
						"check",
						stack(
							line("nd", "        int v = e[0], nd = d + e[1];"),
							line("worse", "        if (nd >= dist[v]) continue;"),
						),
					),
					slot.optional(
						"relax",
						stack(line("relax", "        dist[v] = nd;"), line("push", "        pq.offer(new int[] { v, nd });")),
					),
					slot.optional("edges", line("fEnd", "    }")),
					line("wEnd", "}"),
					slot.optional("print", line("print", "IO.println(Arrays.toString(dist));")),
					slot.optional("out", line("out", output("[0, 3, 1, 4]"))),
				),
			}),
		),
		flow: [
			on("lengths").focus("roads", "roads2").bright("4", { nth: 1 }),
			on("shortest").focus("dist", "inf", "zero"),
			on("closest").focus("pq1", "pq2").bright("a -> a[1]"),
			on("PriorityQueue").cursor("PriorityQueue"),
			on("hands").slots({ phase: "loop" }).focus("while").sound("whoosh"),
			on("smallest").slots({ take: "shown" }).focus("poll", "ud").cursor("pq.poll()"),
			on("Found").slots({ edges: "shown" }).focus("for"),
			on("way").slots({ check: "shown" }).focus("nd", "worse"),
			on("Add").slots({ relax: "shown" }).focus("relax", "push").cursor("pq.offer"),
			on("skip").slots({ stale: "shown" }).focus("stale").cursor("old entry"),
			on("Town").nth(4).slots({ print: "shown" }).focus("print"),
			on("3").slots({ out: "shown" }).focus("out").sound("success"),
			on("algorithm").focus.all(),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("shortest").state({ b: arr([0, "∞", "∞", "∞"], { label: "dist" }) }),
		on("fresh").state({
			a: arr(["1,3", "1,4"], { label: "pq", indices: false, tones: { 0: "on" }, note: "town, km" }),
		}),
		on("skip").state({
			a: arr(["1,3", "1,4"], { label: "pq", indices: false, tones: { 0: "on", 1: "dim" }, note: "old entry" }),
		}),
		on("Town")
			.nth(4)
			.state({ a: null, b: arr([0, 4, 1, "∞"], { label: "dist", tones: { 1: "on" } }) }),
		on("3").state({ b: arr([0, 3, 1, "∞"], { label: "dist", tones: { 1: "good", 2: "pick" }, note: "via town 2" }) }),
		on("algorithm").state({ b: arr([0, 3, 1, 4], { label: "dist" }) }),
	]),
})

const unionFind = section("union-find", {
	transcript: `
		Picture circles of friends: a friend of a friend is in your group. Are \`0\` and \`2\` together?

		Each group has a **boss**, and everyone starts as their own. \`find\` climbs up to the top boss.

		\`union\` puts one top boss under the other. If they already share one, it returns \`false\`.

		Join \`0\` and \`1\`, then \`1\` and \`2\`. Now \`0\` and \`2\` share a boss: \`true\`. \`0\` and \`3\` don't. That's **union find**.
	`,
	code: {
		animation: stack(
			line("boss", "int[] boss = { 0, 1, 2, 3, 4 }; // own boss"),
			slot("phase", {
				methods: stack(
					line("find", "int find(int x) {"),
					line("climb", "    if (boss[x] != x)"),
					line("climb2", "        boss[x] = find(boss[x]);"),
					line("top", "    return boss[x];"),
					line("findEnd", "}"),
					line("union", "boolean union(int a, int b) {"),
					line("roots", "    int ra = find(a), rb = find(b);"),
					line("same", "    if (ra == rb) return false;"),
					line("hang", "    boss[ra] = rb;"),
					line("true", "    return true;"),
					line("unionEnd", "}"),
				),
				use: stack(
					line("u01", "union(0, 1);"),
					slot.optional("u12", line("u12", "union(1, 2);")),
					slot.optional("p1", line("p1", ["IO.println(find(0) == find(2));", slot.optional("o1", output("true"))])),
					slot.optional("p2", line("p2", ["IO.println(find(0) == find(3));", slot.optional("o2", output("false"))])),
				),
			}),
		),
		flow: [
			on("circles").focus("boss"),
			on("starts").cursor("own boss"),
			on("climbs").focus("find", "climb", "climb2", "top"),
			on("puts").focus("union", "roots", "hang").cursor("boss[ra] = rb"),
			on("share").nth(1).focus("same").cursor("return false"),
			on("Join").slots({ phase: "use" }).focus("u01").sound("whoosh"),
			on("then").slots({ u12: "shown" }).focus("u12"),
			on("Now").slots({ p1: "shown" }).focus("p1"),
			on("true").slots({ o1: "shown" }),
			on("don't").slots({ p2: "shown", o2: "shown" }).focus("p2"),
			on("union").nth(2).focus.all().sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("starts").state({ a: arr([0, 1, 2, 3, 4], { label: "boss" }) }),
		on("Join").state({ a: arr([1, 1, 2, 3, 4], { label: "boss", tones: { 0: "on" } }) }),
		on("then").state({ a: arr([1, 2, 2, 3, 4], { label: "boss", tones: { 1: "on" } }) }),
		on("true").state({ a: arr([2, 2, 2, 3, 4], { label: "boss", tones: { 0: "good", 2: "good" }, note: "boss 2" }) }),
		on("don't").state({ a: arr([2, 2, 2, 3, 4], { label: "boss", tones: { 0: "good", 3: "bad" } }) }),
	]),
})

// ---------------------------------------------------------------------------
// Where the mark goes, and distances
// ---------------------------------------------------------------------------

const bfsExtraFriend = section("bfs-extra-friend", {
	transcript: `
		Our BFS works, but this graph has been easy on it. Every person can be reached in only one way. Node 3, for example, is only reachable through node 1.

		So we give BFS a harder graph. We make person 2 and person 3 friends, which adds a fourth pair, \`{2, 3}\`, to the \`edges\` array.

		The same loop builds the list, and now it prints \`[[1, 2], [0, 3], [0, 3], [1, 2]]\`. Row 2 has gained a 3, and row 3 has gained a 2. Node 3 now has 2 neighbours, 1 and 2.

		We run BFS again, and it still prints \`0 1 2 3\`. Node 2 does look at 3, but 3 already has its mark, so node 2 skips it.
	`,
	code: {
		animation: stack(
			line("edges", ["int[][] edges = { {0, 1}, {0, 2}, {1, 3}", slot("end", { close: " };", more: "," })]),
			slot.optional("e4", line("edges2", "                  {2, 3} };")),
			line("build", "// adj built with the same loop"),
			slot.optional(
				"pl",
				stack(
					line("print", "IO.println(adj);"),
					slot.optional("ao", line("adjOut", output("[[1, 2], [0, 3], [0, 3], [1, 2]]"))),
				),
			),
			line("bfs", "// BFS as before"),
			slot.optional("o", line("bfsOut", output("0 1 2 3"))),
		),
		base: { end: "close", o: "shown" },
		flow: [
			on("easy").focus("edges"),
			on("{2, 3}").slots({ end: "more", e4: "shown", o: "hidden" }).focus("edges", "edges2").bright("{2, 3}"),
			on("loop").focus("build"),
			on("now").slots({ pl: "shown", ao: "hidden" }).focus("print"),
			on("[[1, 2], [0, 3], [0, 3], [1, 2]]").slots({ ao: "shown" }).focus("print", "adjOut").sound("pop"),
			on("run").focus("bfs"),
			on("0 1 2 3").slots({ o: "shown" }).focus("bfs", "bfsOut").sound("success"),
		],
	},
	component: diagram({ a: small({ hidden: ["2-3"] }, E4), b: null, beside: ["b"] }, [
		on("easy").state({ a: small({ hidden: ["2-3"], note: "an easy graph" }, E4) }),
		on("reached").state({ a: small({ hidden: ["2-3"], edgeTones: each(["0-1", "0-2", "1-3"], "on") }, E4) }),
		on("reachable").state({
			a: small({ hidden: ["2-3"], tones: { 3: "on" }, edgeTones: { "1-3": "on" }, tags: { 3: "only way in" } }, E4),
		}),
		on("harder").state({ a: small({ hidden: ["2-3"], note: "harder" }, E4) }),
		on("3")
			.nth(2)
			.state({ a: small({ tones: { 2: "on", 3: "on" }, edgeTones: { "2-3": "on" } }, E4) }),
		on("list").state({ a: small({}, E4), b: adj(A4) }),
		on("gained").state({ b: adj(A4, { tones: { 2: "on" }, cellTones: { "2,1": "good" } }) }),
		on("gained")
			.nth(2)
			.state({ b: adj(A4, { tones: { 3: "on" }, cellTones: { "3,1": "good" } }) }),
		on("neighbours").state({
			a: small({ tones: { 3: "on", 1: "good", 2: "good" }, edgeTones: { "1-3": "on", "2-3": "on" } }, E4),
			b: adj(A4, { tones: { 3: "on" }, cellTones: { "3,0": "good", "3,1": "good" } }),
		}),
		on("run").state({ a: small({ ...ticked([0, 1, 2, 3]) }, E4), b: adj(A4) }),
		on("look").state({ a: small({ tones: { 2: "on" }, edgeTones: { "2-3": "on" }, ...ticked([0, 1, 2, 3]) }, E4) }),
		on("mark").state({
			a: small(
				{
					tones: { 2: "on" },
					edgeTones: { "2-3": "on" },
					...ticked([0, 1, 2, 3], { badgeTones: { 3: "on" } }),
					tags: { 3: "skip" },
				},
				E4,
			),
		}),
	]),
})

/** The while loop's body, with the mark either in the inner loop (early) or after the print (late) */
const markLines = stack(
	slot.optional("startl", line("start", "visited[0] = true;")),
	slot.optional("wl", line("while", "while (!queue.isEmpty()) {")),
	line("poll", "    int person = queue.poll();"),
	line("print", [
		'    IO.print(person + " ");',
		slot.optional("q", output("?")),
		slot.optional("o4", output("0 1 2 3")),
		slot.optional("o5", output("0 1 2 3 3")),
	]),
	slot.optional("latel", line("late", "    visited[person] = true; // late")),
	slot.optional("innerl", line("inner", "    // for each friend, as before")),
	slot.optional("forl", line("for", "    for (int friend : adj.get(person)) {")),
	slot.optional("bodyl", line("if", "        if (visited[friend]) continue;")),
	slot.optional("earlyl", line("early", "        visited[friend] = true;")),
	slot.optional("bodyl", line("offer", "        queue.offer(friend);")),
	slot.optional("forl", line("forEnd", "    }")),
	slot.optional("wl", line("wEnd", "}")),
)

const bfsMarkLate = section("bfs-mark-late", {
	transcript: `
		That skip worked because node 3 got its mark early. This is the one detail people often get wrong, and it's where the mark goes. We mark a friend when we add them to the queue. It can feel tidier to mark a node later, when it comes out.

		We'll try that. We change the code so each person gets their mark after they come out of the queue. Node 0 gets its mark there too, so we drop the line that marked it at the start.

		Before we run it, look at node 3. Both 1 and 2 will see it, and neither will mark it. What do you think gets printed?

		Now we run it, and it prints \`0 1 2 3 3\`. Node 3 was visited twice.
	`,
	code: {
		animation: markLines,
		base: { forl: "shown", bodyl: "shown", earlyl: "shown", o4: "shown" },
		flow: [
			on("where").focus("early"),
			on("friend").focus("early", "offer").bright("visited[friend] = true"),
			on("change").slots({ earlyl: "hidden", latel: "shown" }).focus("late").sound("whoosh"),
			on("after").focus("poll", "late"),
			on("0").slots({ startl: "shown", forl: "hidden", bodyl: "hidden", innerl: "shown" }).focus("start"),
			on("drop").slots({ startl: "hidden", o4: "hidden" }).focus("poll", "late"),
			on("1").slots({ innerl: "hidden", forl: "shown" }).focus("for", "forEnd"),
			on("2").slots({ bodyl: "shown" }).focus("if", "offer"),
			on("neither").focus("if", "offer"),
			on("printed").slots({ q: "shown" }).focus("print"),
			on("0 1 2 3 3")
				.slots({ q: "hidden", o5: "shown", forl: "hidden", bodyl: "hidden", innerl: "shown" })
				.focus("print")
				.sound("derp"),
		],
	},
	component: diagram(
		{
			a: small({ tones: { 2: "on" }, edgeTones: { "2-3": "on" }, ...ticked([0, 1, 2, 3]), tags: { 3: "skip" } }, E4),
			b: q([3]),
			c: null,
			beside: ["b"],
		},
		[
			on("mark").state({
				a: small(
					{
						tones: { 2: "on" },
						edgeTones: { "2-3": "on" },
						...ticked([0, 1, 2, 3], { badgeTones: { 3: "on" } }),
						tags: { 3: "marked early" },
					},
					E4,
				),
			}),
			on("tidier").state({ b: q([3], { note: "mark on the way out?" }) }),
			on("comes").state({ b: q([3], { tones: { 0: "on" }, note: "mark on the way out?" }) }),
			on("change").state({ b: q([3], { tones: { 0: "on" }, note: "mark when it leaves" }) }),
			on("Before").state({ a: small({}, E4), b: q([]) }),
			on("3")
				.nth(2)
				.state({ a: small({ tones: { 3: "on" }, tags: { 3: "?" } }, E4) }),
			on("1").state({ a: small({ tones: { 3: "on" }, tags: { 3: "?" }, edgeTones: { "1-3": "on" } }, E4) }),
			on("2").state({
				a: small({ tones: { 3: "on" }, tags: { 3: "?" }, edgeTones: { "1-3": "on", "2-3": "on" } }, E4),
			}),
			on("0 1 2 3 3").state({ a: small({ ...ticked([0, 1, 2, 3]) }, E4), c: order([0, 1, 2, 3, 3]) }),
			on("twice").state({
				a: small({ tones: { 3: "bad" }, tags: { 3: "twice" }, ...ticked([0, 1, 2, 3]) }, E4),
				c: order([0, 1, 2, 3, 3], { tones: { 3: "bad", 4: "bad" } }),
			}),
		],
	),
})

const bfsMarkEarly = section("bfs-mark-early", {
	transcript: `
		Why did 3 come out twice? We can find out by watching the queue. Node 1 comes out, sees that 3 has no mark, and adds it. Node 3 is now waiting in the queue, but it still has no mark. In this version, a node only gets its mark when it comes out.

		Then node 2 comes out. It also sees 3 without a mark, and adds it a second time.

		With 4 nodes, that's one wasted visit. On a big graph, the same node can pile up in the queue many times. So we put the mark back where it was. A node gets its mark when we add it to the queue, and the output returns to \`0 1 2 3\`.
	`,
	code: {
		animation: markLines,
		base: { forl: "shown", bodyl: "shown", latel: "shown", o5: "shown" },
		flow: [
			on("twice").focus("print"),
			on("gets").focus("late"),
			on("put").slots({ latel: "hidden", earlyl: "shown", o5: "hidden" }).focus("early").sound("whoosh"),
			on("gets").nth(2).focus("early", "offer"),
			on("0 1 2 3").slots({ o4: "shown" }).focus.all().sound("success"),
		],
	},
	component: diagram({ a: small({ ...ticked([0, 1, 2, 3]) }, E4), b: q([]), beside: ["b"] }, [
		on("twice").state({ a: small({ tones: { 3: "bad" }, ...ticked([0, 1, 2, 3]) }, E4) }),
		on("queue").state({ a: small({ ...ticked([0]) }, E4), b: q([1, 2]) }),
		on("comes").state({ a: small({ tones: { 1: "on" }, ...ticked([0, 1]) }, E4), b: q([2]) }),
		on("adds").state({
			a: small({ tones: { 1: "on" }, edgeTones: { "1-3": "on" }, ...ticked([0, 1]) }, E4),
			b: q([2, 3]),
		}),
		on("still").state({
			a: small(
				{
					tones: { 1: "on" },
					outlined: [3],
					...ticked([0, 1], { badges: { 3: "" }, badgeTones: { 3: "warn" } }),
					tags: { 3: "no mark" },
				},
				E4,
			),
			b: q([2, 3], { tones: { 1: "warn" } }),
		}),
		on("2").state({
			a: small(
				{ tones: { 2: "on" }, outlined: [3], ...ticked([0, 1, 2], { badges: { 3: "" }, badgeTones: { 3: "warn" } }) },
				E4,
			),
			b: q([3], { tones: { 0: "warn" } }),
		}),
		on("sees")
			.nth(2)
			.state({
				a: small(
					{
						tones: { 2: "on" },
						outlined: [3],
						edgeTones: { "2-3": "on" },
						...ticked([0, 1, 2], { badges: { 3: "" }, badgeTones: { 3: "warn" } }),
					},
					E4,
				),
			}),
		on("adds")
			.nth(2)
			.state({ b: q([3, 3], { tones: { 0: "warn", 1: "warn" }, note: "3 twice" }) }),
		on("wasted").state({
			a: small({ tones: { 3: "bad" }, ...ticked([0, 1, 2, 3]), tags: { 3: "wasted visit" } }, E4),
			b: q([]),
		}),
		on("pile").state({ b: q([3, 3, 3, "…"], { tones: each([0, 1, 2, 3], "warn") }) }),
		on("put").state({ a: small({}, E4), b: q([]) }),
		on("gets")
			.nth(2)
			.state({ a: small({ ...ticked([0, 1, 2]), tones: { 2: "on" }, edgeTones: { "2-3": "on" } }, E4), b: q([3]) }),
		on("queue")
			.nth(4)
			.state({
				a: small({ ...ticked([0, 1, 2, 3], { badgeTones: { 3: "on" } }), tones: { 2: "on" }, tags: { 3: "skip" } }, E4),
			}),
		on("0 1 2 3").state({ a: small({ tones: each(four, "good"), ...ticked([0, 1, 2, 3]) }, E4), b: q([]) }),
	]),
})

const levels = { 0: level(0), 1: level(1), 2: level(1), 3: level(2) }
const distRow = (cells: (number | null)[], opts: ArrOpts = {}) => arr(cells, { label: "distance", ...opts })

const bfsShortestPath = section("bfs-shortest-path", {
	transcript: `
		Our BFS is correct now, so we can take the extra friendship between 2 and 3 back out. And BFS gives us more than a visiting order.

		Our app wants to suggest new friends to person 0, and the best suggestions are people close to 0 who aren't friends yet. So for each person, we want the fewest edges it takes to reach them from 0. That number is their **distance**.

		BFS already works outward by distance. Node 0 is at distance 0. Its friends, 1 and 2, are at distance 1. Node 3 was added to the queue by node 1, so it sits one step further out, at distance 2.

		BFS reaches closer nodes before farther ones. So the first time it reaches a node, it has found the shortest way there.
	`,
	component: diagram({ a: friends({}, E4), b: null, c: null, beside: ["b"] }, [
		on("between").state({ a: friends({ hidden: ["2-3"] }, E4) }),
		on("more").state({ a: friends({ hidden: ["2-3"], tones: levels, note: "more than an order" }, E4) }),
		on("suggest").state({ a: friends({ hidden: ["2-3"], tones: { 0: "on" }, tags: { 0: "suggest friends" } }, E4) }),
		on("close").state({
			a: friends({ hidden: ["2-3"], tones: { 0: "on" }, tags: { 1: "friend", 2: "friend" } }, E4),
		}),
		on("aren't").state({
			a: friends(
				{ hidden: ["2-3"], tones: { 0: "on", 1: "dim", 2: "dim" }, outlined: [3], tags: { 3: "not yet a friend" } },
				E4,
			),
		}),
		on("fewest").state({ a: friends({ hidden: ["2-3"], tones: { 0: "on" }, badges: { 1: "?", 2: "?", 3: "?" } }, E4) }),
		on("reach").state({
			a: friends(
				{ hidden: ["2-3"], tones: { 0: "on" }, badges: { 1: "?", 2: "?", 3: "?" }, tags: { 3: "how far?" } },
				E4,
			),
		}),
		on("distance").state({ c: distRow([null, null, null, null]) }),
		on("distance")
			.nth(3)
			.state({
				a: friends({ hidden: ["2-3"], tones: { 0: level(0) }, badges: { 0: 0, 1: "?", 2: "?", 3: "?" } }, E4),
				c: distRow([0, null, null, null], { tones: { 0: level(0) } }),
			}),
		on("distance")
			.nth(4)
			.state({
				a: friends(
					{ hidden: ["2-3"], tones: { 0: level(0), 1: level(1), 2: level(1) }, badges: { 0: 0, 1: 1, 2: 1, 3: "?" } },
					E4,
				),
				c: distRow([0, 1, 1, null], { tones: { 0: level(0), 1: level(1), 2: level(1) } }),
			}),
		on("queue").state({
			a: friends(
				{
					hidden: ["2-3"],
					tones: { 0: level(0), 1: level(1), 2: level(1) },
					badges: { 0: 0, 1: 1, 2: 1, 3: "?" },
					edgeTones: { "1-3": "on" },
					edgeTags: { "1-3": "1 + 1" },
				},
				E4,
			),
		}),
		on("distance")
			.nth(5)
			.state({
				a: friends({ hidden: ["2-3"], tones: levels, badges: { 0: 0, 1: 1, 2: 1, 3: 2 } }, E4),
				c: distRow([0, 1, 1, 2], { tones: levels }),
			}),
		on("farther").state({
			b: q([1, 2, 3], { tones: { 0: level(1), 1: level(1), 2: level(2) } }),
			c: distRow([0, 1, 1, 2], { tones: levels, note: "near first" }),
		}),
		on("reaches")
			.nth(2)
			.state({ a: friends({ hidden: ["2-3"], tones: { 3: level(2) }, badges: { 0: 0, 1: 1, 2: 1, 3: 2 } }, E4) }),
		on("shortest").state({
			a: friends(
				{
					hidden: ["2-3"],
					tones: { 0: "good", 1: "good", 3: "good" },
					edgeTones: { "0-1": "good", "1-3": "good" },
					badges: { 0: 0, 1: 1, 2: 1, 3: 2 },
					tags: { 3: "2 edges, shortest" },
				},
				E4,
			),
			b: null,
		}),
	]),
})

const dist = (cells: (number | null)[], opts: ArrOpts = {}) => arr(cells, { label: "dist", ...opts })
/** Small drawing with almost no margin, to sit beside a 4-cell strip */
const snug = (opts: GraphOpts = {}) => small({ pad: [0.55, 0.3, 0.35, 0.3], ...opts })

const bfsDistArray = section("bfs-dist-array", {
	since: { version: 10, feature: "var" },
	transcript: `
		To record distances, we swap the \`visited\` array for an \`int\` array called \`dist\`. Each entry will hold one person's distance from 0.

		We fill it with -1 using \`Arrays.fill\`, which you've used before. No real distance is negative, so a -1 can mean this person hasn't been reached yet. That does the same job as the visited mark, so we don't need both arrays.

		The start gets \`dist[0] = 0\`, because 0 is no steps from itself. Printing \`dist\` now gives \`[0, -1, -1, -1]\`. Only the start has a distance so far.
	`,
	code: {
		animation: stack(
			line("decl", [slot("d", { vis: "boolean[] visited = new boolean[4];", dist: "int[] dist = new int[4];" })]),
			slot.optional("fl", line("fill", "Arrays.fill(dist, -1);")),
			line("queue", "var queue = new ArrayDeque<Integer>();"),
			line("start", [slot("s", { vis: "visited[0] = true;", dist: "dist[0] = 0;" })]),
			line("offer0", "queue.offer(0);"),
			slot.optional("pl", line("print", "IO.println(Arrays.toString(dist));")),
			slot.optional("ol", line("out", output("[0, -1, -1, -1]"))),
		),
		base: { d: "vis", s: "vis" },
		flow: [
			on("swap").slots({ d: "dist" }).focus("decl").sound("whoosh"),
			on("called").bright("dist"),
			on("fill").slots({ fl: "shown" }).focus("fill"),
			on("Arrays.fill").bright("Arrays.fill"),
			on("dist[0]").slots({ s: "dist" }).focus("start").sound("whoosh"),
			on("Printing").slots({ pl: "shown" }).focus("print"),
			on("[0, -1, -1, -1]").slots({ ol: "shown" }).focus("print", "out").sound("pop"),
		],
	},
	component: diagram({ a: snug({ ...ticked([0]) }), c: visitedRow([0]), beside: ["c"] }, [
		on("swap").state({ a: snug(), c: dist([0, 0, 0, 0]) }),
		on("hold").state({ a: snug({ tones: each(four, "on") }), c: dist([0, 0, 0, 0], { tones: each(four, "on") }) }),
		on("-1").state({ a: snug(), c: dist([-1, -1, -1, -1]) }),
		on("-1")
			.nth(2)
			.state({ c: dist([-1, -1, -1, -1], { note: "-1 = not reached" }) }),
		on("reached").state({ a: snug({ tones: { 1: "dim", 2: "dim", 3: "dim" }, outlined: [1, 2, 3] }) }),
		on("visited")
			.nth(2)
			.state({ a: snug({ badges: { 0: -1, 1: -1, 2: -1, 3: -1 }, badgeTones: each(four, "dim") }) }),
		on("both").state({ a: snug() }),
		on("dist[0]").state({
			a: snug({ tones: { 0: "good" } }),
			c: dist([0, -1, -1, -1], { tones: { 0: "good" }, note: "-1 = not reached" }),
		}),
		on("Printing").state({ a: snug(), c: dist([0, -1, -1, -1], { note: "-1 = not reached" }) }),
		on("start")
			.nth(2)
			.state({
				a: snug({ tones: { 0: "good", 1: "dim", 2: "dim", 3: "dim" } }),
				c: dist([0, -1, -1, -1], { tones: { 0: "good", 1: "dim", 2: "dim", 3: "dim" }, note: "only the start" }),
			}),
	]),
})

const distLines = stack(
	slot.optional("wl", line("while", "while (!queue.isEmpty()) {")),
	line("poll", "    int person = queue.poll();"),
	slot.optional("prl", line("print", '    IO.print(person + " ");')),
	slot.optional("forl", line("for", "    for (int friend : adj.get(person)) {")),
	slot.optional(
		"forl",
		line("if", ["        if (", slot("chk", { vis: "visited[friend]", dist: "dist[friend] != -1" }), ") continue;"]),
	),
	slot.optional(
		"forl",
		line("mark", [
			"        ",
			slot("set", { vis: "visited[friend] = true", dist: "dist[friend] = dist[person] + 1" }),
			";",
		]),
	),
	slot.optional("forl", line("offer", "        queue.offer(friend);")),
	slot.optional("forl", line("forEnd", "    }")),
	slot.optional("innerl", line("inner", "    // for each friend, as above")),
	slot.optional("wl", line("wEnd", "}")),
	slot.optional("pdl", line("printDist", "IO.println(Arrays.toString(dist));")),
	slot.optional("odl", line("outDist", output("[0, 1, 1, 2]"))),
)

/** Small drawing with a little room on the right for a tag, to sit beside the dist strip */
const tagged = (opts: GraphOpts = {}) => small({ pad: [0.55, 2.6, 0.35, 0.6], ...opts })

const bfsDistanceCode = section("bfs-distance-code", {
	transcript: `
		Now we bring the loop back, and 2 of its lines change. The check becomes \`dist[friend] != -1\`. When that's true, the friend was already reached, so we skip them.

		A new friend gets \`dist[person] + 1\`, which is one step more than the person who found them. Node 0 gives its friends 1 and 2 a distance of 1. Then node 1 gives node 3 a distance of 2.

		We print \`dist\` after the loop instead of printing each person, and we get \`[0, 1, 1, 2]\`. Person 3 is 2 steps from 0, a friend of a friend, and that makes them a good suggestion.

		That's BFS. It takes nodes from the front of a queue, marks each one when it's added, and reaches them closest first.
	`,
	code: {
		animation: distLines,
		base: { prl: "shown", forl: "shown", chk: "vis", set: "vis" },
		flow: [
			on("loop").focus("if", "mark"),
			on("dist[friend]").slots({ chk: "dist" }).focus("if").sound("whoosh"),
			on("skip").bright("continue"),
			on("dist[person]").slots({ set: "dist" }).focus("mark").sound("whoosh"),
			on("found").bright("dist[person] + 1"),
			on("print").slots({ prl: "hidden", forl: "hidden", innerl: "shown" }).focus("inner"),
			on("instead").slots({ wl: "shown" }).focus("while", "wEnd"),
			on("printing").slots({ pdl: "shown" }).focus("printDist"),
			on("[0, 1, 1, 2]").slots({ odl: "shown" }).focus("printDist", "outDist").sound("success"),
			on("front").focus("poll"),
			on("marks").focus.all(),
		],
	},
	component: diagram({ a: tagged(), c: dist([0, -1, -1, -1]), beside: ["c"] }, [
		on("skip").state({ c: dist([0, -1, -1, -1], { tones: { 0: "on" }, under: { 0: "skip" } }) }),
		on("found").state({ a: tagged({ tags: { 0: "person" }, tones: { 0: "on" } }), c: dist([0, -1, -1, -1]) }),
		on("gives").state({
			a: tagged({ tones: { 0: "on", 1: "good", 2: "good" }, edgeTones: { "0-1": "on", "0-2": "on" } }),
			c: dist([0, 1, 1, -1], { tones: { 1: "good", 2: "good" }, under: { 1: "0 + 1", 2: "0 + 1" } }),
		}),
		on("gives")
			.nth(2)
			.state({
				a: tagged({ tones: { 1: "on", 3: "good" }, edgeTones: { "1-3": "on" } }),
				c: dist([0, 1, 1, 2], { tones: { 3: "good" }, under: { 3: "1 + 1" } }),
			}),
		on("[0, 1, 1, 2]").state({ a: tagged(), c: dist([0, 1, 1, 2]) }),
		on("steps").state({
			a: tagged({ tones: { 3: "good" }, badges: { 3: 2 }, badgeTones: { 3: "good" } }),
			c: dist([0, 1, 1, 2], { tones: { 3: "good" } }),
		}),
		on("good").state({
			a: tagged({ tones: { 3: "good" }, badges: { 3: 2 }, badgeTones: { 3: "good" }, tags: { 3: "suggest to 0" } }),
		}),
		on("BFS").state({
			a: tagged({ tones: levels, badges: { 0: 0, 1: 1, 2: 1, 3: 2 } }),
			c: dist([0, 1, 1, 2], { tones: levels }),
		}),
		on("closest").state({
			a: tagged({ tones: levels, badges: { 0: 0, 1: 1, 2: 1, 3: 2 }, tags: { 3: "closest first" } }),
		}),
	]),
})

export default chapter(
	"dsa-graphs",
	"Trees and Graphs",
	[
		group("dsa-graph-basics", "What a Graph Is", [
			whatIsAGraph,
			nodesAndEdges,
			nodeNumbers,
			neighbours,
			directedUndirected,
		]),
		group("dsa-graph-matrix", "Adjacency Matrix", [
			graphRepresentation,
			matrixIdea,
			matrixByHand,
			matrixRead,
			matrixInJava,
			matrixFill,
			matrixOutput,
			matrixCost,
		]),
		group("dsa-graph-lists", "Adjacency Lists", [
			listByHand,
			listVsMatrix,
			listOfLists,
			listEmptyRows,
			listAddEdge,
			listInJava,
		]),
		group("dsa-graph-search", "Breadth First Search", [
			traversal,
			visited,
			bfsIdea,
			bfsQueue,
			bfsByHand,
			bfsSetup,
			bfsLoop,
			bfsNeighbours,
		]),
		group("dsa-graph-distance", "Marks and Distances", [
			bfsExtraFriend,
			bfsMarkLate,
			bfsMarkEarly,
			bfsShortestPath,
			bfsDistArray,
			bfsDistanceCode,
		]),
		group("dsa-grids", "Grids and Islands", [gridGraphs, dfs, sink]),
		group("dsa-trees", "Binary Trees", [trees, height, traversals, levelOrder]),
		group("dsa-graph-algorithms", "Classic Graph Algorithms", [topo, dijkstra, unionFind]),
	],
	{
		description:
			"Graphs, adjacency matrices and lists, breadth and depth first search, grids, binary trees, traversals, topological sort, Dijkstra and union find",
		order: 87,
	},
)

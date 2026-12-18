import { arr, chapter, diagram, empty, grid, group, kv, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const representation = section("graph-representation", {
	transcript: `
		A friends app has 4 people, \`0\` to \`3\`, and a list of friendships. People are **nodes**, links are **edges**, and together they make a **graph**.

		Finding the friends of \`0\` means checking every single pair, which gets slower as the list grows.

		Instead, give each person their own list: an **adjacency list**. Friendship goes both ways, so add each pair twice.

		Print it, and the friends of \`0\` come straight back: \`[1, 2]\`.
	`,
	code: {
		animation: stack(
			line("edges", "int[][] edges = { {0, 1}, {0, 2}, {1, 3} };"),
			slot.optional("adj", line("adj", "List<List<Integer>> adj = new ArrayList<>();")),
			slot.optional(
				"init",
				stack(line("init", "for (int i = 0; i < 4; i++)"), line("init2", "    adj.add(new ArrayList<>());")),
			),
			slot.optional("loop", line("for", "for (int[] e : edges) {")),
			slot.optional(
				"pairs",
				stack(line("ab", "    adj.get(e[0]).add(e[1]);"), line("ba", "    adj.get(e[1]).add(e[0]); // both ways")),
			),
			slot.optional("loop", line("forEnd", "}")),
			slot.optional("p", line("p", ["IO.println(adj.get(0));", slot.optional("o", output("[1, 2]"))])),
		),
		flow: [
			on("friendships").focus("edges"),
			on("edges").bright("{0, 1}").bright("{0, 2}").bright("{1, 3}"),
			on("single").bright("{0, 1}").bright("{0, 2}").bright("{1, 3}"),
			on("slower").sound("derp"),
			on("Instead").slots({ adj: "shown" }).focus("adj"),
			on("own").slots({ init: "shown" }).focus("init", "init2"),
			on("adjacency").focus("adj").cursor("List<List<Integer>>"),
			on("Friendship").nth(2).slots({ loop: "shown" }).focus("for"),
			on("both").slots({ pairs: "shown" }).focus("ab", "ba").cursor("both ways"),
			on("Print").slots({ p: "shown" }).focus("p"),
			on("straight").slots({ o: "shown" }).sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("edges").state({ a: arr(["0-1", "0-2", "1-3"], { label: "edges", indices: false }) }),
		on("single").state({
			a: arr(["0-1", "0-2", "1-3"], { label: "edges", indices: false, tones: { 0: "on", 1: "on", 2: "on" } }),
		}),
		on("own").state({
			a: arr(["0-1", "0-2", "1-3"], { label: "edges", indices: false }),
			b: kv(
				[
					[0, "[]"],
					[1, "[]"],
					[2, "[]"],
					[3, "[]"],
				],
				{ label: "adj" },
			),
		}),
		on("Friendship")
			.nth(2)
			.state({
				b: kv(
					[
						[0, "[1, 2]"],
						[1, "[3]"],
						[2, "[]"],
						[3, "[]"],
					],
					{ label: "adj" },
				),
			}),
		on("twice").state({
			b: kv(
				[
					[0, "[1, 2]"],
					[1, "[3, 0]"],
					[2, "[0]"],
					[3, "[1]"],
				],
				{ label: "adj" },
			),
		}),
		on("straight").state({
			b: kv(
				[
					[0, "[1, 2]"],
					[1, "[3, 0]"],
					[2, "[0]"],
					[3, "[1]"],
				],
				{ label: "adj", tones: { 0: "good" } },
			),
		}),
	]),
})

const bfs = section("bfs-shortest-path", {
	since: { version: 10, feature: "var", note: "List.of: Java 9. var: Java 10" },
	transcript: `
		You live in town \`0\`. What's the fewest stops to reach each town?

		Explore like a ripple: towns 1 stop away, then 2, then 3. A **queue** gives that order: towns join at the back and leave from the front.

		\`-1\` means not reached. Each newly reached town gets the distance of the town you came from, plus 1.

		This is **breadth first search**. Town \`4\` is 3 stops away.
	`,
	code: {
		animation: stack(
			line("roads", "int[][] roads = { {0,1}, {0,2},"),
			line("roads2", "                  {1,3}, {2,3}, {3,4} };"),
			line("dist", "int[] dist = { 0, -1, -1, -1, -1 };"),
			line("q", "var q = new ArrayDeque<>(List.of(0));"),
			line("while", "while (!q.isEmpty()) {"),
			line("poll", "    int u = q.poll();"),
			line("for", "    for (int v : adj.get(u)) {"),
			line("skip", "        if (dist[v] != -1) continue;"),
			line("set", "        dist[v] = dist[u] + 1;"),
			line("offer", "        q.offer(v);"),
			line("forEnd", "    }"),
			line("wEnd", "}"),
			line("print", "IO.println(Arrays.toString(dist));"),
			slot.optional("out", line("out", output("[0, 1, 1, 2, 3]"))),
		),
		flow: [
			on("fewest").focus("roads", "roads2"),
			on("ripple").focus("while", "poll", "for"),
			on("queue").nth(1).focus("q").cursor("ArrayDeque"),
			on("towns").nth(2).focus("offer").cursor("q.offer(v)"),
			on("leave").focus("poll").cursor("q.poll()"),
			on("-1").focus("dist").bright("-1, -1, -1, -1"),
			on("newly").focus("skip", "set").cursor("dist[u] + 1"),
			on("breadth").focus.all(),
			on("4").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("queue")
			.nth(1)
			.state({ a: arr([0], { label: "queue", indices: false }) }),
		on("towns")
			.nth(2)
			.state({ a: arr([0, 1, 2], { label: "queue", indices: false, tones: { 1: "on", 2: "on" } }) }),
		on("leave").state({
			a: arr([0, 1, 2], { label: "queue", indices: false, tones: { 0: "dim" }, note: "front out" }),
		}),
		on("-1").state({ b: arr([0, -1, -1, -1, -1], { label: "dist" }) }),
		on("newly").state({ b: arr([0, 1, 1, -1, -1], { label: "dist", tones: { 1: "on", 2: "on" }, note: "0 + 1" }) }),
		on("breadth").state({ a: null, b: arr([0, 1, 1, 2, 3], { label: "dist" }) }),
		on("4")
			.nth(1)
			.state({ b: arr([0, 1, 1, 2, 3], { label: "dist", tones: { 4: "good" }, note: "3 stops" }) }),
	]),
})

const markEarly = section("bfs-mark-early", {
	since: { version: 10, feature: "var" },
	transcript: `
		A sneaky bug. Watch the order towns leave the queue: \`0 1 2 3 4\`. Each comes out once, because a town is marked seen when it joins.

		Move the marking to when a town leaves. Town \`3\` is next to both \`1\` and \`2\`, and each adds it before anyone marks it. \`3\` comes out twice.

		On a big grid, that snowballs into thousands of wasted trips. Mark a town when you add it.
	`,
	code: {
		animation: stack(
			line("seen", "boolean[] seen = new boolean[5];"),
			line("q", "var q = new ArrayDeque<Integer>();"),
			line("start", "q.offer(0);"),
			slot("mode", { early: line("seen0", "seen[0] = true;"), late: empty }),
			line("while", "while (!q.isEmpty()) {"),
			line("poll", "    int u = q.poll();"),
			line("print", [
				'    IO.print(u + " ");',
				slot.optional("o1", output("0 1 2 3 4")),
				slot.optional("o2", output("0 1 2 3 3 4")),
			]),
			slot("mode", {
				early: empty,
				late: stack(line("late", "    if (seen[u]) continue;"), line("late2", "    seen[u] = true;")),
			}),
			line("for", "    for (int v : adj.get(u)) {"),
			line("skip", "        if (seen[v]) continue;"),
			slot("mode", { early: line("mark", "        seen[v] = true;"), late: empty }),
			line("offer", "        q.offer(v);"),
			line("forEnd", "    }"),
			line("wEnd", "}"),
		),
		flow: [
			on("sneaky").focus.all(),
			on("order").slots({ o1: "shown" }).focus("print"),
			on("once").sound("success"),
			on("marked").focus("seen0", "mark").cursor("seen[v] = true"),
			on("move").slots({ mode: "late", o1: "hidden" }).focus("late", "late2").sound("whoosh"),
			on("next").focus("for", "skip", "offer"),
			on("twice").slots({ o2: "shown" }).focus("print").sound("derp"),
			on("snowballs").sound("doom"),
			on("Mark").nth(4).slots({ mode: "early", o2: "hidden", o1: "shown" }).focus("seen0", "mark").sound("whoosh"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("order").state({ a: arr([0, 1, 2, 3, 4], { label: "out", indices: false }) }),
		on("once").state({
			a: arr([0, 1, 2, 3, 4], {
				label: "out",
				indices: false,
				tones: { 0: "good", 1: "good", 2: "good", 3: "good", 4: "good" },
			}),
		}),
		on("move").state({ a: null }),
		on("next").state({
			b: arr([3, 3], { label: "queue", indices: false, tones: { 0: "warn", 1: "warn" }, note: "from 1 and 2" }),
		}),
		on("twice").state({
			a: arr([0, 1, 2, 3, 3, 4], { label: "out", indices: false, tones: { 4: "bad" } }),
			b: null,
		}),
		on("Mark")
			.nth(4)
			.state({
				a: arr([0, 1, 2, 3, 4], {
					label: "out",
					indices: false,
					tones: { 0: "good", 1: "good", 2: "good", 3: "good", 4: "good" },
				}),
			}),
	]),
})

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

export default chapter(
	"dsa-graphs",
	"Trees and Graphs",
	[
		group("dsa-graph-search", "Graphs and Shortest Paths", [representation, bfs, markEarly]),
		group("dsa-grids", "Grids and Islands", [gridGraphs, dfs, sink]),
		group("dsa-trees", "Binary Trees", [trees, height, traversals, levelOrder]),
		group("dsa-graph-algorithms", "Classic Graph Algorithms", [topo, dijkstra, unionFind]),
	],
	{
		description:
			"Adjacency lists, breadth and depth first search, grids, binary trees, traversals, topological sort, Dijkstra and union find",
		order: 87,
	},
)

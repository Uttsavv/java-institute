import { chapter, empty, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const representation = section("graph-representation", {
	transcript: `
		Graph problems usually hand you an **edge list**: pairs of nodes that are connected.
		That's awkward when you want one node's neighbors, because you'd scan every pair.

		So build an **adjacency list** first, with one list per node.
		Walk the edges and add each end to the other's list. The graph is undirected, so every edge goes both ways.

		Print it. Node zero's neighbors are one and two.
		Building costs O of V plus E, and after that, neighbors are one lookup away.
	`,
	code: {
		animation: stack(
			line("edges", "int[][] edges = { {0, 1}, {0, 2}, {1, 3} };"),
			line("adj", "List<List<Integer>> adj = new ArrayList<>();"),
			line("init", "for (int i = 0; i < 4; i++) adj.add(new ArrayList<>());"),
			line("for", "for (int[] e : edges) {"),
			line("ab", "    adj.get(e[0]).add(e[1]);"),
			line("ba", "    adj.get(e[1]).add(e[0]);    // undirected"),
			line("forEnd", "}"),
			slot.optional("p1", line("p1", ["IO.println(adj);", slot.optional("o1", output("[[1, 2], [0, 3], [0], [1]]"))])),
			slot.optional("p2", line("p2", ["IO.println(adj.get(0));", slot.optional("o2", output("[1, 2]"))])),
		),
		flow: [
			on("edge").nth(1).focus("edges"),
			on("scan").bright("{0, 1}").bright("{0, 2}").bright("{1, 3}").sound("derp"),
			on("adjacency").focus("adj", "init"),
			on("Walk").focus("for", "ab", "ba"),
			on("undirected").focus("ba").cursor("undirected"),
			on("Print").slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("neighbors").nth(2).slots({ p2: "shown", o2: "shown" }).focus("p2"),
			on("lookup").focus.all().sound("success"),
		],
	},
})

const gridGraphs = section("grid-graphs", {
	transcript: `
		Grids are graphs in disguise. Each cell is a node, and its neighbors are the cells up, down, left and right.
		There's no edge list to build.

		Keep two **direction arrays**. The same index in both is one move, so a single loop visits all four neighbors.

		The trap is the border. From the top left corner, the first move goes up to row minus one, and Java throws.
		Check the **bounds** first, and only the two real neighbors get touched.
	`,
	code: {
		animation: stack(
			line("dr", "int[] dr = { -1, 1, 0, 0 };     // up down left right"),
			line("dc", "int[] dc = { 0, 0, -1, 1 };"),
			line("grid", "int[][] grid = new int[3][3];"),
			line("start", "int r = 0, c = 0;               // top left"),
			line("for", "for (int k = 0; k < 4; k++) {"),
			line("nb", "    int nr = r + dr[k], nc = c + dc[k];"),
			slot.optional("bounds", line("bounds", "    if (nr < 0 || nc < 0 || nr >= 3 || nc >= 3) continue;")),
			line("touch", "    grid[nr][nc]++;"),
			line("forEnd", "}"),
			line("print", [
				"IO.println(Arrays.deepToString(grid));",
				slot.optional("o1", output("ArrayIndexOutOfBoundsException")),
				slot.optional("o2", output("[[0, 1, 0], [1, 0, 0], [0, 0, 0]]")),
			]),
		),
		flow: [
			on("disguise").focus("grid"),
			on("direction").focus("dr", "dc").cursor("up down left right"),
			on("index").bright("-1, 1, 0, 0").bright("0, 0, -1, 1"),
			on("loop").focus("for", "nb").cursor("dr[k]"),
			on("border").focus("start", "nb"),
			on("corner").cursor("top left"),
			on("minus").focus("nb", "touch").squiggle("grid[nr][nc]++"),
			on("throws").slots({ o1: "shown" }).focus("print").sound("derp"),
			on("bounds").slots({ bounds: "shown", o1: "hidden" }).focus("bounds").sound("whoosh"),
			on("touched").slots({ o2: "shown" }).focus("print").sound("success"),
		],
	},
})

const bfs = section("bfs-shortest-path", {
	transcript: `
		When every step costs the same, **breadth first search** finds the shortest path.
		It spreads like a ripple, one step at a time, so the first visit to a cell is a shortest route.

		Use an \`ArrayDeque\` as the queue: offer at the back, poll from the front.
		In the distance grid, minus one means unseen.

		The gotcha: mark a cell when you **enqueue** it, not when you poll it, or you get duplicates.
		The far corner is six steps away.
	`,
	code: {
		animation: stack(
			line("dist", "int[][] dist = new int[4][4];"),
			line("fill", "for (int[] row : dist) Arrays.fill(row, -1);"),
			line("q", "var q = new ArrayDeque<int[]>();"),
			line("start", "q.offer(new int[] { 0, 0 }); dist[0][0] = 0;"),
			line("while", "while (!q.isEmpty()) {"),
			line("poll", "    int[] cur = q.poll();"),
			line("k", "    for (int k = 0; k < 4; k++) {"),
			line("nb", "        int r = cur[0] + dr[k], c = cur[1] + dc[k];"),
			line("oob", "        if (r < 0 || c < 0 || r > 3 || c > 3) continue;"),
			line("skip", "        if (g[r][c] == 1 || dist[r][c] != -1) continue;"),
			line("mark", "        dist[r][c] = dist[cur[0]][cur[1]] + 1;"),
			line("push", "        q.offer(new int[] { r, c });"),
			line("kEnd", "    }"),
			line("wEnd", "}"),
			line("ans", ["IO.println(dist[3][3]);", slot.optional("out", output("6"))]),
		),
		flow: [
			on("breadth").focus("q", "while", "poll"),
			on("ripple").focus("k", "nb"),
			on("ArrayDeque").focus("q").cursor("ArrayDeque"),
			on("offer").nth(1).focus("start", "push").cursor("q.offer"),
			on("poll").nth(1).focus("poll").cursor("q.poll()"),
			on("distance").focus("dist", "fill").bright("Arrays.fill(row, -1)"),
			on("gotcha").focus("skip", "mark"),
			on("enqueue").focus("mark", "push").cursor("dist[r][c] ="),
			on("duplicates").bright("dist[r][c] != -1").sound("derp"),
			on("six").slots({ out: "shown" }).focus("ans").sound("success"),
		],
	},
})

const dfs = section("dfs-islands", {
	transcript: `
		**Depth first search** charges down one path until it hits a dead end, then backs up.
		Recursion does that for free.

		The classic job is counting **islands**. Scan every cell. On land, count one and **sink** the whole island,
		so it's never counted twice.

		The sink method stops off the map or on water. Otherwise it floods the cell and recurses four ways. Three islands.

		The gotcha: a huge island can overflow the stack. Then use an \`ArrayDeque\` as your own stack.
	`,
	code: {
		animation: stack(
			line("m1", 'char[][] map = { "11001".toCharArray(),'),
			line("m2", '                 "10011".toCharArray(),'),
			line("m3", '                 "00100".toCharArray() };'),
			slot("part", {
				scan: stack(
					line("sig", "int islands(char[][] g) {"),
					line("count", "    int count = 0;"),
					line("r", "    for (int r = 0; r < g.length; r++)"),
					line("c", "        for (int c = 0; c < g[0].length; c++)"),
					line("hit", "            if (g[r][c] == '1') { count++; sink(g, r, c); }"),
					line("ret", "    return count;"),
					line("end", "}"),
				),
				sink: stack(
					line("ssig", "void sink(char[][] g, int r, int c) {"),
					line("oob1", "    if (r < 0 || c < 0 || r >= g.length) return;"),
					line("oob2", "    if (c >= g[0].length || g[r][c] != '1') return;"),
					line("mark", "    g[r][c] = '0';"),
					line("rec", "    for (int k = 0; k < 4; k++)"),
					line("rec2", "        sink(g, r + dr[k], c + dc[k]);"),
					line("send", "}"),
				),
			}),
			line("use", ["IO.println(islands(map));", slot.optional("out", output("3"))]),
		),
		flow: [
			on("Depth").focus.all(),
			on("islands").nth(1).focus("m1", "m2", "m3"),
			on("Scan").focus("r", "c"),
			on("land").nth(1).focus("hit").cursor("count++"),
			on("sink").nth(1).cursor("sink(g, r, c)"),
			on("stops").slots({ part: "sink" }).focus("oob1", "oob2").sound("whoosh"),
			on("floods").focus("mark").cursor("'0'"),
			on("recurses").focus("rec", "rec2"),
			on("Three").slots({ out: "shown" }).focus("use").sound("success"),
			on("gotcha").focus("rec", "rec2").squiggle("sink(g, r + dr[k], c + dc[k])").sound("derp"),
			on("own").focus.all(),
		],
	},
})

const trees = section("binary-trees", {
	since: { version: 16, note: "Records" },
	transcript: `
		A binary tree gives each node at most two children.
		LeetCode hands you a \`TreeNode\` class, and here a tiny record does the same job.

		The secret of tree problems is to trust the recursion. Take **height**.
		An empty tree has height zero: that's the base case. Any other node is one plus its taller subtree.

		The leaves say one, twenty says two, and the root says three.
		That's O of n time, and the call stack goes as deep as the tree.
	`,
	code: {
		animation: stack(
			line("rec", "record Node(int val, Node left, Node right) {"),
			line("leaf", "    Node(int val) { this(val, null, null); }"),
			line("recEnd", "}"),
			line("root", "Node root = new Node(3, new Node(9),"),
			line("root2", "        new Node(20, new Node(15), new Node(7)));"),
			line("sig", "int height(Node n) {"),
			line("base", "    if (n == null) return 0;"),
			line("step", "    return 1 + Math.max(height(n.left()), height(n.right()));"),
			line("end", "}"),
			slot.optional("p20", line("p20", ["IO.println(height(root.right()));", slot.optional("o20", output("2"))])),
			slot.optional("p3", line("p3", ["IO.println(height(root));", slot.optional("o3", output("3"))])),
		),
		flow: [
			on("binary").focus("root", "root2"),
			on("record").focus("rec", "leaf", "recEnd"),
			on("trust").focus("sig", "base", "step"),
			on("zero").focus("base").cursor("return 0"),
			on("taller").focus("step").bright("Math.max"),
			on("leaves").focus("root", "root2").bright("new Node(9)").bright("new Node(15)").bright("new Node(7)"),
			on("twenty").slots({ p20: "shown", o20: "shown" }).focus("p20").sound("pop"),
			on("root").nth(1).slots({ p3: "shown", o3: "shown" }).focus("p3").sound("success"),
			on("deep").focus("step"),
		],
	},
})

const visit = line("visit", "    order.add(n.val());")

const traversals = section("tree-traversals", {
	transcript: `
		When do you visit the node itself: before its children, between them, or after?
		Those three choices are **preorder**, **inorder** and **postorder**.

		Here the visit comes first, so you get three, nine, twenty, fifteen, seven.

		Slide it between the calls for inorder. On a binary search tree, inorder comes out sorted.

		Slide it to the end for postorder, where children answer before the parent, just like height did.
		All of them are O of n.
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
			line("print", [
				"walk(root); IO.println(order);",
				slot.optional("o1", output("[3, 9, 20, 15, 7]")),
				slot.optional("o2", output("[9, 3, 15, 20, 7]")),
				slot.optional("o3", output("[9, 15, 7, 20, 3]")),
			]),
		),
		flow: [
			on("visit").nth(1).focus("sig", "base", "left", "right"),
			on("preorder").focus("visit", "left", "right"),
			on("first").focus("visit").cursor("order.add"),
			on("three").nth(2).slots({ o1: "shown" }).focus("print"),
			on("Slide")
				.nth(1)
				.slots({ when: "in", o1: "hidden", o2: "shown" })
				.focus("left", "visit", "right", "print")
				.sound("whoosh"),
			on("sorted").focus("print").sound("success"),
			on("Slide")
				.nth(2)
				.slots({ when: "post", o2: "hidden", o3: "shown" })
				.focus("right", "visit", "end", "print")
				.sound("whoosh"),
			on("height").focus("visit"),
			on("All").focus.all(),
		],
	},
})

const levelOrder = section("level-order", {
	transcript: `
		**Level order** traversal is breadth first search on a tree. It reads row by row, from the top down.
		Right side views and level averages all start here.

		The trick is one line: read the queue's **size** before the inner loop.
		At that moment, the queue holds exactly one level. Poll that many nodes, and offer their children for the next pass.

		Round one prints three. Round two, nine and twenty. Round three, fifteen and seven.
		Mind the null checks, because \`ArrayDeque\` throws on null.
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
			line("left", "        if (n.left() != null) q.offer(n.left());"),
			line("right", "        if (n.right() != null) q.offer(n.right());"),
			line("forEnd", "    }"),
			line("print", [
				"    IO.println(level);",
				slot.optional("o1", output("[3]")),
				slot.optional("o2", output("[9, 20]")),
				slot.optional("o3", output("[15, 7]")),
			]),
			line("wEnd", "}"),
		),
		flow: [
			on("Level").nth(1).focus("q", "seed", "while"),
			on("row").nth(1).focus("level", "print"),
			on("trick").focus("for"),
			on("size").cursor("q.size()"),
			on("exactly").bright("q.size()"),
			on("Poll").focus("poll", "add"),
			on("children").focus("left", "right"),
			on("Round").nth(1).slots({ o1: "shown" }).focus("print").sound("ping1"),
			on("Round").nth(2).slots({ o1: "hidden", o2: "shown" }).sound("ping2"),
			on("Round").nth(3).slots({ o2: "hidden", o3: "shown" }).sound("ping3"),
			on("null").nth(1).focus("left", "right").cursor("!= null"),
			on("throws").squiggle("q.offer(n.left())").sound("derp"),
		],
	},
})

const topo = section("topological-sort", {
	transcript: `
		Some jobs have prerequisites, like socks before shoes. A valid order is a **topological sort**,
		and Kahn's algorithm makes it a queue problem.

		Build the adjacency list one way, and count each node's **in degree**. Node three waits on two others.

		Nodes at zero go in the queue. Poll one, add it to the order, and decrement its neighbors.
		Anyone at zero joins the queue.

		If the order comes up short, there's a **cycle**. It's O of V plus E.
	`,
	code: {
		animation: stack(
			line("pre", "int[][] pre = { {0, 1}, {0, 2}, {1, 3}, {2, 3} };"),
			slot("phase", {
				build: stack(
					line("indeg", "int[] indeg = new int[4];"),
					line("bfor", "for (int[] e : pre) {"),
					line("badj", "    adj.get(e[0]).add(e[1]);    // one way"),
					line("binc", "    indeg[e[1]]++;"),
					line("bend", "}"),
					line("pin", ["IO.println(Arrays.toString(indeg));", slot.optional("oin", output("[0, 1, 1, 2]"))]),
				),
				run: stack(
					line("q", "var q = new ArrayDeque<Integer>();"),
					line("seed", "for (int i = 0; i < 4; i++) if (indeg[i] == 0) q.offer(i);"),
					line("order", "List<Integer> order = new ArrayList<>();"),
					line("while", "while (!q.isEmpty()) {"),
					line("poll", "    int u = q.poll();"),
					line("add", "    order.add(u);"),
					line("relax", "    for (int v : adj.get(u)) if (--indeg[v] == 0) q.offer(v);"),
					line("wEnd", "}"),
					line("print", ["IO.println(order);", slot.optional("out", output("[0, 1, 2, 3]"))]),
					slot.optional("cyc", line("cyc", 'if (order.size() < 4) IO.println("cycle!");')),
				),
			}),
		),
		flow: [
			on("prerequisites").focus("pre"),
			on("Build").focus("bfor", "badj").cursor("one way"),
			on("degree").focus("binc").cursor("indeg[e[1]]++"),
			on("waits").slots({ oin: "shown" }).focus("pin"),
			on("queue").nth(2).slots({ phase: "run" }).focus("q", "seed").cursor("indeg[i] == 0").sound("whoosh"),
			on("Poll").focus("poll", "add"),
			on("decrement").focus("relax").cursor("--indeg[v]"),
			on("joins").slots({ out: "shown" }).focus("relax", "print").bright("q.offer(v)").sound("success"),
			on("short").slots({ cyc: "shown" }).focus("cyc").cursor("order.size() < 4"),
			on("cycle").nth(1).sound("doom"),
			on("plus").focus.all(),
		],
	},
})

const dijkstra = section("dijkstra", {
	transcript: `
		With weighted edges, breadth first search counts hops, not cost.
		Use **Dijkstra** instead, as long as no weight is negative.

		It's greedy: always settle the closest unsettled node.
		Java's \`PriorityQueue\` is a min heap, so it hands you that node.

		You can't lower a key in the heap, so a better distance is just a new entry.
		The old one goes **stale**: skip it when it pops.

		Node one improves from four to three, in O of E log V.
	`,
	code: {
		animation: stack(
			line("edges", "int[][] edges = { {0,1,4}, {0,2,1}, {2,1,2}, {1,3,1} };"),
			slot("phase", {
				setup: stack(
					line("dist", "int[] dist = new int[4];"),
					line("inf", "Arrays.fill(dist, Integer.MAX_VALUE); dist[0] = 0;"),
					line("pq1", "var pq = new PriorityQueue<int[]>("),
					line("pq2", "        Comparator.comparingInt(a -> a[1]));"),
					line("seed", "pq.offer(new int[] { 0, 0 });       // {node, dist}"),
				),
				loop: stack(
					line("while", "while (!pq.isEmpty()) {"),
					line("poll", "    int[] t = pq.poll(); int u = t[0], d = t[1];"),
					line("stale", "    if (d > dist[u]) continue;      // stale"),
					line("for", "    for (int[] e : adj.get(u)) {    // {to, w}"),
					line("nd", "        int v = e[0], nd = d + e[1];"),
					line("worse", "        if (nd >= dist[v]) continue;"),
					line("relax", "        dist[v] = nd; pq.offer(new int[] { v, nd });"),
					line("fEnd", "    }"),
					line("wEnd", "}"),
					line("print", ["IO.println(Arrays.toString(dist));", slot.optional("out", output("[0, 3, 1, 4]"))]),
				),
			}),
		),
		flow: [
			on("weighted").focus("edges"),
			on("Dijkstra").focus("dist", "inf"),
			on("settle").nth(1).focus("pq1", "pq2").bright("a -> a[1]"),
			on("PriorityQueue").focus("pq1", "pq2").cursor("PriorityQueue"),
			on("lower").slots({ phase: "loop" }).focus("relax").cursor("pq.offer").sound("whoosh"),
			on("stale").nth(1).focus("stale"),
			on("skip").bright("if (d > dist[u]) continue"),
			on("improves").slots({ out: "shown" }).focus("print").sound("success"),
			on("log").focus.all(),
		],
	},
})

const unionFind = section("union-find", {
	transcript: `
		**Union find** tracks groups, like circles of friends. Each group has a root,
		and two nodes are connected when their roots match.

		\`find\` follows parent links up to the root, and **path compression** points each node straight at it.

		\`union\` joins two roots. Same root already? This edge would close a cycle, so it returns false.

		Three unions build a chain. Union of zero and two says false and flattens it.
		With union by size too, each call is nearly constant.
	`,
	code: {
		animation: stack(
			line("parent", "int[] parent = { 0, 1, 2, 3, 4 };    // own root"),
			line("groups", "int groups = 5;"),
			slot("phase", {
				methods: stack(
					line("find", "int find(int x) {"),
					line("compress", "    if (parent[x] != x) parent[x] = find(parent[x]);"),
					line("root", "    return parent[x];"),
					line("findEnd", "}"),
					line("union", "boolean union(int a, int b) {"),
					line("roots", "    int ra = find(a), rb = find(b);"),
					line("same", "    if (ra == rb) return false;"),
					line("hang", "    parent[ra] = rb; groups--;"),
					line("true", "    return true;"),
					line("unionEnd", "}"),
				),
				use: stack(
					line("joins", "union(0, 1); union(1, 2); union(3, 4);"),
					line("p1", ["IO.println(Arrays.toString(parent));", slot.optional("o1", output("[1, 2, 2, 4, 4]"))]),
					line("p2", ['IO.println(union(0, 2) + " " + groups);', slot.optional("o2", output("false 2"))]),
					line("p3", ["IO.println(Arrays.toString(parent));", slot.optional("o3", output("[2, 2, 2, 4, 4]"))]),
				),
			}),
		),
		flow: [
			on("Union").nth(1).focus("parent", "groups").cursor("own root"),
			on("find").nth(2).focus("find", "compress", "root"),
			on("compression").bright("parent[x] = find(parent[x])"),
			on("joins").focus("union", "roots", "hang"),
			on("Same").focus("same").cursor("return false"),
			on("chain").nth(1).slots({ phase: "use", o1: "shown" }).focus("joins", "p1").sound("whoosh"),
			on("says").slots({ o2: "shown" }).focus("p2"),
			on("flattens").slots({ o3: "shown" }).focus("p3").sound("success"),
			on("constant").focus.all(),
		],
	},
})

export default chapter(
	"dsa-graphs",
	"Trees and Graphs",
	[
		group("dsa-graph-search", "Graph Search", [representation, gridGraphs, bfs, dfs]),
		group("dsa-trees", "Binary Trees", [trees, traversals, levelOrder]),
		group("dsa-graph-algorithms", "Classic Graph Algorithms", [topo, dijkstra, unionFind]),
	],
	{
		description:
			"Adjacency lists, grids, BFS, DFS, binary trees, traversals, topological sort, Dijkstra and union find",
		order: 86,
	},
)

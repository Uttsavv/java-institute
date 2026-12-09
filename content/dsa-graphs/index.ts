import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const representation = section("graph-representation", {
	transcript: `
		Graph problems usually hand you an **edge list**: an array of pairs, where each pair connects two nodes.
		Scanning that whole array every time you want one node's neighbors is slow.

		So the first move is almost always to build an **adjacency list**. Make one empty list per node.
		Then for every edge, add each end to the other end's list. An undirected graph needs both directions.
		Printing it shows node zero next to one and two, node one next to zero and three, and so on.
		Building it costs O of V plus E.

		Grids are graphs too, just implicit ones. A cell's neighbors are up, down, left and right.
		Two small direction arrays, \`dr\` and \`dc\`, let one loop visit all four. Just check the bounds before you use a neighbor.
	`,
	code: {
		animation: stack(
			line("n", "int n = 4;"),
			line("edges", "int[][] edges = { {0, 1}, {0, 2}, {1, 3} };"),
			slot.optional("build", line("adj", "List<List<Integer>> adj = new ArrayList<>();")),
			slot.optional("build", line("init", "for (int i = 0; i < n; i++) adj.add(new ArrayList<>());")),
			slot.optional("build", line("for", "for (int[] e : edges) {")),
			slot.optional("build", line("ab", "    adj.get(e[0]).add(e[1]);")),
			slot.optional("build", line("ba", "    adj.get(e[1]).add(e[0]);   // undirected: both ways")),
			slot.optional("build", line("forEnd", "}")),
			slot.optional(
				"print",
				line("print", ["IO.println(adj);  // O(V + E)", slot.optional("out", output("[[1, 2], [0, 3], [0], [1]]"))]),
			),
			slot.optional("grid", line("gc", "// grid: neighbors of (r, c) are (r + dr[k], c + dc[k])")),
			slot.optional("grid", line("dr", "int[] dr = { -1, 1, 0, 0 };   // up, down, left, right")),
			slot.optional("grid", line("dc", "int[] dc = { 0, 0, -1, 1 };")),
		),
		flow: [
			on("edge").nth(1).focus("edges"),
			on("adjacency").slots({ build: "shown" }).focus("adj"),
			on("empty").focus("init"),
			on("every").nth(2).focus("for", "ab", "ba"),
			on("undirected").focus("ba").cursor("undirected"),
			on("Printing").slots({ print: "shown", out: "shown" }).focus("print"),
			on("Grids").slots({ grid: "shown" }).focus("gc", "dr", "dc"),
			on("direction").nth(2).bright("dr[k]"),
			on("bounds").focus.all(),
		],
	},
})

const bfs = section("bfs-shortest-path", {
	transcript: `
		When a problem asks for the **shortest** path and every step costs the same, reach for breadth first search.
		It explores in rings: everything one step away, then two steps, and so on.
		So the first time you reach a cell, you got there by a shortest route.

		Use an \`ArrayDeque\` as the queue. Offer at the back, poll from the front.
		Here the distance grid doubles as the visited array, with minus one meaning unvisited.

		The key detail: mark a cell visited the moment you **enqueue** it, not when you take it out.
		Otherwise the same cell can be added many times.

		For this three by three maze the answer is four. If the corner were unreachable, it would stay minus one.
		Each cell enters the queue at most once, so it's O of rows times columns.
	`,
	code: {
		animation: stack(
			line("g", "int[][] g = { {0, 0, 1}, {1, 0, 1}, {1, 0, 0} };  // 1 = wall"),
			line("rc", "int R = g.length, C = g[0].length;"),
			line("dist", "int[][] dist = new int[R][C];"),
			line("fill", "for (int[] row : dist) Arrays.fill(row, -1);  // unvisited"),
			line("q", "ArrayDeque<int[]> q = new ArrayDeque<>();"),
			line("start", "q.offer(new int[] { 0, 0 }); dist[0][0] = 0;"),
			line("while", "while (!q.isEmpty()) {"),
			line("poll", "    int[] cur = q.poll();"),
			line("k", "    for (int k = 0; k < 4; k++) {           // dr, dc as before"),
			line("nb", "        int r = cur[0] + dr[k], c = cur[1] + dc[k];"),
			line("oob", "        if (r < 0 || c < 0 || r >= R || c >= C) continue;"),
			line("skip", "        if (g[r][c] == 1 || dist[r][c] != -1) continue;"),
			line("mark", "        dist[r][c] = dist[cur[0]][cur[1]] + 1;  // mark now"),
			line("push", "        q.offer(new int[] { r, c });"),
			line("kEnd", "    }"),
			line("wEnd", "}"),
			line("ans", ["IO.println(dist[R - 1][C - 1]);  // O(R * C)", slot.optional("out", output("4"))]),
		),
		flow: [
			on("shortest").nth(1).focus("g"),
			on("rings").focus("while", "poll"),
			on("ArrayDeque").focus("q").cursor("ArrayDeque"),
			on("Offer").cursor("offer"),
			on("poll").nth(1).focus("poll").cursor("poll"),
			on("doubles").focus("dist", "fill").bright("-1"),
			on("enqueue").focus("mark", "push").cursor("mark now"),
			on("Otherwise").focus("skip"),
			on("maze").slots({ out: "shown" }).focus("ans").sound("success"),
			on("unreachable").bright("dist[R - 1][C - 1]"),
			on("rows").focus.all(),
		],
	},
})

const dfs = section("dfs-islands", {
	transcript: `
		Depth first search goes as deep as it can down one path before backing up.
		Recursion gives you that for free, because the call stack remembers where to return.

		The classic use is counting **islands**: groups of connected land cells. Scan every cell.
		When you hit land, count one island, then call \`sink\` to flood the whole island so it never gets counted again.

		Inside \`sink\`, bail out if you're off the grid or not on land.
		Otherwise mark the cell, here by overwriting it with water, and recurse in all four directions.
		Mutating the input is a common trick. Use a separate boolean array if you must keep the grid.

		This map has two islands. Each cell is handled a constant number of times, so it's O of rows times columns.
		One caution: a huge grid can make the recursion deep enough to overflow the stack.
	`,
	code: {
		animation: stack(
			line("sig", "int islands(char[][] g) {"),
			line("count", "    int count = 0;"),
			line("r", "    for (int r = 0; r < g.length; r++)"),
			line("c", "        for (int c = 0; c < g[0].length; c++)"),
			line("hit", "            if (g[r][c] == '1') { count++; sink(g, r, c); }"),
			line("ret", "    return count;"),
			line("end", "}"),
			line("sink", "void sink(char[][] g, int r, int c) {"),
			line("oob", "    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length) return;"),
			line("land", "    if (g[r][c] != '1') return;"),
			line("mark", "    g[r][c] = '0';                         // mark visited"),
			line("rec", "    for (int k = 0; k < 4; k++) sink(g, r + dr[k], c + dc[k]);"),
			line("sinkEnd", "}"),
			line("use", ["IO.println(islands(map));  // rows 110, 100, 011", slot.optional("out", output("2"))]),
		),
		flow: [
			on("deep").nth(1).focus("rec"),
			on("islands").nth(1).focus("sig"),
			on("Scan").focus("r", "c"),
			on("land").nth(2).focus("hit").cursor("count++"),
			on("flood").cursor("sink(g, r, c)"),
			on("bail").focus("oob", "land"),
			on("overwriting").focus("mark").cursor("'0'"),
			on("recurse").focus("rec"),
			on("Mutating").bright("'0'"),
			on("map").slots({ out: "shown" }).focus("use").sound("success"),
			on("caution").focus("rec").sound("derp"),
		],
	},
})

const components = section("dfs-iterative-components", {
	transcript: `
		On a general graph, the same idea counts **connected components**.
		And if recursion depth worries you, replace the call stack with your own.

		An \`ArrayDeque\` works as a stack too: \`push\` and \`pop\` both use the front.
		For each node not yet seen, start a new component and push it. Then keep popping.
		Every unseen neighbor gets marked and pushed.

		This is the same shape as breadth first search. Swap the stack for a queue and you get BFS order instead.
		For counting components, either order works.

		With edges zero one, one two, and three four, the five nodes form two components.
		Every node and edge is handled once, so it's O of V plus E, with no risk of a stack overflow.
	`,
	code: {
		animation: stack(
			line("sig", "int components(int n, List<List<Integer>> adj) {"),
			line("seen", "    boolean[] seen = new boolean[n];"),
			line("stack", "    ArrayDeque<Integer> stack = new ArrayDeque<>();"),
			line("count", "    int count = 0;"),
			line("for", "    for (int s = 0; s < n; s++) {"),
			line("skip", "        if (seen[s]) continue;"),
			line("inc", "        count++;                          // new component"),
			line("push", "        stack.push(s); seen[s] = true;"),
			line("while", "        while (!stack.isEmpty()) {"),
			line("pop", "            int u = stack.pop();"),
			line("nb", "            for (int v : adj.get(u))"),
			line("visit", "                if (!seen[v]) { seen[v] = true; stack.push(v); }"),
			line("wEnd", "        }"),
			line("fEnd", "    }"),
			line("ret", "    return count;                         // O(V + E)"),
			line("end", "}"),
			line("use", ["// n = 5, edges {0,1} {1,2} {3,4}", slot.optional("out", output("2"))]),
		),
		flow: [
			on("connected").focus("sig"),
			on("replace").focus("stack"),
			on("push").nth(1).cursor("push"),
			on("pop").nth(1).cursor("pop"),
			on("seen").focus("skip", "inc", "push"),
			on("popping").focus("while", "pop"),
			on("unseen").focus("nb", "visit"),
			on("queue").bright("stack", { nth: 2 }),
			on("five").slots({ out: "shown" }).focus("use").sound("success"),
			on("overflow").focus.all(),
		],
	},
})

const trees = section("binary-trees", {
	since: { version: 16, note: "Records" },
	transcript: `
		A tree is a connected graph with no cycles, and a binary tree gives each node at most two children.
		LeetCode hands you a mutable \`TreeNode\` class with public fields. In your own code, a small record is enough.

		Most tree problems are a few lines of recursion. First ask: what should an empty tree return? That's your base case.
		Then combine the answers from the left and right subtrees.

		For **height**, an empty tree is zero, and any other node is one plus the taller of its two subtrees.
		This tree has three levels, so it prints three.

		Each node is visited once, so it's O of n time. The extra space is the recursion depth, O of h.
		That's about log n for a balanced tree, but n for a tree shaped like a linked list.
	`,
	code: {
		animation: stack(
			line("rec", "record Node(int val, Node left, Node right) {"),
			line("leaf", "    Node(int val) { this(val, null, null); }   // a leaf"),
			line("recEnd", "}"),
			line("sig", "int height(Node n) {"),
			line("base", "    if (n == null) return 0;                    // empty tree"),
			line("step", "    return 1 + Math.max(height(n.left()), height(n.right()));"),
			line("end", "}"),
			slot.optional("use", line("root", "Node root = new Node(3, new Node(9),")),
			slot.optional("use", line("root2", "        new Node(20, new Node(15), new Node(7)));")),
			slot.optional("use", line("print", ["IO.println(height(root));", slot.optional("out", output("3"))])),
		),
		flow: [
			on("binary").focus("rec"),
			on("record").focus("rec", "leaf", "recEnd"),
			on("recursion").focus("sig", "base", "step"),
			on("empty").nth(1).focus("base"),
			on("combine").focus("step").bright("Math.max"),
			on("height").nth(1).cursor("height"),
			on("taller").bright("1 +"),
			on("levels").slots({ use: "shown" }).focus("root", "root2"),
			on("prints").slots({ out: "shown" }).focus("print").sound("pop"),
			on("depth").focus("step"),
			on("balanced").focus.all(),
		],
	},
})

const levelOrder = section("level-order", {
	transcript: `
		Breadth first search on a tree is called **level order** traversal.
		Many problems want the nodes grouped by depth, like the right side view or the average of each level.

		The trick is to read the queue's size before the inner loop starts.
		At that moment the queue holds exactly one level. Poll that many nodes, collect their values,
		and offer their children, which belong to the next level.
		The null checks matter: \`ArrayDeque\` refuses null elements and throws.

		For our tree that prints three, then nine and twenty, then fifteen and seven.
		It's O of n time. The queue holds at most one level, which can be about half the nodes.
	`,
	code: {
		animation: stack(
			line("sig", "void levels(Node root) {"),
			line("q", "    ArrayDeque<Node> q = new ArrayDeque<>();"),
			line("seed", "    if (root != null) q.offer(root);"),
			line("while", "    while (!q.isEmpty()) {"),
			line("level", "        List<Integer> level = new ArrayList<>();"),
			line("for", "        for (int i = q.size(); i > 0; i--) {   // size read once"),
			line("poll", "            Node n = q.poll();"),
			line("add", "            level.add(n.val());"),
			line("left", "            if (n.left() != null) q.offer(n.left());"),
			line("right", "            if (n.right() != null) q.offer(n.right());"),
			line("forEnd", "        }"),
			line("print", ["        IO.println(level);", slot.optional("out", output("[3]  [9, 20]  [15, 7]"))]),
			line("wEnd", "    }"),
			line("end", "}"),
		),
		flow: [
			on("level").nth(1).focus("sig"),
			on("grouped").focus("level"),
			on("size").nth(1).focus("for").cursor("q.size()"),
			on("exactly").bright("q.size()"),
			on("Poll").focus("poll", "add"),
			on("children").focus("left", "right"),
			on("null").nth(1).cursor("!= null"),
			on("refuses").focus("seed", "left", "right").sound("derp"),
			on("prints").slots({ out: "shown" }).focus("print").sound("success"),
			on("half").focus.all(),
		],
	},
})

const topo = section("topological-sort", {
	transcript: `
		When tasks have prerequisites and you need a valid order to do them in, that's a **topological sort**.
		Kahn's algorithm is the friendliest version.

		Count each node's incoming edges, its in degree. Nodes with an in degree of zero have no prerequisites, so they start in the queue.
		Each time you poll a node, append it to the order, then remove its outgoing edges by decrementing each neighbor's count.
		A neighbor that drops to zero is now free, so offer it.

		Here zero must come before one and two, and both of those come before three. The result is zero, one, two, three.

		A bonus check: if the result is shorter than n, some nodes never reached zero.
		That means there's a **cycle**, and no valid order exists. It all runs in O of V plus E.
	`,
	code: {
		animation: stack(
			line("n", "int n = 4;"),
			line("pre", "int[][] pre = { {0, 1}, {0, 2}, {1, 3}, {2, 3} };  // a before b"),
			line("adj", "List<List<Integer>> adj = new ArrayList<>();"),
			line("init", "for (int i = 0; i < n; i++) adj.add(new ArrayList<>());"),
			line("indeg", "int[] indeg = new int[n];"),
			line("build", "for (int[] e : pre) { adj.get(e[0]).add(e[1]); indeg[e[1]]++; }"),
			line("q", "ArrayDeque<Integer> q = new ArrayDeque<>();"),
			line("seed", "for (int i = 0; i < n; i++) if (indeg[i] == 0) q.offer(i);"),
			line("order", "List<Integer> order = new ArrayList<>();"),
			line("while", "while (!q.isEmpty()) {"),
			line("poll", "    int u = q.poll();"),
			line("add", "    order.add(u);"),
			line("relax", "    for (int v : adj.get(u)) if (--indeg[v] == 0) q.offer(v);"),
			line("wEnd", "}"),
			line("print", ["IO.println(order);  // O(V + E)", slot.optional("out", output("[0, 1, 2, 3]"))]),
			slot.optional("cyc", line("cyc", 'if (order.size() < n) IO.println("cycle!");')),
		),
		flow: [
			on("prerequisites").nth(1).focus("pre"),
			on("Kahn").focus.all(),
			on("incoming").focus("indeg", "build").cursor("indeg[e[1]]++"),
			on("queue").focus("q", "seed"),
			on("poll").focus("poll", "add"),
			on("decrementing").focus("relax").cursor("--indeg[v]"),
			on("free").bright("q.offer(v)"),
			on("result").nth(1).slots({ out: "shown" }).focus("print").sound("success"),
			on("cycle").slots({ cyc: "shown" }).focus("cyc").sound("doom"),
		],
	},
})

const dijkstra = section("dijkstra", {
	transcript: `
		When edges have different weights, and none are negative, breadth first search isn't enough. Use **Dijkstra**.

		Keep the best known distance to every node, starting at infinity, except the source, which starts at zero.
		A \`PriorityQueue\` of int arrays always hands you the closest unsettled node.
		Java's priority queue is a min heap, so a comparator on the distance slot is all you need.

		There's no way to lower a key in place, so when a distance improves you simply offer a new entry.
		That leaves **stale** entries behind. When you poll one that's worse than the distance you already know, skip it.

		Then relax each edge: if going through this node is shorter, update the distance and offer it.

		Here the direct edge to node one costs four, but going through node two costs three.
		The cost is O of E log V. Negative weights break it.
	`,
	code: {
		animation: stack(
			line("sig", "int[] dijkstra(List<List<int[]>> adj, int src) {  // {to, w}"),
			line("dist", "    int[] dist = new int[adj.size()];"),
			line("inf", "    Arrays.fill(dist, Integer.MAX_VALUE);"),
			line("pq", "    PriorityQueue<int[]> pq ="),
			line("cmp", "        new PriorityQueue<>(Comparator.comparingInt(a -> a[1]));"),
			line("src", "    dist[src] = 0; pq.offer(new int[] { src, 0 });"),
			line("while", "    while (!pq.isEmpty()) {"),
			line("poll", "        int[] t = pq.poll(); int u = t[0], d = t[1];"),
			line("stale", "        if (d > dist[u]) continue;                // stale entry"),
			line("for", "        for (int[] e : adj.get(u)) {"),
			line("nd", "            int v = e[0], nd = d + e[1];"),
			line("worse", "            if (nd >= dist[v]) continue;"),
			line("relax", "            dist[v] = nd; pq.offer(new int[] { v, nd });"),
			line("fEnd", "        }"),
			line("wEnd", "    }"),
			line("ret", "    return dist;                      // O(E log V)"),
			line("end", "}"),
			line("use", ["// 0->1 (4), 0->2 (1), 2->1 (2), 1->3 (1)", slot.optional("out", output("[0, 3, 1, 4]"))]),
		),
		flow: [
			on("weights").nth(1).focus("sig"),
			on("infinity").focus("dist", "inf").cursor("Integer.MAX_VALUE"),
			on("source").nth(1).cursor("dist[src] = 0"),
			on("PriorityQueue").focus("pq", "cmp"),
			on("comparator").bright("Comparator.comparingInt(a -> a[1])"),
			on("improves").cursor("pq.offer(new int[] { v, nd })"),
			on("stale").nth(1).focus("poll", "stale"),
			on("skip").cursor("continue"),
			on("relax").focus("for", "nd", "worse", "relax"),
			on("direct").slots({ out: "shown" }).focus("use").sound("success"),
			on("Negative").nth(2).focus.all().sound("doom"),
		],
	},
})

const unionFind = section("union-find", {
	transcript: `
		**Union find**, also called a disjoint set, answers one question fast: are these two nodes in the same group?
		It shines when edges arrive one at a time.

		Every node starts as its own parent. \`find\` follows parent links up to the root, which represents the group.
		**Path compression** points every node on that path straight at the root, so later lookups are short.

		\`union\` finds both roots. If they're equal, the nodes were already connected, which in an undirected graph means this edge closes a cycle.
		Otherwise, hang one root under the other.

		Start with five groups and subtract one per successful union.
		After joining zero one, one two and three four, joining zero and two returns false, leaving two groups.

		With path compression alone, operations cost O of log n amortized.
		Add union by size or rank, and they become nearly constant.
	`,
	code: {
		animation: stack(
			line("parent", "int[] parent = IntStream.range(0, 5).toArray();  // own parent"),
			line("groups", "int groups = 5;"),
			line("find", "int find(int x) {"),
			line("compress", "    if (parent[x] != x) parent[x] = find(parent[x]);"),
			line("root", "    return parent[x];"),
			line("findEnd", "}"),
			line("union", "boolean union(int a, int b) {"),
			line("roots", "    int ra = find(a), rb = find(b);"),
			line("same", "    if (ra == rb) return false;           // already connected"),
			line("hang", "    parent[ra] = rb; groups--;"),
			line("true", "    return true;"),
			line("unionEnd", "}"),
			line("joins", "union(0, 1); union(1, 2); union(3, 4);"),
			line("print", ['IO.println(union(0, 2) + " " + groups);', slot.optional("out", output("false 2"))]),
		),
		flow: [
			on("group").nth(1).focus.all(),
			on("parent").nth(1).focus("parent").cursor("IntStream.range(0, 5)"),
			on("links").focus("find", "compress", "root"),
			on("compression").nth(1).bright("parent[x] = find(parent[x])"),
			on("roots").focus("roots"),
			on("equal").focus("same"),
			on("hang").focus("hang").cursor("parent[ra] = rb"),
			on("subtract").bright("groups--"),
			on("joining").nth(1).focus("joins"),
			on("false").slots({ out: "shown" }).focus("print").sound("success"),
			on("amortized").focus("compress"),
			on("constant").focus.all(),
		],
	},
})

export default chapter(
	"dsa-graphs",
	"Trees and Graphs",
	[
		group("dsa-graph-search", "Graph Search", [representation, bfs, dfs, components]),
		group("dsa-trees", "Binary Trees", [trees, levelOrder]),
		group("dsa-graph-algorithms", "Classic Graph Algorithms", [topo, dijkstra, unionFind]),
	],
	{
		description: "Adjacency lists, grids, BFS, DFS, binary trees, topological sort, Dijkstra and union find",
		order: 86,
	},
)

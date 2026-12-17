import { chapter, empty, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const representation = section("graph-representation", {
	transcript: `
		Say you're building a tiny friends app. There are 4 people, numbered \`0\` to \`3\`, and a list of friendships, one pair each.

		The people are called **nodes**, and the links between them are **edges**. Together they make a **graph**.

		Who are the friends of person \`0\`? With only pairs, you'd check every single pair. That gets slower as the list grows.

		So give each person their own list of friends, called an **adjacency list**. Friendship goes both ways, so each pair gets added twice.

		Print it, and the friends of person \`0\` come straight back: \`[1, 2]\`.
	`,
	code: {
		animation: stack(
			line("edges", "int[][] edges = { {0, 1}, {0, 2}, {1, 3} };"),
			slot.optional(
				"build",
				stack(
					line("adj", "List<List<Integer>> adj = new ArrayList<>();"),
					line("init", "for (int i = 0; i < 4; i++) adj.add(new ArrayList<>());"),
					line("for", "for (int[] e : edges) {"),
					line("ab", "    adj.get(e[0]).add(e[1]);"),
					line("ba", "    adj.get(e[1]).add(e[0]);   // both ways"),
					line("forEnd", "}"),
				),
			),
			slot.optional("p1", line("p1", ["IO.println(adj);", slot.optional("o1", output("[[1, 2], [0, 3], [0], [1]]"))])),
			slot.optional("p2", line("p2", ["IO.println(adj.get(0));", slot.optional("o2", output("[1, 2]"))])),
		),
		flow: [
			on("friendships").focus("edges"),
			on("edges").bright("{0, 1}").bright("{0, 2}").bright("{1, 3}"),
			on("single").bright("{0, 1}").bright("{0, 2}").bright("{1, 3}"),
			on("slower").sound("derp"),
			on("own").slots({ build: "shown" }).focus("adj", "init"),
			on("adjacency").cursor("List<List<Integer>>"),
			on("twice").focus("for", "ab", "ba").cursor("both ways"),
			on("Print").slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("straight").slots({ p2: "shown", o2: "shown" }).focus("p2").sound("success"),
		],
	},
})

const bfs = section("bfs-shortest-path", {
	since: { version: 10, feature: "var", note: "List.of: Java 9. var: Java 10" },
	transcript: `
		Now you live in town \`0\`, and roads join the towns. What's the fewest stops to reach every other town?

		Explore like a ripple in a pond: first the towns 1 stop away, then 2, then 3.

		A **queue** gives you that order for free. Towns join at the back and leave from the front, so nearer towns always come out first.

		\`-1\` means not reached yet. Each newly reached town gets the distance of the town you came from, plus 1.

		This is **breadth first search**: wide before deep. Town \`4\` is 3 stops away.
	`,
	code: {
		animation: stack(
			line("roads", "int[][] roads = { {0,1}, {0,2}, {1,3}, {2,3}, {3,4} };"),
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
			line("print", ["IO.println(Arrays.toString(dist));", slot.optional("out", output("[0, 1, 1, 2, 3]"))]),
		),
		flow: [
			on("fewest").focus("roads"),
			on("ripple").focus("while", "poll", "for"),
			on("queue").nth(1).focus("q").cursor("ArrayDeque"),
			on("back").focus("offer").cursor("q.offer(v)"),
			on("front").focus("poll").cursor("q.poll()"),
			on("-1").focus("dist").bright("-1, -1, -1, -1"),
			on("newly").focus("skip", "set").cursor("dist[u] + 1"),
			on("breadth").focus.all(),
			on("4").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const markEarly = section("bfs-mark-early", {
	since: { version: 10, feature: "var" },
	transcript: `
		Here's a sneaky bug to avoid. Watch the order towns leave the queue: \`0 1 2 3 4\`. Each town comes out once.

		That works because a town is marked as seen the moment it joins the queue.

		Now move the marking to when a town leaves instead. Town \`3\` is next to both \`1\` and \`2\`. Each of them adds it before anyone marks it, so \`3\` sneaks in twice.

		Here that's one wasted trip. On a big grid, it snowballs into thousands. So mark a town when you add it.
	`,
	code: {
		animation: stack(
			line("seen", "boolean[] seen = new boolean[5];"),
			line("q", "var q = new ArrayDeque<Integer>();"),
			line("start", ["q.offer(0);", slot("mode", { early: " seen[0] = true;", late: empty })]),
			line("while", "while (!q.isEmpty()) {"),
			line("poll", "    int u = q.poll();"),
			line("print", [
				'    IO.print(u + " ");',
				slot.optional("o1", output("0 1 2 3 4")),
				slot.optional("o2", output("0 1 2 3 3 4")),
			]),
			slot("mode", { early: empty, late: line("late", "    if (seen[u]) continue; seen[u] = true;") }),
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
			on("joins").focus("start", "mark", "offer").cursor("seen[v] = true"),
			on("move").slots({ mode: "late", o1: "hidden" }).focus("late").sound("whoosh"),
			on("next").focus("for", "skip", "offer"),
			on("twice").slots({ o2: "shown" }).focus("print").sound("derp"),
			on("snowballs").sound("doom"),
			on("add").nth(2).slots({ mode: "early", o2: "hidden", o1: "shown" }).focus("mark").sound("whoosh"),
		],
	},
})

const gridGraphs = section("grid-graphs", {
	transcript: `
		Lots of puzzles are grids: mazes, maps, game boards. A grid is a graph in disguise. Each cell's **neighbors** are the cells right next to it: up, down, left and right.

		Two little arrays make that easy. The same position in both is one move, so a single loop tries all 4 directions.

		From the middle, you get \`b h d f\`.

		Now start in the top left corner. The first move goes up, off the board, and Java throws.

		So check you're still on the board first. Now the corner gets just \`d b\`.
	`,
	code: {
		animation: stack(
			line("g", 'String[] g = { "abc", "def", "ghi" };'),
			line("dr", "int[] dr = { -1, 1, 0, 0 };    // up, down"),
			line("dc", "int[] dc = { 0, 0, -1, 1 };    // left, right"),
			line("start", [
				"int r = ",
				slot("pos", { mid: "1", corner: "0" }),
				", c = ",
				slot("pos", { mid: "1", corner: "0" }),
				";",
			]),
			line("for", "for (int k = 0; k < 4; k++) {"),
			line("nb", "    int nr = r + dr[k], nc = c + dc[k];"),
			slot.optional("bounds", line("bounds", "    if (nr < 0 || nc < 0 || nr > 2 || nc > 2) continue;")),
			line("print", [
				'    IO.print(g[nr].charAt(nc) + " ");',
				slot.optional("o1", output("b h d f")),
				slot.optional("o2", output("ArrayIndexOutOfBoundsException")),
				slot.optional("o3", output("d b")),
			]),
			line("forEnd", "}"),
		),
		flow: [
			on("puzzles").focus("g"),
			on("neighbors").focus("g", "dr", "dc"),
			on("arrays").focus("dr", "dc"),
			on("position").bright("-1, 1, 0, 0").bright("0, 0, -1, 1"),
			on("loop").focus("for", "nb").cursor("dr[k]"),
			on("middle").focus("start", "print"),
			on("get").nth(1).slots({ o1: "shown" }),
			on("corner").nth(1).slots({ pos: "corner", o1: "hidden" }).focus("start").sound("whoosh"),
			on("off").focus("nb", "print").squiggle("g[nr]"),
			on("throws").slots({ o2: "shown" }).sound("derp"),
			on("check").slots({ bounds: "shown", o2: "hidden" }).focus("bounds").sound("whoosh"),
			on("just").slots({ o3: "shown" }).focus("print").sound("success"),
		],
	},
})

const dfs = section("dfs-islands", {
	transcript: `
		Here's a map seen from above. \`1\` is land and \`0\` is water. How many islands are there?

		Walk over every cell. When you step on land, that's a new island, so add 1 to \`count\`.

		But an island has many cells, and you don't want to count it again at its next cell. So right away, **sink** the whole island, turning all its land into water. Now each island gets counted exactly once.

		The answer is \`3\`. How \`sink\` works comes next.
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
			on("land").nth(2).focus("hit", "inc").cursor("count++"),
			on("again").focus("m1", "m2"),
			on("sink").nth(1).focus("sink").cursor("sink(map, r, c)"),
			on("exactly").focus("hit", "inc", "sink"),
			on("answer").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const sink = section("dfs-sink", {
	transcript: `
		So how does \`sink\` work? It's short.

		If you're off the map, or already on water, stop. Otherwise, turn this cell into water.

		Then call \`sink\` on all 4 neighbors. Each of those does the same thing, so the island disappears cell by cell.

		Sink the top left island, and row \`0\` becomes \`00001\`.

		This style is called **depth first search**. It charges down one path as far as it can, then backs up and tries the next. Recursion does the backing up for you.
	`,
	code: {
		animation: stack(
			line("sig", "void sink(char[][] g, int r, int c) {"),
			line("oob1", "    if (r < 0 || c < 0 || r >= g.length) return;"),
			line("oob2", "    if (c >= g[0].length || g[r][c] != '1') return;"),
			line("mark", "    g[r][c] = '0';"),
			line("rec", "    for (int k = 0; k < 4; k++)"),
			line("rec2", "        sink(g, r + dr[k], c + dc[k]);"),
			line("end", "}"),
			slot.optional("call", line("call", "sink(map, 0, 0);")),
			slot.optional("print", line("print", ["IO.println(new String(map[0]));", slot.optional("out", output("00001"))])),
		),
		flow: [
			on("work").focus("sig"),
			on("off").focus("oob1", "oob2"),
			on("water").nth(1).bright("!= '1'"),
			on("Otherwise").focus("mark").cursor("'0'"),
			on("neighbors").focus("rec", "rec2"),
			on("disappears").sound("pop"),
			on("top").slots({ call: "shown", print: "shown" }).focus("call", "print"),
			on("becomes").slots({ out: "shown" }).sound("success"),
			on("depth").focus("sig", "oob1", "oob2", "mark", "rec", "rec2", "end"),
			on("backs").nth(1).focus("rec2"),
		],
	},
})

const trees = section("binary-trees", {
	since: { version: 16, note: "Records" },
	transcript: `
		Some data branches out, like a family tree, or folders inside folders. That shape is called a **tree**.

		In a **binary tree**, each node has at most 2 children: a left one and a right one. A small record says exactly that. A missing child is just \`null\`.

		Build one. \`8\` sits at the top, and the top node is called the **root**. Its left child is \`3\`. Its right child is \`10\`, which has \`9\` and \`12\` below it.

		Follow the links. Going left from the root gives \`3\`. Right, then left, gives \`9\`.
	`,
	code: {
		animation: stack(
			line("rec", "record Node(int val, Node left, Node right) {"),
			line("leaf", "    Node(int val) { this(val, null, null); }"),
			line("recEnd", "}"),
			slot.optional(
				"build",
				stack(
					line("root", "Node root = new Node(8,"),
					line("root2", "        new Node(3),"),
					line("root3", "        new Node(10, new Node(9), new Node(12)));"),
				),
			),
			slot.optional("p1", line("p1", ["IO.println(root.left().val());", slot.optional("o1", output("3"))])),
			slot.optional("p2", line("p2", ["IO.println(root.right().left().val());", slot.optional("o2", output("9"))])),
		),
		flow: [
			on("branches").focus.all(),
			on("binary").focus("rec"),
			on("record").cursor("Node left, Node right"),
			on("null").nth(1).focus("leaf").cursor("null, null"),
			on("Build").slots({ build: "shown" }).focus("root", "root2", "root3"),
			on("root").nth(1).cursor("new Node(8"),
			on("3").nth(1).bright("new Node(3)"),
			on("10").bright("new Node(10"),
			on("Follow").slots({ p1: "shown" }).focus("p1"),
			on("3").nth(2).slots({ o1: "shown" }).sound("pop"),
			on("9").nth(2).slots({ p2: "shown", o2: "shown" }).focus("p2").sound("success"),
		],
	},
})

const height = section("tree-height", {
	transcript: `
		How tall is this tree? Count the floors, from the root down to the deepest node.

		The trick with trees is to trust the recursion. An empty tree has height \`0\`. That's the **base case**.

		For a real node, ask both children for their heights, take the taller one, and add 1 for yourself.

		A lone node says \`1\`. Node \`10\` has a floor of children below it, so it says \`2\`. The root says \`3\`.

		Most tree problems look like this: ask the children, then combine.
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
			on("yourself").bright("1 +"),
			on("lone").slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("2").slots({ p2: "shown", o2: "shown" }).focus("p2"),
			on("root").nth(2).slots({ p3: "shown", o3: "shown" }).focus("p3").sound("success"),
			on("combine").focus("left", "right", "ret"),
		],
	},
})

const visit = line("visit", "    order.add(n.val());")

const traversals = section("tree-traversals", {
	transcript: `
		Say you want every value in the tree, in a list. You visit each node once, but when? Before its children, between them, or after?

		Visit first, and you get \`[8, 3, 10, 9, 12]\`. That's called **preorder**.

		Slide the visit between the two calls. Now it's **inorder**: \`[3, 8, 9, 10, 12]\`. Sorted! That's because this tree keeps smaller numbers on the left.

		Slide it to the end for **postorder**. Children report before their parent, just like \`height\` did.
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
			on("Slide")
				.nth(2)
				.slots({ when: "post", o2: "hidden", o3: "shown" })
				.focus("right", "visit", "print")
				.sound("whoosh"),
			on("height").focus("visit"),
		],
	},
})

const levelOrder = section("level-order", {
	since: { version: 16, feature: "Records", note: "Records: Java 16. var: Java 10" },
	transcript: `
		Now print the tree one floor at a time, like reading a building from the top down.

		Use a queue again, just like the towns. Start with the root inside.

		The trick is one line: before each pass, read the queue's **size**. Right then, the queue holds exactly one floor. Take out that many nodes, and add their children for the next pass.

		First it prints \`[8]\`. Then \`[3, 10]\`. Then \`[9, 12]\`. This is called **level order**, and it's breadth first search on a tree.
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
			on("children").focus("left", "right"),
			on("prints").slots({ o1: "shown" }).focus("print").sound("ping1"),
			on("Then").nth(2).slots({ o1: "hidden", o2: "shown" }).sound("ping2"),
			on("Then").nth(3).slots({ o2: "hidden", o3: "shown" }).sound("ping3"),
			on("breadth").focus.all(),
		],
	},
})

const topo = section("topological-sort", {
	since: { version: 10, feature: "var" },
	transcript: `
		Getting dressed has rules. Underwear before pants. Pants and socks before shoes. So what order works?

		First, **count** how many jobs each one is still waiting on. Shoes wait on 2 things. Underwear and socks wait on nothing, so they can start right away.

		Put those free jobs in a queue. Each time you finish one, the jobs after it have one less thing to wait for. Any job that reaches \`0\` joins the queue.

		The result is a **topological sort**: \`[underwear, socks, pants, shoes]\`. Fashion, solved.
	`,
	code: {
		animation: stack(
			line("job", 'String[] job = { "underwear", "pants", "socks", "shoes" };'),
			line("before", "int[][] before = { {0, 1}, {1, 3}, {2, 3} };"),
			slot("phase", {
				build: stack(
					line("waits", "int[] waits = new int[4];"),
					line("bfor", "for (int[] e : before) {"),
					line("badj", "    adj.get(e[0]).add(e[1]);"),
					line("binc", "    waits[e[1]]++;"),
					line("bend", "}"),
					line("pin", ["IO.println(Arrays.toString(waits));", slot.optional("oin", output("[0, 1, 0, 2]"))]),
				),
				run: stack(
					line("q", "var q = new ArrayDeque<Integer>();"),
					line("seed", "for (int i = 0; i < 4; i++) if (waits[i] == 0) q.offer(i);"),
					line("order", "List<String> order = new ArrayList<>();"),
					line("while", "while (!q.isEmpty()) {"),
					line("poll", "    int u = q.poll();"),
					line("add", "    order.add(job[u]);"),
					line("rfor", "    for (int v : adj.get(u))"),
					line("relax", "        if (--waits[v] == 0) q.offer(v);"),
					line("wEnd", "}"),
					line("print", ["IO.println(order);", slot.optional("out", output("[underwear, socks, pants, shoes]"))]),
				),
			}),
		),
		flow: [
			on("rules").focus("job", "before"),
			on("count").focus("waits", "bfor", "binc").cursor("waits[e[1]]++"),
			on("Shoes").nth(2).slots({ oin: "shown" }).focus("pin"),
			on("Put").slots({ phase: "run" }).focus("q", "seed").cursor("waits[i] == 0").sound("whoosh"),
			on("finish").focus("poll", "add"),
			on("less").focus("rfor", "relax").cursor("--waits[v]"),
			on("joins").bright("q.offer(v)"),
			on("topological").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const dijkstra = section("dijkstra", {
	since: { version: 10, feature: "var" },
	transcript: `
		Now the roads have lengths, and you want the shortest drive from town \`0\`. Counting stops isn't enough, since one long road can lose to two short ones.

		The idea: always finish the closest town you haven't finished yet. A \`PriorityQueue\` always hands you its smallest entry, so it fits perfectly.

		When you find a shorter way to a town, add a **fresh entry**. The old one still comes out later, so skip it.

		Town \`1\` first gets \`4\`, then \`3\` by going through town \`2\`. This is **Dijkstra's algorithm**.
	`,
	code: {
		animation: stack(
			line("roads", "int[][] roads = { {0,1,4}, {0,2,1}, {2,1,2}, {1,3,1} };"),
			slot("phase", {
				setup: stack(
					line("dist", "int[] dist = new int[4];"),
					line("inf", "Arrays.fill(dist, Integer.MAX_VALUE);"),
					line("zero", "dist[0] = 0;"),
					line("pq1", "var pq = new PriorityQueue<int[]>("),
					line("pq2", "        Comparator.comparingInt(a -> a[1]));"),
					line("seed", "pq.offer(new int[] { 0, 0 });    // {town, km}"),
				),
				loop: stack(
					line("while", "while (!pq.isEmpty()) {"),
					line("poll", "    int[] t = pq.poll();"),
					line("ud", "    int u = t[0], d = t[1];"),
					line("stale", "    if (d > dist[u]) continue;    // old entry"),
					line("for", "    for (int[] e : adj.get(u)) {  // {to, km}"),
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
			on("lengths").focus("roads").bright("4", { nth: 1 }),
			on("shortest").focus("dist", "inf", "zero"),
			on("closest").focus("pq1", "pq2").bright("a -> a[1]"),
			on("PriorityQueue").cursor("PriorityQueue"),
			on("fresh").slots({ phase: "loop" }).focus("nd", "worse", "relax").cursor("pq.offer").sound("whoosh"),
			on("skip").focus("stale").cursor("old entry"),
			on("4").slots({ out: "shown" }).focus("print").sound("success"),
			on("algorithm").focus.all(),
		],
	},
})

const unionFind = section("union-find", {
	transcript: `
		Picture circles of friends. A friend of a friend ends up in the same group. Are person \`0\` and person \`2\` in the same group?

		Give every group a **boss**. At first, everyone is their own boss. \`find\` climbs from person to boss until it reaches the top.

		\`union\` merges two groups by putting one top boss under the other. If they already share a top boss, there's nothing to merge, so it returns \`false\`.

		Join \`0\` and \`1\`, then \`1\` and \`2\`. Now \`0\` and \`2\` share a boss: \`true\`. But \`0\` and \`3\` don't.

		This is called **union find**.
	`,
	code: {
		animation: stack(
			line("boss", "int[] boss = { 0, 1, 2, 3, 4 };   // own boss"),
			slot("phase", {
				methods: stack(
					line("find", "int find(int x) {"),
					line("climb", "    if (boss[x] != x) boss[x] = find(boss[x]);"),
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
					line("joins", "union(0, 1); union(1, 2); union(3, 4);"),
					line("p1", ["IO.println(find(0) == find(2));", slot.optional("o1", output("true"))]),
					line("p2", ["IO.println(find(0) == find(3));", slot.optional("o2", output("false"))]),
				),
			}),
		),
		flow: [
			on("circles").focus("boss"),
			on("own").cursor("own boss"),
			on("climbs").focus("find", "climb", "top"),
			on("merges").focus("union", "roots", "hang").cursor("boss[ra] = rb"),
			on("share").nth(1).focus("same").cursor("return false"),
			on("Join").slots({ phase: "use" }).focus("joins").sound("whoosh"),
			on("true").slots({ o1: "shown" }).focus("p1"),
			on("don't").slots({ o2: "shown" }).focus("p2"),
			on("union").nth(2).focus.all().sound("success"),
		],
	},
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

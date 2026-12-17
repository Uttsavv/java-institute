import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const whatIsDp = section("what-is-dp", {
	transcript: `
		**Dynamic programming** means never solving the same subproblem twice.

		Plain recursive Fibonacci breaks that rule. Fib of five asks for fib of four and fib of three,
		and then fib of four asks for fib of three again, from scratch.

		Count the calls for fib of thirty: almost two point seven million. That's exponential.
		Yet there are only thirty one different inputs.

		That's the DP signal: **overlapping subproblems**.
		Phrases like count the ways, minimum cost, or longest something are big hints.
	`,
	code: {
		animation: stack(
			line("calls", "long calls = 0;"),
			line("sig", "long fib(int n) {"),
			line("inc", "    calls++;"),
			line("base", "    if (n < 2) return n;"),
			line("rec", "    return fib(n - 1) + fib(n - 2);"),
			line("end", "}"),
			slot.optional("p1", line("p1", ["IO.println(fib(30));", slot.optional("o1", output("832040"))])),
			slot.optional("p2", line("p2", ["IO.println(calls);", slot.optional("o2", output("2692537"))])),
		),
		flow: [
			on("Dynamic").focus.all(),
			on("Fibonacci").focus("rec"),
			on("again").focus("rec").bright("fib(n - 2)").sound("derp"),
			on("Count").focus("calls", "inc"),
			on("thirty").nth(1).slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("million").slots({ p2: "shown", o2: "shown" }).focus("p2"),
			on("exponential").sound("doom"),
			on("inputs").focus("sig").cursor("int n"),
			on("overlapping").focus("rec"),
			on("hints").focus.all(),
		],
	},
})

const memoization = section("memoization", {
	transcript: `
		**Memoization** is the fix, done top down. Keep the recursion and add a memo array: a cache of answers.

		Check the memo first. Already there? Return it.
		Otherwise compute it, store it and return it, all in one line.

		Now fib of thirty takes fifty nine calls, and fib of ninety is instant. That's O of n.

		For states that aren't small ints, use a HashMap with get and put.
		Avoid \`computeIfAbsent\` with recursion: the inner calls change the map mid update, and it throws.
	`,
	code: {
		animation: stack(
			slot.optional("memo", line("memo", "long[] memo = new long[91];         // 0 = unknown")),
			line("calls", "long calls = 0;"),
			line("sig", "long fib(int n) {"),
			line("inc", "    calls++;"),
			line("base", "    if (n < 2) return n;"),
			slot.optional("check", line("check", "    if (memo[n] != 0) return memo[n];   // cache hit")),
			line("rec", ["    return ", slot.optional("store", "memo[n] = "), "fib(n - 1) + fib(n - 2);"]),
			line("end", "}"),
			line("p1", ["IO.println(fib(30));", slot.optional("o1", output("832040"))]),
			line("p2", ["IO.println(calls);", slot.optional("slow", output("2692537")), slot.optional("fast", output("59"))]),
			slot.optional("p90", line("p90", ["IO.println(fib(90));", slot.optional("o90", output("2880067194370816120"))])),
			slot.optional(
				"map",
				line("map", [
					"map.computeIfAbsent(n, k -> fib(k - 1) + fib(k - 2));",
					slot.optional("cme", output("ConcurrentModificationException")),
				]),
			),
		),
		flow: [
			on("Memoization").slots({ o1: "shown", slow: "shown" }).focus("rec"),
			on("memo").nth(2).slots({ memo: "shown" }).focus("memo"),
			on("Check").slots({ check: "shown" }).focus("check").cursor("cache hit"),
			on("store").slots({ store: "shown" }).focus("rec").cursor("memo[n] ="),
			on("fifty").slots({ slow: "hidden", fast: "shown" }).focus("p2").sound("success"),
			on("ninety").slots({ p90: "shown", o90: "shown" }).focus("p90"),
			on("HashMap").slots({ map: "shown" }).focus("map"),
			on("computeIfAbsent").squiggle("computeIfAbsent"),
			on("throws").slots({ cme: "shown" }).sound("derp"),
		],
	},
})

const tabulation = section("tabulation", {
	transcript: `
		**Tabulation** is the bottom up version: no recursion, a loop that fills a table from the smallest case.

		Climbing stairs one or two steps at a time, how many ways reach step n?
		Your last move came from one step below or two below, so add those. Steps zero and one have one way each.

		Print the table: eight ways for five stairs.

		Each entry only looks two back, so swap the array for **two variables**. O of n time, O of one space.
	`,
	code: {
		animation: stack(
			line("n", "int n = 5;"),
			slot("form", {
				table: stack(
					line("dp", "int[] dp = new int[n + 1];          // ways to reach i"),
					line("init", "dp[0] = 1; dp[1] = 1;"),
					line("loop", "for (int i = 2; i <= n; i++)"),
					line("step", "    dp[i] = dp[i - 1] + dp[i - 2];"),
					line("pt", ["IO.println(Arrays.toString(dp));", slot.optional("ot", output("[1, 1, 2, 3, 5, 8]"))]),
				),
				rolling: stack(
					line("init", "int prev = 1, cur = 1;"),
					line("loop", "for (int i = 2; i <= n; i++) {"),
					line("step", "    int next = prev + cur;"),
					line("slide", "    prev = cur; cur = next;"),
					line("loopEnd", "}"),
					line("pr", ["IO.println(cur);", slot.optional("or", output("8"))]),
				),
			}),
		),
		flow: [
			on("Tabulation").focus("dp"),
			on("loop").focus("loop", "step"),
			on("stairs").nth(1).focus("n"),
			on("add").focus("step").bright("dp[i - 1] + dp[i - 2]"),
			on("zero").focus("init"),
			on("Print").slots({ ot: "shown" }).focus("pt"),
			on("eight").sound("success"),
			on("variables").slots({ form: "rolling", or: "shown" }).focus("init", "slide", "pr").sound("whoosh"),
			on("space").focus.all(),
		],
	},
})

const houseRobber = section("house-robber", {
	transcript: `
		Many DP problems are one **decision** per index.
		House robber: each house holds cash, and robbing two neighbors trips the alarm. What's the biggest haul?

		Let entry i be the best from the first i houses.
		**Skip** house i and keep the best so far, or **take** it and add its cash to the best from two back.

		Print the table. Taking nine beats seven, skipping three keeps eleven, and the answer is twelve.
		Take or skip shows up all over DP.
	`,
	code: {
		animation: stack(
			line("h", "int[] h = { 2, 7, 9, 3, 1 };"),
			line("dp", "int[] dp = new int[h.length + 1];   // best of first i"),
			line("one", "dp[1] = h[0];"),
			line("loop", "for (int i = 2; i <= h.length; i++)"),
			line("skip", "    dp[i] = Math.max(dp[i - 1],          // skip"),
			line("take", "                     dp[i - 2] + h[i - 1]);  // take"),
			line("print", ["IO.println(Arrays.toString(dp));", slot.optional("out", output("[0, 2, 7, 11, 11, 12]"))]),
		),
		flow: [
			on("decision").focus("skip", "take"),
			on("alarm").focus("h").sound("alarm"),
			on("best").nth(1).focus("dp").cursor("best of first i"),
			on("Skip").nth(1).focus("skip").bright("dp[i - 1]"),
			on("take").nth(1).focus("take").bright("dp[i - 2] + h[i - 1]"),
			on("Print").slots({ out: "shown" }).focus("print"),
			on("twelve").sound("success"),
			on("over").focus.all(),
		],
	},
})

const gridPaths = section("grid-paths", {
	transcript: `
		Now a second dimension. A robot starts in the top left of a grid and moves only right or down.
		How many paths reach the bottom right?

		Every cell was entered from above or from the left, so its count is those two added up.
		The top row and left column have one path each.

		Fill row by row so both are always ready. Printed, the table ends in ten.
		That's O of rows times columns, and obstacle versions just tweak this table.
	`,
	code: {
		animation: stack(
			line("rc", "int R = 3, C = 4;"),
			line("dp", "int[][] dp = new int[R][C];"),
			line("r", "for (int r = 0; r < R; r++)"),
			line("c", "    for (int c = 0; c < C; c++)"),
			line("if", "        if (r == 0 || c == 0) dp[r][c] = 1;"),
			line("else", "        else dp[r][c] = dp[r - 1][c] + dp[r][c - 1];"),
			line("print", [
				"IO.println(Arrays.deepToString(dp));",
				slot.optional("out", output("[[1, 1, 1, 1], [1, 2, 3, 4], [1, 3, 6, 10]]")),
			]),
		),
		flow: [
			on("dimension").focus("dp"),
			on("robot").focus("rc"),
			on("above").bright("dp[r - 1][c]").focus("else"),
			on("left").nth(2).bright("dp[r][c - 1]"),
			on("column").nth(1).focus("if"),
			on("Fill").focus("r", "c"),
			on("Printed").slots({ out: "shown" }).focus("print").sound("success"),
			on("tweak").focus.all(),
		],
	},
})

const lcs = section("lcs-2d", {
	transcript: `
		Two strings usually mean a **two dimensional table**. For longest common subsequence,
		entry i, j is the answer for the first i letters of one and the first j of the other.
		Row and column zero stand for empty prefixes.

		If the last letters **match**, take the diagonal plus one.
		Otherwise, keep the larger of up and left.

		The bottom row ends in three: A, C, E. It's O of n times m, and edit distance uses the same table.
	`,
	code: {
		animation: stack(
			line("ab", 'String a = "ace", b = "abcde";'),
			line("nm", "int n = a.length(), m = b.length();"),
			line("dp", "int[][] dp = new int[n + 1][m + 1];"),
			line("i", "for (int i = 1; i <= n; i++)"),
			line("j", "    for (int j = 1; j <= m; j++)"),
			line("eq", "        if (a.charAt(i - 1) == b.charAt(j - 1))"),
			line("diag", "            dp[i][j] = dp[i - 1][j - 1] + 1;"),
			line("else", "        else"),
			line("max", "            dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);"),
			line("print", ["IO.println(Arrays.toString(dp[n]));", slot.optional("out", output("[0, 1, 1, 2, 2, 3]"))]),
		),
		flow: [
			on("table").nth(1).focus("dp"),
			on("subsequence").focus("ab"),
			on("empty").focus("dp").cursor("n + 1"),
			on("match").focus("eq", "diag"),
			on("diagonal").bright("dp[i - 1][j - 1] + 1"),
			on("Otherwise").focus("else", "max"),
			on("larger").cursor("Math.max"),
			on("ends").slots({ out: "shown" }).focus("print").sound("success"),
			on("edit").focus.all(),
		],
	},
})

const knapsack = section("knapsack-1d", {
	transcript: `
		**Zero one knapsack**: each item goes in the bag once or not at all.
		Entry c is the best value at capacity c. It's take or skip again: keep it, or add the item to the best for the room left.

		Loop capacity **backwards**, so each item is packed at most once. The best for four is thirty five.

		Loop **forwards** and you reuse the item you just packed, four copies for sixty.
		Wrong here, but right for the unbounded version.
	`,
	code: {
		animation: stack(
			line("wv", "int[] w = { 1, 3, 4 }, v = { 15, 20, 30 };"),
			line("cap", "int cap = 4;"),
			line("dp", "int[] dp = new int[cap + 1];     // best at capacity c"),
			line("i", "for (int i = 0; i < w.length; i++)"),
			line("c", ["    for (int c = ", slot("dir", { back: "cap; c >= w[i]; c--", fwd: "w[i]; c <= cap; c++" }), ")"]),
			line("upd", "        dp[c] = Math.max(dp[c], dp[c - w[i]] + v[i]);"),
			line("print", [
				"IO.println(Arrays.toString(dp));",
				slot.optional("o1", output("[0, 15, 15, 20, 35]")),
				slot.optional("o2", output("[0, 15, 30, 45, 60]")),
			]),
		),
		flow: [
			on("knapsack").focus("wv"),
			on("Entry").focus("dp").cursor("best at capacity c"),
			on("room").focus("upd").bright("dp[c - w[i]] + v[i]"),
			on("backwards").focus("c").cursor("c--"),
			on("thirty").slots({ o1: "shown" }).focus("print").sound("success"),
			on("forwards").slots({ dir: "fwd", o1: "hidden" }).focus("c").cursor("c++").sound("whoosh"),
			on("sixty").slots({ o2: "shown" }).focus("print", "upd").squiggle("dp[c - w[i]]").sound("derp"),
			on("unbounded").focus("c"),
		],
	},
})

const approach = section("dp-recipe", {
	transcript: `
		New DP problem? Answer five questions before writing code. Here's coin change: the fewest coins that sum to an amount.

		The **state**: what one entry means. The **base case**: zero needs zero coins.
		The **order**: small amounts first, so every read is ready.
		The **transition**: try each coin and keep the minimum. The **answer**: the last entry.
		Amount plus one plays infinity, meaning impossible.

		Eleven needs three coins. Stuck on the state? Write the brute force recursion first. Its parameters are your state.
	`,
	code: {
		animation: stack(
			line("coins", "int[] coins = { 1, 2, 5 }; int amount = 11;"),
			line("dp", "int[] dp = new int[amount + 1];     // state"),
			line("fill", "Arrays.fill(dp, amount + 1);        // infinity"),
			line("zero", "dp[0] = 0;                          // base case"),
			line("i", "for (int i = 1; i <= amount; i++)   // order"),
			line("c", "    for (int c : coins)"),
			line("min", "        if (c <= i) dp[i] = Math.min(dp[i], dp[i - c] + 1);"),
			line("pdp", [
				"IO.println(Arrays.toString(dp));",
				slot.optional("odp", output("[0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, 3]")),
			]),
			line("ans", ["IO.println(dp[amount] > amount ? -1 : dp[amount]);", slot.optional("oans", output("3"))]),
		),
		flow: [
			on("questions").focus.all(),
			on("coin").nth(1).focus("coins"),
			on("state").nth(1).focus("dp").cursor("state"),
			on("base").focus("zero").cursor("base case"),
			on("order").focus("i").cursor("order"),
			on("transition").focus("c", "min").bright("Math.min"),
			on("answer").nth(2).focus("ans"),
			on("infinity").focus("fill").bright("Arrays.fill(dp, amount + 1)"),
			on("Eleven").slots({ odp: "shown", oans: "shown" }).focus("pdp", "ans").sound("success"),
			on("brute").focus.all(),
		],
	},
})

export default chapter(
	"dynamic-programming",
	"Dynamic Programming",
	[
		group("dp-foundations", "From Recursion to DP", [whatIsDp, memoization, tabulation]),
		group("dp-patterns", "Classic Patterns", [houseRobber, gridPaths, lcs, knapsack]),
		group("dp-method", "Solving New Problems", [approach]),
	],
	{
		description:
			"Overlapping subproblems, memoization, tabulation, take or skip, grid paths, 2D tables, knapsack and a recipe",
		order: 87,
	},
)

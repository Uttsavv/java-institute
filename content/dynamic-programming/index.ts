import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const whatIsDp = section("what-is-dp", {
	transcript: `
		**Dynamic programming** sounds fancy, but the core idea is simple: never solve the same subproblem twice.

		Look at plain recursive Fibonacci. To get fib of five, it computes fib of four and fib of three.
		But fib of four computes fib of three all over again.
		These **overlapping subproblems** pile up fast. Fib of thirty makes almost two point seven million calls,
		and each step up in n multiplies the work by about one point six. That's exponential.

		Yet there are only thirty one distinct inputs. DP stores each answer the first time, then reuses it.

		A problem is a good DP candidate when it has overlapping subproblems and **optimal substructure**,
		meaning the best answer is built from best answers to smaller pieces.
		Phrases like count the ways, minimum cost, or longest something are strong hints.
	`,
	code: {
		animation: stack(
			line("sig", "long fib(int n) {"),
			line("base", "    if (n < 2) return n;"),
			line("rec", "    return fib(n - 1) + fib(n - 2);"),
			line("end", "}"),
			slot.optional("tree", line("t1", "// fib(5) calls fib(4) and fib(3)")),
			slot.optional("tree", line("t2", "// fib(4) calls fib(3) and fib(2)   <- fib(3) again")),
			slot.optional(
				"use",
				line("use", ["IO.println(fib(30));  // 2,692,537 calls", slot.optional("out", output("832040"))]),
			),
			slot.optional("cost", line("cost", "// exponential: about 1.6^n calls")),
		),
		flow: [
			on("Dynamic").focus.all(),
			on("Fibonacci").focus("rec"),
			on("computes").nth(1).slots({ tree: "shown" }).focus("t1"),
			on("again").focus("t2").cursor("fib(3) again"),
			on("thirty").nth(1).slots({ use: "shown", out: "shown" }).focus("use"),
			on("exponential").slots({ cost: "shown" }).focus("cost").sound("doom"),
			on("distinct").focus.all(),
			on("optimal").focus("rec"),
			on("hints").focus.all(),
		],
	},
})

const memoization = section("memoization", {
	transcript: `
		**Memoization** is the top down fix. Keep the recursion exactly as it was, and add a memo: a cache of answers you've already computed.

		Before doing any work, check the memo. If the answer is there, return it.
		Otherwise compute it, store it, and return it. Assignment in Java is an expression, so storing and returning fit on one line.

		A long array works here because no real answer for n of two or more is zero, so zero can mean not computed yet.
		Now fib of ninety returns instantly. Each n is solved once, so it's O of n time and O of n space.

		When the state isn't a small int, use a HashMap with get and put.
		Avoid \`computeIfAbsent\` with a recursive function: the inner calls change the map, and HashMap throws a ConcurrentModificationException.
	`,
	code: {
		animation: stack(
			slot.optional("memo", line("memo", "long[] memo = new long[91];          // 0 = not computed yet")),
			line("sig", "long fib(int n) {"),
			line("base", "    if (n < 2) return n;"),
			slot.optional("check", line("check", "    if (memo[n] != 0) return memo[n];           // cache hit")),
			line("rec", [
				"    return ",
				slot.optional("store", "memo[n] = "),
				"fib(n - 1) + fib(n - 2);",
				slot.optional("note", "  // store, return"),
			]),
			line("end", "}"),
			slot.optional(
				"use",
				line("use", ["IO.println(fib(90));  // O(n)", slot.optional("out", output("2880067194370816120"))]),
			),
			slot.optional("map", line("map", "// HashMap memo: get, then put. Not computeIfAbsent.")),
		),
		flow: [
			on("Memoization").focus("rec"),
			on("memo").nth(2).slots({ memo: "shown" }).focus("memo"),
			on("check").slots({ check: "shown" }).focus("check"),
			on("store").nth(1).slots({ store: "shown", note: "shown" }).focus("rec").cursor("memo[n] ="),
			on("Assignment").bright("memo[n] = fib(n - 1) + fib(n - 2)"),
			on("long").nth(1).cursor("long[]"),
			on("zero").nth(1).bright("0 = not computed yet"),
			on("ninety").slots({ use: "shown", out: "shown" }).focus("use").sound("success"),
			on("HashMap").nth(1).slots({ map: "shown" }).focus("map"),
			on("throws").cursor("computeIfAbsent").sound("doom"),
		],
	},
})

const tabulation = section("tabulation", {
	transcript: `
		**Tabulation** is the bottom up version. Instead of recursing down from the top, you fill a table from the smallest cases upward with a plain loop.

		Climbing stairs: you take one or two steps at a time. How many ways reach step n?
		Your last move onto step i came from i minus one or i minus two, so the ways add up. Fibonacci again.
		Step zero and step one each have exactly one way.

		The loop order matters: when you compute entry i, the two entries it reads are already filled. Five stairs gives eight ways.

		Notice each entry only looks two back. So drop the array and keep **two variables** that slide forward.
		It's still O of n time, but now O of one space. And no recursion means no stack overflow.
	`,
	code: {
		animation: stack(
			line("sig", "int climb(int n) {"),
			slot("form", {
				table: stack(
					line("guard", "    if (n < 2) return 1;"),
					line("dp", "    int[] dp = new int[n + 1];          // dp[i] = ways to reach i"),
					line("init", "    dp[0] = 1; dp[1] = 1;"),
					line("loop", "    for (int i = 2; i <= n; i++)"),
					line("step", "        dp[i] = dp[i - 1] + dp[i - 2];"),
					line("ret", "    return dp[n];                       // O(n) space"),
				),
				rolling: stack(
					line("init", "    int prev = 1, cur = 1;              // dp[i-2], dp[i-1]"),
					line("loop", "    for (int i = 2; i <= n; i++) {"),
					line("step", "        int next = prev + cur;"),
					line("slide1", "        prev = cur;"),
					line("slide2", "        cur = next;"),
					line("loopEnd", "    }"),
					line("ret", "    return cur;                         // O(1) space"),
				),
			}),
			line("end", "}"),
			slot.optional("use", line("use", ["IO.println(climb(5));", slot.optional("out", output("8"))])),
		),
		flow: [
			on("Tabulation").focus("dp"),
			on("loop").nth(1).focus("loop", "step"),
			on("Climbing").focus("sig"),
			on("add").focus("step").bright("dp[i - 1] + dp[i - 2]"),
			on("exactly").focus("init"),
			on("order").focus("loop"),
			on("Five").slots({ use: "shown", out: "shown" }).focus("use").sound("success"),
			on("variables").slots({ form: "rolling" }).focus("init").sound("whoosh"),
			on("slide").focus("step", "slide1", "slide2"),
			on("space").bright("O(1) space"),
			on("overflow").focus.all(),
		],
	},
})

const houseRobber = section("house-robber", {
	transcript: `
		Many one dimensional problems are a **decision** at each index.
		House robber: a row of houses holds money, and you can't rob two neighbors. What's the most you can take?

		Let entry i be the best total from the first i houses. For the i th house you have two choices.
		**Skip** it, and you keep the best from the first i minus one.
		**Take** it, and you add its money to the best from i minus two, since its neighbor is off limits.
		The answer is the max of the two.

		With houses holding two, seven, nine, three and one, the best haul is two plus nine plus one, which is twelve.

		That's O of n time. Like the stairs, it only reads two entries back, so two variables bring space to O of one.
		Take or skip is the shape behind a huge family of DP problems.
	`,
	code: {
		animation: stack(
			line("sig", "int rob(int[] h) {"),
			line("n", "    int n = h.length;"),
			line("empty", "    if (n == 0) return 0;"),
			line("dp", "    int[] dp = new int[n + 1];       // dp[i] = best from first i"),
			line("one", "    dp[1] = h[0];"),
			line("loop", "    for (int i = 2; i <= n; i++)"),
			line("skip", "        dp[i] = Math.max(dp[i - 1],                 // skip it"),
			line("take", "                         dp[i - 2] + h[i - 1]);     // take it"),
			line("ret", "    return dp[n];                    // O(n)"),
			line("end", "}"),
			slot.optional(
				"use",
				line("use", ["IO.println(rob(new int[] { 2, 7, 9, 3, 1 }));", slot.optional("out", output("12"))]),
			),
		),
		flow: [
			on("decision").focus("skip", "take"),
			on("neighbors").focus("sig"),
			on("best").nth(1).focus("dp").cursor("dp[i] = best"),
			on("Skip").focus("skip").bright("dp[i - 1]"),
			on("Take").nth(2).focus("take").bright("dp[i - 2] + h[i - 1]"),
			on("max").cursor("Math.max"),
			on("houses").nth(3).slots({ use: "shown" }).focus("use"),
			on("twelve").slots({ out: "shown" }).sound("success"),
			on("stairs").focus("skip", "take"),
			on("family").focus.all(),
		],
	},
})

const lcs = section("lcs-2d", {
	transcript: `
		Two strings usually means a **two dimensional table**.
		For longest common subsequence, entry i, j holds the answer for the first i characters of one string and the first j characters of the other.
		The extra row and column of zeros stand for empty prefixes, so there's no special case.

		Compare the last character of each prefix. If they **match**, that character extends the answer for both prefixes one shorter: the diagonal plus one.
		If not, drop one character from either string and keep the better result: the larger of up and left.

		For abcde and ace, the answer is three: the letters a, c and e.

		It's O of n times m, in both time and space. Edit distance and many grid path problems use this exact table shape.
	`,
	code: {
		animation: stack(
			line("sig", "int lcs(String a, String b) {"),
			line("nm", "    int n = a.length(), m = b.length();"),
			line("dp", "    int[][] dp = new int[n + 1][m + 1];    // row 0, col 0 = empty"),
			line("i", "    for (int i = 1; i <= n; i++)"),
			line("j", "        for (int j = 1; j <= m; j++)"),
			line("eq", "            if (a.charAt(i - 1) == b.charAt(j - 1))"),
			line("diag", "                dp[i][j] = dp[i - 1][j - 1] + 1;"),
			line("else", "            else"),
			line("max", "                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);"),
			line("ret", "    return dp[n][m];                       // O(n * m)"),
			line("end", "}"),
			slot.optional("use", line("use", ['IO.println(lcs("abcde", "ace"));', slot.optional("out", output("3"))])),
		),
		flow: [
			on("table").focus("dp"),
			on("subsequence").focus("sig"),
			on("extra").cursor("n + 1"),
			on("Compare").focus("eq"),
			on("match").focus("eq", "diag"),
			on("diagonal").bright("dp[i - 1][j - 1] + 1"),
			on("drop").focus("else", "max"),
			on("larger").cursor("Math.max"),
			on("abcde").slots({ use: "shown", out: "shown" }).focus("use").sound("success"),
			on("Edit").focus.all(),
		],
	},
})

const knapsack2d = section("knapsack-2d", {
	transcript: `
		**Zero one knapsack**: each item has a weight and a value, and you can take each item at most once.
		What's the most value that fits in a bag with a given capacity?

		The state has two parts. Entry i, c is the best value using the first i items with capacity c.
		For each item you face the same take or skip decision.
		Skip copies the row above. Taking is allowed only if the item fits, and then it adds the item's value to the row above, at the capacity left over.

		Items weigh one, three and four, worth fifteen, twenty and thirty. With capacity four, the best pick is the first two items, worth thirty five.

		It's O of n times capacity, in time and space. That's called pseudo polynomial: fast when the capacity is small, hopeless when it's a billion.
	`,
	code: {
		animation: stack(
			line("sig", "int knap(int[] w, int[] v, int cap) {"),
			line("n", "    int n = w.length;"),
			line("dp", "    int[][] dp = new int[n + 1][cap + 1];"),
			line("i", "    for (int i = 1; i <= n; i++) {"),
			line("wi", "        int wi = w[i - 1], vi = v[i - 1];"),
			line("c", "        for (int c = 0; c <= cap; c++) {"),
			line("skip", "            dp[i][c] = dp[i - 1][c];                    // skip"),
			line("fits", "            if (c >= wi)                                // fits?"),
			line("take", "                dp[i][c] = Math.max(dp[i][c], dp[i - 1][c - wi] + vi);"),
			line("cEnd", "        }"),
			line("iEnd", "    }"),
			line("ret", "    return dp[n][cap];              // O(n * cap)"),
			line("end", "}"),
			slot.optional(
				"use",
				line("use", [
					"IO.println(knap(new int[] {1, 3, 4}, new int[] {15, 20, 30}, 4));",
					slot.optional("out", output("35")),
				]),
			),
		),
		flow: [
			on("knapsack").focus("sig"),
			on("capacity").nth(1).cursor("int cap"),
			on("state").focus("dp"),
			on("decision").focus("skip", "fits", "take"),
			on("copies").focus("skip").bright("dp[i - 1][c]"),
			on("fits").nth(2).focus("fits", "take"),
			on("left").bright("dp[i - 1][c - wi] + vi"),
			on("Items").nth(3).slots({ use: "shown" }).focus("use"),
			on("thirty").nth(2).slots({ out: "shown" }).sound("success"),
			on("pseudo").focus("ret"),
		],
	},
})

const knapsack1d = section("knapsack-1d", {
	transcript: `
		Each row only reads the row above it, so a single array is enough. But now the direction of the capacity loop matters.

		Loop **backwards**, from the full capacity down to the item's weight.
		When you update entry c, the smaller entry it reads, c minus the weight, hasn't been touched yet for this item.
		It still holds the previous row, so each item is used at most once.

		Loop **forwards** instead, and that smaller entry was already updated with this item. You'd add it again and again.
		In our example, the weight one item worth fifteen gets taken four times, for sixty. Wrong for zero one knapsack.
		But it's exactly the right loop for the unbounded version, where items can repeat.

		Space drops to O of capacity. Time is unchanged.
	`,
	code: {
		animation: stack(
			line("sig", "int knap(int[] w, int[] v, int cap) {"),
			line("dp", "    int[] dp = new int[cap + 1];           // O(cap) space"),
			line("i", "    for (int i = 0; i < w.length; i++)"),
			line("c", [
				"        ",
				slot("dir", {
					back: "for (int c = cap; c >= w[i]; c--)      // backwards",
					fwd: "for (int c = w[i]; c <= cap; c++)      // forwards",
				}),
			]),
			line("upd", "            dp[c] = Math.max(dp[c], dp[c - w[i]] + v[i]);"),
			line("ret", "    return dp[cap];"),
			line("end", "}"),
			line("use", [
				"IO.println(knap(new int[] {1, 3, 4}, new int[] {15, 20, 30}, 4));",
				slot.optional("o1", output("35")),
				slot.optional("o2", output("60")),
			]),
		),
		flow: [
			on("single").focus("dp"),
			on("direction").focus("c"),
			on("backwards").nth(1).cursor("c--").slots({ o1: "shown" }),
			on("smaller").nth(1).focus("upd").bright("dp[c - w[i]]"),
			on("previous").bright("dp[c - w[i]]"),
			on("forwards").nth(1).slots({ dir: "fwd", o1: "hidden" }).cursor("c++").sound("whoosh"),
			on("again").nth(1).focus("upd"),
			on("sixty").slots({ o2: "shown" }).focus("use").sound("doom"),
			on("unbounded").focus("c").bright("c++"),
			on("unchanged").slots({ dir: "back", o2: "hidden", o1: "shown" }).focus.all(),
		],
	},
})

const approach = section("dp-recipe", {
	transcript: `
		When you meet a new DP problem, answer the same five questions, and write the answers as comments before any code.

		First, the **state**: what does one entry mean, in words?
		Second, the **transition**: how is an entry built from smaller ones?
		Third, the **base case**: which entries are known outright?
		Fourth, the **order**: fill entries so that everything a cell reads is ready.
		Fifth, the **answer**: which entry gets returned?

		Here's coin change: the fewest coins that add up to an amount. Amount plus one acts as infinity, since no answer can need that many coins.
		With coins one, two and five, eleven takes three coins. It's O of amount times the number of coins.

		Stuck on the state? Write the brute force recursion first. Its parameters are your state, and memoizing it gets you most of the way.
	`,
	code: {
		animation: stack(
			line("s", "// 1 State:      dp[i] = fewest coins that sum to i"),
			line("t", "// 2 Transition: dp[i] = min over coins c of dp[i - c] + 1"),
			line("b", '// 3 Base case:  dp[0] = 0, the rest start at "infinity"'),
			line("o", "// 4 Order:      i from 1 upward, so dp[i - c] is ready"),
			line("a", "// 5 Answer:     dp[amount], or -1 if still infinity"),
			slot.optional("code", line("sig", "int coinChange(int[] coins, int amount) {")),
			slot.optional("code", line("dp", "    int[] dp = new int[amount + 1];")),
			slot.optional("code", line("fill", '    Arrays.fill(dp, amount + 1);          // "infinity"')),
			slot.optional("code", line("zero", "    dp[0] = 0;")),
			slot.optional("code", line("i", "    for (int i = 1; i <= amount; i++)")),
			slot.optional("code", line("c", "        for (int c : coins)")),
			slot.optional("code", line("min", "            if (c <= i) dp[i] = Math.min(dp[i], dp[i - c] + 1);")),
			slot.optional("code", line("ret", "    return dp[amount] > amount ? -1 : dp[amount];")),
			slot.optional("code", line("end", "}")),
			slot.optional(
				"use",
				line("use", ["IO.println(coinChange(new int[] {1, 2, 5}, 11));", slot.optional("out", output("3"))]),
			),
		),
		flow: [
			on("five").nth(1).focus("s", "t", "b", "o", "a"),
			on("state").nth(1).focus("s"),
			on("transition").focus("t"),
			on("base").focus("b"),
			on("order").focus("o"),
			on("answer").nth(3).focus("a"),
			on("coin").slots({ code: "shown" }).focus("sig"),
			on("infinity").focus("fill"),
			on("eleven").slots({ use: "shown", out: "shown" }).focus("use").sound("success"),
			on("brute").focus.all(),
		],
	},
})

export default chapter(
	"dynamic-programming",
	"Dynamic Programming",
	[
		group("dp-foundations", "From Recursion to DP", [whatIsDp, memoization, tabulation]),
		group("dp-patterns", "Classic Patterns", [houseRobber, lcs, knapsack2d, knapsack1d]),
		group("dp-method", "Solving New Problems", [approach]),
	],
	{
		description: "Overlapping subproblems, memoization, tabulation, take or skip, 2D tables, knapsack and a recipe",
		order: 87,
	},
)

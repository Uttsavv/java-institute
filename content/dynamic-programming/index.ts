import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const whatIsDp = section("what-is-dp", {
	transcript: `
		Fibonacci numbers start with \`0\` and \`1\`. Each next number is the two before it added up: \`0, 1, 1, 2, 3, 5\`.

		The recursive version is short, and it's correct. \`fib(30)\` prints \`832040\`.

		But count the calls: \`2692537\`! \`fib(5)\` asks for \`fib(3)\`. So does \`fib(4)\`, and each one works it out from scratch.

		**Dynamic programming**, or DP, fixes exactly this. Solve each small problem once, and remember the answer.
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
			on("Fibonacci").focus("base"),
			on("added").focus("rec"),
			on("recursive").focus("sig", "base", "rec", "end"),
			on("prints").slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("count").focus("calls", "inc"),
			on("2692537").slots({ p2: "shown", o2: "shown" }).focus("p2").sound("doom"),
			on("asks").focus("rec").bright("fib(n - 2)"),
			on("scratch").sound("derp"),
			on("Dynamic").focus.all(),
		],
	},
})

const memoization = section("memoization", {
	transcript: `
		The fix is a notebook: before working anything out, check whether you already wrote the answer down.

		Add an array called **memo**, where \`0\` means not known yet.

		Check it first. If the answer is there, return it. Otherwise work it out, write it down and return it, in one line.

		Now \`fib(30)\` takes \`59\` calls instead of millions. Even \`fib(90)\` is instant. This is **memoization**: memo, with no r.
	`,
	code: {
		animation: stack(
			slot.optional("memo", line("memo", "long[] memo = new long[91]; // 0 = not known")),
			line("calls", "long calls = 0;"),
			line("sig", "long fib(int n) {"),
			line("inc", "    calls++;"),
			line("base", "    if (n < 2) return n;"),
			slot.optional("check", line("check", "    if (memo[n] != 0) return memo[n];")),
			line("rec", ["    return ", slot.optional("store", "memo[n] = "), "fib(n - 1) + fib(n - 2);"]),
			line("end", "}"),
			line("p1", ["IO.println(fib(30));", slot.optional("o1", output("832040"))]),
			line("p2", ["IO.println(calls);", slot.optional("slow", output("2692537")), slot.optional("fast", output("59"))]),
			slot.optional("p90", line("p90", ["IO.println(fib(90));", slot.optional("o90", output("2880067194370816120"))])),
		),
		base: { o1: "shown", slow: "shown" },
		flow: [
			on("notebook").focus("rec"),
			on("memo").nth(1).slots({ memo: "shown" }).focus("memo"),
			on("Check").nth(2).slots({ check: "shown" }).focus("check").cursor("memo[n] != 0"),
			on("write").nth(1).slots({ store: "shown" }).focus("rec").cursor("memo[n] ="),
			on("59").slots({ slow: "hidden", fast: "shown" }).focus("p2").sound("success"),
			on("Even").slots({ p90: "shown", o90: "shown" }).focus("p90"),
			on("memoization").focus.all(),
		],
	},
})

const tabulation = section("tabulation", {
	transcript: `
		New puzzle: you climb stairs 1 or 2 steps at a time. How many ways reach step \`5\`?

		Your last move came from 1 step below or 2 below, so add those two counts.

		Fill a table from the bottom. Steps \`0\` and \`1\` have 1 way each, and a loop builds every step from the two before it.

		Print it: \`8\` ways. Building up from the smallest case is **tabulation**.
	`,
	code: {
		animation: stack(
			line("n", "int n = 5;"),
			line("ways", "int[] ways = new int[n + 1];"),
			line("init0", "ways[0] = 1;"),
			line("init1", "ways[1] = 1;"),
			line("loop", "for (int i = 2; i <= n; i++) {"),
			line("step", "    ways[i] = ways[i - 1] + ways[i - 2];"),
			line("loopEnd", "}"),
			line("print", ["IO.println(ways[n]);", slot.optional("out", output("8"))]),
		),
		flow: [
			on("stairs").focus("n"),
			on("last").focus("step"),
			on("add").focus("step").bright("ways[i - 1] + ways[i - 2]"),
			on("table").focus("ways").cursor("new int[n + 1]"),
			on("Steps").nth(2).focus("init0", "init1"),
			on("loop").focus("loop", "step"),
			on("8").slots({ out: "shown" }).focus("print").sound("success"),
			on("tabulation").focus.all(),
		],
	},
})

const rolling = section("rolling-variables", {
	transcript: `
		Look at that loop again. Each step only ever reads the two steps right before it. Everything older just sits in the table, unused.

		So drop the table and keep two variables, \`prev\` and \`cur\`. Each round, the next count is their sum. Then both slide forward by one.

		Same answer, \`8\`. But now it needs the same tiny bit of memory, no matter how many stairs there are.
	`,
	code: {
		animation: stack(
			line("n", "int n = 5;"),
			slot.optional(
				"tinit",
				stack(
					line("ways", "int[] ways = new int[n + 1];"),
					line("init0", "ways[0] = 1;"),
					line("init1", "ways[1] = 1;"),
				),
			),
			slot.optional("rinit", line("init", "int prev = 1, cur = 1;")),
			line("loop", "for (int i = 2; i <= n; i++) {"),
			slot.optional("tstep", line("step", "    ways[i] = ways[i - 1] + ways[i - 2];")),
			slot.optional("rnext", line("next", "    int next = prev + cur;")),
			slot.optional("rs1", line("slide1", "    prev = cur;")),
			slot.optional("rs2", line("slide2", "    cur = next;")),
			line("loopEnd", "}"),
			slot.optional("tprint", line("print", ["IO.println(ways[n]);", output("8")])),
			slot.optional("rprint", line("rprint", ["IO.println(cur);", output("8")])),
		),
		base: { tinit: "shown", tstep: "shown", tprint: "shown" },
		flow: [
			on("loop").focus("loop", "step"),
			on("two").focus("step").bright("ways[i - 1]").bright("ways[i - 2]"),
			on("older").focus("ways"),
			on("drop")
				.slots({ tinit: "hidden", tstep: "hidden", tprint: "hidden", rinit: "shown" })
				.focus("init")
				.sound("whoosh"),
			on("next").slots({ rnext: "shown" }).focus("next").cursor("prev + cur"),
			on("slide").slots({ rs1: "shown", rs2: "shown" }).focus("slide1", "slide2"),
			on("8").slots({ rprint: "shown" }).focus("rprint").sound("success"),
			on("memory").focus.all(),
		],
	},
})

const houseRobber = section("house-robber", {
	transcript: `
		Houses in a row hold cash. Robbing two neighbors sets off the alarm. What's the biggest haul?

		Let \`best[i]\` be the best haul from the first \`i\` houses. At each house, one choice: **skip** it and keep the best so far, or **take** it and add its cash to the best from 2 houses back.

		The table ends at \`12\`: rob \`2\`, \`9\` and \`1\`. Take or skip shows up all over DP.
	`,
	code: {
		animation: stack(
			line("cash", "int[] cash = { 2, 7, 9, 3, 1 };"),
			line("best", "int[] best = new int[cash.length + 1];"),
			line("one", "best[1] = cash[0];"),
			line("loop", "for (int i = 2; i <= cash.length; i++) {"),
			line("skip", "    int skip = best[i - 1];"),
			line("take", "    int take = best[i - 2] + cash[i - 1];"),
			line("max", "    best[i] = Math.max(skip, take);"),
			line("loopEnd", "}"),
			line("print", ["IO.println(best[cash.length]);", slot.optional("out", output("12"))]),
		),
		flow: [
			on("cash").nth(1).focus("cash"),
			on("alarm").sound("alarm"),
			on("Let").focus("best").cursor("best"),
			on("each").focus("loop", "max"),
			on("skip").nth(1).focus("skip"),
			on("take").nth(1).focus("take"),
			on("12").slots({ out: "shown" }).focus("print").sound("success"),
			on("over").focus.all(),
		],
	},
})

const gridPaths = section("grid-paths", {
	transcript: `
		A robot sits in the top left corner of a grid and moves only right or down. How many paths reach the bottom right?

		Any cell was reached from above or from the left, so its count is those two counts added.

		The top row and left column have 1 path each, in a straight line.

		Fill row by row, so both counts are ready. The bottom row ends in \`10\`.
	`,
	code: {
		animation: stack(
			line("rc", "int R = 3, C = 4;"),
			line("ways", "int[][] ways = new int[R][C];"),
			line("r", "for (int r = 0; r < R; r++)"),
			line("c", "    for (int c = 0; c < C; c++)"),
			line("if", "        if (r == 0 || c == 0)"),
			line("one", "            ways[r][c] = 1;"),
			line("else", "        else"),
			line("sum1", "            ways[r][c] = ways[r - 1][c]"),
			line("sum2", "                       + ways[r][c - 1];"),
			line("print", ["IO.println(ways[R - 1][C - 1]);", slot.optional("out", output("10"))]),
		),
		flow: [
			on("robot").nth(1).focus("rc", "ways"),
			on("cell").nth(1).focus("sum1", "sum2"),
			on("above").focus("sum1", "sum2").bright("ways[r - 1][c]"),
			on("left").nth(2).focus("sum1", "sum2").bright("ways[r - 1][c]").bright("ways[r][c - 1]"),
			on("top").nth(2).focus("if", "one").cursor("r == 0 || c == 0"),
			on("Fill").focus("r", "c"),
			on("10").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const lcs = section("lcs-2d", {
	transcript: `
		A **subsequence** keeps some letters in order, so \`"ace"\` hides inside \`"abcde"\`. What's the longest one two words share?

		Build a grid. Each entry \`dp[i][j]\` is the answer for the first \`i\` letters of one word and \`j\` of the other. The extra \`0\` row stands for an empty word.

		If the letters **match**, take the diagonal plus 1. If not, keep the bigger of above and left.

		The last row ends in \`3\`.
	`,
	code: {
		animation: stack(
			line("a", 'char[] a = "ace".toCharArray();'),
			line("b", 'char[] b = "abcde".toCharArray();'),
			line("nm", "int n = a.length, m = b.length;"),
			line("dp", "int[][] dp = new int[n + 1][m + 1];"),
			line("i", "for (int i = 1; i <= n; i++)"),
			line("j", "    for (int j = 1; j <= m; j++)"),
			line("eq", "        if (a[i - 1] == b[j - 1])"),
			line("diag", "            dp[i][j] = dp[i - 1][j - 1] + 1;"),
			line("else", "        else"),
			line("max", "            dp[i][j] = Math.max("),
			line("max2", "                dp[i - 1][j], dp[i][j - 1]);"),
			line("print", ["IO.println(dp[n][m]);", slot.optional("out", output("3"))]),
		),
		flow: [
			on("subsequence").focus("a", "b"),
			on("Build").focus("dp"),
			on("Entry").focus("i", "j"),
			on("extra").focus("dp").cursor("+ 1", { nth: 1 }),
			on("If").focus("eq", "diag"),
			on("diagonal").focus("diag").bright("dp[i - 1][j - 1] + 1"),
			on("If").nth(2).focus("else", "max", "max2").cursor("Math.max"),
			on("ends").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const knapsack = section("knapsack-1d", {
	transcript: `
		You're packing a bag that holds 4 kilos. Each item has a weight and a value, and you own one of each. What's the most value that fits? That's the **knapsack** problem.

		Let \`dp[c]\` be the best value for a bag of size \`c\`. For each item, take or skip. Skip keeps the old best. Take adds its value to the best for the room left.

		The inner loop runs **backwards**. The best for 4 kilos is \`35\`.
	`,
	code: {
		animation: stack(
			line("wv", "int[] w = { 1, 3, 4 }, v = { 15, 20, 30 };"),
			line("cap", "int cap = 4;"),
			line("dp", "int[] dp = new int[cap + 1];"),
			line("i", "for (int i = 0; i < w.length; i++)"),
			line("c", "    for (int c = cap; c >= w[i]; c--) {"),
			line("skip", "        int skip = dp[c];"),
			line("take", "        int take = dp[c - w[i]] + v[i];"),
			line("upd", "        dp[c] = Math.max(skip, take);"),
			line("cEnd", "    }"),
			line("print", ["IO.println(dp[cap]);", slot.optional("out", output("35"))]),
		),
		flow: [
			on("packing").focus("cap"),
			on("weight").focus("wv"),
			on("Let").focus("dp"),
			on("Skip").nth(2).focus("skip"),
			on("Take").nth(2).focus("take"),
			on("backwards").focus("c").cursor("c--"),
			on("35").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const knapsackDirection = section("knapsack-direction", {
	transcript: `
		Why backwards? Flip the loop to run forwards.

		Now small bags update first. When the loop reaches a bigger bag, it reads a small bag that already holds this item, and packs it again.

		The answer jumps to \`60\`: 4 copies of the 1 kilo item. Nice haul, but you only own one.

		Backwards, every read comes from before this item was packed. Forwards is right only with unlimited copies.
	`,
	code: {
		animation: stack(
			line("wv", "int[] w = { 1, 3, 4 }, v = { 15, 20, 30 };"),
			line("cap", "int cap = 4;"),
			line("dp", "int[] dp = new int[cap + 1];"),
			line("i", "for (int i = 0; i < w.length; i++)"),
			line("c", [
				"    for (int c = ",
				slot("d1", { back: "cap", fwd: "w[i]" }),
				"; c ",
				slot("d2", { back: ">= w[i]", fwd: "<= cap" }),
				"; c",
				slot("d3", { back: "--", fwd: "++" }),
				") {",
			]),
			line("skip", "        int skip = dp[c];"),
			line("take", "        int take = dp[c - w[i]] + v[i];"),
			line("upd", "        dp[c] = Math.max(skip, take);"),
			line("cEnd", "    }"),
			line("print", ["IO.println(dp[cap]);", slot.optional("o1", output("35")), slot.optional("o2", output("60"))]),
		),
		base: { d1: "back", d2: "back", d3: "back", o1: "shown" },
		flow: [
			on("Why").focus("c"),
			on("Flip").slots({ d1: "fwd", d2: "fwd", d3: "fwd", o1: "hidden" }).focus("c").cursor("c++").sound("whoosh"),
			on("small").nth(1).focus("c"),
			on("reads").focus("take").squiggle("dp[c - w[i]]"),
			on("60").slots({ o2: "shown" }).focus("print").sound("derp"),
			on("backwards")
				.nth(2)
				.slots({ d1: "back", d2: "back", d3: "back", o2: "hidden" })
				.focus("c")
				.cursor("c--")
				.sound("whoosh"),
		],
	},
})

const coinChange = section("coin-change", {
	transcript: `
		Coins come in \`1\`, \`2\` and \`5\`. What's the fewest coins that make \`11\`?

		Make a table where \`dp[i]\` is the fewest coins for amount \`i\`. Amount \`0\` needs none.

		For every amount, try each coin as the last one. That's 1 coin plus the best for what's left. Keep the smallest.

		Entries start at \`12\`, a stand-in for impossible. \`11\` takes 3 coins: \`5\`, \`5\` and \`1\`.
	`,
	code: {
		animation: stack(
			line("coins", "int[] coins = { 1, 2, 5 };"),
			line("amount", "int amount = 11;"),
			line("dp", "int[] dp = new int[amount + 1];"),
			line("fill", "Arrays.fill(dp, amount + 1);"),
			line("zero", "dp[0] = 0;"),
			line("i", "for (int i = 1; i <= amount; i++)"),
			line("c", "    for (int c : coins)"),
			line("if", "        if (c <= i) {"),
			line("with", "            int withC = dp[i - c] + 1;"),
			line("min", "            dp[i] = Math.min(dp[i], withC);"),
			line("ifEnd", "        }"),
			line("ans", ["IO.println(dp[amount]);", slot.optional("out", output("3"))]),
		),
		flow: [
			on("Coins").focus("coins"),
			on("11").nth(1).focus("amount"),
			on("table").focus("dp"),
			on("Amount").nth(2).focus("zero"),
			on("every").focus("i", "c"),
			on("plus").focus("with").bright("dp[i - c] + 1"),
			on("Keep").focus("min").cursor("Math.min"),
			on("12").focus("fill").bright("amount + 1", { nth: 2 }),
			on("takes").slots({ out: "shown" }).focus("ans").sound("success"),
		],
	},
})

const approach = section("dp-recipe", {
	transcript: `
		Every DP problem so far answered 4 questions.

		What does one entry mean? That's the **state**: the fewest coins for amount \`i\`.

		What's the smallest case? Amount \`0\` needs no coins.

		How does an entry come from earlier ones? That's the **rule**: try each coin, keep the minimum.

		What **order** keeps earlier entries ready? Small amounts first.

		Stuck on the state? Write the slow recursive version. Its parameters are usually your state.
	`,
	code: {
		animation: stack(
			line("coins", "int[] coins = { 1, 2, 5 };"),
			line("amount", "int amount = 11;"),
			line("dp", ["int[] dp = new int[amount + 1];", slot.optional("cs", "   // state")]),
			line("fill", "Arrays.fill(dp, amount + 1);"),
			line("zero", ["dp[0] = 0;", slot.optional("cb", "   // smallest case")]),
			line("i", ["for (int i = 1; i <= amount; i++)", slot.optional("co", "   // order")]),
			line("c", ["    for (int c : coins)", slot.optional("cr", "   // rule")]),
			line("if", "        if (c <= i) {"),
			line("with", "            int withC = dp[i - c] + 1;"),
			line("min", "            dp[i] = Math.min(dp[i], withC);"),
			line("ifEnd", "        }"),
			line("ans", ["IO.println(dp[amount]);", slot.optional("out", output("3"))]),
		),
		base: { out: "shown" },
		flow: [
			on("questions").focus.all(),
			on("state").nth(1).slots({ cs: "shown" }).focus("dp"),
			on("smallest").slots({ cb: "shown" }).focus("zero"),
			on("rule").slots({ cr: "shown" }).focus("c"),
			on("keep").focus("min").cursor("Math.min"),
			on("order").slots({ co: "shown" }).focus("i"),
			on("Stuck").focus.all(),
			on("parameters").sound("success"),
		],
	},
})

export default chapter(
	"dynamic-programming",
	"Dynamic Programming",
	[
		group("dp-foundations", "From Recursion to DP", [whatIsDp, memoization, tabulation, rolling]),
		group("dp-patterns", "Classic Patterns", [houseRobber, gridPaths, lcs, knapsack, knapsackDirection]),
		group("dp-method", "Solving New Problems", [coinChange, approach]),
	],
	{
		description:
			"Remembering answers, memoization, tabulation, take or skip, grid paths, two word tables, knapsack, coin change and a recipe",
		order: 88,
	},
)

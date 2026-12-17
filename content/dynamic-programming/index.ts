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
		The fix is a notebook. Before working anything out, check whether you already wrote the answer down.

		Add an array called **memo**, where \`0\` means not known yet.

		Check it first. If the answer is there, return it. Otherwise work it out, write it down, and return it, all in one line.

		Now \`fib(30)\` takes \`59\` calls instead of millions. Even \`fib(90)\` is instant.

		Remembering answers like this is called **memoization**. Yes, memo, with no r.
	`,
	code: {
		animation: stack(
			slot.optional("memo", line("memo", "long[] memo = new long[91];   // 0 = not known")),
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
		flow: [
			on("notebook").slots({ o1: "shown", slow: "shown" }).focus("rec"),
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
		A new puzzle. You climb stairs 1 or 2 steps at a time. How many different ways can you reach step \`5\`?

		Think about your very last move. You came from 1 step below, or from 2 below. So the ways to reach a step are those two counts added up.

		Now fill a table from the bottom. Steps \`0\` and \`1\` have 1 way each. Then a loop builds every step from the two before it.

		Print it: \`8\` ways. Building up from the smallest case, with no recursion, is called **tabulation**.
	`,
	code: {
		animation: stack(
			line("n", "int n = 5;"),
			line("ways", "int[] ways = new int[n + 1];"),
			line("init", "ways[0] = 1; ways[1] = 1;"),
			line("loop", "for (int i = 2; i <= n; i++)"),
			line("step", "    ways[i] = ways[i - 1] + ways[i - 2];"),
			line("print", ["IO.println(Arrays.toString(ways));", slot.optional("out", output("[1, 1, 2, 3, 5, 8]"))]),
		),
		flow: [
			on("stairs").focus("n"),
			on("last").focus("step"),
			on("added").bright("ways[i - 1] + ways[i - 2]"),
			on("table").focus("ways").cursor("new int[n + 1]"),
			on("Steps").nth(2).focus("init"),
			on("loop").focus("loop", "step"),
			on("Print").slots({ out: "shown" }).focus("print"),
			on("8").sound("success"),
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
			slot("form", {
				table: stack(
					line("ways", "int[] ways = new int[n + 1];"),
					line("init", "ways[0] = 1; ways[1] = 1;"),
					line("loop", "for (int i = 2; i <= n; i++)"),
					line("step", "    ways[i] = ways[i - 1] + ways[i - 2];"),
					line("print", ["IO.println(ways[n]);", slot.optional("ot", output("8"))]),
				),
				rolling: stack(
					line("init", "int prev = 1, cur = 1;"),
					line("loop", "for (int i = 2; i <= n; i++) {"),
					line("step", "    int next = prev + cur;"),
					line("slide", "    prev = cur; cur = next;"),
					line("loopEnd", "}"),
					line("print", ["IO.println(cur);", slot.optional("or", output("8"))]),
				),
			}),
		),
		flow: [
			on("loop").focus("loop", "step"),
			on("two").bright("ways[i - 1]").bright("ways[i - 2]"),
			on("older").focus("ways"),
			on("drop").slots({ form: "rolling" }).focus("init").sound("whoosh"),
			on("sum").focus("step").cursor("prev + cur"),
			on("slide").focus("slide"),
			on("8").slots({ or: "shown" }).focus("print").sound("success"),
			on("memory").focus.all(),
		],
	},
})

const houseRobber = section("house-robber", {
	transcript: `
		In lots of DP problems, you make one choice at each spot.

		A row of houses holds cash. You can rob any of them, but robbing two neighbors sets off the alarm. What's the biggest haul?

		Let \`best[i]\` be the best you can do with the first \`i\` houses. At each house, you either **skip** it and keep the best so far, or **take** it and add its cash to the best from 2 houses back.

		The table ends at \`12\`, from robbing \`2\`, \`9\` and \`1\`. Take or skip shows up all over DP.
	`,
	code: {
		animation: stack(
			line("cash", "int[] cash = { 2, 7, 9, 3, 1 };"),
			line("best", "int[] best = new int[cash.length + 1];"),
			line("one", "best[1] = cash[0];"),
			line("loop", "for (int i = 2; i <= cash.length; i++)"),
			line("skip", "    best[i] = Math.max(best[i - 1],     // skip"),
			line("take", "            best[i - 2] + cash[i - 1]);  // take"),
			line("print", ["IO.println(Arrays.toString(best));", slot.optional("out", output("[0, 2, 7, 11, 11, 12]"))]),
		),
		flow: [
			on("choice").focus("skip", "take"),
			on("cash").nth(1).focus("cash"),
			on("alarm").sound("alarm"),
			on("Let").focus("best").cursor("best"),
			on("skip").nth(1).focus("skip").bright("best[i - 1]"),
			on("take").nth(1).focus("take").bright("best[i - 2] + cash[i - 1]"),
			on("12").slots({ out: "shown" }).focus("print").sound("success"),
			on("over").focus.all(),
		],
	},
})

const gridPaths = section("grid-paths", {
	transcript: `
		Now a robot sits in the top left corner of a grid. It can only move right or down. How many different paths reach the bottom right corner?

		Look at any cell. The robot arrived either from above or from the left. So the count for this cell is those two counts added up.

		The top row and the left column are easy: 1 path each, in a straight line.

		Fill the grid row by row, so both counts are always ready. The bottom row ends in \`10\`.
	`,
	code: {
		animation: stack(
			line("rc", "int R = 3, C = 4;"),
			line("ways", "int[][] ways = new int[R][C];"),
			line("r", "for (int r = 0; r < R; r++)"),
			line("c", "    for (int c = 0; c < C; c++)"),
			line("if", "        if (r == 0 || c == 0) ways[r][c] = 1;"),
			line("else", "        else ways[r][c] = ways[r - 1][c] + ways[r][c - 1];"),
			line("print", ["IO.println(Arrays.toString(ways[R - 1]));", slot.optional("out", output("[1, 3, 6, 10]"))]),
		),
		flow: [
			on("robot").nth(1).focus("rc", "ways"),
			on("cell").nth(1).focus("else"),
			on("above").bright("ways[r - 1][c]"),
			on("left").nth(2).bright("ways[r][c - 1]"),
			on("column").focus("if").cursor("r == 0 || c == 0"),
			on("Fill").focus("r", "c"),
			on("10").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const lcs = section("lcs-2d", {
	transcript: `
		Now for two words. A **subsequence** keeps some letters, in order, and skips the rest, so \`"ace"\` hides inside \`"abcde"\`.

		What's the longest subsequence that two words share?

		Build a grid. Entry \`dp[i][j]\` is the answer for the first \`i\` letters of one word and the first \`j\` of the other. The extra \`0\` row and column stand for an empty word.

		If the two current letters **match**, take the diagonal answer plus 1. If not, keep the bigger of the answer above or to the left.

		The last row ends in \`3\`: the letters \`a\`, \`c\` and \`e\`.
	`,
	code: {
		animation: stack(
			line("ab", 'String a = "ace", b = "abcde";'),
			line("dp", "int[][] dp = new int[a.length() + 1][b.length() + 1];"),
			line("i", "for (int i = 1; i <= a.length(); i++)"),
			line("j", "    for (int j = 1; j <= b.length(); j++) {"),
			line("ul", "        int up = dp[i - 1][j], left = dp[i][j - 1];"),
			line("eq", "        if (a.charAt(i - 1) == b.charAt(j - 1))"),
			line("diag", "            dp[i][j] = dp[i - 1][j - 1] + 1;"),
			line("else", "        else"),
			line("max", "            dp[i][j] = Math.max(up, left);"),
			line("jEnd", "    }"),
			line("print", [
				"IO.println(Arrays.toString(dp[a.length()]));",
				slot.optional("out", output("[0, 1, 1, 2, 2, 3]")),
			]),
		),
		flow: [
			on("subsequence").focus("ab"),
			on("Build").focus("dp"),
			on("Entry").focus("i", "j"),
			on("extra").cursor("+ 1", { nth: 1 }),
			on("match").focus("eq", "diag"),
			on("diagonal").bright("dp[i - 1][j - 1] + 1"),
			on("not").focus("ul", "else", "max"),
			on("bigger").cursor("Math.max"),
			on("ends").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const knapsack = section("knapsack-1d", {
	transcript: `
		You're packing a bag that holds 4 kilos. Each item has a weight and a value, and you have one of each.

		What's the most value that fits? This is the classic **knapsack** problem.

		Let \`dp[c]\` be the best value for a bag of size \`c\`. For each item, it's take or skip again. Skip keeps the old best. Take adds the item's value to the best for the room left over.

		Notice the inner loop runs **backwards**, from big bags to small. The best for 4 kilos is \`35\`.
	`,
	code: {
		animation: stack(
			line("wv", "int[] w = { 1, 3, 4 }, v = { 15, 20, 30 };"),
			line("cap", "int cap = 4;"),
			line("dp", "int[] dp = new int[cap + 1];"),
			line("i", "for (int i = 0; i < w.length; i++)"),
			line("c", "    for (int c = cap; c >= w[i]; c--)"),
			line("upd", "        dp[c] = Math.max(dp[c], dp[c - w[i]] + v[i]);"),
			line("print", ["IO.println(Arrays.toString(dp));", slot.optional("out", output("[0, 15, 15, 20, 35]"))]),
		),
		flow: [
			on("packing").focus("cap"),
			on("weight").focus("wv"),
			on("Let").focus("dp"),
			on("Skip").nth(2).focus("upd").bright("dp[c],", { nth: 1 }),
			on("Take").nth(2).bright("dp[c - w[i]] + v[i]"),
			on("backwards").focus("c").cursor("c--"),
			on("35").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const knapsackDirection = section("knapsack-direction", {
	transcript: `
		Why backwards? Flip the loop to run forwards and see what happens.

		Now the small bags get updated first. When the loop reaches a bigger bag, it reads a small bag that already holds this item, and packs it again.

		The answer jumps to \`60\`: 4 copies of the 1 kilo item. Nice haul, but you only own one.

		Going backwards means every read comes from before this item was packed. Forwards is right only when you have unlimited copies of each item.
	`,
	code: {
		animation: stack(
			line("wv", "int[] w = { 1, 3, 4 }, v = { 15, 20, 30 };"),
			line("cap", "int cap = 4;"),
			line("dp", "int[] dp = new int[cap + 1];"),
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
			on("Why").slots({ o1: "shown" }).focus("c"),
			on("Flip").slots({ dir: "fwd", o1: "hidden" }).cursor("c++").sound("whoosh"),
			on("small").nth(1).focus("c", "upd"),
			on("reads").squiggle("dp[c - w[i]]"),
			on("60").slots({ o2: "shown" }).focus("print").sound("derp"),
			on("backwards").nth(2).slots({ dir: "back", o2: "hidden", o1: "shown" }).focus("c").cursor("c--").sound("whoosh"),
			on("unlimited").focus("c"),
		],
	},
})

const coinChange = section("coin-change", {
	transcript: `
		Your turn at the till. Coins come in \`1\`, \`2\` and \`5\`. What's the fewest coins that make \`11\`?

		Make a table where \`dp[i]\` is the fewest coins for amount \`i\`. Amount \`0\` needs no coins.

		For every amount, try each coin as the last one you hand over. That's 1 coin, plus the best answer for what's left. Keep the smallest.

		Every entry starts at \`12\`, a stand-in for impossible, since no answer needs that many.

		\`11\` takes 3 coins: \`5\`, \`5\` and \`1\`.
	`,
	code: {
		animation: stack(
			line("coins", "int[] coins = { 1, 2, 5 }; int amount = 11;"),
			line("dp", "int[] dp = new int[amount + 1];"),
			line("fill", "Arrays.fill(dp, amount + 1);"),
			line("zero", "dp[0] = 0;"),
			line("i", "for (int i = 1; i <= amount; i++)"),
			line("c", "    for (int c : coins)"),
			line("min", "        if (c <= i) dp[i] = Math.min(dp[i], dp[i - c] + 1);"),
			line("ans", ["IO.println(dp[amount]);", slot.optional("out", output("3"))]),
		),
		flow: [
			on("till").focus("coins"),
			on("table").focus("dp"),
			on("Amount").nth(2).focus("zero"),
			on("every").focus("i", "c"),
			on("plus").focus("min").bright("dp[i - c] + 1"),
			on("smallest").cursor("Math.min"),
			on("12").focus("fill").bright("amount + 1", { nth: 2 }),
			on("takes").slots({ out: "shown" }).focus("ans").sound("success"),
		],
	},
})

const approach = section("dp-recipe", {
	transcript: `
		Every DP problem so far answered the same 4 questions. Ask them on new problems too.

		First, what does one entry mean? That's the **state**. Here, it's the fewest coins for amount \`i\`.

		Second, what's the smallest case you just know? Amount \`0\` needs no coins.

		Third, how does one entry come from earlier ones? That's the **rule**: try each coin, keep the minimum.

		Last, pick an **order** where those earlier entries are always ready: small amounts first.

		Stuck on the state? Write the slow recursive version first. Its parameters are usually your state.
	`,
	code: {
		animation: stack(
			line("coins", "int[] coins = { 1, 2, 5 }; int amount = 11;"),
			line("dp", ["int[] dp = new int[amount + 1];", slot.optional("cs", "   // state")]),
			line("fill", "Arrays.fill(dp, amount + 1);"),
			line("zero", ["dp[0] = 0;", slot.optional("cb", "   // smallest case")]),
			line("i", ["for (int i = 1; i <= amount; i++)", slot.optional("co", "   // order")]),
			line("c", ["    for (int c : coins)", slot.optional("cr", "   // rule")]),
			line("min", "        if (c <= i) dp[i] = Math.min(dp[i], dp[i - c] + 1);"),
			line("ans", ["IO.println(dp[amount]);", slot.optional("out", output("3"))]),
		),
		flow: [
			on("questions").slots({ out: "shown" }).focus.all(),
			on("state").nth(1).slots({ cs: "shown" }).focus("dp").cursor("// state"),
			on("smallest").slots({ cb: "shown" }).focus("zero"),
			on("rule").slots({ cr: "shown" }).focus("c", "min").cursor("Math.min"),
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

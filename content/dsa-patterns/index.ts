import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const bruteForce = section("pair-brute-force", {
	transcript: `
		You have 12 dollars and a sorted list of prices. Can 2 of them add up to exactly 12?

		The obvious way tries **every pair**: the first price against each later one, then the second price, and so on. \`5 + 7\` works.

		6 prices need \`15\` checks. 1,000 prices need about 500,000.
		Every price meets every other, so the work grows much faster than the list. That's \`O(n²)\`.
	`,
	code: {
		animation: stack(
			line("cmt", "// sorted prices"),
			line("decl", "int[] p = { 1, 2, 4, 5, 7, 9 };"),
			line("n", "int n = p.length, checks = 0;"),
			line("hitd", 'String hit = "";'),
			line("fi", "for (int i = 0; i < n; i++)"),
			line("fj", "    for (int j = i + 1; j < n; j++) {"),
			line("inc", "        checks++;"),
			line("if", "        if (p[i] + p[j] == 12)"),
			line("hit", '            hit = p[i] + " + " + p[j];'),
			line("close", "    }"),
			slot.optional("ph", line("ph", ["IO.println(hit);", slot.optional("o1", output("5 + 7"))])),
			slot.optional("pc", line("pc", ["IO.println(checks);", slot.optional("o2", output("15"))])),
		),
		flow: [
			on("sorted").focus("cmt", "decl").bright("sorted"),
			on("exactly").focus("if").cursor("== 12"),
			on("pair").focus("fi", "fj").cursor("i = 0"),
			on("each").focus("fj").cursor("j = i + 1"),
			on("second").focus("fi").cursor("i++"),
			on("works").slots({ ph: "shown", o1: "shown" }).focus("hit", "ph").sound("pop"),
			on("15").slots({ pc: "shown", o2: "shown" }).focus("inc", "pc"),
			on("500,000").focus("fi", "fj").status("for (int i = 0; i < n; i++)", "running").sound("alarm"),
			on("meets").cursor("j = i + 1"),
			on("O(n²)").focus.all(),
		],
	},
})

const twoPointers = section("two-pointers", {
	transcript: `
		The list is sorted, so there's a faster way. Put one finger on the cheapest price and one on the priciest. These are **pointers**.

		\`1 + 9\` is \`10\`, too little, so left moves up. \`11\`: still short, up again.
		\`13\` is too much, so right moves down. \`11\` again, so left moves. Then \`12\`: \`5 + 7\`.

		Each step rules out one price, so the work grows only as fast as the list: \`O(n)\`.
	`,
	code: {
		animation: stack(
			line("cmt", "// sorted"),
			line("decl", "int[] prices = { 1, 2, 4, 5, 7, 9 };"),
			line("init", "int left = 0, right = prices.length - 1;"),
			line("while", "while (left < right) {"),
			line("sum", "    int sum = prices[left] + prices[right];"),
			line("print", [
				"    IO.println(sum);",
				slot.optional("o1", output("10")),
				slot.optional("o2", output("11")),
				slot.optional("o3", output("13")),
				slot.optional("o4", output("11")),
				slot.optional("o5", output("12")),
			]),
			line("hit", "    if (sum == 12) break;"),
			line("small", "    if (sum < 12) left++;"),
			line("big", "    else right--;"),
			line("close", "}"),
			slot.optional("ab", line("ab", "int a = prices[left], b = prices[right];")),
			slot.optional("p", line("p", ['IO.println(a + " + " + b);', slot.optional("out", output("5 + 7"))])),
		),
		flow: [
			on("sorted").focus("cmt", "decl").bright("// sorted"),
			on("cheapest").focus("init").cursor("left = 0"),
			on("priciest").cursor("right = prices.length - 1"),
			on("pointers").focus("init", "while"),
			on("1 + 9").slots({ o1: "shown" }).focus("sum", "print"),
			on("little").focus("small").cursor("left++").sound("pop"),
			on("11").nth(1).slots({ o1: "hidden", o2: "shown" }).focus("print"),
			on("short").focus("small").cursor("left++").sound("pop"),
			on("13").slots({ o2: "hidden", o3: "shown" }).focus("print"),
			on("much").focus("big").cursor("right--").sound("pop"),
			on("11").nth(2).slots({ o3: "hidden", o4: "shown" }).focus("print"),
			on("left").nth(2).focus("small").cursor("left++").sound("pop"),
			on("12").slots({ o4: "hidden", o5: "shown" }).focus("print", "hit"),
			on("5 + 7").slots({ ab: "shown", p: "shown", out: "shown" }).focus("ab", "p").sound("success"),
			on("rules").focus("while").cursor("left < right"),
			on("grows").focus.all(),
		],
	},
})

const readWrite = section("read-write-pointers", {
	transcript: `
		Your sorted guest list has some names written twice. Remove repeats without making a second list.

		Two pointers move the same way. \`read\` looks at every name. \`write\` marks where the next **keeper** goes.

		In a sorted list, a repeat matches the last keeper. Ann again? Skip. Bo is new, so he's copied to \`write\`, and \`write\` steps forward.

		At the end, \`write\` is \`4\`: the first 4 names are clean.
	`,
	code: {
		animation: stack(
			line("d1", "String[] names = {"),
			line("d2", '    "Ann", "Ann", "Bo", "Cy", "Cy", "Di"'),
			line("d3", "};"),
			line("n", "int n = names.length;"),
			line("init", "int write = 1;   // Ann stays"),
			line("for", "for (int read = 1; read < n; read++) {"),
			line("name", "    String name = names[read];"),
			line("if", "    if (!name.equals(names[write - 1])) {"),
			line("copy", "        names[write] = name;"),
			line("inc", "        write++;"),
			line("c1", "    }"),
			line("c2", "}"),
			slot.optional("p1", line("p1", ["IO.println(write);", slot.optional("o1", output("4"))])),
			slot.optional("kept", line("kept", "var kept = List.of(names).subList(0, write);")),
			slot.optional("p2", line("p2", ["IO.println(kept);", slot.optional("o2", output("[Ann, Bo, Cy, Di]"))])),
		),
		flow: [
			on("twice").focus("d1", "d2", "d3"),
			on("second").squiggle("names", { nth: 1 }),
			on("same").focus("init", "for"),
			on("looks").focus("for", "name").cursor("read = 1"),
			on("marks").focus("init").cursor("write = 1"),
			on("matches").focus("if").cursor("names[write - 1]"),
			on("Skip").squiggle("!name.equals").sound("skip"),
			on("copied").focus("copy").cursor("names[write] = name"),
			on("forward").focus("inc").cursor("write++").sound("pop"),
			on("end").slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("first").slots({ kept: "shown", p2: "shown", o2: "shown" }).focus("kept", "p2").sound("success"),
		],
	},
})

const fixedWindow = section("fixed-window", {
	transcript: `
		Your step counter logged 6 days. Which 3 days in a row had the most steps?

		Neighbouring groups share most days, so don't re-add from scratch.
		Keep one running total, a **window**, and slide it: the new day comes in, the oldest drops off.

		The first window is \`8\`. Slide: \`+1\`, \`-2\`, giving \`7\`. Then \`9\`, then \`6\`.
		Each slide is one add and one subtract, however wide. The best is \`9\`.
	`,
	code: {
		animation: stack(
			line("cmt", "// daily steps, in thousands"),
			line("a", "int[] steps = { 2, 1, 5, 1, 3, 2 };"),
			line("k", "int k = 3, sum = 0;"),
			line("first", "for (int i = 0; i < k; i++)"),
			line("first2", "    sum += steps[i];"),
			line("p0", ["IO.println(sum);", slot.optional("o0", output("8"))]),
			line("best", "int best = sum;"),
			line("for", "for (int i = k; i < steps.length; i++) {"),
			line("io", "    // one add, one subtract"),
			line("slide", "    sum += steps[i] - steps[i - k];"),
			line("print", [
				"    IO.println(sum);",
				slot.optional("o1", output("7")),
				slot.optional("o2", output("9")),
				slot.optional("o3", output("6")),
			]),
			line("max", "    best = Math.max(best, sum);"),
			line("close", "}"),
			slot.optional("p", line("p", ["IO.println(best);", slot.optional("out", output("9"))])),
		),
		flow: [
			on("logged").focus("cmt", "a"),
			on("row").focus("k").cursor("k = 3"),
			on("scratch").focus("first", "first2"),
			on("running").focus("k", "best").cursor("sum = 0"),
			on("slide").nth(1).focus("for", "slide"),
			on("comes").cursor("steps[i] -"),
			on("drops").cursor("steps[i - k]"),
			on("8").slots({ o0: "shown" }).focus("first2", "p0"),
			on("giving").slots({ o1: "shown" }).focus("slide", "print").sound("pop"),
			on("Then").slots({ o1: "hidden", o2: "shown" }).focus("print", "max").sound("pop"),
			on("then").nth(2).slots({ o2: "hidden", o3: "shown" }).focus("slide", "print").sound("pop"),
			on("Each").focus("io", "slide").cursor("// one add, one subtract"),
			on("best").nth(1).slots({ p: "shown", out: "shown" }).focus("p").sound("success"),
		],
	},
})

const variableWindow = section("variable-window", {
	transcript: `
		Find the longest piece of a word with no repeated letter. This window can stretch and shrink.

		It grows on the right: \`a\`, then \`ab\`, then \`abc\`. A **set** remembers the letters inside.

		Another \`a\` arrives and breaks the rule. Shrink from the left until the old one is gone: \`bca\`.

		Each letter enters once and leaves once, so it's one walk. The longest is \`3\`.
	`,
	code: {
		animation: stack(
			line("s", 'String s = "abcabcbb";'),
			line("set", "Set<Character> inside = new HashSet<>();"),
			line("init", "int best = 0, left = 0, n = s.length();"),
			line("for", "for (int right = 0; right < n; right++) {"),
			line("c", "    char c = s.charAt(right);"),
			line("while", "    while (inside.contains(c))"),
			line("shrink", "        inside.remove(s.charAt(left++));"),
			line("add", "    inside.add(c);"),
			line("win", "    var win = s.substring(left, right + 1);"),
			line("print", [
				"    IO.println(win);",
				slot.optional("o1", output("a")),
				slot.optional("o3", output("abc")),
				slot.optional("o4", output("bca")),
			]),
			line("best", "    best = Math.max(best, win.length());"),
			line("close", "}"),
			slot.optional("p", line("p", ["IO.println(best);", slot.optional("out", output("3"))])),
		),
		flow: [
			on("longest").nth(1).focus("s"),
			on("stretch").focus("for", "shrink"),
			on("grows").focus("for").cursor("right++"),
			on("then").nth(1).slots({ o1: "shown" }).focus("win", "print"),
			on("abc").slots({ o1: "hidden", o3: "shown" }).focus("print").sound("pop"),
			on("remembers").focus("set").cursor("inside"),
			on("Another").slots({ o3: "hidden" }).focus("c", "while"),
			on("breaks").squiggle("inside.contains(c)", { color: "red" }).sound("derp"),
			on("Shrink").nth(2).focus("shrink").cursor("left++").sound("whoosh"),
			on("bca").slots({ o4: "shown" }).focus("win", "print"),
			on("Each").focus("add").cursor("inside.add(c)"),
			on("leaves").focus("shrink").cursor("inside.remove"),
			on("longest").nth(2).slots({ p: "shown", out: "shown" }).focus("best", "p").sound("success"),
		],
	},
})

const runningTotals = section("running-totals", {
	transcript: `
		A shop records its daily sales, and the boss keeps asking: how much from Wednesday to Friday? Monday to Thursday?

		Re-adding for every question gets slow. Do the adding once, up front.

		Each slot of a new array holds the total so far: \`0\`, then \`3\`, then \`3 + 1\` gives \`4\`, up to \`23\`.
		These running totals are a **prefix sum**.
	`,
	code: {
		animation: stack(
			line("a", "int[] sales = { 3, 1, 4, 1, 5, 9 };"),
			slot.optional("cmt", line("cmt", "// pre[0] stays 0")),
			slot.optional("pre", line("pre", "int[] pre = new int[sales.length + 1];")),
			slot.optional("for", line("for", "for (int i = 0; i < sales.length; i++)")),
			slot.optional("build", line("build", "    pre[i + 1] = pre[i] + sales[i];")),
			slot.optional("all", line("all", "var all = Arrays.toString(pre);")),
			slot.optional("show", line("show", ["IO.println(all);", slot.optional("o1", output("[0, 3, 4, 8, 9, 14, 23]"))])),
		),
		flow: [
			on("records").focus("a"),
			on("slow").bright("sales"),
			on("once").slots({ for: "shown", build: "shown" }).focus("for", "build").sound("whoosh"),
			on("array").slots({ pre: "shown" }).focus("pre"),
			on("0").slots({ cmt: "shown" }).focus("cmt", "pre"),
			on("3 + 1").focus("build").cursor("pre[i] + sales[i]"),
			on("23").slots({ all: "shown", show: "shown", o1: "shown" }).focus("all", "show"),
			on("prefix").focus.all().sound("success"),
		],
	},
})

const prefixSums = section("prefix-sums", {
	transcript: `
		Every question is now a single **subtraction**.
		For days 2 to 4, take the total up to the end of day 4, and subtract the total from before day 2.

		That's \`14 - 4\`, which is \`10\`. Check by hand: \`4 + 1 + 5\` is \`10\`.

		The \`0\` at the front means a range starting at day 0 needs no special case.

		One walk builds the totals. After that, every answer is instant.
	`,
	code: {
		animation: stack(
			line("a", "int[] sales = { 3, 1, 4, 1, 5, 9 };"),
			line("cmt", "// pre[0] stays 0"),
			line("pre", "int[] pre = new int[sales.length + 1];"),
			line("for", "for (int i = 0; i < sales.length; i++)"),
			line("build", "    pre[i + 1] = pre[i] + sales[i];"),
			slot.optional("lr", line("lr", "int from = 2, to = 4;")),
			slot.optional("q", line("q", ["IO.println(pre[to + 1] - pre[from]);", slot.optional("o1", output("10"))])),
			slot.optional("q0c", line("q0c", "// days 0 to 2")),
			slot.optional("q0", line("q0", ["IO.println(pre[3] - pre[0]);", slot.optional("o2", output("8"))])),
		),
		flow: [
			on("subtraction").focus("build"),
			on("days").nth(1).slots({ lr: "shown" }).focus("lr"),
			on("end").slots({ q: "shown" }).focus("q").cursor("pre[to + 1]"),
			on("before").cursor("pre[from]"),
			on("14 - 4").bright("pre[to + 1] - pre[from]"),
			on("10").nth(1).slots({ o1: "shown" }).focus("q").sound("pop"),
			on("hand").focus("a").bright("4, 1, 5"),
			on("0").nth(1).focus("cmt", "pre").cursor("pre[0] stays 0"),
			on("starting").slots({ q0c: "shown", q0: "shown", o2: "shown" }).focus("q0c", "q0").cursor("pre[0]", { nth: 2 }),
			on("builds").focus("for", "build"),
			on("instant").focus("q", "q0").sound("success"),
		],
	},
})

const totalDifference = section("running-total-difference", {
	transcript: `
		How many stretches of days add up to exactly \`3\`?
		Some days lost money, so numbers can be **negative**. That breaks the sliding window: a bigger window no longer means a bigger total.

		Print the running totals: \`[1, 3, 4, 3, 5]\`.
		After day 3 it's \`4\`, and after day 1 it was \`1\`. \`4 - 1\` is \`3\`, so the days between add up to \`3\`.

		Any earlier total \`3\` below now is a match.
	`,
	code: {
		animation: stack(
			line("decl", "int[] gains = { 1, 2, 1, -1, 2 };"),
			line("sum", "int sum = 0;"),
			line("list", "List<Integer> totals = new ArrayList<>();"),
			line("for", "for (int g : gains) {"),
			line("add", "    sum += g;"),
			line("rec", "    totals.add(sum);"),
			line("close", "}"),
			slot.optional("p", line("p", ["IO.println(totals);", slot.optional("o1", output("[1, 3, 4, 3, 5]"))])),
			slot.optional("chk", line("chk", ["IO.println(gains[1] + gains[2]);", slot.optional("o2", output("3"))])),
		),
		flow: [
			on("stretches").focus("decl"),
			on("numbers").cursor("-1"),
			on("breaks").squiggle("-1", { color: "red" }).sound("derp"),
			on("Print").focus("for", "add", "rec"),
			on("totals").nth(1).slots({ p: "shown", o1: "shown" }).focus("p"),
			on("After").focus("p"),
			on("4 - 1").slots({ chk: "shown" }).focus("chk").cursor("gains[1] + gains[2]"),
			on("between").slots({ o2: "shown" }).focus("chk").sound("success"),
			on("earlier").focus("p"),
		],
	},
})

const subarraySum = section("subarray-sum-k", {
	transcript: `
		As you walk, ask: how many earlier totals were exactly \`3\` less than now?
		A \`HashMap\` answers instantly. Its keys are totals, and its values count how often each appeared.

		Start it with \`0\`, seen once. That stands for before any days, so a stretch from day 1 counts.

		Each step looks up \`sum - k\`, adds that to the count, and records the sum. One walk: \`3\` matches.
	`,
	code: {
		animation: stack(
			line("decl", "int[] gains = { 1, 2, 1, -1, 2 };"),
			line("k", "int k = 3, sum = 0, count = 0;"),
			line("map", "var seen = new HashMap<Integer, Integer>();"),
			line("seed", "seen.put(0, 1);   // before any days"),
			line("for", "for (int g : gains) {"),
			line("add", "    sum += g;"),
			line("look", "    count += seen.getOrDefault(sum - k, 0);"),
			line("put", "    seen.merge(sum, 1, Integer::sum);"),
			line("close", "}"),
			slot.optional("p", line("p", ["IO.println(count);", slot.optional("o2", output("3"))])),
		),
		flow: [
			on("earlier").focus("look").cursor("sum - k"),
			on("HashMap").focus("map").cursor("HashMap"),
			on("keys").bright("Integer", { nth: 1 }),
			on("values").bright("Integer", { nth: 2 }),
			on("0").focus("seed").cursor("put(0, 1)"),
			on("stands").cursor("// before any days"),
			on("looks").focus("look").cursor("sum - k"),
			on("adds").cursor("count +="),
			on("records").focus("put").cursor("seen.merge(sum"),
			on("walk").nth(2).slots({ p: "shown", o2: "shown" }).focus("p").sound("success"),
		],
	},
})

const monotonicStack = section("monotonic-stack", {
	transcript: `
		For each day, when is the next warmer temperature? Checking every later day is the slow pair loop again.

		Instead, keep a pile of days waiting for an answer.
		\`20\` waits. \`18\` waits on top. \`19\` is warmer, so \`18\` gets its answer and leaves.
		Then \`25\` answers \`19\` and \`20\` at once.

		The pile gets colder toward the top, always in one direction. That's a **monotonic stack**.
	`,
	code: {
		animation: stack(
			line("a", "int[] temps = { 20, 18, 19, 25, 22 };"),
			line("cmt", "// days still waiting"),
			line("pile", "Deque<Integer> pile = new ArrayDeque<>();"),
			line("for", "for (int i = 0; i < temps.length; i++) {"),
			line("now", "    int now = temps[i];"),
			line("w1", "    while (!pile.isEmpty()"),
			line("w2", "            && temps[pile.peek()] < now) {"),
			line("pop", "        int answered = temps[pile.pop()];"),
			line("print", [
				"        IO.println(answered);",
				slot.optional("o1", output("18")),
				slot.optional("o2", output("19")),
				slot.optional("o3", output("20")),
			]),
			line("cw", "    }"),
			line("push", "    pile.push(i);"),
			line("close", "}"),
		),
		flow: [
			on("temperature").focus("a"),
			on("slow").focus("for"),
			on("pile").nth(1).focus("cmt", "pile").cursor("ArrayDeque"),
			on("20").nth(1).focus("push").cursor("pile.push(i)"),
			on("18").nth(1).cursor("pile.push(i)").sound("pop"),
			on("19").nth(1).focus("now", "w1", "w2").cursor("temps[pile.peek()] < now"),
			on("18").nth(2).slots({ o1: "shown" }).focus("pop", "print").cursor("pile.pop()").sound("pop"),
			on("Then").slots({ o1: "hidden" }).focus("now", "w1", "w2").cursor("temps[pile.peek()] < now"),
			on("19").nth(2).slots({ o2: "shown" }).focus("pop", "print").sound("pop"),
			on("20").nth(2).slots({ o3: "shown" }).focus("pop", "print").sound("pop"),
			on("colder").focus("w1", "w2").cursor("< now"),
			on("monotonic").focus("cmt", "pile").cursor("pile", { nth: 1 }).sound("success"),
		],
	},
})

export default chapter(
	"dsa-patterns",
	"Array and String Patterns",
	[
		group("dsa-pat-pointers", "Two Pointers", [bruteForce, twoPointers, readWrite]),
		group("dsa-pat-windows", "Sliding Windows", [fixedWindow, variableWindow]),
		group("dsa-pat-prefix", "Prefix Sums", [runningTotals, prefixSums, totalDifference, subarraySum]),
		group("dsa-pat-stack", "Monotonic Stack", [monotonicStack]),
	],
	{
		description: "Two pointers, sliding windows, prefix sums and monotonic stacks",
		order: 85,
	},
)

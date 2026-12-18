import { arr, chapter, diagram, group, kv, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const guessing = section("guessing-game", {
	transcript: `
		I'm thinking of a number from 1 to 100. Your best first guess is the middle: \`50\`. Too high, so everything above 50 is out. Half gone in one guess.

		The middle of what's left is \`25\`. Too low. Next is \`37\`. Got it, in 3 guesses.

		Each guess halves what's left, so 1,000,000 numbers take about 20 guesses.
		That growth is \`O(log n)\`, and the trick is **binary search**.
	`,
	code: {
		animation: stack(
			line("init", "int secret = 37, lo = 1, hi = 100;"),
			line("while", "while (true) {"),
			line("mid", "    int mid = (lo + hi) / 2;"),
			line("print", [
				"    IO.println(mid);",
				slot.optional("o1", output("50")),
				slot.optional("o2", output("25")),
				slot.optional("o3", output("37")),
			]),
			line("hit", "    if (mid == secret) break;"),
			line("lo", "    if (mid < secret) lo = mid + 1;"),
			line("hi", "    else hi = mid - 1;"),
			line("close", "}"),
		),
		flow: [
			on("thinking").focus("init").cursor("secret = 37"),
			on("100").focus("init").cursor("lo = 1, hi = 100"),
			on("first").nth(1).focus("mid").cursor("(lo + hi) / 2"),
			on("50").nth(1).slots({ o1: "shown" }).focus("mid", "print"),
			on("everything").focus("hi").cursor("hi = mid - 1").sound("pop"),
			on("Half").focus("init", "hi"),
			on("left").nth(1).slots({ o1: "hidden", o2: "shown" }).focus("mid", "print"),
			on("Too").nth(2).focus("lo").cursor("lo = mid + 1").sound("pop"),
			on("37").slots({ o2: "hidden", o3: "shown" }).focus("print", "hit"),
			on("Got").focus("hit").cursor("break").sound("success"),
			on("halves").focus("mid"),
			on("growth").focus.all(),
			on("binary").focus("mid", "lo", "hi"),
		],
	},
	component: diagram({ a: null }, [
		on("100").state({ a: arr([1, 25, 37, 50, 100], { label: "range", indices: false }) }),
		on("50").state({ a: arr([1, 25, 37, 50, 100], { label: "range", indices: false, tones: { 3: "on" } }) }),
		on("everything").state({
			a: arr([1, 25, 37, 50, 100], { label: "range", indices: false, tones: { 3: "dim", 4: "dim" }, note: "too high" }),
		}),
		on("25").state({
			a: arr([1, 25, 37, 50, 100], { label: "range", indices: false, tones: { 1: "on", 3: "dim", 4: "dim" } }),
		}),
		on("low").state({
			a: arr([1, 25, 37, 50, 100], {
				label: "range",
				indices: false,
				tones: { 0: "dim", 1: "dim", 3: "dim", 4: "dim" },
				note: "too low",
			}),
		}),
		on("37").state({
			a: arr([1, 25, 37, 50, 100], {
				label: "range",
				indices: false,
				tones: { 0: "dim", 1: "dim", 2: "good", 3: "dim", 4: "dim" },
			}),
		}),
		on("guesses").state({
			a: arr([1, 25, 37, 50, 100], {
				label: "range",
				indices: false,
				tones: { 0: "dim", 1: "dim", 2: "good", 3: "dim", 4: "dim" },
				note: "3 guesses",
			}),
		}),
	]),
})

const A = [2, 5, 8, 12, 16, 23, 38]

const classic = section("classic-binary-search", {
	transcript: `
		The same trick finds a value in a sorted array. \`lo\` and \`hi\` mark the part that could still hold it.

		Find \`16\`. The middle is \`12\`, too small, so \`lo\` jumps past it. Next is \`23\`, too big, so \`hi\` drops below it. Then \`16\`: found, at index \`4\`.

		If \`lo\` and \`hi\` cross, it isn't there: \`-1\`.
		This needs **sorted** data, or "too small" tells you nothing.
	`,
	code: {
		animation: stack(
			line("sig", "int search(int[] a, int target) {"),
			line("init", "    int lo = 0, hi = a.length - 1;"),
			line("while", "    while (lo <= hi) {"),
			line("mid", "        int mid = lo + (hi - lo) / 2;"),
			line("hit", "        if (a[mid] == target) return mid;"),
			line("lo", "        if (a[mid] < target) lo = mid + 1;"),
			line("hi", "        else hi = mid - 1;"),
			line("c1", "    }"),
			line("none", "    return -1;"),
			line("c2", "}"),
			line("note", "// sorted"),
			line("decl", "int[] a = { 2, 5, 8, 12, 16, 23, 38 };"),
			slot.optional(
				"p1",
				line("p1", [
					"IO.println(search(a, ",
					slot("t", { found: "16", missing: "7" }),
					"));",
					slot.optional("o1", output("4")),
					slot.optional("o2", output("-1")),
				]),
			),
		),
		base: { t: "found" },
		flow: [
			on("sorted").nth(1).focus("note", "decl").bright("// sorted"),
			on("mark").focus("init").cursor("lo = 0, hi = a.length - 1"),
			on("16").nth(1).slots({ p1: "shown" }).focus("p1", "mid"),
			on("12").focus("lo").cursor("a[mid] < target"),
			on("jumps").focus("lo").cursor("lo = mid + 1").sound("pop"),
			on("big").focus("hi").cursor("hi = mid - 1").sound("pop"),
			on("16").nth(2).focus("hit"),
			on("found").slots({ o1: "shown" }).focus("hit", "p1").cursor("return mid").sound("success"),
			on("cross").focus("while").cursor("lo <= hi"),
			on("-1").slots({ t: "missing", o1: "hidden", o2: "shown" }).focus("none", "p1").cursor("return -1"),
			on("sorted").nth(2).focus("note", "decl").bright("// sorted"),
			on("nothing").focus("lo", "hi"),
		],
	},
	component: diagram({ a: null }, [
		on("sorted").state({ a: arr(A, { label: "a" }) }),
		on("mark").state({ a: arr(A, { label: "a", ptr: { lo: 0, hi: 6 } }) }),
		on("16").state({ a: arr(A, { label: "a", ptr: { lo: 0, hi: 6 }, note: "find 16" }) }),
		on("12").state({ a: arr(A, { label: "a", ptr: { lo: 0, hi: 6 }, tones: { 3: "on" }, note: "find 16" }) }),
		on("jumps").state({
			a: arr(A, {
				label: "a",
				ptr: { lo: 4, hi: 6 },
				tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim" },
				note: "find 16",
			}),
		}),
		on("23").state({
			a: arr(A, {
				label: "a",
				ptr: { lo: 4, hi: 6 },
				tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim", 5: "on" },
				note: "find 16",
			}),
		}),
		on("drops").state({
			a: arr(A, {
				label: "a",
				ptr: { "lo=hi": 4 },
				tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim", 5: "dim", 6: "dim" },
				note: "find 16",
			}),
		}),
		on("16")
			.nth(2)
			.state({
				a: arr(A, {
					label: "a",
					ptr: { "lo=hi": 4 },
					tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim", 4: "on", 5: "dim", 6: "dim" },
					note: "find 16",
				}),
			}),
		on("found").state({
			a: arr(A, {
				label: "a",
				ptr: { "lo=hi": 4 },
				tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim", 4: "good", 5: "dim", 6: "dim" },
				note: "index 4",
			}),
		}),
		on("cross").state({ a: arr(A, { label: "a", ptr: { hi: 1, lo: 2 }, note: "find 7" }) }),
		on("-1").state({ a: arr(A, { label: "a", ptr: { hi: 1, lo: 2 }, note: "7 → -1" }) }),
	]),
})

const LB = [1, 3, 3, 3, 7, 9]

const lowerBound = section("lower-bound", {
	transcript: `
		Where would a new score of \`4\` go, so this sorted list stays sorted?
		At the first spot holding something at least \`4\`. That spot is the **lower bound**.

		The loop changes twice. When \`mid\` is big enough, it might be the answer, so keep it: \`hi = mid\`, not \`mid - 1\`.
		\`hi\` also starts one past the end.

		\`4\` goes in at index \`4\`. \`10\` goes at \`6\`, the very end.
	`,
	code: {
		animation: stack(
			line("sig", "int lowerBound(int[] a, int target) {"),
			line("init", "    int lo = 0, hi = a.length;"),
			line("while", "    while (lo < hi) {"),
			line("mid", "        int mid = lo + (hi - lo) / 2;"),
			line("yes", "        if (a[mid] >= target) hi = mid;"),
			line("no", "        else lo = mid + 1;"),
			line("c1", "    }"),
			line("ret", "    return lo;"),
			line("c2", "}"),
			line("decl", "int[] a = { 1, 3, 3, 3, 7, 9 };"),
			slot.optional("p1", line("p1", ["IO.println(lowerBound(a, 4));", slot.optional("o1", output("4"))])),
			slot.optional("p2", line("p2", ["IO.println(lowerBound(a, 10));", slot.optional("o2", output("6"))])),
		),
		flow: [
			on("score").focus("decl"),
			on("least").focus("yes").cursor("a[mid] >= target"),
			on("lower").focus("sig").cursor("lowerBound"),
			on("changes").focus("while", "yes", "no"),
			on("keep").focus("yes").cursor("hi = mid").sound("pop"),
			on("not").focus("yes").bright("hi = mid"),
			on("past").focus("init").cursor("hi = a.length"),
			on("4").nth(3).slots({ p1: "shown", o1: "shown" }).focus("ret", "p1").cursor("return lo"),
			on("10").slots({ p2: "shown", o2: "shown" }).focus("p2").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("score").state({ a: arr(LB, { label: "a", note: "insert 4" }) }),
		on("least").state({ a: arr(LB, { label: "a", tones: { 4: "on" }, note: "insert 4" }) }),
		on("lower").state({ a: arr(LB, { label: "a", tones: { 4: "good" }, note: "lower bound" }) }),
		on("past").state({ a: arr(LB, { label: "a", ghosts: 1, ptr: { lo: 0, hi: 6 }, tones: { 4: "good" } }) }),
		on("4")
			.nth(3)
			.state({ a: arr(LB, { label: "a", ghosts: 1, tones: { 4: "good" }, note: "4 → idx 4" }) }),
		on("10").state({ a: arr(LB, { label: "a", ghosts: 1, tones: { 6: "good" }, note: "10 → idx 6" }) }),
	]),
})

const S = [1, 1, 3, 3, 3, 7]

const countWithBounds = section("pick-your-search", {
	transcript: `
		How many people scored exactly \`3\`? The list is sorted, so the 3s sit together. You only need where they start and where they stop.

		They start at the lower bound of \`3\`: index \`2\`. They stop just before the lower bound of \`4\`: index \`5\`.

		\`5 - 2\` is \`3\`, so 3 people scored 3. Two quick searches, no counting one by one.
	`,
	code: {
		animation: stack(
			line("note", "// sorted"),
			line("a", "int[] scores = { 1, 1, 3, 3, 3, 7 };"),
			line("start", "int start = lowerBound(scores, 3);"),
			line("stop", "int stop = lowerBound(scores, 4);"),
			slot.optional("p1", line("p1", ["IO.println(start);", slot.optional("o1", output("2"))])),
			slot.optional("p2", line("p2", ["IO.println(stop);", slot.optional("o2", output("5"))])),
			slot.optional("p3", line("p3", ["IO.println(stop - start);", slot.optional("o3", output("3"))])),
		),
		flow: [
			on("scored").nth(1).focus("a"),
			on("sorted").focus("note", "a").bright("// sorted"),
			on("together").focus("a").bright("3, 3, 3"),
			on("lower").nth(1).focus("start").cursor("lowerBound(scores, 3)"),
			on("2").slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("before").focus("stop").cursor("lowerBound(scores, 4)"),
			on("5").slots({ p2: "shown", o2: "shown" }).focus("p2"),
			on("5 - 2").slots({ p3: "shown" }).focus("p3").cursor("stop - start"),
			on("people").nth(2).slots({ o3: "shown" }).focus("p3").sound("success"),
			on("counting").focus.all(),
		],
	},
	component: diagram({ a: null }, [
		on("scored").state({ a: arr(S, { label: "scores" }) }),
		on("together").state({ a: arr(S, { label: "scores", span: [2, 4] }) }),
		on("2").state({ a: arr(S, { label: "scores", span: [2, 4], ptr: { start: 2 } }) }),
		on("5").state({ a: arr(S, { label: "scores", span: [2, 4], ptr: { start: 2, stop: 5 } }) }),
		on("5 - 2").state({
			a: arr(S, {
				label: "scores",
				span: [2, 4],
				ptr: { start: 2, stop: 5 },
				tones: { 2: "good", 3: "good", 4: "good" },
				note: "5 - 2 = 3",
			}),
		}),
	]),
})

const P = [3, 6, 7, 11]

const canFinish = section("can-finish-check", {
	since: { version: 18, feature: "Math.ceilDiv" },
	transcript: `
		Binary search can even find answers that aren't stored anywhere.

		A monkey has 8 hours to eat 4 piles of bananas. Each hour it eats up to its speed from one pile. What's the slowest speed that works?

		First, write a **check**. At speed \`4\`, a pile of \`7\` takes 2 hours, because leftovers cost a whole hour.
		Add every pile: \`8\` hours, just in time. At speed \`3\`, it's \`10\`. Hungry monkey.
	`,
	code: {
		animation: stack(
			line("sig", "int hoursNeeded(int[] piles, int speed) {"),
			line("init", "    int hours = 0;"),
			line("loop", "    for (int p : piles)"),
			line("add", "        hours += Math.ceilDiv(p, speed);"),
			line("ret", "    return hours;"),
			line("close", "}"),
			line("piles", "int[] piles = { 3, 6, 7, 11 };"),
			slot.optional("p4", line("p4", ["IO.println(hoursNeeded(piles, 4));", slot.optional("o1", output("8"))])),
			slot.optional("p3", line("p3", ["IO.println(hoursNeeded(piles, 3));", slot.optional("o2", output("10"))])),
		),
		flow: [
			on("anywhere").focus.all(),
			on("monkey").nth(1).focus("piles"),
			on("speed").nth(1).focus("sig").cursor("speed", { nth: 1 }),
			on("check").focus("sig", "init", "loop", "add", "ret", "close"),
			on("7").focus("loop", "add").cursor("Math.ceilDiv(p, speed)"),
			on("leftovers").focus("add").bright("ceilDiv"),
			on("Add").focus("loop", "add").bright("hours +="),
			on("8").nth(2).slots({ p4: "shown", o1: "shown" }).focus("p4").sound("pop"),
			on("At").nth(2).slots({ p3: "shown" }).focus("p3"),
			on("10").slots({ o2: "shown" }).focus("p3").sound("sad"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("monkey").state({ a: arr(P, { label: "piles", note: "8 hours" }) }),
		on("4")
			.nth(2)
			.state({ a: arr(P, { label: "piles", note: "speed 4" }) }),
		on("7").state({ a: arr(P, { label: "piles", tones: { 2: "on" }, note: "speed 4" }) }),
		on("2").state({ b: arr([null, null, 2, null], { label: "hours" }) }),
		on("Add").state({
			a: arr(P, { label: "piles", note: "speed 4" }),
			b: arr([1, 2, 2, 3], { label: "hours" }),
		}),
		on("8")
			.nth(2)
			.state({
				b: arr([1, 2, 2, 3], {
					label: "hours",
					tones: { 0: "good", 1: "good", 2: "good", 3: "good" },
					note: "8: in time",
				}),
			}),
		on("At")
			.nth(2)
			.state({
				a: arr(P, { label: "piles", note: "speed 3" }),
				b: arr([1, 2, 3, 4], { label: "hours" }),
			}),
		on("10").state({
			b: arr([1, 2, 3, 4], { label: "hours", tones: { 0: "bad", 1: "bad", 2: "bad", 3: "bad" }, note: "10: too late" }),
		}),
	]),
})

const SP = [1, "…", 3, 4, 5, 6, "…", 11]
const ALL_SLOW_FAST = { 0: "bad", 1: "bad", 2: "bad", 3: "good", 4: "good", 5: "good", 6: "good", 7: "good" } as const

const onTheAnswer = section("search-the-answer", {
	transcript: `
		If a speed works, every faster speed works too: too slow, too slow, works, works, works.
		You want the first that works. That's a **lower bound** search over speeds.

		Speeds run from \`1\` to \`11\`, the biggest pile.
		Try \`6\`: works, so \`hi\` drops to \`6\`. \`3\` is too slow, so \`lo\` jumps to \`4\`.
		\`5\` works. \`4\` works. \`lo\` meets \`hi\`, and the answer is \`4\`.
	`,
	code: {
		animation: stack(
			line("sig", "int minSpeed(int[] piles, int hours) {"),
			line("init", "    int lo = 1, hi = 0;"),
			line("for", "    for (int p : piles)"),
			line("max", "        hi = Math.max(hi, p);"),
			line("while", "    while (lo < hi) {"),
			line("mid", "        int mid = lo + (hi - lo) / 2;"),
			line("print", [
				"        IO.println(mid);",
				slot.optional("o1", output("6")),
				slot.optional("o2", output("3")),
				slot.optional("o3", output("5")),
				slot.optional("o4", output("4")),
			]),
			line("need", "        int need = hoursNeeded(piles, mid);"),
			line("yes", "        if (need <= hours) hi = mid;"),
			line("no", "        else lo = mid + 1;"),
			line("c1", "    }"),
			line("ret", "    return lo;"),
			line("c2", "}"),
			slot.optional("p", line("p", ["IO.println(minSpeed(piles, 8));", slot.optional("out", output("4"))])),
		),
		flow: [
			on("speed").nth(1).focus("need", "yes").cursor("need <= hours"),
			on("works").nth(2).focus("yes").cursor("hi = mid"),
			on("first").focus("while", "need", "yes", "no"),
			on("lower").focus("while").cursor("lo < hi"),
			on("Speeds").nth(2).focus("init", "for", "max").cursor("lo = 1"),
			on("11").focus("max").cursor("Math.max(hi, p)"),
			on("Try").slots({ p: "shown", o1: "shown" }).focus("mid", "print"),
			on("works").nth(7).focus("need", "yes").cursor("hi = mid").sound("pop"),
			on("3").slots({ o1: "hidden", o2: "shown" }).focus("print", "no").cursor("lo = mid + 1").sound("pop"),
			on("5").slots({ o2: "hidden", o3: "shown" }).focus("print", "yes").sound("pop"),
			on("4").nth(2).slots({ o3: "hidden", o4: "shown" }).focus("print", "yes").sound("pop"),
			on("lo").nth(2).focus("while", "ret").cursor("return lo"),
			on("answer").slots({ out: "shown" }).focus("ret", "p").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("speed").state({ a: arr(SP, { label: "speed", indices: false }) }),
		on("slow")
			.nth(2)
			.state({ a: arr(SP, { label: "speed", indices: false, tones: { 0: "bad", 1: "bad", 2: "bad" } }) }),
		on("works")
			.nth(3)
			.state({ a: arr(SP, { label: "speed", indices: false, tones: ALL_SLOW_FAST }) }),
		on("first").state({ a: arr(SP, { label: "speed", indices: false, tones: { ...ALL_SLOW_FAST, 3: "pick" } }) }),
		on("Speeds")
			.nth(2)
			.state({ a: arr(SP, { label: "speed", indices: false }) }),
		on("11").state({ a: arr(SP, { label: "speed", indices: false, ptr: { lo: 0, hi: 7 } }) }),
		on("Try").state({ a: arr(SP, { label: "speed", indices: false, ptr: { lo: 0, hi: 7 }, tones: { 5: "on" } }) }),
		on("drops").state({
			a: arr(SP, { label: "speed", indices: false, ptr: { lo: 0, hi: 5 }, tones: { 6: "dim", 7: "dim" } }),
		}),
		on("3").state({
			a: arr(SP, { label: "speed", indices: false, ptr: { lo: 0, hi: 5 }, tones: { 2: "on", 6: "dim", 7: "dim" } }),
		}),
		on("jumps").state({
			a: arr(SP, {
				label: "speed",
				indices: false,
				ptr: { lo: 3, hi: 5 },
				tones: { 0: "dim", 1: "dim", 2: "dim", 6: "dim", 7: "dim" },
			}),
		}),
		on("5").state({
			a: arr(SP, {
				label: "speed",
				indices: false,
				ptr: { lo: 3, hi: 5 },
				tones: { 0: "dim", 1: "dim", 2: "dim", 4: "on", 6: "dim", 7: "dim" },
			}),
		}),
		on("4")
			.nth(2)
			.state({
				a: arr(SP, {
					label: "speed",
					indices: false,
					ptr: { lo: 3, hi: 4 },
					tones: { 0: "dim", 1: "dim", 2: "dim", 3: "on", 5: "dim", 6: "dim", 7: "dim" },
				}),
			}),
		on("lo")
			.nth(2)
			.state({
				a: arr(SP, {
					label: "speed",
					indices: false,
					ptr: { "lo=hi": 3 },
					tones: { 0: "dim", 1: "dim", 2: "dim", 4: "dim", 5: "dim", 6: "dim", 7: "dim" },
				}),
			}),
		on("answer").state({
			a: arr(SP, {
				label: "speed",
				indices: false,
				ptr: { "lo=hi": 3 },
				tones: { 0: "dim", 1: "dim", 2: "dim", 3: "good", 4: "dim", 5: "dim", 6: "dim", 7: "dim" },
			}),
		}),
	]),
})

const PR = [3, 8, 4, 5]

const hashLookups = section("hash-lookups", {
	transcript: `
		Back to two prices that hit a budget. This time the list isn't sorted, and the slow way checks every pair.

		The better way walks once, with a **HashMap** of the prices you've passed and their positions. Each new price asks: have I seen my partner?

		With a budget of \`9\`, \`3\` looks for \`6\`: not yet. \`8\` looks for \`1\`. \`4\` looks for \`5\`.
		Then \`5\` finds \`4\` at index \`2\`. One walk.
	`,
	code: {
		animation: stack(
			line("sig", "int[] twoSum(int[] p, int budget) {"),
			slot.optional(
				"map",
				stack(line("map", "    Map<Integer, Integer> seen ="), line("map2", "        new HashMap<>();")),
			),
			line("for", "    for (int i = 0; i < p.length; i++) {"),
			slot.optional(
				"slow",
				stack(
					line("inner", "        for (int j = 0; j < i; j++)"),
					line("check", "            if (p[i] + p[j] == budget)"),
					line("ret", "                return new int[] { j, i };"),
				),
			),
			slot.optional("get", line("get", "        Integer j = seen.get(budget - p[i]);")),
			slot.optional(
				"hit",
				stack(line("hit", "        if (j != null)"), line("found", "            return new int[] { j, i };")),
			),
			slot.optional("put", line("put", "        seen.put(p[i], i);")),
			line("c1", "    }"),
			line("none", "    return new int[0];"),
			line("c2", "}"),
			line("nums", "int[] prices = { 3, 8, 4, 5 };"),
			slot.optional("call", line("call", "int[] ans = twoSum(prices, 9);")),
			slot.optional("p", line("p", ["IO.println(Arrays.toString(ans));", slot.optional("out", output("[2, 3]"))])),
		),
		base: { slow: "shown" },
		flow: [
			on("budget").nth(1).focus("sig", "nums"),
			on("sorted").focus("nums").bright("3, 8, 4, 5"),
			on("slow").focus("inner").squiggle("for (int j = 0; j < i; j++)", { color: "red" }).sound("derp"),
			on("walks").slots({ slow: "hidden" }).focus("for").sound("whoosh"),
			on("HashMap").slots({ map: "shown" }).focus("map", "map2"),
			on("passed").slots({ put: "shown" }).focus("put").cursor("seen.put(p[i], i)"),
			on("partner").slots({ get: "shown" }).focus("get").cursor("seen.get(budget - p[i])"),
			on("budget").nth(2).slots({ call: "shown" }).focus("nums", "call"),
			on("3").focus("get").cursor("budget - p[i]"),
			on("not").slots({ hit: "shown" }).focus("hit"),
			on("8").focus("put").cursor("seen.put(p[i], i)"),
			on("finds").focus("hit", "found").cursor("return new int[] { j, i }"),
			on("walk").nth(2).slots({ p: "shown", out: "shown" }).focus("call", "p").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("budget").state({ a: arr(PR, { label: "prices" }) }),
		on("budget")
			.nth(2)
			.state({ a: arr(PR, { label: "prices", note: "budget 9" }) }),
		on("3").state({ a: arr(PR, { label: "prices", tones: { 0: "on" }, note: "need 6" }) }),
		on("not").state({ b: kv([[3, 0]], { label: "seen" }) }),
		on("8").state({ a: arr(PR, { label: "prices", tones: { 1: "on" }, note: "need 1" }) }),
		on("4").state({
			a: arr(PR, { label: "prices", tones: { 2: "on" }, note: "need 5" }),
			b: kv(
				[
					[3, 0],
					[8, 1],
				],
				{ label: "seen" },
			),
		}),
		on("Then").state({
			a: arr(PR, { label: "prices", tones: { 3: "on" }, note: "need 4" }),
			b: kv(
				[
					[3, 0],
					[8, 1],
					[4, 2],
				],
				{ label: "seen" },
			),
		}),
		on("finds").state({
			a: arr(PR, { label: "prices", tones: { 2: "good", 3: "good" }, note: "[2, 3]" }),
			b: kv(
				[
					[3, 0],
					[8, 1],
					[4, 2],
				],
				{ label: "seen", tones: { 4: "good" } },
			),
		}),
	]),
})

const T = [4, 1, 2, 1, 4]

const seenSet = section("seen-set", {
	transcript: `
		You're checking tickets at a door. Did anyone use the same ticket twice? You only need yes or no: have I seen this one before?

		A **HashSet** has a handy trick. \`add\` returns \`true\` when the value is new, and \`false\` when it was already there.
		\`7\`: \`true\`. \`7\` again: \`false\`.

		One call checks and remembers. Every \`false\` is a repeat: \`[1, 4]\`. Busted.
	`,
	code: {
		animation: stack(
			line("set", "Set<Integer> seen = new HashSet<>();"),
			slot.optional("a1", line("a1", ["IO.println(seen.add(7));", slot.optional("o1", output("true"))])),
			slot.optional("a2", line("a2", ["IO.println(seen.add(7));", slot.optional("o2", output("false"))])),
			line("ids", "int[] tickets = { 4, 1, 2, 1, 4 };"),
			line("rep", "List<Integer> repeats = new ArrayList<>();"),
			line("for", "for (int t : tickets)"),
			line("add", "    if (!seen.add(t)) repeats.add(t);"),
			slot.optional("p", line("p", ["IO.println(repeats);", slot.optional("out", output("[1, 4]"))])),
		),
		flow: [
			on("twice").focus("ids"),
			on("before").focus("set"),
			on("HashSet").focus("set").cursor("HashSet"),
			on("returns").slots({ a1: "shown" }).focus("a1").cursor("seen.add(7)"),
			on("7").nth(1).slots({ o1: "shown" }).focus("a1"),
			on("7").nth(2).slots({ a2: "shown" }).focus("a2"),
			on("false").nth(2).slots({ o2: "shown" }).focus("a2").sound("pop"),
			on("remembers").focus("add").cursor("!seen.add(t)"),
			on("repeat").nth(1).focus("add").bright("repeats.add(t)"),
			on("[1, 4]").slots({ p: "shown", out: "shown" }).focus("p").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("twice").state({ a: arr(T, { label: "tickets" }) }),
		on("7").state({ b: arr([7], { label: "seen", indices: false, tones: { 0: "good" }, note: "true" }) }),
		on("7")
			.nth(2)
			.state({ b: arr([7], { label: "seen", indices: false, tones: { 0: "on" } }) }),
		on("false")
			.nth(2)
			.state({ b: arr([7], { label: "seen", indices: false, tones: { 0: "bad" }, note: "false" }) }),
		on("remembers").state({ b: arr([7, 4, 1, 2], { label: "seen", indices: false }) }),
		on("repeat").state({ a: arr(T, { label: "tickets", tones: { 3: "bad", 4: "bad" } }) }),
	]),
})

const priorityQueue = section("priority-queue", {
	transcript: `
		At a hospital, the most urgent patient goes first, not whoever arrived first. Java's **PriorityQueue** works like that.

		Call \`offer\` with \`5\`, \`1\` and \`9\`. \`poll\` takes out the smallest: \`1\`. \`poll\` again: \`5\`. By default, smaller means more urgent.
		\`peek\` looks without removing: \`9\`.

		Inside is a **heap**. All you need to know: the smallest is always ready at the front, and adding or removing stays fast, even with millions.
	`,
	code: {
		animation: stack(
			line("decl", "var queue = new PriorityQueue<Integer>();"),
			line("o5", "queue.offer(5);"),
			line("o1", "queue.offer(1);"),
			line("o9", "queue.offer(9);"),
			slot.optional("p1", line("p1", ["IO.println(queue.poll());", slot.optional("r1", output("1"))])),
			slot.optional("p2", line("p2", ["IO.println(queue.poll());", slot.optional("r2", output("5"))])),
			slot.optional("pk", line("pk", ["IO.println(queue.peek());", slot.optional("r3", output("9"))])),
		),
		flow: [
			on("urgent").nth(1).focus("decl"),
			on("PriorityQueue").focus("decl").cursor("PriorityQueue"),
			on("offer").focus("o5", "o1", "o9").cursor("offer", { nth: 1 }),
			on("poll").nth(1).slots({ p1: "shown" }).focus("p1").cursor("poll"),
			on("1").nth(2).slots({ r1: "shown" }).focus("p1").sound("pop"),
			on("again").slots({ p2: "shown", r2: "shown" }).focus("p2").sound("pop"),
			on("smaller").focus("p1", "p2"),
			on("peek").slots({ pk: "shown" }).focus("pk").cursor("peek"),
			on("9").nth(2).slots({ r3: "shown" }).focus("pk"),
			on("heap").focus.all(),
			on("ready").focus("p1", "pk"),
		],
	},
	component: diagram({ a: null }, [
		on("5").state({ a: arr([5], { label: "queue", indices: false }) }),
		on("9").state({ a: arr([1, 5, 9], { label: "queue", indices: false }) }),
		on("smallest").state({ a: arr([1, 5, 9], { label: "queue", indices: false, tones: { 0: "on" } }) }),
		on("1")
			.nth(2)
			.state({ a: arr([5, 9], { label: "queue", indices: false, note: "took 1" }) }),
		on("5")
			.nth(2)
			.state({ a: arr([9], { label: "queue", indices: false, note: "took 5" }) }),
		on("peek").state({ a: arr([9], { label: "queue", indices: false, tones: { 0: "on" } }) }),
		on("9")
			.nth(2)
			.state({ a: arr([9], { label: "queue", indices: false, tones: { 0: "good" }, note: "still there" }) }),
	]),
})

const K = [5, 1, 9, 3, 7, 2, 8]

const topK = section("top-k", {
	transcript: `
		Find the 3 highest scores in a long list. You could sort everything, but you only care about 3.

		Keep a PriorityQueue that holds at most 3. Call \`offer\` for each score. When a fourth sneaks in, \`poll\` kicks out the smallest.

		It ends with \`9\`, \`8\` and \`7\`, and \`peek\` shows \`7\`.
		The queue doesn't print in order, so copy it to a list and sort that, biggest first.
	`,
	code: {
		animation: stack(
			line("nums", "int[] scores = { 5, 1, 9, 3, 7, 2, 8 };"),
			line("k", "int k = 3;"),
			line("heap", "var best = new PriorityQueue<Integer>();"),
			line("for", "for (int s : scores) {"),
			line("offer", "    best.offer(s);"),
			line("poll", "    if (best.size() > k) best.poll();"),
			line("close", "}"),
			slot.optional("peek", line("peek", ["IO.println(best.peek());", slot.optional("o1", output("7"))])),
			slot.optional("top", line("top", "List<Integer> top = new ArrayList<>(best);")),
			slot.optional("sort", line("sort", "top.sort(Comparator.reverseOrder());")),
			slot.optional("p", line("p", ["IO.println(top);", slot.optional("o2", output("[9, 8, 7]"))])),
		),
		flow: [
			on("highest").nth(1).focus("nums", "k"),
			on("sort").nth(1).focus("nums"),
			on("PriorityQueue").focus("heap"),
			on("most").focus("k", "poll").bright("best.size() > k"),
			on("offer").focus("for", "offer").cursor("best.offer(s)"),
			on("fourth").focus("poll").cursor("best.size() > k"),
			on("kicks").focus("poll").cursor("best.poll()").sound("pop"),
			on("ends").focus("heap"),
			on("peek").slots({ peek: "shown", o1: "shown" }).focus("peek").sound("success"),
			on("copy").slots({ top: "shown" }).focus("top"),
			on("sort").nth(2).slots({ sort: "shown" }).focus("sort"),
			on("biggest").slots({ p: "shown", o2: "shown" }).focus("sort", "p").bright("reverseOrder()"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("highest").state({ a: arr(K, { label: "scores" }) }),
		on("most").state({ b: arr([], { label: "best", indices: false, ghosts: 3 }) }),
		on("offer").state({
			a: arr(K, { label: "scores", tones: { 0: "on", 1: "on", 2: "on" } }),
			b: arr([1, 5, 9], { label: "best", indices: false }),
		}),
		on("fourth").state({
			a: arr(K, { label: "scores", tones: { 0: "dim", 1: "dim", 2: "dim", 3: "on" } }),
			b: arr([1, 3, 5, 9], { label: "best", indices: false, note: "4 > k" }),
		}),
		on("kicks").state({ b: arr([1, 3, 5, 9], { label: "best", indices: false, tones: { 0: "bad" }, note: "4 > k" }) }),
		on("smallest").state({ b: arr([3, 5, 9], { label: "best", indices: false }) }),
		on("ends").state({
			a: arr(K, { label: "scores", tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim", 4: "dim", 5: "dim", 6: "dim" } }),
			b: arr([7, 8, 9], { label: "best", indices: false }),
		}),
		on("peek").state({ b: arr([7, 8, 9], { label: "best", indices: false, tones: { 0: "good" }, note: "peek 7" }) }),
		on("biggest").state({
			c: arr([9, 8, 7], { label: "top", indices: false, tones: { 0: "good", 1: "good", 2: "good" } }),
		}),
	]),
})

export default chapter(
	"dsa-search",
	"Binary Search and Hashing Patterns",
	[
		group("dsa-search-binary", "Binary Search", [guessing, classic, lowerBound, countWithBounds]),
		group("dsa-search-answer", "Searching for an Answer", [canFinish, onTheAnswer]),
		group("dsa-search-hashing", "Hashing", [hashLookups, seenSet]),
		group("dsa-search-heaps", "Top K", [priorityQueue, topK]),
	],
	{
		description: "Binary search, searching the answer, hash lookups and top k",
		order: 86,
	},
)

import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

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
			on("guess").nth(1).focus("init").cursor("lo = 1"),
			on("middle").nth(1).focus("mid").cursor("(lo + hi) / 2"),
			on("50").slots({ o1: "shown" }).focus("mid", "print"),
			on("high").focus("hi").cursor("hi = mid - 1").sound("pop"),
			on("Half").focus("init", "hi"),
			on("25").slots({ o1: "hidden", o2: "shown" }).focus("mid", "print"),
			on("low").focus("lo").cursor("lo = mid + 1").sound("pop"),
			on("37").slots({ o2: "hidden", o3: "shown" }).focus("print", "hit").cursor("break"),
			on("Got").sound("success"),
			on("halves").focus("mid"),
			on("growth").focus.all(),
			on("binary").focus("mid", "lo", "hi"),
		],
	},
})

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
			line("decl", "int[] a = { 2, 5, 8, 12, 16, 23, 38 };   // sorted"),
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
			on("sorted").nth(1).focus("decl").bright("// sorted"),
			on("mark").focus("init").cursor("lo = 0"),
			on("16").nth(1).slots({ p1: "shown" }).focus("p1", "mid"),
			on("12").focus("lo").cursor("a[mid] < target"),
			on("jumps").cursor("lo = mid + 1").sound("pop"),
			on("big").focus("hi").cursor("else"),
			on("drops").cursor("hi = mid - 1").sound("pop"),
			on("16").nth(2).focus("hit").cursor("a[mid] == target"),
			on("found").slots({ o1: "shown" }).focus("hit", "p1").cursor("return mid").sound("success"),
			on("cross").focus("while").cursor("lo <= hi"),
			on("-1").slots({ t: "missing", o1: "hidden", o2: "shown" }).focus("none", "p1").cursor("return -1"),
			on("sorted").nth(2).focus("decl").bright("// sorted"),
			on("nothing").focus("lo", "hi"),
		],
	},
})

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
			line("init", "    int lo = 0, hi = a.length;   // past the end"),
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
			on("not").bright("hi = mid"),
			on("past").focus("init").cursor("hi = a.length"),
			on("4").nth(3).slots({ p1: "shown", o1: "shown" }).focus("ret", "p1").cursor("return lo"),
			on("10").slots({ p2: "shown", o2: "shown" }).focus("p2").sound("success"),
		],
	},
})

const countWithBounds = section("pick-your-search", {
	transcript: `
		How many people scored exactly \`3\`? The list is sorted, so the 3s sit together. You only need where they start and where they stop.

		They start at the lower bound of \`3\`: index \`2\`. They stop just before the lower bound of \`4\`: index \`5\`.

		\`5 - 2\` is \`3\`, so 3 people scored 3. Two quick searches, no counting one by one.
	`,
	code: {
		animation: stack(
			line("a", "int[] scores = { 1, 1, 3, 3, 3, 7 };   // sorted"),
			line("start", "int start = lowerBound(scores, 3);"),
			line("stop", "int stop = lowerBound(scores, 4);"),
			slot.optional("p1", line("p1", ["IO.println(start);", slot.optional("o1", output("2"))])),
			slot.optional("p2", line("p2", ["IO.println(stop);", slot.optional("o2", output("5"))])),
			slot.optional("p3", line("p3", ["IO.println(stop - start);", slot.optional("o3", output("3"))])),
		),
		flow: [
			on("scored").nth(1).focus("a"),
			on("together").bright("3, 3, 3"),
			on("lower").nth(1).focus("start").cursor("lowerBound(scores, 3)"),
			on("2").slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("stop").nth(2).focus("stop").cursor("lowerBound(scores, 4)"),
			on("5").slots({ p2: "shown", o2: "shown" }).focus("p2"),
			on("5 - 2").slots({ p3: "shown" }).focus("p3").cursor("stop - start"),
			on("people").nth(2).slots({ o3: "shown" }).sound("success"),
			on("counting").focus.all(),
		],
	},
})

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
			line("loop", "    for (int p : piles) hours += Math.ceilDiv(p, speed);"),
			line("ret", "    return hours;"),
			line("close", "}"),
			line("piles", "int[] piles = { 3, 6, 7, 11 };"),
			slot.optional("p4", line("p4", ["IO.println(hoursNeeded(piles, 4));", slot.optional("o1", output("8"))])),
			slot.optional("p3", line("p3", ["IO.println(hoursNeeded(piles, 3));", slot.optional("o2", output("10"))])),
		),
		flow: [
			on("anywhere").focus.all(),
			on("monkey").nth(1).focus("piles"),
			on("speed").nth(1).cursor("speed", { nth: 1 }),
			on("slowest").focus("piles"),
			on("check").focus("sig", "init", "loop", "ret", "close"),
			on("7").focus("loop").cursor("Math.ceilDiv(p, speed)"),
			on("leftovers").bright("ceilDiv"),
			on("Add").focus("loop").cursor("hours +="),
			on("8").nth(2).slots({ p4: "shown", o1: "shown" }).focus("p4").sound("pop"),
			on("10").slots({ p3: "shown", o2: "shown" }).focus("p3"),
			on("hungry").sound("sad"),
		],
	},
})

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
			line("max", "    for (int p : piles) hi = Math.max(hi, p);"),
			line("while", "    while (lo < hi) {"),
			line("mid", "        int mid = lo + (hi - lo) / 2;"),
			line("print", [
				"        IO.println(mid);",
				slot.optional("o1", output("6")),
				slot.optional("o2", output("3")),
				slot.optional("o3", output("5")),
				slot.optional("o4", output("4")),
			]),
			line("yes", "        if (hoursNeeded(piles, mid) <= hours) hi = mid;"),
			line("no", "        else lo = mid + 1;"),
			line("c1", "    }"),
			line("ret", "    return lo;"),
			line("c2", "}"),
			slot.optional("p", line("p", ["IO.println(minSpeed(piles, 8));", slot.optional("out", output("4"))])),
		),
		flow: [
			on("speed").nth(1).focus("yes").cursor("hoursNeeded(piles, mid) <= hours"),
			on("faster").nth(1).cursor("hi = mid"),
			on("first").focus("while", "yes", "no"),
			on("lower").cursor("lo < hi"),
			on("Speeds").nth(2).focus("init", "max").cursor("lo = 1"),
			on("biggest").cursor("Math.max(hi, p)"),
			on("6").nth(1).slots({ p: "shown", o1: "shown" }).focus("mid", "print"),
			on("works").nth(7).focus("yes").cursor("hi = mid").sound("pop"),
			on("3").slots({ o1: "hidden", o2: "shown" }).focus("print", "no").cursor("lo = mid + 1").sound("pop"),
			on("5").slots({ o2: "hidden", o3: "shown" }).focus("print", "yes").cursor("hi = mid").sound("pop"),
			on("4").nth(2).slots({ o3: "hidden", o4: "shown" }).focus("print", "yes").sound("pop"),
			on("meets").focus("while", "ret").cursor("return lo"),
			on("answer").slots({ out: "shown" }).focus("ret", "p").sound("success"),
		],
	},
})

const hashLookups = section("hash-lookups", {
	transcript: `
		Back to two prices that hit a budget. This time the list isn't sorted, and the slow way checks every pair.

		The better way walks once, with a **HashMap** of the prices you've passed and their positions. Each new price asks: have I seen my partner?

		With a budget of \`9\`, \`3\` looks for \`6\`: not yet. \`8\` looks for \`1\`. \`4\` looks for \`5\`.
		Then \`5\` finds \`4\` at index \`2\`. One walk.
	`,
	code: {
		animation: stack(
			line("sig", "int[] twoSum(int[] prices, int budget) {"),
			slot.optional("map", line("map", "    Map<Integer, Integer> indexOf = new HashMap<>();")),
			line("for", "    for (int i = 0; i < prices.length; i++) {"),
			slot("body", {
				slow: stack(
					line("inner", "        for (int j = 0; j < i; j++)"),
					line("check", "            if (prices[i] + prices[j] == budget)"),
					line("ret", "                return new int[] { j, i };"),
				),
				fast: stack(
					line("get", "        Integer j = indexOf.get(budget - prices[i]);"),
					line("hit", "        if (j != null) return new int[] { j, i };"),
					line("put", "        indexOf.put(prices[i], i);"),
				),
			}),
			line("c1", "    }"),
			line("none", "    return new int[0];"),
			line("c2", "}"),
			line("nums", "int[] prices = { 3, 8, 4, 5 };"),
			slot.optional(
				"p",
				line("p", ["IO.println(Arrays.toString(twoSum(prices, 9)));", slot.optional("out", output("[2, 3]"))]),
			),
		),
		flow: [
			on("budget").nth(1).focus("sig", "nums"),
			on("sorted").bright("3, 8, 4, 5"),
			on("slow").focus("inner").squiggle("for (int j = 0; j < i; j++)", { color: "red" }).sound("derp"),
			on("better").slots({ body: "fast", map: "shown" }).focus("map", "get", "hit", "put").sound("whoosh"),
			on("passed").focus("put").cursor("indexOf.put(prices[i], i)"),
			on("partner").focus("get").cursor("indexOf.get(budget - prices[i])"),
			on("9").focus("nums"),
			on("3").focus("get", "put").cursor("indexOf.put(prices[i], i)"),
			on("8").cursor("indexOf.put(prices[i], i)"),
			on("Then").nth(1).focus("get").cursor("budget - prices[i]"),
			on("index").focus("hit").cursor("j != null"),
			on("walk").nth(2).slots({ p: "shown", out: "shown" }).focus("hit", "p").sound("success"),
		],
	},
})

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
			on("HashSet").cursor("HashSet"),
			on("returns").slots({ a1: "shown", a2: "shown" }).focus("a1", "a2").cursor("add", { nth: 1 }),
			on("true").nth(2).slots({ o1: "shown" }).focus("a1"),
			on("false").nth(2).slots({ o2: "shown" }).focus("a2").sound("pop"),
			on("remembers").focus("add").cursor("!seen.add(t)"),
			on("repeat").nth(1).bright("repeats.add(t)"),
			on("[1, 4]").slots({ p: "shown", out: "shown" }).focus("for", "add", "p"),
			on("Busted").sound("success"),
		],
	},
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
			line("decl", "PriorityQueue<Integer> queue = new PriorityQueue<>();"),
			line("o5", "queue.offer(5);"),
			line("o1", "queue.offer(1);"),
			line("o9", "queue.offer(9);"),
			slot.optional("p1", line("p1", ["IO.println(queue.poll());", slot.optional("r1", output("1"))])),
			slot.optional("p2", line("p2", ["IO.println(queue.poll());", slot.optional("r2", output("5"))])),
			slot.optional("pk", line("pk", ["IO.println(queue.peek());", slot.optional("r3", output("9"))])),
		),
		flow: [
			on("hospital").focus("decl"),
			on("urgent").nth(1).focus("decl"),
			on("PriorityQueue").cursor("PriorityQueue", { nth: 1 }),
			on("offer").focus("o5", "o1", "o9").cursor("offer", { nth: 1 }),
			on("poll").nth(1).slots({ p1: "shown" }).focus("p1").cursor("poll"),
			on("1").nth(2).slots({ r1: "shown" }).sound("pop"),
			on("poll").nth(2).slots({ p2: "shown" }).focus("p2"),
			on("5").nth(2).slots({ r2: "shown" }).sound("pop"),
			on("smaller").focus("p1", "p2"),
			on("peek").slots({ pk: "shown" }).focus("pk").cursor("peek"),
			on("9").nth(2).slots({ r3: "shown" }),
			on("heap").focus.all(),
			on("ready").focus("p1", "pk"),
		],
	},
})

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
			line("heap", "PriorityQueue<Integer> best = new PriorityQueue<>();"),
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
			on("most").focus("heap", "poll").cursor("best.size() > k"),
			on("offer").focus("for", "offer").cursor("best.offer(s)"),
			on("fourth").focus("poll").cursor("best.size() > k"),
			on("poll").cursor("best.poll()").sound("pop"),
			on("ends").focus("heap"),
			on("peek").slots({ peek: "shown", o1: "shown" }).focus("peek").sound("success"),
			on("copy").slots({ top: "shown" }).focus("top"),
			on("biggest")
				.slots({ sort: "shown", p: "shown", o2: "shown" })
				.focus("sort", "p")
				.cursor("Comparator.reverseOrder()"),
		],
	},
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

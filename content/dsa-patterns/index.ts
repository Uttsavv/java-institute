import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const twoPointers = section("two-pointers", {
	transcript: `
		Reach for **two pointers** when the input is sorted and the problem asks about a pair,
		like two numbers that add up to a target.

		Put one pointer at the left end and one at the right end. Look at the two values together.
		If their total is too small, the only way to grow it is to move the left pointer inward.
		If it's too big, move the right pointer inward instead. When it matches, stop.

		Every step rules out one element for good, so the pointers meet after at most n steps.
		That's O of n time and O of one extra space, instead of O of n squared for trying every pair.
		Here they stop at indexes two and three: four plus six is ten.
	`,
	code: {
		animation: stack(
			line("decl", "int[] a = { 1, 3, 4, 6, 8, 11 };   // sorted"),
			line("tgt", "int target = 10;"),
			line("init", "int lo = 0, hi = a.length - 1;"),
			line("while", "while (lo < hi) {"),
			line("sum", "    int sum = a[lo] + a[hi];"),
			line("hit", "    if (sum == target) break;"),
			line("small", "    if (sum < target) lo++;   // need a bigger sum"),
			line("big", "    else hi--;                // need a smaller sum"),
			line("close", "}"),
			slot.optional("p", line("p", ['IO.println(lo + " " + hi);', slot.optional("out", output("2 3"))])),
			slot.optional("cx", line("cx", "// O(n) time, O(1) extra space")),
		),
		flow: [
			on("sorted").bright("// sorted"),
			on("target").cursor("target", { nth: 1 }),
			on("left").nth(1).cursor("lo = 0"),
			on("right").nth(1).cursor("hi = a.length - 1"),
			on("values").focus("sum"),
			on("small").focus("small").cursor("lo++"),
			on("big").focus("big").cursor("hi--"),
			on("matches").focus("hit").cursor("break"),
			on("meet").focus("while").cursor("lo < hi"),
			on("squared").slots({ cx: "shown" }).focus("cx"),
			on("indexes").slots({ p: "shown", out: "shown" }).focus("p"),
			on("ten").sound("success"),
		],
	},
})

const readWrite = section("read-write-pointers", {
	transcript: `
		When a problem says **in place**, or asks you to remove items without a second array,
		reach for a read pointer and a write pointer. It's the fast and slow idea: the fast one scans every element,
		and the slow one marks where the next keeper goes.

		This array is sorted, so duplicates sit next to each other. Index zero always stays, so writing starts at one. Return zero early if the array is empty.
		Whenever the reader finds a value different from the last one written, copy it to the write spot
		and move the writer forward.

		At the end, the writer's position is the new length, four. Everything before it is unique;
		whatever comes after is leftovers you ignore. One pass, O of n time, O of one extra space.
		The same two speed trick, with one pointer moving twice as fast, also finds cycles in linked lists.
	`,
	code: {
		animation: stack(
			line("decl", "int[] a = { 1, 1, 2, 3, 3, 3, 5 };   // sorted"),
			line("init", "int write = 1;          // a[0] stays; guard empty input first"),
			line("for", "for (int read = 1; read < a.length; read++) {"),
			line("if", "    if (a[read] != a[write - 1]) {"),
			line("copy", "        a[write] = a[read];"),
			line("inc", "        write++;"),
			line("c1", "    }"),
			line("c2", "}"),
			slot.optional("p1", line("p1", ["IO.println(write);", slot.optional("o1", output("4"))])),
			slot.optional(
				"p2",
				line("p2", [
					"IO.println(Arrays.toString(Arrays.copyOf(a, write)));",
					slot.optional("o2", output("[1, 2, 3, 5]")),
				]),
			),
			slot.optional("cx", line("cx", "// O(n) time, O(1) extra space")),
		),
		flow: [
			on("place").focus("decl"),
			on("read").nth(1).cursor("read = 1"),
			on("write").nth(1).cursor("write = 1"),
			on("fast").nth(2).focus("for"),
			on("slow").nth(2).focus("init"),
			on("duplicates").bright("1, 1, 2, 3, 3, 3, 5"),
			on("zero").nth(1).focus("init").cursor("// a[0] stays"),
			on("empty").cursor("guard empty input first"),
			on("different").focus("if").cursor("!="),
			on("copy").focus("copy", "inc"),
			on("length").slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("unique").slots({ p2: "shown", o2: "shown" }).focus("p2"),
			on("pass").slots({ cx: "shown" }).focus("cx"),
			on("cycles").focus.all(),
		],
	},
})

const variableWindow = section("variable-window", {
	transcript: `
		Signals for a **sliding window**: a contiguous substring or subarray, plus a word like longest, shortest,
		or at most. The window is the stretch between two indexes, left and right.

		The template has two moves. Grow the window by stepping right forward and counting the new character.
		Then, while the window breaks the rule, shrink it from the left. Here the rule is no repeats,
		so we shrink until the new character's count drops back to one. Now the window is valid again,
		so record its size.

		An int array of one hundred twenty eight slots covers ASCII. For other characters, use a HashMap
		from character to count instead. Each index enters and leaves the window once,
		so it's O of n time even with the inner loop. For this string the answer is three.
	`,
	code: {
		animation: stack(
			line("s", 'String s = "abcabcbb";'),
			line("cnt", "int[] count = new int[128];   // ASCII; else a HashMap"),
			line("init", "int best = 0, left = 0;"),
			line("for", "for (int right = 0; right < s.length(); right++) {"),
			line("c", "    char c = s.charAt(right);"),
			line("inc", "    count[c]++;                        // grow"),
			line("while", "    while (count[c] > 1) {             // shrink"),
			line("dec", "        count[s.charAt(left++)]--;"),
			line("c1", "    }"),
			line("best", "    best = Math.max(best, right - left + 1);"),
			line("c2", "}"),
			slot.optional("p", line("p", ["IO.println(best);", slot.optional("out", output("3"))])),
			slot.optional("cx", line("cx", "// O(n): each index enters and leaves once")),
		),
		flow: [
			on("contiguous").bright('"abcabcbb"'),
			on("left").nth(1).cursor("left = 0"),
			on("right").nth(1).cursor("right = 0"),
			on("Grow").focus("for", "c", "inc").cursor("count[c]++"),
			on("shrink").nth(1).focus("while", "dec").cursor("left++"),
			on("repeats").cursor("count[c] > 1"),
			on("record").focus("best").cursor("right - left + 1"),
			on("hundred").focus("cnt").cursor("new int[128]"),
			on("HashMap").bright("HashMap"),
			on("enters").slots({ cx: "shown" }).focus("cx"),
			on("three").slots({ p: "shown", out: "shown" }).focus("p"),
		],
	},
})

const fixedWindow = section("fixed-window", {
	transcript: `
		Sometimes the window size is given: the best sum, average or count over every k consecutive elements.
		Then the window never grows or shrinks. It just slides.

		Add up the first k values once. After that, each slide is one addition and one subtraction:
		bring in the element entering on the right, and drop the one falling off the left,
		which sits exactly k places back.

		Recomputing every window from scratch would cost O of n times k.
		Sliding costs O of n, with O of one extra space. The windows here sum to eight, seven, nine and six,
		so the best is nine.
	`,
	code: {
		animation: stack(
			line("a", "int[] a = { 2, 1, 5, 1, 3, 2 };"),
			line("k", "int k = 3, sum = 0;"),
			line("first", "for (int i = 0; i < k; i++) sum += a[i];   // first window"),
			line("best", "int best = sum;"),
			line("for", "for (int i = k; i < a.length; i++) {"),
			line("slide", "    sum += a[i] - a[i - k];   // add new, drop old"),
			line("max", "    best = Math.max(best, sum);"),
			line("close", "}"),
			slot.optional("p", line("p", ["IO.println(best);", slot.optional("out", output("9"))])),
			slot.optional("cx", line("cx", "// O(n) time, O(1) space; recomputing is O(n*k)")),
		),
		flow: [
			on("given").cursor("k = 3"),
			on("consecutive").bright("2, 1, 5"),
			on("first").nth(1).focus("first", "best"),
			on("addition").focus("for", "slide", "max"),
			on("entering").cursor("a[i]", { nth: 2 }),
			on("falling").cursor("a[i - k]"),
			on("scratch").slots({ cx: "shown" }).focus("cx"),
			on("eight").slots({ p: "shown", out: "shown" }).focus("p"),
		],
	},
})

const prefixSums = section("prefix-sums", {
	transcript: `
		When you'll be asked for the sum of many ranges in the same array, build a **prefix sum** array first.
		Entry i holds the total of everything before index i, so it's one longer than the input and starts at zero.

		Then the sum from index l to index r, inclusive, is a single subtraction:
		the prefix at r plus one, minus the prefix at l. Everything before l cancels out.

		Here, indexes two through four hold four, one and five, which is ten.
		Building costs O of n once, and every query after that is O of one.
		For large values, store the prefix sums as long so they can't overflow.
	`,
	code: {
		animation: stack(
			line("a", "int[] a = { 3, 1, 4, 1, 5, 9 };"),
			line("pre", "int[] pre = new int[a.length + 1];   // pre[0] = 0"),
			line("build", "for (int i = 0; i < a.length; i++) pre[i + 1] = pre[i] + a[i];"),
			slot.optional("lr", line("lr", "int l = 2, r = 4;")),
			slot.optional(
				"q",
				line("q", ["IO.println(pre[r + 1] - pre[l]);   // a[l..r]", slot.optional("out", output("10"))]),
			),
			slot.optional("cx", line("cx", "// build O(n), each query O(1); use long[] for big sums")),
		),
		flow: [
			on("ranges").focus("a"),
			on("prefix").nth(1).focus("pre", "build"),
			on("longer").cursor("a.length + 1"),
			on("zero").cursor("// pre[0] = 0"),
			on("inclusive").slots({ lr: "shown", q: "shown" }).focus("lr", "q"),
			on("subtraction").cursor("pre[r + 1] - pre[l]"),
			on("cancels").cursor("pre[l]", { nth: 1 }),
			on("ten").slots({ out: "shown" }).sound("success"),
			on("Building").slots({ cx: "shown" }).focus("cx"),
			on("overflow").bright("long[]"),
		],
	},
})

const subarraySum = section("subarray-sum-k", {
	transcript: `
		Prefix sums get stronger when you pair them with a HashMap. Count the subarrays that add up to k.
		Negative numbers rule out a sliding window here, because growing a window might shrink its sum.

		Keep a running sum. A subarray ending at this element sums to k exactly when some earlier prefix
		equalled the running sum minus k. So the map counts how many times each prefix sum has appeared.
		Seed it with zero seen once, for the empty prefix, so subarrays starting at index zero count too.

		At each element, add the count for sum minus k, then record the current sum with merge.
		One pass, O of n time and O of n space. This array has three such subarrays.
	`,
	code: {
		animation: stack(
			line("a", "int[] a = { 1, 2, 1, -1, 2 };"),
			line("k", "int k = 3, sum = 0, count = 0;"),
			line("map", "Map<Integer, Integer> seen = new HashMap<>();"),
			line("seed", "seen.put(0, 1);                      // the empty prefix"),
			line("for", "for (int x : a) {"),
			line("add", "    sum += x;"),
			line("look", "    count += seen.getOrDefault(sum - k, 0);"),
			line("merge", "    seen.merge(sum, 1, Integer::sum);"),
			line("close", "}"),
			slot.optional("p", line("p", ["IO.println(count);", slot.optional("out", output("3"))])),
			slot.optional("cx", line("cx", "// O(n) time, O(n) space; negatives are fine")),
		),
		flow: [
			on("HashMap").focus("map").cursor("HashMap"),
			on("Negative").cursor("-1"),
			on("running").nth(1).focus("add"),
			on("earlier").focus("look").cursor("sum - k"),
			on("counts").bright("Map<Integer, Integer>"),
			on("Seed").focus("seed").cursor("put(0, 1)"),
			on("record").focus("merge").cursor("merge"),
			on("pass").slots({ cx: "shown" }).focus("cx"),
			on("three").slots({ p: "shown", out: "shown" }).focus("p"),
		],
	},
})

const monotonicStack = section("monotonic-stack", {
	transcript: `
		For each element, find the next greater one to its right. Signals like next greater, next smaller,
		or how many days until a warmer day point to a **monotonic stack**.

		Walk left to right, keeping a stack of indexes whose answers are still unknown.
		Their values never increase from bottom to top. When a new value is bigger than the one on top,
		it's that element's answer, so pop it and fill it in. Keep popping while that holds, then push the new index.

		Anything left on the stack never found a greater value, so it keeps minus one.
		As always, an ArrayDeque makes the stack.
		Each index is pushed once and popped at most once, so it's O of n overall.
	`,
	code: {
		animation: stack(
			line("a", "int[] a = { 2, 1, 2, 4, 3 };"),
			line("next", "int[] next = new int[a.length];"),
			line("fill", "Arrays.fill(next, -1);                    // no greater element"),
			line("stack", "Deque<Integer> stack = new ArrayDeque<>();  // indexes"),
			line("for", "for (int i = 0; i < a.length; i++) {"),
			line("while", "    while (!stack.isEmpty() && a[stack.peek()] < a[i]) {"),
			line("pop", "        next[stack.pop()] = a[i];"),
			line("c1", "    }"),
			line("push", "    stack.push(i);"),
			line("c2", "}"),
			slot.optional(
				"p",
				line("p", ["IO.println(Arrays.toString(next));", slot.optional("out", output("[4, 2, 4, -1, -1]"))]),
			),
			slot.optional("cx", line("cx", "// O(n): each index pushed and popped at most once")),
		),
		flow: [
			on("greater").nth(1).focus("a"),
			on("monotonic").focus("stack"),
			on("indexes").cursor("// indexes"),
			on("bigger").focus("while").cursor("a[stack.peek()] < a[i]"),
			on("pop").nth(1).focus("pop").cursor("stack.pop()"),
			on("push").nth(1).focus("push").cursor("stack.push(i)"),
			on("minus").focus("fill").cursor("-1").slots({ p: "shown", out: "shown" }),
			on("ArrayDeque").cursor("ArrayDeque"),
			on("overall").slots({ cx: "shown" }).focus("cx"),
		],
	},
})

export default chapter(
	"dsa-patterns",
	"Array and String Patterns",
	[
		group("dsa-pat-pointers", "Two Pointers", [twoPointers, readWrite]),
		group("dsa-pat-windows", "Sliding Windows", [variableWindow, fixedWindow]),
		group("dsa-pat-prefix", "Prefix Sums", [prefixSums, subarraySum]),
		group("dsa-pat-stack", "Monotonic Stack", [monotonicStack]),
	],
	{
		description: "Two pointers, sliding windows, prefix sums and monotonic stacks as reusable templates",
		order: 84,
	},
)

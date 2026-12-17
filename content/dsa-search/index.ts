import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const classic = section("classic-binary-search", {
	transcript: `
		**Binary search** is the guessing game where you always guess the middle.
		Use it on sorted data, or when a problem wants O of log n.

		Find sixteen. The middle is twelve, too small, so lo jumps past it.
		The next middle is twenty three, too big, so hi drops below it.
		Now the middle is sixteen. Found at index four.

		Write mid as lo plus half the gap, so it can't overflow. A missing value gives minus one.
	`,
	code: {
		animation: stack(
			line("sig", "int search(int[] a, int target) {   // O(log n)"),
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
			slot.optional("p1", line("p1", ["IO.println(search(a, 16));", slot.optional("o1", output("4"))])),
			slot.optional("p2", line("p2", ["IO.println(search(a, 7));", slot.optional("o2", output("-1"))])),
		),
		flow: [
			on("guessing").focus("mid").cursor("mid"),
			on("sorted").focus("decl").bright("// sorted"),
			on("log").cursor("// O(log n)"),
			on("sixteen").nth(1).slots({ p1: "shown" }).focus("p1", "init").cursor("lo = 0"),
			on("small").focus("lo").cursor("a[mid] < target"),
			on("jumps").cursor("lo = mid + 1").sound("pop"),
			on("big").focus("hi").cursor("else"),
			on("drops").cursor("hi = mid - 1").sound("pop"),
			on("sixteen").nth(2).focus("hit").cursor("a[mid] == target"),
			on("Found").slots({ o1: "shown" }).focus("hit", "p1").cursor("return mid").sound("success"),
			on("overflow").focus("mid").cursor("lo + (hi - lo) / 2"),
			on("missing").slots({ p2: "shown", o2: "shown" }).focus("none", "p2").cursor("return -1"),
		],
	},
})

const lowerBound = section("lower-bound", {
	transcript: `
		The **lower bound** is the first index whose value is at least the target.
		It's also where a missing value would be inserted.

		Two changes from the classic. Hi starts one past the end, since the answer can be the length.
		And when mid passes the test, keep it: hi becomes mid, not mid minus one.

		The loop stops when lo meets hi, and that's the answer.
		Four lands at index four. Ten lands at six, the length.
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
			on("lower").focus("sig").cursor("lowerBound"),
			on("least").focus("yes").cursor("a[mid] >= target"),
			on("inserted").focus("decl"),
			on("Hi").nth(1).focus("init").cursor("hi = a.length"),
			on("keep").focus("yes").cursor("hi = mid").sound("pop"),
			on("minus").bright("hi = mid"),
			on("stops").focus("while", "ret").cursor("lo < hi"),
			on("answer").nth(2).cursor("return lo"),
			on("lands").nth(1).slots({ p1: "shown", o1: "shown" }).focus("decl", "p1"),
			on("Ten").slots({ p2: "shown", o2: "shown" }).focus("p2").sound("success"),
		],
	},
})

const onTheAnswer = section("search-the-answer", {
	transcript: `
		Binary search can also find an answer that isn't stored anywhere.
		Spot it when a problem asks for the **minimum** speed, size or time that still works,
		and anything bigger works too.

		A monkey has eight hours to eat these banana piles. First write a check: at this speed, does it finish in time?
		Then run the lower bound template over the speeds.
		Six works, so hi drops. Three is too slow, so lo jumps. Five works. Four works. The answer is four.
	`,
	code: {
		animation: stack(
			slot("view", {
				search: stack(
					line("sig2", "int minSpeed(int[] piles, int hours) {   // O(n log M)"),
					line("init", "    int lo = 1, hi = Arrays.stream(piles).max().getAsInt();"),
					line("while", "    while (lo < hi) {"),
					line("mid", "        int mid = lo + (hi - lo) / 2;"),
					line("yes", "        if (canFinish(piles, mid, hours)) hi = mid;"),
					line("no", "        else lo = mid + 1;"),
					line("c1", "    }"),
					line("ret2", "    return lo;"),
					line("e2", "}"),
				),
				check: stack(
					line("sig1", "boolean canFinish(int[] piles, int speed, int hours) {"),
					line("need", "    long needed = 0;"),
					line("loop", "    for (int p : piles) needed += (p + speed - 1) / speed;"),
					line("ret1", "    return needed <= hours;"),
					line("e1", "}"),
				),
			}),
			slot.optional(
				"p",
				line("p", ["IO.println(minSpeed(new int[] { 3, 6, 7, 11 }, 8));", slot.optional("out", output("4"))]),
			),
		),
		flow: [
			on("anywhere").focus("sig2"),
			on("minimum").cursor("minSpeed"),
			on("monkey").slots({ p: "shown" }).focus("p").cursor("3, 6, 7, 11"),
			on("check").slots({ view: "check" }).focus("sig1", "need", "loop", "ret1", "e1").cursor("canFinish"),
			on("time").nth(2).focus("loop", "ret1").cursor("needed <= hours"),
			on("template").slots({ view: "search" }).focus("init", "while", "mid", "yes", "no").cursor("lo < hi"),
			on("Six").focus("yes").cursor("hi = mid").sound("pop"),
			on("Three").focus("no").cursor("lo = mid + 1").sound("pop"),
			on("Five").focus("yes").cursor("hi = mid").sound("pop"),
			on("Four").nth(1).focus("yes").cursor("hi = mid").sound("pop"),
			on("answer").nth(2).slots({ out: "shown" }).focus("ret2", "p").sound("success"),
		],
	},
})

const hashLookups = section("hash-lookups", {
	transcript: `
		When brute force has an inner loop that only goes looking for something, let a HashMap look instead.
		Two sum is the classic case.

		The slow way checks every earlier number for a partner. That inner loop makes it O of n squared.

		Swap it for a map from value to index. Each number asks the map for its partner, then stores itself.
		Five asks for four and finds index two. Now it's O of n.
		Checking before storing stops a number pairing with itself.
	`,
	code: {
		animation: stack(
			line("sig", ["int[] twoSum(int[] nums, int target) {   // O(n", slot("cx", { slow: "²", fast: "" }), ")"]),
			slot.optional("map", line("map", "    Map<Integer, Integer> indexOf = new HashMap<>();")),
			line("for", "    for (int i = 0; i < nums.length; i++) {"),
			slot("body", {
				slow: stack(
					line("inner", "        for (int j = 0; j < i; j++)"),
					line("check", "            if (nums[i] + nums[j] == target)"),
					line("ret", "                return new int[] { j, i };"),
				),
				fast: stack(
					line("get", "        Integer j = indexOf.get(target - nums[i]);"),
					line("hit", "        if (j != null) return new int[] { j, i };"),
					line("put", "        indexOf.put(nums[i], i);"),
				),
			}),
			line("c1", "    }"),
			line("none", "    return new int[0];"),
			line("c2", "}"),
			line("nums", "int[] nums = { 3, 8, 4, 5 };"),
			slot.optional(
				"p",
				line("p", ["IO.println(Arrays.toString(twoSum(nums, 9)));", slot.optional("out", output("[2, 3]"))]),
			),
		),
		flow: [
			on("inner").nth(1).focus("for", "inner"),
			on("Two").focus("sig", "nums"),
			on("slow").focus("for", "inner", "check", "ret"),
			on("inner").nth(2).focus("inner").squiggle("for (int j = 0; j < i; j++)", { color: "red" }).sound("derp"),
			on("squared").bright("// O(n²)"),
			on("Swap").slots({ body: "fast", map: "shown" }).focus("map", "get", "hit", "put").sound("whoosh"),
			on("asks").nth(1).focus("get").cursor("indexOf.get(target - nums[i])"),
			on("stores").focus("put").cursor("indexOf.put(nums[i], i)"),
			on("Five").focus("hit").cursor("j != null"),
			on("finds").slots({ p: "shown", out: "shown" }).focus("hit", "p").sound("success"),
			on("Now").slots({ cx: "fast" }).bright("// O(n)"),
			on("storing").focus("get", "hit", "put"),
		],
	},
})

const seenSet = section("seen-set", {
	transcript: `
		Sometimes you only need yes or no: have I seen this before?
		Duplicates, repeated characters, visited grid cells. That's a **seen set**.

		The trick is that \`add\` on a HashSet returns a boolean. True if the value is new, false if it was already there.
		One call both checks and records.

		So a single loop collects the repeats, one and four, in O of n expected time.
		For a small range like lowercase letters, a boolean array does the same job without hashing.
	`,
	code: {
		animation: stack(
			line("set", "Set<Integer> seen = new HashSet<>();"),
			slot.optional("a1", line("a1", ["IO.println(seen.add(7));", slot.optional("o1", output("true"))])),
			slot.optional("a2", line("a2", ["IO.println(seen.add(7));", slot.optional("o2", output("false"))])),
			line("ids", "int[] ids = { 4, 1, 2, 1, 4 };"),
			line("rep", "List<Integer> repeats = new ArrayList<>();"),
			line("for", "for (int id : ids)"),
			line("add", "    if (!seen.add(id)) repeats.add(id);"),
			slot.optional("p", line("p", ["IO.println(repeats);", slot.optional("out", output("[1, 4]"))])),
			slot.optional("bool", line("bool", "boolean[] seenLetter = new boolean[26];   // 'a'..'z'")),
		),
		flow: [
			on("before").focus("set"),
			on("seen").nth(2).focus("set").cursor("HashSet"),
			on("boolean").nth(1).slots({ a1: "shown", a2: "shown" }).focus("a1", "a2").cursor("add", { nth: 1 }),
			on("True").slots({ o1: "shown" }).focus("a1"),
			on("already").slots({ o2: "shown" }).focus("a2").sound("pop"),
			on("records").focus("add").cursor("!seen.add(id)"),
			on("repeats").slots({ p: "shown", out: "shown" }).focus("for", "add", "p").sound("success"),
			on("lowercase").slots({ bool: "shown" }).focus("bool"),
		],
	},
})

const topK = section("top-k", {
	transcript: `
		For the top k, or the kth largest, skip the full sort. Keep a **min heap** of size k.
		Java's PriorityQueue is a min heap by default.

		Offer each number. When the heap grows past k, poll throws out the smallest.
		What survives are the k largest, and the top of the heap, seven, is the kth largest.

		That's O of n log k. A heap doesn't iterate in order, so copy and sort it to print.
		For the k smallest, use a max heap.
	`,
	code: {
		animation: stack(
			line("nums", "int[] nums = { 5, 1, 9, 3, 7, 2, 8 };"),
			line("k", "int k = 3;"),
			line("heap", "PriorityQueue<Integer> heap = new PriorityQueue<>();"),
			line("for", "for (int x : nums) {"),
			line("offer", "    heap.offer(x);"),
			line("poll", "    if (heap.size() > k) heap.poll();   // O(log k)"),
			line("close", "}"),
			slot.optional("peek", line("peek", ["IO.println(heap.peek());", slot.optional("o1", output("7"))])),
			slot.optional("top", line("top", "List<Integer> top = new ArrayList<>(heap);")),
			slot.optional("sort", line("sort", "top.sort(Comparator.reverseOrder());")),
			slot.optional("p", line("p", ["IO.println(top);", slot.optional("o2", output("[9, 8, 7]"))])),
		),
		flow: [
			on("top").nth(1).focus("nums", "k"),
			on("heap").nth(1).focus("heap"),
			on("PriorityQueue").cursor("PriorityQueue"),
			on("Offer").focus("for", "offer").cursor("heap.offer(x)"),
			on("past").focus("poll").cursor("heap.size() > k"),
			on("poll").cursor("heap.poll()").sound("pop"),
			on("seven").slots({ peek: "shown", o1: "shown" }).focus("peek").sound("success"),
			on("log").focus("poll").cursor("// O(log k)"),
			on("copy").slots({ top: "shown", sort: "shown", p: "shown", o2: "shown" }).focus("top", "sort", "p"),
			on("max").focus("sort").cursor("Comparator.reverseOrder()"),
		],
	},
})

const countWithBounds = section("pick-your-search", {
	transcript: `
		One last lower bound trick, because it shows up all the time.
		How many threes are in this sorted array, and where is the last one?

		The first three sits at the lower bound of three: index two.
		The lower bound of four is where the threes end, so the last three is one before it, at index four.
		Subtract the two bounds and you get the count: three.

		Two binary searches, O of log n, no scanning.
	`,
	code: {
		animation: stack(
			line("a", "int[] a = { 1, 1, 3, 3, 3, 7 };   // sorted"),
			line("first", "int first = lowerBound(a, 3);"),
			line("end", "int end = lowerBound(a, 4);"),
			slot.optional("p1", line("p1", ["IO.println(first);", slot.optional("o1", output("2"))])),
			slot.optional("p2", line("p2", ["IO.println(end - 1);", slot.optional("o2", output("4"))])),
			slot.optional("p3", line("p3", ["IO.println(end - first);", slot.optional("o3", output("3"))])),
		),
		flow: [
			on("trick").focus("first", "end"),
			on("threes").nth(1).focus("a"),
			on("first").focus("first").cursor("lowerBound(a, 3)"),
			on("two").nth(1).slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("end").focus("end").cursor("lowerBound(a, 4)"),
			on("before").slots({ p2: "shown", o2: "shown" }).focus("p2").cursor("end - 1"),
			on("Subtract").slots({ p3: "shown" }).focus("p3").cursor("end - first"),
			on("count").slots({ o3: "shown" }).sound("success"),
			on("scanning").focus.all(),
		],
	},
})

export default chapter(
	"dsa-search",
	"Binary Search and Hashing Patterns",
	[
		group("dsa-search-binary", "Binary Search", [classic, lowerBound, onTheAnswer, countWithBounds]),
		group("dsa-search-hashing", "Hashing", [hashLookups, seenSet]),
		group("dsa-search-heaps", "Top K", [topK]),
	],
	{
		description: "Binary search, searching the answer, hash lookups and top k",
		order: 85,
	},
)

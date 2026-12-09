import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const classic = section("classic-binary-search", {
	transcript: `
		Reach for **binary search** whenever the data is sorted and you need to find something fast.
		Each comparison throws away half of what's left, so a million items take about twenty steps.
		That's O of log n.

		The classic template keeps an inclusive range from lo to hi, and loops while lo is at most hi.
		Compute the middle the way the pitfalls chapter showed, so it can't overflow:
		lo plus half the distance between lo and hi.

		If the middle value matches, return its index. If it's too small, the target must be to the right,
		so move lo past mid. Otherwise move hi below mid.
		When the range is empty, the target isn't there, so return minus one.
	`,
	code: {
		animation: stack(
			line("sig", "int search(int[] a, int target) {   // O(log n)"),
			line("init", "    int lo = 0, hi = a.length - 1;"),
			line("while", "    while (lo <= hi) {"),
			line("mid", "        int mid = lo + (hi - lo) / 2;   // no overflow"),
			line("hit", "        if (a[mid] == target) return mid;"),
			line("lo", "        if (a[mid] < target) lo = mid + 1;"),
			line("hi", "        else hi = mid - 1;"),
			line("c1", "    }"),
			line("none", "    return -1;"),
			line("c2", "}"),
			line("arr", "int[] a = { 2, 5, 8, 12, 16, 23, 38 };   // sorted"),
			slot.optional("p1", line("p1", ["IO.println(search(a, 23));", slot.optional("o1", output("5"))])),
			slot.optional("p2", line("p2", ["IO.println(search(a, 7));", slot.optional("o2", output("-1"))])),
		),
		flow: [
			on("sorted").bright("// sorted"),
			on("twenty").cursor("// O(log n)"),
			on("inclusive").focus("init").cursor("hi = a.length - 1"),
			on("loops").focus("while").cursor("lo <= hi"),
			on("middle").nth(1).focus("mid"),
			on("overflow").cursor("// no overflow"),
			on("distance").cursor("lo + (hi - lo) / 2"),
			on("matches").focus("hit").slots({ p1: "shown", o1: "shown" }),
			on("right").focus("lo").cursor("lo = mid + 1"),
			on("below").focus("hi").cursor("hi = mid - 1"),
			on("empty").focus("none", "p2").slots({ p2: "shown", o2: "shown" }),
		],
	},
})

const lowerBound = section("lower-bound", {
	transcript: `
		Often you want the **first** position where a condition becomes true, like the first three,
		or where a missing value would be inserted. That's a lower bound, and its template differs slightly.

		Now hi starts one past the end, because the answer might be the array's length.
		The loop runs while lo is less than hi. When the middle passes the test, it might be the answer,
		so keep it: hi becomes mid, not mid minus one. When it fails, the answer is further right,
		so lo moves past mid. The test can be any condition that flips from false to true just once.

		The loop never exits early. It stops when lo and hi meet, and that meeting point is the answer.
		Here, the first three is at index one, a four would go at index four,
		and ten would go at the end, index six. Still O of log n.
	`,
	code: {
		animation: stack(
			line("cmt", "// first index i with a[i] >= target, or a.length if none"),
			line("sig", "int lowerBound(int[] a, int target) {"),
			line("init", "    int lo = 0, hi = a.length;           // one past the end"),
			line("while", "    while (lo < hi) {"),
			line("mid", "        int mid = lo + (hi - lo) / 2;"),
			line("yes", "        if (a[mid] >= target) hi = mid;  // keep mid"),
			line("no", "        else lo = mid + 1;"),
			line("c1", "    }"),
			line("ret", "    return lo;                           // lo == hi"),
			line("c2", "}"),
			line("arr", "int[] a = { 1, 3, 3, 3, 7, 9 };"),
			slot.optional("p1", line("p1", ["IO.println(lowerBound(a, 3));", slot.optional("o1", output("1"))])),
			slot.optional("p2", line("p2", ["IO.println(lowerBound(a, 4));", slot.optional("o2", output("4"))])),
			slot.optional("p3", line("p3", ["IO.println(lowerBound(a, 10));", slot.optional("o3", output("6"))])),
		),
		flow: [
			on("first").nth(1).focus("cmt"),
			on("bound").focus("sig").cursor("lowerBound"),
			on("past").nth(1).focus("init").cursor("hi = a.length"),
			on("less").focus("while").cursor("lo < hi"),
			on("test").nth(1).focus("yes").cursor("a[mid] >= target"),
			on("keep").nth(1).cursor("hi = mid"),
			on("fails").focus("no").cursor("lo = mid + 1"),
			on("flips").focus("cmt"),
			on("early").focus("while", "c1"),
			on("meet").focus("ret").cursor("// lo == hi"),
			on("Here").slots({ p1: "shown", o1: "shown" }).focus("arr", "p1"),
			on("four", { after: "Here" }).slots({ p2: "shown", o2: "shown" }).focus("p2"),
			on("ten").slots({ p3: "shown", o3: "shown" }).focus("p3"),
			on("Still").focus.all(),
		],
	},
})

const onTheAnswer = section("search-the-answer", {
	transcript: `
		Binary search also works on answers, not just arrays. Watch for problems that ask for the **minimum**
		speed, capacity or time that still meets a limit, where any bigger value would also work.

		Example: piles of bananas, eaten at some speed per hour, with eight hours available.
		Write a feasibility check: at this speed, can you finish in time? Each pile takes its size
		divided by the speed, rounded up. If a slow speed works, every faster one works too,
		so the check flips from false to true exactly once.

		So it's a lower bound over speeds from one up to the biggest pile. Reuse the same template,
		with the check as the condition. With n piles and a largest pile of M, it's O of n log M.
		Here the slowest speed that works is four.
	`,
	code: {
		animation: stack(
			line("sig1", "boolean canFinish(int[] piles, int speed, int hours) {"),
			line("need", "    long needed = 0;"),
			line("loop", "    for (int p : piles) needed += (p + speed - 1) / speed;"),
			line("ret1", "    return needed <= hours;"),
			line("e1", "}"),
			line("sig2", "int minSpeed(int[] piles, int hours) {   // O(n log M)"),
			line("init", "    int lo = 1, hi = Arrays.stream(piles).max().getAsInt();"),
			line("while", "    while (lo < hi) {"),
			line("mid", "        int mid = lo + (hi - lo) / 2;"),
			line("yes", "        if (canFinish(piles, mid, hours)) hi = mid;"),
			line("no", "        else lo = mid + 1;"),
			line("c1", "    }"),
			line("ret2", "    return lo;"),
			line("e2", "}"),
			slot.optional(
				"p",
				line("p", ["IO.println(minSpeed(new int[] { 3, 6, 7, 11 }, 8));", slot.optional("out", output("4"))]),
			),
		),
		flow: [
			on("answers").focus("sig2"),
			on("minimum").cursor("minSpeed"),
			on("bananas").slots({ p: "shown" }).focus("p").cursor("3, 6, 7, 11"),
			on("eight").cursor("8"),
			on("feasibility").focus("sig1", "need", "loop", "ret1", "e1").cursor("canFinish"),
			on("rounded").cursor("(p + speed - 1) / speed"),
			on("flips").cursor("needed <= hours"),
			on("biggest").focus("init").cursor("Arrays.stream(piles).max().getAsInt()"),
			on("Reuse").focus("while", "mid", "yes", "no", "c1"),
			on("condition").cursor("canFinish(piles, mid, hours)"),
			on("largest").cursor("// O(n log M)"),
			on("four").slots({ out: "shown" }).focus("p").sound("success"),
		],
	},
})

const hashLookups = section("hash-lookups", {
	transcript: `
		Whenever a brute force solution has an inner loop that only searches for something,
		ask whether a hash lookup could replace it. That's often the step from O of n squared to O of n.

		Two sum is the classic. For each number, the partner you need is the target minus that number.
		Instead of scanning for it, look it up in a HashMap from value to index. If it's there, you're done.
		If not, store the current number, so later elements can find it.
		Checking before storing stops a number from pairing with itself.

		HashMap get and put are expected O of one, so the whole thing is O of n time and O of n space.
		Here, four plus five is nine, at indexes two and three.
	`,
	code: {
		animation: stack(
			line("sig", "int[] twoSum(int[] nums, int target) {"),
			line("map", "    Map<Integer, Integer> indexOf = new HashMap<>();"),
			line("for", "    for (int i = 0; i < nums.length; i++) {"),
			line("get", "        Integer j = indexOf.get(target - nums[i]);"),
			line("hit", "        if (j != null) return new int[] { j, i };"),
			line("put", "        indexOf.put(nums[i], i);"),
			line("c1", "    }"),
			line("none", "    return new int[0];"),
			line("c2", "}"),
			slot.optional(
				"p",
				line("p", [
					"IO.println(Arrays.toString(twoSum(new int[] { 3, 8, 4, 5 }, 9)));",
					slot.optional("out", output("[2, 3]")),
				]),
			),
			slot.optional("cx", line("cx", "// O(n) expected time, O(n) space")),
		),
		flow: [
			on("inner").focus("for"),
			on("squared").focus.all(),
			on("partner").focus("get").cursor("target - nums[i]"),
			on("HashMap").nth(1).focus("map").cursor("HashMap"),
			on("there").focus("hit").cursor("j != null"),
			on("store").focus("put").cursor("indexOf.put(nums[i], i)"),
			on("itself").focus("get", "put"),
			on("expected").slots({ cx: "shown" }).focus("cx"),
			on("nine").slots({ p: "shown", out: "shown" }).focus("p"),
		],
	},
})

const seenSet = section("seen-set", {
	transcript: `
		Sometimes you don't need a value attached, just a yes or no: have I seen this before?
		Contains duplicate, first repeated character, visited cells in a grid. That's a **seen set**.

		The neat trick is that add on a HashSet returns a boolean. It's true if the item was new,
		and false if it was already there. So one call both checks and records.
		Here, the second one and the second four are caught as repeats.

		Each add is expected O of one, so scanning n items is O of n. For small known ranges,
		like lowercase letters, a boolean array does the same job without hashing.
		Expected is the honest word: heavy collisions slow a hash table down,
		though Java's HashMap and HashSet switch crowded buckets to balanced trees to limit the damage.
	`,
	code: {
		animation: stack(
			line("ids", "int[] ids = { 4, 1, 7, 1, 4 };"),
			line("set", "Set<Integer> seen = new HashSet<>();"),
			line("rep", "List<Integer> repeats = new ArrayList<>();"),
			line("for", "for (int id : ids) {"),
			line("add", "    if (!seen.add(id)) repeats.add(id);   // false: already there"),
			line("close", "}"),
			slot.optional("p", line("p", ["IO.println(repeats);", slot.optional("out", output("[1, 4]"))])),
			slot.optional("cx", line("cx", "// O(n) expected time, O(n) space")),
			slot.optional("bool", line("bool", "boolean[] seenLetter = new boolean[26];   // 'a'..'z'")),
		),
		flow: [
			on("before").focus("set"),
			on("seen").nth(2).cursor("seen", { nth: 1 }),
			on("trick").focus("add").cursor("seen.add(id)"),
			on("false").cursor("// false: already there"),
			on("records").cursor("!seen.add(id)"),
			on("repeats").slots({ p: "shown", out: "shown" }).focus("p"),
			on("scanning").slots({ cx: "shown" }).focus("cx"),
			on("lowercase").slots({ bool: "shown" }).focus("bool"),
			on("honest").focus.all(),
		],
	},
})

const topK = section("top-k", {
	transcript: `
		To find the k largest items, or the kth largest, you don't need to sort everything.
		Keep a **min heap** of size k.

		Java's PriorityQueue is a min heap by default, so peek and poll give the smallest item.
		Offer each number. Whenever the heap grows past k, poll removes the smallest.
		What survives is the k largest seen so far, and the top of the heap, the smallest survivor,
		is the kth largest. Here that's seven.

		Each offer and poll costs O of log k, so the total is O of n log k, with O of k space,
		compared with O of n log n for sorting. Printing a heap doesn't show sorted order,
		so copy it into a list and sort that. For the k smallest, flip it: a max heap built with reverse order.
	`,
	code: {
		animation: stack(
			line("nums", "int[] nums = { 5, 1, 9, 3, 7, 2, 8 };"),
			line("k", "int k = 3;"),
			line("heap", "PriorityQueue<Integer> heap = new PriorityQueue<>();  // min-heap"),
			line("for", "for (int x : nums) {"),
			line("offer", "    heap.offer(x);"),
			line("poll", "    if (heap.size() > k) heap.poll();   // drop the smallest"),
			line("close", "}"),
			slot.optional("peek", line("peek", ["IO.println(heap.peek());", slot.optional("o1", output("7"))])),
			slot.optional("cx", line("cx", "// O(n log k) time, O(k) space")),
			slot.optional("top", line("top", "List<Integer> top = new ArrayList<>(heap);")),
			slot.optional("sort", line("sort", "top.sort(Comparator.reverseOrder());")),
			slot.optional("p", line("p", ["IO.println(top);", slot.optional("o2", output("[9, 8, 7]"))])),
		),
		flow: [
			on("largest").nth(1).focus("nums", "k"),
			on("min").nth(1).focus("heap"),
			on("PriorityQueue").cursor("// min-heap"),
			on("Offer").nth(1).focus("for", "offer").cursor("heap.offer(x)"),
			on("grows").focus("poll").cursor("heap.poll()"),
			on("survives").focus.all(),
			on("seven").slots({ peek: "shown", o1: "shown" }).focus("peek"),
			on("total").slots({ cx: "shown" }).focus("cx"),
			on("Printing").slots({ top: "shown", sort: "shown", p: "shown", o2: "shown" }).focus("top", "sort", "p"),
			on("flip").cursor("Comparator.reverseOrder()"),
		],
	},
})

export default chapter(
	"dsa-search",
	"Binary Search and Hashing Patterns",
	[
		group("dsa-search-binary", "Binary Search", [classic, lowerBound, onTheAnswer]),
		group("dsa-search-hashing", "Hashing", [hashLookups, seenSet]),
		group("dsa-search-heaps", "Top K", [topK]),
	],
	{
		description: "Binary search templates, searching on the answer, hash lookups and top k with a heap",
		order: 85,
	},
)

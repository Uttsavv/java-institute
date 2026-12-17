import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const twoPointers = section("two-pointers", {
	transcript: `
		**Two pointers** start at both ends of a sorted array and walk toward each other.
		Use them when a sorted input asks for a pair, like two numbers that add up to twelve.

		One plus nine is ten. Too small, so left steps up. Eleven, still small, step up again.
		Thirteen is too big, so right steps down. Eleven, left moves. Twelve. Found it, at three and four.

		Each step rules out one element, so it's O of n, not O of n squared.
	`,
	code: {
		animation: stack(
			line("decl", "int[] a = { 1, 2, 4, 5, 7, 9 };   // sorted"),
			line("init", "int left = 0, right = a.length - 1;"),
			line("while", "while (left < right) {"),
			line("sum", "    int sum = a[left] + a[right];"),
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
			slot.optional("p", line("p", ['IO.println(left + " " + right);', slot.optional("out", output("3 4"))])),
		),
		flow: [
			on("ends").focus("decl", "init").cursor("left = 0"),
			on("sorted").nth(1).bright("// sorted"),
			on("twelve").cursor("sum == 12"),
			on("ten").slots({ o1: "shown" }).focus("sum", "print"),
			on("small").nth(1).focus("small").cursor("left++").sound("pop"),
			on("Eleven").nth(1).slots({ o1: "hidden", o2: "shown" }).focus("print"),
			on("again").focus("small").cursor("left++").sound("pop"),
			on("Thirteen").slots({ o2: "hidden", o3: "shown" }).focus("print"),
			on("down").focus("big").cursor("right--").sound("pop"),
			on("Eleven").nth(2).slots({ o3: "hidden", o4: "shown" }).focus("print"),
			on("moves").focus("small").cursor("left++").sound("pop"),
			on("Twelve").nth(2).slots({ o4: "hidden", o5: "shown" }).focus("print", "hit").cursor("break"),
			on("Found").slots({ p: "shown", out: "shown" }).focus("p").sound("success"),
			on("rules").focus("while").cursor("left < right"),
			on("squared").focus.all(),
		],
	},
})

const readWrite = section("read-write-pointers", {
	transcript: `
		Problems that say **in place**, like remove the duplicates and return the new length,
		want two pointers moving the same way. \`read\` visits every element. \`write\` marks where the next keeper goes.

		The array is sorted, so a repeat always equals the last keeper. Skip it.
		Anything new is copied to write, and write steps forward.

		Write ends at four, the new length. The first four slots are unique, and the rest is leftovers.
		One pass, and no extra space.
	`,
	code: {
		animation: stack(
			line("decl", "int[] a = { 1, 1, 2, 3, 3, 5 };   // sorted"),
			line("init", "int write = 1;   // a[0] stays"),
			line("for", "for (int read = 1; read < a.length; read++) {"),
			line("if", "    if (a[read] != a[write - 1]) {"),
			line("copy", "        a[write] = a[read];"),
			line("inc", "        write++;"),
			line("c1", "    }"),
			line("c2", "}"),
			slot.optional("p1", line("p1", ["IO.println(write);", slot.optional("o1", output("4"))])),
			slot.optional(
				"p2",
				line("p2", ["IO.println(Arrays.toString(a));", slot.optional("o2", output("[1, 2, 3, 5, 3, 5]"))]),
			),
		),
		flow: [
			on("place").focus("decl"),
			on("read").nth(1).focus("for").cursor("read = 1"),
			on("write").nth(1).focus("init").cursor("write = 1"),
			on("repeat").focus("if").cursor("a[write - 1]"),
			on("Skip").squiggle("!=").sound("skip"),
			on("copied").focus("copy").cursor("a[write] = a[read]"),
			on("forward").focus("inc").cursor("write++").sound("pop"),
			on("ends").slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("unique").slots({ p2: "shown", o2: "shown" }).focus("p2").sound("success"),
			on("pass").focus.all(),
		],
	},
})

const variableWindow = section("variable-window", {
	transcript: `
		A **sliding window** is a stretch of the input that grows on the right and shrinks on the left.
		Reach for it when you see substring or subarray, plus longest, shortest or at most.

		Longest stretch with no repeated letter: the window grows to a b c.
		Then another a arrives and breaks the rule. Left moves up until the extra a is gone, leaving b c a.

		Each letter enters once and leaves once, so it's O of n. The answer is three.
	`,
	code: {
		animation: stack(
			line("s", 'String s = "abcabcbb";'),
			line("cnt", "int[] count = new int[128];   // ASCII"),
			line("init", "int best = 0, left = 0;"),
			line("for", "for (int right = 0; right < s.length(); right++) {"),
			line("c", "    char c = s.charAt(right);"),
			line("inc", "    count[c]++;"),
			line("while", "    while (count[c] > 1)"),
			line("shrink", "        count[s.charAt(left++)]--;"),
			line("print", [
				"    IO.println(s.substring(left, right + 1));",
				slot.optional("o1", output("abc")),
				slot.optional("o2", output("bca")),
			]),
			line("best", "    best = Math.max(best, right - left + 1);"),
			line("close", "}"),
			slot.optional("p", line("p", ["IO.println(best);", slot.optional("out", output("3"))])),
		),
		flow: [
			on("grows").nth(1).focus("for", "inc").cursor("right++"),
			on("shrinks").focus("while", "shrink").cursor("left++"),
			on("substring").nth(1).focus("s"),
			on("repeated").focus("while").cursor("count[c] > 1"),
			on("grows").nth(2).slots({ o1: "shown" }).focus("inc", "print").cursor("count[c]++"),
			on("breaks").slots({ o1: "hidden" }).focus("while").squiggle("count[c] > 1", { color: "red" }).sound("derp"),
			on("left").nth(2).focus("shrink").cursor("left++").sound("whoosh"),
			on("leaving").slots({ o2: "shown" }).focus("print"),
			on("enters").focus("best").cursor("right - left + 1"),
			on("answer").slots({ p: "shown", out: "shown" }).focus("p").sound("success"),
		],
	},
})

const fixedWindow = section("fixed-window", {
	transcript: `
		When the window has a fixed size k, like every three days in a row, don't add up each window from scratch.
		Slide it: one element comes in on the right, and one drops off the left.

		The first window sums to eight. Slide: plus one, minus two, that's seven.
		Plus three, minus one, nine. Plus two, minus five, six.

		That's O of n instead of O of n times k. The best is nine.
	`,
	code: {
		animation: stack(
			line("a", "int[] a = { 2, 1, 5, 1, 3, 2 };"),
			line("k", "int k = 3, sum = 0;"),
			line("first", "for (int i = 0; i < k; i++) sum += a[i];"),
			line("best", "int best = sum;"),
			line("for", "for (int i = k; i < a.length; i++) {"),
			line("slide", "    sum += a[i] - a[i - k];   // in, out"),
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
			on("fixed").focus("k").cursor("k = 3"),
			on("scratch").focus("first"),
			on("Slide").nth(1).focus("for", "slide"),
			on("comes").cursor("a[i] -"),
			on("drops").cursor("a[i - k]"),
			on("eight").focus("first", "best").cursor("sum += a[i]"),
			on("seven").slots({ o1: "shown" }).focus("slide", "print").sound("pop"),
			on("nine").nth(1).slots({ o1: "hidden", o2: "shown" }).focus("slide", "print", "max").sound("pop"),
			on("six").slots({ o2: "hidden", o3: "shown" }).focus("slide", "print").sound("pop"),
			on("times").focus.all(),
			on("nine").nth(2).slots({ p: "shown", out: "shown" }).focus("p").sound("success"),
		],
	},
})

const prefixSums = section("prefix-sums", {
	transcript: `
		A **prefix sum** answers lots of range sum questions fast.
		Build an array one longer than the input, starting at zero, where each entry is the total so far.
		Here that's zero, three, four, eight, up to twenty three.

		The sum from index two to four is the entry after four, minus the entry at two.
		Fourteen minus four is ten.

		Building costs O of n once. Every query after that is O of one.
		Switch to a long array if the totals could overflow.
	`,
	code: {
		animation: stack(
			line("a", "int[] a = { 3, 1, 4, 1, 5, 9 };"),
			line("pre", "int[] pre = new int[a.length + 1];   // pre[0] = 0"),
			line("for", "for (int i = 0; i < a.length; i++)"),
			line("build", "    pre[i + 1] = pre[i] + a[i];"),
			slot.optional(
				"show",
				line("show", ["IO.println(Arrays.toString(pre));", slot.optional("o1", output("[0, 3, 4, 8, 9, 14, 23]"))]),
			),
			slot.optional("lr", line("lr", "int l = 2, r = 4;")),
			slot.optional("q", line("q", ["IO.println(pre[r + 1] - pre[l]);", slot.optional("o2", output("10"))])),
		),
		flow: [
			on("range").focus("a"),
			on("longer").focus("pre").cursor("a.length + 1"),
			on("zero").nth(1).cursor("// pre[0] = 0"),
			on("total").focus("for", "build").cursor("pre[i] + a[i]"),
			on("Here").slots({ show: "shown", o1: "shown" }).focus("show"),
			on("index").slots({ lr: "shown" }).focus("lr"),
			on("minus").nth(1).slots({ q: "shown" }).focus("q").cursor("pre[r + 1] - pre[l]"),
			on("Fourteen").slots({ o2: "shown" }).sound("success"),
			on("Building").focus("for", "build"),
			on("query").focus("q"),
			on("overflow").focus.all(),
		],
	},
})

const subarraySum = section("subarray-sum-k", {
	transcript: `
		To **count** the subarrays that add up to k, pair prefix sums with a HashMap.
		This handles negative numbers, which break a sliding window.

		If the running sum is four and k is three, every earlier prefix sum of one closes a match.
		So the map counts how often each prefix sum appeared, seeded with zero once for the empty prefix.

		One pass, O of n time and space. There are three matches here.
	`,
	code: {
		animation: stack(
			line("decl", "int[] a = { 1, 2, 1, -1, 2 };"),
			line("k", "int k = 3, sum = 0, count = 0;"),
			line("map", "Map<Integer, Integer> seen = new HashMap<>();"),
			line("seed", "seen.put(0, 1);   // empty prefix"),
			line("for", "for (int x : a) {"),
			line("add", "    sum += x;"),
			line("look", "    count += seen.getOrDefault(sum - k, 0);"),
			line("merge", "    seen.merge(sum, 1, Integer::sum);"),
			line("close", "}"),
			slot.optional("ps", line("ps", ["IO.println(seen);", slot.optional("o1", output("{0=1, 1=1, 3=2, 4=1, 5=1}"))])),
			slot.optional("p", line("p", ["IO.println(count);", slot.optional("o2", output("3"))])),
		),
		flow: [
			on("count").nth(1).focus("k", "look").cursor("count +="),
			on("HashMap").focus("map").cursor("HashMap"),
			on("negative").focus("decl").cursor("-1"),
			on("running").focus("add").cursor("sum += x"),
			on("earlier").focus("look").cursor("sum - k"),
			on("often").focus("merge").cursor("merge"),
			on("seeded").focus("seed").cursor("put(0, 1)"),
			on("pass").slots({ ps: "shown", o1: "shown" }).focus("ps"),
			on("matches").slots({ p: "shown", o2: "shown" }).focus("p").sound("success"),
		],
	},
})

const monotonicStack = section("monotonic-stack", {
	transcript: `
		Next greater element, or days until a warmer day? Reach for a **monotonic stack**.
		It holds the indexes still waiting for an answer.

		Walk left to right. While the new value beats the one on top, pop it and fill in its answer.
		Then push the new index.

		Here, four arrives and settles both twos at once. Three never meets anyone bigger, so it keeps minus one.
		Each index goes on and comes off at most once, so it's O of n.
	`,
	code: {
		animation: stack(
			line("a", "int[] a = { 2, 1, 2, 4, 3 };"),
			line("next", "int[] next = new int[a.length];"),
			line("fill", "Arrays.fill(next, -1);"),
			line("stack", "Deque<Integer> stack = new ArrayDeque<>();   // indexes"),
			line("for", "for (int i = 0; i < a.length; i++) {"),
			line("while", "    while (!stack.isEmpty() && a[stack.peek()] < a[i])"),
			line("pop", "        next[stack.pop()] = a[i];"),
			line("push", "    stack.push(i);"),
			line("close", "}"),
			slot.optional(
				"p",
				line("p", ["IO.println(Arrays.toString(next));", slot.optional("out", output("[4, 2, 4, -1, -1]"))]),
			),
		),
		flow: [
			on("greater").focus("a", "next"),
			on("monotonic").focus("stack").cursor("ArrayDeque"),
			on("indexes").nth(1).cursor("// indexes"),
			on("Walk").focus("for"),
			on("beats").focus("while").cursor("a[stack.peek()] < a[i]"),
			on("pop").focus("pop").cursor("stack.pop()").sound("pop"),
			on("push").focus("push").cursor("stack.push(i)"),
			on("settles").slots({ p: "shown", out: "shown" }).focus("p").sound("whoosh"),
			on("minus").focus("fill").cursor("-1"),
			on("comes").focus.all(),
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
		description: "Two pointers, sliding windows, prefix sums and monotonic stacks",
		order: 84,
	},
)

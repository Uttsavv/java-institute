import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const arraysClass = section("arrays-class", {
	transcript: `
		You already know \`Arrays.toString\`. The Arrays class has a few more tools you'll reach for in almost every problem.

		Sort works in place in O of n log n. Give it two extra indexes and it sorts only that range.
		The start is included and the end is excluded, so here only the middle three items move.

		Fill sets every slot to one value, which is handy for marking distances as unknown with minus one.
		And \`copyOfRange\` copies a slice into a brand new array, again with the end excluded.

		For a grid, plain toString shows gibberish for each row.
		While debugging, use \`deepToString\` to see nested arrays properly.
	`,
	code: {
		animation: stack(
			line("decl", "int[] a = { 5, 2, 9, 1, 7 };"),
			line("sort", "Arrays.sort(a, 1, 4);           // O(n log n), a[1..3]"),
			slot.optional("p", line("p", ["IO.println(Arrays.toString(a));", slot.optional("o", output("[5, 1, 2, 9, 7]"))])),
			slot.optional("dist", line("dist", "int[] dist = new int[4];")),
			slot.optional("dist", line("fill", "Arrays.fill(dist, -1);          // [-1, -1, -1, -1]")),
			slot.optional("copy", line("copy", "int[] part = Arrays.copyOfRange(a, 1, 3);  // [1, 2]")),
			slot.optional("grid", line("grid", "int[][] grid = { { 1, 2 }, { 3, 4 } };")),
			slot.optional(
				"gp",
				line("gp", [
					"IO.println(Arrays.",
					slot("how", { flat: "toString", deep: "deepToString" }),
					"(grid));",
					slot.optional("o1", output("[[I@2a139a55, [I@15db9742]")),
					slot.optional("o2", output("[[1, 2], [3, 4]]")),
				]),
			),
		),
		flow: [
			on("tools").focus.all(),
			on("place").focus("sort").cursor("Arrays.sort"),
			on("indexes").bright("1, 4"),
			on("middle").slots({ p: "shown", o: "shown" }).focus("sort", "p"),
			on("slot").slots({ dist: "shown" }).focus("dist", "fill").cursor("Arrays.fill"),
			on("minus").bright("-1", { nth: 1 }),
			on("slice").slots({ copy: "shown" }).focus("copy").cursor("copyOfRange"),
			on("grid").slots({ grid: "shown", gp: "shown" }).focus("grid", "gp"),
			on("gibberish").slots({ o1: "shown" }).sound("derp"),
			on("nested").slots({ how: "deep", o1: "hidden", o2: "shown" }).cursor("deepToString").sound("success"),
		],
	},
})

const asListSearch = section("aslist-and-binary-search", {
	transcript: `
		Two more Arrays methods come with surprises.

		You've seen that \`Arrays.asList\` gives a **fixed size** view, so adding throws.
		When you need a list that grows, copy it into a new ArrayList.
		The DSA trap is primitives. Hand it an int array and you don't get a list of numbers.
		You get a list with one element, the array itself, because generics only hold objects.

		Second, \`binarySearch\` finds a value in a sorted array in O of log n.
		When the value is present, you get its index.
		When it's missing, you get a **negative** number: minus the insertion point, minus one.
		Four belongs at index two, so you get minus three.
		Undo that formula to learn where to insert.
		With duplicates, it may return any matching index, so write your own search when you need the first one.
	`,
	code: {
		animation: stack(
			line("arr", "Integer[] arr = { 3, 1, 2 };"),
			line("view", "List<Integer> view = Arrays.asList(arr);"),
			slot.optional("add", line("add", "view.add(4);        // UnsupportedOperationException")),
			slot.optional("copy", line("copy", "var list = new ArrayList<>(Arrays.asList(arr));  // growable")),
			slot.optional("prim", line("prim", "int[] raw = { 3, 1, 2 };")),
			slot.optional(
				"prim",
				line("one", ["IO.println(Arrays.asList(raw).size());  // List<int[]>", slot.optional("o0", output("1"))]),
			),
			slot.optional("sorted", line("sorted", "int[] sorted = { 1, 3, 5, 7 };")),
			slot.optional(
				"hit",
				line("hit", ["IO.println(Arrays.binarySearch(sorted, 5));", slot.optional("o1", output("2"))]),
			),
			slot.optional(
				"miss",
				line("miss", ["IO.println(Arrays.binarySearch(sorted, 4));", slot.optional("o2", output("-3"))]),
			),
			slot.optional("at", line("at", "int at = -Arrays.binarySearch(sorted, 4) - 1;  // 2")),
		),
		flow: [
			on("surprises").focus.all(),
			on("fixed")
				.focus("view", "add")
				.cursor("Arrays.asList")
				.squiggle("view.add(4)", { color: "red" })
				.slots({ add: "shown" }),
			on("grows").slots({ copy: "shown" }).focus("copy").cursor("ArrayList"),
			on("primitives").slots({ prim: "shown" }).focus("prim", "one").cursor("Arrays.asList(raw)"),
			on("element").slots({ o0: "shown" }).bright("List<int[]>").sound("derp"),
			on("sorted").nth(1).slots({ sorted: "shown" }).focus("sorted"),
			on("present").slots({ hit: "shown", o1: "shown" }).focus("hit"),
			on("negative").slots({ miss: "shown", o2: "shown" }).focus("miss"),
			on("Four").bright("4", { nth: 2 }),
			on("Undo").slots({ at: "shown" }).focus("at").cursor("- 1"),
			on("duplicates").focus("hit", "miss"),
		],
	},
})

const collectionsClass = section("collections-class", {
	transcript: `
		For lists, the matching helper class is \`Collections\`, with an s on the end.

		Sort puts a list in ascending order. It's a stable sort, so equal items keep their relative order.
		Reverse flips the list in place in O of n.
		Swap exchanges the items at two indexes, the core move of many in place algorithms.

		Max and min scan the list once and hand back the largest and smallest.
		Frequency counts how often a value appears. Here the number one shows up twice.

		And \`nCopies\` builds a list of repeated values.
		That list is read only, so wrap it in an ArrayList when you want to change it.
	`,
	code: {
		animation: stack(
			line("decl", "List<Integer> nums = new ArrayList<>(List.of(4, 1, 3, 1));"),
			slot.optional("sort", line("sort", "Collections.sort(nums);         // [1, 1, 3, 4]")),
			slot.optional("rev", line("rev", "Collections.reverse(nums);      // [4, 3, 1, 1]")),
			slot.optional("swap", line("swap", "Collections.swap(nums, 0, 3);   // [1, 3, 1, 4]")),
			slot.optional(
				"mm",
				line("mm", [
					'IO.println(Collections.max(nums) + " " + Collections.min(nums));',
					slot.optional("o1", output("4 1")),
				]),
			),
			slot.optional(
				"freq",
				line("freq", ["IO.println(Collections.frequency(nums, 1));", slot.optional("o2", output("2"))]),
			),
			slot.optional("zeros", line("zeros", "var zeros = new ArrayList<>(Collections.nCopies(3, 0));  // [0, 0, 0]")),
		),
		flow: [
			on("helper").focus.all(),
			on("Sort").slots({ sort: "shown" }).focus("sort").cursor("Collections.sort"),
			on("stable").bright("[1, 1, 3, 4]"),
			on("Reverse").slots({ rev: "shown" }).focus("rev"),
			on("Swap").slots({ swap: "shown" }).focus("swap").bright("0, 3"),
			on("Max").slots({ mm: "shown", o1: "shown" }).focus("mm"),
			on("Frequency").slots({ freq: "shown" }).focus("freq"),
			on("twice").slots({ o2: "shown" }),
			on("nCopies").slots({ zeros: "shown" }).focus("zeros").cursor("Collections.nCopies"),
			on("read").cursor("ArrayList", { nth: 2 }),
		],
	},
})

const comparators = section("comparators", {
	transcript: `
		Sorting objects needs a **Comparator**. You could write one by hand as a lambda, but the factory methods read better.

		\`Comparator.comparingInt\` takes a function that pulls out an int key, here the cost.
		Lint and deploy both cost three. Sorting objects is stable, so they stay in the order they started in.

		To break ties on purpose, chain \`thenComparing\` with a second key.
		Now deploy comes before lint, alphabetically.

		Need the opposite order? Add \`reversed\` at the end.
		It flips the whole chain, so cost goes from high to low and names go backwards too.
	`,
	code: {
		animation: stack(
			line("rec", "record Task(String name, int cost) {}"),
			line("list", 'var tasks = new ArrayList<>(List.of(new Task("lint", 3),'),
			line("list2", '    new Task("build", 5), new Task("deploy", 3)));'),
			line("sort", ["tasks.sort(Comparator.comparingInt(Task::cost)", slot("e1", { done: ");", more: "" })]),
			slot.optional("thenBy", line("then", ["    .thenComparing(Task::name)", slot("e2", { done: ");", more: "" })])),
			slot.optional("rev", line("rev", "    .reversed());")),
			line("res", [
				"// ",
				slot("order", {
					byCost: "lint, deploy, build",
					byName: "deploy, lint, build",
					reversed: "build, lint, deploy",
				}),
			]),
		),
		flow: [
			on("factory").focus("sort"),
			on("key").cursor("Task::cost"),
			on("Lint").focus("res", "list", "list2").bright("lint, deploy"),
			on("ties").slots({ e1: "more", thenBy: "shown" }).focus("sort", "then").cursor("thenComparing"),
			on("alphabetically").slots({ order: "byName" }).focus("res").bright("deploy, lint"),
			on("opposite").slots({ e2: "more", rev: "shown" }).focus("sort", "then", "rev").cursor("reversed"),
			on("backwards").slots({ order: "reversed" }).focus("res").sound("whoosh"),
		],
	},
})

const intervals = section("interval-comparators", {
	transcript: `
		Interval problems almost always begin by sorting on the start.
		An array of int arrays holds objects, so \`Arrays.sort\` accepts a comparator lambda here.
		Each element is a pair, so compare their first items.

		Plenty of solutions write that comparator as a subtraction. It usually works, but it can **overflow**.
		Negative two billion minus two billion wraps around to a positive number,
		so the comparator claims the smaller value is bigger, and the sort quietly comes out wrong.

		\`Integer.compare\` never overflows. Use it, or \`Comparator.comparingInt\`, and the intervals come out in order.
	`,
	code: {
		animation: stack(
			line("decl", "int[][] iv = { { 5, 8 }, { 1, 3 }, { 2, 6 } };"),
			line("sort", [
				"Arrays.sort(iv, (p, q) -> ",
				slot("cmp", { minus: "p[0] - q[0]", safe: "Integer.compare(p[0], q[0])" }),
				");",
			]),
			line("p", ["IO.println(Arrays.deepToString(iv));", slot.optional("o1", output("[[1, 3], [2, 6], [5, 8]]"))]),
			slot.optional("demo", line("vals", "int small = -2_000_000_000, big = 2_000_000_000;")),
			slot.optional(
				"demo",
				line("diff", [
					"IO.println(",
					slot("op", { minus: "small - big", safe: "Integer.compare(small, big)" }),
					");",
					slot.optional("o2", output("294967296")),
					slot.optional("o3", output("-1")),
				]),
			),
		),
		flow: [
			on("Interval").nth(1).focus("decl"),
			on("lambda").focus("sort").cursor("(p, q) ->"),
			on("pair").bright("p[0] - q[0]"),
			on("overflow").slots({ demo: "shown" }).focus("vals", "diff"),
			on("wraps").slots({ o2: "shown" }).sound("derp"),
			on("wrong").squiggle("p[0] - q[0]", { color: "red" }).focus("sort"),
			on("never").slots({ cmp: "safe", op: "safe", o2: "hidden", o3: "shown" }).cursor("Integer.compare"),
			on("order").slots({ o1: "shown" }).focus("p").sound("success"),
		],
	},
})

const descending = section("descending-primitives", {
	transcript: `
		Here's a classic snag. You want an int array sorted from largest to smallest,
		so you pass \`Collections.reverseOrder\` to sort. It doesn't compile.
		A comparator works on objects, and int is a primitive, so the sort methods for int arrays take no comparator at all.

		One fix is an \`Integer\` array. Boxed values are objects, so the comparator is accepted.
		The cost is memory and speed, since every number lives in its own box.

		The other fix keeps the primitives. Sort ascending as usual,
		then reverse in place with two pointers that swap and walk toward the middle.
		That's just O of n extra work, with no boxing.
	`,
	code: {
		animation: stack(
			line("a", "int[] a = { 3, 1, 2 };"),
			slot.optional("bad", line("bad", "Arrays.sort(a, Collections.reverseOrder());  // compile error")),
			slot.optional("boxed", line("boxed", "Integer[] boxed = { 3, 1, 2 };")),
			slot.optional(
				"boxed",
				line("bsort", ["Arrays.sort(boxed, Collections.reverseOrder());", slot.optional("o1", output("[3, 2, 1]"))]),
			),
			slot.optional("asc", line("asc", "Arrays.sort(a);")),
			slot.optional("loop", line("loop", "for (int i = 0, j = a.length - 1; i < j; i++, j--) {")),
			slot.optional("loop", line("swap", "    int t = a[i]; a[i] = a[j]; a[j] = t;")),
			slot.optional("loop", line("close", "}")),
			slot.optional("p", line("p", ["IO.println(Arrays.toString(a));", slot.optional("o2", output("[3, 2, 1]"))])),
		),
		flow: [
			on("snag").focus("a"),
			on("pass").slots({ bad: "shown" }).focus("bad").cursor("Collections.reverseOrder"),
			on("compile").squiggle("Arrays.sort(a, Collections.reverseOrder())", { color: "red" }).sound("error"),
			on("primitive").bright("int[]"),
			on("Integer").slots({ bad: "hidden", boxed: "shown" }).focus("boxed", "bsort").cursor("Integer[]"),
			on("accepted").slots({ o1: "shown" }),
			on("memory").bright("Integer[]"),
			on("ascending").slots({ asc: "shown" }).focus("asc"),
			on("pointers").slots({ loop: "shown" }).focus("loop", "swap", "close").cursor("i < j"),
			on("boxing").slots({ p: "shown", o2: "shown" }).focus("p").sound("success"),
		],
	},
})

const builder = section("string-builder", {
	transcript: `
		Strings are immutable. So adding to a string in a loop builds a brand new string every time,
		copying everything so far. Over n steps that's O of n squared work.

		A \`StringBuilder\` keeps a growable buffer instead.
		Appending is amortized constant time, so the whole loop is O of n.

		It also edits in place. Reverse flips it, the usual way to reverse a string in Java.
		\`setCharAt\` replaces one character.
		\`deleteCharAt\` removes one, which is handy for backtracking when you undo your last choice.
		And insert puts something at any index, though it shifts everything after it.
		Call toString when you need a real String back.
	`,
	code: {
		animation: stack(
			line("s", 'String s = "";'),
			line("cat", "for (int i = 0; i < 3; i++) s += i;     // O(n^2) copying"),
			slot.optional("sb", line("sb", "var sb = new StringBuilder();")),
			slot.optional("sb", line("app", "for (int i = 0; i < 3; i++) sb.append(i);  // O(n)")),
			slot.optional("rev", line("rev", "sb.reverse();                      // 210")),
			slot.optional("set", line("set", "sb.setCharAt(0, 'X');              // X10")),
			slot.optional("del", line("del", "sb.deleteCharAt(sb.length() - 1);  // X1")),
			slot.optional("ins", line("ins", "sb.insert(0, '#');                 // #X1")),
			slot.optional("p", line("p", ["IO.println(sb.toString());", slot.optional("o", output("#X1"))])),
		),
		flow: [
			on("immutable").focus("s"),
			on("copying").focus("cat").cursor("s += i").squiggle("O(n^2)", { color: "red" }),
			on("growable").slots({ sb: "shown" }).focus("sb").cursor("StringBuilder"),
			on("Appending").focus("app").cursor("sb.append"),
			on("Reverse").nth(1).slots({ rev: "shown" }).focus("rev"),
			on("setCharAt").slots({ set: "shown" }).focus("set"),
			on("deleteCharAt").slots({ del: "shown" }).focus("del"),
			on("insert").slots({ ins: "shown" }).focus("ins"),
			on("toString").slots({ p: "shown", o: "shown" }).focus("p").cursor("toString"),
		],
	},
})

const chars = section("chars-and-counts", {
	transcript: `
		Many string problems only use lowercase letters.
		Then a plain array of twenty six ints beats a HashMap for counting.

		A char is really a number, so subtracting the char a gives zero for a, one for b, and so on up to twenty five.
		That's your index. \`toCharArray\` hands you the characters to loop over.
		Banana has three a's and two n's.

		When input is messier, \`Character.isDigit\` and \`isLetter\` tell you what kind of character you have.

		To turn a char array back into a string, use \`String.valueOf\`.
		Sorting the characters first is also how you build a key for grouping anagrams.
	`,
	code: {
		animation: stack(
			line("word", 'String word = "banana";'),
			line("count", "int[] count = new int[26];"),
			line("loop", "for (char c : word.toCharArray()) count[c - 'a']++;"),
			slot.optional(
				"p",
				line("p", ["IO.println(count[0] + \" \" + count['n' - 'a']);", slot.optional("o1", output("3 2"))]),
			),
			slot.optional("dig", line("dig", ["IO.println(Character.isDigit('7'));", slot.optional("o2", output("true"))])),
			slot.optional("dig", line("let", ["IO.println(Character.isLetter('7'));", slot.optional("o3", output("false"))])),
			slot.optional("cs", line("cs", "char[] cs = word.toCharArray();")),
			slot.optional("cs", line("sort", "Arrays.sort(cs);")),
			slot.optional("cs", line("key", ["IO.println(String.valueOf(cs));", slot.optional("o4", output("aaabnn"))])),
		),
		flow: [
			on("lowercase").focus("word"),
			on("twenty").nth(1).focus("count").bright("26"),
			on("subtracting").focus("loop").cursor("c - 'a'"),
			on("toCharArray").cursor("toCharArray", { nth: 1 }),
			on("Banana").slots({ p: "shown", o1: "shown" }).focus("p"),
			on("messier").slots({ dig: "shown", o2: "shown", o3: "shown" }).focus("dig", "let"),
			on("turn").slots({ cs: "shown" }).focus("cs", "key").cursor("String.valueOf"),
			on("anagrams").slots({ o4: "shown" }).focus("sort", "key"),
		],
	},
})

export default chapter(
	"dsa-toolkit",
	"The DSA Toolkit",
	[
		group("dsa-toolkit-arrays", "Arrays and Collections", [arraysClass, asListSearch, collectionsClass]),
		group("dsa-toolkit-sorting", "Sorting Your Way", [comparators, intervals, descending]),
		group("dsa-toolkit-strings", "Strings and Chars", [builder, chars]),
	],
	{
		description: "Arrays and Collections helpers, comparators, descending sorts, StringBuilder and char counting",
		order: 82,
	},
)

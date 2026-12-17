import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const arraysClass = section("arrays-class", {
	transcript: `
		The \`Arrays\` class is your pocket knife for arrays.

		Sort works in place in O of n log n. Give it two indexes and it sorts just that range.
		The end index is excluded, so only the middle three move.

		Fill sets every slot to one value, like minus one for unvisited.
		\`copyOfRange\` copies a slice, end excluded again.

		For a grid, plain toString prints memory addresses. Use \`deepToString\` instead.
	`,
	code: {
		animation: stack(
			line("decl", "int[] a = { 5, 2, 9, 1, 7 };"),
			line("sort", "Arrays.sort(a, 1, 4);              // O(n log n)"),
			line("p", ["IO.println(Arrays.toString(a));", slot.optional("o1", output("[5, 1, 2, 9, 7]"))]),
			slot.optional("fill", line("dist", "int[] dist = new int[4];")),
			slot.optional("fill", line("fill", "Arrays.fill(dist, -1);")),
			slot.optional(
				"fill",
				line("pd", ["IO.println(Arrays.toString(dist));", slot.optional("o2", output("[-1, -1, -1, -1]"))]),
			),
			slot.optional(
				"copy",
				line("copy", [
					"IO.println(Arrays.toString(Arrays.copyOfRange(a, 1, 3)));",
					slot.optional("o3", output("[1, 2]")),
				]),
			),
			slot.optional("grid", line("grid", "int[][] grid = { { 1, 2 }, { 3, 4 } };")),
			slot.optional(
				"grid",
				line("gp", [
					"IO.println(Arrays.",
					slot("how", { flat: "toString", deep: "deepToString" }),
					"(grid));",
					slot.optional("o4", output("[[I@2a139a55, [I@15db9742]")),
					slot.optional("o5", output("[[1, 2], [3, 4]]")),
				]),
			),
		),
		flow: [
			on("pocket").focus("decl"),
			on("Sort").focus("sort").cursor("Arrays.sort"),
			on("range").bright("1, 4"),
			on("excluded").nth(1).cursor("4)"),
			on("three").slots({ o1: "shown" }).focus("sort", "p").sound("pop"),
			on("Fill").slots({ fill: "shown" }).focus("dist", "fill", "pd").cursor("Arrays.fill"),
			on("unvisited").slots({ o2: "shown" }).bright("-1", { nth: 1 }),
			on("copyOfRange").slots({ copy: "shown", o3: "shown" }).focus("copy").cursor("copyOfRange"),
			on("grid").slots({ grid: "shown" }).focus("grid", "gp"),
			on("addresses").slots({ o4: "shown" }).sound("derp"),
			on("deepToString").slots({ how: "deep", o4: "hidden", o5: "shown" }).cursor("deepToString").sound("whoosh"),
		],
	},
})

const asListSearch = section("aslist-and-binary-search", {
	transcript: `
		\`Arrays.asList\` wraps an array in a **fixed size** list. Call add and it throws.
		Copy it into an ArrayList when you need to grow.
		And never hand it an int array. You get a list with one element: the array itself.

		\`binarySearch\` finds a value in a sorted array in O of log n. A hit returns the index.
		A miss returns minus the insertion point, minus one.
		Four belongs at index two, so you get minus three.
	`,
	code: {
		animation: stack(
			line("arr", "Integer[] arr = { 3, 1, 2 };"),
			line("view", "List<Integer> view = Arrays.asList(arr);"),
			slot.optional("add", line("add", ["view.add(4);", slot.optional("o1", output("UnsupportedOperationException"))])),
			slot.optional("copy", line("copy", "var list = new ArrayList<>(view);")),
			slot.optional("raw", line("raw", "int[] raw = { 3, 1, 2 };")),
			slot.optional("raw", line("one", ["IO.println(Arrays.asList(raw).size());", slot.optional("o2", output("1"))])),
			slot.optional("bs", line("sorted", "int[] sorted = { 1, 3, 5, 7 };")),
			slot.optional(
				"bs",
				line("hit", ["IO.println(Arrays.binarySearch(sorted, 5));", slot.optional("o3", output("2"))]),
			),
			slot.optional(
				"miss",
				line("miss", ["IO.println(Arrays.binarySearch(sorted, 4));", slot.optional("o4", output("-3"))]),
			),
		),
		flow: [
			on("fixed").focus("view").cursor("Arrays.asList"),
			on("throws")
				.slots({ add: "shown", o1: "shown" })
				.focus("add")
				.squiggle("view.add(4)", { color: "red" })
				.sound("derp"),
			on("Copy").slots({ copy: "shown" }).focus("copy").cursor("ArrayList").sound("whoosh"),
			on("never").slots({ raw: "shown" }).focus("raw", "one").cursor("Arrays.asList(raw)"),
			on("itself").slots({ o2: "shown" }).squiggle("Arrays.asList(raw)", { color: "red" }).sound("derp"),
			on("binarySearch").slots({ bs: "shown" }).focus("sorted", "hit").cursor("binarySearch"),
			on("hit").slots({ o3: "shown" }).sound("pop"),
			on("miss").slots({ miss: "shown" }).focus("sorted", "miss"),
			on("Four").cursor("4)", { nth: 2 }),
			on("three").slots({ o4: "shown" }).sound("pop"),
		],
	},
})

const collectionsClass = section("collections-class", {
	transcript: `
		For lists, the toolbox is \`Collections\`, with an s on the end.

		Sort is stable, so equal items keep their order. Reverse flips the list in place.
		Swap trades two positions, the core move of in place algorithms.

		Max scans once for the biggest. Frequency counts a value: one shows up twice.

		And \`nCopies\` builds a repeated list, but it's read only, so copy it before you change it.
	`,
	code: {
		animation: stack(
			line("decl", "var nums = new ArrayList<>(List.of(4, 1, 3, 1));"),
			slot.optional("sort", line("sort", "Collections.sort(nums);")),
			slot.optional("rev", line("rev", "Collections.reverse(nums);")),
			slot.optional("swap", line("swap", "Collections.swap(nums, 0, 3);")),
			line("p", [
				"IO.println(nums);",
				slot.optional("s0", output("[4, 1, 3, 1]")),
				slot.optional("s1", output("[1, 1, 3, 4]")),
				slot.optional("s2", output("[4, 3, 1, 1]")),
				slot.optional("s3", output("[1, 3, 1, 4]")),
			]),
			slot.optional("max", line("max", ["IO.println(Collections.max(nums));", slot.optional("o1", output("4"))])),
			slot.optional(
				"freq",
				line("freq", ["IO.println(Collections.frequency(nums, 1));", slot.optional("o2", output("2"))]),
			),
			slot.optional("zeros", line("zeros", "var zeros = new ArrayList<>(Collections.nCopies(3, 0));")),
			slot.optional("zeros", line("pz", ["IO.println(zeros);", slot.optional("o3", output("[0, 0, 0]"))])),
		),
		flow: [
			on("toolbox").slots({ s0: "shown" }).focus("decl", "p"),
			on("Sort").slots({ sort: "shown", s0: "hidden", s1: "shown" }).focus("sort", "p").cursor("Collections.sort"),
			on("Reverse").slots({ rev: "shown", s1: "hidden", s2: "shown" }).focus("rev", "p").sound("whoosh"),
			on("Swap").slots({ swap: "shown", s2: "hidden", s3: "shown" }).focus("swap", "p").bright("0, 3"),
			on("Max").slots({ max: "shown", o1: "shown" }).focus("max").cursor("Collections.max"),
			on("Frequency").slots({ freq: "shown" }).focus("freq").cursor("frequency"),
			on("twice").slots({ o2: "shown" }).sound("pop"),
			on("nCopies").slots({ zeros: "shown", o3: "shown" }).focus("zeros", "pz").cursor("nCopies"),
			on("read").cursor("new ArrayList<>(Collections"),
		],
	},
})

const comparators = section("comparators", {
	transcript: `
		Sorting objects needs a **Comparator**. Skip the hand written lambda and use the factories.

		\`comparingInt\` sorts by an int key, here the cost.
		Lint and deploy tie at three and keep their original order, because object sorts are stable.

		\`thenComparing\` breaks the tie by name.

		Then \`reversed\` flips the result. The gotcha: it flips the whole chain, not just the last key.
	`,
	code: {
		animation: stack(
			line("rec", "record Task(String name, int cost) {}"),
			line("list", 'var tasks = new ArrayList<>(List.of(new Task("lint", 3),'),
			line("list2", '    new Task("build", 5), new Task("deploy", 3)));'),
			line("sort", ["tasks.sort(Comparator.comparingInt(Task::cost)", slot("e1", { done: ");", more: "" })]),
			slot.optional("thenBy", line("then", ["    .thenComparing(Task::name)", slot("e2", { done: ");", more: "" })])),
			slot.optional("rev", line("rev", "    .reversed());")),
			line("p", [
				"IO.println(tasks.stream().map(Task::name).toList());",
				slot.optional("o1", output("[lint, deploy, build]")),
				slot.optional("o2", output("[deploy, lint, build]")),
				slot.optional("o3", output("[build, lint, deploy]")),
			]),
		),
		flow: [
			on("Comparator").focus("sort"),
			on("key").cursor("Task::cost"),
			on("Lint").slots({ o1: "shown" }).focus("list", "list2", "p"),
			on("stable").bright("lint, deploy"),
			on("thenComparing")
				.slots({ e1: "more", thenBy: "shown", o1: "hidden", o2: "shown" })
				.focus("sort", "then", "p")
				.cursor("thenComparing")
				.sound("pop"),
			on("reversed")
				.nth(1)
				.slots({ e2: "more", rev: "shown", o2: "hidden", o3: "shown" })
				.focus("sort", "then", "rev", "p"),
			on("whole").bright("build, lint, deploy").sound("derp"),
		],
	},
})

const sortingTraps = section("interval-comparators", {
	transcript: `
		Two sorting traps.

		Interval problems sort pairs by their start. Writing the comparator as a subtraction looks neat,
		but subtraction can **overflow** and flip the sign. Then the sort is quietly wrong.
		\`Integer.compare\` never overflows.

		Second, an int array won't take a comparator at all, so reverse order is a compile error.
		Sort ascending, then reverse it yourself with two pointers. No boxing needed.
	`,
	code: {
		animation: slot("view", {
			iv: stack(
				line("decl", "int[][] iv = { { 5, 8 }, { 1, 3 }, { 2, 6 } };"),
				line("sort", [
					"Arrays.sort(iv, (p, q) -> ",
					slot("cmp", { minus: "p[0] - q[0]", safe: "Integer.compare(p[0], q[0])" }),
					");",
				]),
				line("p", ["IO.println(Arrays.deepToString(iv));", slot.optional("o1", output("[[1, 3], [2, 6], [5, 8]]"))]),
				slot.optional(
					"ov",
					line("ov", ["IO.println(-2_000_000_000 - 2_000_000_000);", slot.optional("o2", output("294967296"))]),
				),
			),
			desc: stack(
				line("a", "int[] a = { 3, 1, 4, 2 };"),
				line("sort", ["Arrays.sort(a", slot("how", { bad: ", Collections.reverseOrder());", good: ");" })]),
				slot.optional("loop", line("for", "for (int i = 0, j = a.length - 1; i < j; i++, j--) {")),
				slot.optional("loop", line("swap", "    int t = a[i]; a[i] = a[j]; a[j] = t;")),
				slot.optional("loop", line("close", "}")),
				slot.optional(
					"loop",
					line("pa", ["IO.println(Arrays.toString(a));", slot.optional("o3", output("[4, 3, 2, 1]"))]),
				),
			),
		}),
		flow: [
			on("Interval").focus("decl", "sort"),
			on("subtraction").nth(1).cursor("p[0] - q[0]"),
			on("overflow").slots({ ov: "shown", o2: "shown" }).focus("ov").sound("derp"),
			on("wrong").squiggle("p[0] - q[0]", { color: "red" }).focus("sort"),
			on("never").slots({ cmp: "safe", o1: "shown" }).focus("sort", "p").cursor("Integer.compare").sound("whoosh"),
			on("Second").slots({ view: "desc" }).focus("a", "sort"),
			on("error").squiggle("Collections.reverseOrder()", { color: "red" }).sound("error"),
			on("ascending").slots({ how: "good" }).focus("sort").sound("whoosh"),
			on("pointers").slots({ loop: "shown" }).focus("for", "swap", "close").cursor("i < j"),
			on("boxing").slots({ o3: "shown" }).focus("pa").sound("success"),
		],
	},
})

const stringMethods = section("string-methods", {
	transcript: `
		A few string methods you'll use every day.

		\`charAt\` grabs one character. \`substring\` slices from a begin index up to an end that's **excluded**,
		so zero to three is pan. Leave off the end and it runs to the finish.
		\`indexOf\` tells you where a piece starts, or minus one when it's missing.

		\`split\` chops a string into an array, and \`String.join\` glues it back.
		Careful: split takes a regex, so a plain dot matches everything. Escape it.
	`,
	code: {
		animation: stack(
			line("s", 'String s = "pancake";'),
			slot.optional("c", line("c", ["IO.println(s.charAt(3));", slot.optional("o1", output("c"))])),
			slot.optional("sub", line("sub", ["IO.println(s.substring(0, 3));", slot.optional("o2", output("pan"))])),
			slot.optional("tail", line("tail", ["IO.println(s.substring(3));", slot.optional("o3", output("cake"))])),
			slot.optional("idx", line("idx", ['IO.println(s.indexOf("waffle"));', slot.optional("o4", output("-1"))])),
			slot.optional("split", line("split", 'String[] parts = "eggs,milk,jam".split(",");')),
			slot.optional(
				"split",
				line("join", ['IO.println(String.join(" + ", parts));', slot.optional("o5", output("eggs + milk + jam"))]),
			),
			slot.optional(
				"dot",
				line("dot", [
					'IO.println("a.b".split("',
					slot("re", { bad: ".", good: "\\\\." }),
					'").length);',
					slot.optional("o6", output("0")),
					slot.optional("o7", output("2")),
				]),
			),
		),
		flow: [
			on("every").focus("s"),
			on("grabs").slots({ c: "shown", o1: "shown" }).focus("c").cursor("charAt"),
			on("slices").slots({ sub: "shown" }).focus("sub").cursor("substring"),
			on("excluded").bright("0, 3"),
			on("pan").nth(1).slots({ o2: "shown" }).sound("pop"),
			on("Leave").slots({ tail: "shown", o3: "shown" }).focus("tail"),
			on("indexOf").slots({ idx: "shown" }).focus("idx").cursor("indexOf"),
			on("missing").slots({ o4: "shown" }).sound("pop"),
			on("chops").slots({ split: "shown" }).focus("split").cursor("split"),
			on("glues").slots({ o5: "shown" }).focus("join").cursor("String.join"),
			on("regex").slots({ dot: "shown", o6: "shown" }).focus("dot"),
			on("everything").squiggle('"."', { color: "red" }).sound("derp"),
			on("Escape").slots({ re: "good", o6: "hidden", o7: "shown" }).sound("whoosh"),
		],
	},
})

const stringCompare = section("string-comparison", {
	transcript: `
		Here's the most famous Java bug. Double equals on strings checks for the **same object**, not the same letters.

		Two literals share one object, so it seems to work.
		But a string built at runtime, like a substring, is a fresh object, and double equals says false.
		Always compare text with \`equals\`.

		For ordering, \`compareTo\` returns a negative number, zero, or a positive one. Trust the sign, not the size.
	`,
	code: {
		animation: stack(
			line("a", 'String a = "cake";'),
			line("b", ["String b = ", slot("src", { lit: '"cake";', sub: '"pancake".substring(3);' })]),
			line("eq", [
				"IO.println(",
				slot("cmp", { same: "a == b", equals: "a.equals(b)" }),
				");",
				slot.optional("o1", output("true")),
				slot.optional("o2", output("false")),
				slot.optional("o3", output("true")),
			]),
			slot.optional("ord", line("ab", ['IO.println("apple".compareTo("banana"));', slot.optional("o4", output("-1"))])),
			slot.optional("ord", line("pp", ['IO.println("pear".compareTo("pear"));', slot.optional("o5", output("0"))])),
		),
		flow: [
			on("famous").focus("eq").cursor("=="),
			on("literals").slots({ o1: "shown" }).focus("a", "b", "eq"),
			on("runtime").slots({ src: "sub", o1: "hidden" }).focus("b").cursor("substring"),
			on("false").slots({ o2: "shown" }).focus("eq").squiggle("a == b", { color: "red" }).sound("derp"),
			on("Always").slots({ cmp: "equals", o2: "hidden", o3: "shown" }).cursor("equals").sound("whoosh"),
			on("compareTo").slots({ ord: "shown" }).focus("ab", "pp").cursor("compareTo"),
			on("negative").slots({ o4: "shown" }).focus("ab"),
			on("zero").slots({ o5: "shown" }).focus("pp"),
			on("sign").focus("ab", "pp"),
		],
	},
})

const builder = section("string-builder", {
	transcript: `
		Strings are immutable, so plus equals in a loop copies the whole string every time.
		That's O of n squared.

		A \`StringBuilder\` appends in amortized constant time, so the same loop is O of n.

		It also edits in place. Reverse flips it. \`deleteCharAt\` drops the last character,
		which is exactly how you undo a choice in backtracking.
		Call toString when you need a real String back.
	`,
	code: {
		animation: stack(
			line("decl", slot("d", { slow: 'String s = "";', fast: "var sb = new StringBuilder();" })),
			line("loop", [
				"for (int i = 0; i < 5; i++) ",
				slot("body", { slow: "s += i;          // O(n^2)", fast: "sb.append(i);    // O(n)" }),
			]),
			slot.optional("rev", line("rev", "sb.reverse();")),
			slot.optional("del", line("del", "sb.deleteCharAt(sb.length() - 1);")),
			slot.optional(
				"p",
				line("p", [
					"IO.println(sb.toString());",
					slot.optional("o1", output("01234")),
					slot.optional("o2", output("43210")),
					slot.optional("o3", output("4321")),
				]),
			),
		),
		flow: [
			on("immutable").focus("decl", "loop").cursor("s += i"),
			on("squared").squiggle("O(n^2)", { color: "red" }).sound("derp"),
			on("StringBuilder").slots({ d: "fast", body: "fast" }).cursor("sb.append").sound("whoosh"),
			on("place").slots({ p: "shown", o1: "shown" }).focus("loop", "p"),
			on("Reverse").slots({ rev: "shown", o1: "hidden", o2: "shown" }).focus("rev", "p").sound("pop"),
			on("deleteCharAt").slots({ del: "shown", o2: "hidden", o3: "shown" }).focus("del", "p").cursor("deleteCharAt"),
			on("toString").focus("p").cursor("toString"),
		],
	},
})

const chars = section("chars-and-counts", {
	transcript: `
		When a problem promises lowercase letters, count with an int array of twenty six instead of a HashMap.
		A char is secretly a number, so subtracting the char a gives zero for a, up to twenty five for z.
		Banana has three a's, one b and two n's.

		Sort a word's letters and \`String.valueOf\` turns them back into a string.
		That's a fingerprint for anagrams. Listen and silent match.
	`,
	code: {
		animation: stack(
			line("count", "int[] count = new int[26];"),
			line("loop", "for (char c : \"banana\".toCharArray()) count[c - 'a']++;"),
			line("p", ['IO.println(count[0] + " " + count[1] + " " + count[13]);', slot.optional("o1", output("3 1 2"))]),
			slot.optional(
				"cs",
				line("cs", ['char[] cs = "', slot("w", { listen: "listen", silent: "silent" }), '".toCharArray();']),
			),
			slot.optional("cs", line("sort", "Arrays.sort(cs);")),
			slot.optional("cs", line("key", ["IO.println(String.valueOf(cs));", slot.optional("o2", output("eilnst"))])),
		),
		flow: [
			on("lowercase").focus("count").bright("26"),
			on("secretly").focus("loop").cursor("c - 'a'"),
			on("Banana").slots({ o1: "shown" }).focus("loop", "p").sound("pop"),
			on("Sort").slots({ cs: "shown" }).focus("cs", "sort", "key").cursor("String.valueOf"),
			on("fingerprint").slots({ o2: "shown" }).sound("pop"),
			on("silent").slots({ w: "silent" }).focus("cs", "key").sound("success"),
		],
	},
})

export default chapter(
	"dsa-toolkit",
	"The DSA Toolkit",
	[
		group("dsa-toolkit-arrays", "Arrays and Collections", [arraysClass, asListSearch, collectionsClass]),
		group("dsa-toolkit-sorting", "Sorting Your Way", [comparators, sortingTraps]),
		group("dsa-toolkit-strings", "Strings and Chars", [stringMethods, stringCompare, builder, chars]),
	],
	{
		description:
			"Arrays and Collections helpers, comparators, sorting traps, String methods, StringBuilder and char counting",
		order: 82,
	},
)

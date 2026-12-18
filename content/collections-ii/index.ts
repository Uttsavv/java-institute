import { arr, chapter, diagram, grid, group, line, linked, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const whyCollections = section("why-collections", {
	transcript: `
		An array has a **fixed size**. \`new int[3]\` gives exactly 3 slots, numbered \`0\` to \`2\`.

		Write to \`a[3]\` and Java crashes with \`ArrayIndexOutOfBoundsException\`. That slot doesn't exist.

		A **collection** grows as you add. Put 4 numbers in an ArrayList, and \`size()\` says \`4\`.
		You never said how big it should be. It just made room.
	`,
	code: {
		animation: stack(
			line("arr", "int[] a = new int[3];"),
			line("bad", ["a[3] = 7;", slot.optional("o1", output("ArrayIndexOutOfBoundsException"))]),
			slot.optional("decl", line("ldecl", "ArrayList<Integer> nums = new ArrayList<>();")),
			slot.optional("adds12", stack(line("add1", "nums.add(5);"), line("add2", "nums.add(8);"))),
			slot.optional("adds34", stack(line("add3", "nums.add(2);"), line("add4", "nums.add(9);"))),
			slot.optional("sizel", line("size", ["IO.println(nums.size());", output("4")])),
			slot.optional("printl", line("print", ["IO.println(nums);", output("[5, 8, 2, 9]")])),
		),
		flow: [
			on("fixed").focus("arr").cursor("new int[3]"),
			on("Write").focus("bad").cursor("a[3]"),
			on("crashes").slots({ o1: "shown" }).squiggle("a[3] = 7", { color: "red" }).sound("derp"),
			on("collection").slots({ decl: "shown" }).focus("ldecl").cursor("ArrayList"),
			on("add").slots({ adds12: "shown" }).focus("add1", "add2"),
			on("numbers").slots({ adds34: "shown" }).focus("add1", "add2", "add3", "add4"),
			on("size()").nth(2).slots({ sizel: "shown" }).focus("size").cursor("size").sound("pop"),
			on("big").focus("ldecl").bright("new ArrayList<>()"),
			on("room").slots({ printl: "shown" }).focus("print").sound("success"),
		],
	},
	component: diagram({ a: null, nums: null }, [
		on("fixed").state({ a: arr([0, 0, 0], { label: "a" }) }),
		on("0").state({ a: arr([0, 0, 0], { label: "a", tones: { 0: "on" } }) }),
		on("2.").state({ a: arr([0, 0, 0], { label: "a", tones: { 2: "on" } }) }),
		on("Write").state({ a: arr([0, 0, 0], { label: "a", ghosts: 1, tones: { 3: "bad" } }) }),
		on("crashes").state({ a: arr([0, 0, 0], { label: "a", ghosts: 1, tones: { 3: "bad" }, note: "no slot 3" }) }),
		on("collection").state({ nums: arr([], { label: "nums" }) }),
		on("add").state({ nums: arr([5, 8], { label: "nums" }) }),
		on("numbers").state({ nums: arr([5, 8, 2, 9], { label: "nums" }) }),
		on("size()")
			.nth(2)
			.state({ nums: arr([5, 8, 2, 9], { label: "nums", note: "size 4" }) }),
		on("room").state({
			nums: arr([5, 8, 2, 9], { label: "nums", tones: { 0: "good", 1: "good", 2: "good", 3: "good" }, note: "size 4" }),
		}),
	]),
})

const family = section("interface-family", {
	transcript: `
		Collections form one **family**. At the top is \`Collection\`: anything you can add to and loop over.
		ArrayList and HashSet both qualify.

		Each child makes a promise. A \`List\` keeps order. A \`Set\` has no repeats. A \`Queue\` is first in, first out.

		\`Map\` stands apart, linking keys to values.

		The left side is an **interface**: what you can do. The right side is a class: how it's done.
	`,
	code: {
		animation: stack(
			line("c", ["Collection<String> c = new ", slot("cimpl", { list: "ArrayList", set: "HashSet" }), "<>();"]),
			slot.optional("list", stack(line("lc", "// in order"), line("l", "List<String> l = new ArrayList<>();"))),
			slot.optional("set", stack(line("sc", "// no repeats"), line("s", "Set<String> s = new HashSet<>();"))),
			slot.optional("queue", stack(line("qc", "// FIFO"), line("q", "Queue<String> q = new ArrayDeque<>();"))),
			slot.optional("map", stack(line("mc", "// key → value"), line("m", "Map<String, Integer> m = new HashMap<>();"))),
		),
		base: { cimpl: "list" },
		flow: [
			on("family").focus("c"),
			on("top").cursor("Collection"),
			on("ArrayList").bright("ArrayList"),
			on("HashSet").slots({ cimpl: "set" }).cursor("HashSet").sound("whoosh"),
			on("List").slots({ list: "shown" }).focus("lc", "l"),
			on("Set").slots({ set: "shown" }).focus("sc", "s"),
			on("Queue").slots({ queue: "shown" }).focus("qc", "q"),
			on("Map").slots({ map: "shown" }).focus("mc", "m"),
			on("linking").bright("key → value"),
			on("left")
				.focus("c", "l", "s", "q", "m")
				.bright("Collection<String>")
				.bright("List<String>")
				.bright("Set<String>")
				.bright("Queue<String>")
				.bright("Map<String, Integer>"),
			on("right")
				.bright("new ArrayList<>()")
				.bright("new HashSet<>()")
				.bright("new HashSet<>()", { nth: 2 })
				.bright("new ArrayDeque<>()")
				.bright("new HashMap<>()")
				.sound("success"),
		],
	},
})

const sharedMethods = section("shared-methods", {
	transcript: `
		The whole family shares the same everyday methods. Take a \`List\` and add tea, jam, then tea again.

		\`size()\` is \`3\`. \`contains\` finds the jam: \`true\`. \`remove\` takes it out, and \`isEmpty\` says \`false\`.
		A for-each loop prints \`tea tea\`.

		Swap in a \`Set\`. Same lines, same methods. Only the promise changes: \`size()\` is \`2\`, and the loop prints \`tea\` once.
	`,
	code: {
		animation: stack(
			line("decl", [
				slot("t", { list: "List", set: "Set" }),
				"<String> bag = new ",
				slot("t2", { list: "ArrayList", set: "HashSet" }),
				"<>();",
			]),
			line("a1", 'bag.add("tea");'),
			line("a2", 'bag.add("jam");'),
			line("a3", 'bag.add("tea");'),
			line("size", ["IO.println(bag.size());", slot.optional("o1", output("3")), slot.optional("o1b", output("2"))]),
			line("has", ['IO.println(bag.contains("jam"));', slot.optional("o2", output("true"))]),
			line("rm", 'bag.remove("jam");'),
			line("emp", ["IO.println(bag.isEmpty());", slot.optional("o3", output("false"))]),
			line("for", "for (String x : bag)"),
			line("pr", [
				'    IO.print(x + " ");',
				slot.optional("o4", output("tea tea")),
				slot.optional("o4b", output("tea")),
			]),
		),
		base: { t: "list", t2: "list" },
		flow: [
			on("family").focus("decl"),
			on("List").focus("decl", "a1", "a2", "a3").cursor("List"),
			on("size()").nth(1).focus("size").slots({ o1: "shown" }).sound("pop"),
			on("contains").focus("has").cursor("contains"),
			on("jam").nth(2).slots({ o2: "shown" }).sound("pop"),
			on("remove").focus("rm").cursor("remove"),
			on("isEmpty").focus("emp"),
			on("false").slots({ o3: "shown" }).sound("pop"),
			on("loop").nth(1).focus("for", "pr"),
			on("tea tea").slots({ o4: "shown" }).sound("pop"),
			on("Swap").slots({ t: "set", t2: "set", o1: "hidden", o4: "hidden" }).focus("decl").cursor("Set").sound("whoosh"),
			on("lines").focus.all(),
			on("size()").nth(2).focus("size").slots({ o1b: "shown" }).sound("pop"),
			on("once").focus("for", "pr").slots({ o4b: "shown" }).sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("List").state({ a: arr([], { label: "bag", note: "List" }) }),
		on("jam").state({ a: arr(["tea", "jam"], { label: "bag", note: "List" }) }),
		on("again").state({ a: arr(["tea", "jam", "tea"], { label: "bag", note: "List" }) }),
		on("size()").state({ a: arr(["tea", "jam", "tea"], { label: "bag", note: "size 3" }) }),
		on("contains").state({ a: arr(["tea", "jam", "tea"], { label: "bag", tones: { 1: "on" } }) }),
		on("jam")
			.nth(2)
			.state({ a: arr(["tea", "jam", "tea"], { label: "bag", tones: { 1: "good" } }) }),
		on("remove").state({ a: arr(["tea", "jam", "tea"], { label: "bag", tones: { 1: "bad" } }) }),
		on("out").state({ a: arr(["tea", "tea"], { label: "bag" }) }),
		on("tea tea").state({ a: arr(["tea", "tea"], { label: "bag", tones: { 0: "good", 1: "good" } }) }),
		on("Swap").state({ a: arr([], { label: "bag", note: "Set" }) }),
		on("promise").state({ a: arr(["tea", "jam", "tea"], { label: "bag", tones: { 2: "bad" }, note: "no repeats" }) }),
		on("size()")
			.nth(2)
			.state({ a: arr(["tea", "jam"], { label: "bag", note: "size 2" }) }),
		on("once").state({ a: arr(["tea"], { label: "bag", tones: { 0: "good" } }) }),
	]),
})

const howFast = section("how-fast", {
	transcript: `
		Is Mei on the guest list? An ArrayList's \`contains\` checks every name in turn.
		10 guests means up to 10 checks. 10,000 guests, 10,000 checks.

		We write that as \`O(n)\`: the work grows with \`n\`, the number of items.
		That's **Big O**: how work grows with data.

		A HashSet jumps straight to the right spot. 10 guests or 10,000, it's about 1 step: \`O(1)\`.
	`,
	code: {
		animation: stack(
			line("decl", [
				slot("t", { list: "List", set: "Set" }),
				"<String> guests = new ",
				slot("t2", { list: "ArrayList", set: "HashSet" }),
				"<>();",
			]),
			line("a1", 'guests.add("Ana");'),
			line("a2", 'guests.add("Raj");'),
			line("a3", 'guests.add("Mei");'),
			slot.optional("cost", line("costl", ["// ", slot("big", { n: "O(n)", one: "O(1)" })])),
			line("has", ['IO.println(guests.contains("Mei"));', slot.optional("o1", output("true"))]),
		),
		base: { t: "list", t2: "list", big: "n" },
		flow: [
			on("guest").nth(1).focus("decl", "a1", "a2", "a3"),
			on("contains").focus("has").cursor("contains"),
			on("turn").slots({ o1: "shown" }).sound("pop"),
			on("guests").nth(2).squiggle("contains", { color: "yellow" }).sound("alarm"),
			on("write").slots({ cost: "shown" }).focus("costl", "has"),
			on("Big").bright("O(n)"),
			on("HashSet")
				.slots({ t: "set", t2: "set", big: "one" })
				.focus("decl", "costl", "has")
				.cursor("HashSet")
				.sound("whoosh"),
			on("step").bright("O(1)").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("guest")
			.nth(1)
			.state({ a: arr(["Ana", "Raj", "Mei"], { label: "list" }) }),
		on("contains").state({ a: arr(["Ana", "Raj", "Mei"], { label: "list", ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("every").state({
			a: arr(["Ana", "Raj", "Mei"], { label: "list", ptr: { i: 1 }, tones: { 0: "dim", 1: "on" } }),
		}),
		on("turn").state({
			a: arr(["Ana", "Raj", "Mei"], { label: "list", ptr: { i: 2 }, tones: { 0: "dim", 1: "dim", 2: "good" } }),
		}),
		on("work")
			.nth(1)
			.state({ a: arr(["Ana", "Raj", "Mei"], { label: "list", note: "n checks" }) }),
		on("HashSet").state({ a: arr(["Raj", null, "Mei", "Ana"], { label: "set" }) }),
		on("spot").state({ a: arr(["Raj", null, "Mei", "Ana"], { label: "set", tones: { 2: "good" } }) }),
		on("step").state({ a: arr(["Raj", null, "Mei", "Ana"], { label: "set", tones: { 2: "good" }, note: "1 step" }) }),
	]),
})

const arraylistBasics = section("arraylist-basics", {
	transcript: `
		Build a playlist. \`add\` puts each song on the end: Rain, Polka, Sunrise. That's \`O(1)\`.

		\`get(1)\` grabs the second song, since counting starts at \`0\`: Polka. Hmm.
		\`set\` swaps it for Disco, giving \`[Rain, Disco, Sunrise]\`.

		\`size\` counts the songs: \`3\`. \`contains\` asks if Sunrise is there: \`true\`. \`indexOf\` says where: \`2\`.
		Those last two walk the list, so they're \`O(n)\`.
	`,
	code: {
		animation: stack(
			line("decl", "List<String> mix = new ArrayList<>();"),
			line("add", ['mix.add("Rain");', slot.optional("c1", "  // O(1)")]),
			line("add2", 'mix.add("Polka");'),
			line("add3", 'mix.add("Sunrise");'),
			line("get", ["IO.println(mix.get(1));", slot.optional("o1", output("Polka"))]),
			line("set", 'mix.set(1, "Disco");'),
			line("print", ["IO.println(mix);", slot.optional("o2", output("[Rain, Disco, Sunrise]"))]),
			line("size", ["IO.println(mix.size());", slot.optional("o3", output("3"))]),
			slot.optional("hasc", line("hc", "// O(n)")),
			line("has", ['IO.println(mix.contains("Sunrise"));', slot.optional("o4", output("true"))]),
			slot.optional("idxc", line("ic", "// O(n)")),
			line("idx", ['IO.println(mix.indexOf("Sunrise"));', slot.optional("o5", output("2"))]),
		),
		flow: [
			on("playlist").focus("decl"),
			on("add").nth(1).focus("add", "add2", "add3").cursor("add"),
			on("That's").slots({ c1: "shown" }).focus("add"),
			on("get").focus("get").cursor("get"),
			on("Polka").nth(2).slots({ o1: "shown" }).sound("pop"),
			on("set").focus("set", "print").cursor("mix.set"),
			on("giving").slots({ o2: "shown" }).sound("pop"),
			on("size").focus("size").cursor("size"),
			on("3").slots({ o3: "shown" }).sound("pop"),
			on("asks").focus("has").cursor("contains"),
			on("there").slots({ o4: "shown" }).sound("pop"),
			on("indexOf").focus("idx").cursor("indexOf"),
			on("2").slots({ o5: "shown" }).sound("pop"),
			on("walk").slots({ hasc: "shown", idxc: "shown" }).focus("hc", "has", "ic", "idx").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("add")
			.nth(1)
			.state({ a: arr([], { label: "mix" }) }),
		on("Rain")
			.offset(-0.1)
			.state({ a: arr(["Rain"], { label: "mix" }) }),
		on("Polka").state({ a: arr(["Rain", "Polka"], { label: "mix" }) }),
		on("Sunrise").state({ a: arr(["Rain", "Polka", "Sun"], { label: "mix" }) }),
		on("get(1)").state({ a: arr(["Rain", "Polka", "Sun"], { label: "mix", tones: { 1: "on" } }) }),
		on("Polka")
			.nth(2)
			.state({ a: arr(["Rain", "Polka", "Sun"], { label: "mix", tones: { 1: "good" } }) }),
		on("Disco").state({ a: arr(["Rain", "Disco", "Sun"], { label: "mix", tones: { 1: "on" } }) }),
		on("3").state({ a: arr(["Rain", "Disco", "Sun"], { label: "mix", note: "size 3" }) }),
		on("asks").state({ a: arr(["Rain", "Disco", "Sun"], { label: "mix", ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("there").state({
			a: arr(["Rain", "Disco", "Sun"], { label: "mix", ptr: { i: 2 }, tones: { 0: "dim", 1: "dim", 2: "good" } }),
		}),
		on("2").state({
			a: arr(["Rain", "Disco", "Sun"], {
				label: "mix",
				ptr: { i: 2 },
				tones: { 0: "dim", 1: "dim", 2: "good" },
				note: "index 2",
			}),
		}),
	]),
})

const arraylistRemove = section("arraylist-remove", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Your list is \`[7, 5, 1, 9]\`, and you want the \`1\` gone.
		\`remove(1)\` looks right, but a plain int means an **index**. It deletes index \`1\`, the \`5\`. Bye, \`5\`.

		To remove by value, pass \`Integer.valueOf(1)\`. Now the \`1\` goes and the \`5\` stays.
		Either way it's \`O(n)\`: everything after the gap shifts left.

		\`removeIf\` drops every match of a rule, like \`n > 6\`. \`clear\` empties the rest, and \`isEmpty\` says \`true\`.
	`,
	code: {
		animation: stack(
			line("nums", "List<Integer> nums ="),
			line("nums2", "    new ArrayList<>(List.of(7, 5, 1, 9));"),
			line("rm", [
				"nums.remove(",
				slot("call", { idx: "1", val: "Integer.valueOf(1)" }),
				");  // ",
				slot("note", { idx: "index 1!", val: "O(n)" }),
			]),
			line("p1", [
				"IO.println(nums);",
				slot.optional("o1", output("[7, 1, 9]")),
				slot.optional("o2", output("[7, 5, 9]")),
			]),
			line("rif", "nums.removeIf(n -> n > 6);  // O(n)"),
			line("p2", ["IO.println(nums);", slot.optional("o3", output("[5]"))]),
			line("clr", "nums.clear();               // O(n)"),
			line("emp", ["IO.println(nums.isEmpty());", slot.optional("o4", output("true"))]),
		),
		base: { call: "idx", note: "idx" },
		flow: [
			on("list").nth(1).focus("nums", "nums2"),
			on("remove(1)").focus("rm").cursor("remove"),
			on("plain").squiggle("remove(1)", { color: "red" }),
			on("deletes").slots({ o1: "shown" }).focus("rm", "p1").bright("index 1!"),
			on("Bye").sound("derp"),
			on("pass")
				.slots({ call: "val", note: "val", o1: "hidden" })
				.focus("rm")
				.cursor("Integer.valueOf(1)")
				.sound("whoosh"),
			on("stays").slots({ o2: "shown" }).focus("rm", "p1").sound("success"),
			on("Either").bright("O(n)"),
			on("removeIf").focus("rif", "p2").cursor("removeIf"),
			on("rule").bright("n > 6").slots({ o3: "shown" }).sound("pop"),
			on("clear").focus("clr", "emp").cursor("clear"),
			on("true").slots({ o4: "shown" }).bright("isEmpty").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("list")
			.nth(1)
			.state({ a: arr([7, 5, 1, 9], { label: "nums" }) }),
		on("index")
			.nth(1)
			.state({ a: arr([7, 5, 1, 9], { label: "nums", tones: { 1: "on" }, note: "index 1" }) }),
		on("deletes").state({ a: arr([7, 5, 1, 9], { label: "nums", tones: { 1: "bad" }, note: "index 1" }) }),
		on("Bye").state({ a: arr([7, 1, 9], { label: "nums" }) }),
		on("pass").state({ a: arr([7, 5, 1, 9], { label: "nums" }) }),
		on("goes").state({ a: arr([7, 5, 1, 9], { label: "nums", tones: { 2: "bad" } }) }),
		on("stays").state({ a: arr([7, 5, 1, 9], { label: "nums", tones: { 1: "good", 2: "bad" } }) }),
		on("shifts").state({ a: arr([7, 5, 9], { label: "nums", tones: { 2: "on" } }) }),
		on("rule").state({ a: arr([7, 5, 9], { label: "nums", tones: { 0: "bad", 2: "bad" } }) }),
		on("n > 6").state({ a: arr([5], { label: "nums" }) }),
		on("empties").state({ a: arr([], { label: "nums" }) }),
		on("true").state({ a: arr([], { label: "nums", note: "empty" }) }),
	]),
})

const listSorting = section("list-sorting", {
	since: { version: 21, feature: "getFirst / getLast / reversed", note: "Sequenced collections. List.of: Java 9" },
	transcript: `
		In a race, 3 runners finish in \`42\`, \`17\` and \`30\` seconds. \`42\`? Someone stopped for a snack.

		\`Collections.sort\` puts them smallest first: \`[17, 30, 42]\`.
		**Sorting** costs \`O(n log n)\`, a bit more than one look at each item.

		\`sort\` with \`reverseOrder\` flips it, slowest first.

		Since Java 21, \`getFirst\` gives \`42\` and \`getLast\` gives \`17\`, the winner.
		\`reversed\` shows the list back to front, without sorting again.
	`,
	code: {
		animation: stack(
			line("decl", "List<Integer> secs ="),
			line("decl2", "    new ArrayList<>(List.of(42, 17, 30));"),
			line("cs", "Collections.sort(secs);  // O(n log n)"),
			line("p1", ["IO.println(secs);", slot.optional("o1", output("[17, 30, 42]"))]),
			line("rs", "secs.sort(Comparator.reverseOrder());"),
			line("p2", ["IO.println(secs);", slot.optional("o2", output("[42, 30, 17]"))]),
			line("gf", ["IO.println(secs.getFirst());", slot.optional("o3", output("42"))]),
			line("gl", ["IO.println(secs.getLast());", slot.optional("o4", output("17"))]),
			line("rv", ["IO.println(secs.reversed());", slot.optional("o5", output("[17, 30, 42]"))]),
		),
		flow: [
			on("runners").focus("decl", "decl2"),
			on("snack").bright("42").sound("derp"),
			on("Collections.sort").focus("cs", "p1").cursor("Collections.sort"),
			on("smallest").slots({ o1: "shown" }).sound("pop"),
			on("Sorting").nth(1).bright("O(n log n)"),
			on("reverseOrder").focus("rs", "p2").cursor("reverseOrder"),
			on("slowest").slots({ o2: "shown" }).sound("pop"),
			on("Since").focus("gf").cursor("getFirst"),
			on("gives").nth(1).slots({ o3: "shown" }).sound("pop"),
			on("getLast").focus("gl").cursor("getLast"),
			on("winner").slots({ o4: "shown" }).sound("pop"),
			on("reversed").focus("rv").cursor("reversed"),
			on("front").slots({ o5: "shown" }).sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("runners").state({ a: arr([42, 17, 30], { label: "secs" }) }),
		on("42")
			.nth(2)
			.state({ a: arr([42, 17, 30], { label: "secs", tones: { 0: "warn" } }) }),
		on("smallest").state({ a: arr([17, 30, 42], { label: "secs" }) }),
		on("slowest").state({ a: arr([42, 30, 17], { label: "secs" }) }),
		on("getFirst").state({ a: arr([42, 30, 17], { label: "secs", tones: { 0: "on" } }) }),
		on("getLast").state({ a: arr([42, 30, 17], { label: "secs", tones: { 2: "on" } }) }),
		on("winner").state({ a: arr([42, 30, 17], { label: "secs", tones: { 2: "good" } }) }),
		on("back").state({
			a: arr([42, 30, 17], { label: "secs", tones: { 2: "good" } }),
			b: arr([17, 30, 42], { label: "view", note: "reversed" }),
		}),
	]),
})

const arraylistInside = section("arraylist-inside", {
	transcript: `
		An ArrayList is a plain **array** plus a \`size\`, the slots in use. This loop acts it out.

		Start with 4 slots. Adding \`1\` to \`4\` fills the next free slot: \`O(1)\`.

		At \`5\` the array is full, so it **copies** everything into one about 1.5 times bigger: \`copied to 6\`.
		The \`0\` is a spare slot.

		A copy is \`O(n)\`, but it's rare, so \`add\` is \`O(1)\` on average.
	`,
	code: {
		animation: stack(
			line("data", "int[] data = new int[4];"),
			line("size", "int size = 0;  // slots in use"),
			line("for", "for (int x = 1; x <= 5; x++) {"),
			line("if", "  if (size == data.length) {"),
			line("n", "    int n = size + size / 2;"),
			line("copy", "    data = Arrays.copyOf(data, n);"),
			line("log", "    IO.println("),
			line("log2", ['        "copied to " + n);', slot.optional("o1", output("copied to 6"))]),
			line("c1", "  }"),
			line("put", "  data[size++] = x;"),
			line("c2", "}"),
			line("str", "String s = Arrays.toString(data);"),
			line("print", ["IO.println(s);", slot.optional("o2", output("[1, 2, 3, 4, 5, 0]"))]),
		),
		flow: [
			on("plain").focus("data").cursor("int[] data"),
			on("size").nth(1).focus("size").cursor("int size"),
			on("loop").focus("for", "if", "n", "copy", "log", "log2", "c1", "put", "c2"),
			on("Start").focus("data").bright("new int[4]"),
			on("fills").focus("for", "put").cursor("data[size++]"),
			on("At").focus("if").cursor("size == data.length"),
			on("copies").focus("n", "copy").cursor("Arrays.copyOf"),
			on("about").focus("n").bright("size + size / 2"),
			on("bigger").focus("log", "log2").slots({ o1: "shown" }).sound("pop"),
			on("spare").slots({ o2: "shown" }).focus("str", "print").sound("pop"),
			on("copy").focus("copy").bright("Arrays.copyOf"),
			on("average").focus("put").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("Start").state({
			a: arr([0, 0, 0, 0], { label: "data", ptr: { size: 0 }, tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim" } }),
		}),
		on("1").state({
			a: arr([1, 0, 0, 0], { label: "data", ptr: { size: 1 }, tones: { 1: "dim", 2: "dim", 3: "dim" } }),
		}),
		on("fills").state({ a: arr([1, 2, 0, 0], { label: "data", ptr: { size: 2 }, tones: { 2: "dim", 3: "dim" } }) }),
		on("free").state({ a: arr([1, 2, 3, 0], { label: "data", ptr: { size: 3 }, tones: { 3: "dim" } }) }),
		on("O(1)").state({ a: arr([1, 2, 3, 4], { label: "data", ptr: { size: 4 } }) }),
		on("5").state({ a: arr([1, 2, 3, 4], { label: "data", ptr: { size: 4 }, ghosts: 1, tones: { 4: "warn" } }) }),
		on("full").state({
			a: arr([1, 2, 3, 4], { label: "data", ptr: { size: 4 }, ghosts: 1, tones: { 4: "warn" }, note: "full" }),
		}),
		on("copies").state({ b: arr([1, 2, 3, 4, 0, 0], { label: "copy", tones: { 4: "dim", 5: "dim" } }) }),
		on("copied to 6").state({
			a: arr([1, 2, 3, 4, 0, 0], { label: "data", ptr: { size: 4 }, tones: { 4: "dim", 5: "dim" } }),
			b: null,
		}),
		on("0").state({
			a: arr([1, 2, 3, 4, 5, 0], { label: "data", ptr: { size: 5 }, tones: { 4: "good", 5: "dim" } }),
		}),
		on("spare").state({
			a: arr([1, 2, 3, 4, 5, 0], { label: "data", ptr: { size: 5 }, tones: { 5: "on" }, note: "spare" }),
		}),
	]),
})

const lists = section("list-implementations", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		When is a **LinkedList** better than an ArrayList?

		An ArrayList keeps items side by side, like houses on a numbered street.
		\`get(2)\` goes straight to the door: \`O(1)\`. But adding at the front shifts everyone right: \`O(n)\`.

		A LinkedList is a chain where each item points to the next.
		\`get(2)\` walks from the start: \`O(n)\`. Adding at the front is \`O(1)\`.

		Front-heavy work? Use an ArrayDeque. Otherwise, ArrayList.
	`,
	code: {
		animation: stack(
			line("decl", "List<Integer> a ="),
			line("decl2", ["    new ", slot("impl", { array: "Array", linked: "Linked" }), "List<>(List.of(10, 20, 30));"]),
			line("get", [
				"IO.println(a.get(2));  // ",
				slot("getc", { array: "O(1)", linked: "O(n)" }),
				slot.optional("o1", output("30")),
			]),
			line("add", ["a.add(0, 5);           // ", slot("addc", { array: "O(n)", linked: "O(1)" })]),
			line("print", ["IO.println(a);", slot.optional("o2", output("[5, 10, 20, 30]"))]),
		),
		base: { impl: "array", getc: "array", addc: "array" },
		flow: [
			on("LinkedList").nth(1).focus("decl", "decl2"),
			on("side").cursor("ArrayList"),
			on("get(2)").nth(1).focus("get").cursor("a.get(2)"),
			on("door").slots({ o1: "shown" }).bright("O(1)").sound("pop"),
			on("adding").nth(1).focus("add", "print").cursor("a.add(0, 5)"),
			on("right").slots({ o2: "shown" }).bright("O(n)").sound("pop"),
			on("chain")
				.slots({ impl: "linked", getc: "linked", addc: "linked" })
				.focus("decl", "decl2")
				.cursor("LinkedList")
				.sound("whoosh"),
			on("walks").focus("get").bright("O(n)"),
			on("Adding").nth(2).focus("add", "print").bright("O(1)"),
			on("Front-heavy").focus("add"),
			on("Otherwise")
				.slots({ impl: "array", getc: "array", addc: "array" })
				.focus("decl", "decl2")
				.cursor("ArrayList")
				.sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("side").state({ a: arr([10, 20, 30], { label: "array" }) }),
		on("get(2)").state({ a: arr([10, 20, 30], { label: "array", tones: { 2: "on" } }) }),
		on("door").state({ a: arr([10, 20, 30], { label: "array", tones: { 2: "good" }, note: "O(1)" }) }),
		on("shifts").state({ a: arr([5, 10, 20, 30], { label: "array", tones: { 1: "warn", 2: "warn", 3: "warn" } }) }),
		on("right").state({
			a: arr([5, 10, 20, 30], { label: "array", tones: { 1: "warn", 2: "warn", 3: "warn" }, note: "O(n)" }),
		}),
		on("chain").state({ a: linked([10, 20, 30], { label: "linked" }) }),
		on("get(2)")
			.nth(2)
			.state({ a: linked([10, 20, 30], { label: "linked", ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("from").state({
			a: linked([10, 20, 30], { label: "linked", ptr: { i: 1 }, tones: { 0: "dim", 1: "on" } }),
		}),
		on("O(n)")
			.nth(3)
			.state({
				a: linked([10, 20, 30], { label: "linked", ptr: { i: 2 }, tones: { 0: "dim", 1: "dim", 2: "good" } }),
			}),
		on("front")
			.nth(2)
			.state({ a: linked([5, 10, 20, 30], { label: "linked", tones: { 0: "good" }, note: "O(1)" }) }),
	]),
})

const arrayBasics = section("array-basics", {
	transcript: `
		Arrays can't grow, but they're fast, and many puzzles hand you one. Say you track 4 nights of sleep.

		\`new int[4]\` makes 4 slots, and \`length\` says \`4\`. \`Arrays.toString\` prints all zeros. Rough week.

		\`Arrays.fill\` sets every slot to \`-1\`, meaning "not logged yet".
		Log \`8\` hours, then \`5\`. Writing by index is \`O(1)\`.

		\`Arrays.sort\` puts them in order: \`[-1, -1, 5, 8]\`.
	`,
	code: {
		animation: stack(
			line("decl", "int[] hrs = new int[4];"),
			line("len", ["IO.println(hrs.length);", slot.optional("o1", output("4"))]),
			line("p0", "IO.println("),
			line("p0b", ["    Arrays.toString(hrs));", slot.optional("o2", output("[0, 0, 0, 0]"))]),
			line("fill", "Arrays.fill(hrs, -1);"),
			line("set", ["hrs[0] = 8;", slot.optional("c1", "  // O(1)")]),
			line("set2", "hrs[1] = 5;"),
			line("sort", "Arrays.sort(hrs);"),
			line("p2", "IO.println("),
			line("p2b", ["    Arrays.toString(hrs));", slot.optional("o4", output("[-1, -1, 5, 8]"))]),
		),
		flow: [
			on("sleep").focus("decl"),
			on("new int[4]").cursor("new int[4]"),
			on("length").focus("len").slots({ o1: "shown" }).sound("pop"),
			on("Arrays.toString").focus("p0", "p0b").cursor("Arrays.toString"),
			on("zeros").slots({ o2: "shown" }).sound("pop"),
			on("Rough").sound("sad"),
			on("Arrays.fill").focus("fill").cursor("Arrays.fill"),
			on("-1").bright("-1"),
			on("Log").nth(2).focus("set").cursor("hrs[0]"),
			on("5").focus("set2"),
			on("index").slots({ c1: "shown" }).focus("set", "set2"),
			on("Arrays.sort").focus("sort", "p2", "p2b").cursor("Arrays.sort"),
			on("order").slots({ o4: "shown" }).sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("new int[4]").state({ a: arr([0, 0, 0, 0], { label: "hrs" }) }),
		on("-1").state({ a: arr([-1, -1, -1, -1], { label: "hrs" }) }),
		on("8").state({ a: arr([8, -1, -1, -1], { label: "hrs", tones: { 0: "on" } }) }),
		on("5").state({ a: arr([8, 5, -1, -1], { label: "hrs", tones: { 1: "on" } }) }),
		on("order").state({ a: arr([-1, -1, 5, 8], { label: "hrs" }) }),
	]),
})

const arrays2d = section("arrays-2d", {
	transcript: `
		A tiny cinema has 2 rows of 3 seats. That's a **grid**, an array of arrays, and it starts full of zeros.

		Book row \`1\`, seat \`2\` by writing a \`1\` there. \`seats.length\` counts rows: \`2\`.
		\`seats[0].length\` counts seats in a row: \`3\`. \`Arrays.deepToString\` prints the whole grid.

		Arrays of **pairs** are common too, like meetings with a start and an end. \`comparingInt\` on \`m[0]\` sorts them by start.
	`,
	code: {
		animation: stack(
			line("decl", "int[][] seats = new int[2][3];"),
			line("book", "seats[1][2] = 1;"),
			line("rows", ["IO.println(seats.length);", slot.optional("o1", output("2"))]),
			line("cols", ["IO.println(seats[0].length);", slot.optional("o2", output("3"))]),
			line("deep", "String s = Arrays.deepToString(seats);"),
			line("dp", ["IO.println(s);", slot.optional("o3", output("[[0, 0, 0], [0, 0, 1]]"))]),
			line("meet", "int[][] meet = {{5, 7}, {2, 4}, {8, 9}};"),
			line("sort1", "Arrays.sort(meet,"),
			line("sort2", "    Comparator.comparingInt(m -> m[0]));"),
			line("deep2", "s = Arrays.deepToString(meet);"),
			line("mp", ["IO.println(s);", slot.optional("o4", output("[[2, 4], [5, 7], [8, 9]]"))]),
		),
		flow: [
			on("cinema").focus("decl"),
			on("grid").nth(1).cursor("int[][]"),
			on("zeros").bright("new int[2][3]"),
			on("Book").focus("book").cursor("seats[1][2]"),
			on("seats.length").focus("rows").cursor("seats.length"),
			on("rows").nth(2).slots({ o1: "shown" }).sound("pop"),
			on("seats[0].length").focus("cols").cursor("seats[0].length"),
			on("row").nth(4).slots({ o2: "shown" }).sound("pop"),
			on("Arrays.deepToString").focus("deep", "dp").cursor("deepToString"),
			on("prints").slots({ o3: "shown" }).sound("pop"),
			on("pairs").focus("meet"),
			on("comparingInt").focus("sort1", "sort2").cursor("comparingInt").bright("m[0]"),
			on("sorts").slots({ o4: "shown" }).focus("deep2", "mp").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("grid")
			.nth(1)
			.state({
				a: grid(
					[
						[0, 0, 0],
						[0, 0, 0],
					],
					{ label: "seats" },
				),
			}),
		on("Book").state({
			a: grid(
				[
					[0, 0, 0],
					[0, 0, 0],
				],
				{ label: "seats", tones: { "1,2": "on" } },
			),
		}),
		on("there").state({
			a: grid(
				[
					[0, 0, 0],
					[0, 0, 1],
				],
				{ label: "seats", tones: { "1,2": "good" } },
			),
		}),
		on("rows")
			.nth(2)
			.state({
				a: grid(
					[
						[0, 0, 0],
						[0, 0, 1],
					],
					{ label: "seats", note: "2 rows" },
				),
			}),
		on("row")
			.nth(4)
			.state({
				a: grid(
					[
						[0, 0, 0],
						[0, 0, 1],
					],
					{ label: "seats", note: "3 per row" },
				),
			}),
		on("pairs").state({
			a: grid(
				[
					[5, 7],
					[2, 4],
					[8, 9],
				],
				{ label: "meet" },
			),
		}),
		on("m[0]").state({
			a: grid(
				[
					[5, 7],
					[2, 4],
					[8, 9],
				],
				{ label: "meet", tones: { "0,0": "on", "1,0": "on", "2,0": "on" } },
			),
		}),
		on("sorts").state({
			a: grid(
				[
					[2, 4],
					[5, 7],
					[8, 9],
				],
				{ label: "meet", tones: { "0,0": "good", "1,0": "good", "2,0": "good" } },
			),
		}),
	]),
})

const converting = section("converting", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Puzzles often mix arrays and lists.

		\`Arrays.asList\` wraps an array as a list: \`[fig, kiwi]\`. It's a thin wrapper, so it can't grow.
		To add lime, copy it into a new ArrayList.

		\`toArray\` goes back, with an empty array as a type hint. Its length is \`3\`.

		For numbers, \`stream\` and \`mapToInt\` turn a list into an \`int[]\`.
		Each **copy** is \`O(n)\`. Only \`asList\` is \`O(1)\`, because it just wraps.
	`,
	code: {
		animation: stack(
			line("arr", 'String[] arr = { "fig", "kiwi" };'),
			line("as", "var list = Arrays.asList(arr);  // O(1)"),
			line("p1", ["IO.println(list);", slot.optional("o1", output("[fig, kiwi]"))]),
			line("more", "var more = new ArrayList<>(list);  // O(n)"),
			line("add", 'more.add("lime");'),
			line("back", "String[] back ="),
			line("back2", "    more.toArray(new String[0]);  // O(n)"),
			line("len", ["IO.println(back.length);", slot.optional("o2", output("3"))]),
			line("nums", "List<Integer> nums = List.of(3, 1, 2);"),
			line("ints", "int[] a = nums.stream()"),
			line("ints2", "    .mapToInt(i -> i).toArray();  // O(n)"),
			line("p2", ["IO.println(Arrays.toString(a));", slot.optional("o3", output("[3, 1, 2]"))]),
		),
		flow: [
			on("Puzzles").focus("arr"),
			on("Arrays.asList").focus("as", "p1").cursor("Arrays.asList"),
			on("[fig, kiwi]").slots({ o1: "shown" }).sound("pop"),
			on("grow").squiggle("Arrays.asList", { color: "yellow" }),
			on("lime").focus("more", "add").cursor("new ArrayList<>(list)"),
			on("toArray").focus("back", "back2", "len").cursor("toArray"),
			on("hint").bright("new String[0]"),
			on("length").slots({ o2: "shown" }).sound("pop"),
			on("numbers").focus("nums", "ints", "ints2").cursor("stream()"),
			on("mapToInt").cursor("mapToInt"),
			on("int[]").nth(3).focus("p2").slots({ o3: "shown" }).sound("pop"),
			on("copy")
				.nth(2)
				.focus("more", "back2", "ints2")
				.bright("O(n)")
				.bright("O(n)", { nth: 2 })
				.bright("O(n)", { nth: 3 }),
			on("asList").focus("as").bright("O(1)").sound("success"),
		],
	},
})

export default chapter(
	"collections-ii",
	"Collections and Lists",
	[
		group("collections-ii-boxes", "Why Collections", [whyCollections, family, sharedMethods, howFast]),
		group("collections-ii-lists", "ArrayList Toolbox", [
			arraylistBasics,
			arraylistRemove,
			listSorting,
			arraylistInside,
			lists,
		]),
		group("collections-ii-arrays", "Array Toolbox", [arrayBasics, arrays2d, converting]),
	],
	{
		description:
			"Why collections exist, the Collection family, and the everyday ArrayList and array methods with their costs.",
		order: 80,
	},
)

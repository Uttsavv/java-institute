import {
	arr,
	chapter,
	compare,
	diagram,
	family,
	flow,
	grid,
	group,
	line,
	linked,
	on,
	output,
	section,
	slot,
	stack,
} from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const roadmap = (lit: string, note?: string) =>
	family("Collection", ["List", "Set", "Queue"], { apart: "Map", lit: [lit], ...(note ? { note } : {}) })

const arraylistBasics = section("arraylist-basics", {
	transcript: `
		Let's walk down the first branch of the family tree: \`List\`. A list keeps items in order, each at a numbered spot. The one you'll use most is ArrayList.

		You met it earlier in the course, so here's a quick recap. Let's build a playlist. \`add\` puts each song at the end: Rain, Polka, Surf. Which song is at spot \`1\`? Not Rain. Counting starts at \`0\`, so it's Polka. \`get(1)\` agrees.

		\`set\` swaps the song at a spot: Disco replaces Polka. \`size()\` counts the songs: \`3\`. \`indexOf\` finds where Surf is: \`2\`.

		\`get\` and \`set\` jump straight to a spot: \`O(1)\`. \`indexOf\` walks from the front: \`O(n)\`.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("decl", "List<String> mix = new ArrayList<>();")),
			slot.optional("a12", stack(line("add1", 'mix.add("Rain");'), line("add2", 'mix.add("Polka");'))),
			slot.optional("a3l", line("add3", 'mix.add("Surf");')),
			slot.optional("gl", line("get", ["IO.println(mix.get(1));", slot.optional("o1", output("Polka"))])),
			slot.optional(
				"sl",
				stack(
					line("set", 'mix.set(1, "Disco");'),
					line("print", ["IO.println(mix);", slot.optional("o2", output("[Rain, Disco, Surf]"))]),
				),
			),
			slot.optional("zl", line("size", ["IO.println(mix.size());", slot.optional("o3", output("3"))])),
			slot.optional("il", line("idx", ['IO.println(mix.indexOf("Surf"));', slot.optional("o5", output("2"))])),
		),
		flow: [
			on("playlist").slots({ dl: "shown" }).focus("decl"),
			on("add").slots({ a12: "shown" }).focus("add1", "add2").cursor("add"),
			on("Surf").slots({ a3l: "shown" }).focus("add1", "add2", "add3"),
			on("Which").slots({ gl: "shown" }).focus("get").cursor("get(1)"),
			on("agrees").slots({ o1: "shown" }).sound("pop"),
			on("swaps").slots({ sl: "shown" }).focus("set", "print").cursor("mix.set"),
			on("Disco").slots({ o2: "shown" }).sound("pop"),
			on("size()").slots({ zl: "shown", o3: "shown" }).focus("size").sound("pop"),
			on("indexOf").slots({ il: "shown" }).focus("idx").cursor("indexOf"),
			on("2").slots({ o5: "shown" }).sound("pop"),
			on("jump").focus("get", "set"),
			on("walks").focus("idx").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("List").state({ a: roadmap("List", "ArrayList") }),
		on("playlist").state({ a: null, b: arr([], { label: "mix" }) }),
		on("Rain").state({ b: arr(["Rain"], { label: "mix" }) }),
		on("Polka").state({ b: arr(["Rain", "Polka"], { label: "mix" }) }),
		on("Surf").state({ b: arr(["Rain", "Polka", "Surf"], { label: "mix" }) }),
		on("Rain")
			.nth(2)
			.state({ b: arr(["Rain", "Polka", "Surf"], { label: "mix", tones: { 0: "bad" } }) }),
		on("0").state({ b: arr(["Rain", "Polka", "Surf"], { label: "mix", tones: { 0: "on" } }) }),
		on("Polka")
			.nth(2)
			.state({ b: arr(["Rain", "Polka", "Surf"], { label: "mix", tones: { 1: "good" } }) }),
		on("swaps").state({ b: arr(["Rain", "Polka", "Surf"], { label: "mix", crossed: [1] }) }),
		on("Disco").state({ b: arr(["Rain", "Disco", "Surf"], { label: "mix", tones: { 1: "good" } }) }),
		on("indexOf").state({ b: arr(["Rain", "Disco", "Surf"], { label: "mix", ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("finds").state({
			b: arr(["Rain", "Disco", "Surf"], { label: "mix", ptr: { i: 1 }, trail: { i: [0] }, tones: { 1: "on" } }),
		}),
		on("Surf")
			.nth(2)
			.state({
				b: arr(["Rain", "Disco", "Surf"], { label: "mix", ptr: { i: 2 }, trail: { i: [0, 1] }, tones: { 2: "good" } }),
			}),
		on("2").state({
			b: arr(["Rain", "Disco", "Surf"], {
				label: "mix",
				ptr: { i: 2 },
				trail: { i: [0, 1] },
				tones: { 2: "good" },
				note: "index 2",
			}),
		}),
		on("jump").state({ b: arr(["Rain", "Disco", "Surf"], { label: "mix", tones: { 1: "on" }, note: "1 step" }) }),
		on("walks").state({
			b: arr(["Rain", "Disco", "Surf"], { label: "mix", ptr: { i: 2 }, trail: { i: [0, 1] }, note: "n steps" }),
		}),
	]),
})

const arraylistRemove = section("arraylist-remove", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Now let's take items out. Removing has one famous trap.

		Your list is \`[7, 5, 1, 9]\`. You want the \`1\` gone, so you call \`remove(1)\`. You'd expect \`[7, 5, 9]\`. But you get \`[7, 1, 9]\`. The \`5\` vanished.

		Why? A plain \`int\` means an **index**, a spot number. Index \`1\` holds the \`5\`. Everything after it shifts left to close the gap.

		To remove by value, pass an object instead: \`Integer.valueOf(1)\`. Now the \`1\` goes and the \`5\` stays.

		Either way, every item after the gap shifts. That's \`O(n)\`. Remove from the end, and nothing shifts.
	`,
	code: {
		animation: stack(
			slot.optional(
				"dl",
				stack(line("nums", "List<Integer> nums ="), line("nums2", "    new ArrayList<>(List.of(7, 5, 1, 9));")),
			),
			slot.optional("cl", line("cost", "// O(n): items after the gap shift")),
			slot.optional("rl", line("rm", ["nums.remove(", slot("call", { idx: "1", val: "Integer.valueOf(1)" }), ");"])),
			slot.optional(
				"pl",
				line("p1", [
					"IO.println(nums);",
					slot.optional("o1", output("[7, 1, 9]")),
					slot.optional("o2", output("[7, 5, 9]")),
				]),
			),
		),
		base: { call: "idx" },
		flow: [
			on("list").slots({ dl: "shown" }).focus("nums", "nums2"),
			on("remove(1)").slots({ rl: "shown" }).focus("rm").cursor("remove(1)"),
			on("get").slots({ pl: "shown", o1: "shown" }).focus("p1").sound("derp"),
			on("vanished").squiggle("remove(1)", { color: "red" }),
			on("pass").slots({ call: "val", o1: "hidden" }).focus("rm").cursor("Integer.valueOf(1)").sound("whoosh"),
			on("stays").slots({ o2: "shown" }).focus("p1").sound("success"),
			on("Either").slots({ cl: "shown" }).focus("cost", "rm"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("list").state({ a: arr([7, 5, 1, 9], { label: "nums" }) }),
		on("1").state({ a: arr([7, 5, 1, 9], { label: "nums", tones: { 2: "on" } }) }),
		on("[7, 5, 9]").state({ a: arr([7, 5, 1, 9], { label: "nums", tones: { 2: "on" }, note: "want [7, 5, 9]" }) }),
		on("get").state({ a: arr([7, 5, 1, 9], { label: "nums", tones: { 1: "bad" }, crossed: [1] }) }),
		on("index")
			.nth(2)
			.state({ a: arr([7, 5, 1, 9], { label: "nums", tones: { 1: "bad" }, crossed: [1], ptr: { "index 1": 1 } }) }),
		on("shifts").state({
			b: arr([7, 1, 9], { label: "after", tones: { 1: "warn", 2: "warn" }, note: "shifted left" }),
		}),
		on("pass").state({ a: arr([7, 5, 1, 9], { label: "nums" }), b: null }),
		on("object").state({
			c: compare("remove(int)", "remove(Object)", { badNote: "by index", goodNote: "by value" }),
		}),
		on("goes").state({ a: arr([7, 5, 1, 9], { label: "nums", tones: { 2: "bad" }, crossed: [2] }) }),
		on("stays").state({
			a: arr([7, 5, 1, 9], { label: "nums", tones: { 1: "good" }, crossed: [2] }),
			b: arr([7, 5, 9], { label: "after", tones: { 2: "warn" } }),
		}),
		on("shifts")
			.nth(2)
			.state({ b: arr([7, 5, 9], { label: "after", tones: { 2: "warn" }, note: "O(n) shifts" }) }),
	]),
})

const arraylistInside = section("arraylist-inside", {
	transcript: `
		You know an ArrayList grows. But it's built on a plain array, and arrays can't grow. So how does it work?

		Inside, an ArrayList keeps an array plus a \`size\`: how many slots are in use. Add \`1\` to \`4\`: each goes in the next free slot. Now add \`5\`. The array is full.

		So it makes a new array 1.5 times bigger and **copies** everything across. Then \`5\` fits.

		The spare slots are its **capacity**: room before the next copy. A copy is \`O(n)\`, but it's rare, so \`add\` is \`O(1)\` on average.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("data", "int[] data = new int[4];")),
			slot.optional("sl", line("size", "int size = 0;")),
			slot.optional("fl", line("for", "for (int x = 1; x <= 5; x++) {")),
			slot.optional("il", line("if", "  if (size == data.length) {")),
			slot.optional("nl", line("n", "    int n = size + size / 2;")),
			slot.optional("cl", line("copy", "    data = Arrays.copyOf(data, n);")),
			slot.optional("il", line("c1", "  }")),
			slot.optional("pl", line("put", "  data[size++] = x;")),
			slot.optional("fl", line("c2", "}")),
			slot.optional(
				"ol",
				stack(
					line("str", "String s = Arrays.toString(data);"),
					line("print", ["IO.println(s);", output("[1, 2, 3, 4, 5, 0]")]),
				),
			),
		),
		flow: [
			on("Inside").slots({ dl: "shown" }).focus("data").cursor("int[] data"),
			on("size").slots({ sl: "shown" }).focus("size").cursor("int size"),
			on("Add").slots({ fl: "shown" }).focus("for", "c2"),
			on("next").slots({ pl: "shown" }).focus("put").cursor("data[size++]"),
			on("full").slots({ il: "shown" }).focus("if", "c1").cursor("size == data.length"),
			on("1.5").slots({ nl: "shown" }).focus("n").bright("size + size / 2"),
			on("copies").slots({ cl: "shown" }).focus("copy").cursor("Arrays.copyOf"),
			on("fits").slots({ ol: "shown" }).focus("str", "print").sound("pop"),
			on("capacity").focus("print"),
			on("copy").nth(2).focus("copy").bright("Arrays.copyOf"),
			on("average").focus("put").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("Inside").state({
			a: arr([0, 0, 0, 0], { label: "data", tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim" } }),
		}),
		on("size").state({
			a: arr([0, 0, 0, 0], { label: "data", ptr: { size: 0 }, tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim" } }),
		}),
		on("1").state({
			a: arr([1, 0, 0, 0], { label: "data", ptr: { size: 1 }, tones: { 1: "dim", 2: "dim", 3: "dim" } }),
		}),
		on("4").state({ a: arr([1, 2, 3, 4], { label: "data", ptr: { size: 4 } }) }),
		on("5").state({ a: arr([1, 2, 3, 4], { label: "data", ptr: { size: 4 }, ghosts: 1, tones: { 4: "warn" } }) }),
		on("full").state({
			a: arr([1, 2, 3, 4], { label: "data", ptr: { size: 4 }, ghosts: 1, tones: { 4: "warn" }, note: "full" }),
		}),
		on("1.5").state({ a: arr([1, 2, 3, 4], { label: "data", ghosts: 2, note: "4 × 1.5 = 6" }) }),
		on("copies").state({
			a: arr([1, 2, 3, 4], { label: "old" }),
			b: arr([1, 2, 3, 4, null, null], { label: "data", tones: { 0: "good", 1: "good", 2: "good", 3: "good" } }),
		}),
		on("across").state({ a: arr([1, 2, 3, 4], { label: "old", crossed: [0, 1, 2, 3] }) }),
		on("fits").state({ b: arr([1, 2, 3, 4, 5, null], { label: "data", ptr: { size: 5 }, tones: { 4: "good" } }) }),
		on("spare").state({ b: arr([1, 2, 3, 4, 5, null], { label: "data", ptr: { size: 5 }, tones: { 5: "on" } }) }),
		on("capacity").state({
			b: arr([1, 2, 3, 4, 5, null], { label: "data", ptr: { size: 5 }, tones: { 5: "on" }, note: "capacity 6" }),
		}),
	]),
})

const listSorting = section("list-sorting", {
	since: { version: 21, feature: "getFirst / getLast / reversed", note: "Sequenced collections. List.of: Java 9" },
	transcript: `
		Lists keep items in the order you added them. Often you need a different order. That's **sorting**.

		3 runners finish in \`42\`, \`17\` and \`30\` seconds. Who won? You scan by eye: \`17\`. For a full ranking, you want them in order.

		\`Collections.sort\` puts them smallest first: \`[17, 30, 42]\`. The winner is at the front, so \`getFirst\` gives \`17\`.

		Since Java 21, \`reversed\` shows the list back to front without sorting again: \`[42, 30, 17]\`.

		Sorting costs \`O(n log n)\`, a bit more than one look at each item. Sort once, then read the ranks straight off.
	`,
	code: {
		animation: stack(
			slot.optional(
				"dl",
				stack(line("decl", "List<Integer> secs ="), line("decl2", "    new ArrayList<>(List.of(42, 17, 30));")),
			),
			slot.optional(
				"cl",
				stack(
					line("cs", ["Collections.sort(secs);", slot.optional("cc", "  // O(n log n)")]),
					line("p1", ["IO.println(secs);", slot.optional("o1", output("[17, 30, 42]"))]),
				),
			),
			slot.optional("gl", line("gf", ["IO.println(secs.getFirst());", slot.optional("o3", output("17"))])),
			slot.optional(
				"rl",
				stack(
					line("rv", "List<Integer> back = secs.reversed();"),
					line("p2", ["IO.println(back);", slot.optional("o2", output("[42, 30, 17]"))]),
				),
			),
		),
		flow: [
			on("order").after("ranking").slots({ dl: "shown" }).focus("decl", "decl2"),
			on("Collections.sort").slots({ cl: "shown" }).focus("cs", "p1").cursor("Collections.sort"),
			on("first").slots({ o1: "shown" }).sound("pop"),
			on("front").slots({ gl: "shown" }).focus("gf").cursor("getFirst"),
			on("17").nth(3).slots({ o3: "shown" }).sound("pop"),
			on("reversed").slots({ rl: "shown" }).focus("rv", "p2").cursor("reversed"),
			on("again").slots({ o2: "shown" }).sound("pop"),
			on("costs").slots({ cc: "shown" }).focus("cs").bright("O(n log n)"),
			on("once").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("42").state({ a: arr([42], { label: "secs" }) }),
		on("17").state({ a: arr([42, 17], { label: "secs" }) }),
		on("30").state({ a: arr([42, 17, 30], { label: "secs" }) }),
		on("scan").state({ a: arr([42, 17, 30], { label: "secs", ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("17")
			.nth(2)
			.state({ a: arr([42, 17, 30], { label: "secs", ptr: { i: 2 }, trail: { i: [0, 1] }, tones: { 1: "good" } }) }),
		on("first").state({
			a: arr([42, 17, 30], { label: "before", tones: { 0: "dim", 1: "dim", 2: "dim" } }),
			b: arr([17, 30, 42], { label: "secs" }),
		}),
		on("front").state({ b: arr([17, 30, 42], { label: "secs", tones: { 0: "good" } }) }),
		on("getFirst").state({ b: arr([17, 30, 42], { label: "secs", tones: { 0: "good" }, ptr: { getFirst: 0 } }) }),
		on("reversed").state({ c: arr([42, 30, 17], { label: "back", note: "no re-sort" }) }),
		on("costs").state({ b: arr([17, 30, 42], { label: "secs", note: "n log n" }) }),
	]),
})

const comparators = section("list-comparators", {
	since: { version: 16, feature: "Records", note: "Records: Java 16. List.of: Java 9" },
	transcript: `
		Numbers sort themselves, smallest first. But what about your own objects?

		Take three people with ages: Cy \`31\`, Bo \`25\`, Ana \`31\`. Try \`sort(null)\`, the natural order. Java throws \`ClassCastException\`. A Person has no natural order.

		So you give the rule. A **Comparator** answers one question: of two people, who goes first? You only think about two. Sort does the rest.

		\`comparing(Person::age)\` gives Bo, Cy, Ana. Add \`reversed\`, and the oldest come first: Cy, Ana, Bo.

		Cy and Ana tie at \`31\`, so they keep their starting order. \`thenComparing\` breaks ties by name: Ana, Cy, Bo.
	`,
	code: {
		animation: stack(
			line("rec", "record Person(String name, int age) {}"),
			slot.optional(
				"ll",
				stack(line("list", "List<Person> ppl = new ArrayList<>(List.of("), line("p1", '    new Person("Cy", 31),')),
			),
			slot.optional("l2", line("p2", '    new Person("Bo", 25),')),
			slot.optional("l3", line("p3", '    new Person("Ana", 31)));')),
			slot.optional(
				"sl",
				line("s1", [
					"ppl.sort(",
					slot("arg", { nul: "null);", cmp: "Comparator" }),
					slot.optional("err", output("ClassCastException")),
				]),
			),
			slot.optional("c1", line("s2", ["    .comparing(Person::age)", slot("e1", { end: ");", more: "" })])),
			slot.optional("c2", line("s3", ["    .reversed()", slot("e2", { end: ");", more: "" })])),
			slot.optional("c3", line("s4", "    .thenComparing(Person::name));")),
			slot.optional(
				"lp",
				stack(
					line("for", "for (Person p : ppl)"),
					line("pr", [
						'    IO.print(p.name() + " ");',
						slot.optional("o1", output("Bo Cy Ana")),
						slot.optional("o2", output("Cy Ana Bo")),
						slot.optional("o3", output("Ana Cy Bo")),
					]),
				),
			),
		),
		base: { arg: "nul", e1: "end", e2: "end" },
		flow: [
			on("Cy").slots({ ll: "shown" }).focus("list", "p1"),
			on("Bo").slots({ l2: "shown" }).focus("p2"),
			on("Ana").slots({ l3: "shown" }).focus("p3"),
			on("sort(null)").slots({ sl: "shown" }).focus("s1").cursor("sort(null)"),
			on("ClassCastException").slots({ err: "shown" }).squiggle("sort(null)", { color: "red" }).sound("derp"),
			on("Comparator").slots({ arg: "cmp", err: "hidden" }).focus("s1").cursor("Comparator").sound("whoosh"),
			on("comparing(Person::age)").slots({ c1: "shown" }).focus("s1", "s2"),
			on("gives").slots({ lp: "shown", o1: "shown" }).focus("for", "pr").sound("pop"),
			on("reversed").slots({ e1: "more", c2: "shown" }).focus("s2", "s3").cursor("reversed()"),
			on("first").nth(3).slots({ o1: "hidden", o2: "shown" }).focus("pr").sound("pop"),
			on("tie").focus("p1", "p3").bright("31").bright("31", { nth: 2 }),
			on("thenComparing").slots({ e2: "more", c3: "shown" }).focus("s3", "s4").cursor("thenComparing"),
			on("name").slots({ o2: "hidden", o3: "shown" }).focus("pr").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("Cy").state({ a: arr(["Cy"], { label: "ppl", under: { 0: "31" } }) }),
		on("Bo").state({ a: arr(["Cy", "Bo"], { label: "ppl", under: { 0: "31", 1: "25" } }) }),
		on("Ana").state({ a: arr(["Cy", "Bo", "Ana"], { label: "ppl", under: { 0: "31", 1: "25", 2: "31" } }) }),
		on("ClassCastException").state({
			a: arr(["Cy", "Bo", "Ana"], {
				label: "ppl",
				under: { 0: "31", 1: "25", 2: "31" },
				tones: { 0: "bad", 1: "bad" },
				note: "who first?",
			}),
		}),
		on("question").state({
			a: arr(["Cy", "Bo", "Ana"], {
				label: "ppl",
				under: { 0: "31", 1: "25", 2: "31" },
				tones: { 0: "pick", 1: "pick" },
				note: "Cy or Bo?",
			}),
		}),
		on("rest").state({ a: arr(["Cy", "Bo", "Ana"], { label: "ppl", under: { 0: "31", 1: "25", 2: "31" } }) }),
		on("comparing(Person::age)").state({ b: flow(["age"], { label: "rule", active: 0 }) }),
		on("gives").state({ c: arr(["Bo", "Cy", "Ana"], { label: "sorted", under: { 0: "25", 1: "31", 2: "31" } }) }),
		on("reversed").state({ b: flow(["age", "reversed"], { label: "rule", active: 1 }) }),
		on("first")
			.nth(3)
			.state({ c: arr(["Cy", "Ana", "Bo"], { label: "sorted", under: { 0: "31", 1: "31", 2: "25" } }) }),
		on("tie").state({
			c: arr(["Cy", "Ana", "Bo"], {
				label: "sorted",
				under: { 0: "31", 1: "31", 2: "25" },
				tones: { 0: "warn", 1: "warn" },
			}),
		}),
		on("thenComparing").state({ b: flow(["age", "reversed", "name"], { label: "rule", active: 2 }) }),
		on("name").state({
			c: arr(["Ana", "Cy", "Bo"], {
				label: "sorted",
				under: { 0: "31", 1: "31", 2: "25" },
				tones: { 0: "good", 1: "good" },
			}),
		}),
	]),
})

const lists = section("list-implementations", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		ArrayList isn't the only \`List\`. Java has a second one: LinkedList. It doesn't use an array at all.

		Think of a treasure hunt: each clue holds a value and tells you where the next clue is. Each clue is a **node**.

		To \`get(2)\`, it can't jump. It starts at the first node and follows the links: \`10\`, \`20\`, \`30\`. That's a walk, so \`O(n)\`.

		But adding \`5\` at the front is cheap. An ArrayList shifts every item right. Here it's one new link: \`O(1)\`.

		Which to pick? For lots of front work, ArrayDeque is faster still. Otherwise, use ArrayList.
	`,
	code: {
		animation: stack(
			slot.optional(
				"dl",
				stack(
					line("decl", "List<Integer> nums ="),
					line("decl2", [
						"    new ",
						slot("impl", { linked: "Linked", array: "Array" }),
						"List<>(List.of(10, 20, 30));",
					]),
				),
			),
			slot.optional("gl", line("get", ["IO.println(nums.get(2));", slot.optional("o1", output("30"))])),
			slot.optional("al", line("add", ["nums.add(0, 5);  // ", slot("addc", { linked: "O(1)", array: "O(n)" })])),
			slot.optional("pl", line("print", ["IO.println(nums);", slot.optional("o2", output("[5, 10, 20, 30]"))])),
		),
		base: { impl: "linked", addc: "linked" },
		flow: [
			on("LinkedList").slots({ dl: "shown" }).focus("decl", "decl2").cursor("LinkedList"),
			on("get(2)").slots({ gl: "shown" }).focus("get").cursor("get(2)"),
			on("30").slots({ o1: "shown" }).sound("pop"),
			on("front").slots({ al: "shown" }).focus("add").cursor("add(0, 5)"),
			on("new").slots({ pl: "shown", o2: "shown" }).focus("add", "print").bright("O(1)").sound("pop"),
			on("pick").focus("decl", "decl2"),
			on("Otherwise").slots({ impl: "array", addc: "array" }).focus("decl2").cursor("ArrayList").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null, d: null }, [
		on("List").state({ a: roadmap("List", "LinkedList") }),
		on("hunt").state({ a: null, b: linked([10, 20, 30], { label: "nums" }) }),
		on("value").state({ b: linked([10, 20, 30], { label: "nums", tones: { 0: "on" }, under: { 0: "value" } }) }),
		on("next").state({
			b: linked([10, 20, 30], { label: "nums", tones: { 0: "on" }, under: { 0: "value" }, note: "+ next link" }),
		}),
		on("node").state({ b: linked([10, 20, 30], { label: "nums", under: { 0: "node", 1: "node", 2: "node" } }) }),
		on("get(2)").state({ b: linked([10, 20, 30], { label: "nums" }) }),
		on("first").state({ b: linked([10, 20, 30], { label: "nums", ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("20").state({
			b: linked([10, 20, 30], { label: "nums", ptr: { i: 1 }, trail: { i: [0] }, tones: { 1: "on" } }),
		}),
		on("30").state({
			b: linked([10, 20, 30], { label: "nums", ptr: { i: 2 }, trail: { i: [0, 1] }, tones: { 2: "good" } }),
		}),
		on("walk").state({
			b: linked([10, 20, 30], {
				label: "nums",
				ptr: { i: 2 },
				trail: { i: [0, 1] },
				tones: { 2: "good" },
				note: "2 hops: O(n)",
			}),
		}),
		on("front").state({
			b: linked([10, 20, 30], { label: "nums" }),
			c: arr([10, 20, 30], { label: "array" }),
		}),
		on("shifts").state({
			c: arr([5, 10, 20, 30], {
				label: "array",
				tones: { 0: "good", 1: "warn", 2: "warn", 3: "warn" },
				note: "3 moves",
			}),
		}),
		on("new").state({ b: linked([5, 10, 20, 30], { label: "nums", tones: { 0: "good" }, note: "1 link" }) }),
		on("pick").state({ d: compare("LinkedList", "ArrayDeque", { goodNote: "front work" }) }),
		on("Otherwise").state({
			d: compare("LinkedList", "ArrayList", { badNote: "slow get(i)", goodNote: "the default" }),
		}),
	]),
})

const arrayBasics = section("array-basics", {
	transcript: `
		Lists grow, but sometimes you know exactly how many values you need. Then a plain array is simpler, and the \`Arrays\` class gives it handy tools.

		Say you track 3 nights of sleep. \`new int[3]\` makes 3 slots. What's in them before you write anything? Guess, then look: \`Arrays.toString\` prints \`[0, 0, 0]\`.

		But \`0\` looks like a real, awful night. So \`Arrays.fill\` sets every slot to \`-1\`, meaning not logged yet.

		Log \`8\` hours, then \`5\`. Writing by index is \`O(1)\`: Java jumps straight to the slot.

		\`Arrays.sort\` puts them in order: \`[-1, 5, 8]\`.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("decl", "int[] hrs = new int[3];")),
			slot.optional(
				"pl",
				stack(
					line("p0", "IO.println("),
					line("p0b", ["    Arrays.toString(hrs));", slot.optional("o1", output("[0, 0, 0]"))]),
				),
			),
			slot.optional("fl", line("fill", "Arrays.fill(hrs, -1);")),
			slot.optional("s1", line("set", ["hrs[0] = 8;", slot.optional("c1", "  // O(1)")])),
			slot.optional("s2", line("set2", "hrs[1] = 5;")),
			slot.optional("sl", line("sort", "Arrays.sort(hrs);")),
			slot.optional(
				"ql",
				stack(
					line("p2", "IO.println("),
					line("p2b", ["    Arrays.toString(hrs));", slot.optional("o2", output("[-1, 5, 8]"))]),
				),
			),
		),
		flow: [
			on("new int[3]").slots({ dl: "shown" }).focus("decl").cursor("new int[3]"),
			on("Guess").slots({ pl: "shown" }).focus("p0", "p0b").cursor("Arrays.toString"),
			on("[0, 0, 0]").slots({ o1: "shown" }).sound("pop"),
			on("Arrays.fill").slots({ fl: "shown" }).focus("fill").cursor("Arrays.fill"),
			on("-1").bright("-1"),
			on("Log").nth(2).slots({ s1: "shown" }).focus("set").cursor("hrs[0]"),
			on("5").slots({ s2: "shown" }).focus("set2"),
			on("index").slots({ c1: "shown" }).focus("set", "set2"),
			on("Arrays.sort").slots({ sl: "shown" }).focus("sort").cursor("Arrays.sort"),
			on("order").slots({ ql: "shown", o2: "shown" }).focus("p2", "p2b").sound("pop"),
		],
	},
	component: diagram({ a: null }, [
		on("new int[3]").state({ a: arr(["?", "?", "?"], { label: "hrs" }) }),
		on("[0, 0, 0]").state({ a: arr([0, 0, 0], { label: "hrs" }) }),
		on("0").state({ a: arr([0, 0, 0], { label: "hrs", tones: { 0: "warn", 1: "warn", 2: "warn" } }) }),
		on("-1").state({ a: arr([-1, -1, -1], { label: "hrs", note: "not logged" }) }),
		on("8").state({ a: arr([8, -1, -1], { label: "hrs", tones: { 0: "on" } }) }),
		on("5").state({ a: arr([8, 5, -1], { label: "hrs", tones: { 1: "on" } }) }),
		on("jumps").state({ a: arr([8, 5, -1], { label: "hrs", tones: { 1: "on" }, note: "1 step" }) }),
		on("order").state({ a: arr([-1, 5, 8], { label: "hrs" }) }),
	]),
})

const seatsGrid = (booked: boolean) => [
	[0, 0, 0],
	[0, 0, booked ? 1 : 0],
]

const arrays2d = section("arrays-2d", {
	transcript: `
		Some data comes in rows and columns, like cinema seats. For that, Java uses an array of arrays.

		A tiny cinema has 2 rows of 3 seats. Each row is an array of seats, and the cinema is an array of rows: a **grid**. It starts full of zeros.

		Book row \`1\`, seat \`2\`. Write \`seats[2][1]\` and it crashes: there's no row \`2\`. Row comes first, then seat: \`seats[1][2]\`.

		\`seats.length\` counts rows: \`2\`. \`seats[0].length\` counts seats in a row: \`3\`. \`Arrays.deepToString\` prints the whole grid.

		For a table of values, use \`int[][]\`.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("decl", "int[][] seats = new int[2][3];")),
			slot.optional(
				"bl",
				line("book", [
					"seats[",
					slot("rc", { bad: "2][1", ok: "1][2" }),
					"] = 1;",
					slot.optional("err", output("Index 2 out of bounds")),
				]),
			),
			slot.optional("rl", line("rows", ["IO.println(seats.length);", slot.optional("o1", output("2"))])),
			slot.optional("cl", line("cols", ["IO.println(seats[0].length);", slot.optional("o2", output("3"))])),
			slot.optional(
				"pl",
				stack(
					line("deep", "String s = Arrays.deepToString(seats);"),
					line("dp", ["IO.println(s);", slot.optional("o3", output("[[0, 0, 0], [0, 0, 1]]"))]),
				),
			),
		),
		base: { rc: "bad" },
		flow: [
			on("grid").slots({ dl: "shown" }).focus("decl").cursor("int[][]"),
			on("zeros").bright("new int[2][3]"),
			on("Write").slots({ bl: "shown" }).focus("book").cursor("seats[2][1]"),
			on("crashes").slots({ err: "shown" }).squiggle("seats[2][1]", { color: "red" }).sound("derp"),
			on("comes").after("crashes").slots({ rc: "ok", err: "hidden" }).cursor("seats[1][2]").sound("whoosh"),
			on("seats.length").slots({ rl: "shown", o1: "shown" }).focus("rows").sound("pop"),
			on("seats[0].length").slots({ cl: "shown", o2: "shown" }).focus("cols").sound("pop"),
			on("Arrays.deepToString").slots({ pl: "shown" }).focus("deep", "dp").cursor("deepToString"),
			on("grid").nth(2).slots({ o3: "shown" }).sound("pop"),
			on("table").focus("decl").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("grid").state({ a: grid(seatsGrid(false), { label: "seats" }) }),
		on("Book").state({ a: grid(seatsGrid(false), { label: "seats", tones: { "1,2": "on" } }) }),
		on("crashes").state({ a: grid(seatsGrid(false), { label: "seats", note: "no row 2" }) }),
		on("comes")
			.after("crashes")
			.state({ a: grid(seatsGrid(false), { label: "seats", tones: { "1,2": "on" } }) }),
		on("seats[1][2]").state({ a: grid(seatsGrid(true), { label: "seats", tones: { "1,2": "good" } }) }),
		on("seats.length").state({ a: grid(seatsGrid(true), { label: "seats", note: "2 rows" }) }),
		on("seats[0].length").state({ a: grid(seatsGrid(true), { label: "seats", note: "3 per row" }) }),
	]),
})

const converting = section("converting", {
	transcript: `
		Sometimes you have an array but need a list, or the other way round. Java converts both ways, with one catch.

		Take an array of fruit: fig and kiwi. You want list methods, so \`Arrays.asList\` wraps it: \`[fig, kiwi]\`.

		Now add lime. It throws \`UnsupportedOperationException\`. The wrapper sits on the old array, and arrays can't grow.

		The fix: copy it into a new ArrayList. Now lime fits.

		Going back, \`toArray\` copies the list into a fresh array: length \`3\`.

		Each copy is \`O(n)\`. Only \`asList\` is \`O(1)\`, because it copies nothing.
	`,
	code: {
		animation: stack(
			slot.optional("al", line("arr", 'String[] arr = {"fig", "kiwi"};')),
			slot.optional(
				"wl",
				stack(
					line("as", "List<String> list = Arrays.asList(arr);"),
					line("p1", ["IO.println(list);", slot.optional("o1", output("[fig, kiwi]"))]),
				),
			),
			slot.optional("ml", line("more", "List<String> more = new ArrayList<>(list);")),
			slot.optional(
				"dl",
				line("add", [
					slot("who", { list: "list", more: "more" }),
					'.add("lime");',
					slot.optional("thr", "  // throws"),
				]),
			),
			slot.optional("ql", line("p2", ["IO.println(more);", slot.optional("o2", output("[fig, kiwi, lime]"))])),
			slot.optional("bl", stack(line("back", "String[] back ="), line("back2", "    more.toArray(new String[0]);"))),
			slot.optional("ll", line("len", ["IO.println(back.length);", slot.optional("o3", output("3"))])),
		),
		base: { who: "list" },
		flow: [
			on("array").after("Take").slots({ al: "shown" }).focus("arr"),
			on("want").slots({ wl: "shown" }).focus("as", "p1").cursor("Arrays.asList"),
			on("wraps").slots({ o1: "shown" }).sound("pop"),
			on("Now").slots({ dl: "shown" }).focus("add"),
			on("throws").slots({ thr: "shown" }).squiggle('list.add("lime")', { color: "red" }).sound("derp"),
			on("grow").focus("as"),
			on("copy")
				.slots({ ml: "shown", who: "more", thr: "hidden" })
				.focus("more", "add")
				.cursor("new ArrayList<>(list)"),
			on("fits").slots({ ql: "shown", o2: "shown" }).focus("p2").sound("pop"),
			on("toArray").slots({ bl: "shown" }).focus("back", "back2").cursor("toArray"),
			on("3").slots({ ll: "shown", o3: "shown" }).focus("len").sound("pop"),
			on("asList").focus("as").bright("Arrays.asList").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null, d: null }, [
		on("array")
			.after("Take")
			.state({ a: arr(["fig", "kiwi"], { label: "arr" }) }),
		on("wraps").state({ b: arr(["fig", "kiwi"], { label: "list", note: "same cells" }) }),
		on("lime").state({ b: arr(["fig", "kiwi"], { label: "list", ghosts: 1, tones: { 2: "bad" } }) }),
		on("throws").state({
			b: arr(["fig", "kiwi"], { label: "list", ghosts: 1, tones: { 2: "bad" }, crossed: [2], note: "can't grow" }),
		}),
		on("copy").state({ c: arr(["fig", "kiwi"], { label: "more" }) }),
		on("fits").state({ c: arr(["fig", "kiwi", "lime"], { label: "more", tones: { 2: "good" } }) }),
		on("toArray").state({ a: null, b: null, d: arr(["fig", "kiwi", "lime"], { label: "back" }) }),
		on("3").state({ d: arr(["fig", "kiwi", "lime"], { label: "back", note: "length 3" }) }),
	]),
})

export default chapter(
	"lists",
	"Lists and Arrays",
	[
		group("lists-arraylist", "ArrayList and LinkedList", [
			arraylistBasics,
			arraylistRemove,
			arraylistInside,
			listSorting,
			comparators,
			lists,
		]),
		group("lists-arrays", "Array Toolbox", [arrayBasics, arrays2d, converting]),
	],
	{
		description:
			"ArrayList up close: the remove trap, how it grows, sorting and comparators. Then LinkedList, and the everyday array tools.",
		order: 80.5,
	},
)

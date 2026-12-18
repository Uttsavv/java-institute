import { arr, chapter, diagram, family, flow, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const roadmap = (lit: string, note?: string) =>
	family("Collection", ["List", "Set", "Queue"], { apart: "Map", lit: [lit], ...(note ? { note } : {}) })

const whyCollections = section("why-collections", {
	transcript: `
		This part of the course is about **data structures**: ways to store data so a program can use it fast. In Java, most of them are **collections**.

		A collection is just a group of things, like a coin collection. In Java, it's an object that holds other objects. You've used a few already: ArrayList, HashSet and HashMap.

		Why not use arrays? \`new int[3]\` gives exactly 3 slots, numbered \`0\` to \`2\`. Write to \`a[3]\` and Java crashes: there's no slot 3. An array's size is **fixed**.

		A collection grows. Add 5, 8, 2 and 9 to an ArrayList, and \`size()\` says \`4\`. It made room by itself.
	`,
	code: {
		animation: stack(
			slot.optional(
				"known",
				stack(
					line("k1", "List<String> names = new ArrayList<>();"),
					slot.optional("k2l", line("k2", "Set<String> tags = new HashSet<>();")),
					slot.optional("k3l", line("k3", "Map<String, Integer> ages = new HashMap<>();")),
				),
			),
			slot.optional("arrl", line("arr", "int[] a = new int[3];")),
			slot.optional("badl", line("bad", ["a[3] = 7;", slot.optional("o1", output("ArrayIndexOutOfBoundsException"))])),
			slot.optional("decl", line("ldecl", "ArrayList<Integer> nums = new ArrayList<>();")),
			slot.optional("a12", stack(line("add1", "nums.add(5);"), line("add2", "nums.add(8);"))),
			slot.optional("a34", stack(line("add3", "nums.add(2);"), line("add4", "nums.add(9);"))),
			slot.optional("sizel", line("size", ["IO.println(nums.size());", slot.optional("o2", output("4"))])),
			slot.optional("printl", line("print", ["IO.println(nums);", output("[5, 8, 2, 9]")])),
		),
		flow: [
			on("ArrayList").slots({ known: "shown" }).focus("k1").bright("ArrayList"),
			on("HashSet").slots({ k2l: "shown" }).focus("k2").bright("HashSet"),
			on("HashMap").slots({ k3l: "shown" }).focus("k3").bright("HashMap"),
			on("Why").slots({ known: "hidden" }),
			on("new int[3]").slots({ arrl: "shown" }).focus("arr").cursor("new int[3]"),
			on("Write").slots({ badl: "shown" }).focus("bad").cursor("a[3]"),
			on("crashes").slots({ o1: "shown" }).squiggle("a[3] = 7", { color: "red" }).sound("derp"),
			on("fixed").focus("arr").bright("new int[3]"),
			on("grows").slots({ decl: "shown" }).focus("ldecl").bright("ArrayList"),
			on("Add").slots({ a12: "shown" }).focus("add1", "add2"),
			on("2").nth(2).slots({ a34: "shown" }).focus("add3", "add4"),
			on("size()").nth(2).slots({ sizel: "shown" }).focus("size").bright("size()"),
			on("4").slots({ o2: "shown" }).sound("pop"),
			on("room").slots({ printl: "shown" }).focus("print").sound("success"),
		],
	},
	component: diagram({ coins: null, a: null, nums: null, order: ["coins", "a", "nums"] }, [
		on("group").state({ coins: arr([1, 2, 5, 10], { indices: false, label: "coins" }) }),
		on("objects").state({ coins: arr([1, 2, 5, 10], { indices: false, label: "coins", note: "one group" }) }),
		on("Why").state({ coins: null }),
		on("new int[3]").state({ a: arr([0, 0, 0], { label: "a" }) }),
		on("0").state({ a: arr([0, 0, 0], { label: "a", tones: { 0: "on", 1: "on", 2: "on" } }) }),
		on("Write").state({ a: arr([0, 0, 0], { label: "a", ghosts: 1, tones: { 3: "bad" } }) }),
		on("crashes").state({
			a: arr([0, 0, 0], { label: "a", ghosts: 1, tones: { 3: "bad" }, crossed: [3], note: "no slot 3" }),
		}),
		on("fixed").state({ a: arr([0, 0, 0], { label: "a", ghosts: 1, crossed: [3], note: "size fixed" }) }),
		on("grows").state({ nums: arr([], { label: "nums" }) }),
		on("5").state({ nums: arr([5], { label: "nums" }) }),
		on("8").state({ nums: arr([5, 8], { label: "nums" }) }),
		on("2")
			.nth(2)
			.state({ nums: arr([5, 8, 2], { label: "nums" }) }),
		on("9").state({ nums: arr([5, 8, 2, 9], { label: "nums" }) }),
		on("size()")
			.nth(2)
			.state({ nums: arr([5, 8, 2, 9], { label: "nums", note: "size ?" }) }),
		on("4").state({ nums: arr([5, 8, 2, 9], { label: "nums", note: "size 4" }) }),
		on("room").state({
			nums: arr([5, 8, 2, 9], { label: "nums", tones: { 0: "good", 1: "good", 2: "good", 3: "good" }, note: "size 4" }),
		}),
	]),
})

const family_ = section("interface-family", {
	transcript: `
		Java's collections all belong to one family, the **Collections Framework**. Before it, early Java had separate classes like Vector and Hashtable, each with its own method names. Code for one didn't work with another.

		Here's the family tree. Don't memorize it. We'll come back to it in every chapter.

		At the top is \`Collection\`: any group you can add to and loop over. Each branch adds one rule. A \`List\` keeps things in order, like a to-do list. A \`Set\` has no repeats. A \`Queue\` is a line at the doctor's: first in, first out.

		\`Map\` sits apart. It links keys to values, like roll numbers to students.

		In code, the left side names the **interface**. The right side picks the class.
	`,
	code: {
		animation: stack(
			slot.optional(
				"old",
				stack(
					slot.optional("vl", stack(line("v1", "var v = new Vector<String>();"), line("v2", 'v.addElement("tea");'))),
					slot.optional(
						"hl",
						stack(line("h1", "var h = new Hashtable<String, Integer>();"), line("h2", 'h.put("tea", 1);')),
					),
				),
			),
			slot.optional("cl", line("c", "Collection<String> c = new ArrayList<>();")),
			slot.optional("ll", line("l", "List<String> l = new ArrayList<>();")),
			slot.optional("sl", line("s", "Set<String> s = new HashSet<>();")),
			slot.optional("ql", line("q", "Queue<String> q = new ArrayDeque<>();")),
			slot.optional("ml", line("m", "Map<String, Integer> m = new HashMap<>();")),
		),
		flow: [
			on("Vector").slots({ old: "shown", vl: "shown" }).focus("v1", "v2"),
			on("Hashtable").slots({ hl: "shown" }).focus("h1", "h2"),
			on("own").focus("v2", "h2").bright("addElement").bright("put"),
			on("work").sound("derp"),
			on("tree").slots({ old: "hidden" }),
			on("Collection").after("top").slots({ cl: "shown" }).focus("c").cursor("Collection"),
			on("List").slots({ ll: "shown" }).focus("l"),
			on("Set").slots({ sl: "shown" }).focus("s"),
			on("Queue").slots({ ql: "shown" }).focus("q"),
			on("Map").slots({ ml: "shown" }).focus("m"),
			on("left")
				.focus("c", "l", "s", "q", "m")
				.bright("Collection<String>")
				.bright("List<String>")
				.bright("Set<String>")
				.bright("Queue<String>")
				.bright("Map<String, Integer>"),
			on("right")
				.bright("new ArrayList<>()")
				.bright("new ArrayList<>()", { nth: 2 })
				.bright("new HashSet<>()")
				.bright("new ArrayDeque<>()")
				.bright("new HashMap<>()")
				.sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("tree").state({ a: family("Collection", ["List", "Set", "Queue"], { apart: "Map" }) }),
		on("Collection")
			.after("top")
			.state({ a: roadmap("Collection") }),
		on("List").state({ a: roadmap("List") }),
		on("Set").state({ a: roadmap("Set") }),
		on("Queue").state({ a: roadmap("Queue") }),
		on("Map").state({ a: roadmap("Map") }),
		on("interface").state({
			a: family("Collection", ["List", "Set", "Queue"], {
				apart: "Map",
				lit: ["Collection", "List", "Set", "Queue", "Map"],
				note: "interfaces",
			}),
		}),
	]),
})

const sharedMethods = section("shared-methods", {
	transcript: `
		Because they're one family, collections share the same basic methods. Learn them once, and they work everywhere.

		Put tea, jam and tea again in a \`List\`. In code, each item is one \`add\`. \`size()\` counts them: \`3\`. \`contains\` checks for jam: \`true\`. \`remove\` takes it out. A loop over the rest prints \`tea tea\`.

		Now change one word: \`List\` to \`Set\`. Same code. This time \`size()\` says \`2\`, because a Set keeps only one tea.
	`,
	code: {
		animation: stack(
			slot.optional(
				"dl",
				line("decl", [
					slot("t", { list: "List", set: "Set" }),
					"<String> bag = new ",
					slot("t2", { list: "ArrayList", set: "HashSet" }),
					"<>();",
				]),
			),
			slot.optional("a12", stack(line("a1", 'bag.add("tea");'), line("a2", 'bag.add("jam");'))),
			slot.optional("a3l", line("a3", 'bag.add("tea");')),
			slot.optional(
				"sl",
				line("size", ["IO.println(bag.size());", slot.optional("o1", output("3")), slot.optional("o1b", output("2"))]),
			),
			slot.optional("hl", line("has", ['IO.println(bag.contains("jam"));', slot.optional("o2", output("true"))])),
			slot.optional("rl", line("rm", 'bag.remove("jam");')),
			slot.optional(
				"ll",
				stack(
					line("for", "for (String x : bag)"),
					line("pr", ['    IO.print(x + " ");', slot.optional("o4", output("tea tea"))]),
				),
			),
		),
		base: { t: "list", t2: "list" },
		flow: [
			on("List").slots({ dl: "shown" }).focus("decl").bright("List"),
			on("code").slots({ a12: "shown" }).focus("a1", "a2"),
			on("each").slots({ a3l: "shown" }).focus("a1", "a2", "a3"),
			on("size()").slots({ sl: "shown", o1: "shown" }).focus("size").sound("pop"),
			on("contains").slots({ hl: "shown", o2: "shown" }).focus("has").cursor("contains").sound("pop"),
			on("remove").slots({ rl: "shown" }).focus("rm").cursor("remove"),
			on("loop").slots({ ll: "shown" }).focus("for", "pr"),
			on("tea tea").slots({ o4: "shown" }).sound("pop"),
			on("change").focus("decl").cursor("List"),
			on("Set").slots({ t: "set", t2: "set", o1: "hidden", o4: "hidden" }).focus("decl").sound("whoosh"),
			on("size()").nth(2).focus("size"),
			on("2").slots({ o1b: "shown" }).sound("pop"),
			on("keeps").focus.all().sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("tea").state({ a: arr(["tea"], { label: "bag" }) }),
		on("jam").state({ a: arr(["tea", "jam"], { label: "bag" }) }),
		on("again").state({ a: arr(["tea", "jam", "tea"], { label: "bag" }) }),
		on("List").state({ a: arr(["tea", "jam", "tea"], { label: "bag", note: "List" }) }),
		on("counts").state({ a: arr(["tea", "jam", "tea"], { label: "bag", note: "3 items" }) }),
		on("contains").state({ a: arr(["tea", "jam", "tea"], { label: "bag", tones: { 1: "good" } }) }),
		on("remove").state({ a: arr(["tea", "jam", "tea"], { label: "bag", tones: { 1: "bad" } }) }),
		on("out").state({ a: arr(["tea", "jam", "tea"], { label: "bag", crossed: [1] }) }),
		on("tea tea").state({
			a: arr(["tea", "jam", "tea"], { label: "bag", crossed: [1], tones: { 0: "good", 2: "good" } }),
		}),
		on("Set").state({ a: arr(["tea", "jam", "tea"], { label: "bag", note: "Set" }) }),
		on("2").state({ a: arr(["tea", "jam", "tea"], { label: "bag", note: "size 2" }) }),
		on("keeps").state({
			a: arr(["tea", "jam", "tea"], { label: "bag", crossed: [2], tones: { 0: "good" }, note: "size 2" }),
		}),
	]),
})

const howFast = section("how-fast", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Some collections answer the same question much faster than others. To compare them, we count steps.

		Say you want to know: is Mei on the guest list? Check by eye: Ana? No. Raj? No. Mei? Yes. 3 guests, 3 checks.

		In code, a list's \`contains\` works the same way, one item at a time. With 10,000 guests, that's up to 10,000 checks. The work grows with \`n\`, the number of items. We write that \`O(n)\`, which is called **Big O**.

		A HashSet turns Mei into a slot number and jumps straight there. 1 look, at any size: \`O(1)\`. Need fast lookups? Use a HashSet.
	`,
	code: {
		animation: stack(
			slot.optional(
				"dl",
				stack(
					line("decl", [
						slot("t", { list: "List", set: "Set" }),
						"<String> guests = new ",
						slot("t2", { list: "ArrayList", set: "HashSet" }),
						"<>(",
					]),
					line("decl2", '    List.of("Ana", "Raj", "Mei"));'),
				),
			),
			slot.optional("cost", line("costl", ["// ", slot("big", { n: "O(n)", one: "O(1)" })])),
			slot.optional("hl", line("has", ['IO.println(guests.contains("Mei"));', slot.optional("o1", output("true"))])),
		),
		base: { t: "list", t2: "list", big: "n" },
		flow: [
			on("code").slots({ dl: "shown" }).focus("decl", "decl2"),
			on("contains").slots({ hl: "shown" }).focus("has").cursor("contains"),
			on("way").slots({ o1: "shown" }).sound("pop"),
			on("checks").nth(2).squiggle("contains", { color: "yellow" }).sound("alarm"),
			on("write").slots({ cost: "shown" }).focus("costl", "has"),
			on("Big").bright("O(n)"),
			on("HashSet")
				.slots({ t: "set", t2: "set", big: "one" })
				.focus("decl", "costl", "has")
				.cursor("HashSet")
				.sound("whoosh"),
			on("look").bright("O(1)").sound("success"),
			on("Need").focus("decl", "decl2"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("list").state({ a: arr(["Ana", "Raj", "Mei"], { label: "guests" }) }),
		on("Ana").state({ a: arr(["Ana", "Raj", "Mei"], { label: "guests", ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("No").state({ a: arr(["Ana", "Raj", "Mei"], { label: "guests", ptr: { i: 0 }, tones: { 0: "dim" } }) }),
		on("Raj").state({
			a: arr(["Ana", "Raj", "Mei"], {
				label: "guests",
				ptr: { i: 1 },
				trail: { i: [0] },
				tones: { 0: "dim", 1: "on" },
			}),
		}),
		on("Mei")
			.nth(2)
			.state({
				a: arr(["Ana", "Raj", "Mei"], {
					label: "guests",
					ptr: { i: 2 },
					trail: { i: [0, 1] },
					tones: { 0: "dim", 1: "dim", 2: "on" },
				}),
			}),
		on("Yes").state({
			a: arr(["Ana", "Raj", "Mei"], {
				label: "guests",
				ptr: { i: 2 },
				trail: { i: [0, 1] },
				tones: { 0: "dim", 1: "dim", 2: "good" },
			}),
		}),
		on("checks").state({
			a: arr(["Ana", "Raj", "Mei"], {
				label: "guests",
				ptr: { i: 2 },
				trail: { i: [0, 1] },
				tones: { 0: "dim", 1: "dim", 2: "good" },
				note: "3 checks",
			}),
		}),
		on("checks")
			.nth(2)
			.state({
				a: arr(["Ana", "Raj", "Mei"], {
					label: "guests",
					ptr: { i: 2 },
					trail: { i: [0, 1] },
					tones: { 0: "dim", 1: "dim", 2: "good" },
					note: "n checks",
				}),
			}),
		on("turns").state({ b: flow(["Mei", "hash", "slot 2"], { active: 0 }) }),
		on("slot").state({ b: flow(["Mei", "hash", "slot 2"], { active: 2 }) }),
		on("jumps").state({ c: arr(["Raj", null, "Mei", "Ana"], { label: "set", tones: { 2: "good" } }) }),
		on("look").state({ c: arr(["Raj", null, "Mei", "Ana"], { label: "set", tones: { 2: "good" }, note: "1 look" }) }),
	]),
})

export default chapter(
	"collections-ii",
	"Collections Overview",
	[group("collections-ii-intro", "What a Collection Is", [whyCollections, family_, sharedMethods, howFast])],
	{
		description:
			"What data structures and collections are, the Collections Framework family tree, the methods every collection shares, and Big O.",
		order: 80,
	},
)

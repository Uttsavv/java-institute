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

const whyCollections = section("why-collections", {
	transcript: `
		You're saving scores, but you don't know how many. An array? \`new int[3]\` gives exactly 3 slots, numbered \`0\` to \`2\`.

		A 4th score arrives. Write it to \`a[3]\` and Java crashes with \`ArrayIndexOutOfBoundsException\`. An array's size is **fixed**.

		We need something that grows: an ArrayList. Add 5, 8, 2 and 9. What should \`size()\` say? It says \`4\`.
		You never chose a size. It made room.

		That's a **collection**: it holds objects and grows as you add.
	`,
	code: {
		animation: stack(
			slot.optional("arrl", line("arr", "int[] a = new int[3];")),
			slot.optional("badl", line("bad", ["a[3] = 7;", slot.optional("o1", output("ArrayIndexOutOfBoundsException"))])),
			slot.optional("decl", line("ldecl", "ArrayList<Integer> nums = new ArrayList<>();")),
			slot.optional("a12", stack(line("add1", "nums.add(5);"), line("add2", "nums.add(8);"))),
			slot.optional("a34", stack(line("add3", "nums.add(2);"), line("add4", "nums.add(9);"))),
			slot.optional("sizel", line("size", ["IO.println(nums.size());", slot.optional("o2", output("4"))])),
			slot.optional("printl", line("print", ["IO.println(nums);", output("[5, 8, 2, 9]")])),
		),
		flow: [
			on("new int[3]").slots({ arrl: "shown" }).focus("arr").cursor("new int[3]"),
			on("Write").slots({ badl: "shown" }).focus("bad").cursor("a[3]"),
			on("crashes").slots({ o1: "shown" }).squiggle("a[3] = 7", { color: "red" }).sound("derp"),
			on("fixed").focus("arr").bright("new int[3]"),
			on("grows").slots({ decl: "shown" }).focus("ldecl").cursor("ArrayList"),
			on("Add").slots({ a12: "shown" }).focus("add1", "add2"),
			on("2").nth(2).slots({ a34: "shown" }).focus("add3", "add4"),
			on("size()").nth(2).slots({ sizel: "shown" }).focus("size").cursor("size()"),
			on("4").slots({ o2: "shown" }).sound("pop"),
			on("never").focus("ldecl").bright("new ArrayList<>()"),
			on("room").slots({ printl: "shown" }).focus("print").sound("pop"),
			on("collection").bright("ArrayList<Integer>").sound("success"),
		],
	},
	component: diagram({ a: null, nums: null }, [
		on("new int[3]").state({ a: arr([0, 0, 0], { label: "a" }) }),
		on("0").state({ a: arr([0, 0, 0], { label: "a", tones: { 0: "on" } }) }),
		on("2").state({ a: arr([0, 0, 0], { label: "a", tones: { 2: "on" } }) }),
		on("4th").state({ a: arr([0, 0, 0], { label: "a", ghosts: 1 }) }),
		on("Write").state({ a: arr([0, 0, 0], { label: "a", ghosts: 1, tones: { 3: "bad" } }) }),
		on("crashes").state({
			a: arr([0, 0, 0], { label: "a", ghosts: 1, tones: { 3: "bad" }, crossed: [3], note: "no slot 3" }),
		}),
		on("fixed").state({ a: arr([0, 0, 0], { label: "a", ghosts: 1, crossed: [3], note: "size fixed" }) }),
		on("ArrayList").state({ nums: arr([], { label: "nums" }) }),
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
		Java has many collections. Where does each one fit? Picture a family tree.

		At the top is \`Collection\`: anything you can add to and loop over.

		Each child adds one promise. A \`List\` keeps order. A \`Set\` drops repeats. A \`Queue\` is first in, first out.

		\`Map\` stands apart: it links keys to values.

		The left side of each line is the **interface**: what it can do. The right side is the class that does it.
	`,
	code: {
		animation: stack(
			slot.optional("cl", line("c", "Collection<String> c = new ArrayList<>();")),
			slot.optional("ll", line("l", "List<String> l = new ArrayList<>();")),
			slot.optional("sl", line("s", "Set<String> s = new HashSet<>();")),
			slot.optional("ql", line("q", "Queue<String> q = new ArrayDeque<>();")),
			slot.optional("ml", line("m", "Map<String, Integer> m = new HashMap<>();")),
		),
		flow: [
			on("Collection").nth(2).slots({ cl: "shown" }).focus("c").cursor("Collection"),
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
			.nth(2)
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
		Put tea, jam and tea again in a \`List\`. How many items? Count them: 3.

		In code, each item is one \`add\`. \`size()\` agrees: \`3\`. \`contains\` finds the jam: \`true\`.
		\`remove\` takes it out. A loop over the rest prints \`tea tea\`.

		Now change one word: \`List\` to \`Set\`. Same lines. What should \`size()\` say? It says \`2\`. A Set keeps one tea.

		The whole family shares these methods. Learn them once.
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
			on("List").slots({ dl: "shown" }).focus("decl").cursor("List"),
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
			on("once").focus.all().sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("tea").state({ a: arr(["tea"], { label: "bag" }) }),
		on("jam").state({ a: arr(["tea", "jam"], { label: "bag" }) }),
		on("again").state({ a: arr(["tea", "jam", "tea"], { label: "bag" }) }),
		on("List").state({ a: arr(["tea", "jam", "tea"], { label: "bag", note: "List" }) }),
		on("3").state({ a: arr(["tea", "jam", "tea"], { label: "bag", note: "3 items" }) }),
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
		Is Mei invited? Check the guest list by eye: Ana? No. Raj? No. Mei? Yes. 3 guests, 3 checks.

		In code, the list's \`contains\` walks the same way. With 10,000 guests, that's up to 10,000 checks.
		The work grows with \`n\`, the number of items. We write that \`O(n)\`: **Big O**, how work grows with data.

		A HashSet turns Mei into a slot number and jumps straight there. 1 look, at any size: \`O(1)\`.

		Need fast lookups? Use a HashSet.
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
		on("list").state({ a: arr(["Ana", "Raj", "Mei"], { label: "list" }) }),
		on("Ana").state({ a: arr(["Ana", "Raj", "Mei"], { label: "list", ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("No").state({ a: arr(["Ana", "Raj", "Mei"], { label: "list", ptr: { i: 0 }, tones: { 0: "dim" } }) }),
		on("Raj").state({
			a: arr(["Ana", "Raj", "Mei"], { label: "list", ptr: { i: 1 }, trail: { i: [0] }, tones: { 0: "dim", 1: "on" } }),
		}),
		on("Mei")
			.nth(2)
			.state({
				a: arr(["Ana", "Raj", "Mei"], {
					label: "list",
					ptr: { i: 2 },
					trail: { i: [0, 1] },
					tones: { 0: "dim", 1: "dim", 2: "on" },
				}),
			}),
		on("Yes").state({
			a: arr(["Ana", "Raj", "Mei"], {
				label: "list",
				ptr: { i: 2 },
				trail: { i: [0, 1] },
				tones: { 0: "dim", 1: "dim", 2: "good" },
			}),
		}),
		on("checks").state({
			a: arr(["Ana", "Raj", "Mei"], {
				label: "list",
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
					label: "list",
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

const arraylistBasics = section("arraylist-basics", {
	transcript: `
		We're on \`List\` in the family tree. Meet ArrayList.

		Make a playlist. \`add\` puts each song on the end: Rain, Polka, Surf. Which one is at index \`1\`? Not Rain.
		Counting starts at \`0\`, so it's Polka. \`get(1)\` agrees: it prints Polka.

		\`set\` swaps the song at a spot: Disco replaces Polka. \`size()\` counts songs: \`3\`. \`indexOf\` finds where Surf sits: \`2\`.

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
		Your list is \`[7, 5, 1, 9]\`. You want the \`1\` gone, so you call \`remove(1)\`. What do you expect? \`[7, 5, 9]\`.
		You get \`[7, 1, 9]\`. The \`5\` vanished.

		A plain \`int\` means an **index**. Index \`1\` holds the \`5\`. Everything after it shifts left to close the gap.

		To remove by value, pass an object: \`Integer.valueOf(1)\`. Now the \`1\` goes and the \`5\` stays.

		Either way, every item after the gap shifts: \`O(n)\`. Remove from the end, and nothing shifts.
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
		How can a list grow when arrays can't? Inside, an ArrayList is a plain array plus a \`size\`: the slots in use.

		Add \`1\` to \`4\`: each goes in the next free slot. Now add \`5\`. The array is full.

		So it makes a new array 1.5 times bigger and **copies** everything across. Then \`5\` fits.

		That spare slot is **capacity**: room before the next copy. A copy is \`O(n)\`, but rare, so \`add\` is \`O(1)\` on average.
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
		3 runners finish in \`42\`, \`17\` and \`30\` seconds. Who won? You scan by eye: \`17\`. But for a full ranking, you want them in order.

		\`Collections.sort\` puts them smallest first: \`[17, 30, 42]\`. The winner sits at the front, so \`getFirst\` gives \`17\`.

		Since Java 21, \`reversed\` shows the list back to front, without sorting again: \`[42, 30, 17]\`.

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
			on("order").slots({ dl: "shown" }).focus("decl", "decl2"),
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
		Sort three people by age: Cy \`31\`, Bo \`25\`, Ana \`31\`. Try \`sort(null)\`, the natural order.
		Java throws \`ClassCastException\`: a Person has no natural order.

		You supply the rule. A **Comparator** answers one question: of two people, who goes first? Sort does the rest.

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
			on("first").nth(2).slots({ o1: "hidden", o2: "shown" }).focus("pr").sound("pop"),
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
			.nth(2)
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
		\`List\` has a second class: LinkedList. Think of a treasure hunt: each clue holds a value and points to the next clue.
		Each clue is a **node**.

		\`get(2)\` can't jump. It begins at the first node and follows the links: \`10\`, \`20\`, \`30\`. That's a walk, so \`O(n)\`.

		Add \`5\` at the front. An ArrayList shifts every item right. Here it's one new link: \`O(1)\`.

		Which to pick? For front work, ArrayDeque is faster still. Otherwise, use ArrayList.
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
		Track 3 nights of sleep in an array. \`new int[3]\` makes 3 slots. What's in them before you write anything?
		Guess, then look: \`Arrays.toString\` prints \`[0, 0, 0]\`.

		A \`0\` looks like a real, awful night. So \`Arrays.fill\` sets every slot to \`-1\`: not logged yet.

		Log \`8\` hours, then \`5\`. Writing by index is \`O(1)\`: Java jumps straight to the slot.

		\`Arrays.sort\` puts them in order: \`[-1, 5, 8]\`. Need a fixed number of values, fast? Use an array.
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
			on("Need").focus("decl").sound("success"),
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
		A tiny cinema has 2 rows of 3 seats. Store it as an array of rows, each row an array of seats: a **grid**.
		It starts full of zeros.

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
			on("comes").slots({ rc: "ok", err: "hidden" }).cursor("seats[1][2]").sound("whoosh"),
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
		on("comes").state({ a: grid(seatsGrid(false), { label: "seats", tones: { "1,2": "on" } }) }),
		on("seats[1][2]").state({ a: grid(seatsGrid(true), { label: "seats", tones: { "1,2": "good" } }) }),
		on("seats.length").state({ a: grid(seatsGrid(true), { label: "seats", note: "2 rows" }) }),
		on("seats[0].length").state({ a: grid(seatsGrid(true), { label: "seats", note: "3 per row" }) }),
	]),
})

const converting = section("converting", {
	transcript: `
		You have an array of fruit, fig and kiwi, but you want list methods. \`Arrays.asList\` wraps it: \`[fig, kiwi]\`.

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
			on("array").slots({ al: "shown" }).focus("arr"),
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
		on("array").state({ a: arr(["fig", "kiwi"], { label: "arr" }) }),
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
	"collections-ii",
	"Collections and Lists",
	[
		group("collections-ii-boxes", "Why Collections", [whyCollections, family_, sharedMethods, howFast]),
		group("collections-ii-lists", "ArrayList and LinkedList", [
			arraylistBasics,
			arraylistRemove,
			arraylistInside,
			listSorting,
			comparators,
			lists,
		]),
		group("collections-ii-arrays", "Array Toolbox", [arrayBasics, arrays2d, converting]),
	],
	{
		description:
			"Why collections exist, the Collection family, ArrayList inside and out, sorting with comparators, LinkedList, and the everyday array methods with their costs.",
		order: 80,
	},
)

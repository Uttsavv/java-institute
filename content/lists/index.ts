import { arr, chapter, diagram, flow, group, line, linked, on, output, section, slot, stack, vars } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

/** Right-aligned row labels of equal length keep the cells of stacked rows lined up */
const pad = (label: string, width: number) => "\u00a0".repeat(Math.max(0, width - label.length)) + label

type ArrOpts = NonNullable<Parameters<typeof arr>[1]>
type Cells = Parameters<typeof arr>[0]
type Tone = NonNullable<ArrOpts["tones"]>[string]
const all = (n: number, tone: Tone) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i, tone]))

const abc = ["Ana", "Raj", "Mei"]
const signups = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "signups", ...opts })

const arraylistBasics = section("arraylist-basics", {
	transcript: `
		A HashSet can say whether Mei signed up, but not who was first, because it keeps no positions. A List gives every item a numbered position, called its **index**, counting from 0.

		Let's say Ana, Raj and Mei sign up in that order, and we keep them in an ArrayList. Who is at index 1?

		It's Raj, because Ana took index 0, so \`get(1)\` returns Raj. Now say Raj drops out and Bo takes his place, so we call \`set(1, "Bo")\`.

		An ArrayList keeps its names in an array inside, so Java can jump straight to any index. That's why \`get\` and \`set\` are \`O(1)\`, even with a million names.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("decl", "List<String> signups = new ArrayList<>();")),
			slot.optional("a1l", line("add1", 'signups.add("Ana");')),
			slot.optional("a23", stack(line("add2", 'signups.add("Raj");'), line("add3", 'signups.add("Mei");'))),
			slot.optional("gl", line("get", ["IO.println(signups.get(1));", slot.optional("o1", output("Raj"))])),
			slot.optional("sl", line("set", 'signups.set(1, "Bo");')),
		),
		flow: [
			on("Ana").slots({ dl: "shown", a1l: "shown" }).focus("decl", "add1"),
			on("Mei").after("Ana").slots({ a23: "shown" }).focus("add2", "add3"),
			on("ArrayList").focus("decl"),
			on("get(1)").slots({ gl: "shown" }).focus("get"),
			on("Raj").nth(3).slots({ o1: "shown" }).sound("pop"),
			on('set(1, "Bo")').slots({ sl: "shown" }).focus("set"),
			on("get").nth(2).focus("get", "set").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("HashSet").state({ a: arr([null, "Raj", null, "Mei", "Ana"], { label: "set", indices: false }) }),
		on("first").state({
			a: arr([null, "Raj", null, "Mei", "Ana"], { label: "set", indices: false, note: "who's first?" }),
		}),
		on("List").state({ a: null, b: arr([null, null, null], { label: "list" }) }),
		on("index").state({ b: arr([null, null, null], { label: "list", note: "index from 0" }) }),
		on("Ana").state({ b: signups(["Ana", null, null]) }),
		on("Mei")
			.after("Ana")
			.state({ b: signups(abc) }),
		on("1").state({ b: signups(abc, { tones: { 1: "on" }, ptr: { "?": 1 } }) }),
		on("Raj")
			.nth(2)
			.state({ b: signups(abc, { tones: { 1: "good" } }) }),
		on("0")
			.nth(2)
			.state({ b: signups(abc, { tones: { 0: "dim", 1: "good" } }) }),
		on("drops").state({ b: signups(abc, { tones: { 1: "bad" }, note: "drops out" }) }),
		on('set(1, "Bo")').state({ b: signups(["Ana", "Bo", "Mei"], { tones: { 1: "good" } }) }),
		on("inside").state({ b: signups(["Ana", "Bo", "Mei"], { note: "array inside" }) }),
		on("jump").state({
			b: signups(["Ana", "Bo", "Mei"], { tones: { 1: "on" }, ptr: { jump: 1 }, note: "array inside" }),
		}),
		on("O(1)").state({ b: signups(["Ana", "Bo", "Mei"], { tones: { 1: "on" }, ptr: { jump: 1 }, note: "O(1)" }) }),
		on("million").state({
			b: signups(["Ana", "Bo", "Mei"], { tones: { 1: "on" }, ptr: { jump: 1 }, note: "O(1), 1M names" }),
		}),
	]),
})

const quiz = [9, 7, 1, 9]
const who = { 0: "Mei", 1: "Bo", 3: "Ana" }
const marks = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "marks", ...opts })
const strip = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "marks", indices: false, ...opts })

const arraylistRemove = section("arraylist-remove", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Now let's remove a number, which has a trap you may remember.

		Say the class takes a quiz, and we type in the marks 9, 7, 1 and 9. But only 3 students took it. The 1 is a typo, so we call \`remove(1)\`. What's left?

		We get 9, 1, 9, with the typo still there. \`remove\` reads a plain number as an index, so it took the 7 at index 1. To remove the mark itself, we pass it as an object with \`remove(Integer.valueOf(1))\`.

		Either way, later marks slide left into the gap. With 1,000 marks, removing the first slides 999, so \`remove\` is \`O(n)\` except at the end.
	`,
	code: {
		animation: stack(
			slot.optional(
				"dl",
				stack(line("decl", "List<Integer> marks = new ArrayList<>("), line("decl2", "    List.of(9, 7, 1, 9));")),
			),
			slot.optional("rl", line("rm", ["marks.remove(", slot("call", { idx: "1", val: "Integer.valueOf(1)" }), ");"])),
			slot.optional(
				"pl",
				line("print", [
					"IO.println(marks);",
					slot.optional("q", output("?")),
					slot.optional("o1", output("[9, 1, 9]")),
					slot.optional("o2", output("[9, 7, 9]")),
				]),
			),
		),
		base: { call: "idx" },
		flow: [
			on("marks").slots({ dl: "shown" }).focus("decl", "decl2"),
			on("remove(1)").slots({ rl: "shown" }).focus("rm"),
			on("left").slots({ pl: "shown", q: "shown" }).focus("print"),
			on("get").slots({ q: "hidden", o1: "shown" }).sound("derp"),
			on("reads").focus("rm").bright("(1)"),
			on("remove(Integer.valueOf(1))").slots({ call: "val", o1: "hidden" }).focus("rm").sound("whoosh"),
			on("slide").slots({ o2: "shown" }).focus("print").sound("pop"),
			on("O(n)").focus("rm").sound("success"),
		],
	},
	component: diagram({ a: arr(["Ana", "Bo", "Mei"], { label: "signups" }), b: null, c: null, d: null }, [
		on("remove").state({ a: arr(["Ana", "Bo", "Mei"], { label: "signups", note: "remove" }) }),
		on("trap").state({ a: arr(["Ana", "Bo", "Mei"], { label: "signups", tones: all(3, "warn"), note: "a trap" }) }),
		on("quiz").state({ a: null, b: marks([null, null, null, null], { note: "out of 10" }) }),
		on("7").state({ b: marks([9, 7, null, null], { note: "out of 10" }) }),
		on("9")
			.nth(2)
			.state({ b: marks(quiz, { note: "out of 10" }) }),
		on("students").state({ b: marks(quiz, { under: who }) }),
		on("typo").state({ b: marks(quiz, { tones: { 2: "warn" }, under: { ...who, 2: "typo" } }) }),
		on("left").state({ c: arr([9, 7, 9], { label: "guess", indices: false, tones: all(3, "dim") }) }),
		on("get").state({ b: marks([9, 1, 9], { tones: { 1: "warn" }, under: { 0: "Mei", 1: "typo", 2: "Ana" } }) }),
		on("typo")
			.nth(2)
			.state({ c: arr([9, 7, 9], { label: "guess", indices: false, crossed: [0, 1, 2] }) }),
		on("reads").state({ b: marks(quiz, { under: { ...who, 2: "typo" } }), c: null }),
		on("index").state({ b: marks(quiz, { tones: { 1: "on" }, ptr: { "index 1": 1 }, under: { ...who, 2: "typo" } }) }),
		on("7")
			.nth(2)
			.state({ b: marks(quiz, { tones: { 1: "bad" }, ptr: { "index 1": 1 }, under: { ...who, 2: "typo" } }) }),
		on("itself").state({ b: marks(quiz, { tones: { 2: "on" }, under: { ...who, 2: "typo" } }) }),
		on("remove(Integer.valueOf(1))").state({ b: marks([9, 7, null, 9], { tones: { 2: "bad" }, under: who }) }),
		on("slide").state({ b: marks([9, 7, 9], { tones: { 2: "on" }, under: { 0: "Mei", 1: "Bo", 2: "Ana" } }) }),
		on("1,000").state({
			b: null,
			d: strip([9, 7, "…", 8], { under: { 0: "#1", 3: "#1,000" }, note: "1,000 marks" }),
		}),
		on("first").state({
			d: strip([9, 7, "…", 8], { tones: { 0: "bad" }, crossed: [0], under: { 0: "#1", 3: "#1,000" } }),
		}),
		on("999").state({
			d: strip([7, "…", 8], { tones: all(3, "on"), under: { 0: "#1", 2: "#999" }, note: "999 slid" }),
		}),
		on("O(n)").state({ d: strip([7, "…", 8], { under: { 0: "#1", 2: "#999" }, note: "O(n)" }) }),
	]),
})

const names4 = ["Ana", "Bo", "Mei", "Dev"]
const inside = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "inside", ...opts })
const bigger = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("new", 6), ...opts })
const grown = (opts: ArrOpts = {}) => bigger([...names4, "Cy", null], { tones: { 4: "good" }, ...opts })

const arraylistInside = section("arraylist-inside", {
	transcript: `
		The marks slid because an ArrayList keeps items in an array. But an array can't grow, so how does an ArrayList?

		Let's say we create one with \`new ArrayList<>(4)\`, so the array inside has 4 slots, called its **capacity**. Before anyone signs up, what does \`size()\` say?

		It says 0, because size counts names, not slots.

		Ana, Bo, Mei and Dev fill all 4, so Cy has no room. The ArrayList makes a new array about 1.5 times bigger, with 6 slots, copies the 4 names across, and adds Cy.

		That copy is \`O(n)\`, but it's rare. Most adds drop into a free slot, so \`add\` is \`O(1)\` on average.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("decl", "List<String> signups = new ArrayList<>(4);")),
			slot.optional(
				"zl",
				line("size", [
					"IO.println(signups.size());",
					slot.optional("q", output("?")),
					slot.optional("o1", output("0")),
				]),
			),
			slot.optional("a12", stack(line("a1", 'signups.add("Ana");'), line("a2", 'signups.add("Bo");'))),
			slot.optional("a34", stack(line("a3", 'signups.add("Mei");'), line("a4", 'signups.add("Dev");'))),
			slot.optional("a5l", line("a5", 'signups.add("Cy");')),
		),
		flow: [
			on("new ArrayList<>(4)").slots({ dl: "shown" }).focus("decl"),
			on("size()").slots({ zl: "shown", q: "shown" }).focus("size"),
			on("0").slots({ q: "hidden", o1: "shown" }).sound("pop"),
			on("Ana").slots({ zl: "hidden", a12: "shown" }).focus("a1", "a2"),
			on("Dev").slots({ a34: "shown" }).focus("a3", "a4"),
			on("Cy").slots({ a5l: "shown" }).focus("a5"),
			on("O(1)").focus("a1", "a2", "a3", "a4", "a5").sound("success"),
		],
	},
	component: diagram({ a: arr([9, 7, 9], { label: "marks" }), b: null, c: null, d: null, e: null }, [
		on("keeps").state({ a: arr([9, 7, 9], { label: "marks", note: "array inside" }) }),
		on("grow").state({
			a: null,
			b: arr(abc, { label: "array", ghosts: 1, tones: { 3: "bad" }, crossed: [3], under: { 3: "Dev" } }),
		}),
		on("ArrayList")
			.nth(2)
			.state({
				b: arr(abc, {
					label: "array",
					ghosts: 1,
					tones: { 3: "bad" },
					crossed: [3],
					under: { 3: "Dev" },
					note: "ArrayList?",
				}),
			}),
		on("new ArrayList<>(4)").state({ b: null, d: inside([null, null, null, null]) }),
		on("capacity").state({ c: vars({ capacity: 4 }) }),
		on("0").state({ c: vars({ size: 0, capacity: 4 }) }),
		on("Ana").state({ c: vars({ size: 2, capacity: 4 }), d: inside(["Ana", "Bo", null, null]) }),
		on("Dev").state({ c: vars({ size: 4, capacity: 4 }), d: inside(names4) }),
		on("Cy").state({ d: inside(names4, { ghosts: 1, tones: { ...all(4, "warn"), 4: "bad" }, under: { 4: "Cy" } }) }),
		on("room").state({
			d: inside(names4, { ghosts: 1, tones: { ...all(4, "warn"), 4: "bad" }, under: { 4: "Cy" }, note: "no room" }),
		}),
		on("new")
			.after("makes")
			.state({ e: bigger([null, null, null, null, null, null]) }),
		on("1.5").state({ e: bigger([null, null, null, null, null, null], { note: "4 × 1.5 = 6" }) }),
		on("copies").state({
			d: inside(names4, { tones: all(4, "dim") }),
			e: bigger([...names4, null, null], { tones: all(4, "good") }),
		}),
		on("across").state({ d: null }),
		on("Cy")
			.nth(2)
			.state({ c: vars({ size: 5, capacity: 6 }, { prev: { size: 4, capacity: 4 } }), e: grown() }),
		on("O(n)").state({ e: grown({ note: "copy is O(n)" }) }),
		on("rare").state({ e: grown({ note: "only when full" }) }),
		on("free").state({ e: grown({ tones: { 4: "good", 5: "on" }, under: { 5: "free" } }) }),
		on("O(1)").state({ e: grown({ tones: { 4: "good", 5: "on" }, under: { 5: "free" }, note: "add: O(1) avg" }) }),
	]),
})

const five = ["Ana", "Bo", "Mei", "Dev", "Cy"]
const mk = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("marks", 5), ...opts })
const view = (opts: ArrOpts = {}) => arr([9, 9, 7], { label: pad("view", 5), ...opts })

const listSorting = section("list-sorting", {
	since: { version: 21, feature: "reversed / getFirst", note: "Sequenced collections. List.of: Java 9" },
	transcript: `
		A growing list keeps items in the order they arrived. Often we want them rearranged, say A to Z, which is called **sorting**.

		Let's go back to the quiz marks, 9, 7 and 9. Say we want the lowest mark first, so we call \`Collections.sort(marks)\` and get 7, 9, 9. Java needed no rule from us, because numbers have a **natural order**, smallest first.

		For the highest first, Java 21 gave lists a \`reversed()\` method. It copies nothing and reads the same list backwards, so \`marks.reversed().getFirst()\` gives 9.

		Sorting costs more than reading each mark once. For 1,000 marks it's about 10,000 steps, which we write as \`O(n log n)\`.
	`,
	code: {
		animation: stack(
			slot.optional(
				"dl",
				stack(line("decl", "List<Integer> marks = new ArrayList<>("), line("decl2", "    List.of(9, 7, 9));")),
			),
			slot.optional("sl", line("sort", "Collections.sort(marks);")),
			slot.optional("pl", line("p1", ["IO.println(marks);", output("[7, 9, 9]")])),
			slot.optional(
				"rl",
				stack(
					line("rv", "IO.println("),
					line("rv2", [
						"    marks.reversed()",
						slot.optional("gf", ".getFirst()"),
						");",
						slot.optional("o2", output("9")),
					]),
				),
			),
		),
		flow: [
			on("marks").slots({ dl: "shown" }).focus("decl", "decl2"),
			on("Collections.sort(marks)").slots({ sl: "shown" }).focus("sort"),
			on("7").nth(2).slots({ pl: "shown" }).focus("sort", "p1").sound("pop"),
			on("reversed()").slots({ rl: "shown" }).focus("rv", "rv2"),
			on("marks.reversed().getFirst()").slots({ gf: "shown" }),
			on("9").after("gives").slots({ o2: "shown" }).sound("pop"),
			on("costs").focus("sort"),
		],
	},
	component: diagram({ a: arr(five, { label: "signups", indices: false }), b: null, c: null }, [
		on("list").state({ a: arr(five, { label: "signups", indices: false }) }),
		on("arrived").state({ a: arr(five, { label: "signups", indices: false, note: "as they came" }) }),
		on("rearranged").state({ a: arr(["Ana", "Bo", "Cy", "Dev", "Mei"], { label: "signups", indices: false }) }),
		on("sorting").state({
			a: arr(["Ana", "Bo", "Cy", "Dev", "Mei"], { label: "signups", indices: false, note: "sorting" }),
		}),
		on("back").state({ a: null, b: mk([9, 7, 9]) }),
		on("lowest").state({ b: mk([9, 7, 9], { tones: { 1: "on" } }) }),
		on("7")
			.nth(2)
			.state({ b: mk([7, 9, 9], { tones: { 0: "good" } }) }),
		on("natural").state({ b: mk([7, 9, 9], { note: "natural order" }) }),
		on("copies").state({ a: view({ note: "no copy" }) }),
		on("backwards").state({ a: view({ indices: false, under: { 0: "[2]", 1: "[1]", 2: "[0]" }, note: "no copy" }) }),
		on("marks.reversed().getFirst()").state({
			a: view({ indices: false, tones: { 0: "good" }, under: { 0: "[2]", 1: "[1]", 2: "[0]" } }),
		}),
		on("costs").state({ a: null }),
		on("reading").state({ c: vars({ "read once": "1,000" }, { label: "steps" }) }),
		on("10,000").state({ c: vars({ "read once": "1,000", sort: "~10,000" }, { label: "steps" }) }),
		on("O(n log n)").state({
			c: vars({ "read once": "1,000", sort: "~10,000" }, { label: "steps", note: "O(n log n)" }),
		}),
	]),
})

const card = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "students", indices: false, ...opts })

const comparators = section("list-comparators", {
	since: { version: 16, feature: "Records", note: "Records: Java 16. var: Java 10. List.of: Java 9" },
	transcript: `
		A mark doesn't say whose it is, so let's give each a name in a \`Student\` record. Say Mei got 9, Bo 7 and Ana 9.

		Now \`Collections.sort(students)\` won't compile, because students have no natural order. Java can't tell whether name or mark decides.

		So we give Java a **Comparator**, a rule for which of 2 students goes first. We only think about those 2, and sort handles the rest.

		\`Comparator.comparing(Student::mark)\` puts the lowest mark first, giving Bo, Mei, Ana. To get the top mark first, \`.reversed()\` flips that rule, giving Mei, Ana, Bo. Mei and Ana tie on 9, so \`.thenComparing(Student::name)\` orders them by name, giving Ana, Mei, Bo.
	`,
	code: {
		animation: stack(
			slot.optional("rl", line("rec", "record Student(String name, int mark) {}")),
			slot.optional(
				"l1",
				stack(line("list", "var students = new ArrayList<>(List.of("), line("p1", '  new Student("Mei", 9),')),
			),
			slot.optional("l2", line("p2", '  new Student("Bo", 7),')),
			slot.optional("l3", line("p3", '  new Student("Ana", 9)));')),
			slot.optional("bad", line("cs", "Collections.sort(students);")),
			slot.optional(
				"c1",
				stack(
					line("s1", "students.sort(Comparator"),
					line("s2", ["  .comparing(Student::mark)", slot("e1", { end: ");", more: "" })]),
				),
			),
			slot.optional("c2", line("s3", ["  .reversed()", slot("e2", { end: ");", more: "" })])),
			slot.optional("c3", line("s4", "  .thenComparing(Student::name));")),
			slot.optional("lp", stack(line("for", "for (var s : students)"), line("pr", '  IO.print(s.name() + " ");'))),
			slot.optional(
				"ol",
				line("out", [
					slot.optional("o1", output("Bo Mei Ana")),
					slot.optional("o2", output("Mei Ana Bo")),
					slot.optional("o3", output("Ana Mei Bo")),
				]),
			),
		),
		base: { e1: "end", e2: "end" },
		flow: [
			on("Student").slots({ rl: "shown" }).focus("rec"),
			on("Mei").slots({ l1: "shown" }).focus("list", "p1"),
			on("Bo").slots({ l2: "shown" }).focus("p2"),
			on("Ana").slots({ l3: "shown" }).focus("p3"),
			on("Collections.sort(students)").slots({ bad: "shown" }).focus("cs"),
			on("compile").squiggle("Collections.sort(students)", { color: "red" }).sound("derp"),
			on("Comparator").slots({ l1: "hidden", l2: "hidden", l3: "hidden", bad: "hidden" }).focus("rec"),
			on("Comparator.comparing(Student::mark)").slots({ c1: "shown" }).focus("s1", "s2"),
			on("giving").slots({ lp: "shown" }).focus("for", "pr"),
			on("Ana").after("giving").slots({ ol: "shown", o1: "shown" }).sound("pop"),
			on(".reversed()").slots({ rl: "hidden", ol: "hidden", o1: "hidden", e1: "more", c2: "shown" }).focus("s3"),
			on("Mei").after("flips").slots({ ol: "shown", o2: "shown" }).focus("pr").sound("pop"),
			on(".thenComparing(Student::name)").slots({ ol: "hidden", o2: "hidden", e2: "more", c3: "shown" }).focus("s4"),
			on("Ana").after("orders").slots({ ol: "shown", o3: "shown" }).focus("pr").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("mark").state({ a: card([9, 7, 9]) }),
		on("whose").state({ a: card(["? 9", "? 7", "? 9"]) }),
		on("Mei").state({ a: card(["Mei 9", "? 7", "? 9"]) }),
		on("Bo").state({ a: card(["Mei 9", "Bo 7", "? 9"]) }),
		on("Ana").state({ a: card(["Mei 9", "Bo 7", "Ana 9"]) }),
		on("whether").state({ a: card(["Mei 9", "Bo 7", "Ana 9"], { note: "name or mark?" }) }),
		on("2").state({
			a: card(["Mei 9", "Bo 7", "Ana 9"]),
			b: arr(["Mei 9", "Bo 7"], { label: pad("2", 8), indices: false, tones: all(2, "pick") }),
		}),
		on("first").state({ b: arr(["Bo 7", "Mei 9"], { label: pad("2", 8), indices: false, ptr: { first: 0 } }) }),
		on("sort").state({ a: card(["Mei 9", "Bo 7", "Ana 9"], { tones: { 0: "pick", 2: "pick" } }), b: null }),
		on("Comparator.comparing(Student::mark)").state({ a: card(["Mei 9", "Bo 7", "Ana 9"]) }),
		on("lowest").state({ a: card(["Mei 9", "Bo 7", "Ana 9"], { tones: { 1: "on" } }) }),
		on("giving").state({ a: card(["Bo 7", "Mei 9", "Ana 9"]) }),
		on("rule")
			.nth(2)
			.state({ a: card(["Bo 7", "Mei 9", "Ana 9"], { note: "flips the rule" }) }),
		on("Mei")
			.after("flips")
			.state({ a: card(["Mei 9", "Ana 9", "Bo 7"], { note: "flips the rule" }) }),
		on("tie").state({ a: card(["Mei 9", "Ana 9", "Bo 7"], { tones: all(2, "warn"), note: "tie on 9" }) }),
		on("Ana")
			.after("orders")
			.state({ a: card(["Ana 9", "Mei 9", "Bo 7"]) }),
	]),
})

const six = ["Zoe", ...five]
const L = 10
const alist = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("ArrayList", L), ...opts })
const llist = (cells: Cells, opts: ArrOpts = {}) => linked(cells, { label: pad("LinkedList", L), ...opts })
const nodes = { 0: "node", 1: "node", 2: "node", 3: "node", 4: "node" }
const deque = (opts: ArrOpts = {}) =>
	arr([], { label: pad("ArrayDeque", L), indices: false, ghosts: 3, note: '"array deck"', ...opts })

const lists = section("list-implementations", {
	since: { version: 10, feature: "var", note: "var: Java 10. List.of: Java 9" },
	transcript: `
		Sorting put the top mark first, but say we want the newest of our 5 sign-ups first. When Zoe joins, \`add(0, "Zoe")\` slides all 5 names right to make room, which is \`O(n)\`.

		A **LinkedList** is a List with no array, so nothing slides. Each name sits in a **node** linked to its neighbours, so Zoe needs 2 new links, which is \`O(1)\`.

		But say we ask for index 2. The ArrayList jumps straight there, while the LinkedList walks from Zoe to Ana to Bo, which is \`O(n)\`.

		That's why ArrayList stays our everyday choice. For front work, we'll soon meet the array deck, fast at both ends without nodes.
	`,
	code: {
		animation: stack(
			slot.optional(
				"dl",
				stack(
					line("decl", "var signups = new ArrayList<>(List.of("),
					line("decl2", '    "Ana", "Bo", "Mei", "Dev", "Cy"));'),
				),
			),
			slot.optional("ll", line("lnk", "var linked = new LinkedList<>(signups);")),
			slot.optional("al", line("aadd", 'signups.add(0, "Zoe");')),
			slot.optional("la", line("ladd", 'linked.add(0, "Zoe");')),
			slot.optional(
				"agl",
				line("aget", [
					"IO.println(signups.get(2));",
					slot.optional("q1", output("?")),
					slot.optional("o1", output("Bo")),
				]),
			),
			slot.optional(
				"lgl",
				line("lget", [
					"IO.println(linked.get(2));",
					slot.optional("q2", output("?")),
					slot.optional("o2", output("Bo")),
				]),
			),
			slot.optional("dq", line("deck", "var deck = new ArrayDeque<String>();")),
		),
		flow: [
			on("sign-ups").slots({ dl: "shown" }).focus("decl", "decl2"),
			on('add(0, "Zoe")').slots({ al: "shown" }).focus("aadd"),
			on("LinkedList").slots({ ll: "shown" }).focus("lnk"),
			on("Zoe").nth(2).slots({ la: "shown" }).focus("ladd"),
			on("ask")
				.slots({ dl: "hidden", ll: "hidden", agl: "shown", lgl: "shown", q1: "shown", q2: "shown" })
				.focus("aget", "lget"),
			on("jumps").slots({ q1: "hidden", o1: "shown" }).focus("aget").sound("pop"),
			on("Bo").after("walks").slots({ q2: "hidden", o2: "shown" }).focus("lget").sound("pop"),
			on("ArrayList").nth(2).slots({ la: "hidden", lgl: "hidden" }).focus("aadd", "aget"),
			on("deck").slots({ al: "hidden", agl: "hidden", dq: "shown" }).focus("deck").sound("success"),
		],
	},
	component: diagram(
		{ a: arr(["Ana 9", "Mei 9", "Bo 7"], { label: "students", indices: false }), b: null, c: null, d: null },
		[
			on("newest").state({ a: null, b: alist(five, { note: "newest?" }) }),
			on('add(0, "Zoe")').state({ b: alist(five, { ghosts: 1, tones: all(5, "warn") }) }),
			on("right").state({ b: alist(six, { tones: { ...all(6, "warn"), 0: "good" }, note: "5 slid" }) }),
			on("O(n)").state({ b: alist(six, { tones: { 0: "good" }, note: "O(n)" }) }),
			on("LinkedList").state({ c: arr(five, { label: pad("LinkedList", L), indices: false }) }),
			on("slides")
				.nth(2)
				.state({ c: arr(five, { label: pad("LinkedList", L), indices: false, note: "no sliding" }) }),
			on("node").state({ c: arr(five, { label: pad("LinkedList", L), indices: false, under: nodes }) }),
			on("neighbours").state({ c: llist(five, { under: nodes }) }),
			on("Zoe")
				.nth(2)
				.state({ c: llist(six, { tones: { 0: "good" } }) }),
			on("links").state({ c: llist(six, { tones: { 0: "good" }, under: { 0: "2 links" } }) }),
			on("O(1)").state({ c: llist(six, { tones: { 0: "good" }, under: { 0: "O(1)" } }) }),
			on("2")
				.nth(2)
				.state({
					b: alist(six, { tones: { 2: "pick" } }),
					c: llist(six, { tones: { 2: "pick" } }),
				}),
			on("jumps").state({ b: alist(six, { tones: { 2: "good" }, ptr: { jump: 2 } }) }),
			on("walks").state({ c: llist(six, { tones: { 0: "on", 2: "pick" }, ptr: { i: 0 } }) }),
			on("Ana")
				.after("walks")
				.state({ c: llist(six, { tones: { 1: "on", 2: "pick" }, ptr: { i: 1 }, trail: { i: [0] } }) }),
			on("Bo")
				.after("walks")
				.state({ c: llist(six, { tones: { 2: "good" }, ptr: { i: 2 }, trail: { i: [0, 1] } }) }),
			on("O(n)")
				.nth(2)
				.state({ c: llist(six, { tones: { 2: "good" }, ptr: { i: 2 }, trail: { i: [0, 1] }, under: { 2: "O(n)" } }) }),
			on("ArrayList")
				.nth(2)
				.state({ b: alist(six), c: null }),
			on("everyday").state({ b: alist(six, { note: "everyday" }) }),
			on("deck").state({ d: deque() }),
			on("ends").state({ d: deque({ tones: { 0: "on", 2: "on" }, under: { 0: "addFirst", 2: "addLast" } }) }),
		],
	),
})

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const days = Object.fromEntries(week.map((d, i) => [i, d]))
const hrs = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "hours", under: days, ...opts })
const tools = (active?: number, note?: string) =>
	flow(["toString", "fill", "sort"], {
		label: "Arrays",
		...(active === undefined ? {} : { active }),
		...(note ? { note } : {}),
	})
const unset = [null, null, null, null, null, null, null]
const twos = [2, 2, 2, 2, 2, 2, 2]
const sat = [2, 2, 2, 2, 2, 4, 2]
const sorted = [2, 2, 2, 2, 2, 2, 4]

const arrayBasics = section("array-basics", {
	transcript: `
		Lists suit changing counts, but our week always has 7 days, so an array fits. The \`Arrays\` class has tools for it.

		Let's say we store each day's class hours in \`int[] hours = new int[7]\`, with Monday at index 0. What's in it before we set anything?

		\`Arrays.toString(hours)\` shows 7 zeros, because Java fills new number arrays with zeros. The class runs 2 hours a day, so \`Arrays.fill(hours, 2)\` sets every day. Saturday is longer, so we set \`hours[5] = 4\`.

		To find the longest class, we call \`Arrays.sort(hours)\`, and the 4 moves to the end. But sort rearranged the array itself, so index 5 is no longer Saturday.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("decl", "int[] hours = new int[7];")),
			slot.optional("pl", line("print", "IO.println(Arrays.toString(hours));")),
			slot.optional("ol", line("out", output("[0, 0, 0, 0, 0, 0, 0]"))),
			slot.optional("fl", line("fill", "Arrays.fill(hours, 2);")),
			slot.optional("s5", line("sat", "hours[5] = 4;")),
			slot.optional("srl", line("sort", "Arrays.sort(hours);")),
		),
		flow: [
			on("int[] hours = new int[7]").slots({ dl: "shown" }).focus("decl"),
			on("Arrays.toString(hours)").slots({ pl: "shown" }).focus("print"),
			on("zeros").slots({ ol: "shown" }).focus("print", "out").sound("pop"),
			on("Arrays.fill(hours, 2)").slots({ pl: "hidden", ol: "hidden", fl: "shown" }).focus("fill"),
			on("hours[5] = 4").slots({ s5: "shown" }).focus("sat"),
			on("Arrays.sort(hours)").slots({ srl: "shown" }).focus("sort").sound("whoosh"),
		],
	},
	component: diagram(
		{
			a: arr(six, { label: pad("ArrayList", L), note: "everyday" }),
			b: deque({ tones: { 0: "on", 2: "on" }, under: { 0: "addFirst", 2: "addLast" } }),
			c: null,
			d: null,
		},
		[
			on("week").state({ a: null, b: null, c: arr(week, { label: "week", indices: false }) }),
			on("7").state({ c: arr(week, { label: "always 7", indices: false }) }),
			on("tools").state({ d: tools() }),
			on("int[] hours = new int[7]").state({ c: hrs(unset) }),
			on("Monday").state({ c: hrs(unset, { tones: { 0: "on" } }) }),
			on("before").state({ c: hrs(["?", "?", "?", "?", "?", "?", "?"]) }),
			on("Arrays.toString(hours)").state({ d: tools(0) }),
			on("zeros").state({ c: hrs([0, 0, 0, 0, 0, 0, 0]) }),
			on("2").state({ d: tools(1) }),
			on("Arrays.fill(hours, 2)").state({ c: hrs(twos) }),
			on("Saturday").state({ c: hrs(twos, { tones: { 5: "on" } }) }),
			on("hours[5] = 4").state({ c: hrs(sat, { tones: { 5: "good" } }) }),
			on("longest").state({ d: tools(2, "longest?") }),
			on("4").state({ c: hrs(sorted, { tones: { 6: "good" } }) }),
			on("rearranged").state({ c: arr(sorted, { label: "hours" }), d: null }),
			on("5").state({ c: arr(sorted, { label: "hours", crossed: [5], under: { 5: "not Sat" } }) }),
		],
	),
})

const desks = (label: string, cells: Cells, opts: ArrOpts = {}) =>
	arr(cells, { label: pad(label, 8), indices: false, ...opts })
const empty3 = [null, null, null]
const zero3 = [0, 0, 0]

const arrays2d = section("arrays-2d", {
	transcript: `
		An array is one line, like our 7 days, but a classroom isn't. Let's say ours has 2 rows of 3 desks, and we record which are taken.

		A grid needs an array of arrays, called a **2D array**. Writing \`int[][] desks = new int[2][3]\` makes 2 rows of 3, with every desk at 0, meaning empty.

		Say Mei picks the third desk in the second row. Counting from 0, that's \`desks[1][2]\`, which we set to 1, meaning taken.

		What if Dev asks for \`desks[2][0]\`? Java throws an error, because index 2 would be a third row.

		\`desks.length\` gives the 2 rows, and \`desks[0].length\` gives the 3 desks in each.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("decl", "int[][] desks = new int[2][3];")),
			slot.optional("ml", line("mei", "desks[1][2] = 1;")),
			slot.optional("bl", line("bad", ["desks[2][0] = 1;", slot.optional("q", output("?"))])),
			slot.optional("el", line("err", output("ArrayIndexOutOfBoundsException"))),
			slot.optional("rl", line("rows", ["IO.println(desks.length);", slot.optional("o1", output("2"))])),
			slot.optional("cl", line("cols", ["IO.println(desks[0].length);", slot.optional("o2", output("3"))])),
		),
		flow: [
			on("int[][] desks = new int[2][3]").slots({ dl: "shown" }).focus("decl"),
			on("desks[1][2]").slots({ ml: "shown" }).focus("mei"),
			on("desks[2][0]").slots({ bl: "shown", q: "shown" }).focus("bad"),
			on("throws").slots({ q: "hidden", el: "shown" }).focus("bad", "err").sound("derp"),
			on("desks.length").slots({ bl: "hidden", el: "hidden", rl: "shown" }).focus("rows"),
			on("2").after("desks.length").slots({ o1: "shown" }).sound("pop"),
			on("desks[0].length").slots({ cl: "shown" }).focus("cols"),
			on("3").after("desks[0].length").slots({ o2: "shown" }).sound("success"),
		],
	},
	component: diagram({ a: arr(sorted, { label: "hours" }), b: null, c: null, d: null }, [
		on("line").state({ a: arr(sorted, { label: "hours", tones: all(7, "on") }) }),
		on("classroom").state({ a: null, b: desks("row 0", empty3) }),
		on("rows").state({ c: desks("row 1", empty3) }),
		on("taken").state({ b: desks("row 0", empty3, { note: "taken?" }) }),
		on("arrays").state({ b: desks("desks[0]", empty3), c: desks("desks[1]", empty3) }),
		on("2D").state({ b: desks("desks[0]", empty3, { note: "2D array" }) }),
		on("0").state({ b: desks("desks[0]", zero3), c: desks("desks[1]", zero3, { indices: true }) }),
		on("desk")
			.after("third")
			.state({ c: desks("desks[1]", zero3, { indices: true, tones: { 2: "on" }, under: { 2: "Mei" } }) }),
		on("1").state({ c: desks("desks[1]", [0, 0, 1], { indices: true, tones: { 2: "good" }, under: { 2: "Mei" } }) }),
		on("third")
			.nth(2)
			.state({ d: desks("desks[2]", [], { ghosts: 3, tones: all(3, "bad"), note: "no row 2" }) }),
		on("desks.length").state({ d: null }),
		on("2")
			.after("desks.length")
			.state({
				b: desks("desks[0]", zero3, { note: "row 0" }),
				c: desks("desks[1]", [0, 0, 1], { indices: true, under: { 2: "Mei" }, note: "row 1" }),
			}),
		on("3")
			.after("desks[0].length")
			.state({
				b: desks("desks[0]", zero3, { tones: all(3, "on"), note: "3 desks" }),
				c: desks("desks[1]", [0, 0, 1], { indices: true, under: { 2: "Mei" } }),
			}),
	]),
})

const pair = ["Eli", "Fay"]
const wait = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("waitlist", 8), ...opts })

const converting = section("converting", {
	since: { version: 11, feature: "toArray(String[]::new)", note: "Collection.toArray(IntFunction): Java 11" },
	transcript: `
		We've been choosing between arrays and lists, but sometimes data arrives in the other form. Let's say our class is full, and another program sends the waiting list as an array of Eli and Fay.

		\`Arrays.asList(waitlist)\` lets us use that array as a list without copying it. Now Gus wants to join. Can we add him?

		We can't, because underneath it's still that array, which can't grow. Java throws \`UnsupportedOperationException\`.

		So we copy the names into a real ArrayList with \`new ArrayList<>(Arrays.asList(waitlist))\`, and now Gus fits.

		If that program wants an array back, \`toArray(String[]::new)\` copies all 3 names into a new one. \`String[]::new\` says what kind of array to make.
	`,
	code: {
		animation: stack(
			slot.optional("wl", line("wait", 'String[] waitlist = {"Eli", "Fay"};')),
			slot.optional("al", line("as", "List<String> list = Arrays.asList(waitlist);")),
			slot.optional("bl", line("bad", ['list.add("Gus");', slot.optional("q", output("?"))])),
			slot.optional("el", line("err", output("UnsupportedOperationException"))),
			slot.optional(
				"cl",
				stack(line("copy", "List<String> names = new ArrayList<>("), line("copy2", "    Arrays.asList(waitlist));")),
			),
			slot.optional("gl", line("gus", 'names.add("Gus");')),
			slot.optional("tl", stack(line("back", "String[] back ="), line("back2", "    names.toArray(String[]::new);"))),
		),
		flow: [
			on("Eli").slots({ wl: "shown" }).focus("wait"),
			on("Arrays.asList(waitlist)").slots({ al: "shown" }).focus("as"),
			on("add").slots({ bl: "shown", q: "shown" }).focus("bad"),
			on("throws").slots({ q: "hidden", el: "shown" }).focus("bad", "err").sound("derp"),
			on("new ArrayList<>(Arrays.asList(waitlist))")
				.slots({ al: "hidden", bl: "hidden", el: "hidden", cl: "shown" })
				.focus("copy", "copy2"),
			on("Gus").nth(2).slots({ gl: "shown" }).focus("gus").sound("pop"),
			on("toArray(String[]::new)").slots({ tl: "shown" }).focus("back", "back2"),
			on("String[]::new").bright("String[]::new").sound("success"),
		],
	},
	component: diagram(
		{
			a: arr(pair, { label: pad("array", 8), indices: false }),
			b: arr(pair, { label: pad("list", 8), indices: false }),
			c: null,
			d: null,
			e: null,
		},
		[
			on("arrays").state({ a: arr(pair, { label: pad("array", 8), indices: false, note: "fixed size" }) }),
			on("lists").state({ b: arr(pair, { label: pad("list", 8), indices: false, note: "can grow" }) }),
			on("form").state({ b: arr(pair, { label: pad("list", 8), indices: false, note: "convert?" }) }),
			on("full").state({ a: null, b: vars({ class: "full" }) }),
			on("Eli").state({ b: null, c: wait(pair) }),
			on("use").state({ c: wait(pair, { note: "as a list" }) }),
			on("without").state({ c: wait(pair, { tones: all(2, "on"), note: "same, no copy" }) }),
			on("Gus").state({ c: wait(pair, { ghosts: 1, tones: { 2: "on" }, under: { 2: "Gus" } }) }),
			on("underneath").state({
				c: wait(pair, { ghosts: 1, tones: { 0: "on", 1: "on" }, under: { 2: "Gus" }, note: "still an array" }),
			}),
			on("grow").state({
				c: wait(pair, { ghosts: 1, tones: { 2: "bad" }, crossed: [2], under: { 2: "Gus" }, note: "can't grow" }),
			}),
			on("copy")
				.nth(2)
				.state({ c: wait(pair), d: arr(pair, { label: pad("names", 8), note: "a copy" }) }),
			on("Gus")
				.nth(2)
				.state({ d: arr([...pair, "Gus"], { label: pad("names", 8), tones: { 2: "good" }, note: "a copy" }) }),
			on("wants")
				.nth(2)
				.state({ c: null, d: arr([...pair, "Gus"], { label: pad("names", 8) }) }),
			on("3").state({ e: arr([...pair, "Gus"], { label: pad("back", 8), note: "length 3" }) }),
			on("kind").state({ e: arr([...pair, "Gus"], { label: pad("back", 8), note: "a String[]" }) }),
		],
	),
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

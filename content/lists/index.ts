import {
	arr,
	chapter,
	diagram,
	family,
	group,
	kv,
	line,
	linked,
	on,
	output,
	section,
	slot,
	stack,
	vars,
} from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

/** Right-aligned row labels of equal length keep the cells of stacked rows lined up */
const pad = (label: string, width: number) => "\u00a0".repeat(Math.max(0, width - label.length)) + label

const roadmap = (lit: string, note?: string) =>
	family("Collection", ["List", "Set", "Queue"], { apart: "Map", lit: [lit], ...(note ? { note } : {}) })

const arraylistBasics = section("arraylist-basics", {
	transcript: `
		A Set can't tell us who is where. A List can. Each item has a numbered place, its **index**, starting at 0.

		\`List\` is an interface, so it only says what a list can do. ArrayList does the work, with an array inside. We write \`List<String> signups = new ArrayList<>()\`.

		Let's say Ana, Raj and Mei sign up. Who do you think is at index 1?

		It's Raj, and \`get(1)\` returns him.

		Say Raj drops out, and Bo takes his place. \`set(1, "Bo")\` puts Bo there.

		Since the names sit in an array, Java jumps straight to any index. So \`get\` and \`set\` are \`O(1)\`, even with a million names.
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
			on("List<String>").slots({ dl: "shown" }).focus("decl").cursor("List<String>"),
			on("Ana").slots({ a1l: "shown" }).focus("add1"),
			on("Mei").slots({ a23: "shown" }).focus("add2", "add3"),
			on("get(1)").slots({ gl: "shown" }).focus("get"),
			on("him").slots({ o1: "shown" }).sound("pop"),
			on('set(1, "Bo")').slots({ sl: "shown" }).focus("set").cursor("set(1"),
			on("O(1)").focus("get", "set").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("List").state({ a: roadmap("List") }),
		on("interface").state({ b: kv([["List", "what it can do"]]) }),
		on("ArrayList").state({
			a: family("List", ["ArrayList"], { lit: ["List"] }),
			b: kv([
				["List", "what it can do"],
				["ArrayList", "how it does it"],
			]),
		}),
		on("List<String>").state({ a: null }),
		on("Ana").state({ b: null, c: arr(["Ana"], { label: "signups" }) }),
		on("Mei").state({ c: arr(["Ana", "Raj", "Mei"], { label: "signups" }) }),
		on("index")
			.nth(2)
			.state({
				c: arr(["Ana", "Raj", "Mei"], { label: "signups", tones: { 1: "on" }, ptr: { "?": 1 }, note: "who's at 1?" }),
			}),
		on("Raj")
			.nth(2)
			.state({ c: arr(["Ana", "Raj", "Mei"], { label: "signups", tones: { 1: "good" } }) }),
		on("drops").state({ c: arr(["Ana", "Raj", "Mei"], { label: "signups", tones: { 1: "bad" }, note: "drops out" }) }),
		on('set(1, "Bo")').state({ c: arr(["Ana", "Bo", "Mei"], { label: "signups", tones: { 1: "good" } }) }),
		on("jumps").state({ c: arr(["Ana", "Bo", "Mei"], { label: "signups", ptr: { jump: 1 }, tones: { 1: "on" } }) }),
		on("O(1)").state({
			c: arr(["Ana", "Bo", "Mei"], { label: "signups", ptr: { jump: 1 }, tones: { 1: "on" }, note: "O(1)" }),
		}),
	]),
})

const marks4 = [9, 7, 1, 9]

const arraylistRemove = section("arraylist-remove", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		We've used \`get\` and \`set\`. Now let's remove. With numbers, \`remove\` hides a trap, so we switch from names to numbers.

		Let's say 4 students take a quiz, scoring \`[9, 7, 1, 9]\`. The one with 1 quits, so that mark must go.

		The teacher calls \`remove(1)\`. What's left?

		Most people expect \`[9, 7, 9]\`. We get \`[9, 1, 9]\`. A plain number means a position, so the 7 at index 1 is gone.

		To remove the value 1, pass an object with \`remove(Integer.valueOf(1))\`.

		That removes the 1, and the last 9 slides left to fill its gap. Let's say we remove the first of 1,000 marks. Then 999 slide, so removing anywhere but the end is \`O(n)\`.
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
			on("[9, 7, 1, 9]").slots({ dl: "shown" }).focus("decl", "decl2"),
			on("remove(1)").slots({ rl: "shown" }).focus("rm"),
			on("left").slots({ pl: "shown", q: "shown" }).focus("print"),
			on("[9, 1, 9]").slots({ q: "hidden", o1: "shown" }).sound("derp"),
			on("remove(Integer.valueOf(1))")
				.slots({ call: "val", o1: "hidden" })
				.focus("rm")
				.cursor("Integer.valueOf(1)")
				.sound("whoosh"),
			on("slides").slots({ o2: "shown" }).focus("print").sound("pop"),
			on("O(n)").focus("rm").sound("success"),
		],
	},
	component: diagram({ a: arr(["Ana", "Bo", "Mei"], { label: "signups" }), b: null, c: null, d: null }, [
		on("names").state({ a: arr(["Ana", "Bo", "Mei"], { label: "signups", tones: { 0: "dim", 1: "dim", 2: "dim" } }) }),
		on("students").state({ a: null, b: arr([null, null, null, null], { label: "marks" }) }),
		on("[9, 7, 1, 9]").state({ b: arr(marks4, { label: "marks" }) }),
		on("quits").state({ b: arr(marks4, { label: "marks", tones: { 2: "warn" } }) }),
		on("[9, 7, 9]").state({ c: arr([9, 7, 9], { label: "guess", tones: { 0: "dim", 1: "dim", 2: "dim" } }) }),
		on("[9, 1, 9]").state({ b: arr([9, 1, 9], { label: "marks", tones: { 1: "on", 2: "on" }, note: "slid left" }) }),
		on("position").state({ b: arr([9, 1, 9], { label: "marks", tones: { 1: "on", 2: "on" }, note: "7 was index 1" }) }),
		on("value").state({ b: arr(marks4, { label: "marks", tones: { 2: "warn" } }), c: null }),
		on("removes").state({ b: arr(marks4, { label: "marks", tones: { 2: "bad" }, note: "value 1" }) }),
		on("slides").state({ b: arr([9, 7, 9], { label: "marks", tones: { 2: "on" }, note: "slid left" }) }),
		on("1,000").state({
			b: null,
			d: arr([8, 6, 9, "…", 7], {
				label: "marks",
				indices: false,
				under: { 0: "#1", 4: "#1,000" },
				tones: { 0: "bad" },
				note: "1,000 marks",
			}),
		}),
		on("999").state({
			d: arr([6, 9, "…", 7], {
				label: "marks",
				indices: false,
				under: { 0: "#1", 3: "#999" },
				tones: { 0: "on", 1: "on", 3: "on" },
				note: "999 slid",
			}),
		}),
		on("O(n)").state({
			d: arr([6, 9, "…", 7], { label: "marks", indices: false, under: { 0: "#1", 3: "#999" }, note: "O(n)" }),
		}),
	]),
})

const names4 = ["Ana", "Bo", "Mei", "Dev"]

const grown = (note?: string) =>
	arr([...names4, "Cy", null], {
		label: pad("new", 6),
		tones: { 4: "good", 5: "dim" },
		under: { 5: "spare" },
		...(note ? { note } : {}),
	})

const arraylistInside = section("arraylist-inside", {
	transcript: `
		Removing makes items slide inside an array. But arrays can't grow, so how does an ArrayList grow?

		Let's say we create the sign-ups with \`new ArrayList<>(4)\`. The array inside has 4 slots, called its **capacity**. Guess first. What does \`size()\` say right away?

		It says 0, because size counts names, not slots.

		Ana, Bo, Mei and Dev fill all 4. When Cy signs up, there's no room. So ArrayList makes a new array, about 1.5 times bigger, with 6 slots. It copies every name across, then adds Cy.

		Copying 4 names takes 4 steps, so it's \`O(n)\`. That only happens when it's full, so \`add\` is \`O(1)\` on average.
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
			on("new ArrayList<>(4)").slots({ dl: "shown" }).focus("decl").cursor("(4)"),
			on("size()").slots({ zl: "shown", q: "shown" }).focus("size"),
			on("0").slots({ q: "hidden", o1: "shown" }).sound("pop"),
			on("Bo").slots({ a12: "shown" }).focus("a1", "a2"),
			on("Dev").slots({ a34: "shown" }).focus("a3", "a4"),
			on("Cy").slots({ a5l: "shown" }).focus("a5").cursor("Cy"),
			on("add").nth(2).focus("a1", "a2", "a3", "a4", "a5").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("new ArrayList<>(4)").state({ b: arr([null, null, null, null], { label: "inside" }) }),
		on("capacity").state({ a: vars({ capacity: 4 }) }),
		on("0").state({ a: vars({ size: 0, capacity: 4 }) }),
		on("Bo").state({
			a: vars({ size: 2, capacity: 4 }),
			b: arr(["Ana", "Bo", null, null], { label: "inside" }),
		}),
		on("Dev").state({ a: vars({ size: 4, capacity: 4 }), b: arr(names4, { label: "inside" }) }),
		on("room").state({
			b: arr(names4, {
				label: "inside",
				indices: false,
				tones: { 0: "warn", 1: "warn", 2: "warn", 3: "warn" },
				note: "full",
			}),
		}),
		on("new")
			.after("room")
			.state({ c: arr([null, null, null, null, null, null], { label: pad("new", 6) }) }),
		on("1.5").state({ c: arr([null, null, null, null, null, null], { label: pad("new", 6), note: "4 × 1.5 = 6" }) }),
		on("copies").state({
			b: arr(names4, { label: "inside", indices: false, tones: { 0: "dim", 1: "dim" } }),
			c: arr(["Ana", "Bo", null, null, null, null], { label: pad("new", 6), tones: { 0: "good", 1: "good" } }),
		}),
		on("across").state({
			b: arr(names4, { label: "inside", indices: false, tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim" } }),
			c: arr([...names4, null, null], { label: pad("new", 6), tones: { 0: "good", 1: "good", 2: "good", 3: "good" } }),
		}),
		on("Cy")
			.nth(2)
			.state({
				a: vars({ size: 5, capacity: 6 }, { prev: { size: 4, capacity: 4 } }),
				b: null,
				c: grown(),
			}),
		on("O(n)").state({ c: grown("copy: O(n)") }),
		on("O(1)").state({ c: grown("add: O(1) avg") }),
	]),
})

const marks = (cells: readonly number[], opts: { note?: string } = {}) =>
	arr(cells, { label: pad("marks", 8), ...opts })

const listSorting = section("list-sorting", {
	since: { version: 21, feature: "reversed / getFirst", note: "Sequenced collections. List.of: Java 9" },
	transcript: `
		Now that a list can grow, we often want its items in order. Putting them in a new order is called **sorting**.

		Our quiz marks are now \`[9, 7, 9]\`. Say the teacher wants them lowest first. \`Collections.sort(marks)\` gives \`[7, 9, 9]\`. Numbers have a **natural order**, smallest first, so Java knows how to compare them.

		Next, she wants the top mark first. Since Java 21, \`marks.reversed()\` reads the same list from the back, without copying it. So \`marks.reversed().getFirst()\` is 9.

		Let's say we sort 1,000 marks. That takes about 10,000 steps, written \`O(n log n)\`.

		But a mark alone doesn't say whose it is. That's next.
	`,
	code: {
		animation: stack(
			slot.optional(
				"dl",
				stack(line("decl", "List<Integer> marks = new ArrayList<>("), line("decl2", "    List.of(9, 7, 9));")),
			),
			slot.optional(
				"sl",
				stack(
					line("sort", "Collections.sort(marks);"),
					line("p1", ["IO.println(marks);", slot.optional("o1", output("[7, 9, 9]"))]),
				),
			),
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
			on("[9, 7, 9]").slots({ dl: "shown" }).focus("decl", "decl2"),
			on("Collections.sort(marks)").slots({ sl: "shown" }).focus("sort", "p1"),
			on("[7, 9, 9]").slots({ o1: "shown" }).sound("pop"),
			on("marks.reversed()").slots({ rl: "shown" }).focus("rv", "rv2").cursor("reversed()"),
			on("marks.reversed().getFirst()").slots({ gf: "shown" }).focus("rv", "rv2"),
			on("9").slots({ o2: "shown" }).sound("pop"),
			on("sort").nth(2).focus("sort"),
			on("whose").focus.all().sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("[9, 7, 9]").state({ a: marks([9, 7, 9]) }),
		on("[7, 9, 9]").state({ a: marks([7, 9, 9]) }),
		on("smallest").state({ a: marks([7, 9, 9], { note: "smallest first" }) }),
		on("marks.reversed()").state({ b: arr([9, 9, 7], { label: "reversed" }) }),
		on("copying").state({ b: arr([9, 9, 7], { label: "reversed", note: "no copy" }) }),
		on("marks.reversed().getFirst()").state({ b: arr([9, 9, 7], { label: "reversed", tones: { 0: "good" } }) }),
		on("10,000").state({ b: null, c: vars({ "1,000 marks": "about 10,000 steps" }) }),
		on("O(n log n)").state({ a: marks([7, 9, 9], { note: "O(n log n)" }) }),
		on("alone").state({ a: marks([7, 9, 9]), c: null }),
		on("whose").state({
			b: arr(["?", "?", "?"], { label: pad("whose?", 8), indices: false, tones: { 0: "pick", 1: "pick", 2: "pick" } }),
		}),
	]),
})

const card = (names: readonly string[], marks: readonly number[], tones?: Record<string, "warn" | "good">) =>
	arr(
		names.map((n, i) => `${n} ${marks[i]}`),
		{ label: "students", indices: false, ...(tones ? { tones } : {}) },
	)

const comparators = section("list-comparators", {
	since: { version: 16, feature: "Records", note: "Records: Java 16. List.of: Java 9" },
	transcript: `
		Let's put a name on each mark. Say Cy got 9, Bo got 7 and Ana got 9. Each pair goes in a \`Student\` record.

		\`Collections.sort(students)\` won't compile. Should Java sort by name, or by mark? A Student has no natural order.

		We give the rule with a **Comparator**. It looks at two students and says which goes first. You only think about two, and sort does the rest.

		\`Comparator.comparing(Student::mark)\` sorts by mark, lowest first. \`Student::mark\` means each student's mark. We get Bo, Cy, Ana.

		Adding \`.reversed()\` flips that rule, giving Cy, Ana, Bo. Cy and Ana still tie, so \`.thenComparing(Student::name)\` sorts them by name. Now it's Ana, Cy, Bo.
	`,
	code: {
		animation: stack(
			slot.optional("rl", line("rec", "record Student(String name, int mark) {}")),
			slot.optional(
				"l1",
				stack(line("list", "var students = new ArrayList<>(List.of("), line("p1", '  new Student("Cy", 9),')),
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
			slot.optional(
				"lp",
				stack(
					line("for", "for (var s : students)"),
					line("pr", [
						'  IO.print(s.name() + " ");',
						slot.optional("o1", output("Bo Cy Ana")),
						slot.optional("o2", output("Cy Ana Bo")),
						slot.optional("o3", output("Ana Cy Bo")),
					]),
				),
			),
		),
		base: { e1: "end", e2: "end" },
		flow: [
			on("Cy").slots({ l1: "shown" }).focus("list", "p1"),
			on("Bo").slots({ l2: "shown" }).focus("p2"),
			on("Ana").slots({ l3: "shown" }).focus("p3"),
			on("Student").slots({ rl: "shown" }).focus("rec"),
			on("Collections.sort(students)").slots({ bad: "shown" }).focus("cs"),
			on("compile").squiggle("Collections.sort(students)", { color: "red" }).sound("derp"),
			on("Comparator.comparing(Student::mark)").slots({ bad: "hidden", c1: "shown" }).focus("s1", "s2"),
			on("Student::mark").bright("Student::mark"),
			on("Bo").nth(2).slots({ lp: "shown", o1: "shown" }).focus("for", "pr").sound("pop"),
			on(".reversed()").slots({ e1: "more", c2: "shown", o1: "hidden" }).focus("s3").bright(".reversed()"),
			on("Cy").after("giving").slots({ o2: "shown" }).focus("pr").sound("pop"),
			on(".thenComparing(Student::name)")
				.slots({ e2: "more", c3: "shown", o2: "hidden" })
				.focus("s4")
				.bright("thenComparing"),
			on("Ana").after("Now").slots({ o3: "shown" }).focus("pr").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("Cy").state({ a: card(["Cy"], [9]) }),
		on("Bo").state({ a: card(["Cy", "Bo"], [9, 7]) }),
		on("Ana").state({ a: card(["Cy", "Bo", "Ana"], [9, 7, 9]) }),
		on("mark")
			.nth(2)
			.state({ a: { ...card(["Cy", "Bo", "Ana"], [9, 7, 9]), note: "name or mark?" } }),
		on("two").state({
			a: card(["Cy", "Bo", "Ana"], [9, 7, 9]),
			b: arr(["Cy 9", "Bo 7"], { label: pad("two", 8), indices: false, tones: { 0: "pick", 1: "pick" } }),
		}),
		on("first").state({
			b: arr(["Bo 7", "Cy 9"], { label: pad("two", 8), indices: false, ptr: { first: 0 } }),
		}),
		on("Comparator.comparing(Student::mark)").state({ b: null }),
		on("Bo")
			.nth(2)
			.state({ a: card(["Bo", "Cy", "Ana"], [7, 9, 9], { 1: "warn", 2: "warn" }) }),
		on("rule")
			.nth(2)
			.state({ a: { ...card(["Bo", "Cy", "Ana"], [7, 9, 9], { 1: "warn", 2: "warn" }), note: "flips the rule" } }),
		on("Cy")
			.after("giving")
			.state({ a: { ...card(["Cy", "Ana", "Bo"], [9, 9, 7], { 0: "warn", 1: "warn" }), note: "flips the rule" } }),
		on("Ana")
			.after("Now")
			.state({ a: card(["Ana", "Cy", "Bo"], [9, 9, 7]) }),
	]),
})

const six = ["Zoe", "Ana", "Bo", "Mei", "Dev", "Cy"]
const five = ["Ana", "Bo", "Mei", "Dev", "Cy"]

type ArrOpts = NonNullable<Parameters<typeof arr>[1]>

/** A linked list ending in a dashed null slot */
const chain = (cells: readonly string[], opts: ArrOpts = {}) =>
	linked(cells, { label: "linked", ghosts: 1, ...opts, under: { ...opts.under, [cells.length]: "null" } })

const lists = section("list-implementations", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Remember how items slide when we remove one? The front is the worst case, since everything slides.

		Let's say Zoe is the teacher's helper, so she goes before Ana, Bo, Mei, Dev and Cy. \`add(0, "Zoe")\` shifts all 5 right. That's \`O(n)\`.

		**LinkedList** is a List with no array. Each name sits in a **node** that points to its neighbours. Adding Zoe takes one new node and two new links. That's \`O(1)\`.

		Which finds index 2 faster?

		ArrayList jumps there. LinkedList walks from Zoe to Bo, so it's \`O(n)\`.

		For heavy front work, use the array deck, a line that's fast at both ends. We'll meet it with queues. Otherwise, use ArrayList.
	`,
	code: {
		animation: stack(
			slot.optional(
				"nl",
				stack(line("names", 'var names = List.of("Ana", "Bo", "Mei",'), line("names2", '    "Dev", "Cy");')),
			),
			slot.optional(
				"al",
				stack(line("arr", "var array = new ArrayList<>(names);"), line("aadd", 'array.add(0, "Zoe");')),
			),
			slot.optional("ll", line("lnk", "var linked = new LinkedList<>(names);")),
			slot.optional("ladd", line("ladd", 'linked.add(0, "Zoe");')),
			slot.optional(
				"gl",
				stack(
					line("aget", [
						"IO.println(array.get(2));",
						slot.optional("q1", output("?")),
						slot.optional("o1", output("Bo")),
					]),
					line("lget", [
						"IO.println(linked.get(2));",
						slot.optional("q2", output("?")),
						slot.optional("o2", output("Bo")),
					]),
				),
			),
			slot.optional("dql", line("dq", "Deque<String> d = new ArrayDeque<>();")),
		),
		flow: [
			on("Ana").slots({ nl: "shown" }).focus("names", "names2"),
			on('add(0, "Zoe")').slots({ al: "shown" }).focus("arr", "aadd").cursor("add(0"),
			on("List").after("LinkedList").slots({ ll: "shown" }).focus("lnk").cursor("LinkedList"),
			on("Zoe").after("Adding").slots({ ladd: "shown" }).focus("ladd"),
			on("finds").slots({ nl: "hidden", gl: "shown", q1: "shown", q2: "shown" }).focus("aget", "lget"),
			on("jumps").slots({ q1: "hidden", o1: "shown" }).focus("aget").sound("pop"),
			on("Bo").after("walks").slots({ q2: "hidden", o2: "shown" }).focus("lget").sound("pop"),
			on("deck").slots({ dql: "shown" }).focus("dq").cursor("ArrayDeque"),
			on("ArrayList").nth(2).focus("arr").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null, d: null }, [
		on("Ana").state({ a: arr(five, { label: "array" }) }),
		on('add(0, "Zoe")').state({
			a: arr(five, { label: "array", ghosts: 1, tones: { 0: "warn", 1: "warn", 2: "warn", 3: "warn", 4: "warn" } }),
		}),
		on("5").state({
			a: arr(six, {
				label: "array",
				tones: { 0: "good", 1: "warn", 2: "warn", 3: "warn", 4: "warn", 5: "warn" },
				note: "5 moves",
			}),
		}),
		on("O(n)").state({ a: arr(six, { label: "array", tones: { 0: "good" }, note: "O(n)" }) }),
		on("List")
			.after("LinkedList")
			.state({ b: chain(five) }),
		on("node").state({ b: chain(five, { tones: { 0: "on" }, under: { 0: "node" } }) }),
		on("node")
			.nth(2)
			.state({ b: chain(six, { tones: { 0: "good" } }) }),
		on("links").state({ b: chain(six, { tones: { 0: "good" }, under: { 0: "2 links" } }) }),
		on("O(1)").state({ b: chain(six, { tones: { 0: "good" }, under: { 0: "O(1)" } }) }),
		on("jumps").state({ a: arr(six, { label: "array", ptr: { jump: 2 }, tones: { 2: "good" } }) }),
		on("walks").state({ b: chain(six, { ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("Zoe")
			.after("walks")
			.state({ b: chain(six, { ptr: { i: 1 }, trail: { i: [0] }, tones: { 1: "on" } }) }),
		on("Bo")
			.after("walks")
			.state({
				b: chain(six, { ptr: { i: 2 }, trail: { i: [0, 1] }, tones: { 2: "good" }, under: { 2: "2 hops" } }),
			}),
		on("O(n)")
			.nth(2)
			.state({
				b: chain(six, { ptr: { i: 2 }, trail: { i: [0, 1] }, tones: { 2: "good" }, under: { 2: "O(n)" } }),
			}),
		on("deck").state({
			a: null,
			b: null,
			c: arr([], { label: "ArrayDeque", indices: false, ghosts: 3, note: 'said "array deck"' }),
		}),
		on("ends").state({
			c: arr([], {
				label: "ArrayDeque",
				indices: false,
				ghosts: 3,
				tones: { 0: "on", 2: "on" },
				under: { 0: "addFirst", 2: "addLast" },
				note: 'said "array deck"',
			}),
		}),
		on("Otherwise").state({ c: null, d: kv([["most jobs", "ArrayList"]]) }),
	]),
})

const days = { 0: "Mon", 1: "Tue", 2: "Wed", 3: "Thu", 4: "Fri", 5: "Sat", 6: "Sun" }
const hrs = (cells: readonly (number | string | null)[], tones?: Record<string, "on">, indices = true) =>
	arr(cells, { label: pad("hours", 6), under: days, indices, ...(tones ? { tones } : {}) })

const arrayBasics = section("array-basics", {
	transcript: `
		Let's go back to the plain array, for counts that never change, like a week. The \`Arrays\` class helps with it.

		Let's say Ana plans her practice hours. She writes \`int[] hours = new int[7]\`. Index 0 is Monday, so 5 is Saturday and 6 is Sunday.

		What do you think each day holds at the start?

		\`Arrays.toString(hours)\` shows 0 in every slot.

		She wants 1 hour a day, so she calls \`Arrays.fill(hours, 1)\`. She wants more at the weekend, so she sets \`hours[5] = 3\` and \`hours[6] = 2\`.

		\`Arrays.sort\` puts the hours smallest first, but then the days are lost. So copy with \`Arrays.copyOf\`, and sort the copy.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("decl", "int[] hours = new int[7];")),
			slot.optional("pl", line("print", "IO.println(Arrays.toString(hours));")),
			slot.optional("ol", line("out", output("[0, 0, 0, 0, 0, 0, 0]"))),
			slot.optional("fl", line("fill", "Arrays.fill(hours, 1);")),
			slot.optional("s5", line("sat", "hours[5] = 3;")),
			slot.optional("s6", line("sun", "hours[6] = 2;")),
			slot.optional("cl", line("copy", "int[] sorted = Arrays.copyOf(hours, 7);")),
			slot.optional("srl", line("sort", "Arrays.sort(sorted);")),
		),
		flow: [
			on("int[] hours = new int[7]").slots({ dl: "shown" }).focus("decl").cursor("new int[7]"),
			on("Arrays.toString(hours)").slots({ pl: "shown" }).focus("print"),
			on("0").nth(2).slots({ ol: "shown" }).focus("print", "out").sound("pop"),
			on("Arrays.fill(hours, 1)").slots({ fl: "shown" }).focus("fill").cursor("Arrays.fill"),
			on("hours[5] = 3").slots({ s5: "shown" }).focus("sat"),
			on("hours[6] = 2").slots({ s6: "shown" }).focus("sun"),
			on("Arrays.copyOf").slots({ cl: "shown" }).focus("copy").cursor("Arrays.copyOf"),
			on("copy").nth(2).slots({ srl: "shown" }).focus("sort").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("int[] hours = new int[7]").state({ a: hrs([null, null, null, null, null, null, null]) }),
		on("Monday").state({ a: hrs([null, null, null, null, null, null, null], { 0: "on" }) }),
		on("Saturday").state({ a: hrs([null, null, null, null, null, null, null], { 5: "on" }) }),
		on("Sunday").state({ a: hrs([null, null, null, null, null, null, null], { 6: "on" }) }),
		on("each").state({ a: hrs(["?", "?", "?", "?", "?", "?", "?"]) }),
		on("0")
			.nth(2)
			.state({ a: hrs([0, 0, 0, 0, 0, 0, 0]) }),
		on("Arrays.fill(hours, 1)").state({ a: hrs([1, 1, 1, 1, 1, 1, 1]) }),
		on("hours[5] = 3").state({ a: hrs([1, 1, 1, 1, 1, 3, 1], { 5: "on" }) }),
		on("hours[6] = 2").state({ a: hrs([1, 1, 1, 1, 1, 3, 2], { 6: "on" }) }),
		on("Arrays.copyOf").state({
			a: hrs([1, 1, 1, 1, 1, 3, 2], undefined, false),
			b: arr([1, 1, 1, 1, 1, 3, 2], { label: "sorted", indices: false, under: days }),
		}),
		on("copy")
			.nth(2)
			.state({ b: arr([1, 1, 1, 1, 1, 2, 3], { label: "sorted", indices: false }) }),
	]),
})

const row0 = (cells: readonly (number | null)[], opts: ArrOpts = {}) =>
	arr(cells, { label: "desks[0]", indices: false, ...opts })
const row1 = (cells: readonly (number | null)[], opts: ArrOpts = {}) => arr(cells, { label: "desks[1]", ...opts })
const free = [0, 0, 0]
const taken = [0, 0, 1]

const arrays2d = section("arrays-2d", {
	transcript: `
		One array holds a single line, like the 7 days. Let's say our workshop room has 2 rows of 3 desks. A grid like that needs an array of arrays, called a **2D array**.

		We write \`int[][] desks = new int[2][3]\`. That's 2 rows, each an array of 3 desks. Every desk starts at 0, meaning free.

		Say Mei wants the second row, third desk. Counting from 0, that's \`desks[1][2]\`, and we set it to 1 for taken.

		Guess first. What does \`desks[2][1]\` do?

		It throws an error, because the rows are only 0 and 1.

		\`desks.length\` is 2, the rows. \`desks[0].length\` is 3, the desks in a row.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("decl", "int[][] desks = new int[2][3];")),
			slot.optional("ml", line("mei", "desks[1][2] = 1;")),
			slot.optional("bl", line("bad", ["desks[2][1] = 1;", slot.optional("q", output("?"))])),
			slot.optional("el", line("err", output("ArrayIndexOutOfBoundsException"))),
			slot.optional("rl", line("rows", ["IO.println(desks.length);", slot.optional("o1", output("2"))])),
			slot.optional("cl", line("cols", ["IO.println(desks[0].length);", slot.optional("o2", output("3"))])),
		),
		flow: [
			on("int[][] desks = new int[2][3]").slots({ dl: "shown" }).focus("decl").cursor("new int[2][3]"),
			on("desks[1][2]").slots({ ml: "shown" }).focus("mei"),
			on("desks[2][1]").slots({ bl: "shown", q: "shown" }).focus("bad"),
			on("throws").slots({ q: "hidden", el: "shown" }).bright("desks[2][1]", { color: "red" }).sound("derp"),
			on("desks.length").slots({ rl: "shown" }).focus("rows"),
			on("2").after("desks.length").slots({ o1: "shown" }).sound("pop"),
			on("desks[0].length").slots({ cl: "shown" }).focus("cols"),
			on("3").after("desks[0].length").slots({ o2: "shown" }).sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("desks").state({ a: row0([null, null, null]), b: row1([null, null, null]) }),
		on("0").state({ a: row0(free), b: row1(free) }),
		on("desk")
			.after("third")
			.state({ b: row1(free, { tones: { 2: "on" }, note: "Mei" }) }),
		on("1").state({ b: row1(taken, { tones: { 2: "good" }, note: "Mei" }) }),
		on("throws").state({
			c: arr([], {
				label: "desks[2]",
				indices: false,
				ghosts: 3,
				tones: { 0: "bad", 1: "bad", 2: "bad" },
				crossed: [1],
				note: "doesn't exist",
			}),
		}),
		on("2")
			.after("desks.length")
			.state({ a: row0(free, { note: "row 0" }), b: row1(taken, { note: "row 1" }), c: null }),
		on("3")
			.after("desks[0].length")
			.state({ a: row0(free, { tones: { 0: "on", 1: "on", 2: "on" }, note: "row 0: 3 desks" }) }),
	]),
})

const converting = section("converting", {
	since: { version: 11, feature: "toArray(String[]::new)", note: "Collection.toArray(IntFunction): Java 11" },
	transcript: `
		We've used arrays for fixed counts and grids. Sometimes an array arrives, and we'd rather have a list. Let's say the workshop is full, and a waiting list arrives as an array of Eli and Fay.

		\`Arrays.asList(waitlist)\` lets us use it as a list. It works on that same array, without copying it.

		Then Gus asks to join. Can we add him?

		It throws \`UnsupportedOperationException\`, because the array underneath can't grow.

		The fix is to copy them into a new ArrayList, with \`new ArrayList<>(Arrays.asList(waitlist))\`. Now we can add Gus.

		To go back, we call \`toArray(String[]::new)\` on the new ArrayList. It copies Eli, Fay and Gus into a new array. \`String[]::new\` tells Java what kind of array to make.
	`,
	code: {
		animation: stack(
			slot.optional("wl", line("wait", 'String[] waitlist = {"Eli", "Fay"};')),
			slot.optional("al", line("as", "List<String> list = Arrays.asList(waitlist);")),
			slot.optional("bl", line("bad", ['list.add("Gus");', slot.optional("q", output("?"))])),
			slot.optional("el", line("err", output("UnsupportedOperationException"))),
			slot.optional("cl", line("copy", "List<String> copy = new ArrayList<>(list);")),
			slot.optional("gl", line("gus", 'copy.add("Gus");')),
			slot.optional("tl", line("back", "String[] back = copy.toArray(String[]::new);")),
		),
		flow: [
			on("Eli").slots({ wl: "shown" }).focus("wait"),
			on("Arrays.asList(waitlist)").slots({ al: "shown" }).focus("as").cursor("Arrays.asList"),
			on("add").slots({ bl: "shown", q: "shown" }).focus("bad"),
			on("throws").slots({ q: "hidden", el: "shown" }).bright('list.add("Gus")', { color: "red" }).sound("derp"),
			on("new ArrayList<>(Arrays.asList(waitlist))").slots({ cl: "shown" }).focus("copy").cursor("new ArrayList"),
			on("Gus").after("Now").slots({ gl: "shown" }).focus("gus").sound("pop"),
			on("toArray(String[]::new)").slots({ tl: "shown" }).focus("back").cursor("toArray"),
			on("String[]::new").bright("String[]::new").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null, d: null }, [
		on("Eli").state({ a: arr(["Eli", "Fay"], { label: "waitlist" }) }),
		on("list")
			.nth(3)
			.state({ b: arr(["Eli", "Fay"], { label: pad("list", 8) }) }),
		on("same").state({
			a: arr(["Eli", "Fay"], { label: "waitlist", tones: { 0: "on", 1: "on" } }),
			b: arr(["Eli", "Fay"], { label: pad("list", 8), tones: { 0: "on", 1: "on" }, note: "same array" }),
		}),
		on("copying").state({
			b: arr(["Eli", "Fay"], { label: pad("list", 8), tones: { 0: "on", 1: "on" }, note: "no copy, O(1)" }),
		}),
		on("Gus").state({
			a: arr(["Eli", "Fay"], { label: "waitlist" }),
			b: arr(["Eli", "Fay"], { label: pad("list", 8), ghosts: 1, tones: { 2: "on" } }),
		}),
		on("throws").state({
			b: arr(["Eli", "Fay"], {
				label: pad("list", 8),
				ghosts: 1,
				tones: { 2: "bad" },
				crossed: [2],
				note: "can't grow",
			}),
		}),
		on("copy")
			.nth(2)
			.state({ a: null, c: arr(["Eli", "Fay"], { label: pad("copy", 8), ghosts: 2, note: "copy, O(n)" }) }),
		on("Gus")
			.after("Now")
			.state({
				c: arr(["Eli", "Fay", "Gus"], { label: pad("copy", 8), ghosts: 1, tones: { 2: "good" }, note: "copy, O(n)" }),
			}),
		on("toArray(String[]::new)").state({ a: null, b: null }),
		on("Eli")
			.nth(2)
			.state({ d: arr(["Eli", "Fay", "Gus"], { label: pad("back", 8), note: "length 3, O(n)" }) }),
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

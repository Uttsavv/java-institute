import {
	arr,
	chapter,
	diagram,
	family,
	flow,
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

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const allOn = (n: number) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i, "on" as const]))
/** Right-aligned row labels of equal length keep the cells of stacked rows lined up */
const pad = (label: string, width: number) => "\u00a0".repeat(Math.max(0, width - label.length)) + label

type ArrOpts = NonNullable<Parameters<typeof arr>[1]>

const days = (cells: Parameters<typeof arr>[0], opts: ArrOpts = {}) => arr(cells, { label: pad("days", 7), ...opts })
const signups = (cells: Parameters<typeof arr>[0], opts: ArrOpts = {}) =>
	arr(cells, { label: "signups", indices: false, ...opts })

const whyCollections = section("why-collections", {
	transcript: `
		A variable holds one value. Often we need a group. A **collection** is a group of things, like a stamp collection. The right kind depends on the situation.

		Let's say we store the days of the week. There are always 7, so an array of 7 fits. An array can't grow, so adding an 8th day gives an error.

		Now say students sign up for a workshop, and nobody knows how many. An **ArrayList** fits, because it grows as needed.

		Both hold items in one line, one after another. We call that **linear** data.

		So a fixed count needs an array, and a growing one needs an ArrayList.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("days", "String[] days = new String[7];")),
			slot.optional("bl", line("bad", 'days[7] = "Extra";')),
			slot.optional("el", line("err", output("ArrayIndexOutOfBoundsException"))),
			slot.optional("ll", line("list", "List<String> signups = new ArrayList<>();")),
			slot.optional("a1l", line("a1", 'signups.add("Ana");')),
			slot.optional("a2l", line("a2", 'signups.add("Raj");')),
			slot.optional("a3l", line("a3", 'signups.add("Mei");')),
		),
		flow: [
			on("array").slots({ dl: "shown" }).focus("days").cursor("new String[7]"),
			on("8th").slots({ bl: "shown" }).focus("bad"),
			on("error").slots({ el: "shown" }).bright("days[7]", { color: "red" }).sound("derp"),
			on("sign").slots({ ll: "shown" }).focus("list"),
			on("workshop").slots({ a1l: "shown" }).focus("a1"),
			on("nobody").slots({ a2l: "shown" }).focus("a2"),
			on("many").slots({ a3l: "shown" }).focus("a3"),
			on("ArrayList").focus("list").bright("ArrayList"),
			on("fixed").focus("days"),
			on("growing").focus("list").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("7").state({ a: days([null, null, null, null, null, null, null]) }),
		on("fits").state({ a: days(week) }),
		on("grow").state({ a: days(week, { ghosts: 1 }) }),
		on("8th").state({ a: days(week, { ghosts: 1, tones: { 7: "bad" } }) }),
		on("error").state({ a: days(week, { ghosts: 1, tones: { 7: "bad" }, crossed: [7], under: { 7: "none" } }) }),
		on("sign").state({ b: signups([], { ghosts: 2, note: "spare room" }) }),
		on("workshop").state({ b: signups(["Ana"], { ghosts: 1, note: "spare room" }) }),
		on("nobody").state({ b: signups(["Ana", "Raj"], { tones: { 0: "warn", 1: "warn" }, note: "full" }) }),
		on("many").state({ b: signups(["Ana", "Raj", "Mei"], { tones: { 2: "good" }, note: "grew" }) }),
		on("linear").state({
			a: days(week, { links: true, tones: allOn(7) }),
			b: signups(["Ana", "Raj", "Mei"], { links: true, tones: allOn(3) }),
		}),
		on("fixed").state({ a: null, b: null, c: kv([["fixed count", "array"]]) }),
		on("growing").state({
			c: kv([
				["fixed count", "array"],
				["growing count", "ArrayList"],
			]),
		}),
	]),
})

const tree = (lit: readonly string[]) => family("Collection", ["List", "Set", "Queue"], { apart: "Map", lit })

const family_ = section("interface-family", {
	transcript: `
		Java has other kinds of collection for other situations.

		Our sign-ups keep the order students joined, and allow repeats. That's a **List**, such as an ArrayList.

		Now say nobody may sign up twice. That needs a **Set**, which never holds repeats.

		Suppose students line up at the teacher's desk, first come, first served. That's a **Queue**.

		Say the teacher looks up a student by roll number. That's a **Map**. The roll number is the **key**. The student is the **value**.

		List, Set and Queue share one parent, \`Collection\`. Map stands apart, because it holds pairs. Together they're the **Collections Framework**. Don't memorize this family tree. We'll come back to it.
	`,
	code: {
		animation: stack(
			slot.optional("ll", line("l", "List<String> signups = new ArrayList<>();")),
			slot.optional("sl", line("s", "Set<String> unique = new HashSet<>();")),
			slot.optional("ql", line("q", "Queue<String> line = new ArrayDeque<>();")),
			slot.optional("ml", line("m", "Map<Integer, String> roll = new HashMap<>();")),
		),
		flow: [
			on("List").slots({ ll: "shown" }).focus("l").bright("List<String>"),
			on("Set").slots({ sl: "shown" }).focus("s").bright("Set<String>"),
			on("Queue").slots({ ql: "shown" }).focus("q").bright("Queue<String>"),
			on("Map").slots({ ml: "shown" }).focus("m").bright("Map<Integer, String>"),
			on("share").focus("l", "s", "q"),
			on("apart").focus("m"),
			on("Together").focus.all().sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null, d: null, e: null, g: null }, [
		on("order").state({ a: arr(["Ana", "Raj", "Mei"], { label: "List" }) }),
		on("repeats").state({ a: arr(["Ana", "Raj", "Mei", "Ana"], { label: "List", tones: { 0: "on", 3: "on" } }) }),
		on("Set").state({ b: arr(["Ana", "Raj", "Mei"], { label: "Set", indices: false }) }),
		on("repeats")
			.nth(2)
			.state({
				b: arr(["Ana", "Raj", "Mei", "Ana"], {
					label: "Set",
					indices: false,
					tones: { 3: "bad" },
					note: "no repeats",
				}),
			}),
		on("line").state({ c: linked(["Ana", "Raj", "Mei"], { label: "Queue" }) }),
		on("served").state({
			c: linked(["Ana", "Raj", "Mei"], { label: "Queue", tones: { 0: "good" }, under: { 0: "front", 2: "back" } }),
		}),
		on("roll").state({ a: null, d: linked([101, "Ana"], { label: "Map" }) }),
		on("key").state({ d: linked([101, "Ana"], { label: "Map", tones: { 0: "on" }, under: { 0: "key" } }) }),
		on("value").state({
			d: linked([101, "Ana"], { label: "Map", tones: { 0: "on", 1: "on" }, under: { 0: "key", 1: "value" } }),
		}),
		on("share").state({ a: null, b: null, c: null, d: null, e: tree(["List", "Set", "Queue"]) }),
		on("Collection")
			.after("parent")
			.state({ e: tree(["Collection"]) }),
		on("apart").state({ e: tree(["Map"]) }),
		on("Together").state({ e: tree(["Collection", "List", "Set", "Queue", "Map"]) }),
		on("tree").state({
			g: arr(["Ana", "Raj"], {
				label: "String[]",
				indices: false,
				tones: { 0: "dim", 1: "dim" },
				note: "not in family",
			}),
		}),
	]),
})

const set = (cells: Parameters<typeof arr>[0], opts: ArrOpts = {}) =>
	arr(cells, { label: "signups", indices: false, ...opts })

const sharedMethods = section("shared-methods", {
	transcript: `
		Being one family helps. List, Set and Queue all get the same basic methods from \`Collection\`. Learn them once, and they work on all three.

		Let's say our sign-ups are in a List. Ana, Raj and Mei sign up, and then Ana signs up again by mistake. Each sign-up is one \`add\`. Guess first. What does \`size()\` say?

		It says 4. \`contains("Raj")\` says true. Then Raj drops out, so we call \`remove("Raj")\`.

		Now let's change only the type. \`List\` becomes \`Set\`, and \`ArrayList\` becomes \`HashSet\`. Nothing else changes. This time \`size()\` says 3, because the Set ignored the second Ana.
	`,
	code: {
		animation: stack(
			slot.optional(
				"dl",
				line("decl", [
					slot("t", { list: "List", set: "Set" }),
					"<String> signups = new ",
					slot("t2", { list: "ArrayList", set: "HashSet" }),
					"<>();",
				]),
			),
			slot.optional("a1l", line("a1", 'signups.add("Ana");')),
			slot.optional("a23", stack(line("a2", 'signups.add("Raj");'), line("a3", 'signups.add("Mei");'))),
			slot.optional("a4l", line("a4", 'signups.add("Ana");')),
			slot.optional(
				"sl",
				line("size", [
					"IO.println(signups.size());",
					slot.optional("q1", output("?")),
					slot.optional("o1", output("4")),
					slot.optional("o1b", output("3")),
				]),
			),
			slot.optional(
				"hl",
				stack(
					line("has", "IO.println("),
					line("has2", ['    signups.contains("Raj"));', slot.optional("o2", output("true"))]),
				),
			),
			slot.optional("rl", line("rm", 'signups.remove("Raj");')),
		),
		base: { t: "list", t2: "list" },
		flow: [
			on("sign-ups").slots({ dl: "shown" }).focus("decl"),
			on("Ana").slots({ a1l: "shown" }).focus("a1"),
			on("Mei").slots({ a23: "shown" }).focus("a2", "a3"),
			on("Ana").nth(2).slots({ a4l: "shown" }).focus("a4"),
			on("add")
				.focus("a1", "a2", "a3", "a4")
				.bright("add")
				.bright("add", { nth: 2 })
				.bright("add", { nth: 3 })
				.bright("add", { nth: 4 }),
			on("size()").slots({ sl: "shown", q1: "shown" }).focus("size"),
			on("says").slots({ q1: "hidden", o1: "shown" }).sound("pop"),
			on("contains").slots({ hl: "shown" }).focus("has", "has2"),
			on("true").slots({ o2: "shown" }).sound("pop"),
			on("remove").slots({ rl: "shown" }).focus("rm"),
			on("change").focus("decl").bright("List"),
			on("Set").nth(2).slots({ t: "set", t2: "set" }).bright("Set").sound("whoosh"),
			on("HashSet").bright("HashSet"),
			on("size()").nth(2).focus("size"),
			on("3").slots({ o1: "hidden", o1b: "shown" }).sound("pop"),
			on("ignored").focus.all().sound("success"),
			on("Ana").nth(3).focus("rm"),
		],
	},
	component: diagram({ a: null }, [
		on("Ana").state({ a: arr(["Ana"], { label: "signups" }) }),
		on("Mei").state({ a: arr(["Ana", "Raj", "Mei"], { label: "signups" }) }),
		on("Ana")
			.nth(2)
			.state({ a: arr(["Ana", "Raj", "Mei", "Ana"], { label: "signups", tones: { 3: "warn" } }) }),
		on("says").state({ a: arr(["Ana", "Raj", "Mei", "Ana"], { label: "signups", note: "size 4" }) }),
		on("contains").state({ a: arr(["Ana", "Raj", "Mei", "Ana"], { label: "signups", tones: { 1: "good" } }) }),
		on("drops").state({
			a: arr(["Ana", "Raj", "Mei", "Ana"], { label: "signups", tones: { 1: "bad" }, note: "drops out" }),
		}),
		on("remove").state({ a: arr(["Ana", "Mei", "Ana"], { label: "signups" }) }),
		on("Set")
			.nth(2)
			.state({ a: set(["Ana", "Raj", "Mei"], { note: "HashSet" }) }),
		on("3").state({ a: set(["Ana", "Raj", "Mei"], { note: "size 3" }) }),
		on("ignored").state({
			a: set(["Ana", "Raj", "Mei"], { ghosts: 1, tones: { 3: "bad" }, crossed: [3], note: "Ana ignored" }),
		}),
		on("Ana")
			.nth(3)
			.state({ a: set(["Ana", "Mei"], { note: "Raj removed" }) }),
	]),
})

const names = (opts: ArrOpts, last = "#10,000") =>
	arr(["Ana", "Raj", "…", "Mei"], { label: "list", indices: false, under: { 0: "#1", 3: last }, ...opts })

const howFast = section("how-fast", {
	transcript: `
		The methods are the same, but their speed isn't. Let's say 10,000 people sign up, and we ask if Mei is one of them.

		A list checks the names one at a time. If Mei is last, that's 10,000 checks. Say each check takes one second. That's almost three hours. The work grows with \`n\`, the number of items, so we write \`O(n)\`. We call this **Big O**.

		But a HashSet turns Mei's name into a number, called a **hash**. That number tells it where to look, so it checks one place. That's \`O(1)\` on average, however many sign up.

		So to check if something is there, use a Set.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("decl", "List<String> signups = new ArrayList<>();")),
			slot.optional("hl", line("has", 'signups.contains("Mei");')),
			slot.optional(
				"setl",
				stack(line("set", "Set<String> set = new HashSet<>(signups);"), line("has2", 'set.contains("Mei");')),
			),
		),
		flow: [
			on("sign").slots({ dl: "shown" }).focus("decl"),
			on("ask").slots({ hl: "shown" }).focus("has").cursor("contains"),
			on("HashSet").slots({ setl: "shown" }).focus("set", "has2"),
			on("checks").after("look").focus("has2").cursor("set.contains"),
			on("Set").focus("set", "has2").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("sign").state({ a: names({}) }),
		on("checks").state({ a: names({ ptr: { now: 0 }, tones: { 0: "on" } }), b: vars({ checks: 1 }) }),
		on("one")
			.after("names")
			.state({
				a: names({ ptr: { now: 1 }, trail: { now: [0] }, tones: { 0: "dim", 1: "on" } }),
				b: vars({ checks: 2 }),
			}),
		on("last").state({
			a: names({ ptr: { now: 3 }, trail: { now: [0, 1, 2] }, tones: { 0: "dim", 1: "dim", 2: "dim", 3: "good" } }),
		}),
		on("10,000")
			.nth(2)
			.state({ b: vars({ checks: "10,000" }) }),
		on("hours").state({ b: vars({ checks: "10,000", time: "2 h 46 min" }) }),
		on("grows").state({
			a: names(
				{ ptr: { now: 3 }, trail: { now: [0, 1, 2] }, tones: { 0: "dim", 1: "dim", 2: "dim", 3: "good" } },
				"#20,000",
			),
			b: vars({ checks: "20,000", time: "5 h 33 min" }, { prev: { checks: "10,000", time: "2 h 46 min" } }),
		}),
		on("O(n)").state({
			a: names({ tones: { 0: "dim", 1: "dim", 2: "dim", 3: "good" }, note: "O(n)" }, "#20,000"),
		}),
		on("HashSet").state({ c: flow(["Mei", "hash", "slot 5"], { label: "set", active: 0 }) }),
		on("hash")
			.after("called")
			.state({ c: flow(["Mei", "hash", "slot 5"], { label: "set", active: 1 }) }),
		on("look").state({ c: flow(["Mei", "hash", "slot 5"], { label: "set", active: 2 }) }),
		on("place").state({ c: flow(["Mei", "hash", "slot 5"], { label: "set", active: 2, note: "1 check" }) }),
		on("O(1)").state({ c: flow(["Mei", "hash", "slot 5"], { label: "set", active: 2, note: "1 check · O(1)" }) }),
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

import {
	arr,
	chapter,
	diagram,
	family,
	flow,
	group,
	kv,
	line,
	on,
	output,
	section,
	slot,
	stack,
	vars,
} from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const topics = { 0: "vars", 1: "if", 2: "loops", 3: "array", 4: "lists", 5: "maps", 6: "quiz" }
/** Right-aligned row labels of equal length keep the cells of stacked rows lined up */
const pad = (label: string, width: number) => "\u00a0".repeat(Math.max(0, width - label.length)) + label

type ArrOpts = NonNullable<Parameters<typeof arr>[1]>
type Cells = Parameters<typeof arr>[0]

const three = ["Ana", "Raj", "Mei"]
const sheet = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "signups", ...opts })

const whyCollections = section("why-collections", {
	transcript: `
		A **collection** is a group of things, like a coin collection or a playlist. Java has several kinds, and the situation decides which one we use.

		Let's say we run a coding class with a topic for each day of the week. We know there are exactly 7 days and that never changes, so a fixed-size array is perfect.

		But nobody knows how many students will sign up. Suppose we guess 3 and use an array again. Ana, Raj and Mei fill it. Then Dev signs up, and Java stops with an error, because an array can't grow. So sign-ups go in an ArrayList, which grows as students join.
	`,
	code: {
		animation: stack(
			slot.optional("tl", line("topics", "String[] topics = new String[7];")),
			slot.optional(
				"dl",
				line("decl", [
					slot("d", { arr: "String[] signups = new String[3];", list: "List<String> signups = new ArrayList<>();" }),
				]),
			),
			slot.optional("vl", line("dev", [slot("dv", { arr: 'signups[3] = "Dev";', list: 'signups.add("Dev");' })])),
			slot.optional("el", line("err", output("ArrayIndexOutOfBoundsException"))),
		),
		base: { d: "arr", dv: "arr" },
		flow: [
			on("array").slots({ tl: "shown" }).focus("topics"),
			on("3").slots({ dl: "shown" }).focus("decl"),
			on("Dev").slots({ vl: "shown" }).focus("dev"),
			on("error").slots({ el: "shown" }).focus("dev", "err").sound("derp"),
			on("ArrayList").slots({ tl: "hidden", el: "hidden", d: "list", dv: "list" }).focus("decl", "dev").sound("whoosh"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("collection").state({ a: arr(["1¢", "5¢", "25¢"], { label: "coins", indices: false }) }),
		on("playlist").state({
			a: arr(["Hello", "Yellow", "Help!"], { label: "playlist", indices: false, note: "a collection" }),
		}),
		on("kinds").state({
			a: arr(["Hello", "Yellow", "Help!"], { label: "playlist", indices: false, note: "which kind?" }),
		}),
		on("coding").state({ a: arr(week, { label: "class", indices: false }) }),
		on("topic").state({ a: arr(week, { label: "class", indices: false, under: topics }) }),
		on("7").state({ b: vars({ days: 7 }) }),
		on("never").state({ b: vars({ days: 7 }, { note: "never changes" }) }),
		on("many").state({
			a: null,
			b: null,
			c: sheet([], { indices: false, ghosts: 3, note: "how many?" }),
		}),
		on("3").state({ c: sheet([null, null, null]) }),
		on("Ana").state({ c: sheet(["Ana", null, null]) }),
		on("Mei").state({ c: sheet(three) }),
		on("Dev").state({ c: sheet(three, { ghosts: 1, tones: { 3: "warn" }, under: { 3: "Dev" } }) }),
		on("error").state({ c: sheet(three, { ghosts: 1, tones: { 3: "bad" }, crossed: [3], under: { 3: "Dev" } }) }),
		on("grow").state({
			c: sheet(three, { ghosts: 1, tones: { 3: "bad" }, crossed: [3], under: { 3: "Dev" }, note: "can't grow" }),
		}),
		on("grows").state({ c: sheet([...three, "Dev"], { tones: { 3: "good" }, note: "ArrayList" }) }),
	]),
})

const tree = (lit: readonly string[], note?: string) =>
	family("Collection", ["List", "Set", "Queue"], { apart: "Map", lit, ...(note ? { note } : {}) })
const four = ["Ana", "Raj", "Mei", "Dev"]
const row = (label: string, cells: Cells, opts: ArrOpts = {}) =>
	arr(cells, { label: pad(label, 9), indices: false, ...opts })
const tiles = (names: readonly string[], lit: number) =>
	row("3 more", names, {
		ghosts: 3 - names.length,
		tones: Object.fromEntries(names.map((_, i) => [i, i === lit ? ("on" as const) : ("dim" as const)])),
	})

const family_ = section("interface-family", {
	transcript: `
		An array and an ArrayList cover 2 situations. Our class has 3 more.

		Suppose Ana signs up twice by mistake. An ArrayList is a **List**, which keeps everything in order, repeats included. When each student should appear once, we use a **Set**, which refuses repeats.

		Now say students line up for help. Whoever came first is helped first, and that's a **Queue**.

		And say we look up a student by roll number. A **Map** does that by pairing each number with a student.

		List, Set and Queue share one parent, \`Collection\`, while Map stands apart because it holds pairs. Don't memorize this family tree. We'll keep coming back to it.
	`,
	code: {
		animation: stack(
			slot.optional("ll", line("l", "List<String> signups = new ArrayList<>();")),
			slot.optional("sl", line("s", "Set<String> once = new HashSet<>();")),
			slot.optional("ql", line("q", "Queue<String> help = new ArrayDeque<>();")),
			slot.optional("ml", line("m", "Map<Integer, String> roll = new HashMap<>();")),
		),
		flow: [
			on("List").slots({ ll: "shown" }).focus("l"),
			on("Set").slots({ sl: "shown" }).focus("s"),
			on("Queue").slots({ ql: "shown" }).focus("q"),
			on("Map").slots({ ml: "shown" }).focus("m"),
			on("share").focus("l", "s", "q"),
			on("apart").focus("m"),
			on("memorize").focus.all().sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null, d: null, e: null }, [
		on("array").state({ a: row("array", week) }),
		on("ArrayList").state({ b: row("ArrayList", four) }),
		on("more").state({ a: null, d: row("3 more", [], { ghosts: 3 }) }),
		on("twice").state({
			b: row("ArrayList", [...four, "Ana"], { tones: { 4: "warn" }, under: { 4: "again" } }),
		}),
		on("List").state({ b: row("List", [...four, "Ana"], { tones: { 4: "warn" }, under: { 4: "again" } }) }),
		on("order").state({
			b: row("List", [...four, "Ana"], { indices: true, tones: { 4: "warn" }, under: { 4: "again" } }),
		}),
		on("Set").state({ c: row("Set", four), d: tiles(["Set"], 0) }),
		on("refuses").state({
			c: row("Set", four, { ghosts: 1, tones: { 4: "bad" }, crossed: [4], under: { 4: "Ana" } }),
		}),
		on("line").state({ b: null, c: row("line", ["Mei", "Raj", "Ana"]), d: tiles(["Set"], -1) }),
		on("first").state({ c: row("line", ["Mei", "Raj", "Ana"], { tones: { 0: "good" }, under: { 0: "first" } }) }),
		on("Queue").state({
			c: row("Queue", ["Mei", "Raj", "Ana"], { tones: { 0: "good" }, under: { 0: "first" } }),
			d: tiles(["Set", "Queue"], 1),
		}),
		on("roll").state({ c: kv([[102, "?"]], { label: pad("roll no.", 9) }) }),
		on("Map").state({ c: kv([[102, "Raj"]], { label: pad("Map", 9) }), d: tiles(["Set", "Queue", "Map"], 2) }),
		on("pairing").state({
			c: kv(
				[
					[101, "Ana"],
					[102, "Raj"],
				],
				{ label: pad("Map", 9) },
			),
		}),
		on("share").state({ c: null, d: null, e: tree(["List", "Set", "Queue"]) }),
		on("Collection").state({ e: tree(["Collection"]) }),
		on("apart").state({ e: tree(["Map"]) }),
		on("memorize").state({ e: tree([], "don't memorize") }),
		on("back").state({ e: tree([], "we'll be back") }),
	]),
})

const named = (label: string, cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad(label, 7), ...opts })
const setRow = (label: string, cells: Cells, opts: ArrOpts = {}) => named(label, cells, { indices: false, ...opts })
const dup = ["Ana", "Raj", "Mei", "Ana"]

const sharedMethods = section("shared-methods", {
	transcript: `
		Because List, Set and Queue are one family, they get the same methods from \`Collection\`. So what we learn on one works on the others.

		Let's replay Ana's double sign-up in code. Ana, Raj and Mei sign up, then Ana again, so we call \`add\` 4 times on a List. \`size()\` says 4, because a List keeps repeats.

		Now let's change only the first line, so \`List\` becomes \`Set\` and \`ArrayList\` becomes \`HashSet\`. Every other line stays the same. What will \`size()\` say now?

		It says 3, because the Set refused Ana's second sign-up.

		\`contains("Raj")\` says true either way, and when Raj drops out, \`remove("Raj")\` takes him out.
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
					slot.optional("o4", output("4")),
					slot.optional("q", output("?")),
					slot.optional("o3", output("3")),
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
			on("replay").slots({ dl: "shown" }).focus("decl"),
			on("Ana").after("code").slots({ a1l: "shown" }).focus("a1"),
			on("Mei").slots({ a23: "shown" }).focus("a2", "a3"),
			on("again").slots({ a4l: "shown" }).focus("a4"),
			on("add").focus("a1", "a2", "a3", "a4"),
			on("size()").slots({ sl: "shown" }).focus("size"),
			on("4").after("says").slots({ o4: "shown" }).sound("pop"),
			on("change").focus("decl"),
			on("Set").after("becomes").slots({ t: "set", t2: "set" }).sound("whoosh"),
			on("Every").slots({ o4: "hidden" }).focus("a1", "a2", "a3", "a4", "size"),
			on("size()").nth(2).slots({ q: "shown" }).focus("size"),
			on("3").slots({ q: "hidden", o3: "shown" }).sound("pop"),
			on("contains").slots({ sl: "hidden", hl: "shown" }).focus("has", "has2"),
			on("true").slots({ o2: "shown" }).sound("pop"),
			on("remove").slots({ hl: "hidden", rl: "shown" }).focus("rm").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("List").state({ a: tree(["List", "Set", "Queue"]) }),
		on("methods").state({
			a: tree(["Collection"]),
			b: arr(["add", "size", "contains", "remove"], { indices: false }),
		}),
		on("others").state({ a: tree(["List", "Set", "Queue"]) }),
		on("replay").state({ a: null, b: null, c: named("signups", []) }),
		on("Ana")
			.after("code")
			.state({ c: named("signups", ["Ana"]) }),
		on("Mei").state({ c: named("signups", three) }),
		on("again").state({ c: named("signups", dup, { tones: { 3: "warn" } }) }),
		on("4")
			.after("says")
			.state({ c: named("signups", dup, { tones: { 3: "warn" }, note: "size 4" }) }),
		on("repeats").state({ c: named("signups", dup, { tones: { 0: "warn", 3: "warn" }, note: "keeps repeats" }) }),
		on("change").state({ c: setRow("signups", []) }),
		on("stays").state({
			c: setRow("signups", three, { ghosts: 1, tones: { 3: "bad" }, crossed: [3], under: { 3: "Ana" } }),
		}),
		on("3").state({
			c: setRow("signups", three, {
				ghosts: 1,
				tones: { 3: "bad" },
				crossed: [3],
				under: { 3: "Ana" },
				note: "size 3",
			}),
		}),
		on("refused").state({
			c: setRow("signups", three, {
				ghosts: 1,
				tones: { 3: "bad" },
				crossed: [3],
				under: { 3: "refused" },
				note: "size 3",
			}),
		}),
		on("contains").state({ c: setRow("signups", three, { tones: { 1: "on" } }) }),
		on("drops").state({
			b: named("List", dup, { indices: false, tones: { 1: "bad" } }),
			c: setRow("Set", three, { tones: { 1: "bad" } }),
		}),
		on("him").state({
			b: named("List", ["Ana", "Mei", "Ana"], { indices: false }),
			c: setRow("Set", ["Ana", "Mei"]),
		}),
	]),
})

const slots = ["Bo", null, "Ana", "Mei", null]
const big = (note: string, opts: ArrOpts = {}) =>
	arr(["Ana", "Raj", "…", "Mei"], { label: "list", indices: false, note, ...opts })
const walked = (at: number, note = "10,000 names") =>
	big(note, {
		ptr: { check: at },
		trail: { check: Array.from({ length: at }, (_, i) => i) },
		tones: { ...Object.fromEntries(Array.from({ length: at }, (_, i) => [i, "dim" as const])), [at]: "on", 3: "pick" },
	})
const found = (note: string) => big(note, { tones: { 0: "dim", 1: "dim", 2: "dim", 3: "good" } })
const hashSet = (opts: ArrOpts = {}) => arr(slots, { label: "set", ...opts })

const howFast = section("how-fast", {
	transcript: `
		Those methods share their names, but not their speed.

		Let's say our class goes online and 10,000 people sign up, and we ask whether Mei did. An ArrayList can only check the names one by one. If Mei is last, that's 10,000 checks. The work grows with the number of names, which we call \`n\`. We write that as \`O(n)\`, and writing speed this way is called **Big O**.

		A HashSet works differently. It turns Mei's name into a number, called a **hash**, and that number tells it where to look. So it checks one place, whether there are 10 names or 10,000, which we write as \`O(1)\` on average.
	`,
	code: {
		animation: stack(
			slot.optional("ll", line("lc", 'list.contains("Mei");')),
			slot.optional("sl", line("sc", 'set.contains("Mei");')),
		),
		flow: [
			on("methods").slots({ ll: "shown", sl: "shown" }),
			on("ArrayList").focus("lc"),
			on("HashSet").focus("sc"),
			on("O(1)").focus.all().sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null, d: null }, [
		on("speed").state({ b: vars({ list: 0, set: 0 }, { label: "checks" }) }),
		on("10,000").state({ a: big("10,000 names") }),
		on("Mei").state({ a: big("10,000 names", { tones: { 3: "pick" } }) }),
		on("check").state({ a: walked(0), b: vars({ list: 1, set: 0 }, { label: "checks" }) }),
		on("one").state({ a: walked(1), b: vars({ list: 2, set: 0 }, { label: "checks" }) }),
		on("one")
			.nth(2)
			.state({ a: walked(2), b: vars({ list: 3, set: 0 }, { label: "checks" }) }),
		on("last").state({ a: found("10,000 names") }),
		on("checks").state({ b: vars({ list: "10,000", set: 0 }, { label: "checks" }) }),
		on("grows").state({
			a: found("20,000 names"),
			b: vars({ list: "20,000", set: 0 }, { label: "checks", prev: { list: "10,000" } }),
		}),
		on("n").state({ a: found("n = names") }),
		on("O(n)").state({ a: found("O(n)") }),
		on("Big").state({ a: found("Big O: O(n)") }),
		on("HashSet").state({ a: null, b: vars({ list: "20,000", set: 0 }, { label: "checks" }), c: hashSet() }),
		on("turns").state({ d: flow(["Mei"], { active: 0 }) }),
		on("number")
			.nth(2)
			.state({ d: flow(["Mei", "3"], { active: 1 }) }),
		on("hash")
			.nth(2)
			.state({ d: flow(["Mei", "3"], { active: 1, note: "3 is its hash" }) }),
		on("look").state({ c: hashSet({ tones: { 3: "on" }, ptr: { look: 3 } }) }),
		on("checks")
			.nth(2)
			.state({
				b: vars({ list: "20,000", set: 1 }, { label: "checks" }),
				c: hashSet({ tones: { 3: "good" }, ptr: { look: 3 } }),
			}),
		on("10").state({ c: hashSet({ tones: { 3: "good" }, ptr: { look: 3 }, note: "10 names" }) }),
		on("10,000")
			.nth(3)
			.state({ c: hashSet({ tones: { 3: "good" }, ptr: { look: 3 }, note: "10,000 names" }) }),
		on("O(1)").state({ c: hashSet({ tones: { 3: "good" }, ptr: { look: 3 }, note: "O(1) average" }) }),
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

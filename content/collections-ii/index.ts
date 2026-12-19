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

/** Right-aligned row labels of equal length keep the cells of stacked rows lined up */
const pad = (label: string, width: number) => "\u00a0".repeat(Math.max(0, width - label.length)) + label

type ArrOpts = NonNullable<Parameters<typeof arr>[1]>
type Cells = Parameters<typeof arr>[0]
type Tone = NonNullable<ArrOpts["tones"]>[string]
const all = (n: number, tone: Tone) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i, tone]))

const three = ["Ana", "Raj", "Mei"]
const four = ["Ana", "Raj", "Mei", "Dev"]

// ---------------------------------------------------------------------------
// Situations: which container fits?
// ---------------------------------------------------------------------------

const shapes = ["bottle", "carton"]
const real = (opts: ArrOpts = {}) => arr(shapes, { label: "real life", indices: false, ...opts })
const one = (opts: Parameters<typeof vars>[1] = {}) => vars({ name: '"Ana"' }, { label: "variable", ...opts })
const row3 = (opts: ArrOpts = {}) => arr(three, { label: "array", indices: false, ...opts })

const storing = section("storing", {
	transcript: `
		You already know 2 ways to store data in Java. A variable holds 1 value, like a single name. An array holds several values in a row, like a row of names.

		Anything that holds data for us in an organised way is called a **data structure**. You can think of it as a container.

		Containers in real life aren't all alike. A water bottle and an egg carton both hold things, but you wouldn't swap them. Data structures are the same. Each one has its own properties, so the question we'll keep asking is which container fits the situation.
	`,
	component: diagram({ a: arr([], { ghosts: 1, indices: false, note: "storing data" }), b: null, c: null }, [
		on("2").state({ b: arr([], { ghosts: 3, indices: false }) }),
		on("variable").state({ a: one() }),
		on("array").state({ b: row3() }),
		on("Anything").state({ a: one({ tones: { name: "on" } }) }),
		on("organised").state({ b: row3({ tones: all(3, "on") }) }),
		on("structure").state({
			a: one({ tones: { name: "on" }, note: "data structure" }),
			b: row3({ tones: all(3, "on"), note: "data structure" }),
		}),
		on("container").state({ c: vars({ "data structure =": "container" }) }),
		on("bottle").state({ c: arr(["bottle"], { label: "real life", indices: false }) }),
		on("carton").state({ c: real() }),
		on("swap").state({ c: real({ note: "can't swap them" }) }),
		on("properties").state({ a: one({ note: "1 value" }), b: row3({ note: "several, in a row" }) }),
		on("fits").state({ c: real({ tones: all(2, "pick"), note: "which one fits?" }) }),
	]),
})

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const topics = { 0: "vars", 1: "loops", 2: "if", 3: "arrays", 4: "methods", 5: "lists", 6: "quiz" }
const days = (opts: ArrOpts = {}) => arr(week, { label: "class", indices: false, ...opts })
const fixedWeek = (opts: ArrOpts = {}) =>
	arr(week, { label: "topics", indices: false, under: topics, note: "fixed size: 7", ...opts })

const fixedCount = section("fixed-count", {
	transcript: `
		Here's our first situation. We're running a small coding class that meets every day of the week, and each day has its own topic. Monday is variables, Tuesday is loops, and it carries on like that through Sunday.

		How many topics do we need to store? There are 7, because a week has 7 days, and that number is never going to change.

		A count that never changes is what an array is good at. When we create an array we tell Java its size, and the size stays fixed from then on. So we write \`new String[7]\`, and we get a place for each day's topic.
	`,
	code: {
		animation: stack(slot.optional("tl", line("topics", "String[] topics = new String[7];"))),
		flow: [on("new String[7]").slots({ tl: "shown" }).focus("topics").bright("7").sound("pop")],
	},
	component: diagram({ a: flow(["situation", "which one fits?"], { active: 1 }), b: null, c: null }, [
		on("situation").state({ a: vars({ situation: 1 }) }),
		on("running").state({ b: days() }),
		on("day").state({ b: days({ note: "a topic each day" }) }),
		on("Monday").state({ b: days({ under: { 0: "vars" } }) }),
		on("Tuesday").state({ b: days({ under: { 0: "vars", 1: "loops" } }) }),
		on("Sunday").state({ b: days({ under: topics }) }),
		on("many").state({ b: days({ under: topics, note: "how many?" }) }),
		on("7").state({ c: vars({ count: 7 }) }),
		on("never").state({ c: vars({ count: 7 }, { note: "never changes" }) }),
		on("array").state({ c: vars({ count: 7 }, { note: "never changes: array" }) }),
		on("size").state({ c: vars({ size: 7 }, { tones: { size: "on" } }) }),
		on("fixed").state({ b: fixedWeek(), c: null }),
		on("place").state({ b: fixedWeek({ indices: true }) }),
	]),
})

const sheet = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "signups", ...opts })
const listRow = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "ArrayList", indices: false, ...opts })
const weekSmall = arr(week, { label: "topics", indices: false, note: "fixed size: 7" })

const growing = section("growing", {
	transcript: `
		Now students start signing up for our class, and we have no idea how many will come.

		We could guess 3 and make an array for 3 names. Ana signs up, then Raj, then Mei, and the array is full. Then Dev signs up. There's no fourth place to put him, so when the program runs, Java stops with an \`ArrayIndexOutOfBoundsException\`.

		For a count that keeps changing, we need a container that can grow. You've used one already, the ArrayList. It starts empty and makes room each time we add a name, so Dev gets his place.
	`,
	code: {
		animation: stack(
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
			on("array").slots({ dl: "shown" }).focus("decl"),
			on("Dev").slots({ vl: "shown" }).focus("dev"),
			on("ArrayIndexOutOfBoundsException").slots({ el: "shown" }).focus("dev", "err").sound("derp"),
			on("grow").slots({ el: "hidden", vl: "hidden" }).focus("decl"),
			on("ArrayList").slots({ d: "list" }).focus("decl").sound("whoosh"),
			on("Dev").nth(2).slots({ dv: "list", vl: "shown" }).focus("dev").sound("pop"),
		],
	},
	component: diagram({ a: fixedWeek(), b: null }, [
		on("students").state({ a: weekSmall, b: sheet([], { indices: false, ghosts: 1 }) }),
		on("many").state({ b: sheet([], { indices: false, ghosts: 1, note: "how many?" }) }),
		on("3").state({ b: sheet([null, null, null]) }),
		on("Ana").state({ b: sheet(["Ana", null, null]) }),
		on("Raj").state({ b: sheet(["Ana", "Raj", null]) }),
		on("Mei").state({ b: sheet(three) }),
		on("full").state({ b: sheet(three, { note: "full" }) }),
		on("Dev").state({ b: sheet(three, { ghosts: 1, tones: { 3: "warn" }, under: { 3: "Dev" }, note: "full" }) }),
		on("fourth").state({ b: sheet(three, { ghosts: 1, tones: { 3: "warn" }, under: { 3: "Dev" }, note: "no [3]" }) }),
		on("stops").state({
			b: sheet(three, { ghosts: 1, tones: { 3: "bad" }, crossed: [3], under: { 3: "Dev" }, note: "no [3]" }),
		}),
		on("changing").state({
			b: sheet(three, { ghosts: 1, tones: { 3: "bad" }, crossed: [3], under: { 3: "Dev" }, note: "can't grow" }),
		}),
		on("grow").state({ b: sheet(three, { ghosts: 1, under: { 3: "Dev" }, note: "grow?" }) }),
		on("ArrayList").state({ b: listRow(three, { ghosts: 1, under: { 3: "Dev" }, note: "grow?" }) }),
		on("empty").state({ b: listRow([], { note: "empty" }) }),
		on("room").state({ b: listRow(three) }),
		on("Dev")
			.nth(2)
			.state({ b: listRow(four, { tones: { 3: "good" }, note: "ArrayList: grows" }) }),
	]),
})

const W = 9
const asList = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("ArrayList", W), indices: false, ...opts })
const asSet = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("Set", W), indices: false, ...opts })
const five = [...four, "Ana"]
const twice = { tones: { 0: "warn", 4: "warn" } } as const

const noRepeats = section("no-repeats", {
	transcript: `
		Our sign-up list can grow now, but growing isn't the only thing we care about.

		Ana isn't sure her sign-up went through, so she signs up a second time. An ArrayList doesn't mind. It's a kind of **List**, and a List keeps everything we give it, in order, repeats included. Now Ana is on the sheet twice, and our count of students is wrong.

		When each thing should appear only once, we use a **Set**. A Set checks before it adds. Ana is already in there, so the Set refuses the second copy, and the count stays right.
	`,
	component: diagram({ a: asList(four, { note: "grows" }), b: null, c: null }, [
		on("only").state({ a: asList(four, { note: "grows. What else?" }) }),
		on("Ana").state({ a: asList(four, { ghosts: 1, under: { 4: "Ana" } }) }),
		on("second").state({ a: asList(four, { ghosts: 1, tones: { 4: "warn" }, under: { 4: "again?" } }) }),
		on("mind").state({ a: asList(five, { tones: { 4: "warn" }, under: { 4: "again" } }) }),
		on("List")
			.nth(2)
			.state({ a: arr(five, { label: pad("List", W), indices: false, note: "keeps order" }) }),
		on("repeats").state({
			a: arr(five, { label: pad("List", W), indices: false, ...twice, note: "keeps order, keeps repeats" }),
		}),
		on("twice").state({ b: vars({ "sign-ups": 5 }) }),
		on("wrong").state({ b: vars({ "sign-ups": 5, students: 4 }, { tones: { "sign-ups": "bad" } }) }),
		on("Set").state({ c: asSet(four) }),
		on("checks").state({ c: asSet(four, { ghosts: 1, tones: { 4: "warn" }, under: { 4: "Ana" } }) }),
		on("already").state({ c: asSet(four, { ghosts: 1, tones: { 0: "on", 4: "warn" }, under: { 4: "Ana" } }) }),
		on("refuses").state({
			c: asSet(four, { ghosts: 1, tones: { 0: "on", 4: "bad" }, crossed: [4], under: { 4: "Ana" } }),
		}),
		on("right").state({
			c: asSet(four, { ghosts: 1, tones: { 4: "bad" }, crossed: [4], under: { 4: "Ana" }, note: "no repeats: 4" }),
		}),
	]),
})

const soFar = (names: readonly string[], opts: ArrOpts = {}) =>
	arr(names, {
		label: "so far",
		indices: false,
		under: { 0: "fixed", 1: "grows", 2: "no repeats", 3: "first come" },
		...opts,
	})
const line_ = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "line", indices: false, ...opts })

const firstCome = section("first-come", {
	transcript: `
		Topics and sign-ups are stored. A new situation shows up after class, when students stay behind with questions.

		Ana asks first, then Raj, then Mei. The fair way to handle this is first come, first served, the same as a line at a shop. Ana gets help first because she arrived first.

		A container that works like that line is called a **Queue**. New arrivals join at the back, and we always take the next person from the front.
	`,
	component: diagram({ a: soFar(["array", "ArrayList", "Set"]), b: null }, [
		on("stored").state({ a: soFar(["array", "ArrayList", "Set"], { tones: all(3, "good") }) }),
		on("situation").state({
			a: soFar(["array", "ArrayList", "Set"]),
			b: line_([], { ghosts: 3, note: "after class" }),
		}),
		on("Ana").state({ b: line_(["Ana"], { ghosts: 2, under: { 0: "desk" } }) }),
		on("Raj").state({ b: line_(["Ana", "Raj"], { ghosts: 1, under: { 0: "desk" } }) }),
		on("Mei").state({ b: line_(three, { under: { 0: "desk" } }) }),
		on("first")
			.nth(2)
			.state({ b: line_(three, { under: { 0: "desk" }, note: "first come, first served" }) }),
		on("Ana")
			.nth(2)
			.state({ b: line_(three, { tones: { 0: "good" }, under: { 0: "desk" }, note: "first come, first served" }) }),
		on("arrived").state({ b: line_(["Raj", "Mei"], { under: { 0: "desk" }, note: "Ana got help" }) }),
		on("Queue").state({ b: arr(["Raj", "Mei"], { label: "Queue", indices: false, under: { 0: "desk" } }) }),
		on("back").state({
			b: arr(["Raj", "Mei", "Dev"], { label: "Queue", indices: false, tones: { 2: "on" }, under: { 2: "back" } }),
		}),
		on("front").state({
			b: arr(["Raj", "Mei", "Dev"], {
				label: "Queue",
				indices: false,
				tones: { 0: "good" },
				under: { 0: "front", 2: "back" },
			}),
		}),
	]),
})

const queueEnd = arr(["Raj", "Mei", "Dev"], {
	label: "Queue",
	indices: false,
	tones: { 0: "good" },
	under: { 0: "front", 2: "back" },
})
const students = (opts: ArrOpts = {}) => arr(three, { label: "students", indices: false, ...opts })
const rollPairs: [number, string][] = [
	[101, "Ana"],
	[102, "Raj"],
	[103, "Mei"],
]
const rollMap = (opts: Parameters<typeof kv>[1] = {}) => kv(rollPairs, { label: "Map", ...opts })
const rolls = { 0: "101", 1: "102", 2: "103" }
const allFive = ["array", "ArrayList", "Set", "Queue", "Map"]

const lookUp = section("look-up", {
	transcript: `
		There is one situation left. Each student in our class gets a roll number. Ana is 101, Raj is 102 and Mei is 103.

		When a quiz paper comes in marked 102, we want to go straight from that number to the student. We could check every student's roll number, one after another, until we find 102. That works, but it's the slow way.

		A **Map** is made for this. It stores pairs, and in each pair a roll number points to its student. The roll number is called the **key**. We hand the Map the key 102, and it hands back Raj.
	`,
	component: diagram({ a: soFar(["array", "ArrayList", "Set"]), b: queueEnd, c: null }, [
		on("situation").state({ a: soFar(["array", "ArrayList", "Set", "Queue"], { ghosts: 1 }), b: null }),
		on("student").state({ b: students() }),
		on("roll").state({ b: students({ note: "roll numbers?" }) }),
		on("101").state({ b: students({ under: { 0: "101" } }) }),
		on("102").state({ b: students({ under: { 0: "101", 1: "102" } }) }),
		on("103").state({ b: students({ under: rolls }) }),
		on("quiz").state({ c: vars({ quiz: 102 }, { note: "who?" }) }),
		on("straight").state({ c: vars({ quiz: 102 }, { note: "straight to the student?" }) }),
		on("check").state({ b: students({ under: rolls, tones: { 0: "on" }, ptr: { check: 0 } }) }),
		on("another").state({
			b: students({ under: rolls, tones: { 0: "dim", 1: "on" }, ptr: { check: 1 }, trail: { check: [0] } }),
		}),
		on("slow").state({ b: students({ under: rolls, tones: { 0: "dim", 1: "good" }, note: "slow" }) }),
		on("Map").state({ a: soFar(allFive), b: rollMap() }),
		on("pairs").state({ b: rollMap({ note: "pairs" }) }),
		on("points").state({ b: rollMap({ note: "number → student" }) }),
		on("key").state({ b: rollMap({ note: "101, 102, 103: keys" }) }),
		on("102")
			.nth(4)
			.state({ b: rollMap({ tones: { 102: "on" }, note: "key 102" }) }),
		on("Raj")
			.nth(2)
			.state({
				b: rollMap({ tones: { 102: "good" }, note: "key 102" }),
				c: vars({ quiz: 102, student: "Raj" }, { tones: { student: "good" } }),
			}),
	]),
})

const tree = (lit: readonly string[], note?: string) =>
	family("Collection", ["List", "Set", "Queue"], { apart: "Map", lit, ...(note ? { note } : {}) })
const lang = (opts: ArrOpts = {}) => arr(["array"], { label: "language", indices: false, ...opts })
const framework = (opts: ArrOpts = {}) =>
	arr(["List", "Set", "Queue", "Map"], {
		label: "library",
		indices: false,
		under: { 0: "ArrayList" },
		note: "Collections framework",
		...opts,
	})

const theFamily = section("the-family", {
	transcript: `
		That's 5 containers for 5 situations. The array is part of the Java language itself. The other 4 come from a library that ships with Java, called the **Collections framework**.

		Inside that library, List, Set and Queue all hold a group of single items, so Java gives them a shared parent, named \`Collection\`. A Map holds pairs instead, which is why it stands to one side.

		Don't try to memorize this family tree. It's a map to glance back at, and we'll come back to it each time we meet a new member.
	`,
	component: diagram({ a: soFar(allFive), b: null, c: null }, [
		on("containers").state({ a: soFar(allFive, { note: "5 situations" }) }),
		on("array").state({ a: soFar(allFive, { tones: { 0: "on" } }) }),
		on("language").state({ a: soFar(allFive, { tones: { 0: "on" }, under: { 0: "language" } }) }),
		on("library").state({
			a: soFar(allFive, { tones: { 0: "dim", 1: "on", 2: "on", 3: "on", 4: "on" }, under: { 0: "language" } }),
		}),
		on("Collections").state({ a: lang(), b: framework() }),
		on("List").state({ b: framework({ tones: all(3, "on") }) }),
		on("single").state({ b: framework({ tones: all(3, "on"), note: "single items" }) }),
		on("Collection")
			.nth(2)
			.state({ b: null, c: tree(["Collection"]) }),
		on("Map").state({ c: tree(["Map"]) }),
		on("side").state({ c: tree(["Map"], "Map: pairs, apart") }),
		on("memorize").state({ c: tree([], "don't memorize") }),
		on("glance").state({ c: tree([], "glance back at it") }),
		on("back")
			.nth(2)
			.state({ c: tree(["Collection"], "we'll be back") }),
		on("member").state({ c: tree(["Collection", "List", "Set", "Queue", "Map"], "we'll be back") }),
	]),
})

const methods = (names: readonly string[], opts: ArrOpts = {}) =>
	arr(names, { label: "methods", indices: false, ...opts })
const signupsRow = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("signups", 7), ...opts })
const addLines = stack(
	slot.optional("dl", line("decl", "List<String> signups = new ArrayList<>();")),
	slot.optional("a1l", line("a1", 'signups.add("Ana");')),
	slot.optional("a2l", line("a2", 'signups.add("Raj");')),
	slot.optional("a3l", line("a3", 'signups.add("Mei");')),
)

const sharedMethods = section("shared-methods", {
	transcript: `
		Because List, Set and Queue share the parent \`Collection\`, they also share its methods. That's good news for us. A method we learn once will work on all 3.

		We'll start with \`add\`, which puts an item into the container. Here's an empty List called \`signups\`. We call \`signups.add("Ana")\`, and Ana goes in. We call it again for Raj and again for Mei, and the list grows by one name each time.

		Notice that we never told Java how big the list should be. We kept adding, and it kept making room.
	`,
	code: {
		animation: addLines,
		flow: [
			on("empty").slots({ dl: "shown" }).focus("decl"),
			on('signups.add("Ana")').slots({ a1l: "shown" }).focus("a1"),
			on("Raj").slots({ a2l: "shown" }).focus("a2"),
			on("Mei").slots({ a3l: "shown" }).focus("a3"),
			on("never").focus("decl").bright("()"),
			on("kept").focus.all().sound("success"),
		],
	},
	component: diagram({ a: tree([], "we'll be back"), b: null, c: null }, [
		on("Collection").state({ a: tree(["Collection"]) }),
		on("methods").state({ b: methods([], { ghosts: 1 }) }),
		on("learn").state({ b: methods([], { ghosts: 1, note: "learn once" }) }),
		on("all").state({ a: tree(["List", "Set", "Queue"]), b: methods([], { ghosts: 1, note: "works on all 3" }) }),
		on("add").state({ b: methods(["add"]) }),
		on("empty").state({ a: null, c: signupsRow([], { note: "empty" }) }),
		on("Ana").state({ c: signupsRow(["Ana"]) }),
		on("Raj").state({ c: signupsRow(["Ana", "Raj"]) }),
		on("Mei").state({ c: signupsRow(three) }),
		on("grows").state({ c: signupsRow(three, { tones: { 2: "good" }, note: "+1 each time" }) }),
		on("never").state({ c: signupsRow(three, { note: "no size given" }) }),
		on("kept").state({ c: signupsRow(three, { tones: all(3, "on"), note: "no size given" }) }),
		on("room").state({ c: signupsRow(three, { ghosts: 1, note: "room for more" }) }),
	]),
})

const sizeLines = stack(
	slot.optional("dl", line("decl", "List<String> signups = new ArrayList<>();")),
	line("a1", 'signups.add("Ana");'),
	line("a2", 'signups.add("Raj");'),
	line("a3", 'signups.add("Mei");'),
	slot.optional("a4l", line("a4", 'signups.add("Ana");')),
	slot.optional(
		"sl",
		line("size", ["IO.println(signups.size());", slot.optional("o3", output("3")), slot.optional("o4", output("4"))]),
	),
)
const dup = ["Ana", "Raj", "Mei", "Ana"]
const twiceRow = (opts: ArrOpts = {}) => signupsRow(dup, { tones: { 3: "warn" }, under: { 3: "again" }, ...opts })

const size = section("size", {
	transcript: `
		Next comes \`size()\`, which tells us how many items the container holds right now.

		With Ana, Raj and Mei in our list, \`signups.size()\` returns 3. Then Ana signs up a second time by mistake, so we call \`add("Ana")\` once more. We ask again, and this time \`size()\` returns 4.

		The List counted Ana twice, because a List keeps every item we add. For our class that's a wrong head count, since only 3 students signed up.
	`,
	code: {
		animation: sizeLines,
		base: { dl: "shown" },
		flow: [
			on("signups.size()").slots({ sl: "shown" }).focus("size"),
			on("3").slots({ o3: "shown" }).sound("pop"),
			on('add("Ana")').slots({ a4l: "shown", o3: "hidden" }).focus("a4"),
			on("size()").nth(2).focus("size"),
			on("4").slots({ o4: "shown" }).sound("pop"),
			on("twice").focus("a1", "a4"),
		],
	},
	component: diagram({ b: methods(["add"]), c: signupsRow(three, { ghosts: 1, note: "room for more" }), d: null }, [
		on("size()").state({ b: methods(["add", "size"]) }),
		on("many").state({ c: signupsRow(three, { note: "how many?" }) }),
		on("Ana").state({ c: signupsRow(three, { tones: all(3, "on"), note: "how many?" }) }),
		on("3").state({ c: signupsRow(three, { span: [0, 2], note: "size 3" }) }),
		on("Ana")
			.nth(2)
			.state({ c: signupsRow(three, { ghosts: 1, under: { 3: "Ana" }, span: [0, 2], note: "size 3" }) }),
		on('add("Ana")').state({ c: twiceRow({ span: [0, 2], note: "size 3" }) }),
		on("size()")
			.nth(2)
			.state({ c: twiceRow({ span: [0, 3], note: "size?" }) }),
		on("4").state({ c: twiceRow({ span: [0, 3], note: "size 4" }) }),
		on("twice").state({ c: signupsRow(dup, { tones: { 0: "warn", 3: "warn" }, note: "same person" }) }),
		on("keeps").state({ c: signupsRow(dup, { tones: { 0: "warn", 3: "warn" }, note: "a List keeps repeats" }) }),
		on("wrong").state({ d: vars({ size: 4 }, { tones: { size: "bad" }, note: "wrong head count" }) }),
		on("students").state({
			d: vars({ size: 4, students: 3 }, { tones: { size: "bad", students: "good" }, note: "wrong head count" }),
		}),
	]),
})

const swapLines = stack(
	line("decl", [
		slot("t", { list: "List", set: "Set" }),
		"<String> signups = new ",
		slot("t2", { list: "ArrayList", set: "HashSet" }),
		"<>();",
	]),
	line("a1", 'signups.add("Ana");'),
	line("a2", 'signups.add("Raj");'),
	line("a3", 'signups.add("Mei");'),
	line("a4", 'signups.add("Ana");'),
	line("size", ["IO.println(signups.size());", slot.optional("o4", output("4")), slot.optional("o3", output("3"))]),
)
const headCount = (opts: Parameters<typeof vars>[1] = {}) =>
	vars({ size: 4, students: 3 }, { tones: { size: "bad", students: "good" }, ...opts })
const setRow = (cells: Cells, opts: ArrOpts = {}) => signupsRow(cells, { indices: false, ...opts })
const refusedRow = (opts: ArrOpts = {}) =>
	setRow(three, { ghosts: 1, tones: { 3: "bad" }, crossed: [3], under: { 3: "refused" }, ...opts })

const oneLineSwap = section("one-line-swap", {
	transcript: `
		We already know which container fixes that head count. It's the Set, and switching to it takes 1 line.

		In the first line, \`List\` becomes \`Set\` and \`ArrayList\` becomes \`HashSet\`. A HashSet is the everyday kind of Set, the way an ArrayList is the everyday kind of List. Every other line stays exactly as it was.

		Before I tell you, what do you think \`size()\` returns now?

		It returns 3. The Set refused Ana's second sign-up, so the head count is right again, and we didn't touch any of the other lines.
	`,
	code: {
		animation: swapLines,
		base: { t: "list", t2: "list", o4: "shown" },
		flow: [
			on("line").focus("decl"),
			on("Set").nth(2).slots({ t: "set", o4: "hidden" }).bright("Set").sound("whoosh"),
			on("HashSet").slots({ t2: "set" }).bright("HashSet"),
			on("other").focus("a1", "a2", "a3", "a4", "size"),
			on("size()").focus("size"),
			on("3").slots({ o3: "shown" }).sound("pop"),
			on("touch").focus.all().sound("success"),
		],
	},
	component: diagram(
		{ b: methods(["add", "size"]), c: signupsRow(dup, { tones: { 0: "warn", 3: "warn" } }), d: headCount() },
		[
			on("container").state({ d: vars({ Set: "no repeats" }, { note: "fixes the count?" }) }),
			on("Set").state({ d: vars({ Set: "no repeats" }, { tones: { Set: "good" }, note: "1 line" }) }),
			on("everyday").state({ b: vars({ Set: "HashSet" }, { label: "everyday" }) }),
			on("List")
				.nth(2)
				.state({ b: vars({ List: "ArrayList", Set: "HashSet" }, { label: "everyday" }) }),
			on("stays").state({ c: setRow([], { note: "unchanged lines" }) }),
			on("size()").state({ d: vars({ size: "?" }) }),
			on("3").state({ d: vars({ size: 3 }, { tones: { size: "good" } }) }),
			on("refused").state({ c: refusedRow() }),
			on("right").state({ d: vars({ size: 3, students: 3 }, { tones: { size: "good", students: "good" } }) }),
			on("touch").state({ c: refusedRow({ note: "1 line changed" }) }),
		],
	),
})

const theSet = (opts: ArrOpts = {}) => arr(three, { label: pad("Set", 4), indices: false, ...opts })
const containsLines = stack(
	slot.optional(
		"h1",
		stack(
			line("p1", "IO.println("),
			line("c1", ['    signups.contains("Raj"));', slot.optional("o1", output("true"))]),
		),
	),
	slot.optional(
		"h2",
		stack(
			line("p2", "IO.println("),
			line("c2", ['    signups.contains("Dev"));', slot.optional("o2", output("false"))]),
		),
	),
)

const contains = section("contains", {
	transcript: `
		We have 2 more shared methods to meet, and the first is \`contains\`. It asks whether a particular item is in the container, and it answers \`true\` or \`false\`.

		Raj emails to check that he's signed up. We call \`signups.contains("Raj")\` and get \`true\`. Dev hasn't signed up this time, so \`signups.contains("Dev")\` gives \`false\`.

		It's a yes or no question, and it works the same way on a List as on a Set.
	`,
	code: {
		animation: containsLines,
		flow: [
			on('signups.contains("Raj")').slots({ h1: "shown" }).focus("p1", "c1"),
			on("true").nth(2).slots({ o1: "shown" }).sound("pop"),
			on('signups.contains("Dev")').slots({ h2: "shown" }).focus("p2", "c2"),
			on("false").nth(2).slots({ o2: "shown" }).sound("pop"),
			on("List").focus.all().sound("success"),
		],
	},
	component: diagram({ b: methods(["add", "size"]), c: theSet(), d: null }, [
		on("contains").state({ b: methods(["add", "size", "contains"]) }),
		on("whether").state({ c: theSet({ note: "in here?" }) }),
		on("answers").state({ c: theSet({ note: "in here? true or false" }) }),
		on("Raj").state({ c: theSet({ note: "Raj in here?" }) }),
		on("true")
			.nth(2)
			.state({ c: theSet({ tones: { 1: "good" }, note: "Raj: yes" }) }),
		on("hasn't").state({ c: theSet({ ghosts: 1, under: { 3: "Dev" }, note: "Dev in here?" }) }),
		on("false")
			.nth(2)
			.state({ c: theSet({ ghosts: 1, tones: { 3: "bad" }, crossed: [3], under: { 3: "Dev" }, note: "Dev: no" }) }),
		on("question").state({ c: theSet({ note: "yes or no" }) }),
		on("List").state({ d: arr(three, { label: pad("List", 4), indices: false, note: "same answers" }) }),
	]),
})

const removeLines = stack(
	slot.optional("rl", line("rm", 'signups.remove("Raj");')),
	slot.optional("sl", line("size", ["IO.println(signups.size());", slot.optional("o2", output("2"))])),
)
const four_ = ["add", "size", "contains", "remove"]

const remove = section("remove", {
	transcript: `
		The last shared method is \`remove\`, which takes an item out.

		Raj finds out he's busy that week and drops the class. We call \`signups.remove("Raj")\`, and he's gone. If we ask for \`size()\` again, it returns 2, with Ana and Mei still in.

		That's \`add\`, \`size\`, \`contains\` and \`remove\`, and all 4 came from \`Collection\`. So when we get to Queue, you'll already know how to use them there.
	`,
	code: {
		animation: removeLines,
		flow: [
			on('signups.remove("Raj")').slots({ rl: "shown" }).focus("rm"),
			on("size()").slots({ sl: "shown" }).focus("size"),
			on("2").slots({ o2: "shown" }).sound("pop"),
			on("Queue").focus.all().sound("success"),
		],
	},
	component: diagram({ b: methods(["add", "size", "contains"]), c: theSet() }, [
		on("remove").state({ b: methods(four_) }),
		on("busy").state({ c: theSet({ tones: { 1: "warn" }, under: { 1: "can't come" } }) }),
		on('signups.remove("Raj")').state({ c: theSet({ tones: { 1: "bad" }, crossed: [1], under: { 1: "can't come" } }) }),
		on("gone").state({ c: arr(["Ana", "Mei"], { label: pad("Set", 4), indices: false }) }),
		on("2").state({ c: arr(["Ana", "Mei"], { label: pad("Set", 4), indices: false, tones: all(2, "good") }) }),
		on("add").state({ b: methods(four_, { tones: all(4, "on") }) }),
		on("Collection").state({ b: tree(["Collection"], "add, size, contains, remove") }),
		on("Queue").state({ b: tree(["Collection", "Queue"], "Queue gets all 4") }),
	]),
})

// ---------------------------------------------------------------------------
// How fast?
// ---------------------------------------------------------------------------

const big = (note: string, opts: ArrOpts = {}) =>
	arr(["Ana", "Raj", "…", "Mei"], { label: "list", indices: false, note, ...opts })
const walked = (at: number) =>
	big("10,000 names", {
		ptr: { check: at },
		trail: { check: Array.from({ length: at }, (_, i) => i) },
		tones: { ...Object.fromEntries(Array.from({ length: at }, (_, i) => [i, "dim" as const])), [at]: "on" },
	})
const found = (note: string, opts: ArrOpts = {}) =>
	big(note, { tones: { 0: "dim", 1: "dim", 2: "dim", 3: "good" }, ...opts })
const checks = (n: number | string, opts: Parameters<typeof vars>[1] = {}) => vars({ checks: n }, opts)
const listContains = stack(
	slot.optional(
		"ll",
		stack(line("p", "IO.println("), line("lc", ['    list.contains("Mei"));', slot.optional("o", output("true"))])),
	),
)

const howFast = section("how-fast", {
	transcript: `
		Those shared methods have the same names on every container, but they don't all take the same time.

		To see the difference we need a bigger class. Ours goes online, and 10,000 people sign up. Mei wants to know if she's on the list, so we call \`contains("Mei")\` on an ArrayList.

		An ArrayList has only one way to find out. It checks the first name, then the second, and keeps going down the row. If Mei was the last to sign up, that's 10,000 checks before we get our answer.
	`,
	code: {
		animation: listContains,
		flow: [
			on('contains("Mei")').slots({ ll: "shown" }).focus("p", "lc"),
			on("answer").slots({ o: "shown" }).sound("success"),
		],
	},
	component: diagram({ a: null, b: vars({ list: "contains", set: "contains" }, { label: "same name" }) }, [
		on("time").state({ b: vars({ list: "?", set: "?" }, { label: "same time?" }) }),
		on("bigger").state({ a: arr(four, { label: "list", indices: false }) }),
		on("10,000").state({ a: big("10,000 names") }),
		on("Mei").state({ a: big("10,000 names", { tones: { 3: "pick" }, under: { 3: "Mei?" } }) }),
		on("ArrayList").state({ b: checks(0) }),
		on("checks").state({ a: walked(0), b: checks(1) }),
		on("second").state({ a: walked(1), b: checks(2) }),
		on("row").state({ a: walked(2), b: checks(3) }),
		on("last").state({ a: found("10,000 names", { ptr: { check: 3 } }) }),
		on("10,000")
			.nth(2)
			.state({ b: checks("10,000", { tones: { checks: "bad" } }) }),
	]),
})

const tenK = found("10,000 names", { ptr: { check: 3 } })
const cost = (pairs: [string, string][], note?: string) => kv(pairs, { label: "names", ...(note ? { note } : {}) })
const tenRow: [string, string] = ["10,000", "10,000 checks"]
const twentyRow: [string, string] = ["20,000", "20,000 checks"]

const bigO = section("big-o", {
	transcript: `
		Look at what that search costs as the class gets bigger. With 10,000 names, Mei might be last, and that's 10,000 checks. With 20,000 names, it's 20,000. The work grows in step with the number of names.

		Programmers have a short way to write this. They call the number of items \`n\`, and they write the speed as \`O(n)\`, which we read as "O of n".

		This way of describing speed is called **Big O**. It doesn't count seconds. It tells us how the work grows when the data grows.
	`,
	component: diagram({ a: tenK, b: checks("10,000", { tones: { checks: "bad" } }), c: null }, [
		on("costs").state({ b: checks("10,000", { tones: { checks: "bad" }, note: "the cost" }) }),
		on("last").state({ a: found("10,000 names", { ptr: { check: 3 }, under: { 3: "last" } }) }),
		on("checks").state({ b: cost([tenRow]) }),
		on("20,000").state({ a: found("20,000 names", { under: { 3: "last" } }) }),
		on("20,000")
			.nth(2)
			.state({ b: cost([tenRow, twentyRow]) }),
		on("grows").state({ b: cost([tenRow, twentyRow], "grows in step") }),
		on("short").state({ a: found("n = ?") }),
		on("n").state({ a: found("n = number of items") }),
		on("O(n)").state({ c: vars({ speed: "O(n)" }) }),
		on("read").state({ c: vars({ speed: "O(n)" }, { note: '"O of n"' }) }),
		on("Big")
			.nth(2)
			.state({ c: vars({ "Big O": "O(n)" }, { note: '"O of n"' }) }),
		on("seconds").state({ c: vars({ "Big O": "O(n)" }, { note: "not seconds" }) }),
		on("grows")
			.nth(2)
			.state({ c: vars({ "Big O": "O(n)" }, { note: "how work grows" }) }),
		on("data").state({ b: cost([tenRow, twentyRow], "more data, more work") }),
	]),
})

const slots8 = [null, null, null, null, null, null, null, null]
const meiAt7 = [null, null, null, null, null, null, null, "Mei"]
const hashSet = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "HashSet", ...opts })
const listGone = big("O(n)", { tones: all(4, "dim") })
const setContains = stack(
	slot.optional(
		"sl",
		stack(line("p", "IO.println("), line("sc", ['    set.contains("Mei"));', slot.optional("o", output("true"))])),
	),
)

const hashLookup = section("hash-lookup", {
	transcript: `
		Now we ask the same question of a HashSet, and it doesn't search at all.

		When we add Mei, the HashSet turns her name into a number, called a **hash**, and uses that number to decide where to store her.

		Later, when we call \`contains("Mei")\`, it works out the same number again and looks in that 1 place. It never walks down a row.
	`,
	code: {
		animation: setContains,
		flow: [
			on('contains("Mei")').slots({ sl: "shown" }).focus("p", "sc"),
			on("place").slots({ o: "shown" }).sound("pop"),
		],
	},
	component: diagram({ a: found("O(n)"), b: null, c: null }, [
		on("HashSet").state({ b: hashSet(slots8) }),
		on("search").state({ b: hashSet(slots8, { note: "no search?" }) }),
		on("Mei").state({ c: flow(["Mei"], { active: 0 }) }),
		on("turns").state({ c: flow(["Mei", "hash"], { active: 1 }) }),
		on("number").state({ c: flow(["Mei", "hash", "7"], { active: 2 }) }),
		on("hash")
			.nth(3)
			.state({ c: flow(["Mei", "hash", "7"], { active: 2, note: "7 is its hash" }) }),
		on("store").state({ b: hashSet(meiAt7, { tones: { 7: "good" } }) }),
		on('contains("Mei")').state({ b: hashSet(meiAt7), c: flow(["Mei"], { active: 0 }) }),
		on("same")
			.nth(2)
			.state({ c: flow(["Mei", "hash", "7"], { active: 2, note: "same number" }) }),
		on("looks").state({ b: hashSet(meiAt7, { tones: { 7: "on" }, ptr: { look: 7 } }) }),
		on("place").state({ b: hashSet(meiAt7, { tones: { 7: "good" }, ptr: { look: 7 } }) }),
		on("walks").state({ a: listGone }),
	]),
})

const lit7 = (opts: ArrOpts = {}) => hashSet(meiAt7, { tones: { 7: "good" }, ptr: { look: 7 }, ...opts })
const oneCheck = (note?: string) => checks(1, { tones: { checks: "good" }, ...(note ? { note } : {}) })

const hashConstant = section("hash-constant", {
	transcript: `
		How many checks did that take? Just 1. It's 1 check with 10 names, and still 1 check with 10,000. Work that doesn't grow with the data is written \`O(1)\`.

		To be exact, \`contains\` on a HashSet is \`O(1)\` on average. That's because, once in a while, 2 names land in the same place, and then it takes an extra look. That's rare, so it hardly changes the speed.
	`,
	component: diagram({ a: listGone, b: lit7(), c: flow(["Mei", "hash", "7"], { active: 2 }) }, [
		on("checks").state({ c: checks("?") }),
		on("1").state({ c: oneCheck() }),
		on("10").state({ b: lit7({ note: "10 names" }) }),
		on("10,000").state({ b: lit7({ note: "10,000 names" }), c: oneCheck("still 1") }),
		on("O(1)").state({ c: oneCheck("O(1)") }),
		on("average").state({ c: oneCheck("O(1) on average") }),
		on("land").state({ b: hashSet(meiAt7, { tones: { 7: "warn" }, ptr: { look: 7 }, under: { 7: "+ Bo" } }) }),
		on("extra").state({
			b: hashSet(meiAt7, { tones: { 7: "warn" }, ptr: { "look ×2": 7 }, under: { 7: "+ Bo" }, note: "extra look" }),
			c: checks(2, { note: "now and then" }),
		}),
		on("rare").state({ b: lit7(), c: oneCheck("O(1) on average") }),
		on("hardly").state({ c: oneCheck("still O(1)") }),
	]),
})

export default chapter(
	"collections-ii",
	"Data Structures Overview",
	[
		group("collections-ii-situations", "Which Container Fits?", [
			storing,
			fixedCount,
			growing,
			noRepeats,
			firstCome,
			lookUp,
			theFamily,
		]),
		group("collections-ii-methods", "Shared Methods", [sharedMethods, size, oneLineSwap, contains, remove]),
		group("collections-ii-speed", "How Fast?", [howFast, bigO, hashLookup, hashConstant]),
	],
	{
		description:
			"What a data structure is, which container fits which situation, the Collections framework family tree, the methods every collection shares, and Big O.",
		order: 80,
	},
)

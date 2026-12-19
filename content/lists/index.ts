import {
	arr,
	chapter,
	compare,
	diagram,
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
	vars,
} from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

/** Right-aligned row labels of equal length keep the cells of stacked rows lined up */
const pad = (label: string, width: number) => "\u00a0".repeat(Math.max(0, width - label.length)) + label

type ArrOpts = NonNullable<Parameters<typeof arr>[1]>
type VarsOpts = NonNullable<Parameters<typeof vars>[1]>
type Cells = Parameters<typeof arr>[0]
type Tone = NonNullable<ArrOpts["tones"]>[string]
const all = (n: number, tone: Tone) => Object.fromEntries(Array.from({ length: n }, (_, i) => [i, tone]))

// ---------------------------------------------------------------------------
// ArrayList up close
// ---------------------------------------------------------------------------

const abc = ["Ana", "Raj", "Mei"]
const abo = ["Ana", "Bo", "Mei"]
const signups = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "signups", ...opts })

const arraylistBasics = section("arraylist-basics", {
	transcript: `
		A HashSet can tell us that Mei signed up, but it can't tell us who signed up first. It keeps no positions at all.

		A List does. Every item in a List has a numbered position, called its **index**, and the counting starts at 0.

		Back in our small class, Ana, Raj and Mei signed up in that order. That puts Ana at index 0, Raj at index 1 and Mei at index 2. To read a name by its position, we call \`get\`. Who do you expect from \`signups.get(1)\`?

		It's Raj. The first student is at index 0, so index 1 holds the second.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("decl", "List<String> signups = new ArrayList<>();")),
			slot.optional("a1l", line("add1", 'signups.add("Ana");')),
			slot.optional("a23", stack(line("add2", 'signups.add("Raj");'), line("add3", 'signups.add("Mei");'))),
			slot.optional("gl", line("get", ["IO.println(signups.get(1));", slot.optional("o1", output("Raj"))])),
		),
		flow: [
			on("small").slots({ dl: "shown" }).focus("decl"),
			on("Ana").slots({ a1l: "shown" }).focus("add1"),
			on("Mei").nth(2).slots({ a23: "shown" }).focus("add2", "add3"),
			on("get").slots({ gl: "shown" }).focus("get"),
			on("Raj").nth(3).slots({ o1: "shown" }).sound("pop"),
		],
	},
	component: diagram({ a: arr([null, "Raj", null, "Mei", "Ana"], { label: "HashSet", indices: false }), b: null }, [
		on("first").state({
			a: arr([null, "Raj", null, "Mei", "Ana"], { label: "HashSet", indices: false, note: "who was first?" }),
		}),
		on("positions").state({
			a: arr([null, "Raj", null, "Mei", "Ana"], { label: "HashSet", indices: false, note: "no positions" }),
		}),
		on("List").state({ a: null, b: arr([null, null, null], { label: "List", indices: false }) }),
		on("numbered").state({ b: arr([null, null, null], { label: "List" }) }),
		on("index").state({ b: arr([null, null, null], { label: "List", note: "index" }) }),
		on("0").state({ b: arr([null, null, null], { label: "List", tones: { 0: "on" }, note: "index starts at 0" }) }),
		on("Ana").state({ b: signups(["Ana", null, null]) }),
		on("Mei")
			.nth(2)
			.state({ b: signups(abc) }),
		on("0")
			.nth(2)
			.state({ b: signups(abc, { tones: { 0: "on" } }) }),
		on("1").state({ b: signups(abc, { tones: { 1: "on" } }) }),
		on("2").state({ b: signups(abc, { tones: { 2: "on" } }) }),
		on("signups.get(1)").state({ b: signups(abc, { note: "get(1) → ?" }) }),
		on("Raj")
			.nth(3)
			.state({ b: signups(abc, { tones: { 1: "good" }, note: "get(1) → Raj" }) }),
		on("first")
			.nth(2)
			.state({ b: signups(abc, { tones: { 1: "good" }, under: { 0: "1st", 1: "2nd" } }) }),
	]),
})

const gotRaj = signups(abc, { tones: { 1: "good" }, under: { 0: "1st", 1: "2nd" } })
const newCard = arr(["Bo"], { label: "new", indices: false })

const arraylistSet = section("arraylist-set", {
	transcript: `
		We can read a position with \`get\`. We can also replace what's there.

		Raj drops out of the class, and Bo takes his place. We don't want to remove Raj and move everyone else around. We want Bo in the same spot.

		That's the job of a List method called \`set\`. The name is a coincidence, and it has nothing to do with the Set container. We call \`signups.set(1, "Bo")\`, giving it the index first and the new name second. The list now reads Ana, Bo, Mei. It still has 3 names, and nobody else moved.
	`,
	code: {
		animation: stack(
			line("get", ["IO.println(signups.get(1));", slot.optional("o1", output("Raj"))]),
			slot.optional("sl", line("set", 'signups.set(1, "Bo");')),
		),
		base: { o1: "shown" },
		flow: [
			on("get").focus("get"),
			on('signups.set(1, "Bo")').slots({ sl: "shown" }).focus("set"),
			on("index").focus("set").bright("1", { after: "set" }),
			on("new").focus("set").bright('"Bo"'),
		],
	},
	component: diagram({ a: null, b: gotRaj, c: null }, [
		on("replace").state({ b: signups(abc, { tones: { 1: "on" }, note: "replace?" }) }),
		on("drops").state({ b: signups(abc, { tones: { 1: "bad" }, under: { 1: "dropped out" } }) }),
		on("Bo").state({ a: newCard }),
		on("remove").state({ b: signups(abc, { tones: { 1: "bad" }, under: { 1: "dropped out" }, note: "no shuffling" }) }),
		on("same").state({ b: signups(abc, { tones: { 1: "bad" }, ptr: { Bo: 1 }, under: { 1: "dropped out" } }) }),
		on("set").state({ c: vars({ "set()": "a List method" }) }),
		on("coincidence").state({ c: vars({ "set()": "a List method" }, { note: "same name by chance" }) }),
		on("Set")
			.nth(2)
			.state({ c: compare("Set: the container", "set(): a List method") }),
		on("index").state({ c: vars({ index: 1 }) }),
		on("new").state({ c: vars({ index: 1, "new name": '"Bo"' }) }),
		on("reads").state({ a: null, b: signups(abo, { tones: { 1: "good" } }) }),
		on("3").state({ b: signups(abo, { tones: { 1: "good" }, note: "size 3" }) }),
		on("moved").state({
			b: signups(abo, { tones: { 1: "good" }, under: { 0: "didn't move", 2: "didn't move" }, note: "size 3" }),
		}),
	]),
})

const millionCells = ["Ana", "Bo", "…", "Kim", "…"]
const million = (opts: ArrOpts = {}) =>
	signups(millionCells, { indices: false, under: { 0: "0", 1: "1", 3: "900,000" }, ...opts })

const arraylistJump = section("arraylist-jump", {
	transcript: `
		There's a reason \`get\` and \`set\` feel instant. An ArrayList keeps its names in an array inside, with one name after the next and no gaps.

		Because of that, Java never has to search for index 1. It can work out where that position is and go straight there.

		The same is true for index 900,000 in a list of 1,000,000 names. The work doesn't grow with the list, so \`get\` and \`set\` are both \`O(1)\`.
	`,
	code: {
		animation: stack(line("get", "IO.println(signups.get(1));"), line("set", 'signups.set(1, "Bo");')),
		flow: [on("get").focus("get"), on("set").focus("set"), on("O(1)").focus.all().sound("success")],
	},
	component: diagram({ b: signups(abo), c: null }, [
		on("inside").state({ b: signups(abo, { note: "array inside" }) }),
		on("gaps").state({ b: signups(abo, { note: "array inside, no gaps" }) }),
		on("search").state({ b: signups(abo, { tones: { 0: "dim" }, ptr: { search: 0 }, note: "search?" }) }),
		on("work").state({ b: signups(abo, { note: "work out where 1 is" }) }),
		on("straight").state({ b: signups(abo, { tones: { 1: "on" }, ptr: { jump: 1 } }) }),
		on("900,000").state({ b: million({ tones: { 3: "on" }, ptr: { jump: 3 } }) }),
		on("1,000,000").state({ b: million({ tones: { 3: "on" }, ptr: { jump: 3 }, note: "1,000,000 names" }) }),
		on("grow").state({ b: million({ tones: { 3: "on" }, ptr: { jump: 3 }, note: "same work" }) }),
		on("O(1)").state({ c: vars({ get: "O(1)", set: "O(1)" }) }),
	]),
})

const quiz = [9, 7, 1, 9]
const who = { 0: "Mei", 1: "Bo", 3: "Ana" }
const marks = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "marks", ...opts })
const typo = (opts: ArrOpts = {}) => marks(quiz, { tones: { 2: "warn" }, under: { ...who, 2: "typo" }, ...opts })
const marksDecl = stack(
	line("decl", "List<Integer> marks = new ArrayList<>("),
	line("decl2", "    List.of(9, 7, 1, 9));"),
)

const arraylistRemove = section("arraylist-remove", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Removing from a list has a trap in it, and you may remember it from earlier in the course.

		Our class takes a quiz, and we type the marks into a list of numbers. We type 9, 7, 1 and 9. But only 3 students took the quiz, and that 1 is a typo.

		To get rid of it, we call \`marks.remove(1)\`. What do you think is left?

		We get 9, 1, 9. The typo is still there, and the 7, which was a real mark, is gone.
	`,
	code: {
		animation: stack(
			slot.optional("dl", marksDecl),
			slot.optional("rl", line("rm", "marks.remove(1);")),
			slot.optional("pl", line("print", ["IO.println(marks);", output("[9, 1, 9]")])),
		),
		flow: [
			on("9").slots({ dl: "shown" }).focus("decl", "decl2"),
			on("marks.remove(1)").slots({ rl: "shown" }).focus("rm"),
			on("get").nth(2).slots({ pl: "shown" }).focus("rm", "print").sound("derp"),
		],
	},
	component: diagram({ b: signups(abo, { tones: { 1: "good" } }), c: null }, [
		on("trap").state({ b: signups(abo, { tones: all(3, "warn"), note: "remove: a trap" }) }),
		on("remember").state({ b: signups(abo, { tones: all(3, "warn"), note: "seen it before?" }) }),
		on("quiz").state({ b: marks([null, null, null, null], { note: "quiz, out of 10" }) }),
		on("marks").state({ b: marks([null, null, null, null], { note: "List<Integer> marks" }) }),
		on("9").state({ b: marks([9, null, null, null]) }),
		on("1").state({ b: marks([9, 7, 1, null]) }),
		on("9")
			.nth(2)
			.state({ b: marks(quiz) }),
		on("students").state({ b: marks(quiz, { under: who }) }),
		on("typo").state({ b: typo() }),
		on("left").state({ b: typo({ note: "what's left?" }) }),
		on("get")
			.nth(2)
			.state({ b: marks([9, 1, 9], { tones: { 1: "warn" }, under: { 0: "Mei", 1: "typo", 2: "Ana" } }) }),
		on("typo")
			.nth(2)
			.state({ b: marks([9, 1, 9], { tones: { 1: "bad" }, under: { 0: "Mei", 1: "typo", 2: "Ana" } }) }),
		on("7")
			.nth(2)
			.state({ c: arr([7], { label: "gone", indices: false, tones: { 0: "bad" }, under: { 0: "Bo" } }) }),
		on("gone").state({
			c: arr([7], { label: "gone", indices: false, tones: { 0: "bad" }, under: { 0: "Bo" }, note: "a real mark" }),
		}),
	]),
})

const removeByValue = section("remove-by-value", {
	since: { version: 9, feature: "List.of", note: "List.of: Java 9" },
	transcript: `
		What went wrong? When \`remove\` gets a plain number, it reads that number as an index. So \`remove(1)\` took out whatever was at index 1, and that was the 7.

		We wanted the other meaning, which is to remove the mark whose value is 1. To ask for that, we hand \`remove\` an object instead of a plain number, by writing \`marks.remove(Integer.valueOf(1))\`.

		Now Java looks for the value 1 and takes it out, which leaves 9, 7, 9. Those are the 3 real marks.
	`,
	code: {
		animation: stack(
			marksDecl,
			line("rm", ["marks.remove(", slot("call", { idx: "1", val: "Integer.valueOf(1)" }), ");"]),
			slot.optional("pl", line("print", ["IO.println(marks);", output("[9, 7, 9]")])),
		),
		base: { call: "idx" },
		flow: [
			on("remove").focus("rm"),
			on("plain").focus("rm").bright("(1)"),
			on("marks.remove(Integer.valueOf(1))").slots({ call: "val" }).focus("rm").sound("whoosh"),
			on("leaves").slots({ pl: "shown" }).focus("rm", "print").sound("pop"),
		],
	},
	component: diagram({ b: marks([9, 1, 9], { tones: { 1: "bad" }, under: { 0: "Mei", 1: "typo", 2: "Ana" } }) }, [
		on("wrong").state({ b: typo() }),
		on("index").state({ b: typo({ tones: { 1: "on", 2: "warn" }, ptr: { "index 1": 1 } }) }),
		on("took").state({ b: typo({ tones: { 1: "warn", 2: "warn" }, ptr: { "index 1": 1 } }) }),
		on("7").state({ b: typo({ tones: { 1: "bad", 2: "warn" }, ptr: { "index 1": 1 } }) }),
		on("meaning").state({ b: typo({ note: "the other meaning?" }) }),
		on("value").state({ b: typo({ tones: { 2: "pick" }, under: { ...who, 2: "this one" } }) }),
		on("object").state({
			b: typo({ tones: { 2: "pick" }, under: { ...who, 2: "this one" }, note: "an object means the value" }),
		}),
		on("looks").state({ b: typo({ tones: { 2: "on" }, ptr: { "value 1": 2 } }) }),
		on("takes").state({ b: marks([9, 7, null, 9], { tones: { 2: "bad" }, under: who }) }),
		on("leaves").state({ b: marks([9, 7, 9], { tones: { 2: "on" }, under: { 0: "Mei", 1: "Bo", 2: "Ana" } }) }),
		on("real").state({ b: marks([9, 7, 9], { tones: all(3, "good"), under: { 0: "Mei", 1: "Bo", 2: "Ana" } }) }),
	]),
})

const strip = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "marks", indices: false, ...opts })
const thousand = { 0: "#1", 3: "#1,000" }
const slides = (n: number | string, opts: VarsOpts = {}) => vars({ slides: n }, opts)

const removeShift = section("remove-shift", {
	transcript: `
		Both kinds of \`remove\` leave a gap in the list, and an ArrayList doesn't allow gaps. Every mark after the gap slides 1 place to the left to close it.

		When we removed the typo, only the last 9 had to slide. With 1,000 marks, removing the first one makes the other 999 slide.

		So the cost of \`remove\` depends on how many items come after it. Near the front of the list that's nearly all of them, which makes \`remove\` \`O(n)\`. Removing the last item is the exception, because nothing has to move.
	`,
	component: diagram({ b: marks([9, 7, 9], { tones: all(3, "good") }), c: null }, [
		on("gap").state({ b: marks([9, 7, null, 9], { tones: { 2: "bad" } }) }),
		on("gaps").state({ b: marks([9, 7, null, 9], { tones: { 2: "bad" }, note: "no gaps allowed" }) }),
		on("slides").state({ b: marks([9, 7, 9], { tones: { 2: "on" }, under: { 2: "← slid" } }) }),
		on("close").state({ b: marks([9, 7, 9], { tones: { 2: "on" }, under: { 2: "← slid" }, note: "gap closed" }) }),
		on("last").state({ c: slides(1) }),
		on("1,000").state({ b: strip([9, 7, "…", 8], { under: thousand, note: "1,000 marks" }), c: slides(0) }),
		on("first").state({ b: strip([9, 7, "…", 8], { tones: { 0: "bad" }, crossed: [0], under: thousand }) }),
		on("999").state({ b: strip([7, "…", 8], { tones: all(3, "on"), note: "all slid left" }), c: slides(999) }),
		on("depends").state({ c: slides(999, { note: "cost = items after it" }) }),
		on("front").state({ c: slides(999, { note: "front: nearly all" }) }),
		on("nearly").state({ b: strip([7, "…", 8], { tones: all(3, "on"), note: "nearly all slide" }) }),
		on("O(n)")
			.nth(2)
			.state({ b: strip([7, "…", 8], { note: "remove: O(n)" }) }),
		on("last")
			.nth(2)
			.state({ b: strip([9, 7, "…", 8], { tones: { 3: "bad" }, crossed: [3], under: thousand }), c: slides(0) }),
		on("nothing").state({ c: slides(0, { note: "nothing moves" }) }),
	]),
})

const empty4 = [null, null, null, null]
const names4 = ["Ana", "Bo", "Mei", "Dev"]
const inside = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("inside", 6), ...opts })
const bigger = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("new", 6), ...opts })
const counts = (size: number | string, capacity: number, opts: VarsOpts = {}) => vars({ size, capacity }, opts)

const arraylistInside = section("arraylist-inside", {
	transcript: `
		Those marks slid because an ArrayList keeps its items in an array inside. That raises a puzzle. An array can't grow, and yet an ArrayList does.

		Before we solve that, we need one new word. Back to our sign-up list, which we make this time with \`new ArrayList<>(4)\`. The 4 asks for an inner array with 4 slots, and that number of slots is called the **capacity**.

		Nobody has signed up yet. What does \`size()\` return?

		It returns 0, not 4. Size counts the names we've added, and capacity counts the slots available to hold them.
	`,
	code: {
		animation: stack(
			slot.optional("dl", line("decl", "List<String> signups = new ArrayList<>(4);")),
			slot.optional("zl", line("size", ["IO.println(signups.size());", slot.optional("o1", output("0"))])),
		),
		flow: [
			on("new ArrayList<>(4)").slots({ dl: "shown" }).focus("decl"),
			on("4").focus("decl").bright("4"),
			on("size()").slots({ zl: "shown" }).focus("size"),
			on("0").slots({ o1: "shown" }).sound("pop"),
		],
	},
	component: diagram({ b: marks([9, 7, 9]), c: null, d: null }, [
		on("keeps").state({ b: marks([9, 7, 9], { note: "ArrayList" }) }),
		on("inside").state({ b: marks([9, 7, 9], { note: "array inside" }) }),
		on("grow").state({
			c: arr(abc, { label: "array", ghosts: 1, tones: { 3: "bad" }, crossed: [3], under: { 3: "Dev" } }),
		}),
		on("does").state({
			c: arr(abc, {
				label: "array",
				ghosts: 1,
				tones: { 3: "bad" },
				crossed: [3],
				under: { 3: "Dev" },
				note: "ArrayList grows?",
			}),
		}),
		on("word").state({ b: null, c: vars({ "how does it grow?": "next" }) }),
		on("sign-up").state({ b: signups([], { indices: false, note: "sign-ups" }) }),
		on("slots").state({ b: inside(empty4) }),
		on("capacity").state({ d: vars({ capacity: 4 }) }),
		on("size()").state({ d: counts("?", 4) }),
		on("0").state({ d: counts(0, 4, { tones: { size: "good" } }) }),
		on("names").state({ d: counts(0, 4, { note: "size: names" }) }),
		on("slots")
			.nth(3)
			.state({ d: counts(0, 4, { note: "size: names, capacity: slots" }) }),
	]),
})

const grown = (opts: ArrOpts = {}) => bigger([...names4, "Cy", null], { tones: { 4: "good" }, ...opts })

const arraylistGrowth = section("arraylist-growth", {
	transcript: `
		Now the sign-ups arrive. Ana, Bo, Mei and Dev take the 4 slots, so size and capacity are both 4. Then Cy signs up, and there's no free slot.

		Here's how an ArrayList gets out of that. It makes a new inner array about 1.5 times bigger, which gives 6 slots. It copies the 4 names across, and then it adds Cy.

		Copying every name is \`O(n)\` work, but it happens rarely. Nearly every \`add\` drops into a slot that's already free, so we call \`add\` \`O(1)\` on average.
	`,
	code: {
		animation: stack(
			line("decl", "List<String> signups = new ArrayList<>(4);"),
			slot.optional("a12", stack(line("a1", 'signups.add("Ana");'), line("a2", 'signups.add("Bo");'))),
			slot.optional("a34", stack(line("a3", 'signups.add("Mei");'), line("a4", 'signups.add("Dev");'))),
			slot.optional("fold", line("added", "// Ana, Bo, Mei and Dev added")),
			slot.optional("a5l", line("a5", 'signups.add("Cy");')),
		),
		flow: [
			on("Bo").slots({ a12: "shown" }).focus("a1", "a2"),
			on("Dev").slots({ a34: "shown" }).focus("a3", "a4"),
			on("Cy").slots({ a5l: "shown" }).focus("a5"),
			// The new inner array needs the room: the 4 earlier adds fold into 1 line
			on("new").slots({ a12: "hidden", a34: "hidden", fold: "shown" }).focus("a5"),
			on("O(1)").focus("added", "a5").sound("success"),
		],
	},
	component: diagram({ b: inside(empty4), d: counts(0, 4), e: null }, [
		on("arrive").state({ b: inside(empty4, { note: "arriving" }) }),
		on("Bo").state({ b: inside(["Ana", "Bo", null, null]), d: counts(2, 4) }),
		on("Dev").state({ b: inside(names4), d: counts(4, 4) }),
		on("both").state({ d: counts(4, 4, { tones: { size: "warn", capacity: "warn" }, note: "full" }) }),
		on("Cy").state({ b: inside(names4, { ghosts: 1, tones: { 4: "bad" }, under: { 4: "Cy" } }) }),
		on("slot")
			.nth(2)
			.state({
				b: inside(names4, {
					ghosts: 1,
					tones: { ...all(4, "warn"), 4: "bad" },
					under: { 4: "Cy" },
					note: "no free slot",
				}),
			}),
		on("new").state({ e: bigger([null, null, null, null, null, null]) }),
		on("1.5").state({ e: bigger([null, null, null, null, null, null], { note: "4 × 1.5 = 6" }) }),
		on("copies").state({
			b: inside(names4, { tones: all(4, "dim") }),
			e: bigger([...names4, null, null], { tones: all(4, "good") }),
		}),
		on("Cy")
			.nth(2)
			.state({ b: null, d: counts(5, 6, { prev: { size: 4, capacity: 4 } }), e: grown() }),
		on("O(n)").state({ e: grown({ note: "copy: O(n)" }) }),
		on("rarely").state({ e: grown({ note: "only when full" }) }),
		on("drops").state({ e: grown({ note: "most adds: a free slot" }) }),
		on("free")
			.nth(2)
			.state({ e: grown({ tones: { 4: "good", 5: "on" }, under: { 5: "free" } }) }),
		on("O(1)").state({ d: counts(5, 6, { note: "add: O(1) average" }) }),
	]),
})

// ---------------------------------------------------------------------------
// Sorting
// ---------------------------------------------------------------------------

const five = ["Ana", "Bo", "Mei", "Dev", "Cy"]
const abcde = ["Ana", "Bo", "Cy", "Dev", "Mei"]
const people = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "signups", indices: false, ...opts })

const listSorting = section("list-sorting", {
	transcript: `
		A list keeps its items in the order they arrived. That's often not the order we want to read them in. Putting items into a chosen order, like A to Z or smallest to largest, is called **sorting**.

		We'll sort our quiz marks, 9, 7 and 9, so the lowest comes first. It takes a single call, \`Collections.sort(marks)\`, and the list becomes 7, 9, 9.

		We never told Java what "lowest" means, and we didn't have to. Numbers come with a **natural order**, smallest first, and \`sort\` uses it.
	`,
	code: {
		animation: stack(
			slot.optional("sl", line("sort", "Collections.sort(marks);")),
			slot.optional("pl", line("p1", ["IO.println(marks);", output("[7, 9, 9]")])),
		),
		flow: [
			on("Collections.sort(marks)").slots({ sl: "shown" }).focus("sort"),
			on("7").nth(2).slots({ pl: "shown" }).focus("sort", "p1").sound("pop"),
			on("never").focus("sort").bright("(marks)"),
			on("sort").nth(3).focus("sort").sound("success"),
		],
	},
	component: diagram({ a: people(five), b: null }, [
		on("arrived").state({ a: people(five, { note: "order they arrived" }) }),
		on("want").state({ a: people(five, { note: "A to Z?" }) }),
		on("chosen").state({ a: people(abcde, { note: "A to Z" }) }),
		on("sorting").state({ a: people(abcde, { note: "sorting" }) }),
		on("quiz").state({ a: null, b: marks([9, 7, 9]) }),
		on("lowest").state({ b: marks([9, 7, 9], { tones: { 1: "on" }, under: { 1: "lowest" } }) }),
		on("7")
			.nth(2)
			.state({ b: marks([7, 9, 9], { tones: { 0: "good" } }) }),
		on("never").state({ b: marks([7, 9, 9], { note: "no rule given" }) }),
		on("Numbers").state({ b: marks([7, 9, 9], { note: "numbers have an order" }) }),
		on("natural").state({ b: marks([7, 9, 9], { note: "natural order: smallest first" }) }),
	]),
})

const view = (opts: ArrOpts = {}) => arr([9, 9, 7], { label: pad("view", 5), indices: false, ...opts })
const mk = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("marks", 5), ...opts })

const listReversed = section("list-reversed", {
	since: { version: 21, feature: "List.reversed", note: "Sequenced collections: Java 21" },
	transcript: `
		Sometimes we want the opposite, with the highest mark first. Since Java 21, every List has a method for that, called \`reversed()\`.

		It gives us the same list read from the other end, so \`marks.reversed()\` shows 9, 9, 7.

		Nothing is copied, and \`marks\` itself still reads 7, 9, 9. The reversed list is another way of looking at the same marks.

		That's handy for a results list, because a loop over \`marks.reversed()\` visits the highest mark first.
	`,
	code: {
		animation: stack(
			slot.optional(
				"rl",
				stack(
					line("rv", "IO.println("),
					line("rv2", ["    marks.reversed());", slot.optional("o", output("[9, 9, 7]"))]),
				),
			),
		),
		flow: [
			on("reversed()").slots({ rl: "shown" }).focus("rv", "rv2"),
			on("7").slots({ o: "shown" }).sound("pop"),
			on("loop").focus("rv2"),
		],
	},
	component: diagram({ a: null, b: mk([7, 9, 9]) }, [
		on("highest").state({ b: mk([7, 9, 9], { note: "highest first?" }) }),
		on("21").state({ b: mk([7, 9, 9], { note: "Java 21: every List" }) }),
		on("reversed()").state({ b: mk([7, 9, 9], { note: "reversed(): a List method" }) }),
		on("other").state({ a: view() }),
		on("7").state({ a: view({ tones: all(3, "on") }) }),
		on("copied").state({ a: view({ note: "no copy" }) }),
		on("itself").state({ b: mk([7, 9, 9], { note: "unchanged" }) }),
		on("another").state({ a: view({ note: "same marks, other end" }) }),
		on("looking").state({ a: view({ under: { 0: "[2]", 1: "[1]", 2: "[0]" }, note: "read right to left" }) }),
		on("handy").state({ a: view({ note: "results: highest first" }) }),
		on("loop").state({ a: view({ tones: { 0: "on" }, ptr: { m: 0 } }) }),
		on("visits").state({ a: view({ tones: { 1: "on" }, ptr: { m: 1 }, trail: { m: [0] } }) }),
		on("highest")
			.nth(2)
			.state({ a: view({ tones: { 2: "on" }, ptr: { m: 2 }, trail: { m: [0, 1] }, under: { 0: "highest" } }) }),
	]),
})

const ladder = (steps: readonly string[], opts: Parameters<typeof flow>[1] = {}) =>
	flow(steps, { label: "faster → slower", ...opts })
const steps = (values: Record<string, string>, opts: VarsOpts = {}) => vars(values, { label: "steps", ...opts })

const sortingCost = section("sorting-cost", {
	transcript: `
		Sorting is more work than anything we've measured so far. Reading each mark once takes \`n\` steps. Sorting has to compare marks with each other, again and again, until every one is in its place.

		For 1,000 marks, that comes to about 10,000 steps. We write this speed as \`O(n log n)\`, read as "O of n log n".

		You don't need the maths behind it yet. It's enough to know where it sits. Sorting is slower than \`O(n)\`, but still quick enough to sort 1,000,000 marks in under a second.
	`,
	code: {
		animation: stack(line("sort", "Collections.sort(marks);")),
		flow: [on("compare").focus("sort")],
	},
	component: diagram({ b: marks([9, 7, 9]), c: null }, [
		on("measured").state({ c: steps({ sort: "?" }) }),
		on("Reading").state({ c: steps({ "read once": "n", sort: "?" }) }),
		on("compare").state({ b: marks([9, 7, 9], { tones: { 0: "pick", 1: "pick" } }) }),
		on("again").state({ b: marks([7, 9, 9], { tones: { 1: "pick", 2: "pick" } }) }),
		on("place").state({ b: marks([7, 9, 9], { tones: all(3, "good") }) }),
		on("1,000").state({ c: steps({ "read once": "1,000", sort: "?" }) }),
		on("10,000").state({ c: steps({ "read once": "1,000", sort: "~10,000" }) }),
		on("O(n log n)").state({ c: steps({ "read once": "1,000", sort: "~10,000" }, { note: "O(n log n)" }) }),
		on("log").state({ c: steps({ "read once": "1,000", sort: "~10,000" }, { note: '"O of n log n"' }) }),
		on("know").state({ b: ladder(["O(1)", "O(n)", "?"]) }),
		on("slower").state({ b: ladder(["O(1)", "O(n)", "O(n log n)"], { active: 2 }) }),
		on("quick").state({ b: ladder(["O(1)", "O(n)", "O(n log n)"], { active: 2, note: "still quick" }) }),
		on("second").state({
			b: ladder(["O(1)", "O(n)", "O(n log n)"], { active: 2, note: "1,000,000 marks: under a second" }),
		}),
	]),
})

const card = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: "students", indices: false, ...opts })
const mba = ["Mei 9", "Bo 7", "Ana 9"]

const comparators = section("list-comparators", {
	since: { version: 16, feature: "Records", note: "Records: Java 16. List.of: Java 9" },
	transcript: `
		A mark by itself doesn't tell us whose it is. So we put each mark in a \`Student\` record, together with a name. Mei got 9, Bo got 7 and Ana got 9.

		Now we try \`Collections.sort(students)\`, and this time the code won't compile. Students have no natural order. Java can't know whether we want them by name or by mark.

		So we tell it. A **Comparator** is a rule that looks at 2 students and decides which one goes first. That's the only thing we have to think about. We describe 2 students, and \`sort\` takes care of the whole list.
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
		),
		flow: [
			on("Student").slots({ rl: "shown" }).focus("rec"),
			on("Mei").slots({ l1: "shown" }).focus("list", "p1"),
			on("Bo").slots({ l2: "shown" }).focus("p2"),
			on("Ana").slots({ l3: "shown" }).focus("p3"),
			on("Collections.sort(students)").slots({ bad: "shown" }).focus("cs"),
			on("compile").squiggle("Collections.sort(students)", { color: "red" }).sound("derp"),
			on("tell").nth(2).slots({ bad: "hidden" }).squiggle.clear().focus("rec"),
		],
	},
	component: diagram({ a: card([9, 7, 9]), b: null }, [
		on("whose").state({ a: card(["? 9", "? 7", "? 9"]) }),
		on("Mei").state({ a: card(["Mei 9", "? 7", "? 9"]) }),
		on("Bo").state({ a: card(["Mei 9", "Bo 7", "? 9"]) }),
		on("Ana").state({ a: card(mba) }),
		on("compile").state({ a: card(mba, { note: "does not compile" }) }),
		on("natural").state({ a: card(mba, { note: "no natural order" }) }),
		on("whether").state({ a: card(mba, { note: "by name? by mark?" }) }),
		on("Comparator").state({
			a: card(mba),
			b: arr(["Mei 9", "Bo 7"], { label: "Comparator", indices: false, tones: all(2, "pick") }),
		}),
		on("rule").state({
			b: arr(["Mei 9", "Bo 7"], { label: "Comparator", indices: false, tones: all(2, "pick"), note: "a rule" }),
		}),
		on("first").state({
			b: arr(["Mei 9", "Bo 7"], {
				label: "Comparator",
				indices: false,
				tones: all(2, "pick"),
				note: "which goes first?",
			}),
		}),
		on("think").state({
			b: arr(["Mei 9", "Bo 7"], { label: "Comparator", indices: false, tones: all(2, "pick"), note: "just these 2" }),
		}),
		on("sort").state({ a: card(mba, { tones: { 0: "pick", 1: "pick" }, note: "sort does the rest" }), b: null }),
		on("whole").state({ a: card(mba, { tones: { 1: "pick", 2: "pick" }, note: "sort does the rest" }) }),
	]),
})

const loop = stack(line("for", "for (var s : students)"), line("pr", '  IO.print(s.name() + " ");'))
const bma = ["Bo 7", "Mei 9", "Ana 9"]

const comparatorComparing = section("comparator-comparing", {
	transcript: `
		The shortest way to write a Comparator is \`Comparator.comparing\`. We give it the one thing to compare by, and it builds the rule for us.

		We want to order by mark, so we write \`Comparator.comparing(Student::mark)\`. You can read \`Student::mark\` as "use each student's mark". Then we pass that rule to the list's own \`sort\` method, by writing \`students.sort\` with the rule inside the parentheses.

		The lowest mark comes first, so we get Bo, Mei, Ana. Mei and Ana both have 9, and they stay in the order they were already in.
	`,
	code: {
		animation: stack(
			slot.optional(
				"cl",
				stack(
					line("s1", [slot.optional("ss", "students.sort("), "Comparator"]),
					line("s2", [
						"    .comparing(",
						slot("arg", { none: "…", mark: "Student::mark" }),
						")",
						slot.optional("se", ");"),
					]),
				),
			),
			slot.optional("lp", loop),
			slot.optional("ol", line("out", output("Bo Mei Ana"))),
		),
		base: { arg: "none" },
		flow: [
			on("Comparator.comparing").slots({ cl: "shown" }).focus("s1", "s2"),
			on("Comparator.comparing(Student::mark)").slots({ arg: "mark" }).focus("s2").sound("pop"),
			on("students.sort").slots({ ss: "shown", se: "shown" }).focus("s1", "s2").sound("whoosh"),
			on("first").slots({ lp: "shown" }).focus("for", "pr"),
			on("Bo").slots({ ol: "shown" }).sound("pop"),
		],
	},
	component: diagram({ a: card(mba), b: null }, [
		on("compare").state({ a: card(mba, { note: "compare by what?" }) }),
		on("rule").state({ a: card(mba, { note: "it builds the rule" }) }),
		on("mark").state({ a: card(mba, { note: "by mark" }) }),
		on("Student::mark").state({ b: vars({ "Student::mark": "use each student's mark" }) }),
		on("pass").state({ a: card(mba, { note: "rule → sort" }) }),
		on("lowest").state({ a: card(mba, { tones: { 1: "on" }, under: { 1: "lowest" } }) }),
		on("Bo").state({ a: card(bma, { tones: { 0: "good" } }), b: null }),
		on("Mei")
			.nth(2)
			.state({ a: card(bma, { tones: { 1: "warn", 2: "warn" }, note: "tie on 9" }) }),
		on("order")
			.nth(2)
			.state({ a: card(bma, { tones: { 1: "warn", 2: "warn" }, note: "same order as before" }) }),
	]),
})

const mab = ["Mei 9", "Ana 9", "Bo 7"]
const ruleLines = (extra: ReturnType<typeof stack>[]) =>
	stack(
		line("s1", "students.sort(Comparator"),
		line("s2", ["    .comparing(Student::mark)", slot("e1", { end: ");", more: "" })]),
		...extra,
	)

const comparatorReversed = section("comparator-reversed", {
	transcript: `
		For a results sheet, we'd rather have the top mark first. We don't need a new rule for that. We can flip the one we have.

		A Comparator has its own \`reversed()\` method. Adding \`.reversed()\` to the end of our rule turns "lowest mark first" into "highest mark first".

		Sorting with the flipped rule gives Mei, Ana, Bo. This \`reversed()\` belongs to the Comparator, and it has been in Java since version 8. It's a different method from the \`reversed()\` on a List that we met earlier.
	`,
	code: {
		animation: ruleLines([
			slot.optional("rv", line("s3", "    .reversed());")),
			loop,
			line("out", [slot.optional("o1", output("Bo Mei Ana")), slot.optional("o2", output("Mei Ana Bo"))]),
		]),
		base: { e1: "end", o1: "shown" },
		flow: [
			on("rule").focus("s1", "s2"),
			on(".reversed()").nth(2).slots({ e1: "more", rv: "shown", o1: "hidden" }).focus("s3").sound("whoosh"),
			on("Mei").slots({ o2: "shown" }).focus("out").sound("pop"),
			on("belongs").focus("s3"),
		],
	},
	component: diagram({ a: card(bma), b: null, c: null }, [
		on("results").state({ a: card(bma, { note: "results sheet" }) }),
		on("top").state({ a: card(bma, { note: "top mark first?" }) }),
		on("flip").state({ b: vars({ rule: "lowest mark first" }) }),
		on("reversed()").state({ b: vars({ rule: "lowest mark first" }, { note: "reversed()?" }) }),
		on("highest").state({ b: vars({ rule: "highest mark first" }, { prev: { rule: "lowest mark first" } }) }),
		on("Mei").state({ a: card(mab, { tones: { 0: "good" } }) }),
		on("belongs").state({ b: vars({ rule: "highest mark first" }, { note: "Comparator method" }) }),
		on("8").state({ b: vars({ rule: "highest mark first" }, { note: "Comparator method, Java 8" }) }),
		on("List").state({
			c: vars({ "marks.reversed()": "List method, Java 21" }, { tones: { "marks.reversed()": "dim" } }),
		}),
	]),
})

const amb = ["Ana 9", "Mei 9", "Bo 7"]

const comparatorThen = section("comparator-then", {
	transcript: `
		One thing is still undecided. Mei and Ana both scored 9, and our rule has nothing to separate them.

		For ties, we can add a second rule with \`thenComparing\`. It's only used when the first rule calls 2 students equal. We add \`.thenComparing(Student::name)\`, so tied students go in name order.

		Ana comes before Mei in the alphabet, so the final order is Ana, Mei, Bo. That's the top mark first, with ties sorted by name.
	`,
	code: {
		animation: ruleLines([
			line("s3", ["    .reversed()", slot("e2", { end: ");", more: "" })]),
			slot.optional(
				"tl",
				line("s4", ["    .thenComparing(", slot("arg", { none: "…", name: "Student::name" }), "));"]),
			),
			loop,
			line("out", [slot.optional("o2", output("Mei Ana Bo")), slot.optional("o3", output("Ana Mei Bo"))]),
		]),
		base: { e1: "more", e2: "end", arg: "none", o2: "shown" },
		flow: [
			on("rule").focus("s1", "s2", "s3"),
			on("thenComparing").slots({ e2: "more", tl: "shown", o2: "hidden" }).focus("s4"),
			on(".thenComparing(Student::name)").slots({ arg: "name" }).focus("s4").sound("whoosh"),
			on("Ana").nth(3).slots({ o3: "shown" }).focus("out").sound("success"),
		],
	},
	component: diagram({ a: card(mab, { tones: { 0: "good" } }), b: null }, [
		on("undecided").state({ a: card(mab, { note: "undecided" }) }),
		on("scored").state({ a: card(mab, { tones: all(2, "warn"), note: "tie" }) }),
		on("separate").state({ a: card(mab, { tones: all(2, "warn"), note: "tie: the rule can't separate them" }) }),
		on("equal").state({ a: card(mab, { tones: { 0: "warn", 1: "warn", 2: "dim" }, note: "9 = 9" }) }),
		on("tied").state({ a: card(mab, { tones: { 0: "warn", 1: "warn", 2: "dim" }, note: "tie → by name" }) }),
		on("alphabet").state({ a: card(mab, { tones: { 0: "warn", 1: "warn" }, note: "A before M" }) }),
		on("Ana")
			.nth(3)
			.state({ a: card(amb, { tones: { 0: "good", 1: "good" } }) }),
		on("top").state({ b: vars({ "1st rule": "mark, high to low" }) }),
		on("name")
			.nth(2)
			.state({ b: vars({ "1st rule": "mark, high to low", "2nd rule": "name" }) }),
	]),
})

// ---------------------------------------------------------------------------
// LinkedList
// ---------------------------------------------------------------------------

const six = ["Zoe", ...five]
const L = 10
const alist = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("ArrayList", L), ...opts })
/** Each node links to the one before it and the one after it */
const llist = (cells: Cells, opts: ArrOpts = {}) =>
	linked(cells, { label: pad("LinkedList", L), links: "both", ...opts })
const nodes = { 0: "node", 1: "node", 2: "node", 3: "node", 4: "node" }
const zoeCard = arr(["Zoe"], { label: pad("new", L), indices: false })

const listImplementations = section("list-implementations", {
	transcript: `
		Sorting put the top mark first. Now back to the sign-up list, where we'd like the newest sign-up to come first.

		Our list has 5 names now, which are Ana, Bo, Mei, Dev and Cy. When Zoe joins, we put her at the front with \`add(0, "Zoe")\`. The first argument is the index where she goes.

		But index 0 is taken. To make room, all 5 names slide 1 place to the right. It's the same sliding we saw with \`remove\`, and it costs the same, \`O(n)\`.
	`,
	code: {
		animation: stack(slot.optional("al", line("aadd", 'signups.add(0, "Zoe");'))),
		flow: [
			on('add(0, "Zoe")').slots({ al: "shown" }).focus("aadd"),
			on("index").focus("aadd").bright("0"),
			on("O(n)").focus("aadd").sound("success"),
		],
	},
	component: diagram({ a: card(amb, { tones: { 0: "good", 1: "good" } }), b: null }, [
		on("first").state({ a: card(amb, { tones: all(3, "dim") }) }),
		on("back").state({ a: null, b: alist(five) }),
		on("newest").state({ b: alist(five, { note: "newest first?" }) }),
		on("5").state({ b: alist(five, { note: "5 sign-ups" }) }),
		on("Zoe").state({ a: zoeCard }),
		on("index").state({ b: alist(five, { ptr: { "index 0": 0 } }) }),
		on("taken").state({ b: alist(five, { tones: { 0: "warn" }, ptr: { "index 0": 0 }, note: "taken" }) }),
		on("slide").state({ a: null, b: alist(six, { tones: { ...all(6, "warn"), 0: "good" } }) }),
		on("right").state({ b: alist(six, { tones: { ...all(6, "warn"), 0: "good" }, note: "5 slid right" }) }),
		on("remove").state({ b: alist(six, { tones: { 0: "good" }, note: "like remove" }) }),
		on("O(n)").state({ b: alist(six, { tones: { 0: "good" }, note: "O(n)" }) }),
	]),
})

const linkedList = section("linked-list", {
	transcript: `
		There's another kind of List that never slides anything. It's called a **LinkedList**, and it has no array inside.

		Each name sits in its own small object, called a **node**. Besides its name, a node knows the node before it and the node after it. Those links are what hold the list together.
	`,
	component: diagram({ b: alist(six, { tones: { 0: "good" }, note: "O(n)" }), c: null }, [
		on("slides").state({ b: alist(five) }),
		on("LinkedList").state({ c: arr(five, { label: pad("LinkedList", L), indices: false }) }),
		on("inside").state({ c: arr(five, { label: pad("LinkedList", L), indices: false, note: "no array inside" }) }),
		on("node").state({ c: arr(five, { label: pad("LinkedList", L), indices: false, under: nodes }) }),
		on("before").state({
			c: arr(five, {
				label: pad("LinkedList", L),
				indices: false,
				tones: { 0: "on", 1: "pick", 2: "on" },
				under: nodes,
			}),
		}),
		on("after").state({
			c: arr(five, {
				label: pad("LinkedList", L),
				indices: false,
				tones: { 0: "on", 1: "pick", 2: "on" },
				under: nodes,
				note: "Bo knows Ana and Mei",
			}),
		}),
		on("links").state({ c: llist(five, { under: nodes }) }),
		on("together").state({ c: llist(five, { under: nodes, note: "a chain" }) }),
	]),
})

const linkedListFront = section("linked-list-front", {
	transcript: `
		Now we put Zoe at the front again. It's the same call, \`add(0, "Zoe")\`, but this time on a LinkedList.

		Java makes a new node for her and links it to Ana. Nobody moves. It's 2 new links whether the list has 5 names or 5,000,000, so adding at the front is \`O(1)\`.
	`,
	code: {
		animation: stack(slot.optional("ll", line("ladd", 'linked.add(0, "Zoe");'))),
		flow: [on('add(0, "Zoe")').slots({ ll: "shown" }).focus("ladd"), on("O(1)").focus("ladd").sound("success")],
	},
	component: diagram({ a: null, b: alist(five), c: llist(five, { under: nodes, note: "a chain" }) }, [
		on("Zoe").state({ a: zoeCard }),
		on("LinkedList").state({ c: llist(five, { under: nodes, note: "add at index 0" }) }),
		on("node").state({
			a: arr(["Zoe"], { label: pad("new", L), indices: false, tones: { 0: "good" }, under: { 0: "node" } }),
		}),
		on("links").state({ a: null, c: llist(six, { tones: { 0: "good" }, under: { 0: "new node" } }) }),
		on("moves").state({ c: llist(six, { tones: { 0: "good" }, under: { 0: "new node" }, note: "0 slides" }) }),
		on("2").state({ c: llist(six, { tones: { 0: "good" }, under: { 0: "2 links" }, note: "0 slides" }) }),
		on("5").state({ c: llist(six, { tones: { 0: "good" }, under: { 0: "2 links" }, note: "5 names" }) }),
		on("5,000,000").state({
			c: llist(six, { tones: { 0: "good" }, under: { 0: "2 links" }, note: "5,000,000 names" }),
		}),
		on("O(1)").state({ c: llist(six, { tones: { 0: "good" }, under: { 0: "O(1)" }, note: "5,000,000 names" }) }),
	]),
})

const walk = (at: number, opts: ArrOpts = {}) =>
	llist(six, {
		tones: { [at]: at === 2 ? "good" : "on" },
		ptr: { i: at },
		trail: { i: Array.from({ length: at }, (_, k) => k) },
		...opts,
	})

const linkedListGet = section("linked-list-get", {
	transcript: `
		That sounds like a win for LinkedList, so here's the other side. We ask both lists for the name at index 2.

		The ArrayList goes straight there, as we saw earlier, and answers Bo.

		The LinkedList can't do that. Its nodes aren't lined up in one array, so there's nothing to jump to. It starts at Zoe, follows her link to Ana, then follows Ana's link to Bo. It had to walk, and the walk gets longer as the list grows. On a LinkedList, \`get\` is \`O(n)\`.
	`,
	code: {
		animation: stack(
			slot.optional("agl", line("aget", ["IO.println(signups.get(2));", slot.optional("o1", output("Bo"))])),
			slot.optional("lgl", line("lget", ["IO.println(linked.get(2));", slot.optional("o2", output("Bo"))])),
		),
		flow: [
			on("2").slots({ agl: "shown", lgl: "shown" }).focus("aget", "lget"),
			on("Bo").slots({ o1: "shown" }).focus("aget").sound("pop"),
			on("Bo").nth(2).slots({ o2: "shown" }).focus("lget").sound("pop"),
			on("O(n)").focus("lget").sound("success"),
		],
	},
	component: diagram({ b: alist(five), c: llist(six, { tones: { 0: "good" }, under: { 0: "O(1)" } }) }, [
		on("win").state({ c: llist(six, { tones: { 0: "good" }, under: { 0: "O(1)" }, note: "a win?" }) }),
		on("side").state({ b: alist(six), c: llist(six) }),
		on("2").state({ b: alist(six, { tones: { 2: "pick" } }), c: llist(six, { tones: { 2: "pick" } }) }),
		on("straight").state({ b: alist(six, { tones: { 2: "on" }, ptr: { jump: 2 } }) }),
		on("Bo").state({ b: alist(six, { tones: { 2: "good" }, ptr: { jump: 2 } }) }),
		on("can't").state({ c: llist(six, { tones: { 2: "pick" }, note: "jump?" }) }),
		on("array")
			.nth(2)
			.state({ c: llist(six, { tones: { 2: "pick" }, note: "not one array" }) }),
		on("jump").state({ c: llist(six, { tones: { 2: "pick" }, note: "nothing to jump to" }) }),
		on("Zoe").state({ c: walk(0, { note: "walk" }) }),
		on("Ana").state({ c: walk(1, { note: "walk" }) }),
		on("Bo")
			.nth(2)
			.state({ c: walk(2, { note: "walk" }) }),
		on("longer").state({ c: walk(2, { note: "1,000,000 names: longer walk" }) }),
		on("O(n)").state({ c: walk(2, { note: "get: O(n)" }) }),
	]),
})

const deque = (opts: ArrOpts = {}) =>
	arr([], { label: pad("ArrayDeque", L), indices: false, ghosts: 3, note: '"array deck"', ...opts })
const ends = { 0: "addFirst O(1)", 2: "addLast O(1)" }

const everydayChoice = section("everyday-choice", {
	transcript: `
		So which one should we reach for? In real programs, we read from lists far more often than we add at the front. That's why ArrayList is the everyday choice, and it's the one we'll keep using.

		When a program does need a lot of work at the front, there's a better tool than LinkedList. It's called the array deck, and it's fast at both ends without using nodes. We'll meet it properly soon.
	`,
	component: diagram({ b: alist(six, { tones: { 2: "good" } }), c: walk(2, { note: "get: O(n)" }) }, [
		on("reach").state({
			b: alist(six, { note: "get O(1), front O(n)" }),
			c: llist(six, { note: "get O(n), front O(1)" }),
		}),
		on("read").state({ b: alist(six, { tones: all(6, "on"), note: "get O(1), front O(n)" }) }),
		on("often").state({ b: alist(six, { tones: all(6, "on"), note: "get O(1): most of the time" }) }),
		on("everyday").state({ b: alist(six, { tones: all(6, "good"), note: "everyday choice" }), c: null }),
		on("using").state({ b: alist(six, { note: "we'll keep using it" }) }),
		on("work").state({ c: arr([], { label: pad("?", L), indices: false, ghosts: 3, note: "lots of front work" }) }),
		on("better").state({
			c: arr([], { label: pad("?", L), indices: false, ghosts: 3, note: "better than LinkedList" }),
		}),
		on("deck").state({ c: deque() }),
		on("ends").state({ c: deque({ tones: { 0: "on", 2: "on" }, under: ends }) }),
		on("nodes").state({ c: deque({ tones: { 0: "on", 2: "on" }, under: ends, note: "no nodes" }) }),
		on("soon").state({ c: deque({ tones: { 0: "on", 2: "on" }, under: ends, note: "coming soon" }) }),
	]),
})

// ---------------------------------------------------------------------------
// Array tools
// ---------------------------------------------------------------------------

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
const zeros = [0, 0, 0, 0, 0, 0, 0]
const twos = [2, 2, 2, 2, 2, 2, 2]
const sat = [2, 2, 2, 2, 2, 4, 2]
const sorted = [2, 2, 2, 2, 2, 2, 4]
const hoursDecl = line("decl", "int[] hours = new int[7];")
const weekRow = (opts: ArrOpts = {}) => arr(week, { label: "week", indices: false, ...opts })

const arrayBasics = section("array-basics", {
	transcript: `
		Lists are the right tool when the count changes. But remember our week of topics. It always has 7 days, so an array still fits best there.

		This time we'll store how many hours the class runs each day. We write \`int[] hours = new int[7]\`, with Monday at index 0 and Sunday at index 6.

		Before we set anything, what's in the array? Printing \`hours\` directly would show a strange code, not the numbers. So we use a helper class named \`Arrays\`, whose \`toString\` method turns an array into readable text. \`Arrays.toString(hours)\` shows 7 zeros, because Java fills a new array of numbers with zeros for us.
	`,
	code: {
		animation: stack(
			slot.optional("dl", hoursDecl),
			slot.optional(
				"pl",
				line("print", [
					"IO.println(",
					slot("pa", { raw: "hours", ts: "Arrays.toString(hours)" }),
					");",
					slot.optional("raw", output("[I@4e25154f")),
				]),
			),
			slot.optional("ol", line("out", output("[0, 0, 0, 0, 0, 0, 0]"))),
		),
		base: { pa: "raw" },
		flow: [
			on("int[] hours = new int[7]").slots({ dl: "shown" }).focus("decl"),
			on("strange").slots({ pl: "shown", raw: "shown" }).focus("print"),
			on("toString").slots({ pa: "ts", raw: "hidden" }).focus("print").sound("whoosh"),
			on("zeros").slots({ ol: "shown" }).focus("print", "out").sound("pop"),
		],
	},
	component: diagram({ b: alist(six), c: deque({ tones: { 0: "on", 2: "on" }, under: ends }) }, [
		on("tool").state({ b: alist(six, { ghosts: 1, note: "count changes" }), c: null }),
		on("week").state({ a: weekRow(), b: null }),
		on("7").state({ a: weekRow({ note: "always 7" }) }),
		on("fits").state({ a: weekRow({ note: "an array fits" }) }),
		on("hours").state({ a: hrs(unset, { indices: false }) }),
		on("int[] hours = new int[7]").state({ a: hrs(unset) }),
		on("Monday").state({ a: hrs(unset, { tones: { 0: "on" } }) }),
		on("Sunday").state({ a: hrs(unset, { tones: { 6: "on" } }) }),
		on("anything").state({ a: hrs(["?", "?", "?", "?", "?", "?", "?"]) }),
		on("strange").state({ a: hrs(["?", "?", "?", "?", "?", "?", "?"], { note: "not the numbers" }) }),
		on("Arrays").state({ b: tools() }),
		on("toString").state({ b: tools(0) }),
		on("fills").state({ a: hrs(zeros) }),
	]),
})

const arraysFill = section("arrays-fill", {
	transcript: `
		Zero hours isn't much of a class, so we need real numbers in there. The class runs 2 hours every day.

		We could write 7 separate lines, one for each day. But \`Arrays.fill\` does the whole job in 1 line. We give it the array first and the value second, \`Arrays.fill(hours, 2)\`, and every day now holds 2.

		Saturday is the exception, because that day's class runs 4 hours. Saturday is index 5, so we set \`hours[5] = 4\`. Fill gave us the usual value everywhere, and then we changed the one day that's different.
	`,
	code: {
		animation: stack(
			hoursDecl,
			slot.optional("m12", stack(line("m1", "hours[0] = 2;"), line("m2", "hours[1] = 2;"))),
			slot.optional("m3l", line("m3", "// …and 5 more")),
			slot.optional("fl", line("fill", "Arrays.fill(hours, 2);")),
			slot.optional("s5", line("sat", "hours[5] = 4;")),
		),
		flow: [
			on("separate").slots({ m12: "shown" }).focus("m1", "m2"),
			on("day").nth(2).slots({ m3l: "shown" }).focus("m1", "m2", "m3"),
			on("Arrays.fill").slots({ m12: "hidden", m3l: "hidden", fl: "shown" }).focus("fill").sound("whoosh"),
			on("Arrays.fill(hours, 2)").focus("fill"),
			on("hours[5] = 4").slots({ s5: "shown" }).focus("sat").sound("pop"),
		],
	},
	component: diagram({ a: hrs(zeros), b: tools(0) }, [
		on("real").state({ a: hrs(zeros, { note: "need real numbers" }) }),
		on("2").state({ a: hrs(zeros, { note: "2 hours a day" }) }),
		on("Arrays.fill").state({ b: tools(1) }),
		on("array")
			.nth(2)
			.state({ b: vars({ array: "hours" }, { label: "fill" }) }),
		on("value").state({ b: vars({ array: "hours", value: 2 }, { label: "fill" }) }),
		on("2")
			.nth(2)
			.state({ a: hrs(twos, { tones: all(7, "good") }) }),
		on("exception").state({ a: hrs(twos, { tones: { 5: "on" }, note: "Sat: 4 hours" }) }),
		on("5").state({ a: hrs(twos, { tones: { 5: "on" }, ptr: { "[5]": 5 }, note: "Sat: 4 hours" }) }),
		on("hours[5] = 4").state({ a: hrs(sat, { tones: { 5: "good" }, ptr: { "[5]": 5 } }) }),
		on("usual").state({ a: hrs(sat, { tones: { ...all(7, "good"), 5: "dim" } }) }),
		on("different").state({ a: hrs(sat, { tones: { 5: "pick" }, note: "the one that's different" }) }),
	]),
})

const arraysSort = section("arrays-sort", {
	transcript: `
		Now we'd like to see the hours in order, from shortest to longest. For an array, the call is \`Arrays.sort(hours)\`.

		Afterwards the array reads 2, 2, 2, 2, 2, 2, 4. The longest class is now at the end, as we hoped.

		But look at what happened to our days. \`Arrays.sort\` rearranged the array itself. Index 5 used to mean Saturday, and now it holds a 2. The hours are in order, but we can no longer tell which day each one belongs to. So we sort an array only when the positions don't matter.
	`,
	code: {
		animation: stack(
			hoursDecl,
			line("fill", "Arrays.fill(hours, 2);"),
			line("sat", "hours[5] = 4;"),
			slot.optional("srl", line("sort", "Arrays.sort(hours);")),
		),
		flow: [on("Arrays.sort(hours)").slots({ srl: "shown" }).focus("sort").sound("whoosh"), on("sort").focus("sort")],
	},
	component: diagram({ a: hrs(sat, { tones: { 5: "pick" } }), b: null }, [
		on("shortest").state({ a: hrs(sat, { note: "shortest to longest" }) }),
		on("Arrays.sort(hours)").state({ b: tools(2) }),
		on("reads").state({ a: hrs(sorted, { tones: { 5: "on", 6: "on" } }) }),
		on("4").state({ a: hrs(sorted, { tones: { 6: "good" } }) }),
		on("longest")
			.nth(2)
			.state({ a: hrs(sorted, { tones: { 6: "good" }, note: "longest: 4" }) }),
		on("hoped").state({ a: hrs(sorted, { tones: { 6: "good" }, note: "at the end" }) }),
		on("days").state({ a: hrs(sorted, { note: "our days?" }) }),
		on("rearranged").state({ a: hrs(sorted, { note: "same array, new order" }) }),
		on("5").state({ a: hrs(sorted, { tones: { 5: "on" }, note: "same array, new order" }) }),
		on("Saturday").state({ a: hrs(sorted, { tones: { 5: "bad" }, crossed: [5], note: "not Saturday" }) }),
		on("holds").state({ a: hrs(sorted, { tones: { 5: "bad" }, crossed: [5], note: "now holds a 2" }) }),
		on("longer").state({ a: hrs(sorted, { under: { 0: "?", 1: "?", 2: "?", 3: "?", 4: "?", 5: "?", 6: "?" } }) }),
		on("positions").state({
			a: hrs(sorted, {
				under: { 0: "?", 1: "?", 2: "?", 3: "?", 4: "?", 5: "?", 6: "?" },
				note: "sort only when positions don't matter",
			}),
		}),
	]),
})

const empty23 = [
	[null, null, null],
	[null, null, null],
]
const zero23 = [
	[0, 0, 0],
	[0, 0, 0],
]
const mei23 = [
	[0, 0, 0],
	[0, 0, 1],
]
const room = (cells: Parameters<typeof grid>[0], opts: Parameters<typeof grid>[1] = {}) =>
	grid(cells, { label: "desks", indices: false, ...opts })
const outer = (opts: ArrOpts = {}) => arr(["row 0", "row 1"], { label: "outer", ...opts })
const row0 = { "0,0": "on", "0,1": "on", "0,2": "on" } as const
const desksDecl = line("decl", "int[][] desks = new int[2][3];")

const arrays2d = section("arrays-2d", {
	transcript: `
		An array is a single line, which suited our 7 days. A classroom isn't a line, though. Ours has 2 rows of desks with 3 desks in each row, and we want to record which desks are taken.

		For a grid like that, Java uses an array of arrays, called a **2D array**. Each row is its own small array, and one outer array holds the rows.

		We write \`int[][] desks = new int[2][3]\`, with the number of rows first and the desks per row second. Every desk starts at 0, and we'll use 0 to mean empty.
	`,
	code: {
		animation: stack(slot.optional("dl", desksDecl)),
		flow: [
			on("int[][] desks = new int[2][3]").slots({ dl: "shown" }).focus("decl"),
			on("rows").nth(3).focus("decl").bright("[2]"),
			on("per").focus("decl").bright("[3]"),
		],
	},
	component: diagram({ a: hrs(sorted), b: null, c: null }, [
		on("line").state({ a: hrs(sorted, { tones: all(7, "on"), note: "one line" }) }),
		on("classroom").state({ a: null, b: room(empty23, { label: "room" }) }),
		on("rows").state({ b: room(empty23, { label: "room", note: "2 rows" }) }),
		on("desks")
			.nth(2)
			.state({ b: room(empty23, { label: "room", note: "2 rows × 3 desks" }) }),
		on("taken").state({ b: room(empty23, { label: "room", note: "which are taken?" }) }),
		on("grid").state({ b: room(empty23, { label: "room", note: "a grid" }) }),
		on("arrays").state({ b: room(empty23, { note: "an array of arrays" }) }),
		on("2D").state({ b: room(empty23, { note: "2D array" }) }),
		on("row")
			.nth(3)
			.state({ b: room(empty23, { tones: row0, note: "each row: an array" }) }),
		on("outer").state({ c: outer() }),
		on("int[][] desks = new int[2][3]").state({ b: room(empty23, { indices: true }) }),
		on("0").state({ b: room(zero23, { indices: true }) }),
		on("empty").state({ b: room(zero23, { indices: true, note: "0 = empty" }) }),
	]),
})

const meiDesk = (opts: Parameters<typeof grid>[1] = {}) =>
	room(mei23, { indices: true, tones: { "1,2": "good" }, note: "1 = taken", ...opts })

const gridIndex = section("grid-index", {
	transcript: `
		To pick a desk in the grid, we need 2 indexes. The first chooses the row, and the second chooses the desk within that row.

		Mei takes the third desk in the second row. Counting from 0, the second row is index 1 and the third desk is index 2. So we write \`desks[1][2] = 1\`, where 1 means taken.

		Then Dev tries to take a desk with \`desks[2][0] = 1\`. Row index 2 would be a third row, and our room has only 2. The program stops with an \`ArrayIndexOutOfBoundsException\`, the same error we saw when the sign-up array was full.
	`,
	code: {
		animation: stack(
			desksDecl,
			slot.optional("ml", line("mei", "desks[1][2] = 1;")),
			slot.optional("bl", line("bad", "desks[2][0] = 1;")),
			slot.optional("el", line("err", output("ArrayIndexOutOfBoundsException"))),
		),
		flow: [
			on("desks[1][2] = 1").slots({ ml: "shown" }).focus("mei").sound("pop"),
			on("desks[2][0] = 1").slots({ bl: "shown" }).focus("bad"),
			on("ArrayIndexOutOfBoundsException").slots({ el: "shown" }).focus("bad", "err").sound("derp"),
		],
	},
	component: diagram({ b: room(zero23, { indices: true, note: "0 = empty" }), c: outer() }, [
		on("indexes").state({ b: room(zero23, { indices: true, note: "2 indexes" }) }),
		on("row").state({ b: room(zero23, { indices: true, note: "1st: row" }) }),
		on("desk")
			.nth(2)
			.state({ b: room(zero23, { indices: true, note: "1st: row, 2nd: desk" }) }),
		on("Mei").state({ b: room(zero23, { indices: true, tones: { "1,2": "pick" }, note: "Mei" }) }),
		on("0").state({ b: room(zero23, { indices: true, tones: { "1,2": "pick" }, note: "count from 0" }) }),
		on("1").state({
			b: room(zero23, { indices: true, tones: { "1,0": "on", "1,1": "on", "1,2": "pick" }, note: "row 1" }),
		}),
		on("2")
			.nth(2)
			.state({
				b: room(zero23, { indices: true, tones: { "0,2": "on", "1,2": "pick" }, note: "row 1, desk 2" }),
			}),
		on("desks[1][2] = 1").state({ b: meiDesk({ note: "Mei" }) }),
		on("taken").state({ b: meiDesk() }),
		on("Dev").state({ b: meiDesk({ note: "Dev?" }) }),
		on("third")
			.nth(3)
			.state({ c: arr([], { label: "row 2", indices: false, ghosts: 3, note: "no third row" }) }),
		on("same").state({
			c: arr([], { label: "row 2", indices: false, ghosts: 3, tones: all(3, "bad"), note: "same error as before" }),
		}),
	]),
})

const gridLength = section("grid-length", {
	transcript: `
		A program shouldn't have to remember that the room is 2 by 3. It can ask the array.

		\`desks.length\` gives 2. That's the length of the outer array, so it's the number of rows.

		For the desks in a row, we pick a row first and ask for its length. \`desks[0].length\` gives 3. With those 2 numbers, a pair of loops can visit every desk and never step outside the room.
	`,
	code: {
		animation: stack(
			desksDecl,
			line("mei", "desks[1][2] = 1;"),
			slot.optional("rl", line("rows", ["IO.println(desks.length);", slot.optional("o1", output("2"))])),
			slot.optional("cl", line("cols", ["IO.println(desks[0].length);", slot.optional("o2", output("3"))])),
		),
		flow: [
			on("desks.length").slots({ rl: "shown" }).focus("rows"),
			on("2").nth(2).slots({ o1: "shown" }).sound("pop"),
			on("desks[0].length").slots({ cl: "shown" }).focus("cols"),
			on("3").nth(2).slots({ o2: "shown" }).sound("pop"),
			on("loops").focus.all(),
		],
	},
	component: diagram({ b: meiDesk(), c: null }, [
		on("room").state({ b: meiDesk({ note: "2 by 3?" }) }),
		on("ask").state({ b: meiDesk({ note: "ask the array" }) }),
		on("outer").state({ c: outer({ tones: all(2, "on") }) }),
		on("rows").state({ c: outer({ tones: all(2, "on"), note: "2 rows" }) }),
		on("first").state({ b: meiDesk({ tones: { ...row0, "1,2": "good" } }) }),
		on("3")
			.nth(2)
			.state({ b: meiDesk({ tones: { ...row0, "1,2": "good" }, note: "3 desks" }) }),
		on("loops").state({ b: meiDesk({ tones: row0, note: "row 0, then row 1" }) }),
		on("every").state({
			b: meiDesk({
				tones: { ...row0, "1,0": "on", "1,1": "on", "1,2": "on" },
				note: "every desk",
			}),
		}),
		on("outside").state({
			b: meiDesk({
				tones: { "0,0": "good", "0,1": "good", "0,2": "good", "1,0": "good", "1,1": "good", "1,2": "good" },
				note: "never outside",
			}),
		}),
	]),
})

// ---------------------------------------------------------------------------
// Converting
// ---------------------------------------------------------------------------

const pair = ["Eli", "Fay"]
const W = 8
const wait = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("waitlist", W), ...opts })
const names = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("names", W), ...opts })
const gusOut = (opts: ArrOpts = {}) =>
	wait(pair, { ghosts: 1, tones: { 2: "bad" }, crossed: [2], under: { 2: "Gus" }, ...opts })
const waitLine = line("wait", 'String[] waitlist = {"Eli", "Fay"};')

const converting = section("converting", {
	transcript: `
		We've been choosing between arrays and lists as if the choice were always ours. Often it isn't, because data arrives in whichever form the sender chose.

		Here's a common case. Our class is full, so there's a waiting list. Another program sends it to us as an array holding Eli and Fay.

		We'd like to use it as a List, and \`Arrays.asList(waitlist)\` gives us a List over that same array, without copying anything. Then Gus wants to join. Can we \`add\` him?

		We can't. Underneath, that list is still the same array of 2, and an array can't grow. Java throws an \`UnsupportedOperationException\`.
	`,
	code: {
		animation: stack(
			slot.optional("wl", waitLine),
			slot.optional("al", line("as", "List<String> list = Arrays.asList(waitlist);")),
			slot.optional("bl", line("bad", 'list.add("Gus");')),
			slot.optional("el", line("err", output("UnsupportedOperationException"))),
		),
		flow: [
			on("Eli").slots({ wl: "shown" }).focus("wait"),
			on("Arrays.asList(waitlist)").slots({ al: "shown" }).focus("as"),
			on("add").slots({ bl: "shown" }).focus("bad"),
			on("UnsupportedOperationException").slots({ el: "shown" }).focus("bad", "err").sound("derp"),
		],
	},
	component: diagram({ a: flow(["array", "List"]), b: null, c: null }, [
		on("choosing").state({ a: flow(["array", "List"], { note: "we choose?" }) }),
		on("always").state({ a: flow(["array", "List"], { note: "always ours?" }) }),
		on("sender").state({ a: flow(["array", "List"], { note: "the sender chooses" }) }),
		on("full").state({ a: null, b: vars({ class: "full" }) }),
		on("waiting").state({ b: vars({ class: "full", "waiting list": "?" }) }),
		on("Eli").state({ c: wait(pair) }),
		on("Arrays.asList(waitlist)").state({ c: wait(pair, { tones: all(2, "on"), note: "as a List" }) }),
		on("same").state({ c: wait(pair, { tones: all(2, "on"), note: "same array, no copy" }) }),
		on("Gus").state({ c: wait(pair, { ghosts: 1, under: { 2: "Gus" } }) }),
		on("add").state({ c: wait(pair, { ghosts: 1, tones: { 2: "on" }, under: { 2: "Gus" }, note: "add him?" }) }),
		on("Underneath").state({
			c: wait(pair, { ghosts: 1, under: { 2: "Gus" }, tones: all(2, "on"), note: "still the same array" }),
		}),
		on("2").state({ c: wait(pair, { ghosts: 1, under: { 2: "Gus" }, tones: all(2, "on"), note: "an array of 2" }) }),
		on("grow").state({ c: gusOut({ note: "can't grow" }) }),
	]),
})

const copyToArraylist = section("copy-to-arraylist", {
	transcript: `
		What we need is a list of our own that can grow. An ArrayList can, and it's happy to start with the names from another list.

		So we write \`new ArrayList<>(Arrays.asList(waitlist))\`. Read it from the inside out. \`Arrays.asList\` lets the array be read as a list, and \`new ArrayList\` copies those names into a fresh ArrayList.

		Now \`add("Gus")\` works, and the waiting list is Eli, Fay, Gus. The original array still holds only Eli and Fay, because we changed the copy.
	`,
	code: {
		animation: stack(
			waitLine,
			slot.optional(
				"cl",
				stack(line("copy", "List<String> names = new ArrayList<>("), line("copy2", "    Arrays.asList(waitlist));")),
			),
			slot.optional("gl", line("gus", 'names.add("Gus");')),
		),
		flow: [
			on("new ArrayList<>(Arrays.asList(waitlist))").slots({ cl: "shown" }).focus("copy", "copy2"),
			on("Arrays.asList").focus("copy2").bright("Arrays.asList(waitlist)"),
			on("new ArrayList").nth(2).focus("copy").bright("new ArrayList<>("),
			on('add("Gus")').slots({ gl: "shown" }).focus("gus").sound("pop"),
		],
	},
	component: diagram({ c: gusOut(), d: null }, [
		on("grow").state({ d: names([], { ghosts: 1, indices: false, note: "a list that can grow" }) }),
		on("ArrayList").state({ d: names([], { ghosts: 1, indices: false, note: "ArrayList" }) }),
		on("names").state({ d: names([], { ghosts: 1, indices: false, note: "start with names from a list" }) }),
		on("Arrays.asList").state({ c: wait(pair, { tones: all(2, "on"), note: "read as a list" }) }),
		on("fresh").state({ c: wait(pair), d: names(pair, { ghosts: 1, tones: all(2, "good"), note: "a copy" }) }),
		on('add("Gus")').state({ d: names([...pair, "Gus"], { tones: { 2: "good" }, note: "a copy" }) }),
		on("Gus").state({ d: names([...pair, "Gus"], { note: "Eli, Fay, Gus" }) }),
		on("original").state({ c: wait(pair, { note: "unchanged: Eli, Fay" }) }),
		on("copy").state({ d: names([...pair, "Gus"], { note: "our copy" }) }),
	]),
})

const trio = [...pair, "Gus"]
const back = (cells: Cells, opts: ArrOpts = {}) => arr(cells, { label: pad("back", W), ...opts })

const toArray = section("to-array", {
	since: { version: 11, feature: "toArray(String[]::new)", note: "Collection.toArray(IntFunction): Java 11" },
	transcript: `
		Converting works in the other direction too. That other program wants the updated waiting list back, and it only accepts an array.

		Every List has a \`toArray\` method for this. We write \`names.toArray(String[]::new)\`, and we get a new array holding Eli, Fay and Gus.

		The part in the parentheses, \`String[]::new\`, tells Java what kind of array to make, which here is an array of Strings. It's a copy again, so changing the list later won't change that array.
	`,
	code: {
		animation: stack(
			slot.optional("tl", stack(line("back", "String[] back ="), line("back2", "    names.toArray(String[]::new);"))),
		),
		flow: [
			on("names.toArray(String[]::new)").slots({ tl: "shown" }).focus("back", "back2"),
			on("String[]::new").focus("back2").bright("String[]::new"),
		],
	},
	component: diagram({ d: names(trio, { note: "our copy" }), e: null }, [
		on("direction").state({ d: names(trio, { note: "back to an array?" }) }),
		on("wants").state({ d: names(trio, { note: "they want it back" }) }),
		on("array").state({ e: back([], { ghosts: 3, note: "array only" }) }),
		on("toArray").state({ e: back([], { ghosts: 3, note: "toArray" }) }),
		on("Gus").state({ e: back(trio, { tones: all(3, "good"), note: "length 3" }) }),
		on("kind").state({ e: back(trio, { note: "what kind of array?" }) }),
		on("Strings").state({ e: back(trio, { note: "an array of Strings" }) }),
		on("copy").state({ e: back(trio, { note: "a copy" }) }),
		on("later").state({ d: names([...trio, "Ivy"], { tones: { 3: "good" } }) }),
		on("change").state({ e: back(trio, { note: "still length 3" }) }),
	]),
})

export default chapter(
	"lists",
	"Lists and Arrays",
	[
		group("lists-arraylist", "ArrayList Up Close", [
			arraylistBasics,
			arraylistSet,
			arraylistJump,
			arraylistRemove,
			removeByValue,
			removeShift,
			arraylistInside,
			arraylistGrowth,
		]),
		group("lists-sorting", "Sorting", [
			listSorting,
			listReversed,
			sortingCost,
			comparators,
			comparatorComparing,
			comparatorReversed,
			comparatorThen,
		]),
		group("lists-linked", "LinkedList", [
			listImplementations,
			linkedList,
			linkedListFront,
			linkedListGet,
			everydayChoice,
		]),
		group("lists-arrays", "Array Toolbox", [arrayBasics, arraysFill, arraysSort, arrays2d, gridIndex, gridLength]),
		group("lists-converting", "Converting", [converting, copyToArraylist, toArray]),
	],
	{
		description:
			"ArrayList up close: indexes, the remove trap and how it grows. Sorting and comparators, LinkedList, the everyday array tools, and converting between arrays and lists.",
		order: 80.5,
	},
)

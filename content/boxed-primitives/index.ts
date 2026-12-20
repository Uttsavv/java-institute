import { chapter, diagram, group, kv, line, obj, on, output, refs, section, slot, stack } from "@/lib/content"

// Follows "Boxed Primitives" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/boxed_primitives, Apache-2.0). Lesson text and examples are original.

const boxedIntro = section("why-boxed-primitives", {
	transcript: `
		Primitive types like int can't be null. Usually that's good, but sometimes you need a number
		that might not be known yet.

		For that, Java has a matching type with a capital letter: \`Integer\`.
		An Integer holds an int, or it can hold null.

		This method takes a temperature that might be missing. It checks for null first, and otherwise prints the reading.
		These nullable versions are called **boxed primitives**, because the value sits inside a box that might be empty.
	`,
	code: {
		animation: stack(
			line("sig", ["void report(", slot("t", { prim: "int", boxed: "Integer" }), " temp) {"]),
			slot.optional("ifL", line("if", "    if (temp == null) {")),
			slot.optional("aL", line("a", '        IO.println("No reading yet");')),
			slot.optional("midL", line("else", ["    }", slot.optional("els", " else {")])),
			slot.optional("bL", line("b", '        IO.println("It is " + temp + " degrees");')),
			slot.optional("endL", line("end", "    }")),
			line("close", "}"),
		),
		flow: [
			on("Primitive").cursor("int"),
			on("capital").slots({ t: "boxed" }).cursor("Integer"),
			on("missing").slots({ ifL: "shown", midL: "shown" }).focus("if"),
			on("null").nth(3).slots({ aL: "shown" }).focus("if", "a"),
			on("otherwise").slots({ els: "shown", bL: "shown", endL: "shown" }).focus("else", "b"),
			on("box").nth(2).focus.all().sound("pop"),
		],
	},
	component: diagram({ a: refs({ temp: 21 }, {}, { label: "int" }), b: null }, [
		on("null")
			.nth(1)
			.state({ a: refs({ temp: 21 }, {}, { label: "int", note: "never null" }) }),
		on("Integer").state({
			b: refs({ temp: "@t" }, { t: obj("Integer", { "": 21 }) }, { label: "Integer", tones: { t: "on" } }),
		}),
		on("null")
			.nth(2)
			.state({ b: refs({ temp: null }, {}, { label: "Integer", tones: { temp: "warn" }, note: "or null" }) }),
		on("box")
			.nth(2)
			.state({
				b: refs(
					{ temp: "@t" },
					{ t: obj("Integer", { "": 21 }) },
					{ label: "Integer", tones: { t: "good" }, note: "a box" },
				),
			}),
		on("empty").state({
			b: refs({ temp: null }, {}, { label: "Integer", tones: { temp: "warn" }, note: "empty box" }),
		}),
	]),
})

/** int → Integer and friends, the first n pairs */
const partners = (n: number) =>
	kv(
		(
			[
				["int", "Integer"],
				["double", "Double"],
				["char", "Character"],
				["boolean", "Boolean"],
			] as const
		).slice(0, n),
	)

const theFourBoxes = section("the-boxed-types", {
	transcript: `
		Each primitive you know has a boxed partner. int goes with \`Integer\`, double with \`Double\`,
		char with \`Character\`, and boolean with \`Boolean\`.

		Each one can hold a regular value, or null.

		But be careful with math. Adding to an Integer that holds null crashes with a NullPointerException,
		because there's no number inside to add to. Check for null first, just as you would with a string.
	`,
	code: {
		animation: stack(
			line("i", "Integer count = 3;"),
			line("d", "Double price = null;"),
			line("c", "Character initial = 'Q';"),
			line("b", "Boolean done = null;"),
			slot.optional("bad1", line("bad1", "Integer missing = null;")),
			slot.optional(
				"bad2",
				line("bad2", ["IO.println(missing + 1);", slot.optional("err", "  // NullPointerException")]),
			),
		),
		flow: [
			on("int").focus("i"),
			on("double").focus("d"),
			on("char").focus("c"),
			on("boolean").focus("b"),
			on("regular").bright("3"),
			on("null").nth(1).bright("null", { nth: 1 }),
			on("math").slots({ bad1: "shown", bad2: "shown" }).focus("bad1", "bad2"),
			on("crashes").slots({ err: "shown" }).squiggle("missing + 1", { color: "red" }).sound("doom"),
		],
	},
	component: diagram({ a: partners(1), b: null }, [
		on("double").state({ a: partners(2) }),
		on("char").state({ a: partners(3) }),
		on("boolean").state({ a: partners(4) }),
		on("regular").state({ b: refs({ count: "@c" }, { c: obj("Integer", { "": 3 }) }) }),
		on("null")
			.nth(1)
			.state({ b: refs({ count: "@c", price: null }, { c: obj("Integer", { "": 3 }) }) }),
		on("math").state({ b: refs({ missing: null }, {}, { note: "missing + 1?" }) }),
		on("crashes").state({
			b: refs({ missing: null }, {}, { tones: { missing: "bad" }, crossed: ["missing"], note: "NullPointerException" }),
		}),
		on("Check").state({ b: refs({ missing: null }, {}, { tones: { missing: "warn" }, note: "check first" }) }),
	]),
})

const conversions = section("boxing-and-unboxing", {
	transcript: `
		Java converts between the two automatically.

		Assign an int to an Integer, and it gets put in a box. That's called **boxing**.

		Use an Integer where an int is expected, like in math, and the value comes back out.
		That's **unboxing**. The same works for Boolean in an if, and the other boxed types too.

		Just remember that unboxing a null can't give you a value, so it crashes.
	`,
	code: {
		animation: stack(
			line("prim", "int apples = 4;"),
			slot.optional("box", line("box", "Integer boxed = apples;")),
			slot.optional("unbox", line("unbox", ["int total = boxed * 2;", slot.optional("o1", output("8"))])),
			slot.optional("bool", line("bool", 'Boolean ready = true;  if (ready) IO.println("Go!");')),
			slot.optional(
				"bad",
				line("bad", ["Integer nothing = null;  int n = nothing;", slot.optional("err", "  // crash")]),
			),
		),
		flow: [
			on("automatically").focus("prim"),
			on("box").nth(1).slots({ box: "shown" }).focus("box"),
			on("expected").slots({ unbox: "shown" }).focus("unbox").cursor("boxed", { nth: 2 }),
			on("out").slots({ o1: "shown" }).sound("pop"),
			on("if").nth(1).slots({ bool: "shown" }).focus("bool"),
			on("remember").slots({ bad: "shown" }).focus("bad"),
			on("crashes").slots({ err: "shown" }).squiggle("int n = nothing", { color: "red" }).sound("doom"),
		],
	},
	component: diagram({ a: refs({ apples: 4 }), b: null }, [
		on("automatically").state({ a: refs({ apples: 4 }, {}, { note: "a plain int" }) }),
		on("box")
			.nth(1)
			.state({
				a: refs({ apples: 4, boxed: "@b" }, { b: obj("Integer", { "": 4 }) }, { tones: { b: "on" }, note: "boxing" }),
			}),
		on("expected").state({
			a: refs({ apples: 4, boxed: "@b", total: "" }, { b: obj("Integer", { "": 4 }) }, { tones: { boxed: "on" } }),
		}),
		on("out").state({
			a: refs(
				{ apples: 4, boxed: "@b", total: 8 },
				{ b: obj("Integer", { "": 4 }) },
				{ tones: { total: "good" }, note: "unboxing" },
			),
		}),
		on("if")
			.nth(1)
			.state({ b: refs({ ready: "@r" }, { r: obj("Boolean", { "": "true" }) }, { note: "unboxed in if" }) }),
		on("remember").state({ b: refs({ nothing: null, n: "" }, {}, { tones: { nothing: "warn" } }) }),
		on("crashes").state({
			b: refs({ nothing: null, n: "" }, {}, { tones: { nothing: "bad" }, crossed: ["nothing"], note: "crash" }),
		}),
	]),
})

const boxedArrays = section("arrays-of-boxed-primitives", {
	transcript: `
		Arrays don't get that automatic treatment. An array of ints and an array of Integers are different types,
		and you can't assign one to the other.

		To convert, make a new array of the right size and copy the items over with a loop.
		Each assignment inside the loop boxes one value at a time.
		The same trick works in the other direction, unboxing each item.
	`,
	code: {
		animation: stack(
			line("a", "int[] small = { 1, 2, 3 };"),
			line("b", [
				"Integer[] big = ",
				slot.optional("nw", "new Integer["),
				"small",
				slot.optional("nw", ".length]"),
				";",
				slot.optional("err", "  // error!"),
			]),
			slot.optional("for", line("for", "for (int i = 0; i < small.length; i++) {")),
			slot.optional("set", line("set", "    big[i] = small[i];")),
			slot.optional("end", line("end", "}")),
		),
		flow: [
			on("different").bright("int[]").bright("Integer[]"),
			on("assign").slots({ err: "shown" }).squiggle("small;", { color: "red" }).sound("error"),
			on("convert").slots({ nw: "shown", err: "hidden" }).focus("b"),
			on("loop").nth(1).slots({ for: "shown", end: "shown" }).focus("for", "end"),
			on("boxes").slots({ set: "shown" }).focus("set").sound("success"),
			on("direction").focus.all(),
		],
	},
})

export default chapter(
	"boxed-primitives",
	"Boxed Primitives",
	[
		group("boxed-basics", "Boxed Primitives", [boxedIntro, theFourBoxes]),
		group("boxed-conversions", "Boxing and Unboxing", [conversions, boxedArrays]),
	],
	{ description: "Integer, Double, Character and Boolean: primitives that can be null", order: 22 },
)

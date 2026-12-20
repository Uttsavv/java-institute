import { arr, chapter, diagram, group, kv, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Arrays II" in Modern Java by Ethan McCue (https://javabook.mccue.dev/arrays_ii, Apache-2.0).
// Lesson text and examples are original.

const sizedArrays = section("arrays-sized-by-need", {
	transcript: `
		Array initializers are great when you know every value up front. Often you don't.

		Maybe you need one slot for every second in an hour. That's three thousand six hundred values.
		Nobody wants to type those out.

		Instead, use \`new\`, which you met briefly in the arrays chapter: the element type, then the size in square brackets.
		The size doesn't have to be a literal, either. It can come from a variable,
		like a number the user typed in.
	`,
	code: {
		animation: stack(
			line("decl", "boolean[] ticks = new boolean[3600];"),
			slot.optional("ask", line("ask", 'int guests = Integer.parseInt(IO.readln("Guests? "));')),
			slot.optional("names", line("names", "String[] names = new String[guests];")),
		),
		flow: [
			on("initializers").focus("decl"),
			on("thousand").bright("3600"),
			on("element").cursor("boolean", { nth: 2 }),
			on("brackets").bright("[3600]"),
			on("variable").slots({ ask: "shown" }).focus("ask"),
			on("typed").slots({ names: "shown" }).focus("names").cursor("guests", { nth: 2 }),
		],
	},
})

/** Array type → what a new one is full of, the first n types; `over` replaces some values */
const defaultsOf = (n: number, over: Record<string, string> = {}, o: Parameters<typeof kv>[1] = {}) =>
	kv(
		(
			[
				["int[]", "all 0"],
				["double[]", "all 0.0"],
				["boolean[]", "all false"],
				["String[]", "all null"],
				["Integer[]", "all null"],
			] as const
		)
			.slice(0, n)
			.map(([k, v]) => [k, over[k] ?? v] as const),
		o,
	)

const defaults = section("array-default-values", {
	transcript: `
		Before you put anything in, every element already has a default value, and it depends on the type.

		Numbers start at zero. A double array is full of zero point zero.
		Boolean arrays start out false.

		Every other type starts as **null**. That includes strings, and yes, even boxed types like Integer.
		An Integer array is not full of zeros. It's full of nulls.
	`,
	code: {
		animation: stack(
			line("i", ["int[] a = new int[3];", slot.optional("o1", "  // all 0")]),
			line("d", ["double[] b = new double[3];", slot.optional("o2", "  // all 0.0")]),
			line("z", ["boolean[] c = new boolean[3];", slot.optional("o3", "  // all false")]),
			line("s", ["String[] d = new String[3];", slot.optional("o4", "  // all null")]),
			line("w", ["Integer[] e = new Integer[3];", slot.optional("o5", "  // all null")]),
		),
		flow: [
			on("default").focus("i", "d", "z", "s", "w"),
			on("Numbers").slots({ o1: "shown" }).focus("i"),
			on("double").slots({ o2: "shown" }).focus("d"),
			on("false").slots({ o3: "shown" }).focus("z"),
			on("null").nth(1).slots({ o4: "shown" }).focus("s"),
			on("Integer").nth(1).slots({ o5: "shown" }).focus("w"),
			on("nulls").sound("pop"),
		],
	},
	component: diagram({ a: defaultsOf(1, { "int[]": "all ?" }) }, [
		on("default").state({ a: defaultsOf(1, { "int[]": "all ?" }, { tones: { "int[]": "on" }, note: "already set" }) }),
		on("Numbers").state({ a: defaultsOf(1, {}, { tones: { "int[]": "good" } }) }),
		on("double").state({ a: defaultsOf(2, {}, { tones: { "double[]": "good" } }) }),
		on("false").state({ a: defaultsOf(3, {}, { tones: { "boolean[]": "good" } }) }),
		on("null")
			.nth(1)
			.state({ a: defaultsOf(4, {}, { tones: { "String[]": "on" } }) }),
		on("Integer")
			.nth(1)
			.state({ a: defaultsOf(5, {}, { tones: { "Integer[]": "warn" } }) }),
		on("nulls").state({ a: defaultsOf(5, {}, { tones: { "Integer[]": "on" }, note: "not zeros" }) }),
	]),
})

const populating = section("populating-arrays", {
	transcript: `
		When the defaults aren't what you want, fill the array yourself. A for loop is perfect for this.

		Loop over every index, from zero up to the length, and assign a value at each one.
		Here each slot gets its index times ten, so the array holds zero, ten, twenty, thirty and forty.

		Create with a size, then populate with a loop. You'll use that pattern constantly.
	`,
	code: {
		animation: stack(
			line("decl", "int[] tens = new int[5];"),
			slot.optional("for", line("for", "for (int i = 0; i < tens.length; i++) {")),
			slot.optional("set", line("set", "    tens[i] = i * 10;")),
			slot.optional("end", line("end", "}")),
			slot.optional(
				"p",
				line("p", ["IO.println(Arrays.toString(tens));", slot.optional("out", output("[0, 10, 20, 30, 40]"))]),
			),
		),
		flow: [
			on("defaults").focus("decl"),
			on("loop").nth(1).slots({ for: "shown", end: "shown" }).focus("for", "end"),
			on("from").cursor("i < tens.length"),
			on("assign").slots({ set: "shown" }).focus("set"),
			on("times").bright("i * 10"),
			on("holds").slots({ p: "shown", out: "shown" }).focus("p").sound("success"),
			on("pattern").focus.all(),
		],
	},
	component: diagram({ a: arr([0, 0, 0, 0, 0], { label: "tens", note: "all 0" }) }, [
		on("fill").state({ a: arr([0, 0, 0, 0, 0], { label: "tens", note: "fill it yourself" }) }),
		on("from").state({ a: arr([0, 0, 0, 0, 0], { label: "tens", ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("assign").state({ a: arr([0, 0, 0, 0, 0], { label: "tens", ptr: { i: 0 }, tones: { 0: "good" } }) }),
		on("times").state({
			a: arr([0, 10, 0, 0, 0], { label: "tens", ptr: { i: 1 }, tones: { 1: "good" }, note: "i * 10" }),
		}),
		on("holds").state({ a: arr([0, 10, 20, 0, 0], { label: "tens", ptr: { i: 2 }, tones: { 2: "good" } }) }),
		on("twenty").state({ a: arr([0, 10, 20, 30, 0], { label: "tens", ptr: { i: 3 }, tones: { 3: "good" } }) }),
		on("forty").state({ a: arr([0, 10, 20, 30, 40], { label: "tens", ptr: { i: 4 }, tones: { 4: "good" } }) }),
		on("pattern").state({ a: arr([0, 10, 20, 30, 40], { label: "tens", note: "size, then loop" }) }),
	]),
})

export default chapter(
	"arrays-ii",
	"Arrays II",
	[group("arrays-ii-sized", "Arrays II", [sizedArrays, defaults, populating])],
	{ description: "Arrays made by size, default values, and filling arrays with loops", order: 23 },
)

import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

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
})

export default chapter(
	"arrays-ii",
	"Arrays II",
	[group("arrays-ii-sized", "Arrays II", [sizedArrays, defaults, populating])],
	{ description: "Arrays made by size, default values, and filling arrays with loops", order: 23 },
)

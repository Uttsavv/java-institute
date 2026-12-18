import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Arrays" in Modern Java by Ethan McCue (https://javabook.mccue.dev/arrays, Apache-2.0).
// Lesson text and examples are original.

const initializers = section("array-initializers", {
	transcript: `
		So far each variable holds a single value. An **array** holds many values of the same type, in order.

		The type is written with square brackets: \`int[]\` means an array of ints.
		Curly braces with values inside create the array. That's an array initializer.

		Every array knows how many items it holds. Ask for its \`length\`.
	`,
	code: {
		animation: stack(
			line("decl", "int[] scores = { 90, 72, 85, 64 };"),
			slot.optional("len", line("len", ["IO.println(scores.length);", slot.optional("out", output("4"))])),
		),
		flow: [
			on("array").nth(1).focus("decl"),
			on("brackets").cursor("int[]"),
			on("Curly").bright("{ 90, 72, 85, 64 }"),
			on("knows").slots({ len: "shown" }).focus("len").cursor("length"),
			on("Ask").slots({ out: "shown" }),
		],
	},
})

const access = section("access-and-set", {
	transcript: `
		To read one item, put its **index** in square brackets after the name.
		Just like with strings, indexes start at zero. So index zero is ninety, and index two is eighty five.

		You can also change an item by assigning to an index.
		And asking for an index outside the array crashes the program.
	`,
	code: {
		animation: stack(
			line("decl", ["int[] scores = { ", slot("first", { old: "90", new: "100" }), ", 72, 85, 64 };"]),
			line("a", ["IO.println(scores[0]);", slot.optional("o1", output("90"))]),
			slot.optional("b", line("b", ["IO.println(scores[2]);", slot.optional("o2", output("85"))])),
			slot.optional("set", line("set", "scores[0] = 100;")),
			slot.optional(
				"bad",
				line("bad", ["IO.println(scores[4]);", slot.optional("o3", output("crash: index 4 out of bounds"))]),
			),
		),
		flow: [
			on("index").nth(1).cursor("[0]"),
			on("ninety").slots({ o1: "shown" }),
			on("eighty").slots({ b: "shown", o2: "shown" }).focus("b"),
			on("change").slots({ set: "shown" }).focus("set"),
			on("assigning").slots({ first: "new" }).bright("100"),
			on("outside").slots({ bad: "shown", o3: "shown" }).focus("bad").sound("doom"),
		],
	},
})

const aliasing = section("aliasing", {
	transcript: `
		Here's a surprise. Assigning an array to a second variable does not copy it.
		Both names now point at the **same** array. That's called aliasing.

		Change an item through one name, and you'll see the change through the other name too.

		Marking an array variable final stops you from pointing the name at a different array,
		but you can still change the items inside.
	`,
	code: {
		animation: stack(
			line("a", "int[] mine = { 1, 2, 3 };"),
			line("b", "int[] yours = mine;"),
			slot.optional("set", line("set", "yours[0] = 99;")),
			slot.optional("print", line("print", ["IO.println(mine[0]);", slot.optional("out", output("99"))])),
			slot.optional("fin", line("fin", "final int[] fixed = { 1, 2 };  fixed[0] = 5;  // allowed")),
		),
		flow: [
			on("copy").focus("b"),
			on("same").bright("mine", { nth: 2 }),
			on("Change").slots({ set: "shown" }).focus("set"),
			on("other").slots({ print: "shown", out: "shown" }).focus("print").sound("pop"),
			on("final").slots({ fin: "shown" }).focus("fin"),
		],
	},
})

const printing = section("printing-arrays", {
	transcript: `
		Printing an array directly gives you something strange, like a type code and a jumble of letters and numbers.

		To see the contents, use \`Arrays.toString\`.
		It formats the items in square brackets, separated by commas.
	`,
	code: {
		animation: stack(
			line("decl", "int[] scores = { 90, 72, 85 };"),
			line("p", [
				"IO.println(",
				slot("call", { raw: "scores", nice: "Arrays.toString(scores)" }),
				");",
				slot.optional("o1", output("[I@6d06d69c")),
				slot.optional("o2", output("[90, 72, 85]")),
			]),
		),
		flow: [
			on("strange").slots({ o1: "shown" }).sound("derp"),
			on("contents").slots({ call: "nice", o1: "hidden" }).cursor("Arrays.toString"),
			on("brackets").slots({ o2: "shown" }).sound("success"),
		],
	},
})

const withNew = section("new-arrays", {
	transcript: `
		If you know how big an array should be, but not what goes in it yet, create it with \`new\`.

		This makes an array of five ints. Each one starts at a **default value**: zero for numbers,
		false for booleans.

		An array can also be empty, with a length of zero. That's still a valid array.
	`,
	code: {
		animation: stack(
			line("decl", ["int[] slots = new int[5];"]),
			slot.optional(
				"p",
				line("p", ["IO.println(Arrays.toString(slots));", slot.optional("out", output("[0, 0, 0, 0, 0]"))]),
			),
			slot.optional("empty", line("empty", "int[] none = {};")),
			slot.optional("len", line("len", ["IO.println(none.length);", slot.optional("o2", output("0"))])),
		),
		flow: [
			on("new").nth(1).cursor("new"),
			on("five").bright("5"),
			on("default").slots({ p: "shown", out: "shown" }).focus("p"),
			on("empty").slots({ empty: "shown" }).focus("empty"),
			on("length").slots({ len: "shown", o2: "shown" }).focus("len"),
		],
	},
})

export default chapter(
	"arrays",
	"Arrays",
	[
		group("array-basics", "Arrays", [initializers, access, aliasing]),
		group("array-more", "Printing and Creating", [printing, withNew]),
	],
	{ description: "Array initializers, indexes, aliasing, printing and new", order: 14 },
)

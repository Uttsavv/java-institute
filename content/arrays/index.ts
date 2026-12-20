import { arr, chapter, diagram, graph, group, line, on, output, section, slot, stack, vars } from "@/lib/content"

// Follows "Arrays" in Modern Java by Ethan McCue (https://javabook.mccue.dev/arrays, Apache-2.0).
// Lesson text and examples are original.

type ArrOpts = NonNullable<Parameters<typeof arr>[1]>
type Cells = Parameters<typeof arr>[0]

const scores = (cells: Cells = [90, 72, 85, 64], o: ArrOpts = {}) => arr(cells, { label: "scores", ...o })
/** Two bare names with arrows into the array drawn beside them (two names, one array) */
const names = (top: string, bottom: string) =>
	graph(
		[top, bottom, ""],
		[
			[0, 2],
			[1, 2],
		],
		{
			layout: [
				[0, 0],
				[0, 3.4],
				[2.4, 1.7],
			],
			directed: true,
			bare: true,
			pad: [0.1, -1.35, 0.1, 0.6],
		},
	)
const all = (n: number, tone: NonNullable<ArrOpts["tones"]>[string]) =>
	Object.fromEntries(Array.from({ length: n }, (_, i) => [i, tone]))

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
	component: diagram({ a: vars({ score: 90 }, { label: "one value" }), b: null }, [
		on("many").state({ a: null, b: scores(undefined, { indices: false }) }),
		on("same").state({ b: scores(undefined, { indices: false, note: "all ints" }) }),
		on("order").state({ b: scores(undefined, { note: "all ints, in order" }) }),
		on("inside").state({ b: scores(undefined, { tones: all(4, "on") }) }),
		on("many")
			.nth(2)
			.state({ b: scores(undefined, { span: [0, 3] }) }),
		on("length").state({ b: scores(undefined, { span: [0, 3], note: "length 4" }) }),
	]),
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
	component: diagram({ a: scores() }, [
		on("item").state({ a: scores(undefined, { tones: { 1: "on" } }) }),
		on("zero").state({ a: scores(undefined, { tones: { 0: "on" }, note: "starts at 0" }) }),
		on("zero")
			.nth(2)
			.state({ a: scores(undefined, { ptr: { "[0]": 0 }, tones: { 0: "good" } }) }),
		on("two").state({ a: scores(undefined, { ptr: { "[2]": 2 }, tones: { 2: "good" } }) }),
		on("item")
			.nth(2)
			.state({ a: scores(undefined, { ptr: { "[0]": 0 }, tones: { 0: "on" } }) }),
		on("index")
			.nth(5)
			.state({ a: scores([100, 72, 85, 64], { ptr: { "[0]": 0 }, tones: { 0: "good" } }) }),
		on("asking").state({ a: scores([100, 72, 85, 64], { ptr: { "[4]": 4 }, ghosts: 1 }) }),
		on("crashes").state({ a: scores([100, 72, 85, 64], { ptr: { "[4]": 4 }, ghosts: 1, note: "out of bounds!" }) }),
	]),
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
			slot.optional("fin", line("fin", "final int[] fixed = { 1, 2 };")),
			slot.optional("fin", line("fin2", "fixed[0] = 5; // allowed")),
		),
		flow: [
			on("copy").focus("b"),
			on("same").bright("mine", { nth: 2 }),
			on("Change").slots({ set: "shown" }).focus("set"),
			on("other").slots({ print: "shown", out: "shown" }).focus("print").sound("pop"),
			on("final").slots({ fin: "shown" }).focus("fin", "fin2"),
		],
	},
	component: diagram({ a: null, b: arr([1, 2, 3], { label: "mine" }), c: null, beside: ["b"] }, [
		on("second").state({ c: vars({ yours: "?" }) }),
		on("Both").state({
			a: names("mine", "yours"),
			b: arr([1, 2, 3], { note: "two names, one array" }),
			c: null,
		}),
		on("called").state({ b: arr([1, 2, 3], { note: "aliasing" }) }),
		on("through").state({ b: arr([99, 2, 3], { tones: { 0: "on" }, note: "via yours" }) }),
		on("see").state({ b: arr([99, 2, 3], { tones: { 0: "good" }, note: "mine sees 99" }) }),
		on("Marking").state({ a: null, b: arr([1, 2], { label: "final\nfixed" }) }),
		on("different").state({ b: arr([1, 2], { label: "final\nfixed", note: "✗ point elsewhere" }) }),
		on("change")
			.nth(3)
			.state({ b: arr([5, 2], { label: "final\nfixed", tones: { 0: "good" }, note: "✓ change items" }) }),
	]),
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
			slot.optional("p", line("p", ["IO.println(slots[0]);", slot.optional("out", output("0"))])),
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
	component: diagram({ a: arr(["?", "?", "?", "?", "?"], { label: "slots", tones: all(5, "dim") }), b: null }, [
		on("makes").state({ a: arr([null, null, null, null, null], { label: "slots" }) }),
		on("starts").state({ a: arr([0, 0, 0, 0, 0], { label: "slots", tones: all(5, "on") }) }),
		on("false").state({ b: arr(["false", "false"], { label: "boolean[]" }) }),
		on("zero")
			.nth(2)
			.state({ b: arr([], { label: "none", note: "length 0" }) }),
	]),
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

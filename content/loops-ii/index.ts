import { arr, chapter, diagram, graph, grid, group, line, on, output, section, slot, stack, vars } from "@/lib/content"

// Follows "Loops II" in Modern Java by Ethan McCue (https://javabook.mccue.dev/loops_ii, Apache-2.0).
// Lesson text and examples are original.

type GraphOpts = NonNullable<Parameters<typeof graph>[2]>
type ArrOpts = NonNullable<Parameters<typeof arr>[1]>
type GridOpts = NonNullable<Parameters<typeof grid>[1]>

/** A for loop's parts: start once, then check → body → step → check again */
const forParts = (o: GraphOpts = {}) =>
	graph(
		["i=0", "i<3?", "body", "i++"],
		[
			[0, 1],
			[1, 2],
			[2, 3],
			[3, 1],
		],
		{
			layout: [
				[0, 0],
				[3.2, 0],
				[6.4, 0],
				[4.8, 2.8],
			],
			directed: true,
			pad: [0.4, 0.6, 0.3, 0.6],
			scale: 1.4,
			...o,
		},
	)
const parts3 = { 0: "pick", 1: "pick", 3: "pick" } as const
const scores = (o: ArrOpts = {}) => arr([90, 72, 85], { label: "scores", ...o })

/** The first n rows of a 4-row star triangle */
const stars = (n: number, o: GridOpts = {}) =>
	grid(
		Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) => (r < n && c <= r ? "*" : null))),
		{ indices: false, ...o },
	)

const forLoop = section("for-loops", {
	transcript: `
		Counting loops are so common that Java gives them their own syntax: the **for** loop.

		Compare it to the while loop you just saw. The three parts that were spread out
		now sit together in the parentheses, separated by semicolons.
		First the starting point, then the condition, then the step that runs after each pass.

		Same behavior, but everything about the counting is in one place.
	`,
	code: {
		animation: stack(
			slot("shape", {
				while: stack(
					line("init", "int i = 0;"),
					line("head", "while (i < 3) {"),
					line("body", "    IO.println(i);"),
					line("step", "    i++;"),
					line("close", "}"),
				),
				for: stack(
					line("fhead", "for (int i = 0; i < 3; i++) {"),
					line("fbody", ["    IO.println(i);", slot.optional("out", output("0 1 2"))]),
					line("fclose", "}"),
				),
			}),
		),
		base: { shape: "while" },
		flow: [
			on("together").slots({ shape: "for" }).cursor("for").sound("whoosh"),
			on("starting").bright("int i = 0"),
			on("condition").bright("i < 3"),
			on("step").bright("i++"),
			on("Same").slots({ out: "shown" }).sound("success"),
		],
	},
	component: diagram({ a: forParts(), b: null }, [
		on("three").state({ a: forParts({ tones: parts3 }) }),
		on("First").state({ a: forParts({ dot: 0, tones: { 0: "on" } }), b: vars({ i: 0 }) }),
		on("then").state({ a: forParts({ dot: 1, tones: { 0: "good", 1: "on" } }) }),
		on("runs").state({ a: forParts({ dot: 2, tones: { 0: "good", 1: "good", 2: "on" } }) }),
		on("each").state({ a: forParts({ dot: 3, tones: { 0: "good", 3: "on" } }), b: vars({ i: 1 }, { prev: { i: 0 } }) }),
		on("everything").state({ a: forParts({ tones: parts3, note: "all in one line" }), b: null }),
	]),
})

const forArrays = section("for-over-arrays", {
	transcript: `
		The for loop shines when walking through an array.
		Start at zero, stop before the length, and use the index to get each item.

		Here we add every score into a total. By convention, the index variable is called \`i\`,
		short for index. Use a better name when the loop gets complicated.

		Counting down is just as easy: start at the last index and go down to zero.
	`,
	code: {
		animation: stack(
			line("arr", "int[] scores = { 90, 72, 85 };"),
			line("total", "int total = 0;"),
			line("head", [
				"for (int i = ",
				slot("dir", { up: "0; i < scores.length; i++", down: "scores.length - 1; i >= 0; i--" }),
				") {",
			]),
			line("body", "    total += scores[i];"),
			line("close", "}"),
			line("p", ["IO.println(total);", slot.optional("out", output("247"))]),
		),
		flow: [
			on("walking").focus("head", "body", "close"),
			on("length").bright("scores.length"),
			on("total").nth(1).slots({ out: "shown" }).focus("body", "p"),
			on("convention").cursor("i", { nth: 1 }),
			on("down").nth(1).slots({ dir: "down" }).sound("whoosh"),
		],
	},
	component: diagram({ a: scores(), b: null }, [
		on("zero").state({ a: scores({ ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("before").state({ a: scores({ ptr: { i: 3 }, ghosts: 1, note: "stop: i < 3" }) }),
		on("index").state({ a: scores({ ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("item").state({ a: scores({ ptr: { i: 2 }, trail: { i: [0, 1] }, tones: { 2: "on" } }) }),
		on("add").state({ a: scores({ ptr: { i: 0 }, tones: { 0: "on" } }), b: vars({ total: 90 }) }),
		on("score").state({
			a: scores({ ptr: { i: 1 }, trail: { i: [0] }, tones: { 1: "on" } }),
			b: vars({ total: 162 }, { prev: { total: 90 } }),
		}),
		on("index")
			.nth(2)
			.state({
				a: scores({ ptr: { i: 2 }, trail: { i: [0, 1] }, tones: { 2: "on" } }),
				b: vars({ total: 247 }, { prev: { total: 162 }, tones: { total: "good" } }),
			}),
		on("last").state({ a: scores({ ptr: { i: 2 }, tones: { 2: "on" } }), b: null }),
		on("go").state({ a: scores({ ptr: { i: 1 }, trail: { i: [2] }, tones: { 1: "on" } }) }),
		on("zero")
			.nth(2)
			.state({ a: scores({ ptr: { i: 0 }, trail: { i: [2, 1] }, tones: { 0: "on" } }) }),
	]),
})

const triangles = section("drawing-triangles", {
	transcript: `
		Nested for loops are perfect for drawing shapes out of text.

		The outer loop picks the row. The inner loop prints one star for each position up to the row number.
		Row one gets one star, row two gets two, and so on, building a right triangle.

		Try changing the numbers and predicting the shape before you run it. That's how you get fluent.
	`,
	code: {
		animation: stack(
			line("outer", "for (int row = 1; row <= 4; row++) {"),
			line("inner", "    for (int col = 1; col <= row; col++) {"),
			line("star", '        IO.print("*");'),
			line("ic", "    }"),
			line("nl", "    IO.println();"),
			line("oc", "}"),
			slot.optional("r1", line("o1", "// *")),
			slot.optional("r2", line("o2", "// **")),
			slot.optional("r3", line("o3", "// ***")),
			slot.optional("r4", line("o4", "// ****")),
		),
		flow: [
			on("outer").focus("outer"),
			on("inner").focus("inner", "star"),
			on("Row").nth(3).slots({ r1: "shown" }).focus("o1"),
			on("row").nth(4).slots({ r2: "shown" }).focus("o2"),
			on("so").slots({ r3: "shown" }).focus("o3"),
			on("triangle").slots({ r4: "shown" }).focus("o1", "o2", "o3", "o4").sound("success"),
			on("predicting").focus.all(),
		],
	},
	component: diagram({ a: stars(0) }, [
		on("shapes").state({ a: stars(4, { note: "the goal" }) }),
		on("outer").state({ a: stars(0, { heads: { rows: [0] } }) }),
		on("star").state({ a: stars(1, { heads: { rows: [0] }, tones: { "0,0": "on" } }) }),
		on("gets").state({ a: stars(1, { tones: { "0,0": "good" } }) }),
		on("two")
			.nth(2)
			.state({ a: stars(2, { heads: { rows: [1] }, tones: { "1,0": "on", "1,1": "on" } }) }),
		on("building").state({ a: stars(3, { heads: { rows: [2] } }) }),
		on("changing").state({ a: stars(4, { note: "a right triangle" }) }),
	]),
})

const forDetails = section("for-loop-details", {
	transcript: `
		A few details about for loops.

		\`break\` and \`continue\` work exactly like they do in while loops.
		With continue, the step part still runs before the next check.

		You can use \`var\` for the counter. And any of the three parts can be left empty.
		A for loop with all three empty loops forever, just like while true.
	`,
	code: {
		animation: stack(
			line("a", "for (var i = 0; i < 10; i++) {"),
			line("b", "    if (i == 5) {"),
			line("b2", "        break;"),
			line("b3", "    }"),
			line("c", "    if (i % 2 == 0) {"),
			line("c2", "        continue;"),
			line("c3", "    }"),
			line("d", "    IO.println(i);"),
			line("e", "}"),
			slot.optional("forever", line("f", "for (;;) { /* forever */ }")),
		),
		flow: [
			on("break").nth(1).focus("b", "b2", "b3"),
			on("continue").nth(2).focus("c", "c2", "c3"),
			on("var").cursor("var"),
			on("empty").slots({ forever: "shown" }).focus("f"),
		],
	},
})

export default chapter(
	"loops-ii",
	"Loops II",
	[group("for", "For Loops", [forLoop, forArrays, triangles, forDetails])],
	{ description: "for loops, iterating arrays, and drawing with nested loops", order: 15 },
)

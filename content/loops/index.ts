import {
	arr,
	chapter,
	diagram,
	flow,
	graph,
	grid,
	group,
	line,
	on,
	output,
	section,
	slot,
	stack,
	vars,
} from "@/lib/content"

// Follows "Loops" in Modern Java by Ethan McCue (https://javabook.mccue.dev/loops, Apache-2.0).
// Lesson text and examples are original.

type GraphOpts = NonNullable<Parameters<typeof graph>[2]>
type GridOpts = NonNullable<Parameters<typeof grid>[1]>
type ArrOpts = NonNullable<Parameters<typeof arr>[1]>

/** A loop: check → body → step → back to the check; "end" leaves on false */
const cycle = (names: readonly string[], o: GraphOpts = {}) =>
	graph(
		names,
		[
			[0, 1],
			[1, 2],
			[2, 0],
			[0, 3],
		],
		{
			layout: [
				[0, 0],
				[2.8, 1.6],
				[0, 3.2],
				[-3, 0],
			],
			directed: true,
			pad: [0.4, 1.2, 0.3, 0.6],
			scale: 1.5,
			...o,
		},
	)
const counting = (o: GraphOpts = {}) => cycle(["≤ 3?", "print", "+1", "end"], o)
const asking = (o: GraphOpts = {}) =>
	graph(
		["true", "ask", "ok?", "out"],
		[
			[0, 1],
			[1, 2],
			[2, 0],
			[2, 3],
		],
		{
			layout: [
				[0, 0],
				[2.8, 1.6],
				[0, 3.2],
				[-3.2, 3.2],
			],
			directed: true,
			pad: [0.4, 1.2, 0.3, 0.6],
			scale: 1.5,
			...o,
		},
	)
/** while (n < 5): n++, skip the print when n == 3 (continue jumps back to the check) */
const skipper = (o: GraphOpts = {}) =>
	graph(
		["< 5?", "n++", "== 3?", "print"],
		[
			[0, 1],
			[1, 2],
			[2, 3],
			[3, 0],
			[2, 0],
		],
		{
			layout: [
				[0, 0],
				[3.6, 0],
				[3.6, 3.6],
				[0, 3.6],
			],
			directed: true,
			pad: [0.4, 1.2, 0.3, 0.6],
			scale: 1.5,
			...o,
		},
	)
const squares = (cells: Parameters<typeof grid>[0] | undefined, o: GridOpts = {}) =>
	grid(
		cells ?? [
			[null, null, null],
			[null, null, null],
			[null, null, null],
		],
		o,
	)
const ROW0 = { "0,0": "good", "0,1": "good", "0,2": "good" } as const
const loopWord = (o: ArrOpts = {}) => arr(["l", "o", "o", "p"], { label: "word", ...o })

const whileLoop = section("while", {
	transcript: `
		An if statement runs its block once, at most. A **while** loop keeps running its block,
		over and over, for as long as its condition stays true.

		Here we start at one. One is at most three, so we print it and add one.
		Then Java goes back to the top and checks again. Two, then three.
		When the count reaches four, the condition is false, and the loop ends.
	`,
	code: {
		animation: stack(
			line("decl", "int count = 1;"),
			line("while", "while (count <= 3) {"),
			line("print", [
				"    IO.println(count);",
				slot.optional("o1", output("1")),
				slot.optional("o2", output("2")),
				slot.optional("o3", output("3")),
			]),
			line("inc", "    count++;"),
			line("close", "}"),
		),
		flow: [
			on("while").nth(1).cursor("while"),
			on("condition").nth(1).bright("count <= 3"),
			on("Here").focus("decl"),
			on("print").nth(1).slots({ o1: "shown" }).focus("print", "inc"),
			on("top").focus("while"),
			on("Two").slots({ o1: "hidden", o2: "shown" }).focus("print"),
			on("three").nth(2).slots({ o2: "hidden", o3: "shown" }),
			on("four").focus("while").squiggle("count <= 3"),
			on("ends").focus.all().sound("success"),
		],
	},
	component: diagram({ a: counting({ hidden: ["2-0"] }), b: null }, [
		on("over").state({ a: counting({ edgeTones: { "2-0": "on" } }) }),
		on("start").state({ a: counting({ dot: 0 }), b: vars({ count: 1 }) }),
		on("most")
			.nth(2)
			.state({
				a: counting({ dot: 0, tones: { 0: "good" }, edgeTones: { "0-1": "good" } }),
			}),
		on("so").state({
			a: counting({
				dot: 1,
				tones: { 0: "good", 1: "good" },
				edgeTones: { "0-1": "good" },
			}),
		}),
		on("add").state({ a: counting({ dot: 2, tones: { 2: "on" } }), b: vars({ count: 2 }, { prev: { count: 1 } }) }),
		on("back").state({ a: counting({ dot: 0, edgeTones: { "2-0": "on" } }), b: vars({ count: 2 }) }),
		on("checks").state({
			a: counting({ dot: 0, tones: { 0: "good" }, edgeTones: { "0-1": "good" } }),
		}),
		on("count").state({ a: counting({ dot: 0 }), b: vars({ count: 4 }, { prev: { count: 3 } }) }),
		on("false").state({
			a: counting({
				dot: 3,
				tones: { 0: "bad", 3: "good" },
				edgeTones: { "0-3": "good" },
				edgeTags: { "0-3": "false" },
			}),
		}),
	]),
})

const endless = section("endless-loops-and-break", {
	transcript: `
		Forget to change the count, and the condition never becomes false. The loop runs forever.
		That's an **endless loop**, and your program will hang until you stop it.

		Sometimes you want a loop like that on purpose, with a way out.
		\`while (true)\` loops forever, and the **break** statement jumps out of the loop immediately.

		This loop keeps asking for a password until the person types the right one.
	`,
	code: {
		animation: stack(
			slot("shape", {
				forever: stack(
					line("fdecl", "int count = 1;"),
					line("fwhile", "while (count <= 3) {"),
					line("fprint", "    IO.println(count);"),
					line("fclose", "}"),
				),
				ask: stack(
					line("while", "while (true) {"),
					slot.optional("ask", line("ask", '    String guess = IO.readln("Password: ");')),
					slot.optional("check", line("check", '    if (guess.equals("swordfish")) {')),
					slot.optional("brk", line("brk", [slot("bi", { out: "    ", in: "        " }), "break;"])),
					slot.optional("check", line("endif", "    }")),
					line("close", "}"),
					slot.optional("after", line("after", 'IO.println("Welcome in!");')),
				),
			}),
		),
		flow: [
			on("Forget").focus("fprint").status("count <= 3", "running", { persist: true }),
			on("hang").sound("alarm"),
			on("purpose").slots({ shape: "ask" }).status.clear(),
			on("while").cursor("true"),
			on("break").nth(1).slots({ brk: "shown" }).focus("brk").bright("break"),
			on("immediately").slots({ after: "shown" }).focus("after"),
			on("password").nth(1).slots({ ask: "shown" }).focus("ask"),
			on("right").slots({ check: "shown", bi: "in" }).focus("check", "brk").sound("success"),
		],
	},
	component: diagram({ a: counting() }, [
		on("change").state({ a: counting({ tones: { 2: "bad" }, badges: { 2: "✗" }, badgeTones: { 2: "bad" } }) }),
		on("never").state({
			a: counting({
				tones: { 2: "bad", 3: "dim" },
				badges: { 2: "✗" },
				badgeTones: { 2: "bad" },
				edgeTones: { "0-3": "dim" },
			}),
		}),
		on("forever").state({
			a: counting({
				tones: { 2: "bad", 3: "dim" },
				badges: { 2: "✗" },
				badgeTones: { 2: "bad" },
				edgeTones: { "0-1": "warn", "1-2": "warn", "2-0": "warn", "0-3": "dim" },
				note: "never ends",
			}),
		}),
		on("way").state({ a: asking({ hidden: ["2-3"], hiddenNodes: [3] }) }),
		on("forever")
			.nth(2)
			.state({
				a: asking({
					hidden: ["2-3"],
					hiddenNodes: [3],
					edgeTones: { "0-1": "warn", "1-2": "warn", "2-0": "warn" },
				}),
			}),
		on("jumps").state({ a: asking({ edgeTones: { "2-3": "good" }, note: "break: leave the loop" }) }),
		on("asking").state({ a: asking({ dot: 1, note: "break: leave the loop" }) }),
		on("types").state({
			a: asking({
				dot: 3,
				tones: { 2: "good", 3: "good" },
				edgeTones: { "2-3": "good" },
				note: "break: leave the loop",
			}),
		}),
	]),
})

const continueStatement = section("continue", {
	transcript: `
		**continue** is break's gentler cousin. Instead of leaving the loop,
		it skips the rest of this pass and jumps straight back to the condition.

		This loop counts to five but skips three. When the number is three, continue jumps back,
		and the print never happens for that pass.
	`,
	code: {
		animation: stack(
			line("decl", "int n = 0;"),
			line("while", "while (n < 5) {"),
			line("inc", "    n++;"),
			line("if", "    if (n == 3) {"),
			line("cont", "        continue;"),
			line("endif", "    }"),
			line("print", ['    IO.print(n + " ");', slot.optional("out", output("1 2 4 5"))]),
			line("close", "}"),
		),
		flow: [
			on("continue").nth(1).cursor("continue"),
			on("skips").nth(1).focus("cont", "while"),
			on("three").nth(1).focus("if"),
			on("never").squiggle('IO.print(n + " ");').slots({ out: "shown" }),
		],
	},
	component: diagram({ a: skipper({ hidden: ["2-0"] }), b: null }, [
		on("rest").state({ a: skipper({ hidden: ["2-0"], tones: { 3: "dim" } }) }),
		on("back").state({
			a: skipper({ tones: { 3: "dim" }, edgeTones: { "2-0": "on" }, note: "continue = jump back to check" }),
		}),
		on("number").state({ a: skipper({ dot: 2, tones: { 2: "on" } }), b: vars({ n: 3 }) }),
		on("continue")
			.nth(2)
			.state({
				a: skipper({
					dot: 0,
					tones: { 3: "dim" },
					edgeTones: { "2-0": "good" },
					note: "continue = jump back to check",
				}),
			}),
	]),
})

const doWhile = section("do-while", {
	transcript: `
		A regular while loop checks its condition first, so its body might never run at all.

		A **do while** loop flips that around. The body runs once, and then the condition is checked.
		Use it when you always need at least one pass, like asking a question before you can check the answer.
	`,
	code: {
		animation: stack(
			line("decl", "String answer;"),
			line("do", "do {"),
			line("ask", '    answer = IO.readln("Your name? ");'),
			line("cond", "} while (answer.isBlank());"),
		),
		flow: [
			on("flips").cursor("do"),
			on("once").focus("ask"),
			on("checked").focus("cond"),
			on("asking").focus("ask", "cond"),
		],
	},
	component: diagram({ a: flow(["check", "body", "↺"], { label: "while" }), b: null }, [
		on("checks").state({ a: flow(["check", "body", "↺"], { label: "while", active: 0 }) }),
		on("never").state({ a: flow(["check", "body", "↺"], { label: "while", active: 0, note: "maybe 0 times" }) }),
		on("do").state({ b: flow(["body", "check", "↺"], { label: "do while" }) }),
		on("body")
			.nth(2)
			.state({ b: flow(["body", "check", "↺"], { label: "do while", active: 0 }) }),
		on("condition")
			.nth(2)
			.state({ b: flow(["body", "check", "↺"], { label: "do while", active: 1 }) }),
		on("least").state({ b: flow(["body", "check", "↺"], { label: "do while", active: 1, note: "at least once" }) }),
	]),
})

const nested = section("nested-loops-and-labels", {
	transcript: `
		Loops can go inside other loops. For every pass of the outer loop, the inner loop runs completely.
		This prints every pair of row and column, like the squares of a grid.

		A plain break only leaves the innermost loop.
		To break out of both at once, put a **label** on the outer loop, and break with that label's name.
	`,
	code: {
		animation: stack(
			line("r", "int row = 0;"),
			line("outer", [slot.optional("label", "grid: "), "while (row < 3) {"]),
			line("c", "    int col = 0;"),
			line("inner", "    while (col < 3) {"),
			slot.optional("stop", line("stop", "        if (row == 1 && col == 1) {")),
			slot.optional("stopBrk", line("stopBrk", "            break grid;")),
			slot.optional("stop", line("stopEnd", "        }")),
			line("print", '        IO.println(row + ", " + col);'),
			line("ci", "        col++;"),
			line("ic", "    }"),
			line("ri", "    row++;"),
			line("oc", "}"),
		),
		flow: [
			on("inside").focus("inner", "print", "ci", "ic"),
			on("outer").nth(1).focus("outer"),
			on("pair").focus("print"),
			on("innermost").focus("inner"),
			on("label").nth(1).slots({ label: "shown" }).cursor("grid:"),
			on("break").nth(3).slots({ stop: "shown" }).focus("stop"),
			on("name").slots({ stopBrk: "shown" }).focus("stopBrk").bright("break grid"),
		],
	},
	component: diagram({ a: squares(undefined) }, [
		on("every").state({ a: squares(undefined, { heads: { rows: [0] } }) }),
		on("inner").state({
			a: squares(
				[
					["0,0", "0,1", "0,2"],
					[null, null, null],
					[null, null, null],
				],
				{ heads: { rows: [0] }, tones: { "0,0": "on", "0,1": "on", "0,2": "on" } },
			),
		}),
		on("completely").state({
			a: squares(
				[
					["0,0", "0,1", "0,2"],
					["1,0", "1,1", "1,2"],
					[null, null, null],
				],
				{ heads: { rows: [1] }, tones: { ...ROW0, "1,0": "on", "1,1": "on", "1,2": "on" } },
			),
		}),
		on("prints").state({
			a: squares(
				[
					["0,0", "0,1", "0,2"],
					["1,0", "1,1", "1,2"],
					["2,0", "2,1", "2,2"],
				],
				{
					tones: { ...ROW0, "1,0": "good", "1,1": "good", "1,2": "good", "2,0": "good", "2,1": "good", "2,2": "good" },
				},
			),
		}),
		on("leaves").state({
			a: squares(
				[
					["0,0", "0,1", "0,2"],
					["1,0", "✗", null],
					["2,0", "2,1", "2,2"],
				],
				{
					tones: { ...ROW0, "1,0": "good", "1,1": "bad", "2,0": "good", "2,1": "good", "2,2": "good" },
					note: "inner loop only",
				},
			),
		}),
		on("both").state({
			a: squares(
				[
					["0,0", "0,1", "0,2"],
					["1,0", "✗", null],
					[null, null, null],
				],
				{ tones: { ...ROW0, "1,0": "good", "1,1": "bad" }, note: "break grid: both" },
			),
		}),
	]),
})

const iteration = section("iteration", {
	transcript: `
		A very common loop pattern is counting with an index variable.

		Counting up from zero lets you visit each character of a string, using charAt.
		The loop stops when the index reaches the string's length, which is one past the last valid index.

		Counting down works the same way, starting at the end and subtracting one each time.
	`,
	code: {
		animation: stack(
			line("word", 'String word = "loop";'),
			line("i", ["int i = ", slot("start", { up: "0", down: "word.length() - 1" }), ";"]),
			line("while", ["while (", slot("cond", { up: "i < word.length()", down: "i >= 0" }), ") {"]),
			line("print", [
				"    IO.print(word.charAt(i));",
				slot.optional("outUp", output("loop")),
				slot.optional("outDown", output("pool")),
			]),
			line("step", ["    ", slot("step", { up: "i++", down: "i--" }), ";"]),
			line("close", "}"),
		),
		flow: [
			on("index").nth(1).cursor("i", { nth: 1 }),
			on("character").nth(1).slots({ outUp: "shown" }).focus("print").cursor("charAt"),
			on("length").bright("i < word.length()"),
			on("down")
				.nth(1)
				.slots({ start: "down", cond: "down", step: "down", outUp: "hidden", outDown: "shown" })
				.sound("whoosh"),
			on("subtracting").cursor("i--"),
		],
	},
	component: diagram({ a: loopWord() }, [
		on("zero").state({ a: loopWord({ ptr: { i: 0 }, tones: { 0: "on" } }) }),
		on("visit").state({ a: loopWord({ ptr: { i: 1 }, trail: { i: [0] }, tones: { 1: "on" } }) }),
		on("string").state({ a: loopWord({ ptr: { i: 2 }, trail: { i: [0, 1] }, tones: { 2: "on" } }) }),
		on("charAt").state({ a: loopWord({ ptr: { i: 3 }, trail: { i: [0, 1, 2] }, tones: { 3: "on" } }) }),
		on("reaches").state({ a: loopWord({ ptr: { i: 4 }, ghosts: 1, note: "i = length: stop" }) }),
		on("past").state({ a: loopWord({ ptr: { i: 4 }, ghosts: 1, tones: { 3: "good" }, note: "one past the last" }) }),
		on("end").state({ a: loopWord({ ptr: { i: 3 }, tones: { 3: "on" } }) }),
		on("each")
			.nth(2)
			.state({ a: loopWord({ ptr: { i: 2 }, trail: { i: [3] }, tones: { 2: "on" } }) }),
	]),
})

export default chapter(
	"loops",
	"Loops",
	[
		group("repeat", "Repeating", [whileLoop, endless, continueStatement, doWhile]),
		group("loop-patterns", "Patterns", [nested, iteration]),
	],
	{ description: "while, break, continue, do while, labels and counting", order: 12 },
)

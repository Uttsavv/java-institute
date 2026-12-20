import { chapter, diagram, flow, graph, group, kv, line, on, output, section, slot, stack, vars } from "@/lib/content"

// Follows "Branching Paths" in Modern Java by Ethan McCue (https://javabook.mccue.dev/branching_paths, Apache-2.0).
// Lesson text and examples are original.

type GraphOpts = NonNullable<Parameters<typeof graph>[2]>
type KvOpts = NonNullable<Parameters<typeof kv>[1]>

/** if: check → block → next, with a "false" edge that skips the block */
const fork = (o: GraphOpts = {}) =>
	graph(
		["if", "{ }", "next"],
		[
			[0, 1],
			[1, 2],
			[0, 2],
		],
		{
			layout: [
				[0, 0],
				[3, 2.5],
				[0, 5],
			],
			directed: true,
			tags: { 0: "age ≥ 18?" },
			scale: 1.4,
			...o,
		},
	)

/** if / else: check → one of two blocks → next */
const fork2 = (o: GraphOpts = {}) =>
	graph(
		["if", "{ }", "else", "next"],
		[
			[0, 1],
			[0, 2],
			[1, 3],
			[2, 3],
		],
		{
			layout: [
				[1.8, 0],
				[0, 2.8],
				[3.6, 2.8],
				[1.8, 5.6],
			],
			directed: true,
			pad: [0.4, 1.2, 0.3, 0.6],
			scale: 1.3,
			...o,
		},
	)

const grades = (o: KvOpts = {}) =>
	kv(
		[
			["score ≥ 90", "A"],
			["score ≥ 80", "B"],
			["score ≥ 70", "C"],
			["else", "Keep practicing"],
		],
		o,
	)

const ifStatement = section("if", {
	transcript: `
		Until now, every line of our programs ran, top to bottom, every time.
		Real programs make decisions.

		An **if** statement runs a block of code only when a condition is true.
		The condition goes in parentheses, and the code to run goes in curly braces.

		Here the age is twenty, which is at least eighteen, so the message prints.
		Change the age to fifteen, and the condition is false. The block is skipped, and nothing prints.
	`,
	code: {
		animation: stack(
			line("age", ["int age = ", slot("age", { adult: "20", teen: "15" }), ";"]),
			line("if", "if (age >= 18) {"),
			line("body", ['    IO.println("Vote!");', slot.optional("out", output("Vote!"))]),
			line("close", "}"),
		),
		flow: [
			on("decisions").focus("if", "body", "close"),
			on("condition").nth(1).cursor("age >= 18"),
			on("parentheses").bright("(age >= 18)"),
			on("braces").focus("body"),
			on("twenty").slots({ out: "shown" }).focus.all().sound("success"),
			on("fifteen").slots({ age: "teen", out: "hidden" }).bright("15"),
			on("skipped").focus("body").squiggle('IO.println("Vote!");'),
		],
	},
	component: diagram({ a: flow(["line 1", "line 2", "line 3"]), f: null, b: null }, [
		on("bottom").state({
			a: flow(["line 1", "line 2", "line 3"], {
				active: 2,
				note: "every time",
			}),
		}),
		on("Real").state({ a: null, f: fork({ tags: {} }), b: vars({ age: 20 }) }),
		on("block").state({ f: fork({ tags: {}, tones: { 1: "on" } }) }),
		on("true").state({
			f: fork({
				tones: { 0: "on" },
				edgeTones: { "0-1": "good" },
			}),
		}),
		on("age").state({ f: fork({ dot: 0 }), b: vars({ age: 20 }) }),
		on("eighteen").state({
			f: fork({
				dot: 0,
				tones: { 0: "good" },
				edgeTones: { "0-1": "good" },
			}),
		}),
		on("message").state({
			f: fork({
				dot: 1,
				tones: { 0: "good", 1: "good" },
				edgeTones: { "0-1": "good" },
			}),
		}),
		on("Change").state({
			f: fork({ dot: 0 }),
			b: vars({ age: 15 }, { prev: { age: 20 } }),
		}),
		on("false").state({
			f: fork({
				dot: 0,
				tones: { 0: "bad" },
				edgeTones: { "0-2": "on" },
				edgeTags: { "0-2": "false" },
			}),
		}),
		on("block")
			.nth(2)
			.state({
				f: fork({
					dot: 0,
					tones: { 0: "bad", 1: "dim" },
					edgeTones: { "0-1": "dim", "0-2": "on" },
					edgeTags: { "0-2": "false" },
				}),
			}),
		on("nothing").state({
			f: fork({
				dot: 2,
				tones: { 0: "bad", 1: "dim", 2: "on" },
				edgeTones: { "0-1": "dim", "0-2": "good" },
				edgeTags: { "0-2": "false" },
			}),
		}),
	]),
})

const elseBranch = section("else", {
	transcript: `
		Often you want to do one thing or the other. That's what **else** is for.

		If the condition is true, the first block runs. Otherwise, the else block runs.
		Exactly one of the two always happens, never both.

		With fifteen, we now get a friendly message instead of silence.
	`,
	code: {
		animation: stack(
			line("age", "int age = 15;"),
			line("if", "if (age >= 18) {"),
			line("yes", '    IO.println("Vote!");'),
			line("mid", ["}", slot.optional("else", " else {")]),
			slot.optional("else", line("no", ['    IO.println("Not yet!");', slot.optional("out", output("Not yet!"))])),
			slot.optional("else", line("close", "}")),
		),
		flow: [
			on("else").nth(1).slots({ else: "shown" }).cursor("else").sound("pop"),
			on("first").focus("yes"),
			on("Otherwise").focus("no"),
			on("both").focus.all(),
			on("friendly").slots({ out: "shown" }).focus("no").sound("success"),
		],
	},
	component: diagram({ f: fork2({ hiddenNodes: [2], hidden: ["0-2", "2-3"] }), b: null }, [
		on("one").state({
			f: fork2({
				hiddenNodes: [2],
				hidden: ["0-2", "2-3"],
				tones: { 1: "on" },
			}),
		}),
		on("other").state({ f: fork2({ tones: { 2: "on" } }) }),
		on("true").state({
			f: fork2({
				tones: { 1: "good" },
				edgeTones: { "0-1": "good" },
				edgeTags: { "0-1": "true" },
			}),
		}),
		on("else")
			.nth(2)
			.state({
				f: fork2({
					tones: { 2: "on" },
					edgeTones: { "0-2": "on" },
					edgeTags: { "0-2": "false" },
				}),
			}),
		on("runs")
			.nth(2)
			.state({
				f: fork2({
					tones: { 2: "good" },
					edgeTones: { "0-2": "good" },
					edgeTags: { "0-2": "false" },
				}),
			}),
		on("two").state({
			f: fork2({ tones: { 1: "pick", 2: "pick" }, note: "exactly one runs" }),
		}),
		on("fifteen").state({ f: fork2({ dot: 0 }), b: vars({ age: 15 }) }),
		on("instead").state({
			f: fork2({
				dot: 2,
				tones: { 0: "bad", 1: "dim", 2: "good" },
				edgeTones: { "0-1": "dim", "0-2": "good" },
				edgeTags: { "0-2": "false" },
			}),
		}),
	]),
})

const elseIf = section("else-if", {
	transcript: `
		When there are more than two possibilities, chain them with **else if**.

		Java checks each condition from top to bottom and runs the first block whose condition is true.
		Everything after that is skipped.

		A score of eighty five fails the first check, passes the second, and prints B.
		The final else catches anything that didn't match.
	`,
	code: {
		animation: stack(
			line("score", "int score = 85;"),
			line("a", "if (score >= 90) {"),
			line("pa", '    IO.println("A");'),
			line("b", "} else if (score >= 80) {"),
			line("pb", ['    IO.println("B");', slot.optional("out", output("B"))]),
			line("c", "} else if (score >= 70) {"),
			line("pc", '    IO.println("C");'),
			line("d", "} else {"),
			line("pd", '    IO.println("Keep practicing");'),
			line("close", "}"),
		),
		flow: [
			on("chain").cursor("else if"),
			on("top").focus("a", "b", "c"),
			on("fails").focus("a").squiggle("score >= 90"),
			on("passes").focus("b").bright("score >= 80"),
			on("prints").slots({ out: "shown" }).focus("pb").sound("success"),
			on("catches").focus("d", "pd"),
		],
	},
	component: diagram({ a: grades(), b: vars({ score: 85 }) }, [
		on("checks").state({ a: grades({ tones: { "score ≥ 90": "on" } }) }),
		on("condition").state({
			a: grades({ tones: { "score ≥ 90": "dim", "score ≥ 80": "on" } }),
		}),
		on("bottom").state({
			a: grades({
				tones: { "score ≥ 90": "dim", "score ≥ 80": "dim", "score ≥ 70": "on" },
			}),
		}),
		on("first").state({
			a: grades({ tones: { "score ≥ 80": "good" }, note: "first true wins" }),
		}),
		on("skipped").state({
			a: grades({
				tones: { "score ≥ 80": "good", "score ≥ 70": "dim", else: "dim" },
				note: "rest skipped",
			}),
		}),
		on("score").state({ a: grades(), b: vars({ score: 85 }) }),
		on("first")
			.nth(2)
			.state({ a: grades({ tones: { "score ≥ 90": "bad" } }) }),
		on("second").state({
			a: grades({ tones: { "score ≥ 90": "bad", "score ≥ 80": "good" } }),
		}),
		on("final").state({
			a: grades({
				tones: {
					"score ≥ 90": "bad",
					"score ≥ 80": "good",
					"score ≥ 70": "dim",
					else: "dim",
				},
			}),
		}),
		on("didn't").state({
			a: grades({ tones: { else: "warn" }, note: "if nothing matched" }),
		}),
	]),
})

const scope = section("scoped-variables", {
	transcript: `
		A variable declared inside curly braces only exists inside those braces. That region is its **scope**.

		So \`message\`, declared inside the if, can't be used after the closing brace.

		To use a value afterwards, declare the variable before the if, and assign it in each branch.
		Java checks that every path gives it a value, so this compiles.
	`,
	code: {
		animation: stack(
			line("age", "int age = 20;"),
			slot.optional("pre", line("pre", "String message;")),
			line("if", "if (age >= 18) {"),
			line("decl", ["    ", slot("type", { yes: "String ", no: "" }), 'message = "adult";']),
			slot.optional("els", line("else", "} else {")),
			slot.optional("els", line("decl2", '    message = "minor";')),
			line("close", "}"),
			line("use", ["IO.println(message);", slot.optional("out", output("adult"))]),
		),
		flow: [
			on("scope").focus("if", "decl", "close"),
			on("used").focus("use").squiggle("message", { nth: 2, color: "red" }).sound("error"),
			on("before").slots({ pre: "shown", type: "no" }).focus("pre"),
			on("each").slots({ els: "shown" }).focus("decl", "decl2"),
			on("compiles").slots({ out: "shown" }).focus("use").sound("success"),
		],
	},
	component: diagram({ a: vars({ age: 20 }, { label: "outside" }), b: null }, [
		on("variable").state({
			b: vars({ message: '"adult"' }, { label: "{ inside }" }),
		}),
		on("exists").state({
			b: vars({ message: '"adult"' }, { label: "{ inside }", note: "lives here" }),
		}),
		on("message").state({
			b: vars({ message: '"adult"' }, { label: "{ inside }", tones: { message: "on" } }),
		}),
		on("closing").state({
			a: vars({ age: 20, message: "✗" }, { label: "outside", tones: { message: "bad" }, note: "gone" }),
			b: null,
		}),
		on("declare")
			.after("afterwards")
			.state({
				a: vars({ age: 20, message: "?" }, { label: "outside", tones: { message: "warn" } }),
			}),
		on("assign").state({
			a: vars({ age: 20, message: '"adult"' }, { label: "outside", tones: { message: "on" } }),
		}),
		on("path").state({
			a: vars({ age: 20, message: '"adult"' }, { label: "outside", tones: { message: "good" }, note: "every path ✓" }),
		}),
	]),
})

const ternary = section("conditional-operator", {
	transcript: `
		For simple choices between two values, there's a shortcut: the **conditional operator**.

		Write a condition, a question mark, the value to use if it's true, a colon, and the value if it's false.

		It picks one of the two values, so it fits neatly on the right side of an equals sign.
	`,
	code: {
		animation: stack(
			line("age", "int age = 20;"),
			line("pick", "String label ="),
			line("pick2", '    age >= 18 ? "adult" : "minor";'),
		),
		flow: [
			on("shortcut").focus("pick", "pick2"),
			on("question").cursor("?"),
			on("use").bright('"adult"'),
			on("colon").cursor(":"),
			on("false").bright('"minor"'),
			on("picks").focus.all().sound("success"),
		],
	},
	component: diagram(
		{
			a: kv(
				[
					["true", "…"],
					["false", "…"],
				],
				{ label: "age ≥ 18 ?" },
			),
			c: null,
		},
		[
			on("value")
				.nth(2)
				.state({
					a: kv(
						[
							["true", '"adult"'],
							["false", "…"],
						],
						{ label: "age ≥ 18 ?", tones: { true: "on" } },
					),
				}),
			on("value")
				.nth(3)
				.state({
					a: kv(
						[
							["true", '"adult"'],
							["false", '"minor"'],
						],
						{ label: "age ≥ 18 ?", tones: { false: "on" } },
					),
				}),
			on("two")
				.nth(2)
				.state({
					a: kv(
						[
							["true", '"adult"'],
							["false", '"minor"'],
						],
						{
							label: "age ≥ 18 ?",
							tones: { true: "good", false: "dim" },
							note: "age is 20",
						},
					),
				}),
			on("equals").state({
				c: vars({ label: '"adult"' }, { tones: { label: "good" } }),
			}),
		],
	),
})

const booleanExpressions = section("boolean-expressions", {
	transcript: `
		One last tip. If an if statement only exists to produce true or false, you don't need it.

		The condition already is a boolean. Assign it directly.

		Both versions do the same thing, but the short one says it plainly.
	`,
	code: {
		animation: stack(
			slot("shape", {
				long: stack(
					line("l1", "boolean canVote;"),
					line("l2", "if (age >= 18) {"),
					line("l3", "    canVote = true;"),
					line("l4", "} else {"),
					line("l5", "    canVote = false;"),
					line("l6", "}"),
				),
				short: line("s1", "boolean canVote = age >= 18;"),
			}),
		),
		flow: [
			on("produce").focus("l3", "l5"),
			on("directly").slots({ shape: "short" }).bright("age >= 18").sound("success"),
		],
	},
})

export default chapter(
	"branching",
	"Branching Paths",
	[
		group("choices", "Making Choices", [ifStatement, elseBranch, elseIf]),
		group("branch-details", "Details", [scope, ternary, booleanExpressions]),
	],
	{
		description: "if, else, else if, scope and the conditional operator",
		order: 11,
	},
)

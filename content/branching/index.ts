import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Branching Paths" in Modern Java by Ethan McCue (https://javabook.mccue.dev/branching_paths, Apache-2.0).
// Lesson text and examples are original.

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
			line("body", ['    IO.println("You can vote!");', slot.optional("out", output("You can vote!"))]),
			line("close", "}"),
		),
		flow: [
			on("decisions").focus("if", "body", "close"),
			on("condition").nth(1).cursor("age >= 18"),
			on("parentheses").bright("(age >= 18)"),
			on("braces").focus("body"),
			on("twenty").slots({ out: "shown" }).focus.all().sound("success"),
			on("fifteen").slots({ age: "teen", out: "hidden" }).bright("15"),
			on("skipped").focus("body").squiggle('IO.println("You can vote!");'),
		],
	},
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
			line("yes", '    IO.println("You can vote!");'),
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
			slot("shape", {
				inside: stack(
					line("if", "if (age >= 18) {"),
					line("decl", '    String message = "adult";'),
					line("close", "}"),
					line("use", "IO.println(message);"),
				),
				outside: stack(
					line("pre", "String message;"),
					line("if", "if (age >= 18) {"),
					line("decl", '    message = "adult";'),
					line("else", "} else {"),
					line("decl2", '    message = "minor";'),
					line("close", "}"),
					line("use", ["IO.println(message);", slot.optional("out", output("adult"))]),
				),
			}),
		),
		flow: [
			on("scope").focus("if", "decl", "close"),
			on("used").focus("use").squiggle("message", { nth: 2, color: "red" }).sound("error"),
			on("before").slots({ shape: "outside" }).focus("pre"),
			on("branch").focus("decl", "decl2"),
			on("compiles").slots({ out: "shown" }).focus("use").sound("success"),
		],
	},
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
			line("pick", ['String label = age >= 18 ? "adult" : "minor";', slot.optional("out", output("adult"))]),
		),
		flow: [
			on("shortcut").focus("pick"),
			on("question").cursor("?"),
			on("true").bright('"adult"'),
			on("colon").cursor(":"),
			on("false").bright('"minor"'),
			on("picks").slots({ out: "shown" }).sound("success"),
		],
	},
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
	{ description: "if, else, else if, scope and the conditional operator", order: 11 },
)

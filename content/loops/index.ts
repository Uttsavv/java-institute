import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Loops" in Modern Java by Ethan McCue (https://javabook.mccue.dev/loops, Apache-2.0).
// Lesson text and examples are original.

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
					line("decl", "int count = 1;"),
					line("while", "while (count <= 3) {"),
					line("print", "    IO.println(count);"),
					line("close", "}"),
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
			on("Forget").focus("print").status("count <= 3", "running", { persist: true }),
			on("hang").sound("alarm"),
			on("purpose").slots({ shape: "ask" }).status.clear(),
			on("while").cursor("true"),
			on("break").nth(1).slots({ brk: "shown" }).focus("brk").bright("break"),
			on("immediately").slots({ after: "shown" }).focus("after"),
			on("password").nth(1).slots({ ask: "shown" }).focus("ask"),
			on("right").slots({ check: "shown", bi: "in" }).focus("check", "brk").sound("success"),
		],
	},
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
			line("ask", '    answer = IO.readln("Continue? (y/n) ");'),
			line("cond", '} while (!answer.equals("y") && !answer.equals("n"));'),
		),
		flow: [
			on("flips").cursor("do"),
			on("once").focus("ask"),
			on("checked").focus("cond"),
			on("asking").focus("ask", "cond"),
		],
	},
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
			line("print", ['        IO.println(row + ", " + col);', slot.optional("out", output("0, 0 ... 2, 2"))]),
			line("ci", "        col++;"),
			line("ic", "    }"),
			line("ri", "    row++;"),
			line("oc", "}"),
		),
		flow: [
			on("inside").focus("inner", "print", "ci", "ic"),
			on("outer").nth(1).focus("outer"),
			on("pair").slots({ out: "shown" }).focus("print"),
			on("innermost").focus("inner"),
			on("label").nth(1).slots({ label: "shown" }).cursor("grid:"),
			on("break").nth(3).slots({ stop: "shown", out: "hidden" }).focus("stop"),
			on("name").slots({ stopBrk: "shown" }).focus("stopBrk").bright("break grid"),
		],
	},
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

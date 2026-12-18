import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Standard Input" in Modern Java by Ethan McCue (https://javabook.mccue.dev/standard_input, Apache-2.0).
// Lesson text and examples are original.

const prompting = section("prompting", {
	since: { version: 25, feature: "IO.readln", note: "java.lang.IO: preview in 23 and 24 (as java.io.IO), final in 25" },
	transcript: `
		So far our programs talk, but they never listen. Let's fix that.

		\`IO.readln\` prints a question, then waits for the person at the keyboard to type an answer and press enter.
		Whatever they typed comes back as a String.

		Here, if they type Ada, the program says hello to Ada.
		Our programs can finally react to people.
	`,
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("ask", ['    String name = IO.readln("What is your name? ");', slot.optional("typed", output("Ada"))]),
			slot.optional(
				"greet",
				line("greet", ['    IO.println("Hello, " + name);', slot.optional("out", output("Hello, Ada"))]),
			),
			line("close", "}"),
		),
		flow: [
			on("listen").focus("ask"),
			on("question").bright('"What is your name? "'),
			on("waits").cursor("readln"),
			on("String").at("String", (t) => t.bright().cursor()),
			on("Ada").nth(1).slots({ typed: "shown" }),
			on("hello").slots({ greet: "shown", out: "shown" }).focus("greet").sound("success"),
		],
	},
})

const parsing = section("reading-numbers", {
	transcript: `
		\`readln\` always gives you a String, even if the person typed a number.
		The text four two is not the same as the number forty two.

		To turn it into an int, use \`Integer.parseInt\`.
		For a double, use \`Double.parseDouble\`.

		Now we can do real math with it.
		But if someone types something that isn't a number, like the word potato, the program crashes.
		Later in the book we'll learn how to handle that gracefully.
	`,
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("ask", ['    String ageText = IO.readln("How old are you? ");', slot.optional("typed", output("42"))]),
			slot.optional("parse", line("parse", "    int age = Integer.parseInt(ageText);")),
			slot.optional(
				"dbl",
				stack(
					line("dbl", "    double height = Double.parseDouble("),
					line("dbl2", '        IO.readln("Height in meters? "));'),
				),
			),
			slot.optional(
				"math",
				line("math", ['    IO.println("Next year: " + (age + 1));', slot.optional("out", output("Next year: 43"))]),
			),
			line("close", "}"),
		),
		flow: [
			on("String").nth(1).slots({ typed: "shown" }).cursor("String"),
			on("forty").squiggle("ageText"),
			on("Integer.parseInt").slots({ parse: "shown" }).focus("parse").cursor("parseInt"),
			on("Double.parseDouble").slots({ dbl: "shown" }).focus("dbl", "dbl2").cursor("parseDouble"),
			on("math").slots({ math: "shown", out: "shown" }).focus("math").sound("success"),
			on("potato").focus("parse").squiggle("Integer.parseInt(ageText)", { color: "red" }).sound("doom"),
		],
	},
})

export default chapter("standard-input", "Standard Input", [group("input", "Talking Back", [prompting, parsing])], {
	description: "Asking questions with IO.readln and reading numbers",
	order: 10,
})

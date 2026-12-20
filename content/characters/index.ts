import { arr, chapter, diagram, group, kv, line, on, output, section, slot, stack, vars } from "@/lib/content"

// Follows "Characters" in Modern Java by Ethan McCue (https://javabook.mccue.dev/characters, Apache-2.0).
// Lesson text and examples are original.

const chars = section("char", {
	transcript: `
		A single letter or symbol has the type \`char\`, short for character.

		To write one, put it between **single quotes**.
		That's called a character literal, just like a number written in your code is an integer literal.

		Single quotes hold exactly one character. For longer text we'll use strings, in the next chapter.
	`,
	code: {
		animation: stack(
			line("a", "char grade = 'A';"),
			slot.optional("b", line("b", "char symbol = '&';")),
			slot.optional("bad", line("bad", "char word = 'hello';")),
		),
		flow: [
			on("char").nth(1).cursor("char"),
			on("quotes")
				.nth(1)
				.at("'A'", (t) => t.bright().cursor()),
			on("literal").nth(1).slots({ b: "shown" }),
			on("exactly").slots({ bad: "shown" }).focus("bad").squiggle("'hello'", { color: "red" }).sound("error"),
		],
	},
})

const esc: [string, string][] = [
	["\\n", "new line"],
	["\\'", "'"],
	["\\\\", "\\"],
]

const escapes = section("escape-sequences", {
	transcript: `
		Some characters can't be typed directly between the quotes.

		A new line is written as a backslash followed by \`n\`.
		The backslash tells Java that the next letter is special. This is called an **escape sequence**.

		To get a single quote itself, escape it with a backslash.
		And to get a real backslash, you write two of them.
	`,
	code: {
		animation: stack(
			line("nl", "char newline = '\\n';"),
			slot.optional("q", line("q", "char quote = '\\'';")),
			slot.optional("bs", line("bs", "char backslash = '\\\\';")),
		),
		flow: [
			on("line").nth(1).focus("nl").cursor("'\\n'"),
			on("special").bright("\\n"),
			on("itself").slots({ q: "shown" }).focus("q"),
			on("two").slots({ bs: "shown" }).focus("bs").bright("\\\\"),
		],
	},
	component: diagram({ k: kv([["\\n", "?"]]) }, [
		on("line")
			.nth(1)
			.state({ k: kv(esc.slice(0, 1), { tones: { "\\n": "on" } }) }),
		on("special").state({ k: kv(esc.slice(0, 1), { note: "\\ = next is special" }) }),
		on("itself").state({ k: kv(esc.slice(0, 2), { tones: { "\\'": "on" } }) }),
		on("two").state({ k: kv(esc, { tones: { "\\\\": "on" } }) }),
	]),
})

const CODES = { 0: "97", 1: "98", 3: "103", 5: "122" }
const abc = (opts: Parameters<typeof arr>[1] = {}) => arr(["a", "b", "…", "g", "…", "z"], { indices: false, ...opts })

const charNumbers = section("chars-are-numbers", {
	transcript: `
		Secretly, every char is a number. The letter \`a\` is ninety seven, \`b\` is ninety eight, and so on.

		Assign a char to an int, and you can see the number.

		Because the letters of the alphabet are numbered in order, you can compare characters,
		for example to check whether one is a lowercase letter.
	`,
	code: {
		animation: stack(
			line("n", "int code = 'a';"),
			slot.optional("p", line("p", ["IO.println(code);", slot.optional("o1", output("97"))])),
			slot.optional("blank", line("blank", "")),
			slot.optional("c", line("c", "char letter = 'g';")),
			slot.optional(
				"check",
				stack(
					line("check", "IO.println(letter >= 'a'"),
					line("check2", ["    && letter <= 'z');", slot.optional("o2", output("true"))]),
				),
			),
		),
		flow: [
			on("number").nth(1).focus("n"),
			on("Assign").cursor("int"),
			on("see").slots({ p: "shown", o1: "shown" }).focus("p"),
			on("order").slots({ blank: "shown", c: "shown" }).focus("c"),
			on("compare").slots({ check: "shown" }).focus("check", "check2"),
			on("lowercase").slots({ o2: "shown" }).sound("success"),
		],
	},
	component: diagram({ order: ["a", "v"], a: abc() }, [
		on("seven").state({ a: abc({ under: { 0: "97" }, tones: { 0: "on" } }) }),
		on("eight").state({ a: abc({ under: { 0: "97", 1: "98" }, tones: { 1: "on" } }) }),
		on("so").state({ a: abc({ under: CODES }) }),
		on("see").state({ v: vars({ code: 97 }, { label: "int", note: "'a' as a number" }) }),
		on("order").state({ a: abc({ under: CODES, note: "in order" }), v: null }),
		on("compare").state({ a: abc({ under: CODES, ptr: { letter: 3 }, tones: { 3: "on" } }) }),
		on("check").state({ a: abc({ under: CODES, ptr: { letter: 3 }, span: [0, 5], tones: { 3: "on" } }) }),
		on("lowercase").state({
			a: abc({ under: CODES, ptr: { letter: 3 }, span: [0, 5], tones: { 3: "good" }, note: "g is between a and z" }),
		}),
	]),
})

export default chapter("characters", "Characters", [group("chars", "Characters", [chars, escapes, charNumbers])], {
	description: "char, character literals, escapes and their number values",
	order: 8,
})

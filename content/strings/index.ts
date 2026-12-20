import {
	arr,
	chapter,
	compare,
	diagram,
	flow,
	group,
	kv,
	line,
	on,
	output,
	section,
	slot,
	stack,
	vars,
} from "@/lib/content"

type ArrOpts = Parameters<typeof arr>[1]

// Follows "Strings" in Modern Java by Ethan McCue (https://javabook.mccue.dev/strings, Apache-2.0).
// Lesson text and examples are original.

const queen = (opts: ArrOpts = {}) => arr(["Q", "u", "e", "e", "n"], { label: "band", indices: false, ...opts })

const strings = section("string-literals", {
	transcript: `
		You've been using strings since our very first program.
		A \`String\` is text: a sequence of characters strung together.

		You write one with **double quotes**. That's a string literal.

		A string can also be empty, with nothing between the quotes. That's still a perfectly good String.
	`,
	code: {
		animation: stack(
			line("a", 'String band = "Queen";'),
			slot.optional("empty", line("empty", 'String nothing = "";')),
		),
		flow: [
			on("text").nth(1).cursor("String"),
			on("quotes").nth(1).bright('"Queen"'),
			on("empty").nth(1).slots({ empty: "shown" }).focus("empty").cursor('""'),
		],
	},
	component: diagram({ order: ["s", "e"] }, [
		on("strings").state({ s: queen() }),
		on("characters").state({
			s: queen({ tones: { 0: "on", 1: "on", 2: "on", 3: "on", 4: "on" }, note: "5 characters" }),
		}),
		on("quotes")
			.nth(1)
			.state({ s: queen({ note: 'written "Queen"' }) }),
		on("empty")
			.nth(1)
			.state({ e: arr([], { label: "nothing", indices: false, ghosts: 1, note: '"" holds no chars' }) }),
		on("good").state({ e: arr([], { label: "nothing", indices: false, ghosts: 1, note: "still a String" }) }),
	]),
})

const escapes = section("string-escapes", {
	since: {
		version: 15,
		feature: "Text blocks",
		note: "Preview in 13 and 14, final in 15. Escape sequences are as old as Java",
	},
	transcript: `
		Strings use the same escape sequences as chars.

		A double quote inside a string would end it early, so escape it with a backslash.
		And backslash \`n\` starts a new line.

		For text that spans many lines, use a **text block**, which starts and ends with three double quotes.
		Inside, you can write quotes and line breaks freely.
	`,
	code: {
		animation: stack(
			line("q", ['String t = "The \\"Great\\" Gatsby";', slot.optional("o1", output('The "Great" Gatsby'))]),
			slot.optional("nl", line("nl", 'String twoLines = "first\\nsecond";')),
			slot.optional("b1", line("b1", 'String poem = """')),
			slot.optional("b2", line("b2", "    Roses are red,")),
			slot.optional("b3", line("b3", '    "Java" is great.')),
			slot.optional("b4", line("b4", '    """;')),
		),
		flow: [
			on("early").focus("q").squiggle('\\"Great\\"'),
			on("backslash").nth(1).slots({ o1: "shown" }).bright('\\"', { nth: 1 }),
			on("line").nth(1).slots({ nl: "shown" }).focus("nl").cursor("\\n", { substring: true }),
			on("block").slots({ b1: "shown", b4: "shown" }).focus("b1", "b4"),
			on("three").cursor('"""'),
			on("Inside").nth(2).slots({ b2: "shown", b3: "shown" }).focus("b2", "b3"),
			on("freely").bright('"Java"'),
		],
	},
})

const concatenation = section("concatenation", {
	transcript: `
		The plus sign glues strings together. This is called **concatenation**.

		You can glue on other types too. Java turns the number into text first, then joins them.

		This is how you'll build most of your messages.
	`,
	code: {
		animation: stack(
			line("a", 'String greeting = "Hello, " + "Ada";'),
			slot.optional("b", line("b", "int age = 36;")),
			slot.optional("c", line("c", 'IO.println("Ada is " + age);')),
		),
		flow: [
			on("plus").cursor("+"),
			on("concatenation").sound("pop"),
			on("other").slots({ b: "shown", c: "shown" }).focus("b", "c"),
			on("joins").sound("success"),
		],
	},
	component: diagram({ order: ["a", "b"], a: flow(['"Hello, "', '+ "Ada"']) }, [
		on("glues").state({ a: flow(['"Hello, "', '+ "Ada"'], { active: 1 }) }),
		on("concatenation").state({ a: flow(['"Hello, "', '+ "Ada"', '"Hello, Ada"'], { active: 2 }) }),
		on("other").state({ b: flow(['"Ada is "', "+ 36"]) }),
		on("number").state({ b: flow(['"Ada is "', "+ 36", '"36"'], { active: 2, note: "number → text" }) }),
		on("joins").state({ b: flow(['"Ada is "', '+ "36"', '"Ada is 36"'], { active: 2 }) }),
	]),
})

const equality = section("string-equality", {
	transcript: `
		To check if two strings contain the same text, use \`.equals\`.

		Put one string on the left, then dot equals, and the other in parentheses.

		Do **not** use double equals for strings. Java allows it, but it asks a different question,
		and it will sometimes say false for two strings that look identical.
		For ints and chars, double equals is fine. Doubles are the exception you met earlier: check that they're close enough. For strings, always use equals.
	`,
	code: {
		animation: stack(
			line("a", 'String typed = "secret";'),
			line("b", 'boolean ok = typed.equals("secret");'),
			slot.optional("bad", line("bad", 'boolean risky = typed == "secret";')),
		),
		flow: [
			on("equals").nth(1).cursor("equals"),
			on("parentheses").bright('"secret"', { nth: 2 }),
			on("not").slots({ bad: "shown" }).focus("bad").squiggle("==", { color: "red" }).sound("error"),
			on("always").focus("b").cursor("equals"),
		],
	},
	component: diagram({ order: ["t", "r", "c", "k"], t: vars({ typed: '"secret"' }) }, [
		on("same").state({
			t: vars({ typed: '"secret"' }, { tones: { typed: "on" }, note: 'same text as "secret"?' }),
		}),
		on("parentheses").state({ r: kv([[".equals", "true"]], { tones: { ".equals": "good" } }) }),
		on("not").state({ r: null, c: compare("==", ".equals") }),
		on("different").state({
			c: compare("==", ".equals", { badNote: "same copy?", goodNote: "same text?" }),
		}),
		on("false").state({ r: kv([["==", "false ?!"]], { tones: { "==": "bad" }, note: "different copy" }) }),
		on("ints").state({ t: null, r: null, k: kv([["int, char", "=="]]) }),
		on("Doubles").state({
			k: kv([
				["int, char", "=="],
				["double", "close enough"],
			]),
		}),
		on("always").state({
			k: kv(
				[
					["int, char", "=="],
					["double", "close enough"],
					["String", ".equals"],
				],
				{ tones: { String: "good" } },
			),
		}),
	]),
})

const ALL7 = { 0: "on", 1: "on", 2: "on", 3: "on", 4: "on", 5: "on", 6: "on" } as const
const food = (opts: ArrOpts = {}) => arr(["p", "a", "n", "c", "a", "k", "e"], { indices: false, ...opts })

const lengthAndCharAt = section("length-and-charat", {
	transcript: `
		Strings come with useful abilities, called methods.

		\`length\` tells you how many characters a string has.
		Pancake has seven.

		\`charAt\` gives you the character at a position, called an **index**.
		Indexes start at zero, not one. So index zero is the letter p, and index six, the last one, is e.

		Ask for an index past the end, and your program crashes with an error.
	`,
	code: {
		animation: stack(
			line("a", 'String food = "pancake";'),
			slot.optional("len", line("len", ["IO.println(food.length());", slot.optional("o1", output("7"))])),
			slot.optional("c0", line("c0", ["IO.println(food.charAt(0));", slot.optional("o2", output("p"))])),
			slot.optional("c6", line("c6", ["IO.println(food.charAt(6));", slot.optional("o3", output("e"))])),
			slot.optional("c9", line("c9", ["IO.println(food.charAt(9));", slot.optional("o4", output("crash"))])),
		),
		flow: [
			on("length").nth(1).slots({ len: "shown" }).cursor("length"),
			on("seven").slots({ o1: "shown" }),
			on("charAt").nth(1).slots({ c0: "shown" }).cursor("charAt"),
			on("zero").nth(1).bright("0"),
			on("p").slots({ o2: "shown" }),
			on("six").slots({ c6: "shown", o3: "shown" }).focus("c6"),
			on("past").slots({ c9: "shown" }).focus("c9"),
			on("crashes").slots({ o4: "shown" }).sound("doom"),
		],
	},
	component: diagram({ s: food() }, [
		on("characters").state({ s: food({ tones: ALL7 }) }),
		on("seven").state({ s: food({ note: "length 7" }) }),
		on("index").state({ s: food({ indices: true }) }),
		on("zero")
			.nth(1)
			.state({ s: food({ indices: true, tones: { 0: "on" }, note: "starts at 0" }) }),
		on("zero")
			.nth(2)
			.state({ s: food({ indices: true, ptr: { charAt: 0 }, tones: { 0: "on" } }) }),
		on("p").state({ s: food({ indices: true, ptr: { charAt: 0 }, tones: { 0: "good" } }) }),
		on("six").state({ s: food({ indices: true, ptr: { charAt: 6 }, tones: { 6: "good" } }) }),
		on("last").state({ s: food({ indices: true, ptr: { charAt: 6 }, tones: { 6: "good" }, note: "last = 6" }) }),
		on("past").state({ s: food({ indices: true, ghosts: 3, ptr: { charAt: 9 } }) }),
		on("crashes").state({ s: food({ indices: true, ghosts: 3, ptr: { charAt: 9 }, note: "crash!" }) }),
	]),
})

export default chapter(
	"strings",
	"Strings",
	[
		group("text", "Writing Text", [strings, escapes, concatenation]),
		group("working-with-strings", "Working with Strings", [equality, lengthAndCharAt]),
	],
	{ description: "String literals, escapes, text blocks, +, equals, length and charAt", order: 9 },
)

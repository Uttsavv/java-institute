import { arr, chapter, diagram, flow, group, line, on, output, section, slot, stack, term } from "@/lib/content"

// Follows "First Steps" in Modern Java by Ethan McCue (https://javabook.mccue.dev/first_steps, Apache-2.0).
// Lesson text is original.

const helloWorld = section("hello-world", {
	since: { version: 25, note: "Compact source files and instance main methods: preview in 21 to 24, final in 25" },
	transcript: `
		Here is a complete Java program. Every programmer's first program, in fact.

		The outer part, \`void main()\`, is where Java starts running your code.
		We'll learn what each word means later. For now, think of it as the front door.

		Everything between the curly braces is what actually happens.
		And right now, only one thing happens: \`IO.println\` displays the text in quotes on the screen.

		Let's run it.
	`,
	code: {
		animation: stack(
			line("main", ["void main() ", "{"]),
			line("print", '    IO.println("Hello, World!");'),
			line("close", "}"),
		),
		flow: [
			on("complete").focus.all(),
			on("outer").focus("main", "close"),
			on("starts").cursor("main"),
			on("door").glow("void main()"),
			on("Everything").focus("print").bright("{").bright("}"),
			on("one").focus("print"),
			on("IO.println").cursor("IO.println"),
			on("quotes").at('"Hello, World!"', (t) => t.bright().cursor()),
			on("run").nth(2).focus.all().sound("success").burst("Hello", "✨"),
		],
	},
	component: diagram({ order: ["p", "t"], p: flow(["Java", "main()", "println", "screen"]) }, [
		on("starts").state({ p: flow(["Java", "main()", "println", "screen"], { active: 1 }) }),
		on("door").state({ p: flow(["Java", "main()", "println", "screen"], { active: 1, note: "the front door" }) }),
		on("IO.println").state({ p: flow(["Java", "main()", "println", "screen"], { active: 2 }) }),
		on("screen").state({ p: flow(["Java", "main()", "println", "screen"], { active: 3 }) }),
		on("run")
			.nth(2)
			.state({ t: term([{ cmd: "java Main.java", out: ["Hello, World!"], tone: "good" }]) }),
	]),
})

const printAndPrintln = section("print-and-println", {
	since: {
		version: 25,
		feature: "IO.println",
		note: "java.lang.IO: preview in 23 and 24 (as java.io.IO), final in 25",
	},
	transcript: `
		That name, \`println\`, is short for **print line**.
		It prints your text, and then moves to a new line.

		Its sibling, \`IO.print\`, prints the text but stays on the same line.

		So these three statements print \`Hello,\`, then \`World\`, then an exclamation mark,
		and only the last one ends the line.
		The result is exactly what our first program printed.
	`,
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("one", ["    IO.", slot("first", { println: 'println("Hello, World!");', print: 'print("Hello, ");' })]),
			slot.optional("two", line("two", '    IO.print("World");')),
			slot.optional("three", line("three", '    IO.println("!");')),
			line("close", "}"),
			slot.optional("blank", line("blank", "")),
			slot.optional("out", line("output", ["// output: ", output("Hello, World!")])),
		),
		flow: [
			on("println").cursor("println"),
			on("line")
				.nth(1)
				.at("println", (t) => t.bright()),
			on("sibling").slots({ first: "print" }).cursor("print"),
			on("stays").focus("one"),
			on("three").slots({ two: "shown", three: "shown" }).focus("one", "two", "three"),
			on("Hello").bright('"Hello, "'),
			on("World").nth(1).bright('"World"'),
			on("exclamation").cursor('"!"'),
			on("last").focus("three").cursor("println"),
			on("result").slots({ blank: "shown", out: "shown" }).focus.all().sound("success"),
		],
	},
	component: diagram({ order: ["a", "b", "s"], a: arr(["text", "↵"], { label: "println", indices: false }) }, [
		on("line")
			.nth(1)
			.state({
				a: arr(["text", "↵"], { label: "println", indices: false, tones: { 1: "on" }, note: "then a new line" }),
			}),
		on("sibling").state({
			a: arr(["text", "↵"], { label: "println", indices: false }),
			b: arr(["text"], { label: "print", indices: false }),
		}),
		on("stays").state({ b: arr(["text"], { label: "print", indices: false, tones: { 0: "on" }, note: "same line" }) }),
		on("three").state({ a: null, b: null, s: arr([], { label: "screen", indices: false, ghosts: 3 }) }),
		on("Hello").state({ s: arr(["Hello,"], { label: "screen", indices: false, ghosts: 2, tones: { 0: "on" } }) }),
		on("World")
			.nth(1)
			.state({ s: arr(["Hello,", "World"], { label: "screen", indices: false, ghosts: 1, tones: { 1: "on" } }) }),
		on("exclamation").state({
			s: arr(["Hello,", "World", "!"], { label: "screen", indices: false, tones: { 2: "on" } }),
		}),
		on("ends").state({
			s: arr(["Hello,", "World", "!", "↵"], { label: "screen", indices: false, tones: { 3: "on" } }),
		}),
		on("result").state({
			s: arr(["Hello,", "World", "!", "↵"], {
				label: "screen",
				indices: false,
				tones: { 0: "good", 1: "good", 2: "good" },
				note: "one line",
			}),
		}),
	]),
})

const comments = section("comments", {
	transcript: `
		Code is written for computers, but it's read by people.
		So Java lets you leave notes called **comments**.

		Two slashes start a comment. Java ignores everything after them, until the end of that line.

		You can also put two slashes in front of real code. That's called **commenting out** a line.
		The code is still there, but Java skips it, so nothing says goodbye.

		For longer notes, a slash star starts a comment and a star slash ends it,
		and everything in between is ignored, across as many lines as you like.
	`,
	code: {
		animation: stack(
			line("main", "void main() {"),
			slot.optional("m1", line("m1", "    /*")),
			slot.optional(
				"mid",
				stack(line("m2", "        A note that is long enough"), line("m3", "        to need more than one line.")),
			),
			slot.optional("m4", line("m4", "    */")),
			slot.optional("note", line("note", "    // Greet the world")),
			line("hello", '    IO.println("Hello, World!");'),
			slot.optional(
				"bye",
				line("bye", ["    ", slot("byeComment", { off: "", on: "// " }), 'IO.println("Goodbye!");']),
			),
			line("close", "}"),
		),
		flow: [
			on("comments").slots({ note: "shown" }).focus("note").sound("pop"),
			on("slashes").cursor("//"),
			on("ignores").focus("note").bright("Greet the world"),
			on("front").slots({ bye: "shown" }).focus("bye"),
			on("commenting").slots({ byeComment: "on" }).cursor("//", { nth: 2 }),
			on("skips").focus("bye").squiggle('IO.println("Goodbye!");'),
			on("star").nth(2).slots({ m1: "shown" }).cursor("/*"),
			on("ends").slots({ m4: "shown" }).cursor("*/"),
			on("between").slots({ mid: "shown" }).focus("m2", "m3"),
		],
	},
})

const stmt = (ends: string[], opts: Parameters<typeof arr>[1] = {}) =>
	arr(["IO.print(", '"Hello, "', ")", ...ends], { indices: false, ...opts })

const semicolons = section("semicolons", {
	transcript: `
		Notice the semicolon at the end of the line.
		It tells Java that a **statement** is finished.
		A statement is one complete instruction, like "print this".

		A statement doesn't have to fit on one line.
		Here the same statement is spread over three lines, and Java is perfectly happy,
		because it waits for the semicolon.

		Forget the semicolon, and Java gets confused and refuses to run your program.
		An extra semicolon, on the other hand, is allowed. It's an empty statement that does nothing.
	`,
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("open", [
				"    IO.print(",
				slot("layout", { oneLine: '"Hello, ")', multi: "" }),
				slot("semi1", { yes: ";", no: "" }),
			]),
			slot.optional("arg", line("arg", '        "Hello, "')),
			slot.optional("closeParen", line("closeParen", ["    )", slot("semi2", { yes: ";", no: "", extra: ";;" })])),
			line("close", "}"),
		),
		flow: [
			on("semicolon").at(";", (t) => t.bright().cursor()),
			on("statement").focus("open"),
			on("spread")
				.slots({ layout: "multi", semi1: "no", arg: "shown", closeParen: "shown" })
				.focus("open", "arg", "closeParen"),
			on("waits").cursor(";"),
			on("Forget").slots({ semi2: "no" }).squiggle(")", { color: "red", nth: 2 }).sound("error"),
			on("extra").slots({ semi2: "extra" }).cursor(";;"),
			on("nothing").bright(";;"),
		],
	},
	component: diagram({ s: stmt([";"], { tones: { 3: "on" } }) }, [
		on("statement").state({ s: stmt([";"], { span: [0, 3], note: "one statement" }) }),
		on("instruction").state({ s: stmt([";"], { span: [0, 3], note: "one instruction" }) }),
		on("spread").state({ s: stmt([";"], { span: [0, 3], under: { 0: "line 1", 1: "line 2", 2: "line 3" } }) }),
		on("waits").state({ s: stmt([";"], { ptr: { end: 3 }, tones: { 3: "good" } }) }),
		on("Forget").state({ s: stmt([";"], { crossed: [3], note: "never ends" }) }),
		on("extra").state({ s: stmt([";", ";"], { tones: { 4: "dim" } }) }),
		on("empty").state({ s: stmt([";", ";"], { tones: { 4: "dim" }, under: { 4: "empty" } }) }),
	]),
})

const formatting = section("formatting", {
	transcript: `
		One more habit before we move on: formatting.

		Java doesn't care much about spaces and line breaks. This messy version still runs.
		But people care. Code that's hard to read is hard to fix, and hard for others to help you with.

		So after every opening curly brace, indent the code inside by one level, and put the closing brace on its own line.
		Every example in this course follows that rule, and yours should too.
	`,
	code: {
		animation: stack(
			slot("shape", {
				messy: stack(line("sig", "void main()"), line("open", "{"), line("body", 'IO.println("Hello, World!");}')),
				tidy: stack(line("sig", "void main() {"), line("body", '    IO.println("Hello, World!");'), line("close", "}")),
			}),
		),
		base: { shape: "tidy" },
		flow: [
			on("messy").slots({ shape: "messy" }).sound("derp"),
			on("runs").status("IO.println", "success"),
			on("hard").nth(1).squiggle('IO.println("Hello, World!");}', { color: "red" }),
			on("indent").slots({ shape: "tidy" }).focus("body").sound("success"),
			on("closing").focus("close").cursor("}"),
		],
	},
})

export default chapter(
	"first-steps",
	"First Steps",
	[
		group("first-program", "Your First Program", [helloWorld, printAndPrintln]),
		group("ground-rules", "Ground Rules", [comments, semicolons, formatting]),
	],
	{ description: "Hello World, printing, comments, semicolons and formatting", order: 3 },
)

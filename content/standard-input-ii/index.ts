import { chapter, diagram, graph, group, line, on, output, section, slot, stack, vars } from "@/lib/content"

// Follows "Standard Input II" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/standard_input_ii, Apache-2.0). Lesson text and examples are original.

type GraphOpts = NonNullable<Parameters<typeof graph>[2]>

/** ask → check → done, or → retry (hint or catch) → back to ask */
const askLoop = (retry: string, o: GraphOpts = {}) =>
	graph(
		["ask", retry === "catch" ? "parse" : "ok?", retry, "done"],
		[
			[0, 1],
			[1, 3],
			[1, 2],
			[2, 0],
		],
		{
			layout: [
				[0, 0],
				[3.2, 0],
				[1.6, 2.6],
				[6.4, 0],
			],
			directed: true,
			pad: [0.4, 1.2, 0.3, 0.6],
			scale: 1.3,
			...o,
		},
	)

const reprompting = section("reprompting", {
	transcript: `
		When someone types something unexpected, your program shouldn't just give up.
		It's friendlier to explain the problem and ask again.

		A loop handles this nicely. Ask the question. If the answer is valid, deal with it and break out.
		Otherwise, print a hint and continue, which jumps back to the top of the loop and asks again.
	`,
	code: {
		animation: stack(
			line("while", "while (true) {"),
			line("ask", '    String reply = IO.readln("Tea or coffee? ");'),
			line("c1", '    if (reply.equals("tea")) {'),
			line("b1", '        IO.println("Kettle\'s on");'),
			line("c2", '    } else if (reply.equals("coffee")) {'),
			line("b2", '        IO.println("Brewing");'),
			line("c3", "    } else {"),
			line("hint", '        IO.println("Please type tea or coffee");'),
			line("cont", "        continue;"),
			line("c3End", "    }"),
			line("brk", "    break;"),
			line("end", "}"),
		),
		flow: [
			on("unexpected").focus("c3", "hint"),
			on("loop").nth(1).focus("while", "end").cursor("while"),
			on("question").focus("ask"),
			on("valid").focus("c1", "b1", "c2", "b2"),
			on("break").focus("brk").cursor("break"),
			on("hint").focus("hint", "cont").cursor("continue"),
			on("top").focus("while", "ask"),
		],
	},
	component: diagram({ a: askLoop("hint"), b: null }, [
		on("explain").state({ a: askLoop("hint", { tones: { 2: "on" } }) }),
		on("again")
			.nth(1)
			.state({ a: askLoop("hint", { tones: { 0: "on" }, edgeTones: { "2-0": "on" } }) }),
		on("nicely").state({ a: askLoop("hint", { note: "a loop" }) }),
		on("question").state({ a: askLoop("hint", { dot: 0, tones: { 0: "on" } }) }),
		on("valid").state({
			a: askLoop("hint", { dot: 1, tones: { 1: "on" } }),
			b: vars({ reply: '"tea"' }, { tones: { reply: "good" } }),
		}),
		on("break").state({ a: askLoop("hint", { dot: 3, tones: { 3: "good" }, edgeTones: { "1-3": "good" } }) }),
		on("hint").state({
			a: askLoop("hint", { dot: 2, tones: { 2: "warn" }, edgeTones: { "1-2": "warn" } }),
			b: vars({ reply: '"milk"' }, { tones: { reply: "bad" } }),
		}),
		on("top").state({ a: askLoop("hint", { dot: 0, tones: { 0: "on" }, edgeTones: { "2-0": "on" } }) }),
		on("asks").state({ a: askLoop("hint", { dot: 0, tones: { 0: "on" }, note: "asks again" }) }),
	]),
})

const delayed = section("reprompting-with-try-catch", {
	transcript: `
		Some bad answers crash your program instead. parseInt throws an exception when the text isn't a number.
		Wrap it in try, and in the catch block, continue so you ask again.

		Notice the variable is declared before the loop, without a value. That's **delayed assignment**, from back in the variables chapter.
		Java checks that the variable is definitely set before you use it.
		The only way out of this loop is the break, after a parse that worked, so it always is.
	`,
	code: {
		animation: stack(
			line("decl", "int age;"),
			line("while", "while (true) {"),
			line("ask", '    String reply = IO.readln("Your age? ");'),
			line("try", "    try {"),
			line("parse", "        age = Integer.parseInt(reply);"),
			line("catch", "    } catch (RuntimeException e) {"),
			line("msg", '        IO.println("Numbers only, please");'),
			line("cont", "        continue;"),
			line("tryEnd", "    }"),
			line("brk", "    break;"),
			line("end", "}"),
			line("use", 'IO.println("Next year you\'ll be " + (age + 1));'),
		),
		flow: [
			on("parseInt").focus("parse").cursor("Integer.parseInt"),
			on("Wrap").focus("try", "parse", "catch"),
			on("continue").focus("msg", "cont"),
			on("declared").focus("decl").cursor("int age"),
			on("delayed").bright("int age"),
			on("definitely").focus("use").bright("age + 1"),
			on("break").focus("parse", "brk").cursor("break"),
			on("always").focus("decl", "parse", "use").sound("success"),
		],
	},
	component: diagram({ a: askLoop("catch"), b: null }, [
		on("parseInt").state({ a: askLoop("catch", { dot: 1, tones: { 1: "on" } }) }),
		on("exception").state({ a: askLoop("catch", { dot: 1, tones: { 1: "bad" }, note: "throws" }) }),
		on("Wrap").state({ a: askLoop("catch", { dot: 1, tones: { 1: "on" }, note: "in a try" }) }),
		on("continue").state({ a: askLoop("catch", { dot: 2, tones: { 2: "warn" }, edgeTones: { "1-2": "warn" } }) }),
		on("again").state({ a: askLoop("catch", { dot: 0, tones: { 0: "on" }, edgeTones: { "2-0": "on" } }) }),
		on("declared").state({ b: vars({ age: "?" }, { note: "no value yet" }) }),
		on("delayed").state({ b: vars({ age: "?" }, { note: "delayed assignment" }) }),
		on("definitely").state({ b: vars({ age: "?" }, { tones: { age: "warn" }, note: "set before use?" }) }),
		on("break").state({ a: askLoop("catch", { dot: 3, tones: { 3: "good" }, edgeTones: { "1-3": "good" } }) }),
		on("worked").state({ b: vars({ age: 30 }, { tones: { age: "good" }, note: "always set" }) }),
	]),
})

const enumInput = section("enum-input", {
	transcript: `
		You can turn text into an enum value, too. Write the enum's name, then dot \`valueOf\`, and pass in the string.
		If the text doesn't match any variant, it throws, so the same try and catch loop works here.

		There's one snag, though. The text has to match exactly, capitals and all.
		To accept friendlier input, like a single letter, write your own method that maps strings to variants.
	`,
	code: {
		animation: stack(
			line("enum", "enum Size { SMALL, MEDIUM, LARGE }"),
			slot.optional("m1", line("m1", "Size toSize(String s) {")),
			slot.optional("m2", line("m2", '    if (s.equals("s")) return Size.SMALL;')),
			slot.optional("m3", line("m3", '    if (s.equals("m")) return Size.MEDIUM;')),
			slot.optional("m4", line("m4", '    if (s.equals("l")) return Size.LARGE;')),
			slot.optional("m5", line("m5", '    throw new RuntimeException("Unknown size");')),
			slot.optional("m6", line("m6", "}")),
			line("ask", 'String reply = IO.readln("Size? ");'),
			line("conv", ["Size size = ", slot("how", { builtin: "Size.valueOf(reply)", custom: "toSize(reply)" }), ";"]),
			line("print", ['IO.println("You chose " + size);', slot.optional("out", output("You chose LARGE"))]),
		),
		flow: [
			on("enum").nth(1).focus("enum"),
			on("valueOf").focus("conv").cursor("valueOf"),
			on("string").focus("ask", "conv").bright("reply", { nth: 2 }),
			on("throws").squiggle("Size.valueOf(reply)"),
			on("exactly").slots({ out: "shown" }).focus("print").bright("LARGE", { nth: 1 }),
			on("friendlier").slots({ m1: "shown", m6: "shown", out: "hidden" }).focus("m1"),
			on("single").slots({ m2: "shown", m3: "shown" }).focus("m2", "m3"),
			on("method").slots({ m4: "shown", m5: "shown" }).focus("m4", "m5"),
			on("strings").slots({ how: "custom" }).focus("conv").cursor("toSize(reply)"),
		],
	},
})

const leniency = section("leniency", {
	transcript: `
		Be forgiving about little mistakes. People add stray spaces, and they capitalize things unpredictably.

		Call strip on the input to trim spaces off both ends.
		Then compare with \`equalsIgnoreCase\`, so yes, YES, and Yes all count as the same answer.

		With just those two methods, far fewer people will ever see your error message.
	`,
	code: {
		animation: stack(
			line("ask", ['String reply = IO.readln("Continue? ")', slot.optional("strip", ".strip()"), ";"]),
			line("if", ["if (reply.", slot("cmp", { strict: "equals", loose: "equalsIgnoreCase" }), '("yes")) {']),
			line("yes", '    IO.println("Onward!");'),
			line("else", "} else {"),
			line("no", '    IO.println("Please answer yes or no");'),
			line("end", "}"),
		),
		flow: [
			on("forgiving").focus("ask", "if"),
			on("strip").slots({ strip: "shown" }).focus("ask").cursor(".strip()"),
			on("equalsIgnoreCase").slots({ cmp: "loose" }).focus("if").cursor("equalsIgnoreCase"),
			on("count").focus("if", "yes"),
			on("error").focus("no"),
		],
	},
})

const aggregating = section("aggregating-data", {
	transcript: `
		Ask several questions, and you end up with several variables.
		Add reprompting to each one, and main gets long very fast.

		It helps to move the asking into a method of its own. But a method can only return one value.
		Remember the fix from the classes chapter: make a class with a field for each answer,
		fill it in, and return the whole thing.
	`,
	code: {
		animation: stack(
			line("cls", "class Order {"),
			line("f1", "    String item;"),
			line("f2", "    int quantity;"),
			line("clsEnd", "}"),
			line("sig", "Order askForOrder() {"),
			line("note", "    // reprompting loops go in here"),
			line("mk", "    Order order = new Order();"),
			line("s1", '    order.item = IO.readln("Item? ");'),
			line("s2", "    order.quantity = Integer.parseInt("),
			line("s2b", '        IO.readln("How many? "));'),
			line("ret", "    return order;"),
			line("sigEnd", "}"),
			line("call", "Order order = askForOrder();"),
		),
		flow: [
			on("several").nth(2).focus("s1", "s2", "s2b"),
			on("reprompting").focus("note"),
			on("method").nth(1).focus("sig", "sigEnd"),
			on("one").nth(2).cursor("Order", { nth: 2 }),
			on("class").nth(2).focus("cls", "f1", "f2", "clsEnd"),
			on("fill").focus("mk", "s1", "s2", "s2b"),
			on("whole").focus("ret", "call").sound("success"),
		],
	},
})

export default chapter(
	"standard-input-ii",
	"Standard Input II",
	[
		group("asking-again", "Asking Again", [reprompting, delayed]),
		group("better-input", "Better Input", [enumInput, leniency, aggregating]),
	],
	{ description: "Reprompting, parsing enums, lenient input and grouping answers", order: 31 },
)

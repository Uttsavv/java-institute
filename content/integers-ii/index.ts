import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Integers II" in Modern Java by Ethan McCue (https://javabook.mccue.dev/integers_ii, Apache-2.0).
// Lesson text and examples are original.

const fromString = section("integer-from-string", {
	transcript: `
		You've already used \`Integer.parseInt\` to turn text into an int. It's a static method on the \`Integer\` class.

		If the text isn't a number, it throws a \`NumberFormatException\`.

		When the text comes from a person, you can catch just that exception and fall back to a default.
		Declare the variable first without a value, then assign it in both the try and the catch.
		Here the word banana can't be parsed, so we end up with one.
	`,
	code: {
		animation: stack(
			line("text", 'String text = "banana";'),
			slot.optional("decl", line("decl", "int count;")),
			slot.optional("try", line("try", "try {")),
			line("parse", [
				slot("indent", { flat: "int count = ", nested: "    int count = ", inner: "    count = " }),
				"Integer.parseInt(text);",
			]),
			slot.optional("catch", line("catch", "} catch (NumberFormatException e) {")),
			slot.optional("fallback", line("fallback", "    count = 1;")),
			slot.optional("end", line("end", "}")),
			slot.optional("print", line("print", ["IO.println(count);", slot.optional("out", output("1"))])),
		),
		flow: [
			on("static").cursor("Integer.parseInt"),
			on("throws").squiggle("Integer.parseInt(text)").sound("error"),
			on("catch")
				.nth(1)
				.slots({ try: "shown", catch: "shown", indent: "nested" })
				.focus("catch")
				.cursor("NumberFormatException"),
			on("fall").slots({ fallback: "shown", end: "shown" }).focus("fallback"),
			on("Declare").slots({ decl: "shown", indent: "inner" }).focus("decl"),
			on("both").focus("parse", "fallback"),
			on("banana").slots({ print: "shown", out: "shown" }).focus("print").sound("pop"),
		],
	},
})

const intToString = section("integer-to-string", {
	transcript: `
		Going the other way, from an int to a \`String\`, there are two common options.

		One is to add the number to an empty string. Java converts it as part of joining.

		The other is the static method \`Integer.toString\`. It says exactly what it does,
		which makes it a bit more direct. Both give you the same text, so pick whichever reads better to you.
	`,
	code: {
		animation: stack(
			line("n", "int lives = 3;"),
			slot.optional("a", line("a", ['String a = "" + lives;', slot.optional("o1", output('"3"'))])),
			slot.optional("b", line("b", ["String b = Integer.toString(lives);", slot.optional("o2", output('"3"'))])),
		),
		flow: [
			on("String").focus("n"),
			on("empty").slots({ a: "shown", o1: "shown" }).focus("a").cursor('""'),
			on("other").nth(2).slots({ b: "shown", o2: "shown" }).focus("b").cursor("Integer.toString"),
			on("same").focus.all(),
		],
	},
})

const hexLiterals = section("base-16-literals", {
	transcript: `
		Normally we count in base ten: zero through nine, then we wrap around to one zero.

		**Hexadecimal**, or base sixteen, keeps going a bit longer. After nine come the letters A through F,
		and only then do you wrap around. So F is fifteen, and one zero in hex means sixteen.

		In Java, start a number with zero x to write it in hex.
		Hex shows up a lot with colors, where each pair of digits is the amount of red, green, or blue.
	`,
	code: {
		animation: stack(
			slot.optional("a", line("a", ["int fifteen = 0xF;", slot.optional("o1", output("15"))])),
			slot.optional("b", line("b", ["int sixteen = 0x10;", slot.optional("o2", output("16"))])),
			slot.optional("c", line("c", ["int orange = 0xFF8800;", slot.optional("o3", output("16746496"))])),
		),
		flow: [
			on("Hexadecimal").slots({ a: "shown" }).focus("a"),
			on("fifteen").slots({ o1: "shown" }).cursor("0xF"),
			on("sixteen").nth(2).slots({ b: "shown", o2: "shown" }).focus("b"),
			on("x").cursor("0x", { substring: true, nth: 2 }),
			on("colors").slots({ c: "shown", o3: "shown" }).focus("c").bright("FF8800", { substring: true }),
		],
	},
})

const hexStrings = section("base-16-strings", {
	transcript: `
		To read hex out of a string, give \`parseInt\` a second argument: the base, sixteen.
		That turns the letter C into twelve.

		But it won't accept the zero x prefix. For that, use \`Integer.decode\`.
		It understands both hex with the prefix and ordinary numbers.

		To go from an int back to hex text, use \`Integer.toHexString\`. Two hundred fifty five becomes f f.
	`,
	code: {
		animation: stack(
			line("a", ['IO.println(Integer.parseInt("C", 16));', slot.optional("o1", output("12"))]),
			slot.optional("b", line("b", ['IO.println(Integer.decode("0xC"));', slot.optional("o2", output("12"))])),
			slot.optional("c", line("c", ['IO.println(Integer.decode("25"));', slot.optional("o3", output("25"))])),
			slot.optional("d", line("d", ["IO.println(Integer.toHexString(255));", slot.optional("o4", output("ff"))])),
		),
		flow: [
			on("base").cursor("16"),
			on("twelve").slots({ o1: "shown" }),
			on("prefix").nth(1).slots({ b: "shown" }).focus("b"),
			on("understands").slots({ o2: "shown" }).cursor("Integer.decode"),
			on("ordinary").slots({ c: "shown", o3: "shown" }).focus("c"),
			on("back").slots({ d: "shown" }).focus("d").cursor("Integer.toHexString"),
			on("becomes").slots({ o4: "shown" }).sound("success"),
		],
	},
})

const underscores = section("underscores-in-literals", {
	transcript: `
		Big numbers are hard to read. Is that a hundred million or a billion? You'd have to count the zeros.

		Java lets you put **underscores** between digits in a number literal.
		They don't change the value at all. They're just there to help your eyes, like commas in writing.

		It works in hex literals too, which makes long colors easier to split into their parts.
	`,
	code: {
		animation: stack(
			line("a", ["int population = ", slot("pop", { raw: "1000000000", nice: "1_000_000_000" }), ";"]),
			slot.optional("p", line("p", ["IO.println(population);", slot.optional("out", output("1000000000"))])),
			slot.optional("hex", line("hex", "int teal = 0x00_80_80;")),
		),
		flow: [
			on("count").bright("1000000000"),
			on("underscores").slots({ pop: "nice" }).bright("1_000_000_000"),
			on("value").slots({ p: "shown", out: "shown" }).focus("p"),
			on("hex").slots({ hex: "shown" }).focus("hex").cursor("0x00_80_80"),
		],
	},
})

export default chapter(
	"integers-ii",
	"Integers II",
	[
		group("int-strings", "Integers and Strings", [fromString, intToString]),
		group("int-hex", "Hex and Readable Literals", [hexLiterals, hexStrings, underscores]),
	],
	{ description: "Parse and print ints, base sixteen literals and strings, and underscores in literals", order: 47 },
)

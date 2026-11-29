import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Floating Point Numbers" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/floating_point_numbers, Apache-2.0). Lesson text and examples are original.

const doubles = section("double", {
	transcript: `
		Not every number is whole. For numbers with a decimal point, Java uses the type \`double\`.

		The name is short for double precision floating point,
		which is a fancy way of saying it can store fractions, very small numbers, and very large numbers.

		And remember our division problem? With doubles, seven divided by two really is three point five.
	`,
	code: {
		animation: stack(
			line("a", "double price = 4.99;"),
			slot.optional("b", line("b", "double temperature = -3.5;")),
			slot.optional("blank", line("blank", "")),
			slot.optional("div", line("div", ["IO.println(7.0 / 2.0);", slot.optional("out", output("3.5"))])),
		),
		flow: [
			on("decimal").focus("a").bright("4.99"),
			on("double").nth(1).cursor("double"),
			on("fractions").slots({ b: "shown" }),
			on("division").slots({ blank: "shown", div: "shown" }).focus("div"),
			on("really").slots({ out: "shown" }).sound("success"),
		],
	},
})

const accuracy = section("accuracy", {
	transcript: `
		Here's the catch. Doubles are not perfectly accurate.

		A double has a fixed amount of space, and most fractions can't be stored exactly in it.
		So point one plus point two gives a number that is very slightly off.

		Which means asking if that sum equals point three gives you false!
		When you compare doubles, check that they are close enough instead of exactly equal.
	`,
	code: {
		animation: stack(
			line("sum", ["double sum = 0.1 + 0.2;", slot.optional("o1", output("0.30000000000000004"))]),
			slot.optional("eq", line("eq", ["IO.println(sum == 0.3);", slot.optional("o2", output("false"))])),
			slot.optional(
				"close",
				line("close", ["IO.println(Math.abs(sum - 0.3) < 0.000001);", slot.optional("o3", output("true"))]),
			),
		),
		flow: [
			on("accurate").focus("sum"),
			on("plus").cursor("+"),
			on("off").slots({ o1: "shown" }).squiggle("sum").sound("derp"),
			on("equals").slots({ eq: "shown" }).cursor("=="),
			on("false").slots({ o2: "shown" }).sound("error"),
			on("close").slots({ close: "shown", o3: "shown" }).focus("close").sound("success"),
		],
	},
})

const weirdValues = section("nan-and-infinity", {
	transcript: `
		Doubles have a few strange values.

		Divide a positive number by zero and you get **Infinity**, bigger than any other number.
		Divide by zero from the negative side and you get negative infinity.

		And zero divided by zero gives \`NaN\`, which means **not a number**.
		NaN is so strange that it isn't even equal to itself.
		If you ever see it printed, something went wrong in your math.
	`,
	code: {
		animation: stack(
			line("inf", ["IO.println(1.0 / 0.0);", slot.optional("o1", output("Infinity"))]),
			slot.optional("neg", line("neg", ["IO.println(-1.0 / 0.0);", slot.optional("o2", output("-Infinity"))])),
			slot.optional("nan", line("nan", ["double nan = 0.0 / 0.0;", slot.optional("o3", output("NaN"))])),
			slot.optional("self", line("self", ["IO.println(nan == nan);", slot.optional("o4", output("false"))])),
		),
		flow: [
			on("positive").focus("inf"),
			on("Infinity").nth(1).slots({ o1: "shown" }),
			on("negative").slots({ neg: "shown", o2: "shown" }).focus("neg"),
			on("NaN").nth(1).slots({ nan: "shown", o3: "shown" }).focus("nan"),
			on("itself").slots({ self: "shown", o4: "shown" }).focus("self").sound("derp"),
		],
	},
})

const sqrt = section("square-root", {
	transcript: `
		Java comes with a toolbox of math functions in something called \`Math\`.

		The square root of a number is \`Math.sqrt\`, with the number in parentheses.
		The square root of sixteen is four point zero.

		You can put a whole expression inside, too. Java works out the inside first, then takes the root.
	`,
	code: {
		animation: stack(
			line("a", ["IO.println(Math.sqrt(16));", slot.optional("o1", output("4.0"))]),
			slot.optional("b", line("b", ["IO.println(Math.sqrt(9 * 4));", slot.optional("o2", output("6.0"))])),
		),
		flow: [
			on("Math").nth(1).cursor("Math"),
			on("root").nth(1).cursor("sqrt"),
			on("sixteen").bright("16"),
			on("four").slots({ o1: "shown" }),
			on("expression").slots({ b: "shown" }).focus("b").bright("9 * 4"),
			on("root").nth(3).slots({ o2: "shown" }).sound("success"),
		],
	},
})

const conversions = section("conversions", {
	transcript: `
		Moving between \`int\` and \`double\` works differently in each direction.

		An int always fits in a double, so Java converts it for you automatically.

		Going the other way could lose information, so Java makes you ask for it with a **cast**.
		Write the type you want, in parentheses, in front of the value.
		The decimal part is simply chopped off. Nine point nine becomes nine, not ten.

		One trap: dividing two ints still does integer division, even if you store the answer in a double.
		Cast one side first, and you get the real answer.
	`,
	code: {
		animation: stack(
			line("widen", ["int whole = 7;", "  double wide = whole;", slot.optional("o1", output("7.0"))]),
			slot.optional("narrow", line("narrow", ["int chopped = (int) 9.9;", slot.optional("o2", output("9"))])),
			slot.optional(
				"trap",
				line("trap", [
					"double half = ",
					slot.optional("cast", "(double) "),
					"7 / 2;",
					slot.optional("o3", output("3.0")),
					slot.optional("o4", output("3.5")),
				]),
			),
		),
		flow: [
			on("fits").focus("widen"),
			on("automatically").slots({ o1: "shown" }),
			on("cast").nth(1).slots({ narrow: "shown" }).focus("narrow").cursor("(int)"),
			on("chopped").slots({ o2: "shown" }).sound("pop"),
			on("trap").slots({ trap: "shown" }).focus("trap"),
			on("double").nth(3).slots({ o3: "shown" }).sound("derp"),
			on("Cast").nth(2).slots({ cast: "shown", o3: "hidden", o4: "shown" }).cursor("(double)").sound("success"),
		],
	},
})

export default chapter(
	"floating-point",
	"Floating Point Numbers",
	[
		group("doubles", "Doubles", [doubles, accuracy, weirdValues]),
		group("double-tools", "Math and Conversions", [sqrt, conversions]),
	],
	{ description: "double, inaccuracy, NaN, Infinity, Math.sqrt and casting", order: 7 },
)

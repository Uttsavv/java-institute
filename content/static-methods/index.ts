import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Static Methods" in Modern Java by Ethan McCue (https://javabook.mccue.dev/static_methods, Apache-2.0).
// Lesson text and examples are original.

const declaration = section("declaration-and-usage", {
	transcript: `
		Methods can be static too. A **static method** belongs to the class itself, not to any object,
		so you can call it from anywhere without making an instance first.

		To declare one, write static before the return type. Otherwise you name and write it like any other method.

		To call it, write the class name, a dot, and the method name. Here a hundred degrees Celsius
		converts to two hundred and twelve Fahrenheit.
	`,
	code: {
		animation: stack(
			line("class", "class Convert {"),
			line("sig", ["    ", slot.optional("st", "static "), "double toFahrenheit(double celsius) {"]),
			line("body", "        return celsius * 9 / 5 + 32;"),
			line("mEnd", "    }"),
			line("end", "}"),
			line("blank", ""),
			slot.optional(
				"call",
				line("call", ["IO.println(Convert.toFahrenheit(100));", slot.optional("out", output("212.0"))]),
			),
		),
		flow: [
			on("static").nth(1).focus("sig", "body", "mEnd"),
			on("instance").focus("class"),
			on("declare").slots({ st: "shown" }).cursor("static").sound("pop"),
			on("name").nth(1).cursor("toFahrenheit"),
			on("call").nth(2).slots({ call: "shown" }).focus("call").cursor("Convert.toFahrenheit"),
			on("converts").slots({ out: "shown" }).sound("success"),
		],
	},
})

const scope = section("scope", {
	transcript: `
		Inside a static method, you can use local variables and arguments as usual.
		You can also reach other static fields and static methods.

		What you can't reach are the regular, non static fields and methods.
		Those belong to a particular object, and a static method doesn't have one.
		Which object's field would it even use? So Java says they're simply not in scope.
	`,
	code: {
		animation: stack(
			line("class", "class Dice {"),
			line("sf", "    static int rolls = 0;"),
			line("f", "    int sides = 6;"),
			line("sig", "    static int roll() {"),
			line("ok", "        rolls++;"),
			slot.optional("bad", line("bad", "        return sides;  // error")),
			line("ret", "        return 4;"),
			line("mEnd", "    }"),
			line("end", "}"),
		),
		flow: [
			on("local").focus("sig", "ret"),
			on("reach").nth(1).focus("sf", "ok").bright("rolls++"),
			on("regular").slots({ bad: "shown" }).focus("f", "bad"),
			on("particular").cursor("int sides"),
			on("scope").squiggle("return sides").sound("error"),
		],
	},
})

const mathClass = section("math", {
	transcript: `
		Remember Math dot sqrt, from square roots? **Math** turns out to be a whole class full of static methods for numbers.

		Math dot max gives you the larger of two values. Math dot abs drops the minus sign.
		Math dot sqrt handles roots, and pow handles powers.

		You never create a Math object. You just call the methods on the class.

		Whenever you need everyday number crunching, check Math before writing your own.
	`,
	code: {
		animation: stack(
			line("max", ["IO.println(Math.max(3, 9));", slot.optional("o1", output("9"))]),
			line("abs", ["IO.println(Math.abs(-5));", slot.optional("o2", output("5"))]),
			line("sqrt", ["IO.println(Math.sqrt(16));", slot.optional("o3", output("4.0"))]),
			line("pow", ["IO.println(Math.pow(2, 10));", slot.optional("o4", output("1024.0"))]),
		),
		flow: [
			on("Math").nth(1).focus.all(),
			on("max").slots({ o1: "shown" }).focus("max").cursor("Math.max"),
			on("abs").slots({ o2: "shown" }).focus("abs").cursor("Math.abs"),
			on("sqrt").nth(2).slots({ o3: "shown" }).focus("sqrt").cursor("Math.sqrt"),
			on("pow").slots({ o4: "shown" }).focus("pow").cursor("Math.pow"),
			on("never").focus.all(),
		],
	},
})

const factories = section("factories", {
	transcript: `
		A static method can also build and return a new object. That's called a **factory** method.

		Why not just add another constructor? Constructors all share the class's name,
		so two constructors that each take a single double would clash.

		Factories have names, and names explain intent. Temperature from Fahrenheit converts its argument,
		then calls the real constructor. Reading the call, there's no doubt which unit you meant.
	`,
	code: {
		animation: stack(
			line("h1", "// Temperature.java"),
			line("class", "class Temperature {"),
			line("f", "    final double celsius;"),
			line("ctor", "    Temperature(double celsius) { this.celsius = celsius; }"),
			slot.optional("clash", line("clash", "    Temperature(double fahrenheit) { ... }  // error")),
			slot.optional("fsig", line("fsig", "    static Temperature fromFahrenheit(double f) {")),
			slot.optional("fbody", line("fbody", "        return new Temperature((f - 32) * 5 / 9);")),
			slot.optional("fend", line("fend", "    }")),
			line("end", "}"),
			line("blank", ""),
			line("h2", "// Main.java"),
			slot.optional("use", line("use", "Temperature hot = Temperature.fromFahrenheit(98.6);")),
		),
		flow: [
			on("factory").nth(1).focus("class", "end"),
			on("constructor").nth(1).focus("ctor"),
			on("clash")
				.slots({ clash: "shown" })
				.focus("ctor", "clash")
				.squiggle("Temperature(double fahrenheit)")
				.sound("error"),
			on("names")
				.nth(1)
				.slots({ clash: "hidden", fsig: "shown", fend: "shown" })
				.focus("fsig", "fend")
				.cursor("fromFahrenheit"),
			on("converts").slots({ fbody: "shown" }).focus("fbody"),
			on("real").bright("new Temperature"),
			on("Reading").slots({ use: "shown" }).focus("use").cursor("Temperature.fromFahrenheit"),
		],
	},
})

export default chapter(
	"static-methods",
	"Static Methods",
	[
		group("static-method-basics", "Static Methods", [declaration, scope]),
		group("static-method-uses", "Common Uses", [mathClass, factories]),
	],
	{ description: "Methods that belong to a class, the Math class, and factory methods", order: 41 },
)

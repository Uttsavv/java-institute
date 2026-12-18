import { chapter, empty, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for JDK 25/27. Modern Java by Ethan McCue (https://javabook.mccue.dev, Apache-2.0)
// ends with Streams; this chapter covers pattern matching, final since JDK 16 to 22.
// Lesson text and examples are original.

const instanceofPatterns = section("instanceof-patterns", {
	since: { version: 16, note: "Preview in 14 and 15, final in 16" },
	transcript: `
		Back in the Object chapter, you checked a type with **instanceof**, and put a name after the type.
		This is the first of a few bonus chapters on newer Java, and it takes that idea much further.

		Without the name, you'd need two steps: check the type, then cast the value into a new variable.

		With the name, Java does both at once. If the check passes, it hands you that variable,
		already the right type. That's called a **pattern variable**.
		Inside the if, it really is a string, so you can ask for its length.
	`,
	code: {
		animation: stack(
			line("decl", 'Object thing = "hello";'),
			line("if", ["if (thing instanceof String", slot.optional("pv", " text"), ") {"]),
			slot("old", { shown: line("cast", "    String text = (String) thing;"), gone: empty }),
			line("print", ["    IO.println(text.length());", slot.optional("out", output("5"))]),
			line("close", "}"),
		),
		flow: [
			on("Object").nth(1).cursor("Object"),
			on("instanceof").nth(1).cursor("instanceof"),
			on("cast").nth(1).focus("cast").bright("(String)"),
			on("once").slots({ old: "hidden", pv: "shown" }).focus("if"),
			on("hands").cursor("text", { nth: 1 }),
			on("pattern").bright("String text"),
			on("length").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const switchPatterns = section("switch-type-patterns", {
	since: { version: 21, note: "Pattern matching for switch: preview in 17 to 20, final in 21" },
	transcript: `
		A switch can match on types, too. Each case names a type and a pattern variable.
		Java tries the cases from top to bottom, and runs the first one that fits.
		Minus seven is an Integer, so we get the int case.

		Add **when** to a case to give it a guard: an extra condition that must also be true.
		Now negative numbers get their own answer. A guarded case goes above the plain case for the same type,
		or it could never be reached.

		The value could be any object at all, so a **default** case catches everything else.
	`,
	code: {
		animation: stack(
			line("decl", "Object value = -7;"),
			line("sw", "String label = switch (value) {"),
			slot.optional("neg", line("neg", '    case Integer i when i < 0 -> "negative int";')),
			line("int", '    case Integer i -> "int " + i;'),
			line("str", '    case String s -> "text of length " + s.length();'),
			line("def", '    default -> "something else";'),
			line("end", "};"),
			line("print", [
				"IO.println(label);",
				slot.optional("o1", output("int -7")),
				slot.optional("o2", output("negative int")),
			]),
		),
		flow: [
			on("types").focus("int", "str"),
			on("names").cursor("Integer i"),
			on("bottom").focus("int", "str", "def"),
			on("Minus").focus("decl", "int"),
			on("int").nth(2).slots({ o1: "shown" }).focus("int", "print"),
			on("guard").slots({ neg: "shown", o1: "hidden" }).focus("neg").bright("when i < 0"),
			on("negative").slots({ o2: "shown" }).focus("neg", "print"),
			on("above").focus("neg", "int"),
			on("default").focus("def").cursor("default"),
		],
	},
})

const recordPatterns = section("record-patterns", {
	since: { version: 21, note: "Preview in 19 and 20, final in 21" },
	transcript: `
		Records hold data, and **record patterns** take that data back out.

		Instead of matching a Point and then calling its accessors, write the record's name
		with patterns for its components inside parentheses.
		Java checks the type and pulls out x and y in one go. That's called deconstruction.

		Patterns can nest. A Line holds two Points, so you can reach straight into both of them at once.
		Here each component uses \`var\`, which lets Java infer its type.
	`,
	code: {
		animation: stack(
			line("rec", "record Point(int x, int y) {}"),
			slot("m", { p: empty, l: line("lineRec", "record Line(Point start, Point end) {}") }),
			line("obj", [
				"Object shape = ",
				slot("m", { p: empty, l: "new Line(new Point(0, 0), " }),
				"new Point(3, 4)",
				slot("m", { p: empty, l: ")" }),
				";",
			]),
			line("if", [
				"if (shape instanceof ",
				slot("m2", { p: empty, l: "Line(" }),
				"Point(",
				slot("m2", { p: "int x, int y)) {", l: "var x1, var y1)," }),
			]),
			slot("m2", { p: empty, l: line("if2", "                     Point(var x2, var y2))) {") }),
			line("body", [
				"    IO.println(",
				slot("m2", { p: "x + y", l: "x2 - x1" }),
				");",
				slot.optional("o1", output("7")),
				slot.optional("o2", output("3")),
			]),
			line("close", "}"),
		),
		flow: [
			on("Records").focus("rec"),
			on("parentheses").bright("Point(int x, int y)", { nth: 2 }),
			on("pulls").slots({ o1: "shown" }).focus("if", "body"),
			on("nest").slots({ m: "l", o1: "hidden" }).focus("lineRec", "obj"),
			on("reach").slots({ m2: "l", o2: "shown" }).focus("if", "if2", "body"),
			on("var").cursor("var x1"),
		],
	},
})

const sealedTypes = section("sealed-and-exhaustive", {
	since: { version: 17, feature: "Sealed types", note: "Preview in 15 and 16, final in 17" },
	transcript: `
		When you know every kind of value there will ever be, you can tell Java.
		A **sealed** interface lists the only classes or records allowed to implement it, after the word \`permits\`.

		Now a switch over a Shape needs no default case. Java knows there are only circles and squares,
		so a switch that covers both is **exhaustive**.

		Later, add a Triangle to the list, and every switch that forgot about it stops compiling.
		The compiler finds them all for you.
	`,
	code: {
		animation: stack(
			line("perm", ["sealed interface Shape permits Circle, Square", slot.optional("t", ", Triangle"), " {}"]),
			line("c", "record Circle(double radius) implements Shape {}"),
			line("q", "record Square(double side) implements Shape {}"),
			slot.optional("t", line("tri", "record Triangle(double base, double h) implements Shape {}")),
			"",
			line("fn", "double area(Shape s) {"),
			line("sw", "    return switch (s) {"),
			line("c1", "        case Circle(double r) -> Math.PI * r * r;"),
			line("c2", "        case Square(double side) -> side * side;"),
			line("end", "    };"),
			line("close", "}"),
		),
		flow: [
			on("sealed").cursor("sealed"),
			on("permits").bright("permits Circle, Square"),
			on("switch").nth(1).focus("sw", "c1", "c2", "end"),
			on("exhaustive").bright("switch (s)"),
			on("Triangle").slots({ t: "shown" }).focus("perm", "tri"),
			on("forgot").squiggle("switch (s)").sound("error"),
		],
	},
})

const unnamed = section("unnamed-variables", {
	since: { version: 22, note: "Preview in 21, final in 22" },
	transcript: `
		Sometimes a pattern hands you a variable you never use.
		Since Java twenty two, you can write an underscore instead of a name.
		That's an **unnamed variable**, and it tells readers, on purpose, that this value doesn't matter.

		Here only x is needed, so y becomes an underscore. You can even drop the component's type entirely.

		Underscores work in other spots, too, like an exception you catch but don't look at,
		or a loop variable you ignore.
	`,
	code: {
		animation: stack(
			line("rec", "record Point(int x, int y) {}"),
			line("obj", "Object spot = new Point(5, 9);"),
			line("if", [
				"if (spot instanceof Point(int x, ",
				slot("y", { named: "int y", under: "int _", bare: "_" }),
				")) {",
			]),
			line("print", ['    IO.println("x is " + x);', slot.optional("out", output("x is 5"))]),
			line("close", "}"),
			slot.optional("c", line("catch", 'try { Integer.parseInt("hi"); } catch (Exception _) { }')),
			slot.optional("l", line("loop", 'for (var _ : List.of(1, 2, 3)) IO.println("beep");')),
		),
		flow: [
			on("never").squiggle("int y", { nth: 2 }),
			on("underscore").nth(1).slots({ y: "under" }).bright("int _"),
			on("matter").nth(1).slots({ out: "shown" }).focus("print"),
			on("drop").slots({ y: "bare" }).focus("if"),
			on("catch").slots({ c: "shown" }).focus("catch").bright("Exception _"),
			on("loop").slots({ l: "shown" }).focus("loop").bright("var _"),
		],
	},
})

export default chapter(
	"pattern-matching",
	"Pattern Matching",
	[
		group("patterns", "Patterns", [instanceofPatterns, switchPatterns, recordPatterns]),
		group("patterns-more", "Sealed Types and Underscores", [sealedTypes, unnamed]),
	],
	{ description: "instanceof patterns, type patterns in switch, record patterns, sealed types and _", order: 76 },
)

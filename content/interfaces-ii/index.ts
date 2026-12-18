import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Interfaces II" in Modern Java by Ethan McCue (https://javabook.mccue.dev/interfaces_ii, Apache-2.0).
// Lesson text and examples are original.

const defaultMethods = section("default-methods", {
	since: { version: 8 },
	transcript: `
		Interfaces usually just list methods for classes to fill in.
		But an interface can also provide a **default** implementation.
		Write the word default before the method, then give it a body.

		A default method can call the interface's other methods, even ones with no body.
		Here, greet twice simply calls greet two times.

		A class implementing the interface only has to write the methods without a default.
		The robot writes greet, and gets greet twice for free.
	`,
	code: {
		animation: stack(
			line("i", "interface Greeter {"),
			line("abs", "    void greet();"),
			slot.optional("d1", line("d1", "    default void greetTwice() {")),
			slot.optional("d2", line("d2", "        greet();")),
			slot.optional("d3", line("d3", "        greet();")),
			slot.optional("d4", line("d4", "    }")),
			line("iEnd", "}"),
			slot.optional("c1", line("c1", "class Robot implements Greeter {")),
			slot.optional("g1", line("g1", "    @Override public void greet() {")),
			slot.optional("g2", line("g2", '        IO.println("Hello, human.");')),
			slot.optional("g3", line("g3", "    }")),
			slot.optional("c3", line("c3", "}")),
			slot.optional(
				"call",
				line("call", ["new Robot().greetTwice();", slot.optional("out", output("Hello, human. Hello, human."))]),
			),
		),
		flow: [
			on("list").focus("abs"),
			on("default").nth(1).slots({ d1: "shown", d4: "shown" }).cursor("default"),
			on("body").nth(1).slots({ d2: "shown", d3: "shown" }).focus("d1", "d2", "d3", "d4"),
			on("twice").nth(1).focus("d2", "d3"),
			on("implementing").slots({ c1: "shown", c3: "shown" }).focus("c1"),
			on("write").nth(2).slots({ g1: "shown", g3: "shown" }).focus("g1"),
			on("robot").slots({ g2: "shown" }).focus("g1", "g2").cursor("greet", { after: "public void" }),
			on("free").slots({ call: "shown", out: "shown" }).focus("call").sound("success"),
		],
	},
})

const overridingDefaults = section("overriding-defaults", {
	transcript: `
		A default is only a starting point. If it doesn't suit your class,
		override it, just like any other method.

		This parrot thinks saying it twice isn't nearly enough,
		so it supplies its own version that repeats three times.

		And if every method in an interface has a default, an implementing class
		doesn't need to write anything at all. Its body can be completely empty.
		That's rare, but occasionally handy.
	`,
	code: {
		animation: stack(
			line("i", "interface Greeter {"),
			line("abs", "    void greet();"),
			line("def", "    default void greetTwice() { greet(); greet(); }"),
			line("iEnd", "}"),
			line("c1", "class Parrot implements Greeter {"),
			line("c2", '    @Override public void greet() { IO.println("Squawk!"); }'),
			slot.optional("o1", line("o1", "    @Override public void greetTwice() {")),
			slot.optional("o2", line("o2", "        greet(); greet(); greet();")),
			slot.optional("o3", line("o3", "    }")),
			line("cEnd", "}"),
			slot.optional("w1", line("w1", "interface Waver {")),
			slot.optional("w2", line("w2", '    default void wave() { IO.println("*waves*"); }')),
			slot.optional("w3", line("w3", "}")),
			slot.optional("fan", line("fan", "class Fan implements Waver {}")),
		),
		flow: [
			on("starting").focus("def"),
			on("override").slots({ o1: "shown", o3: "shown" }).focus("o1", "o3").cursor("@Override", { nth: 2 }),
			on("repeats").slots({ o2: "shown" }).focus("o2"),
			on("every").slots({ w1: "shown", w3: "shown" }).focus("w1"),
			on("default").nth(2).slots({ w2: "shown" }).focus("w2"),
			on("anything").slots({ fan: "shown" }).focus("fan"),
			on("empty").cursor("{}"),
		],
	},
})

const interfaceExtension = section("interface-extension", {
	transcript: `
		Interfaces can extend other interfaces. Here, a glowing greeter is a greeter
		that also has a color.

		A class implementing the bigger interface must write the methods from both.

		Extension also creates a subtyping relationship. A glowing greeter can go anywhere
		a plain greeter is expected. But through a plain greeter variable, you can only call
		greeter methods. The color is hidden. To get it back, use \`instanceof\`
		to recover the more specific type.
	`,
	code: {
		animation: stack(
			line("g", "interface Greeter { void greet(); }"),
			line("gg", "interface GlowingGreeter extends Greeter { String color(); }"),
			line("c1", "class Firefly implements GlowingGreeter {"),
			line("c2", '    public void greet() { IO.println("blink"); }'),
			line("c3", '    public String color() { return "yellow"; }'),
			line("c4", "}"),
			slot.optional("use", line("use", "Greeter g = new Firefly();")),
			slot.optional("call", line("call", ["g.greet();", slot.optional("o1", output("blink"))])),
			slot.optional("bad", line("bad", "g.color(); // does not compile")),
			slot.optional(
				"rec",
				stack(
					line("rec", "if (g instanceof GlowingGreeter gg)"),
					line("rec2", ["    IO.println(gg.color());", slot.optional("o2", output("yellow"))]),
				),
			),
		),
		flow: [
			on("extend").nth(1).cursor("extends").focus("gg"),
			on("color").nth(1).cursor("String color()"),
			on("both").focus("c1", "c2", "c3", "c4"),
			on("subtyping").slots({ use: "shown" }).focus("use"),
			on("expected").slots({ call: "shown", o1: "shown" }).focus("use", "call"),
			on("hidden").slots({ bad: "shown" }).focus("bad").squiggle("g.color()", { color: "red" }).sound("error"),
			on("instanceof").slots({ bad: "hidden", rec: "shown" }).focus("rec").cursor("instanceof"),
			on("specific").slots({ o2: "shown" }).focus("rec2").sound("success"),
		],
	},
})

const staticMethods = section("static-methods", {
	since: { version: 8, note: "Private interface methods: Java 9" },
	transcript: `
		Interfaces can have static methods too. Like static methods on a class,
		you call them on the interface itself, with no object needed.

		They're often used as **factory methods**: methods that hand you an object of the interface type,
		without you needing to know which class is behind it.
		You've already used one. List dot of is a static method on the \`List\` interface.

		Static interface methods are public by default.
		If one grows complicated, you're allowed to split out private static helpers.
	`,
	code: {
		animation: stack(
			line("i", "interface Shape {"),
			line("area", "    double area();"),
			line("f1", "    static Shape square(double side) {"),
			line("f2", "        return new Square(side);"),
			line("f3", "    }"),
			slot.optional("priv", line("priv", "    private static void check(double side) { }")),
			line("iEnd", "}"),
			line("rec", "record Square(double side) implements Shape {"),
			line("rec2", "    public double area() { return side * side; }"),
			line("recEnd", "}"),
			slot.optional("use", line("use", ["IO.println(Shape.square(3).area());", slot.optional("o1", output("9.0"))])),
			slot.optional("list", line("list", 'List<String> pets = List.of("cat", "dog");')),
		),
		flow: [
			on("static").nth(1).focus("f1", "f2", "f3").cursor("static"),
			on("itself").slots({ use: "shown", o1: "shown" }).focus("use").cursor("Shape.square"),
			on("factory").focus("f1", "f2", "f3"),
			on("behind").bright("Square", { nth: 1, after: "new" }),
			on("dot").slots({ list: "shown" }).focus("list").cursor("List.of"),
			on("public").focus("f1"),
			on("private").slots({ priv: "shown" }).focus("priv").cursor("private static"),
		],
	},
})

const staticFields = section("static-fields", {
	transcript: `
		Interfaces can also hold constants. Declare a field in an interface,
		and it is automatically public, static and final,
		even though you don't write any of those words.

		So this one short line inside the interface means exactly the same as the long version on a class.
		Use it for values that belong with the interface, like the number of sides every triangle has.
		Anyone can read it through the interface name.
	`,
	code: {
		animation: stack(
			line("i", "interface Triangle {"),
			line("sides", "    int SIDES = 3;"),
			line("area", "    double area();"),
			line("iEnd", "}"),
			slot.optional("long", line("long", "// same as: public static final int SIDES = 3;")),
			slot.optional("use", line("use", ["IO.println(Triangle.SIDES);", slot.optional("o1", output("3"))])),
		),
		flow: [
			on("constants").focus("sides").cursor("SIDES"),
			on("automatically").slots({ long: "shown" }).focus("long").bright("public static final"),
			on("short").focus("sides", "long"),
			on("triangle").bright("3", { nth: 1 }),
			on("name").slots({ use: "shown", o1: "shown" }).focus("use").cursor("Triangle.SIDES"),
		],
	},
})

export default chapter(
	"interfaces-ii",
	"Interfaces II",
	[
		group("interface-defaults", "Default Methods", [defaultMethods, overridingDefaults]),
		group("interface-more", "Extension and Statics", [interfaceExtension, staticMethods, staticFields]),
	],
	{ description: "Default methods, interface extension, static methods and constants", order: 64 },
)

import { chapter, diagram, family, group, line, on, output, section, slot, stack, vars } from "@/lib/content"

// Follows "Global Fields" in Modern Java by Ethan McCue (https://javabook.mccue.dev/global_fields, Apache-2.0).
// Lesson text and examples are original.

const globals = section("global-fields", {
	since: { version: 25, note: "Fields outside a class need a compact source file: preview in 21 to 24, final in 25" },
	transcript: `
		So far, every field has lived inside a class. But you can also declare a field
		out on its own, at the top of the file.

		A field like that is **global**. Every part of the program can see it.

		Here, main prints the count of visits, adds one, and prints it again.
		Unlike a local variable, the field isn't tied to one method, so any method could read or change it.

		Fair warning: the word global is a slight fib. You'll learn the full story in a few chapters.
	`,
	code: {
		animation: stack(
			line("field", "int visits = 0;"),
			line("blank", ""),
			line("main", "void main() {"),
			line("p1", ["    IO.println(visits);", slot.optional("o1", output("0"))]),
			line("inc", "    visits++;"),
			line("p2", ["    IO.println(visits);", slot.optional("o2", output("1"))]),
			line("close", "}"),
		),
		flow: [
			on("own").focus("field"),
			on("global").nth(1).cursor("visits", { nth: 1 }),
			on("prints").nth(1).slots({ o1: "shown" }).focus("p1"),
			on("adds").focus("inc"),
			on("again").slots({ o2: "shown" }).focus("p2"),
			on("tied").focus.all(),
			on("fib").sound("derp"),
		],
	},
	component: diagram({ a: family("Main.java", ["visits", "main()"]), b: null }, [
		on("own").state({ a: family("Main.java", ["visits", "main()"], { lit: ["visits"], note: "top of the file" }) }),
		on("global")
			.nth(1)
			.state({ a: family("Main.java", ["visits", "main()"], { lit: ["visits", "main()"], note: "everyone sees it" }) }),
		on("prints")
			.nth(1)
			.state({ b: vars({ visits: 0 }) }),
		on("adds").state({ b: vars({ visits: 1 }, { prev: { visits: 0 }, tones: { visits: "good" } }) }),
		on("again").state({ b: vars({ visits: 1 }, { note: "prints 1" }) }),
		on("tied").state({
			a: family("Main.java", ["visits", "main()", "other()"], {
				lit: ["visits", "main()", "other()"],
				note: "any method",
			}),
		}),
		on("fib").state({
			a: family("Main.java", ["visits", "main()", "other()"], { lit: ["visits"], note: "a slight fib" }),
		}),
	]),
})

const defaultsAndFinal = section("defaults-final-and-types", {
	transcript: `
		Global fields follow the same rules as fields inside a class.

		Leave one without a value, and it starts at its **default**. A global int starts at zero.

		A final global field can never change, so you must give it a value right away.

		And one difference from local variables: you can't use var here.
		A field always needs its type written out.
	`,
	code: {
		animation: stack(
			line("x", "int level;"),
			line("y", "final int maxLevel = 10;"),
			slot.optional("bad", line("bad", "var lives = 3;  // error")),
			line("blank", ""),
			line("main", "void main() {"),
			line("p1", ["    IO.println(level);", slot.optional("o1", output("0"))]),
			line("p2", ["    IO.println(maxLevel);", slot.optional("o2", output("10"))]),
			line("close", "}"),
		),
		flow: [
			on("same").focus("x", "y"),
			on("default").focus("x", "p1"),
			on("zero").slots({ o1: "shown" }),
			on("final").focus("y", "p2").cursor("final"),
			on("away").slots({ o2: "shown" }).bright("= 10"),
			on("var").nth(2).slots({ bad: "shown" }).focus("bad").squiggle("var").sound("error"),
			on("type").nth(1).cursor("int", { nth: 1 }),
		],
	},
})

const access = section("field-access", {
	transcript: `
		To use a global field, just write its name. No dot, no object in front.

		That works in top level methods like main. It also works inside the methods of a class.

		Here the Rover class reports which planet it's on, even though the planet field
		lives outside the class entirely. Both lines print using the very same field.

		It's convenient, but there's a catch you'll discover once your programs grow beyond a single file.
	`,
	code: {
		animation: stack(
			line("field", 'final String planet = "Mars";'),
			line("blank", ""),
			line("class", "class Rover {"),
			line("m", "    void report() {"),
			line("mp", '        IO.println("Rolling on " + planet);'),
			line("mEnd", "    }"),
			line("cEnd", "}"),
			line("blank2", ""),
			line("main", "void main() {"),
			line("p", ['    IO.println("Hello from " + planet);', slot.optional("o1", output("Hello from Mars"))]),
			line("call", ["    new Rover().report();", slot.optional("o2", output("Rolling on Mars"))]),
			line("close", "}"),
		),
		flow: [
			on("name").cursor("planet", { nth: 1 }),
			on("main").focus("main", "p", "close").slots({ o1: "shown" }),
			on("class").nth(1).focus("class", "m", "mp", "mEnd", "cEnd"),
			on("reports").slots({ o2: "shown" }).focus("mp", "call").bright("planet", { nth: 2 }),
			on("outside").focus("field"),
			on("Both").focus("mp", "p").sound("success"),
		],
	},
})

export default chapter(
	"global-fields",
	"Global Fields",
	[group("globals", "Global Fields", [globals, defaultsAndFinal, access])],
	{ description: "Fields declared outside any class, visible across the program", order: 33 },
)

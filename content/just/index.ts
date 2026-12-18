import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "just" in Modern Java by Ethan McCue (https://javabook.mccue.dev/just, Apache-2.0).
// Lesson text and examples are original.

const whyJust = section("why-just", {
	transcript: `
		Terminal commands are getting long. Typing the same compile command for the twentieth time is tedious,
		and one typo ruins it.

		A small tool called **just** remembers commands for you.
		It doesn't come with Java, so you'll need to install it yourself.
		The official website has instructions for every kind of computer.

		Then make a file named Justfile, at the top of your project. That's where your commands will live.
	`,
	links: { website: "https://just.systems/man/en/prerequisites.html" },
	code: {
		animation: stack(
			line("long", "$ javac -g -d output \\"),
			line("long2", '    --module-source-path "./*/src" --module bakery'),
			slot.optional("p", line("p", "project/")),
			slot.optional("b", line("b", "  bakery/src/...")),
			slot.optional("jf", line("jf", "  Justfile")),
		),
		flow: [
			on("long").focus("long", "long2"),
			on("typo").squiggle("--module-source-path"),
			on("remembers").focus.all(),
			on("Justfile").slots({ p: "shown", jf: "shown" }).focus("p", "jf").cursor("Justfile"),
			on("project").slots({ b: "shown" }).focus("p", "b", "jf"),
			on("live").focus("jf").sound("success"),
		],
	},
})

const recipes = section("recipes", {
	transcript: `
		A Justfile is made of **recipes**. Each recipe has a name, a colon, and then indented commands underneath.

		Type just and a recipe's name in your terminal, and it runs those commands, top to bottom.

		The first recipe is the default: it's the one that runs when you type just on its own.
		So a nice trick is to put a help recipe first, which lists all the others.
	`,
	code: {
		animation: stack(
			line("h", "help:"),
			line("h1", "    just --list"),
			line("c", "compile:"),
			line("c1", "    rm -rf output"),
			line("c2", "    javac -g -d output \\"),
			line("c3", '        --module-source-path "./*/src" --module bakery'),
			slot.optional("t", line("t", "$ just compile")),
			slot.optional("t2", line("t2", ["$ just", slot.optional("o", output("Available recipes: compile help"))])),
		),
		flow: [
			on("recipes").nth(1).focus("h", "h1", "c", "c1", "c2", "c3"),
			on("name").nth(1).focus("c").cursor("compile:"),
			on("indented").focus("c1", "c2", "c3"),
			on("terminal").slots({ t: "shown" }).focus("t"),
			on("bottom").focus("c1", "c2", "c3"),
			on("default").focus("h"),
			on("own").slots({ t2: "shown" }).focus("t2"),
			on("lists").slots({ o: "shown" }).focus("h", "h1", "t2").sound("success"),
		],
	},
})

const dependencies = section("dependencies", {
	transcript: `
		Often one recipe should always run before another.
		Write the recipe it depends on after the colon. That's a **dependency**.

		Here, compile depends on clean, so old output is always wiped first.
		And package depends on compile.
		Type just package, and you get a chain: clean, then compile, then package.
		You never have to remember the order again, and you can't forget the clean step by accident.
	`,
	code: {
		animation: stack(
			line("cl", "clean:"),
			line("cl1", "    rm -rf output"),
			line("co", ["compile:", slot.optional("d1", " clean")]),
			line("co1", "    javac -g -d output/javac ... --module bakery"),
			slot.optional("pk", line("pk", ["package:", slot.optional("d2", " compile")])),
			slot.optional("pk", line("pk1", "    jar --create --file output/bakery.jar ...")),
			slot.optional("run", line("run", "$ just package")),
		),
		flow: [
			on("before").focus("cl", "co"),
			on("colon").slots({ d1: "shown" }).focus("co").cursor("clean", { nth: 2 }),
			on("wiped").focus("cl1"),
			on("package").nth(1).slots({ pk: "shown", d2: "shown" }).focus("pk", "pk1").cursor("compile", { nth: 2 }),
			on("chain").slots({ run: "shown" }).focus.all(),
			on("remember").sound("success"),
		],
	},
})

const docComments = section("documenting-recipes", {
	transcript: `
		One last touch. Put a comment, starting with a hash sign, above a recipe to describe what it does.

		Those comments show up next to each name when just lists the recipes.
		Now your help recipe doubles as documentation for the whole project.

		That's enough for the goal of remembering commands. But just can do a lot more,
		and its manual is a friendly read when you're curious.
	`,
	links: { manual: "https://just.systems/man/en/" },
	code: {
		animation: stack(
			slot.optional("c1", line("c1", "# Lists available recipes")),
			line("h", "help:"),
			line("h1", "    just --list"),
			slot.optional("c2", line("c2", "# Deletes build output")),
			line("cl", "clean:"),
			line("cl1", "    rm -rf output"),
			slot.optional("t", line("t", "$ just")),
			slot.optional("o1", line("o1", "    clean # Deletes build output")),
			slot.optional("o2", line("o2", "    help  # Lists available recipes")),
		),
		flow: [
			on("hash").slots({ c1: "shown", c2: "shown" }).focus("c1", "c2").cursor("#"),
			on("Those").slots({ t: "shown" }).focus("t"),
			on("show").slots({ o1: "shown", o2: "shown" }).focus("o1", "o2"),
			on("doubles").focus("h", "h1"),
			on("manual").focus.all().sound("success"),
		],
	},
})

export default chapter(
	"just",
	"just",
	[group("just-basics", "Remembering Commands", [whyJust, recipes, dependencies, docComments])],
	{ description: "A Justfile of recipes, dependencies and documentation comments", order: 72 },
)

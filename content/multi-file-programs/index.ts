import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Multi-File Programs" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/multi_file_programs, Apache-2.0). Lesson text and examples are original.

const srcFolder = section("the-src-folder-and-main", {
	transcript: `
		Real programs grow too big for one file, so let's split things up. Follow along on your own computer.

		A project usually holds more than just Java code, so it's common to keep the code in its own folder.
		A popular name is **src**, short for sources. The name is only a convention.

		Inside it, make a file called Main.java. That's where your program starts,
		and everything you've written so far works there unchanged.

		To run it, give the java command the path to that file.
	`,
	code: {
		animation: stack(
			line("t1", "// project/"),
			slot.optional("src", line("t2", "//   src/")),
			slot.optional("mainFile", line("t3", "//     Main.java")),
			line("blank", ""),
			slot.optional("code", line("main", "void main() {")),
			slot.optional(
				"body",
				line("print", ['    IO.println("Hello, world!");', slot.optional("out", output("Hello, world!"))]),
			),
			slot.optional("code", line("close", "}")),
			slot.optional("cmd", line("cmd", "// $ java src/Main.java")),
		),
		flow: [
			on("split").focus("t1"),
			on("folder").nth(1).slots({ src: "shown" }).focus("t2"),
			on("convention").cursor("src/"),
			on("Main.java").slots({ mainFile: "shown" }).focus("t3"),
			on("where").slots({ code: "shown" }).focus("main", "close"),
			on("everything").slots({ body: "shown" }).focus("print"),
			on("run").slots({ cmd: "shown" }).focus("cmd"),
			on("path").slots({ out: "shown" }).bright("src/Main.java", { nth: 1 }).sound("success"),
		],
	},
})

const secondFile = section("a-second-file", {
	since: {
		version: 22,
		feature: "Multi-file source launch",
		note: "Running a program spread over several source files with java Main.java. A single file: since 11",
	},
	transcript: `
		Now add a second file next to Main, called Dice.java.

		Files other than Main follow a stricter rule. Everything inside them must live in a class.
		Fields, constructors and methods are all fine, as long as they're inside the class's curly braces.
		No loose methods at the top of the file.

		Back in Main, you can create a Dice just like before. When you run Main.java, Java finds the other file on its own.
	`,
	code: {
		animation: stack(
			line("h1", "// src/Dice.java"),
			line("class", "class Dice {"),
			line("field", "    final int sides;"),
			line("ctor", "    Dice(int sides) { this.sides = sides; }"),
			line("cEnd", "}"),
			slot.optional("loose", line("loose", "void roll() { }  // error: not inside a class")),
			line("blank", ""),
			line("h2", "// src/Main.java"),
			line("main", "void main() {"),
			line("make", "    var dice = new Dice(6);"),
			line("print", ['    IO.println(dice.sides + " sides");', slot.optional("out", output("6 sides"))]),
			line("close", "}"),
		),
		flow: [
			on("second").focus("h1"),
			on("class").nth(1).focus("class", "field", "ctor", "cEnd"),
			on("braces").bright("{", { nth: 1 }),
			on("loose").slots({ loose: "shown" }).focus("loose").squiggle("void roll() { }").sound("error"),
			on("create").slots({ loose: "hidden" }).focus("make").cursor("new Dice(6)"),
			on("finds").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const fileNames = section("file-names", {
	transcript: `
		Notice the naming. The file Dice.java holds a class named Dice.

		That's the general rule once you split code up. Each file holds one class,
		and the class's name matches the file's name.

		So if you write a Coin class next, it belongs in its own file, Coin.java.

		Following this rule keeps a project easy to navigate. When you need a class, you already know which file to open.
	`,
	code: {
		animation: stack(
			line("t1", "// src/"),
			line("t2", "//   Main.java"),
			line("t3", "//   Dice.java   -> class Dice { ... }"),
			slot.optional("coin", line("t4", "//   Coin.java   -> class Coin { ... }")),
		),
		flow: [
			on("naming").focus("t3"),
			on("matches").bright("Dice", { nth: 1 }),
			on("Coin").nth(1).slots({ coin: "shown" }).focus("t4").sound("pop"),
		],
	},
})

const anonymousMain = section("the-anonymous-main-class", {
	since: { version: 25, note: "Implicitly declared classes: preview in 21 to 24, final in 25" },
	transcript: `
		Here's a surprise. Everything in Java lives inside a class. Even the code in Main.java.

		All this time, you've been writing inside the **anonymous main class**.
		Anonymous, because you never gave it a name. The official term is an **implicitly declared class**.
		Java only lets you skip the name for the class that starts the program,
		and that class needs a main method.

		Wrap your code in class Main, and it still works exactly the same.
		To start the program, Java makes a new Main and calls its main method.
	`,
	code: {
		animation: stack(
			slot.optional("open", line("open", "class Main {")),
			line("main", [slot("indent", { flat: "", nested: "    " }), "void main() {"]),
			line("print", [slot("indent", { flat: "", nested: "    " }), '    IO.println("Inside a class all along");']),
			line("close", [slot("indent", { flat: "", nested: "    " }), "}"]),
			slot.optional("end", line("end", "}")),
			slot.optional("how", line("how", "// Java runs: new Main().main();")),
		),
		flow: [
			on("surprise").focus.all(),
			on("anonymous").nth(1).focus("main", "print", "close"),
			on("Wrap").slots({ open: "shown", end: "shown", indent: "nested" }).cursor("class Main").sound("whoosh"),
			on("makes").slots({ how: "shown" }).focus("how").cursor("new Main()"),
		],
	},
})

const globalsRevisited = section("global-fields-revisited", {
	transcript: `
		That explains global fields. They were never truly global.

		A field at the top of Main.java is just an ordinary field of the anonymous main class.

		So once your program spans several files, that field is only visible to code in the main class.
		A method in Dice.java can't see it. Don't worry, you'll soon learn a way to make something truly global.
	`,
	code: {
		animation: stack(
			slot.optional("open", line("open", "class Main {")),
			line("field", [slot("indent", { flat: "", nested: "    " }), "int rolls = 0;"]),
			line("main", [slot("indent", { flat: "", nested: "    " }), "void main() {"]),
			line("inc", [slot("indent", { flat: "", nested: "    " }), "    rolls++;"]),
			line("close", [slot("indent", { flat: "", nested: "    " }), "}"]),
			slot.optional("end", line("end", "}")),
			line("blank", ""),
			line("h", "// src/Dice.java"),
			line("dice", "class Dice { void roll() { rolls++; } }  // error"),
		),
		flow: [
			on("never").focus("field"),
			on("ordinary").slots({ open: "shown", end: "shown", indent: "nested" }).cursor("class Main").sound("whoosh"),
			on("visible").focus("open", "field", "main", "inc", "close", "end"),
			on("can't").focus("dice").squiggle("rolls++", { nth: 2 }).sound("error"),
		],
	},
})

export default chapter(
	"multi-file-programs",
	"Multi-File Programs",
	[
		group("splitting", "Splitting Up a Program", [srcFolder, secondFile, fileNames]),
		group("main-class", "The Main Class", [anonymousMain, globalsRevisited]),
	],
	{ description: "Organize a program into a src folder with one class per file", order: 38 },
)

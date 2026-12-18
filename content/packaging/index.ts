import { chapter, empty, group, line, on, section, slot, stack } from "@/lib/content"

// Follows "Packaging" in Modern Java by Ethan McCue (https://javabook.mccue.dev/packaging, Apache-2.0).
// Lesson text and examples are original.

const jarTool = section("jar", {
	transcript: `
		Once you've compiled, you could share the folder of class files as it is.
		But loose files are easy to lose. It's better to bundle them into one file.

		The tool for that is called \`jar\`. Its output is a **JAR file**, short for Java Archive.
		Under the hood, it's just a ZIP file with a little extra information inside.

		The create option says you're making a new JAR, and the file option names it.
		By convention, that's the module name plus dot jar.
	`,
	code: {
		animation: stack(
			line("t0", "output/bakery/"),
			line("t1", "    module-info.class"),
			line("t2", "    bakery/bread/Loaf.class"),
			slot.optional("cmd", line("j1", "$ jar \\")),
			slot.optional("create", line("j2", "    --create \\")),
			slot.optional("file", line("j3", "    --file bakery.jar \\")),
			slot.optional("cmd", line("j4", "    -C output/bakery .")),
		),
		flow: [
			on("loose").focus("t0", "t1", "t2"),
			on("bundle").slots({ cmd: "shown" }).focus("j1", "j4"),
			on("jar").nth(1).cursor("jar"),
			on("ZIP").focus.all(),
			on("create").slots({ create: "shown" }).focus("j2").cursor("--create"),
			on("option").nth(2).slots({ file: "shown" }).focus("j3").cursor("--file"),
			on("convention").bright("bakery.jar"),
		],
	},
})

const changeDirectory = section("change-directory", {
	transcript: `
		The C option is the clever bit. The jar tool starts in whatever folder you ran it from,
		just like your terminal does. Capital C changes into a folder, the same way cd does.

		After that, you list what to put in the JAR. A single dot means everything here.
		So this takes everything inside output slash bakery, and nothing above it.
		That's exactly the shape a JAR needs.
	`,
	code: {
		animation: stack(
			line("root", ["project/", slot("h0", { on: "      <- jar starts here", off: empty })]),
			line("out", "  output/"),
			line("mod", ["    bakery/", slot.optional("h1", "   <- after -C output/bakery")]),
			line("mi", "      module-info.class"),
			line("lf", "      bakery/bread/Loaf.class"),
			line("cmd", "$ jar --create --file bakery.jar -C output/bakery ."),
		),
		flow: [
			on("clever").focus("cmd").cursor("-C"),
			on("starts").focus("root"),
			on("changes").slots({ h0: "off", h1: "shown" }).focus("mod"),
			on("dot").focus("cmd").bright("bakery .", { substring: true }),
			on("everything").nth(2).focus("mod", "mi", "lf"),
			on("shape").focus.all().sound("success"),
		],
	},
})

const modulePath = section("jars-on-the-module-path", {
	since: { version: 9, feature: "Module path", note: "The Java Platform Module System" },
	transcript: `
		A JAR goes on the module path exactly like a folder of classes did.
		Point the module path at the JAR file, add all the modules, and name the main class.

		Got several JARs? Separate them with colons. On Windows, without a Linux style terminal, use semicolons.

		There's also a shorter form. Instead of add modules and a class name,
		use the module option with the module name, a slash, and the class.
	`,
	code: {
		animation: stack(
			line("r1", ["$ java --module-path bakery.jar", slot.optional("more", ":cafe.jar"), " \\"]),
			slot("form", {
				long: stack(line("r2", "    --add-modules ALL-MODULE-PATH \\"), line("r3", "    bakery.shop.Main")),
				short: line("r3", "    --module bakery/bakery.shop.Main"),
			}),
		),
		flow: [
			on("folder").focus("r1"),
			on("Point").cursor("bakery.jar"),
			on("add").nth(1).focus("r2"),
			on("name").nth(1).focus("r3").cursor("bakery.shop.Main"),
			on("Separate").slots({ more: "shown" }).focus("r1").cursor(":cafe.jar"),
			on("shorter").slots({ more: "hidden", form: "short" }),
			on("slash").focus("r3").cursor("bakery/bakery.shop.Main"),
		],
	},
})

const mainClass = section("main-class", {
	transcript: `
		Typing the main class every time gets old.
		When you build the JAR, you can record it once, with the main class option.
		Think of it as a label on the box that says, start here.

		Now whoever runs the JAR only needs the module name. Java looks up the main class by itself.
		That's handy when you hand your JAR to someone who has never seen your code.
	`,
	code: {
		animation: stack(
			line("j1", "$ jar --create --file bakery.jar \\"),
			slot.optional("mc", line("mc", "    --main-class bakery.shop.Main \\")),
			line("j2", "    -C output/bakery ."),
			slot.optional("run", line("run", "$ java --module-path bakery.jar --module bakery")),
		),
		flow: [
			on("build").focus("j1", "j2"),
			on("record").slots({ mc: "shown" }).focus("mc").cursor("--main-class"),
			on("runs").slots({ run: "shown" }).focus("run"),
			on("needs").cursor("--module bakery"),
			on("never").focus.all().sound("success"),
		],
	},
})

const libraries = section("libraries", {
	transcript: `
		Hardly any real program uses only what comes with Java.
		Code written by other people, packaged up for you to use, is called a **library**. It usually arrives as a JAR.

		To use one while running a source file, put its JAR on the module path, and add all the modules.
		If your own code is in a named module, you can skip that last part.
		The requires lines in module-info already say what to load.

		And when you compile, give javac the same module path, so it can find the library too.
	`,
	code: {
		animation: stack(
			slot("which", {
				run: stack(
					line("a1", "$ java --module-path lemon.jar \\"),
					line("a2", "    --add-modules ALL-MODULE-PATH \\"),
					line("a3", "    src/Main.java"),
				),
				named: stack(
					line("a1", "$ java --module-path lemon.jar \\"),
					line("a3", "    bakery/src/bakery/shop/Main.java"),
				),
				compile: stack(
					line("a1", "$ javac -g -d output --module-path lemon.jar \\"),
					line("a2", '    --module-source-path "./*/src" --module bakery'),
				),
			}),
		),
		flow: [
			on("library").nth(1).cursor("lemon.jar"),
			on("running").focus("a3"),
			on("add").nth(1).focus("a2"),
			on("skip").slots({ which: "named" }).focus("a3"),
			on("requires").focus.all(),
			on("compile").slots({ which: "compile" }).cursor("javac"),
			on("find").bright("lemon.jar").sound("success"),
		],
	},
})

export default chapter(
	"packaging",
	"Packaging",
	[
		group("packaging-jars", "JAR Files", [jarTool, changeDirectory]),
		group("packaging-using", "Using JARs", [modulePath, mainClass, libraries]),
	],
	{ description: "The jar tool, JAR files, the module path, main classes and libraries", order: 71 },
)

import { chapter, group, line, on, section, slot, stack } from "@/lib/content"

// Follows "Compilation" in Modern Java by Ethan McCue (https://javabook.mccue.dev/compilation, Apache-2.0).
// Lesson text and examples are original.

const javac = section("javac", {
	transcript: `
		Up to now, running \`java\` on a source file quietly did two jobs at once.
		First it compiled your code, then it ran it.

		**Compiling** means reading your code, checking that it follows the rules of the language,
		and translating it into a form that's easier to run. To share code, you'll do that step yourself.

		The Java compiler is called \`javac\`. Give it a source file, and use the d flag to say
		which folder the output goes in. Out comes a class file.
		Sometimes more than one, for example when a class has an inner class inside it.
	`,
	code: {
		animation: stack(
			line("old", "$ java src/Main.java       # compile and run"),
			slot.optional("cmd", line("cmd", "$ javac -d output src/Main.java")),
			slot.optional("tree", line("t1", "src/Main.java")),
			slot.optional("tree", line("o1", "output/Main.class")),
			slot.optional("o2", line("o2", "output/Main$Helper.class")),
		),
		flow: [
			on("jobs").focus("old"),
			on("yourself").slots({ cmd: "shown" }).focus("cmd"),
			on("javac").nth(1).cursor("javac"),
			on("flag").cursor("-d output"),
			on("comes").slots({ tree: "shown" }).focus("t1", "o1"),
			on("inner").slots({ o2: "shown" }).focus("o2"),
		],
	},
})

const classFiles = section("class-files", {
	transcript: `
		Those class files are what the **Java Virtual Machine** actually loads and runs.
		It's the engine underneath every Java program.

		Here's the interesting part. The virtual machine doesn't care which language a class file came from.
		Kotlin and Clojure have their own compilers that produce class files too.

		So those languages get to use the same fast engine, built over decades of work.
		Compiling to class files can look like an extra step, but it's what makes that sharing possible.
	`,
	code: {
		animation: stack(
			line("j", "// Java    -> javac   -> class files"),
			slot.optional("k", line("k", "// Kotlin  -> kotlinc -> class files")),
			slot.optional("cl", line("cl", "// Clojure -> compile -> class files")),
			line("jvm", "//            class files -> Java Virtual Machine"),
		),
		flow: [
			on("Virtual").nth(1).focus("jvm").bright("Java Virtual Machine"),
			on("care").focus("j"),
			on("Kotlin").slots({ k: "shown" }).focus("k"),
			on("Clojure").slots({ cl: "shown" }).focus("cl"),
			on("fast").focus.all().sound("success"),
		],
	},
})

const multipleFiles = section("compile-multiple-files", {
	since: { version: 9, feature: "--module-source-path", note: "The Java Platform Module System" },
	transcript: `
		Real programs have more than one file. You can list every file after javac, but that list grows, fast.

		A shell trick helps. The find command can list every java file under src for you,
		and a dollar sign with parentheses feeds that list to javac.

		The neatest option uses the multi module layout from the modules chapter.
		Point the module source path option at your module folders, give the module name,
		and javac compiles all of it. That's one reason code you share should live in a named module.
	`,
	code: {
		animation: stack(
			slot("way", {
				list: line("cmd", "$ javac -d output src/Main.java src/Shop.java ..."),
				find: line("cmd", '$ javac -d output $(find src -name "*.java")'),
				mod: stack(
					line("cmd", "$ javac -d output \\"),
					line("m1", '    --module-source-path "./*/src" \\'),
					line("m2", "    --module bakery"),
				),
			}),
		),
		flow: [
			on("list").nth(1).cursor("src/Shop.java"),
			on("grows").bright("..."),
			on("find").slots({ way: "find" }).cursor("find"),
			on("dollar").bright("$(", { substring: true }),
			on("layout").slots({ way: "mod" }),
			on("Point").cursor("--module-source-path"),
			on("name").nth(1).cursor("--module bakery"),
			on("compiles").sound("success"),
		],
	},
})

const cleanAndDebug = section("clean-and-debug-info", {
	transcript: `
		Two good habits. First, **clean** before you compile.
		Javac drops class files into the output folder, but never removes old ones.
		A stale class file can make broken code look like it works. So delete the folder first.
		The rm command with r f removes a whole folder.

		Second, add the g flag. It stands for generate debug info, and it keeps details like variable names.
		When something crashes, the error message can then say which variable was null,
		instead of a vague placeholder.
	`,
	code: {
		animation: stack(
			slot.optional("rm", line("rm", "$ rm -rf output")),
			line("cmd", ["$ javac ", slot.optional("g", "-g "), "-d output src/Main.java"]),
			slot.optional("e1", line("e1", '// without -g: because "<local1>" is null')),
			slot.optional("e2", line("e2", '// with -g:    because "city" is null')),
		),
		flow: [
			on("clean").nth(1).focus("cmd"),
			on("stale").bright("output"),
			on("delete").slots({ rm: "shown" }).focus("rm"),
			on("whole").cursor("-rf"),
			on("flag").slots({ g: "shown" }).focus("cmd").cursor("-g"),
			on("crashes").slots({ e1: "shown" }).focus("e1").squiggle("<local1>"),
			on("which").slots({ e2: "shown" }).focus("e2").bright("city").sound("success"),
		],
	},
})

const running = section("running-compiled-code", {
	since: { version: 9, feature: "--module-path", note: "The Java Platform Module System" },
	transcript: `
		To run compiled code, point java at the folder of class files instead of a source file.

		If any class is in the unnamed package, use the class path option, then name the class to run.

		When everything is in packages, which is what you want for shared code, use the module path instead.
		It loads code with stricter rules. Add the add modules option with all module path, to load everything on it.
		Then give the full name of the main class, package and all.
	`,
	code: {
		animation: stack(
			slot("how", {
				cp: line("r1", "$ java --class-path output Main"),
				mp: stack(
					line("r1", "$ java --module-path output \\"),
					line("r2", "    --add-modules ALL-MODULE-PATH \\"),
					line("r3", "    bakery.shop.Main"),
				),
			}),
		),
		flow: [
			on("folder").cursor("output"),
			on("unnamed").focus("r1"),
			on("path").nth(1).cursor("--class-path"),
			on("name").nth(1).cursor("Main"),
			on("instead").nth(2).slots({ how: "mp" }).cursor("--module-path"),
			on("stricter").focus("r1"),
			on("everything").nth(2).focus("r2").cursor("ALL-MODULE-PATH"),
			on("full").focus("r3").cursor("bakery.shop.Main").sound("success"),
		],
	},
})

export default chapter(
	"compilation",
	"Compilation",
	[
		group("compilation-basics", "Compiling", [javac, classFiles, multipleFiles]),
		group("compilation-practice", "Clean Builds and Running", [cleanAndDebug, running]),
	],
	{ description: "javac, class files, compiling modules, cleaning, -g and running compiled code", order: 70 },
)

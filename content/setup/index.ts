import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Set Up Your Computer" and "The Terminal" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev, Apache-2.0). Lesson text is original.

const installJava = section("install-java", {
	transcript: `
		To write Java, you need two things: a text editor, and Java itself.

		The editor is where you type your code. Any decent one will do,
		and the book suggests a free editor called **VSCodium**.

		Java itself comes as a download called a **JDK**, the Java Development Kit.
		Install a recent one, version 25 or newer, because this course uses features that only modern Java has.

		To check that it worked, open a terminal and ask Java for its version.
	`,
	links: { VSCodium: "https://vscodium.com", JDK: "https://adoptium.net" },
	code: {
		animation: stack(
			line("c1", "# Check that Java is installed"),
			line("cmd", ["$ java --version", slot.optional("ver", output("openjdk 25"))]),
		),
		flow: [
			on("editor").nth(1).focus("c1"),
			on("JDK").cursor("java"),
			on("25").focus("cmd"),
			on("version").nth(2).slots({ ver: "shown" }).sound("success"),
		],
	},
})

const terminal = section("the-terminal", {
	transcript: `
		The **terminal** is a window where you type commands instead of clicking.
		It looks old fashioned, but programmers live in it.

		A few commands go a long way.
		\`ls\` lists the files in the folder you're in.
		\`mkdir\` makes a new folder, or directory.
		And \`cd\` changes directory, moving you into it.

		On Windows, the book recommends installing a Linux style terminal, so these same commands work for you too.
	`,
	code: {
		animation: stack(
			line("ls", ["$ ls", slot.optional("lsOut", output("Desktop  Documents  Downloads"))]),
			slot.optional("mk", line("mk", "$ mkdir java-institute")),
			slot.optional("cd", line("cd", "$ cd java-institute")),
		),
		flow: [
			on("commands").nth(2).focus("ls"),
			on("lists").slots({ lsOut: "shown" }).focus("ls"),
			on("makes").slots({ mk: "shown" }).focus("mk").cursor("mkdir"),
			on("changes").slots({ cd: "shown" }).focus("cd").cursor("cd"),
			on("Windows").focus.all(),
		],
	},
})

const runJava = section("run-java-programs", {
	since: { version: 11, feature: "java Main.java", note: "Running a single source file directly, without javac" },
	transcript: `
		Now for the payoff. Make a file called \`Main.java\` and put this program inside.

		Then, in the terminal, type \`java\`, followed by the name of the file.
		Java reads the file, runs it, and prints the result right there.

		That's the whole loop: edit the file, run it, look at what happens.
		You'll repeat it thousands of times, so it's worth getting comfortable now.
	`,
	code: {
		animation: stack(
			line("file", "// Main.java"),
			line("main", "void main() {"),
			line("print", '    IO.println("Hello");'),
			line("close", "}"),
			slot.optional(
				"term",
				stack(line("blank", ""), line("run", ["$ java Main.java", slot.optional("out", output("Hello"))])),
			),
		),
		flow: [
			on("file").nth(1).focus("file").cursor("Main.java"),
			on("program").focus("main", "print", "close"),
			on("terminal").slots({ term: "shown" }).focus("run"),
			on("name").cursor("Main.java", { nth: 2 }),
			on("prints").slots({ out: "shown" }).sound("success"),
			on("loop").focus.all(),
		],
	},
})

export default chapter("setup", "Set Up", [group("tools", "Your Tools", [installJava, terminal, runJava])], {
	description: "Install Java, meet the terminal, and run your first file",
	order: 2,
})

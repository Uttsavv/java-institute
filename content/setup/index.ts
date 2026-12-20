import { chapter, diagram, files, group, line, on, output, section, slot, stack, term } from "@/lib/content"

// Follows "Set Up Your Computer" and "The Terminal" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev, Apache-2.0). Lesson text is original.

type Line = Parameters<typeof term>[0][number]
type Tone = NonNullable<Line["tone"]>

const HOME = "home (~)"
const JI = "java-institute"
const homeTree = (extra: string[] = []) => ["home (~)/", "  Desktop/", "  Documents/", "  Downloads/", ...extra]
const tree = (extra: string[] = [], opts: Parameters<typeof files>[1] = {}) =>
	files(homeTree(extra), { here: HOME, ...opts })
const lit = (names: string[], tone: Tone = "on") => Object.fromEntries(names.map((n) => [n, tone]))
const lsOut = (names: string[]) => [names.join("  ")]
const three = ["Desktop", "Documents", "Downloads"]

// ---------------------------------------------------------------------------

const installJava = section("install-java", {
	transcript: `
		To write Java, you need two things on your computer: a place to type your code, and Java itself.

		The place to type is a **code editor**. Two good free ones are **VS Code** and **Zed**, and either works for this course.

		Java itself comes as a download called a **JDK**, the Java Development Kit. Install version 25 or newer, because this course uses features that only modern Java has.

		To check that it worked, open a **terminal**, which is a window where you type commands. Type \`java --version\` and press Enter. If Java answers with its version, like \`openjdk 25\`, you are ready.
	`,
	links: { "VS Code": "https://code.visualstudio.com", Zed: "https://zed.dev", JDK: "https://adoptium.net" },
	code: {
		animation: stack(
			line("c0", "// What you need"),
			line("ed", ["// 1. a code editor", slot.optional("edName", output("VS Code or Zed"))]),
			line("jdk", [
				"// 2. Java",
				slot.optional("jdkName", output("the JDK")),
				slot.optional("jdkVer", output("version 25+")),
			]),
		),
		flow: [
			on("things").focus("c0"),
			on("editor").focus("ed"),
			on("Zed").slots({ edName: "shown" }).focus("ed"),
			on("JDK").slots({ jdkName: "shown" }).focus("jdk"),
			on("25").slots({ jdkVer: "shown" }).focus("jdk"),
			on("terminal").focus.all(),
		],
	},
	component: diagram({ order: ["t", "f"] }, [
		on("terminal").state({ t: term([]) }),
		on("Type")
			.nth(4)
			.state({ t: term([{ cmd: "java --version" }], { prompt: false }) }),
		on("Enter").state({ t: term([{ cmd: "java --version", out: ["openjdk 25"] }]) }),
		on("ready")
			.state({ t: term([{ cmd: "java --version", out: ["openjdk 25"], tone: "good" }]) })
			.sound("success"),
	]),
})

// ---------------------------------------------------------------------------

const theTerminal = section("the-terminal", {
	transcript: `
		That window where you typed \`java --version\` deserves a closer look, because you will use it in every lesson.

		A terminal does jobs you normally do by clicking, such as opening folders, but you type a short command instead.

		It is always inside one folder at a time. When it opens, it starts in your **home folder**, the one that holds Desktop, Documents and Downloads. The **prompt**, the bit of text before the cursor, shows where you are, and the symbol \`~\` is the terminal's short name for home.

		On Windows, the book recommends installing a Linux-style terminal, so the commands in this course work for you too.
	`,
	component: diagram({ order: ["t", "f"], t: term([{ cmd: "java --version", out: ["openjdk 25"] }]) }, [
		on("clicking").state({ t: term([]) }),
		on("inside").state({ f: files(["home (~)/"], { here: HOME }) }),
		on("holds").state({ f: tree() }),
		on("prompt").state({ t: term([], { note: "← the prompt: where you are" }) }),
		on("symbol").state({ t: term([], { note: "~ means home" }), f: tree([], { tones: { [HOME]: "warn" } }) }),
		on("Windows").state({ t: term([], { note: "Windows: use a Linux-style terminal" }), f: tree() }),
	]),
})

// ---------------------------------------------------------------------------

const listFiles = section("list-files", {
	transcript: `
		The drawing shows what is in your home folder, but the terminal itself has not shown you anything yet.

		For that there is a command called \`ls\`, short for list. Type \`ls\`, press Enter, and the terminal prints the name of everything in the folder you are in.

		Here it prints Desktop, Documents and Downloads, the same three folders as in the drawing. Nothing was changed, because \`ls\` only looks.

		Whenever you feel lost in the terminal, \`ls\` is a good first thing to type.
	`,
	component: diagram({ order: ["t", "f"], t: term([]), f: tree() }, [
		on("drawing").state({ f: tree([], { tones: lit(three) }) }),
		on("terminal").nth(1).state({ f: tree() }),
		on("list").state({ t: term([{ cmd: "ls" }], { prompt: false }) }),
		on("Enter").state({ t: term([{ cmd: "ls", out: lsOut(three) }]) }),
		on("same").state({ t: term([{ cmd: "ls", out: lsOut(three), tone: "on" }]), f: tree([], { tones: lit(three) }) }),
		on("looks").state({ t: term([{ cmd: "ls", out: lsOut(three) }], { note: "ls only looks" }), f: tree() }),
		on("lost").state({ t: term([{ cmd: "ls", out: lsOut(three), tone: "good" }], { note: "lost? type ls" }) }),
	]),
})

// ---------------------------------------------------------------------------

const lsDone = { cmd: "ls", out: lsOut(three) }
const lsFour = { cmd: "ls", out: lsOut([...three, JI]) }

const makeFolder = section("make-folder", {
	transcript: `
		Now that you can see what is in a folder, you can add something to it.

		This course will leave you with a lot of small files, and they should live in a folder of their own.

		The command for that is \`mkdir\`, short for make directory. **Directory** is just another word for folder. After \`mkdir\` you type the name you want, so the full command is \`mkdir java-institute\`.

		The terminal prints nothing back, which is its quiet way of telling you it worked. Run \`ls\` again, and the new folder is in the list.
	`,
	component: diagram({ order: ["t", "f"], t: term([lsDone]), f: tree() }, [
		on("make")
			.nth(1)
			.state({ t: term([lsDone, { cmd: "mkdir" }], { prompt: false }) }),
		on("name").state({ t: term([lsDone, { cmd: `mkdir ${JI}` }], { prompt: false }) }),
		on("nothing").state({
			t: term([lsDone, { cmd: `mkdir ${JI}` }], { note: "no output means it worked" }),
			f: tree([`  ${JI}/`], { tones: lit([JI], "good") }),
		}),
		on("again").state({ t: term([{ cmd: `mkdir ${JI}` }, lsFour]), f: tree([`  ${JI}/`]) }),
		on("list").state({
			t: term([{ cmd: `mkdir ${JI}` }, { ...lsFour, tone: "good" }]),
			f: tree([`  ${JI}/`], { tones: lit([JI], "good") }),
		}),
	]),
})

// ---------------------------------------------------------------------------

const withJI = (here: string, extra: string[] = [], tones: Record<string, Tone> = {}) =>
	files(homeTree([`  ${JI}/`, ...extra]), { here, tones })
const cdLine = { cmd: `cd ${JI}`, cwd: "~" }

const changeFolder = section("change-folder", {
	transcript: `
		The folder exists, but look at the marker in the drawing: you are still in home. Making a folder does not move you into it.

		To move, use \`cd\`, short for change directory, followed by the folder's name: \`cd java-institute\`.

		Two things change when you press Enter. The marker jumps onto \`java-institute\`, and the prompt now shows that name instead of \`~\`.

		From here on, every command you type happens in this folder. Run \`ls\` now and it prints nothing, because the folder is still empty.
	`,
	component: diagram({ order: ["t", "f"], t: term([]), f: withJI(HOME) }, [
		on("marker").state({ f: withJI(HOME, [], { [HOME]: "warn" }) }),
		on("change")
			.nth(1)
			.state({ t: term([{ cmd: "cd", cwd: "~" }], { prompt: false }), f: withJI(HOME) }),
		on("name").state({ t: term([cdLine], { prompt: false }) }),
		on("Enter").state({ t: term([cdLine], { cwd: JI }) }),
		on("jumps").state({ f: withJI(JI) }),
		on("prompt").state({ t: term([cdLine], { cwd: JI, note: "the prompt shows the folder you are in" }) }),
		on("Run").state({ t: term([cdLine, { cmd: "ls", cwd: JI }], { cwd: JI }) }),
		on("empty").state({
			t: term([cdLine, { cmd: "ls", cwd: JI }], { cwd: JI, note: "nothing to list yet" }),
			f: withJI(JI, ["    (empty)"]),
		}),
	]),
})

// ---------------------------------------------------------------------------

const small = (extra: string[], tones: Record<string, Tone> = {}) =>
	files(["home (~)/", `  ${JI}/`, ...extra], { here: JI, tones })

const runJava = section("run-java-programs", {
	since: { version: 11, feature: "java Main.java", note: "Running a single source file directly, without javac" },
	transcript: `
		That empty folder is ready for its first file.

		Open your editor, create a file named \`Main.java\`, and save it in the \`java-institute\` folder. Then type this small program into it. You do not need to understand it yet. It tells Java to print the word Hello.

		Back in the terminal, type \`java\` and then the file's name: \`java Main.java\`. Java reads the file, runs it, and prints Hello just below your command.

		That is the loop you will repeat all through this course: edit the file, run it, and look at what comes out.
	`,
	code: {
		animation: stack(
			slot.optional(
				"prog",
				stack(line("main", "void main() {"), line("print", '    IO.println("Hello");'), line("close", "}")),
			),
		),
		flow: [
			on("program").slots({ prog: "shown" }).focus("main", "print", "close"),
			on("print").focus("print").cursor('"Hello"'),
			on("Back").focus.all(),
			on("edit").after("loop").focus("main", "print", "close"),
			on("run").after("loop").focus.all(),
		],
	},
	component: diagram({ order: ["t", "f"], t: term([], { cwd: JI }), f: small(["    (empty)"]) }, [
		on("named").state({ f: small(["    Main.java"], { "Main.java": "good" }) }),
		on("program").state({ f: small(["    Main.java"]) }),
		on("java")
			.after("Back")
			.state({ t: term([{ cmd: "java" }], { cwd: JI, prompt: false }) }),
		on("name")
			.nth(2)
			.state({
				t: term([{ cmd: "java Main.java" }], { cwd: JI, prompt: false }),
				f: small(["    Main.java"], { "Main.java": "on" }),
			}),
		on("runs")
			.state({ t: term([{ cmd: "java Main.java", out: ["Hello"], tone: "good" }], { cwd: JI }) })
			.sound("success"),
		on("loop").state({
			t: term([{ cmd: "java Main.java", out: ["Hello"] }], { cwd: JI, note: "edit → run → look" }),
			f: small(["    Main.java"]),
		}),
		on("edit")
			.after("loop")
			.state({ f: small(["    Main.java"], { "Main.java": "on" }) }),
		on("run")
			.after("loop")
			.state({
				t: term([{ cmd: "java Main.java", out: ["Hello"], tone: "on" }], { cwd: JI, note: "edit → run → look" }),
				f: small(["    Main.java"]),
			}),
		on("look")
			.after("loop")
			.state({
				t: term([{ cmd: "java Main.java", out: ["Hello"], tone: "good" }], { cwd: JI, note: "edit → run → look" }),
			}),
	]),
})

export default chapter(
	"setup",
	"Set Up",
	[group("tools", "Your Tools", [installJava, theTerminal, listFiles, makeFolder, changeFolder, runJava])],
	{
		description: "Install Java, meet the terminal, and run your first file",
		order: 2,
	},
)

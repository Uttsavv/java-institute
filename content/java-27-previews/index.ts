import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for JDK 25/27. Modern Java by Ethan McCue (https://javabook.mccue.dev, Apache-2.0)
// ends with Streams; this chapter explains the release cadence and the preview features in JDK 27.
// Previews may change in later releases. Lesson text and examples are original.

const cadence = section("release-cadence", {
	transcript: `
		Java doesn't stand still. A new version comes out every six months, in March and September, like clockwork.

		Most versions are only supported for a short while. But every two years, one is marked
		**long term support**, or LTS. Those get updates for years, so companies tend to stick with them.
		Java twenty five, from September twenty twenty five, is the current LTS, and it's what this course teaches.

		The newest release is Java twenty seven, from September twenty twenty six.
		It adds no new finished language features, but it carries a few previews.
	`,
	code: {
		animation: stack(
			line("j21", "// JDK 21   Sept 2023   LTS"),
			line("j22", "// JDK 22   Mar  2024"),
			line("j23", "// JDK 23   Sept 2024"),
			line("j24", "// JDK 24   Mar  2025"),
			line("j25", "// JDK 25   Sept 2025   LTS   <- current LTS"),
			line("j26", "// JDK 26   Mar  2026"),
			line("j27", "// JDK 27   Sept 2026         <- newest"),
		),
		flow: [
			on("six").focus("j22", "j23", "j24"),
			on("long").focus("j21", "j25"),
			on("current").focus("j25").bright("current LTS"),
			on("newest").focus("j27").bright("newest"),
			on("previews").focus.all(),
		],
	},
})

const previews = section("preview-features", {
	transcript: `
		Before a feature becomes permanent, it often ships as a **preview**.
		A preview is complete and it works, but it isn't final. Based on feedback, it can change
		from one release to the next, or even be removed.

		Previews are switched off by default. To use one, you opt in with the **enable preview** flag,
		both when compiling and when running. When you run a single file directly, you also name the source version.

		So treat previews as a sneak peek. They're great for experimenting,
		but don't build anything important on them yet.
	`,
	code: {
		animation: stack(
			line("h1", "// Run one file that uses preview features:"),
			line("r1", "//   java --enable-preview --source 27 Main.java"),
			"",
			line("h2", "// Or compile first, then run:"),
			line("c1", "//   javac --release 27 --enable-preview Main.java"),
			line("c2", "//   java --enable-preview Main"),
		),
		flow: [
			on("permanent").focus.all(),
			on("switched").focus("h1", "r1"),
			on("enable").bright("--enable-preview", { nth: 1 }),
			on("compiling").focus("h2", "c1", "c2"),
			on("single").focus("h1", "r1"),
			on("source").nth(1).bright("--source 27"),
			on("peek").focus.all(),
		],
	},
})

const primitivePatterns = section("primitive-patterns", {
	since: { version: 27, status: "preview", note: "First previewed in Java 23" },
	transcript: `
		The first preview in Java twenty seven is **primitive types in patterns**.
		In standard Java, you can't use instanceof to test a plain int against another primitive type.

		With this preview, you can. Asking whether an int is an instance of byte really means:
		does this number fit in a byte without losing anything? One hundred does.
		One thousand would not, so the check is false.

		Switch gets the same power. You can write case int with a guard, right alongside constant cases.
	`,
	code: {
		animation: stack(
			line("decl", ["int score = 100", slot.optional("v", "0"), ";"]),
			line("if", "if (score instanceof byte b) {"),
			line("print", ['    IO.println("it fits: " + b);', slot.optional("out", output("it fits: 100"))]),
			line("endif", "}"),
			slot.optional("sw", line("sw", "String size = switch (score) {")),
			slot.optional("c0", line("c0", '    case 0 -> "none";')),
			slot.optional("c1", line("c1", '    case int n when n < 10 -> "small";')),
			slot.optional("c2", line("c2", '    case int n -> "big";')),
			slot.optional("sw", line("end", "};")),
		),
		flow: [
			on("primitive").nth(1).focus("decl", "if"),
			on("instanceof").cursor("instanceof"),
			on("fit").bright("byte b"),
			on("hundred").slots({ out: "shown" }).focus("print"),
			on("thousand").slots({ v: "shown", out: "hidden" }).bright("1000").squiggle("byte b"),
			on("Switch").slots({ sw: "shown" }).focus("sw", "end"),
			on("case").nth(1).slots({ c2: "shown" }).focus("c2"),
			on("guard").slots({ c1: "shown" }).focus("c1").bright("when n < 10"),
			on("constant").slots({ c0: "shown" }).focus("c0").cursor("case 0"),
		],
	},
})

const lazyConstants = section("lazy-constants", {
	since: { version: 27, status: "preview", note: "First previewed in Java 25, as stable values" },
	transcript: `
		The second preview is **lazy constants**. Sometimes a final value is costly to compute,
		like loading a big settings file, and you might not even need it.

		A lazy constant holds a recipe instead of a value. You make one with \`LazyConstant.of\` and a lambda.
		Nothing runs yet.

		The first time you call get, the lambda runs and its result is stored.
		Every call after that hands back the same stored value, without running the lambda again.
		This API was already renamed once, from stable values, so expect it to keep changing.
	`,
	code: {
		animation: stack(
			line("decl", "final LazyConstant<String> theme = LazyConstant.of(() -> {"),
			line("load", ['    IO.println("loading...");', slot.optional("o1", output("loading..."))]),
			line("ret", '    return "dark";'),
			line("decle", "});"),
			"",
			line("main", "void main() {"),
			line("g1", ["    IO.println(theme.get());", slot.optional("o2", output("dark"))]),
			line("g2", ["    IO.println(theme.get());", slot.optional("o3", output("dark"))]),
			line("close", "}"),
		),
		flow: [
			on("lazy").nth(1).cursor("LazyConstant", { nth: 1 }),
			on("loading").focus("load", "ret"),
			on("recipe").focus("decl", "load", "ret", "decle"),
			on("Nothing").bright("() -> {"),
			on("get").nth(1).focus("g1", "load").slots({ o1: "shown", o2: "shown" }),
			on("Every").focus("g2").slots({ o3: "shown" }),
			on("renamed").focus.all(),
		],
	},
})

const structured = section("structured-concurrency", {
	since: { version: 27, status: "preview", note: "Incubated in 19 and 20, a preview since 21" },
	transcript: `
		The third preview is **structured concurrency**. When one job splits into smaller tasks
		that run at the same time, it treats them as a single unit of work.

		You open a scope in a try with resources, and fork each subtask.
		Each fork runs in its own virtual thread.

		Then join waits for all of them. If any subtask fails, the others are cancelled and join throws,
		so nothing is left running in the background. If they all succeed, get gives you each result.

		This preview has changed several times already, so check the current docs before you rely on it.
	`,
	code: {
		animation: stack(
			line("try", "try (var scope = StructuredTaskScope.open()) {"),
			line("f1", "    var user  = scope.fork(() -> findUser(id));"),
			line("f2", "    var order = scope.fork(() -> findOrder(id));"),
			line("join", "    scope.join();"),
			line("print", '    IO.println(user.get() + " ordered " + order.get());'),
			line("close", "}"),
		),
		flow: [
			on("structured").nth(1).focus.all(),
			on("open").focus("try").cursor("StructuredTaskScope"),
			on("fork").nth(1).focus("f1", "f2").cursor("fork", { nth: 1 }),
			on("virtual").bright("() -> findUser(id)"),
			on("join").nth(1).focus("join").cursor("join"),
			on("fails").squiggle("findOrder(id)"),
			on("get").nth(1).focus("print").cursor("get", { nth: 1 }),
			on("changed").focus.all(),
		],
	},
})

export default chapter(
	"java-27-previews",
	"What's Coming: Java 27 Previews",
	[
		group("releases", "Releases and Previews", [cadence, previews]),
		group("previews-27", "Previews in Java 27", [primitivePatterns, lazyConstants, structured]),
	],
	{ description: "The six-month release cadence, LTS, preview features and what's previewing in JDK 27", order: 79 },
)

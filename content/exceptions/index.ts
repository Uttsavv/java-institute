import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Exceptions" in Modern Java by Ethan McCue (https://javabook.mccue.dev/exceptions, Apache-2.0).
// Lesson text and examples are original.

const whatIs = section("what-is-an-exception", {
	transcript: `
		Sometimes your program asks Java to do something it simply can't, like dividing a number by zero.
		When that happens, Java **throws an exception**.

		Normally, code runs from top to bottom, one line after another.
		An exception breaks that flow. The program stops right there,
		and the lines after it never run.
	`,
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("a", "    int slices = 8;"),
			line("b", "    int people = 0;"),
			line("div", "    int each = slices / people;"),
			line("print", '    IO.println("Everyone gets " + each);'),
			line("close", "}"),
			slot.optional("out", line("out", output("java.lang.ArithmeticException: / by zero"))),
		),
		flow: [
			on("dividing").focus("div").bright("slices / people"),
			on("zero").focus("b", "div"),
			on("throws").slots({ out: "shown" }).focus("div", "out").sound("doom"),
			on("bottom").focus.all(),
			on("stops").focus("div"),
			on("never").squiggle('IO.println("Everyone gets " + each)'),
		],
	},
})

const throwing = section("throw", {
	transcript: `
		You can throw exceptions yourself, too. Write throw, then new, then the kind of exception.
		For now, \`RuntimeException\` is the only kind you need.

		This method refuses a negative age. The first call is fine.
		The second call throws, and the program crashes before the last line.

		Put a message in the parentheses to explain what went wrong. Whoever sees the crash will thank you.
	`,
	code: {
		animation: stack(
			line("sig", "void checkAge(int age) {"),
			line("if", "    if (age < 0) {"),
			line("throw", ["        throw new RuntimeException(", slot.optional("msg", '"Age can\'t be negative"'), ");"]),
			line("ifEnd", "    }"),
			line("sigEnd", "}"),
			line("main", "void main() {"),
			line("c1", "    checkAge(30);"),
			line("p1", ['    IO.println("First check passed");', slot.optional("o1", output("First check passed"))]),
			line("c2", "    checkAge(-5);"),
			line("p2", '    IO.println("Never printed");'),
			line("close", "}"),
			slot.optional(
				"err",
				line("err", [
					slot.optional("o2", output("java.lang.RuntimeException")),
					slot.optional("o3", output("java.lang.RuntimeException: Age can't be negative")),
				]),
			),
		),
		flow: [
			on("throw").nth(2).focus("throw").cursor("throw new"),
			on("RuntimeException").cursor("RuntimeException"),
			on("negative").focus("if"),
			on("first").slots({ o1: "shown" }).focus("c1", "p1"),
			on("second").slots({ err: "shown", o2: "shown" }).focus("c2", "err").sound("doom"),
			on("last").squiggle('IO.println("Never printed")'),
			on("message").slots({ msg: "shown" }).focus("throw").cursor('"Age can\'t be negative"'),
			on("crash").nth(2).slots({ o2: "hidden", o3: "shown" }).focus("c2", "err"),
		],
	},
})

const stackTraces = section("stack-traces", {
	transcript: `
		When an exception crashes your program, Java prints a **stack trace**.

		Here main calls load, and load calls parse. Those calls pile up on top of each other, like a stack.
		When parse throws, the trace lists every method in that chain, with line numbers,
		from the one that failed all the way back down to main.

		It looks scary, but it's really a map. It tells you exactly where things broke, and how you got there.
	`,
	code: {
		animation: stack(
			line("p1", "void parse() {"),
			line("p2", '    throw new RuntimeException("bad data");'),
			line("p3", "}"),
			line("l1", "void load() {"),
			line("l2", "    parse();"),
			line("l3", "}"),
			line("m1", "void main() {"),
			line("m2", "    load();"),
			line("m3", "}"),
			slot.optional("trace", line("t0", '// Exception in thread "main"')),
			slot.optional("trace", line("t0b", "//   java.lang.RuntimeException: bad data")),
			slot.optional("t12", line("t1", "//     at Main.parse(Main.java:2)")),
			slot.optional("t12", line("t2", "//     at Main.load(Main.java:5)")),
			slot.optional("t3", line("t3", "//     at Main.main(Main.java:8)")),
		),
		flow: [
			on("stack").nth(1).slots({ trace: "shown" }).focus("t0", "t0b"),
			on("main").nth(1).focus("m2"),
			on("load").nth(2).focus("l2"),
			on("pile").focus("m2", "l2", "p2"),
			on("throws").focus("p2", "t0", "t0b"),
			on("lists").slots({ t12: "shown" }).focus("t1", "t2"),
			on("chain").slots({ t3: "shown" }).focus("t1", "t2", "t3"),
			on("numbers").focus("t1", "t2", "t3").bright("Main.java:2"),
			on("failed").focus("t1", "p2"),
			on("down").focus("t3", "m2"),
			on("map").focus.all(),
		],
	},
})

const tryCatch = section("try-catch", {
	transcript: `
		If you know some code might fail, and you know what to do when it does,
		you can **catch** the exception instead of letting it crash your program.

		Put the risky code inside a try block. After it, write catch, and in parentheses,
		the kind of exception and a name for it, usually just e.
		If you never use that name, modern Java lets you write an underscore instead.
		The catch block runs only if something in the try block throws.

		You can't have a catch without a try, just like you can't have an else without an if.
		And for now, every try needs a catch after it.
	`,
	code: {
		animation: stack(
			line("in", 'String input = "twelve";'),
			line("try", "try {"),
			line("parse", "    int n = Integer.parseInt(input);"),
			line("ok", '    IO.println("Got " + n);'),
			line("catch", "} catch (RuntimeException e) {"),
			line("bad", ['    IO.println("Not a number");', slot.optional("out", output("Not a number"))]),
			line("close", "}"),
		),
		flow: [
			on("fail").focus("parse"),
			on("catch").nth(1).focus("catch"),
			on("risky").focus("try", "parse", "ok").cursor("try"),
			on("catch").nth(2).focus("catch").cursor("catch"),
			on("kind").bright("RuntimeException"),
			on("name").bright("e"),
			on("runs").slots({ out: "shown" }).focus("bad").sound("success"),
			on("without").nth(1).focus("try", "catch"),
		],
	},
})

export default chapter(
	"exceptions",
	"Exceptions",
	[group("throwing", "Throwing", [whatIs, throwing, stackTraces]), group("catching", "Catching", [tryCatch])],
	{ description: "throw, messages, stack traces and try/catch", order: 29 },
)

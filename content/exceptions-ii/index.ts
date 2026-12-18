import { chapter, empty, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Exceptions II" in Modern Java by Ethan McCue (https://javabook.mccue.dev/exceptions_ii, Apache-2.0).
// Lesson text and examples are original.

const checked = section("checked-exceptions", {
	transcript: `
		So far you've only thrown RuntimeException. But Java has many kinds of exceptions,
		and they come in two families: **checked** and **unchecked**.

		When code might throw a checked exception, Java forces the surrounding code to deal with it.
		That's where the name comes from. You have to check for it.

		Here, throwing a plain Exception makes the whole method refuse to compile, because nothing handles it.

		Checked exceptions are meant for problems the caller could sensibly recover from.
	`,
	code: {
		animation: stack(
			line("sig", "int splitBill(int total, int people) {"),
			line("if", "    if (people == 0) {"),
			line("throw", '        throw new Exception("Nobody to split with");'),
			slot.optional("err", line("err", ["        ", output("error: unreported exception")])),
			line("endif", "    }"),
			line("ret", "    return total / people;"),
			line("close", "}"),
		),
		flow: [
			on("families").focus.all(),
			on("forces").focus("throw"),
			on("plain").cursor("Exception"),
			on("refuse").slots({ err: "shown" }).squiggle("throw new Exception").sound("error"),
			on("recover").focus("sig"),
		],
	},
})

const unchecked = section("unchecked-exceptions", {
	transcript: `
		Swap in RuntimeException, and the error disappears. That's an **unchecked** exception.
		No code is forced to account for it.

		If you want a checked exception and nothing more specific fits, plain Exception is the usual pick.
		For an unchecked one, reach for RuntimeException.

		The names are a historical accident. Unchecked exceptions were first meant for errors from the Java runtime itself.
		By the time people used them everywhere, it was far too late to rename them.
	`,
	code: {
		animation: stack(
			line("sig", "int splitBill(int total, int people) {"),
			line("if", "    if (people == 0) {"),
			line("throw", [
				"        throw new ",
				slot("exc", { checked: "Exception", unchecked: "RuntimeException" }),
				'("Nobody to split with");',
			]),
			slot.optional("err", line("err", ["        ", output("error: unreported exception")])),
			line("endif", "    }"),
			line("ret", "    return total / people;"),
			line("close", "}"),
		),
		base: { err: "shown" },
		flow: [
			on("Swap").slots({ exc: "unchecked" }).cursor("RuntimeException"),
			on("disappears").slots({ err: "hidden" }).sound("success"),
			on("reach").cursor("RuntimeException"),
			on("accident").bright("RuntimeException"),
			on("itself").cursor("RuntimeException"),
		],
	},
})

const throwsClause = section("throws", {
	transcript: `
		One way to handle a checked exception is to admit it. Add **throws**, then the exception type,
		to the end of the method's declaration. Now the method compiles.

		But the responsibility moves to whoever calls it. This party method doesn't handle the exception,
		so now it's the one that fails to compile.

		You can list unchecked exceptions after throws too. Java never requires that,
		but it's a helpful hint for the humans reading your code.
	`,
	code: {
		animation: stack(
			line("sig", ["int splitBill(int total, int people)", slot("open", { plain: " {", wrapped: "" })]),
			slot.optional(
				"throws",
				line("thr", ["        throws ", slot("exc", { checked: "Exception", unchecked: "RuntimeException" }), " {"]),
			),
			line("if", "    if (people == 0) {"),
			line("throw", [
				"        throw new ",
				slot("exc", { checked: "Exception", unchecked: "RuntimeException" }),
				'("Nobody to split with");',
			]),
			line("endif", "    }"),
			line("ret", "    return total / people;"),
			line("close", "}"),
			line("party", "void party() {"),
			line("call", ["    splitBill(60, 0);", slot.optional("err", output("error: unreported exception"))]),
			line("pclose", "}"),
		),
		flow: [
			on("admit").focus("sig"),
			on("throws").nth(1).slots({ throws: "shown", open: "wrapped" }).cursor("throws", { nth: 1 }),
			on("compiles").sound("success"),
			on("whoever").focus("party", "call", "pclose"),
			on("fails").slots({ err: "shown" }).squiggle("splitBill(60, 0)").sound("error"),
			on("unchecked").slots({ exc: "unchecked", err: "hidden" }).focus.all().cursor("RuntimeException", { nth: 1 }),
			on("humans").bright("throws RuntimeException"),
		],
	},
})

const propagating = section("propagating-exceptions", {
	transcript: `
		Once a method declares throws, the exception has to **propagate**, which means spread,
		to every method that calls it.

		Open might throw, so start, which calls open, has to declare throws as well.
		And now that start can throw, so can main.

		The main method is allowed to declare any checked exception. If one travels all the way up there,
		the program crashes and prints it.
	`,
	code: {
		animation: stack(
			line("open", "void open() throws Exception {"),
			line("throw", '    throw new Exception("Save file missing");'),
			line("oclose", "}"),
			line("start", ["void start()", slot.optional("t1", " throws Exception"), " {"]),
			line("callOpen", "    open();"),
			line("sclose", "}"),
			line("main", ["void main()", slot.optional("t2", " throws Exception"), " {"]),
			line("callStart", ["    start();", slot.optional("out", output("java.lang.Exception: Save file missing"))]),
			line("mclose", "}"),
		),
		flow: [
			on("propagate").focus("open", "throw", "oclose"),
			on("Open").nth(1).cursor("throws Exception", { nth: 1 }),
			on("calls")
				.nth(2)
				.focus("start", "callOpen", "sclose")
				.slots({ t1: "shown" })
				.cursor("throws Exception", { nth: 2 }),
			on("main")
				.nth(1)
				.focus("main", "callStart", "mclose")
				.slots({ t2: "shown" })
				.cursor("throws Exception", { nth: 3 }),
			on("crashes").slots({ out: "shown" }).sound("doom"),
		],
	},
})

const rethrowing = section("rethrowing-exceptions", {
	transcript: `
		When you catch an exception, you're allowed to throw one again. That's **rethrowing**.

		It's handy when you want to react to a problem, like printing a message,
		but still let the rest of the program know that something went wrong.

		You can also wrap it. Throw a new RuntimeException with the original inside.
		Now start doesn't need throws at all.

		That might feel like cheating. But a checked exception exists to make the caller choose.
		If crashing is an acceptable choice, wrapping is perfectly fine.
	`,
	code: {
		animation: stack(
			line("sig", ["void start()", slot("mode", { rethrow: " throws Exception", wrap: empty }), " {"]),
			line("try", "    try {"),
			line("call", "        open();"),
			line("catch", "    } catch (Exception e) {"),
			line("print", '        IO.println("Could not open the save");'),
			line("throw", ["        ", slot("mode", { rethrow: "throw e;", wrap: "throw new RuntimeException(e);" })]),
			line("tclose", "    }"),
			line("close", "}"),
		),
		flow: [
			on("catch").nth(1).focus("catch"),
			on("again").focus("throw").cursor("throw e"),
			on("printing").focus("print"),
			on("wrap").nth(1).slots({ mode: "wrap" }).focus("throw").sound("whoosh"),
			on("original").bright("(e)"),
			on("doesn't").focus("sig"),
			on("choose").focus.all(),
		],
	},
})

export default chapter(
	"exceptions-ii",
	"Exceptions II",
	[
		group("two-kinds", "Two Kinds of Exceptions", [checked, unchecked]),
		group("handling", "Passing Exceptions Along", [throwsClause, propagating, rethrowing]),
	],
	{ description: "Checked and unchecked exceptions, throws, propagation and rethrowing", order: 36 },
)

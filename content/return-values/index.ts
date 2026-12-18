import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Return Values" in Modern Java by Ethan McCue (https://javabook.mccue.dev/return_values, Apache-2.0).
// Lesson text and examples are original.

const returning = section("returning-a-value", {
	transcript: `
		So far, methods have only done things, like printing. Methods can also hand a result back
		to whoever called them. That's called **returning** a value.

		Instead of void, write the type of the result before the method's name. This method returns an int.

		Inside, a return statement says which value to send back.
		The caller can then use the call like any other value.
		Here we store it in a variable and print forty two.
	`,
	code: {
		animation: stack(
			line("sig", [slot("rt", { none: "void", int: "int" }), " doubled(int x) {"]),
			slot.optional("ret", line("ret", "    return x * 2;")),
			line("close", "}"),
			line("blank", ""),
			line("main", "void main() {"),
			slot.optional("use", line("use", "    int answer = doubled(21);")),
			slot.optional("print", line("print", ["    IO.println(answer);", slot.optional("out", output("42"))])),
			line("end", "}"),
		),
		flow: [
			on("returning").focus("sig"),
			on("Instead").slots({ rt: "int" }).cursor("int"),
			on("statement").slots({ ret: "shown" }).focus("ret").cursor("return"),
			on("caller").slots({ use: "shown" }).focus("use").cursor("doubled(21)"),
			on("store").bright("answer"),
			on("forty").slots({ print: "shown", out: "shown" }).focus("print").sound("success"),
		],
	},
})

const returnExits = section("return-exits-early", {
	transcript: `
		A return statement ends the method **immediately**. Nothing after it in the method runs.

		That includes loops. If a return happens inside a loop, it jumps straight out of the loop
		and out of the method, a bit like break.

		This method searches an array for the first negative number. As soon as it finds one, it returns it.
		If the loop finishes without finding any, the last line returns zero instead.
	`,
	code: {
		animation: stack(
			line("sig", "int firstNegative(int[] nums) {"),
			line("for", "    for (int i = 0; i < nums.length; i++) {"),
			line("if", "        if (nums[i] < 0) {"),
			line("ret", "            return nums[i];"),
			line("endif", "        }"),
			line("endfor", "    }"),
			line("zero", "    return 0;"),
			line("close", "}"),
		),
		flow: [
			on("immediately").cursor("return", { nth: 1 }),
			on("loops").focus("for", "endfor"),
			on("jumps").focus("ret"),
			on("searches").focus.range("for", "endfor"),
			on("finds").focus("if", "ret"),
			on("finishes").focus("zero").cursor("return 0"),
		],
	},
})

const exhaustive = section("exhaustive-returns", {
	transcript: `
		If a method promises a value, Java checks that **every** path through it ends in a return.

		Look at this one. When the number is negative it returns a word. But what if it isn't?
		There's no return for that case, so Java rejects the method.

		Add an else that returns too, and now every possible path is covered.
		A method where every path returns is called **exhaustive**.
	`,
	code: {
		animation: stack(
			line("sig", "String sign(int n) {"),
			line("if", "    if (n < 0) {"),
			line("neg", '        return "negative";'),
			line("endif", ["    }", slot.optional("els", " else {")]),
			slot.optional("pos", line("pos", '        return "not negative";')),
			slot.optional("endelse", line("endelse", "    }")),
			line("close", ["}", slot.optional("err", "  // error: missing return")]),
		),
		flow: [
			on("promises").cursor("String"),
			on("negative").nth(1).focus("if", "neg"),
			on("isn't").focus("endif", "close"),
			on("rejects").slots({ err: "shown" }).squiggle("}", { nth: 2, color: "red" }).sound("error"),
			on("else")
				.slots({ els: "shown", pos: "shown", endelse: "shown", err: "hidden" })
				.focus("endif", "pos", "endelse"),
			on("exhaustive").focus.all().sound("success"),
		],
	},
})

const voidMethods = section("void-and-bare-return", {
	transcript: `
		Every method declares a return type. \`void\` is the type you write when a method returns nothing at all.
		That's what the void in \`main\` has meant this whole time.

		Careful, though. Printing something is not the same as returning it.
		This method shows text on screen, but gives nothing back to its caller.

		A void method can still leave early. Just write return with no value after it.
		Here, if there's no name, the method stops before printing anything.
	`,
	code: {
		animation: stack(
			line("sig", "void greet(String name) {"),
			slot.optional("guard", line("guard", "    if (name.length() == 0) {")),
			slot.optional("ret", line("ret", "        return;")),
			slot.optional("endif", line("endif", "    }")),
			line("print", '    IO.println("Hello, " + name);'),
			line("close", "}"),
		),
		flow: [
			on("declares").cursor("void"),
			on("main").bright("void"),
			on("Printing").focus("print"),
			on("nothing").nth(2).focus("sig"),
			on("early").slots({ guard: "shown", ret: "shown" }).focus("ret"),
			on("value").nth(1).slots({ endif: "shown" }).cursor("return;"),
			on("stops").focus("guard", "ret"),
		],
	},
})

const conversion = section("return-conversion", {
	transcript: `
		The value you return gets converted to the method's declared type, if Java knows a safe way to do it.

		This method says it returns a double, but returns an int. That's fine. The int five quietly
		becomes five point zero.

		Going the other way can lose information, so Java won't do it for you.
		To return a double from an int method, you have to cast it yourself.
	`,
	code: {
		animation: stack(
			line("a", "double five() {"),
			line("a1", "    int x = 5;"),
			line("a2", ["    return x;", slot.optional("o1", output("5.0"))]),
			line("a3", "}"),
			slot.optional("b", line("b", "int rounded() {")),
			slot.optional("b1", line("b1", "    double d = 9.7;")),
			slot.optional(
				"b2",
				line("b2", ["    return ", slot.optional("cast", "(int) "), "d;", slot.optional("err", "  // error!")]),
			),
			slot.optional("b3", line("b3", "}")),
		),
		flow: [
			on("converted").focus("a"),
			on("double").nth(1).cursor("double"),
			on("int").nth(1).focus("a1", "a2"),
			on("becomes").slots({ o1: "shown" }).sound("pop"),
			on("other").slots({ b: "shown", b1: "shown" }).focus("b", "b1"),
			on("won't").slots({ b2: "shown", b3: "shown", err: "shown" }).focus("b2").sound("error"),
			on("cast").slots({ cast: "shown", err: "hidden" }).bright("(int)").sound("success"),
		],
	},
})

const unreachable = section("unreachable-statements", {
	transcript: `
		Since return ends the method, any line written directly after it could never run.
		Java calls that an **unreachable statement**, and it refuses to compile your program.

		Java's check is simple, though, and easy to fool. Wrap the return in an if with a condition of true,
		and Java accepts it, even though the last line still never runs.
		When checking this, Java never looks at an if's condition, so it assumes the if might be skipped.
	`,
	code: {
		animation: stack(
			line("sig", "void demo() {"),
			line("a", '    IO.println("A");'),
			slot.optional("tricked", line("if", "    if (true) {")),
			line("ret", ["    ", slot.optional("tricked", "    "), "return;"]),
			slot.optional("tricked", line("endif", "    }")),
			line("b", ['    IO.println("B");', slot.optional("err", "  // error: unreachable")]),
			line("close", "}"),
		),
		flow: [
			on("directly").focus("ret", "b"),
			on("unreachable").nth(1).slots({ err: "shown" }).squiggle('IO.println("B")', { color: "red" }).sound("error"),
			on("Wrap").slots({ tricked: "shown", err: "hidden" }).focus("if", "ret", "endif"),
			on("accepts").sound("derp"),
			on("never").nth(2).focus("b"),
		],
	},
})

export default chapter(
	"return-values",
	"Return Values",
	[
		group("return-basics", "Returning Values", [returning, returnExits, exhaustive]),
		group("return-more", "void, Conversion, Reachability", [voidMethods, conversion, unreachable]),
	],
	{ description: "Return types, return statements, exhaustiveness, void and conversions", order: 18 },
)

import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Recursion" in Modern Java by Ethan McCue (https://javabook.mccue.dev/recursion, Apache-2.0).
// Lesson text and examples are original.

const intro = section("calling-yourself", {
	transcript: `
		You know a method can call other methods. Here's something less obvious: a method can call **itself**.
		That's called **recursion**.

		This method prints a number, then calls itself with a number one smaller.
		Each call does a little work and hands the rest to the next call.

		Fair warning: recursion feels awkward at first, especially after you've learned loops. That's normal.
		Once it clicks, it stays with you.
	`,
	code: {
		animation: stack(
			line("sig", "void launch(int n) {"),
			line("print", ["    IO.println(n);", slot.optional("o", output("3 2 1 0"))]),
			line("if", "    if (n > 0) {"),
			line("call", "        launch(n - 1);"),
			line("endif", "    }"),
			line("close", "}"),
			line("main", "void main() { launch(3); }"),
		),
		flow: [
			on("itself").nth(1).focus("call").cursor("launch", { nth: 2 }),
			on("prints").focus("print"),
			on("smaller").bright("n - 1"),
			on("hands").slots({ o: "shown" }).focus.all(),
			on("awkward").sound("derp"),
		],
	},
})

const baseCase = section("base-case", {
	transcript: `
		A recursive method has to stop calling itself at some point. If it always called itself, it would never end.

		The situation where it doesn't recurse is called the **base case**. Here, when the number reaches zero or below, we print liftoff and stop.

		Every other call should move closer to the base case. Subtracting one each time guarantees we get there.
	`,
	code: {
		animation: stack(
			line("sig", "void launch(int n) {"),
			line("if", "    if (n <= 0) {"),
			line("base", '        IO.println("Liftoff!");'),
			line("else", "    } else {"),
			line("print", "        IO.println(n);"),
			line("call", "        launch(n - 1);"),
			line("endif", "    }"),
			line("close", "}"),
		),
		flow: [
			on("stop").nth(1).focus("call"),
			on("never").status("launch(n - 1)", "running"),
			on("base").nth(1).focus("if", "base"),
			on("liftoff").cursor("Liftoff!"),
			on("closer").focus("call"),
			on("Subtracting").bright("n - 1"),
		],
	},
})

const delegation = section("delegation", {
	transcript: `
		Don't confuse recursion with **delegation**. That's when one method passes the work to another method with the same name,
		but different parameters.

		Here, the version with no arguments just calls the version that takes a count, supplying a default of three.

		That's not recursion. Overloads with different parameters are separate methods, even though they share a name. Java treats each overload as its own method, chosen by the arguments you pass.
	`,
	code: {
		animation: stack(
			line("a", "void cheer(int times) {"),
			line("loop", '    for (int i = 0; i < times; i++) IO.println("Hooray!");'),
			line("ac", "}"),
			line("b", "void cheer() {"),
			line("call", "    cheer(3);"),
			line("bc", "}"),
		),
		flow: [
			on("delegation").focus("call"),
			on("different").nth(1).bright("int times"),
			on("arguments").focus("b").cursor("cheer()"),
			on("default").focus("call").bright("3"),
			on("separate").focus("a", "b"),
		],
	},
})

const versusLoops = section("recursion-and-loops", {
	transcript: `
		Any loop can be rewritten using recursion. The countdown we built does the same job as this while loop.

		The loop's condition becomes the check for whether to recurse. The update, subtracting one, becomes the argument to the next call.

		The reverse isn't always so simple. Some problems are far easier to solve with recursion,
		and some can't be done with a plain loop at all without extra bookkeeping. That's why it's worth pushing through.
	`,
	code: {
		animation: stack(
			slot("form", {
				loop: stack(
					line("sig", "void launch(int n) {"),
					line("cond", "    while (n > 0) {"),
					line("print", "        IO.println(n);"),
					line("step", "        n = n - 1;"),
					line("endif", "    }"),
					line("close", "}"),
				),
				rec: stack(
					line("sig", "void launch(int n) {"),
					line("cond", "    if (n > 0) {"),
					line("print", "        IO.println(n);"),
					line("step", "        launch(n - 1);"),
					line("endif", "    }"),
					line("close", "}"),
				),
			}),
		),
		flow: [
			on("countdown").focus.all(),
			on("condition").slots({ form: "rec" }).focus("cond").sound("whoosh"),
			on("update").focus("step").bright("n - 1"),
			on("reverse").focus.all(),
			on("bookkeeping").sound("pop"),
		],
	},
})

const accumulators = section("accumulators", {
	transcript: `
		Loops often build up a result as they go, like a running total. With recursion, you can't easily share a local variable between calls.

		So you add an extra parameter, called an **accumulator**, and pass the updated total along with each call.
		When you hit the base case, the accumulator holds the answer, so you return it.

		To keep things tidy, add a second version without the accumulator. It just delegates, starting the total at zero.
	`,
	code: {
		animation: stack(
			line("sig", "int sumTo(int n, int total) {"),
			line("if", "    if (n == 0) {"),
			line("base", "        return total;"),
			line("else", "    } else {"),
			line("call", "        return sumTo(n - 1, total + n);"),
			line("endif", "    }"),
			line("close", "}"),
			slot.optional("wrap", line("wrap", "int sumTo(int n) { return sumTo(n, 0); }")),
			slot.optional("use", line("use", ["IO.println(sumTo(4));", slot.optional("o", output("10"))])),
		),
		flow: [
			on("running").focus("sig"),
			on("accumulator").nth(1).cursor("int total"),
			on("updated").focus("call").bright("total + n"),
			on("answer").focus("if", "base"),
			on("tidy").slots({ wrap: "shown" }).focus("wrap"),
			on("zero").slots({ use: "shown", o: "shown" }).bright("sumTo(n, 0)"),
		],
	},
})

const overSequences = section("recurse-over-strings-and-arrays", {
	transcript: `
		To walk through a string with recursion, make the current index a parameter.
		Handle the character at that index, then recurse with the index plus one.
		The base case is when the index reaches the length.

		Arrays work exactly the same way. Use square brackets and length instead of charAt and the length method.
		And for an ArrayList, use get and size.
	`,
	code: {
		animation: stack(
			line("sig", ["void printEach(", slot("ptype", { str: "String s", arr: "int[] s" }), ", int i) {"]),
			line("if", ["    if (i < ", slot("len", { str: "s.length()", arr: "s.length" }), ") {"]),
			line("print", ["        IO.println(", slot("item", { str: "s.charAt(i)", arr: "s[i]" }), ");"]),
			line("call", "        printEach(s, i + 1);"),
			line("endif", "    }"),
			line("close", "}"),
		),
		flow: [
			on("index").nth(1).cursor("int i"),
			on("Handle").focus("print"),
			on("plus").focus("call").bright("i + 1"),
			on("reaches").focus("if"),
			on("Arrays").slots({ ptype: "arr", len: "arr", item: "arr" }).sound("whoosh"),
			on("brackets").cursor("s[i]"),
			on("ArrayList").focus.all(),
		],
	},
})

export default chapter(
	"recursion",
	"Recursion",
	[
		group("recursion-basics", "Calling Yourself", [intro, baseCase, delegation]),
		group("recursion-patterns", "Recursive Patterns", [versusLoops, accumulators, overSequences]),
	],
	{ description: "Recursion: base cases, delegation, loops, accumulators, strings and arrays", order: 58 },
)

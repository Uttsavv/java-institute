import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Lambdas" in Modern Java by Ethan McCue (https://javabook.mccue.dev/lambdas, Apache-2.0).
// Lesson text and examples are original.

const functionalInterfaces = section("functional-interfaces", {
	since: { version: 8, feature: "@FunctionalInterface" },
	transcript: `
		An interface with exactly one method left to implement is called a **functional interface**.
		You might also hear it called a single abstract method interface.

		Other methods are allowed, as long as they're default or static. They don't count.

		Why that name? Because you can treat the whole thing like a function:
		its input and output are just that one method's.

		Add the \`@FunctionalInterface\` annotation, and Java checks this for you.
		Sneak in a second abstract method, and it won't compile.
	`,
	code: {
		animation: stack(
			slot.optional("ann", line("ann", "@FunctionalInterface")),
			line("decl", "interface Alarm {"),
			line("ring", "    void ring();"),
			slot.optional("extra", line("extra", "    void snooze();")),
			slot.optional("dflt", line("dflt", "    default void ringTwice() { ring(); ring(); }")),
			line("close", "}"),
		),
		flow: [
			on("exactly").focus("ring").cursor("ring"),
			on("default").slots({ dflt: "shown" }).focus("dflt").cursor("default"),
			on("input").focus("ring"),
			on("annotation").slots({ ann: "shown" }).cursor("@FunctionalInterface"),
			on("second").slots({ extra: "shown" }).squiggle("void snooze();").sound("error"),
		],
	},
})

const lambdaExpressions = section("lambda-expressions", {
	since: { version: 8 },
	transcript: `
		To make an Alarm, you don't need a whole class. You can write a **lambda expression**.

		For a method with no arguments, start with empty parentheses and an arrow.
		After the arrow comes a block of code in curly braces. That block becomes the body of ring.

		When the body is just one statement, you can drop the braces.
		Then call ring like any other method, and the lambda runs.
	`,
	code: {
		animation: stack(
			line("iface", "interface Alarm { void ring(); }"),
			line("main", "void main() {"),
			slot("body", {
				block: stack(
					line("l1", "    Alarm wake = () -> {"),
					line("l2", '        IO.println("Beep beep!");'),
					line("l3", "    };"),
				),
				short: line("l1", '    Alarm wake = () -> IO.println("Beep beep!");'),
			}),
			slot.optional("call", line("call", ["    wake.ring();", slot.optional("out", output("Beep beep!"))])),
			line("close", "}"),
		),
		flow: [
			on("whole").focus("iface"),
			on("lambda").nth(1).focus("l1", "l2", "l3"),
			on("parentheses").cursor("() ->"),
			on("block").nth(1).focus("l2"),
			on("drop").slots({ body: "short" }).focus("l1"),
			on("call").slots({ call: "shown" }).focus("call"),
			on("runs").slots({ out: "shown" }).sound("success"),
		],
	},
})

const argumentsAndReturn = section("arguments-and-return", {
	transcript: `
		If the method takes arguments, name them inside the parentheses.
		You can write their types, but Java usually knows them already, so you can leave them out.
		With exactly one argument, even the parentheses are optional.

		If the method returns a value, a lambda can return one too, with the return keyword inside braces.
		That return only leaves the lambda, not the method around it.

		And when the body is a single expression, skip both the return and the braces.
		The expression's value is the result.

		And if a lambda ignores its argument, you can name it with a single underscore.
	`,
	code: {
		animation: stack(
			line("iface", "interface Tip { double compute(double bill); }"),
			line("decl", [
				"Tip tip = ",
				slot.optional("paren", "("),
				slot.optional("type", "double "),
				"bill",
				slot.optional("paren", ")"),
				" -> ",
				slot("body", { block: "{", expr: "bill * 0.2;" }),
			]),
			slot("body", { block: stack(line("ret", "    return bill * 0.2;"), line("end", "};")), expr: stack() }),
			line("p", ["IO.println(tip.compute(50.0));", slot.optional("out", output("10.0"))]),
			slot.optional("flat", line("flat", "Tip flat = _ -> 5.0; // ignores the bill")),
		),
		base: { paren: "shown", type: "shown" },
		flow: [
			on("arguments").nth(1).bright("(double bill)"),
			on("leave").slots({ type: "hidden" }).cursor("(bill)"),
			on("optional").slots({ paren: "hidden" }).focus("decl"),
			on("returns").focus("ret").cursor("return"),
			on("leaves").focus("decl", "ret", "end"),
			on("skip").slots({ body: "expr" }).focus("decl").bright("bill * 0.2"),
			on("result").slots({ out: "shown" }).focus("p").sound("success"),
			on("underscore").slots({ flat: "shown" }).focus("flat").cursor("_ ->"),
		],
	},
})

const methodReferences = section("method-references", {
	since: { version: 8 },
	transcript: `
		Sometimes the code you want already lives in a method.
		Instead of wrapping it in a lambda, use a **method reference**: two colons between the owner and the method name.

		For a static method, write the class name. For a method on one particular object, write that object.

		There's a twist, too. A reference to the \`toUpperCase\` method of \`String\` fits an interface
		that takes a string and returns one. The string you pass in becomes the object the method runs on.

		And colon colon new points at a constructor.
	`,
	code: {
		animation: stack(
			line("iface", "interface Shout { String apply(String s); }"),
			line("cls", "class Text {"),
			line("loud", '    static String loud(String s) { return s + "!"; }'),
			line("clsEnd", "}"),
			line("a", [
				"Shout a = ",
				slot.optional("lam", "s -> "),
				"Text",
				slot("sep", { dot: ".", ref: "::" }),
				"loud",
				slot.optional("lam", "(s)"),
				";",
			]),
			slot.optional("inst", line("inst", 'Shout b = "Hey "::concat;')),
			slot.optional("up", line("up", "Shout c = String::toUpperCase;")),
			slot.optional("ctor", line("ctor", "Supplier<ArrayList<String>> make = ArrayList::new;")),
		),
		base: { lam: "shown" },
		flow: [
			on("lives").focus("loud").cursor("loud"),
			on("wrapping").focus("a"),
			on("reference").nth(1).slots({ lam: "hidden", sep: "ref" }).cursor("::"),
			on("class").nth(1).bright("Text::loud"),
			on("object").nth(1).slots({ inst: "shown" }).focus("inst"),
			on("twist").slots({ up: "shown" }).focus("up"),
			on("pass").bright("String::toUpperCase"),
			on("constructor").slots({ ctor: "shown" }).focus("ctor").cursor("ArrayList::new"),
		],
	},
})

const inference = section("inference", {
	transcript: `
		A lambda has no type of its own. Java works out which interface it implements from where you put it.

		That's why \`var\` can't hold a lambda. Nothing tells Java which interface you mean, so it gives up.

		Give it a hint. Write the interface as the variable's type.
		Or cast the lambda to the interface, with the interface name in parentheses in front of it.
	`,
	code: {
		animation: stack(
			line("iface", "interface Alarm { void ring(); }"),
			line("v", [
				slot("form", { v: "var", t: "Alarm" }),
				" wake = ",
				slot.optional("cast", "(Alarm) "),
				'() -> IO.println("Beep!");',
			]),
			slot.optional("err", line("err", "// error: cannot infer a type for var")),
		),
		flow: [
			on("works").focus("iface"),
			on("var").nth(1).slots({ err: "shown" }).squiggle("var").sound("error"),
			on("hint").focus("v"),
			on("variable").slots({ form: "t", err: "hidden" }).bright("Alarm", { nth: 2 }),
			on("cast").slots({ form: "v", cast: "shown" }).cursor("(Alarm)"),
		],
	},
})

const builtIns = section("built-in-functional-interfaces", {
	since: {
		version: 8,
		feature: "java.util.function",
		note: "Supplier, Consumer, Function and friends. Runnable is older",
	},
	transcript: `
		Java ships with a bunch of functional interfaces, ready to use.

		\`Runnable\` takes nothing and returns nothing. \`Supplier\` takes nothing and gives back a value.
		\`Consumer\` takes a value and returns nothing. And \`Function\` takes one value and returns another.
		There are two argument versions too, like \`BiFunction\`.

		You don't have to use them. Their names are pretty generic,
		and your own interface with a clear name is often better. Lambdas work the same either way.
	`,
	code: {
		animation: stack(
			line("r", 'Runnable hello = () -> IO.println("hi");'),
			slot.optional("s", line("s", "Supplier<Integer> dice = () -> 4;")),
			slot.optional("c", line("c", 'Consumer<String> shout = s -> IO.println(s + "!");')),
			slot.optional("f", line("f", "Function<String, Integer> size = s -> s.length();")),
			slot.optional("bi", line("bi", "BiFunction<Integer, Integer, Integer> add = (a, b) -> a + b;")),
		),
		flow: [
			on("Runnable").focus("r").cursor("Runnable"),
			on("Supplier").slots({ s: "shown" }).focus("s").cursor("Supplier"),
			on("Consumer").slots({ c: "shown" }).focus("c").cursor("Consumer"),
			on("Function").nth(2).slots({ f: "shown" }).focus("f").cursor("Function"),
			on("BiFunction").slots({ bi: "shown" }).focus("bi").cursor("BiFunction"),
			on("generic").focus.all(),
		],
	},
})

const checkedExceptions = section("checked-exceptions", {
	transcript: `
		One thing can catch you off guard. A lambda's body has to follow the rules of the interface's method.

		Reading a file can throw an \`IOException\`, which is checked.
		But the loader's method doesn't declare that it throws anything. So this lambda won't compile.

		There are two fixes. If you own the interface, add throws to its method.
		If you don't, like with Runnable or Supplier, catch the exception inside the lambda
		and rethrow it as an unchecked one.
	`,
	code: {
		animation: stack(
			line("iface", ["interface Loader { String load()", slot.optional("thr", " throws IOException"), "; }"]),
			slot("body", {
				bad: line("l1", 'Loader l = () -> Files.readString(Path.of("a.txt"));'),
				wrap: stack(
					line("l1", "Loader l = () -> {"),
					line("t", '    try { return Files.readString(Path.of("a.txt")); }'),
					slot.optional("cat", line("cat", "    catch (IOException e) {")),
					slot.optional("rt", line("rt", "        throw new UncheckedIOException(e);")),
					slot.optional("cat", line("cend", "    }")),
					line("e", "};"),
				),
			}),
		),
		flow: [
			on("rules").focus("iface"),
			on("Reading").squiggle("Files.readString"),
			on("declare").cursor("load()"),
			on("compile").sound("error"),
			on("own").slots({ thr: "shown" }).bright("throws IOException"),
			on("catch").nth(2).slots({ thr: "hidden", body: "wrap" }).focus("t"),
			on("inside").slots({ cat: "shown" }).focus("cat"),
			on("rethrow").slots({ rt: "shown" }).focus("rt").cursor("UncheckedIOException").sound("success"),
		],
	},
})

export default chapter(
	"lambdas",
	"Lambdas",
	[
		group("lambda-basics", "Lambdas", [functionalInterfaces, lambdaExpressions, argumentsAndReturn]),
		group("lambda-more", "References and Types", [builtIns, methodReferences, inference, checkedExceptions]),
	],
	{ description: "Functional interfaces, lambda expressions, method references and built-in interfaces", order: 69 },
)

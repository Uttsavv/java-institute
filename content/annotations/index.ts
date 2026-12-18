import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Annotations" in Modern Java by Ethan McCue (https://javabook.mccue.dev/annotations, Apache-2.0).
// Lesson text and examples are original.

const structuredComments = section("structured-comments", {
	transcript: `
		Comments are great for people reading your code. But a comment is just free text.
		A program can't easily make sense of it.

		**Annotations** are like structured comments. They start with an at sign, followed by a name,
		and they attach to a part of your program. Because they have a fixed shape,
		other code can find them and act on them.

		Here, the note about the bug becomes a to do annotation,
		and the promise about the result becomes a non negative annotation.
	`,
	code: {
		animation: stack(
			line(
				"c1",
				slot("todo", { comment: "// TODO: should add one, not two", ann: '@Todo("should add one, not two")' }),
			),
			line("m1", "int addOne(int x) { return x + 2; }"),
			line("c2", slot("nn", { comment: "// never returns a negative", ann: "@NonNegative" })),
			line("m2", "int abs(int x) { return x < 0 ? -x : x; }"),
		),
		flow: [
			on("Comments").nth(1).focus("c1", "c2"),
			on("free").bright("//", { nth: 1 }),
			on("structured").focus.all(),
			on("bug").slots({ todo: "ann" }).cursor("@Todo").focus("c1", "m1"),
			on("promise").slots({ nn: "ann" }).cursor("@NonNegative").focus("c2", "m2"),
		],
	},
})

const declareAndUse = section("declare-and-use", {
	transcript: `
		You declare an annotation with at interface, followed by its name.
		Java calls these annotation interfaces. They share a little with regular interfaces,
		but it's best to treat them as their own thing.

		Once declared, you can stick an annotation on almost any structural piece of a program.
		Here, \`Checked\` marks a class, and \`Positive\` marks a field.
		Methods, parameters and more work too.

		And you've used one already. The \`Override\` you put on methods is an annotation,
		and Java checks it for you.
	`,
	code: {
		animation: stack(
			line("d1", "@interface Checked {}"),
			line("d2", "@interface Positive {}"),
			slot.optional("cAnn", line("cAnn", "@Checked")),
			line("cls", "class Account {"),
			line("field", ["    ", slot.optional("pAnn", "@Positive "), "int balance;"]),
			slot.optional("ov", line("ov", "    @Override")),
			line("ts", '    public String toString() { return "Account"; }'),
			line("end", "}"),
		),
		flow: [
			on("declare").nth(1).focus("d1", "d2").cursor("@interface"),
			on("structural").focus.all(),
			on("Checked").slots({ cAnn: "shown" }).cursor("@Checked"),
			on("Positive").slots({ pAnn: "shown" }).cursor("@Positive"),
			on("Override").slots({ ov: "shown" }).cursor("@Override").focus("ov", "ts"),
			on("checks").sound("success"),
		],
	},
})

const elements = section("elements", {
	transcript: `
		Annotations can carry data, in **elements**. An element looks like an interface method,
		with two rules. It takes no arguments. And it returns one of a short list of types:
		strings, primitives like int and boolean, class objects, enums, other annotations,
		or arrays of those.

		When you use the annotation, you fill in each element by name,
		using literals, or array initializers in curly braces.

		There's one shortcut. If the only element you set is named \`value\`,
		you can leave off the name and just write what you want.
	`,
	code: {
		animation: stack(
			line("d", "@interface Todo {"),
			line("e1", "    String description();"),
			line("e2", "    int effort();"),
			line("e3", "    String[] tags();"),
			line("dEnd", "}"),
			slot.optional("u1", line("u1", '@Todo(description = "Add caching", effort = 3,')),
			slot.optional("u2", line("u2", '      tags = { "speed", "later" })')),
			slot.optional("n1", line("n1", "@interface Note { String value(); }")),
			slot.optional("n2", line("n2", '@Note("Ask about limits")')),
		),
		flow: [
			on("elements").nth(1).focus("e1", "e2", "e3"),
			on("arguments").cursor("()"),
			on("list").bright("String", { nth: 1 }).bright("int").bright("String[]"),
			on("fill").slots({ u1: "shown", u2: "shown" }).focus("u1", "u2"),
			on("literals").bright('"Add caching"').bright("3"),
			on("curly").cursor('{ "speed", "later" }'),
			on("shortcut").slots({ n1: "shown" }).focus("n1").cursor("value"),
			on("leave").slots({ n2: "shown" }).focus("n2").cursor('"Ask about limits"'),
		],
	},
})

const defaults = section("defaults", {
	transcript: `
		Filling in every element every time gets tedious. So an element can have a default.
		Write the word default after it, followed by the value.

		Now you only have to supply the elements without one.
		Leave out effort here and it quietly becomes one.
		You can still override a default whenever you want.

		If every element has a default, you can write the annotation with nothing after it at all.
		And the value shortcut still works, as long as value is the only one left without a default.
	`,
	code: {
		animation: stack(
			line("d", "@interface Todo {"),
			line("e1", "    String value();"),
			line("e2", ["    int effort()", slot.optional("def", " default 1"), ";"]),
			line("dEnd", "}"),
			line("u1", '@Todo("Add caching")'),
			line("cls", "class Cache {"),
			slot.optional("inner", line("inner", '    @Todo(value = "Tune size", effort = 5)')),
			line("field", "    int size;"),
			line("end", "}"),
		),
		flow: [
			on("tedious").squiggle('@Todo("Add caching")', { color: "red" }),
			on("default").nth(2).slots({ def: "shown" }).cursor("default"),
			on("supply").focus("e1"),
			on("Leave").focus("u1").cursor('@Todo("Add caching")'),
			on("override").slots({ inner: "shown" }).focus("inner").cursor("effort = 5"),
			on("nothing").focus.all(),
			on("shortcut").bright("value", { nth: 1 }),
		],
	},
})

const metaAnnotations = section("target-and-retention", {
	transcript: `
		Annotations are part of your program, so annotations can be annotated too.
		These are called meta annotations.

		The first is \`Target\`. By default an annotation can go almost anywhere.
		Target narrows that down, say to just fields and methods.

		The second is \`Retention\`. It decides how long an annotation sticks around.
		Source means it's thrown away after compiling. Class keeps it in the compiled file,
		but out of reach while running. And runtime keeps it available to reflection.
		For your own annotations, runtime is usually what you want. Leave retention off, and you get class.
	`,
	code: {
		animation: stack(
			line("imp", "import java.lang.annotation.*;"),
			slot.optional("t", line("t", "@Target({ ElementType.FIELD, ElementType.METHOD })")),
			slot.optional(
				"r",
				line("r", [
					"@Retention(RetentionPolicy.",
					slot("policy", { source: "SOURCE", cls: "CLASS", runtime: "RUNTIME" }),
					")",
				]),
			),
			line("decl", "@interface Important {}"),
		),
		flow: [
			on("meta").focus("decl"),
			on("Target").nth(1).slots({ t: "shown" }).cursor("@Target").focus("t"),
			on("narrows").bright("ElementType.FIELD").bright("ElementType.METHOD"),
			on("Retention").nth(1).slots({ r: "shown" }).cursor("@Retention").focus("r"),
			on("Source").cursor("SOURCE"),
			on("Class").slots({ policy: "cls" }).cursor("CLASS"),
			on("runtime").nth(1).slots({ policy: "runtime" }).cursor("RUNTIME"),
			on("usually").focus.all().sound("success"),
			on("off").slots({ policy: "cls" }).cursor("CLASS"),
		],
	},
})

const reading = section("reading-annotations", {
	transcript: `
		Here's the payoff. With runtime retention, reflection can read your annotations.

		Call \`getAnnotation\` on a field, method or class, and pass the annotation's class object.
		If it isn't there, you get null. If it is, you get an object whose element methods
		return the values that were written.

		This loop walks the fields of an order and reports the important ones.
		Tiny as it is, this trick powers a huge range of tools, from test runners to web frameworks.
	`,
	code: {
		animation: stack(
			line("ret", "@Retention(RetentionPolicy.RUNTIME)"),
			line("decl", "@interface Important { int level() default 1; }"),
			line("cls", "class Order {"),
			line("id", "    @Important(level = 3) public String id;"),
			line("note", "    public String note;"),
			line("end", "}"),
			line("for", "for (Field f : Order.class.getFields()) {"),
			line("get", "    Important imp = f.getAnnotation(Important.class);"),
			line("if", "    if (imp == null) continue;"),
			line("print", ['    IO.println(f.getName() + " " + imp.level());', slot.optional("out", output("id 3"))]),
			line("forEnd", "}"),
		),
		flow: [
			on("runtime").focus("ret").cursor("RUNTIME"),
			on("getAnnotation").focus("get").cursor("getAnnotation"),
			on("null").nth(1).focus("if").cursor("null"),
			on("element").focus("print").cursor("imp.level()"),
			on("loop").focus("for", "get", "if", "print", "forEnd"),
			on("reports").slots({ out: "shown" }).sound("success"),
			on("tools").focus.all(),
		],
	},
})

export default chapter(
	"annotations",
	"Annotations",
	[
		group("annotation-basics", "Declaring Annotations", [structuredComments, declareAndUse, elements, defaults]),
		group("annotation-runtime", "Annotations at Runtime", [metaAnnotations, reading]),
	],
	{ description: "Declaring annotations, elements, defaults, @Target, @Retention and reading them", order: 63 },
)

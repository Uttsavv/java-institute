import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Arguments" in Modern Java by Ethan McCue (https://javabook.mccue.dev/arguments, Apache-2.0).
// Lesson text and examples are original.

const declaringArguments = section("declaring-arguments", {
	transcript: `
		A method that does exactly the same thing every time is a bit limited.
		To customize what it does, a method can take **arguments**.

		You declare them inside the parentheses. Each argument looks just like a variable declaration:
		a type, then a name. This method takes one String called \`dish\`.

		Need more than one? Separate them with commas.
		Now the method also takes an int called \`count\`.
		Inside the body, you use arguments like any other variable.
	`,
	code: {
		animation: stack(
			line("sig", ["void order(String dish", slot.optional("second", ", int count"), ") {"]),
			line("body", ['    IO.println("Ordered: " + ', slot.optional("cnt", 'count + " " + '), "dish);"]),
			line("close", "}"),
		),
		flow: [
			on("customize").focus("sig"),
			on("parentheses").cursor("("),
			on("type").nth(1).bright("String"),
			on("dish").cursor("dish"),
			on("commas").slots({ second: "shown" }).cursor(","),
			on("count").nth(1).bright("int count"),
			on("body").slots({ cnt: "shown" }).focus("body"),
		],
	},
})

const callingWithArguments = section("calling-with-arguments", {
	transcript: `
		To call a method that takes arguments, put the values inside the parentheses.

		You can pass a literal directly, like the number two and the word tacos.
		Or you can pass a variable, and the method receives whatever value it holds.

		The values go in the same order as the declaration. The first value becomes \`count\`,
		and the second becomes \`dish\`. Swap them here, so the types don't match, and Java won't compile it.
	`,
	code: {
		animation: stack(
			line("sig", "void order(int count, String dish) {"),
			line("body", '    IO.println(count + " orders of " + dish);'),
			line("close", "}"),
			line("blank", ""),
			line("main", "void main() {"),
			line("lit", ['    order(2, "tacos");', slot.optional("o1", output("2 orders of tacos"))]),
			slot.optional("var1", line("var1", '    String side = "fries";')),
			slot.optional("var2", line("var2", ["    order(3, side);", slot.optional("o2", output("3 orders of fries"))])),
			slot.optional("bad", line("bad", '    order("soup", 1);  // error!')),
			line("end", "}"),
		),
		flow: [
			on("values").nth(1).focus("lit"),
			on("literal").cursor("2"),
			on("tacos").nth(1).bright('"tacos"').slots({ o1: "shown" }),
			on("variable").slots({ var1: "shown" }).focus("var1"),
			on("receives").slots({ var2: "shown", o2: "shown" }).focus("var2").cursor("side", { nth: 2 }),
			on("declaration").focus("sig"),
			on("first").bright("int count"),
			on("second").bright("String dish"),
			on("Swap").slots({ bad: "shown" }).focus("bad"),
			on("compile").squiggle('"soup", 1', { color: "red" }).sound("error"),
		],
	},
})

const reassigningArguments = section("reassigning-arguments", {
	transcript: `
		Inside the method, an argument is just a variable. So you can reassign it.

		But that only changes the method's own copy. Here the method sets \`dish\` to nothing,
		yet back in \`main\`, the variable \`lunch\` still holds soup.

		If you'd rather an argument never changes, mark it **final**.
		Then reassigning it is a compile error, and anyone reading the method knows the value stays put.
	`,
	code: {
		animation: stack(
			line("sig", ["void eat(", slot.optional("fin", "final "), "String dish) {"]),
			line("ate", '    IO.println("Ate " + dish);'),
			line("set", ['    dish = "nothing";', slot.optional("err", "  // error!")]),
			line("close", "}"),
			line("blank", ""),
			line("main", "void main() {"),
			line("decl", '    String lunch = "soup";'),
			line("call", "    eat(lunch);"),
			line("after", ["    IO.println(lunch);", slot.optional("out", output("soup"))]),
			line("end", "}"),
		),
		flow: [
			on("reassign").nth(1).focus("set"),
			on("copy").cursor("dish", { nth: 3 }),
			on("main").focus("decl", "call", "after"),
			on("soup").slots({ out: "shown" }).sound("pop"),
			on("final").slots({ fin: "shown" }).cursor("final"),
			on("error").slots({ err: "shown" }).squiggle("dish", { nth: 3, color: "red" }).sound("error"),
			on("stays").focus("sig"),
		],
	},
})

const argumentAliasing = section("argument-aliasing", {
	transcript: `
		Arrays behave differently, and the reason is aliasing.

		When you pass an array, the method doesn't get a copy of it. Its argument points at the **same** array
		as the caller's variable.

		So if the method changes an item, the caller sees that change.
		Here the array starts with ten, the method adds one to the first item,
		and afterwards \`main\` prints eleven.
	`,
	code: {
		animation: stack(
			line("sig", "void bump(int[] values) {"),
			line("body", "    values[0] = values[0] + 1;"),
			line("close", "}"),
			line("blank", ""),
			line("main", "void main() {"),
			line("decl", "    int[] nums = { 10 };"),
			line("call", "    bump(nums);"),
			line("print", ["    IO.println(nums[0]);", slot.optional("out", output("11"))]),
			line("end", "}"),
		),
		flow: [
			on("Arrays").focus("sig"),
			on("pass").focus("call"),
			on("same").bright("values", { nth: 1 }),
			on("changes").focus("body"),
			on("ten").focus("decl").bright("10"),
			on("adds").focus("body"),
			on("eleven").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const overloading = section("overloading", {
	transcript: `
		Two methods can share a name, as long as they take different arguments.
		Either different types, or a different number of them.

		Here there are three methods called \`show\`. One takes an int, one takes a String,
		and one takes two ints.

		When you call \`show\`, Java looks at what you passed and picks the matching one.
		Methods like these are called **overloads** of each other.
	`,
	code: {
		animation: stack(
			line("a", 'void show(int n) { IO.println("number " + n); }'),
			line("b", 'void show(String s) { IO.println("text " + s); }'),
			line("c", "void show(int a, int b) { IO.println(a + b); }"),
			line("blank", ""),
			line("main", "void main() {"),
			line("ca", ["    show(7);", slot.optional("o1", output("number 7"))]),
			line("cb", ['    show("hi");', slot.optional("o2", output("text hi"))]),
			line("cc", ["    show(2, 3);", slot.optional("o3", output("5"))]),
			line("end", "}"),
		),
		flow: [
			on("share").focus("a", "b", "c"),
			on("int").nth(1).focus("a"),
			on("String").focus("b"),
			on("ints").focus("c"),
			on("looks").focus("ca", "cb", "cc"),
			on("picks").slots({ o1: "shown", o2: "shown", o3: "shown" }).sound("pop"),
			on("overloads").focus.all().bright("show", { nth: 1 }),
		],
	},
})

const noVar = section("argument-types-required", {
	transcript: `
		One last rule. For a normal variable, you can write \`var\` and let Java figure out the type.

		Arguments don't allow that. Java has to know the type of each argument just from reading the declaration,
		so \`var\` is a compile error there.

		Always write the argument's type out in full, like double here.
		It's a little more typing, but anyone can read the declaration and know exactly what to pass.
	`,
	code: {
		animation: stack(
			line("local", 'var planet = "Mars";  // fine'),
			line("blank", ""),
			line("sig", [
				"void brew(",
				slot("t", { bad: "var", good: "double" }),
				" strength) {",
				slot.optional("err", "  // error!"),
			]),
			line("body", '    IO.println("Brewing at " + strength);'),
			line("close", "}"),
		),
		flow: [
			on("var").nth(2).focus("local").cursor("var"),
			on("allow").focus("sig"),
			on("error").slots({ err: "shown" }).squiggle("var", { nth: 2, color: "red" }).sound("error"),
			on("full").slots({ t: "good", err: "hidden" }).bright("double").sound("success"),
		],
	},
})

export default chapter(
	"arguments",
	"Arguments",
	[
		group("arguments-basics", "Passing Arguments", [declaringArguments, callingWithArguments]),
		group("arguments-rules", "How Arguments Behave", [reassigningArguments, argumentAliasing, overloading, noVar]),
	],
	{ description: "Declaring and passing arguments, final, aliasing and overloading", order: 17 },
)

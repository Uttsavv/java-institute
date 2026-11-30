import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Local Variables" in Modern Java by Ethan McCue (https://javabook.mccue.dev/variables, Apache-2.0).
// Lesson text and examples are original.

const declaring = section("declaring-variables", {
	transcript: `
		Programs need to remember things. For that, we use **variables**.

		A variable declaration has three parts.
		First, the **type**, which says what kind of value it holds. \`String\` means text.
		Then the **name**, which we choose.
		Then an equals sign and the **initial value**.

		From now on, the name stands for the value.
		So printing \`captain\` prints Ada.
	`,
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("decl", ['    String captain = "Ada";']),
			slot.optional("print", line("print", ["    IO.println(captain);", slot.optional("out", output("Ada"))])),
			line("close", "}"),
		),
		flow: [
			on("variables").focus("decl"),
			on("type")
				.nth(1)
				.at("String", (t) => t.bright().cursor()),
			on("name")
				.nth(1)
				.at("captain", (t) => t.bright().cursor()),
			on("initial").at('"Ada"', (t) => t.bright().cursor()),
			on("stands").slots({ print: "shown" }).focus("print").cursor("captain", { nth: 2 }),
			on("Ada").nth(1).slots({ out: "shown" }).sound("success"),
		],
	},
})

const usingVariables = section("using-variables", {
	transcript: `
		A variable can be used anywhere its value could go,
		even on the right side of another declaration.

		Here \`firstMate\` starts out with whatever \`captain\` holds.
		So both lines print Ada.
	`,
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("decl", '    String captain = "Ada";'),
			slot.optional("mate", line("mate", "    String firstMate = captain;")),
			slot.optional("p1", line("p1", ["    IO.println(captain);", slot.optional("o1", output("Ada"))])),
			slot.optional("p2", line("p2", ["    IO.println(firstMate);", slot.optional("o2", output("Ada"))])),
			line("close", "}"),
		),
		flow: [
			on("right").slots({ mate: "shown" }).focus("mate").cursor("captain", { nth: 2 }),
			on("starts").cursor("firstMate"),
			on("both").slots({ p1: "shown", p2: "shown" }).focus("p1", "p2"),
			on("Ada").slots({ o1: "shown", o2: "shown" }).sound("success"),
		],
	},
})

const naming = section("naming", {
	transcript: `
		Java has a convention for naming local variables, called **camel case**.

		If the name is one word, it's all lowercase.
		If it's several words, the first is lowercase and each new word starts with a capital letter.
		The capitals stick up like the humps on a camel.

		Java won't stop you from breaking this rule, but other Java programmers will notice,
		and following it makes your code easier for them to read.
	`,
	code: {
		animation: stack(
			line("one", '    String ship = "Nautilus";'),
			slot.optional("many", line("many", '    String favoriteShipName = "Nautilus";')),
			slot.optional("bad", line("bad", ["    String Favorite_ship_NAME = ", '"Nautilus";', "  // please don't"])),
		),
		flow: [
			on("one").nth(1).focus("one").cursor("ship"),
			on("several").slots({ many: "shown" }).focus("many").cursor("favoriteShipName"),
			on("capital").at("favoriteShipName", (t) => t.bright()),
			on("camel").nth(2).burst("favoriteShipName", "🐫"),
			on("breaking").slots({ bad: "shown" }).focus("bad").squiggle("Favorite_ship_NAME", { color: "red" }),
		],
	},
})

const reassignment = section("reassignment", {
	transcript: `
		Variables can change. After a variable is declared, you can give it a new value.

		To reassign, write just the name and the new value. Don't repeat the type.

		The first print shows Ada. After the reassignment, the same name means Grace,
		so the second print shows Grace.
	`,
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("decl", '    String captain = "Ada";'),
			line("p1", ["    IO.println(captain);", slot.optional("o1", output("Ada"))]),
			slot.optional("re", line("re", ["    ", slot("typed", { no: "", yes: "String " }), 'captain = "Grace";'])),
			slot.optional("p2", line("p2", ["    IO.println(captain);", slot.optional("o2", output("Grace"))])),
			line("close", "}"),
		),
		flow: [
			on("new").nth(1).slots({ re: "shown" }).focus("re"),
			on("name").cursor("captain", { nth: 3 }),
			on("repeat").slots({ typed: "yes" }).squiggle("String", { nth: 2, color: "red" }).sound("error"),
			on("type").slots({ typed: "no" }),
			on("first").slots({ o1: "shown" }).focus("p1"),
			on("reassignment").focus("re"),
			on("second").slots({ p2: "shown", o2: "shown" }).focus("p2").sound("success"),
		],
	},
})

const delayed = section("delayed-assignment", {
	transcript: `
		You don't have to give a variable its value right away.
		You can declare it with just a type and a name, and assign it later.

		That first assignment looks exactly like a reassignment.

		But Java is careful. If you try to use the variable before it has any value at all,
		your program won't compile. Java won't let you read a variable that might be empty.
	`,
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("decl", "    String winner;"),
			slot("order", {
				ok: stack(line("assign", '    winner = "Boaty McBoatface";'), line("print", "    IO.println(winner);")),
				bad: stack(line("print", "    IO.println(winner);"), line("assign", '    winner = "Boaty McBoatface";')),
			}),
			line("close", "}"),
		),
		flow: [
			on("declare").focus("decl").cursor("winner"),
			on("later").focus("assign"),
			on("reassignment").at("winner", (t) => t.bright(), { nth: 2 }),
			on("before").slots({ order: "bad" }).focus("print"),
			on("compile").squiggle("winner", { nth: 2, color: "red" }).sound("error"),
		],
	},
})

const types = section("types", {
	transcript: `
		Every variable has a type, and the type never changes.

		A \`String\` variable can only ever hold text.
		Try to put a number in it, and Java refuses before your program even runs.

		Think of a type as a shape. A round hole only takes round pegs.
		This sounds strict, and it is. That strictness catches a huge number of mistakes for you.
	`,
	code: {
		animation: stack(line("decl", ["    String color = ", slot("value", { text: '"green"', number: "8" }), ";"])),
		flow: [
			on("type").nth(1).cursor("String"),
			on("text").bright('"green"'),
			on("number").slots({ value: "number" }).squiggle("8", { color: "red" }).sound("error"),
			on("pegs").slots({ value: "text" }),
			on("mistakes").status("String", "success"),
		],
	},
})

const finalVariables = section("final-variables", {
	transcript: `
		Sometimes you want a variable that can never change.
		Put the word \`final\` in front of the declaration.

		Now, any attempt to reassign it is an error.

		That's a comfort in long programs. When you see a final variable used a hundred lines later,
		you know it still holds the value it started with.
	`,
	code: {
		animation: stack(
			line("decl", ["    ", slot.optional("final", "final "), 'String chef = "Remy";']),
			slot.optional("re", line("re", '    chef = "Linguini";')),
		),
		flow: [
			on("final")
				.nth(1)
				.slots({ final: "shown" })
				.at("final", (t) => t.bright().cursor())
				.sound("pop"),
			on("reassign").slots({ re: "shown" }).focus("re"),
			on("error").squiggle("chef", { nth: 2, color: "red" }).sound("error"),
			on("comfort").focus("decl"),
		],
	},
})

const inferredTypes = section("inferred-types", {
	since: { version: 10, feature: "var", note: "Local variable type inference" },
	transcript: `
		Often, Java can work out the type by itself, by looking at the value.
		In that case you can write \`var\` instead of the type.

		The value is in quotes, so Java knows it's a \`String\`. The variable is still a String.
		We just didn't have to say so.

		\`var\` needs that initial value, so it doesn't work with delayed assignment.
		And when you're just starting out, writing the type explicitly is perfectly fine.
	`,
	code: {
		animation: stack(
			line("decl", ["    ", slot("type", { explicit: "String", inferred: "var" }), ' dude = "Lebowski";']),
			slot.optional("bad", line("bad", "    var abide;")),
		),
		flow: [
			on("var").nth(1).slots({ type: "inferred" }).cursor("var").sound("pop"),
			on("quotes").bright('"Lebowski"'),
			on("still").cursor("var"),
			on("delayed").slots({ bad: "shown" }).focus("bad").squiggle("abide", { color: "red" }),
			on("explicitly").slots({ type: "explicit", bad: "hidden" }).focus.all().cursor("String"),
		],
	},
})

export default chapter(
	"variables",
	"Local Variables",
	[
		group("basics", "Variables", [declaring, usingVariables, naming]),
		group("changing", "Changing Values", [reassignment, delayed]),
		group("types", "Types", [types, finalVariables, inferredTypes]),
	],
	{ description: "Declaring, naming, reassigning, final and var", order: 4 },
)

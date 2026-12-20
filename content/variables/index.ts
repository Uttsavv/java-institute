import { arr, chapter, compare, diagram, group, line, on, output, section, slot, stack, vars } from "@/lib/content"

// Follows "Local Variables" in Modern Java by Ethan McCue (https://javabook.mccue.dev/variables, Apache-2.0).
// Lesson text and examples are original.

const allParts = { 0: "type", 1: "name", 2: "value" }
const parts = (cells: (string | null)[], opts: Parameters<typeof arr>[1] = {}) =>
	arr(cells, { indices: false, label: "variable", ...opts })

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
	component: diagram({ order: ["p", "v"], p: parts([null, null, null]) }, [
		on("variables").state({ p: parts([null, null, null]) }),
		on("type")
			.nth(1)
			.state({ p: parts(["String", null, null], { tones: { 0: "on" }, under: { 0: "type" } }) }),
		on("name")
			.nth(1)
			.state({ p: parts(["String", "captain", null], { tones: { 1: "on" }, under: { 0: "type", 1: "name" } }) }),
		on("initial").state({ p: parts(["String", "captain", '"Ada"'], { tones: { 2: "on" }, under: allParts }) }),
		on("stands").state({
			p: parts(["String", "captain", '"Ada"'], { under: allParts }),
			v: vars({ captain: '"Ada"' }, { label: "String", note: "name → value" }),
		}),
		on("Ada")
			.nth(1)
			.state({ v: vars({ captain: '"Ada"' }, { label: "String", tones: { captain: "good" } }) }),
	]),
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
	component: diagram({ v: vars({ captain: '"Ada"' }) }, [
		on("right").state({ v: vars({ captain: '"Ada"', firstMate: "?" }, { tones: { firstMate: "dim" } }) }),
		on("holds").state({
			v: vars({ captain: '"Ada"', firstMate: '"Ada"' }, { tones: { firstMate: "on" }, note: "copied" }),
		}),
		on("Ada").state({
			v: vars({ captain: '"Ada"', firstMate: '"Ada"' }, { tones: { captain: "good", firstMate: "good" } }),
		}),
	]),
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
			on("first").slots({ typed: "no", o1: "shown" }).focus("p1"),
			on("reassignment").focus("re"),
			on("second").slots({ p2: "shown", o2: "shown" }).focus("p2").sound("success"),
		],
	},
	component: diagram({ v: vars({ captain: '"Ada"' }) }, [
		on("change").state({ v: vars({ captain: '"Ada"' }, { note: "can change" }) }),
		on("new")
			.nth(1)
			.state({ v: vars({ captain: '"Ada"' }, { tones: { captain: "on" }, note: "new value?" }) }),
		on("repeat").state({ v: vars({ captain: '"Ada"' }, { note: "no type the 2nd time" }) }),
		on("first").state({ v: vars({ captain: '"Ada"' }, { tones: { captain: "good" }, note: "prints Ada" }) }),
		on("reassignment").state({
			v: vars({ captain: '"Grace"' }, { prev: { captain: '"Ada"' }, tones: { captain: "on" } }),
		}),
		on("second").state({
			v: vars({ captain: '"Grace"' }, { prev: { captain: '"Ada"' }, tones: { captain: "good" }, note: "prints Grace" }),
		}),
	]),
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
			slot.optional("early", line("early", "    IO.println(winner);")),
			slot.optional("assign", line("assign", '    winner = "Boaty McBoatface";')),
			slot.optional("print", line("print", "    IO.println(winner);")),
			line("close", "}"),
		),
		flow: [
			on("declare").focus("decl").cursor("winner"),
			on("later").slots({ assign: "shown", print: "shown" }).focus("assign"),
			on("reassignment").at("winner", (t) => t.bright(), { nth: 2 }),
			on("before").slots({ early: "shown", print: "hidden" }).focus("early"),
			on("compile").squiggle("winner", { nth: 2, color: "red" }).sound("error"),
		],
	},
	component: diagram({ v: vars({ winner: "?" }, { tones: { winner: "dim" } }) }, [
		on("declare").state({ v: vars({ winner: "?" }, { tones: { winner: "dim" }, note: "no value yet" }) }),
		on("later").state({ v: vars({ winner: '"Boaty McBoatface"' }, { tones: { winner: "good" } }) }),
		on("reassignment").state({ v: vars({ winner: '"Boaty McBoatface"' }, { note: "first assignment" }) }),
		on("before").state({ v: vars({ winner: "?" }, { tones: { winner: "warn" }, note: "read while empty?" }) }),
		on("compile").state({ v: vars({ winner: "?" }, { tones: { winner: "bad" }, note: "won't compile" }) }),
	]),
})

const color = (value: string, opts: Parameters<typeof vars>[1] = {}) =>
	vars({ color: value }, { label: "String", ...opts })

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
	component: diagram({ order: ["v", "c"], v: color('"green"') }, [
		on("type")
			.nth(1)
			.state({ v: color('"green"', { note: "type never changes" }) }),
		on("text").state({ v: color('"green"', { tones: { color: "good" }, note: "text only" }) }),
		on("number").state({ v: color("8", { tones: { color: "bad" }, note: "refused" }) }),
		on("shape").state({ v: color('"green"'), c: compare("String gets 8", 'String gets "green"') }),
		on("pegs").state({
			c: compare("String gets 8", 'String gets "green"', { badNote: "wrong shape", goodNote: "fits" }),
		}),
		on("mistakes").state({ v: color('"green"', { tones: { color: "good" }, note: "mistakes caught early" }) }),
	]),
})

const chef = (opts: Parameters<typeof vars>[1] = {}) => vars({ chef: '"Remy"' }, opts)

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
	component: diagram({ v: chef() }, [
		on("final")
			.nth(1)
			.state({ v: chef({ label: "final", note: "locked" }) }),
		on("reassign").state({ v: chef({ label: "final", tones: { chef: "warn" }, note: '= "Linguini"?' }) }),
		on("error").state({ v: chef({ label: "final", tones: { chef: "bad" }, note: "error" }) }),
		on("comfort").state({ v: chef({ label: "final" }) }),
		on("still").state({ v: chef({ label: "final", tones: { chef: "good" }, note: "still Remy" }) }),
	]),
})

const dude = (type: string, opts: Parameters<typeof vars>[1] = {}) =>
	vars({ dude: '"Lebowski"' }, { label: type, ...opts })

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
	component: diagram({ order: ["v", "b"], v: dude("String") }, [
		on("type")
			.nth(1)
			.state({ v: dude("?", { note: "Java works it out" }) }),
		on("var")
			.nth(1)
			.state({ v: dude("var") }),
		on("quotes").state({ v: dude("var", { tones: { dude: "on" }, note: "quotes → String" }) }),
		on("String")
			.nth(1)
			.state({ v: dude("String", { tones: { dude: "good" } }) }),
		on("delayed").state({
			b: vars({ abide: "?" }, { label: "var", tones: { abide: "bad" }, note: "no value, no type" }),
		}),
		on("explicitly").state({ v: dude("String"), b: null }),
	]),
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

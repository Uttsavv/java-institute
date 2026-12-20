import { arr, chapter, diagram, group, kv, line, on, output, section, slot, stack, vars } from "@/lib/content"

// Follows "Switch" in Modern Java by Ethan McCue (https://javabook.mccue.dev/switch, Apache-2.0).
// Lesson text and examples are original.

type KvOpts = NonNullable<Parameters<typeof kv>[1]>
type ArrOpts = NonNullable<Parameters<typeof arr>[1]>

/** The drink switch as a lookup: case → what it prints */
const drinks = (o: KvOpts = {}) =>
	kv(
		[
			['"coffee"', "Strong"],
			['"tea"', "Calm"],
			["default", "Mystery"],
		],
		o,
	)

/** The days of the week */
const week = (o: ArrOpts = {}) => arr(["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"], { indices: false, ...o })

/** The Day switch: one case for the given labels, then default */
const dayCases = (labels: readonly string[], o: KvOpts = {}) =>
	kv(
		[
			[labels.join(", "), "Sleep in"],
			["default", "Alarm at seven"],
		],
		o,
	)

/** The two Coin variants */
const coins = (o: ArrOpts = {}) => arr(["HEADS", "TAILS"], { label: "Coin", indices: false, ...o })

const caseAndDefault = section("case-and-default", {
	since: {
		version: 14,
		feature: "Arrow labels",
		note: "Arrow case labels: preview in 12 and 13, final in 14. switch itself is as old as Java",
	},
	transcript: `
		A chain of if and else if gets long when all you're doing is comparing one variable against a list of values.
		A **switch** does that job more neatly.

		Write switch with the value in parentheses. Inside, each **case** names a value,
		then an arrow, then the code to run when it matches.

		The **default** case at the end catches anything that matched nothing else, just like a final else.
	`,
	code: {
		animation: stack(
			line("decl", 'String drink = "tea";'),
			slot("form", {
				ifs: stack(
					line("c1", 'if (drink.equals("coffee")) {'),
					line("b1", '    IO.println("Strong");'),
					line("c2", '} else if (drink.equals("tea")) {'),
					line("b2", '    IO.println("Calm");'),
					line("c3", "} else {"),
					line("b3", '    IO.println("Mystery");'),
					line("end", "}"),
				),
				sw: stack(
					line("sw", "switch (drink) {"),
					line("c1", '    case "coffee" -> {'),
					line("b1", '        IO.println("Strong");'),
					line("e1", "    }"),
					line("c2", '    case "tea" -> {'),
					line("b2", ['        IO.println("Calm");', slot.optional("out", output("Calm"))]),
					line("e2", "    }"),
					line("c3", "    default -> {"),
					line("b3", '        IO.println("Mystery");'),
					line("e3", "    }"),
					line("end", "}"),
				),
			}),
		),
		flow: [
			on("chain").focus("c1", "c2", "c3"),
			on("comparing").bright("drink", { nth: 2 }),
			on("neatly").slots({ form: "sw" }).focus.all().sound("whoosh"),
			on("parentheses").focus("sw").cursor("(drink)"),
			on("names").focus("c2").cursor('"tea"', { nth: 2 }),
			on("arrow").cursor("->", { nth: 2 }),
			on("matches").slots({ out: "shown" }).focus("c2", "b2", "e2"),
			on("default").nth(1).focus("c3", "b3", "e3").cursor("default"),
		],
	},
	component: diagram({ a: vars({ drink: '"tea"' }), b: null }, [
		on("comparing").state({ a: vars({ drink: '"tea"' }, { note: "one variable" }) }),
		on("neatly").state({ b: drinks() }),
		on("names").state({ b: drinks({ tones: { '"coffee"': "on", '"tea"': "on" }, note: "case → code" }) }),
		on("matches").state({
			a: vars({ drink: '"tea"' }, { tones: { drink: "on" } }),
			b: drinks({ tones: { '"tea"': "good" } }),
		}),
		on("default")
			.nth(1)
			.state({ b: drinks({ tones: { '"tea"': "good", default: "on" }, note: "the rest" }) }),
		on("final").state({ b: drinks({ tones: { default: "on" }, note: "like else" }) }),
	]),
})

const intsAndOmitted = section("ints-and-omitted-default", {
	transcript: `
		Switches work on ints, not just strings. Here each number of stars gets its own short review.

		You can also leave out the default case when there's nothing to do for other values.
		That's like ending an if chain without a final else.
		A value with no matching case simply does nothing at all.
	`,
	code: {
		animation: stack(
			line("decl", ["int stars = ", slot("n", { four: "4", two: "2" }), ";"]),
			line("sw", "switch (stars) {"),
			line("c5", '    case 5 -> { IO.println("Loved it"); }'),
			line("c4", ['    case 4 -> { IO.println("Liked it"); }', slot.optional("out", output("Liked it"))]),
			line("c1", '    case 1 -> { IO.println("Hated it"); }'),
			slot("def", { on: line("def", '    default -> { IO.println("It was fine"); }') }),
			line("end", "}"),
		),
		flow: [
			on("ints").focus("decl", "sw").cursor("int"),
			on("review").slots({ out: "shown" }).focus("c4"),
			on("leave").slots({ def: "hidden", out: "hidden" }).focus.all(),
			on("chain").focus("c5", "c4", "c1"),
			on("matching").slots({ n: "two" }).focus("decl").bright("2"),
			on("nothing").nth(2).focus("sw", "end"),
		],
	},
})

const enumsAndCombining = section("enums-and-combining-cases", {
	since: { version: 14, feature: "case A, B", note: "Several labels in one case: since Java 14" },
	transcript: `
		Switches really shine with enums. In each case, write just the variant name,
		without the enum's name in front of it.

		When several values should be handled the same way, put them in a single case, separated by commas.
		Here, Saturday and Sunday share one case, and every other day ends up at the default.
	`,
	code: {
		animation: stack(
			line("enum", "enum Day { MON, TUE, WED, THU, FRI, SAT, SUN }"),
			line("decl", "Day today = Day.SUN;"),
			line("sw", "switch (today) {"),
			line("c1", ["    case SAT", slot.optional("sun", ", SUN"), " -> {"]),
			line("b1", ['        IO.println("Sleep in");', slot.optional("out", output("Sleep in"))]),
			line("e1", "    }"),
			line("c2", "    default -> {"),
			line("b2", '        IO.println("Alarm at seven");'),
			line("e2", "    }"),
			line("end", "}"),
		),
		flow: [
			on("enums").focus("enum", "sw"),
			on("variant").focus("c1").cursor("SAT", { nth: 2 }),
			on("front").bright("Day.SUN"),
			on("commas").slots({ sun: "shown" }).cursor(", SUN", { nth: 2 }),
			on("Sunday").slots({ out: "shown" }).focus("decl", "c1", "b1"),
			on("default").focus("c2", "b2", "e2"),
		],
	},
	component: diagram({ a: week(), b: null }, [
		on("variant").state({ b: dayCases(["SAT"], { tones: { SAT: "on" }, note: "no Day." }) }),
		on("commas").state({
			a: week({ tones: { 5: "on", 6: "on" } }),
			b: dayCases(["SAT", "SUN"], { tones: { "SAT, SUN": "on" } }),
		}),
		on("Sunday").state({
			a: week({ tones: { 5: "on", 6: "good" } }),
			b: dayCases(["SAT", "SUN"], { tones: { "SAT, SUN": "good" }, note: "today = SUN" }),
		}),
		on("default").state({
			a: week({ tones: { 0: "warn", 1: "warn", 2: "warn", 3: "warn", 4: "warn" } }),
			b: dayCases(["SAT", "SUN"], { tones: { default: "warn" }, note: "every other day" }),
		}),
	]),
})

const nullCase = section("null", {
	since: {
		version: 21,
		feature: "case null",
		note: "Arrived with pattern matching for switch: preview in 17 to 20, final in 21",
	},
	transcript: `
		Be careful with null. Give a switch a null value, and it throws a \`NullPointerException\` straight away.
		Even a default case won't catch it.

		To handle null, add a case for it: case null.
		You can also combine it with default, written case null, comma, default, so one branch covers both.
	`,
	code: {
		animation: stack(
			line("sig", "void sound(String animal) {"),
			line("sw", "    switch (animal) {"),
			line("c1", '        case "dog" -> { IO.println("Woof"); }'),
			line("c2", '        case "cat" -> { IO.println("Meow"); }'),
			slot("tail", {
				plain: line("d", '        default -> { IO.println("Hmm?"); }'),
				sep: stack(
					line("n", '        case null -> { IO.println("Nobody"); }'),
					line("d", '        default -> { IO.println("Hmm?"); }'),
				),
				comb: line("d", '        case null, default -> { IO.println("Hmm?"); }'),
			}),
			line("swEnd", "    }"),
			line("sigEnd", "}"),
			line("call", [
				"sound(null);",
				slot.optional("o1", output("NullPointerException")),
				slot.optional("o2", output("Nobody")),
				slot.optional("o3", output("Hmm?")),
			]),
		),
		flow: [
			on("careful").focus("call"),
			on("throws").slots({ o1: "shown" }).focus("sw", "call").sound("doom"),
			on("default").nth(1).focus("d").squiggle("default"),
			on("handle").slots({ tail: "sep", o1: "hidden", o2: "shown" }).focus("n").cursor("case null"),
			on("combine").slots({ tail: "comb", o2: "hidden", o3: "shown" }).focus("d", "call").cursor("case null, default"),
			on("covers").sound("success"),
		],
	},
})

const exhaustive = section("exhaustiveness", {
	transcript: `
		A switch is **exhaustive** when it has a case for every possible value. That matters when each case returns something.

		With ints, you can't possibly list every number, so you need a default, or a return after the switch.

		With an enum, you might think covering every variant is enough. Surprisingly, it isn't.
		For this kind of switch, Java won't compile it unless you also add a default, or a case null.
	`,
	code: {
		animation: stack(
			line("enum", "enum Coin { HEADS, TAILS }"),
			line("sig", "String call(Coin c) {"),
			line("sw", "    switch (c) {"),
			line("h", '        case HEADS -> { return "Heads!"; }'),
			line("t", '        case TAILS -> { return "Tails!"; }'),
			slot.optional("fix", line("fix", '        case null -> { return "No coin"; }')),
			line("swEnd", "    }"),
			slot.optional("err", line("err", "    // error: missing return statement")),
			line("sigEnd", "}"),
		),
		flow: [
			on("exhaustive").focus("sw", "h", "t", "swEnd"),
			on("returns").focus("h", "t").bright("return", { nth: 1 }),
			on("ints").focus("sw"),
			on("enum").nth(1).focus("enum"),
			on("covering").focus("h", "t"),
			on("Surprisingly").slots({ err: "shown" }).focus("err").sound("error"),
			on("compile").focus("err", "sigEnd"),
			on("null").slots({ fix: "shown", err: "hidden" }).focus("fix").sound("success"),
		],
	},
	component: diagram({ a: coins(), b: null }, [
		on("exhaustive").state({ a: coins({ note: "a case for each?" }) }),
		on("ints").state({ b: arr([1, 2, 3, "…"], { label: "int", indices: false, note: "too many" }) }),
		on("default")
			.nth(1)
			.state({ b: arr([1, 2, 3, "…"], { label: "int", indices: false, tones: { 3: "on" }, note: "needs a default" }) }),
		on("enum")
			.nth(1)
			.state({ a: coins({ tones: { 0: "on", 1: "on" }, note: "every variant" }), b: null }),
		on("Surprisingly").state({ a: coins({ tones: { 0: "warn", 1: "warn" }, note: "not enough" }) }),
		on("compile").state({ a: coins({ tones: { 0: "bad", 1: "bad" }, note: "won't compile" }) }),
		on("null").state({
			a: arr(["HEADS", "TAILS", "null"], {
				label: "Coin",
				indices: false,
				tones: { 0: "good", 1: "good", 2: "good" },
				note: "covered",
			}),
		}),
	]),
})

export default chapter(
	"switch",
	"Switch",
	[
		group("switch-basics", "Switch Basics", [caseAndDefault, intsAndOmitted]),
		group("switch-more", "Enums, null and Exhaustiveness", [enumsAndCombining, nullCase, exhaustive]),
	],
	{ description: "case, default, combined cases, null and exhaustiveness", order: 30 },
)

import { chapter, diagram, empty, group, kv, line, on, output, refs, section, slot, stack, vars } from "@/lib/content"

// Follows "Switch II" in Modern Java by Ethan McCue (https://javabook.mccue.dev/switch_ii, Apache-2.0).
// Lesson text and examples are original.

// Shared by the first two sections: slot "form" flips a switch statement into a switch expression.
/** The weather switch as a lookup: case → the Gear it yields */
const gearCases = (o: NonNullable<Parameters<typeof kv>[1]> = {}) =>
	kv(
		[
			["SUNNY", "SUNGLASSES"],
			["RAINY", "UMBRELLA"],
			["SNOWY", "BOOTS"],
		],
		o,
	)

const gearSwitch = () => {
	const kw = () => slot("form", { stmt: "gear = ", expr: "yield " })
	return stack(
		line("today", "Weather today = Weather.RAINY;"),
		line("decl", ["Gear gear = ", slot("form", { stmt: "null;", expr: "switch (today) {" })]),
		slot("form", { stmt: line("sw", "switch (today) {"), expr: empty }),
		line("c1", "    case SUNNY -> {"),
		line("b1", ["        ", kw(), "Gear.SUNGLASSES;"]),
		line("e1", "    }"),
		line("c2", "    case RAINY -> {"),
		line("b2", ["        ", kw(), "Gear.UMBRELLA;"]),
		line("e2", "    }"),
		line("c3", "    case SNOWY -> {"),
		line("b3", ["        ", kw(), "Gear.BOOTS;"]),
		line("e3", "    }"),
		line("close", ["}", slot("form", { stmt: empty, expr: ";" })]),
		line("print", ["IO.println(gear);", slot.optional("out", output("UMBRELLA"))]),
	)
}

const assigning = section("assigning-in-a-switch", {
	transcript: `
		A very common job for a switch is choosing a value. Each case assigns something different to the same variable.

		It works, but it's clumsy. You have to declare the variable first, with a placeholder like null,
		and then remember to assign it in every single branch.

		Today it's rainy, so this prints umbrella.

		Forget one branch, and the variable silently stays null. There's a better tool for exactly this job.
	`,
	code: {
		animation: gearSwitch(),
		flow: [
			on("assigns").focus("b1", "b2", "b3"),
			on("placeholder").focus("decl").bright("null"),
			on("remember").focus("b1", "b2", "b3"),
			on("rainy").focus("today", "c2", "b2"),
			on("prints").slots({ out: "shown" }).focus("print"),
		],
	},
})

const yieldSection = section("yield", {
	since: { version: 14, note: "Switch expressions: preview in 12 and 13, final in 14" },
	transcript: `
		There's a neater way. A switch can be used as an **expression**, something that produces a value.

		Put the whole switch on the right side of the equals sign. Then in each case, instead of assigning,
		you **yield** the value. Notice the semicolon after the last brace. The whole thing is one statement.

		yield is a lot like return. The difference is that return leaves the entire method,
		while yield only decides what the switch evaluates to.
	`,
	code: {
		animation: gearSwitch(),
		flow: [
			on("neater").focus.all(),
			on("right").slots({ form: "expr" }).focus("decl").cursor("switch").sound("whoosh"),
			on("yield").nth(1).focus("b1", "b2", "b3").cursor("yield", { nth: 1 }),
			on("semicolon").focus("close").bright(";", { nth: 5 }),
			on("return").nth(1).focus("b2"),
			on("evaluates").focus("decl").slots({ out: "shown" }),
		],
	},
	component: diagram({ a: gearCases(), b: null }, [
		on("expression").state({ b: refs({ gear: null }, {}, { note: "null for now" }) }),
		on("right").state({ b: refs({ gear: null }, {}, { note: "= switch (today)" }) }),
		on("yield")
			.nth(1)
			.state({ a: gearCases({ tones: { SUNNY: "on", RAINY: "on", SNOWY: "on" }, note: "yield" }) }),
		on("semicolon").state({ b: refs({ gear: null }, {}, { note: "ends with ;" }) }),
		on("statement").state({ b: refs({ gear: null }, {}, { note: "one statement" }) }),
		on("return")
			.nth(1)
			.state({ a: gearCases({ note: "like return" }) }),
		on("leaves").state({ a: gearCases({ note: "but stays in method" }) }),
		on("evaluates").state({
			a: gearCases({ tones: { RAINY: "good" } }),
			b: vars({ gear: "UMBRELLA" }, { tones: { gear: "good" } }),
		}),
	]),
})

const omitted = section("omitted-yield", {
	since: { version: 14, note: "Switch expressions: preview in 12 and 13, final in 14" },
	transcript: `
		When a case does nothing except yield a value, you can leave out the yield,
		along with the curly braces around it. Just write the value right after the arrow.

		You can also mix both styles. If the rainy case needs to print a reminder first,
		give just that case its braces back, do the extra work, and finish with yield.
	`,
	code: {
		animation: stack(
			line("decl", "Gear gear = switch (today) {"),
			line("c1", "    case SUNNY -> Gear.SUNGLASSES;"),
			line("c2", ["    case RAINY -> ", slot("rainy", { short: "Gear.UMBRELLA;", long: "{" })]),
			slot.optional("remind", line("remind", '        IO.println("Bring a coat!");')),
			slot.optional("y", line("y", "        yield Gear.UMBRELLA;")),
			slot.optional("e2", line("e2", "    }")),
			line("c3", "    case SNOWY -> Gear.BOOTS;"),
			line("close", "};"),
		),
		flow: [
			on("leave").focus("c1", "c2", "c3"),
			on("arrow").cursor("->", { nth: 1 }),
			on("mix").focus.all(),
			on("give").slots({ rainy: "long", e2: "shown" }).focus("c2", "e2").sound("pop"),
			on("extra").slots({ remind: "shown" }).focus("remind"),
			on("finish").slots({ y: "shown" }).focus("y").cursor("yield"),
		],
	},
})

const exhaustive = section("exhaustiveness", {
	since: { version: 14, note: "Switch expressions: preview in 12 and 13, final in 14" },
	transcript: `
		A switch expression must always produce a value, so it has to be **exhaustive**.
		Every possible input needs a matching case.

		There are endless possible strings, so a case for February alone isn't enough.
		Java refuses to compile this. Adding a default case fixes it.

		Enums are different. Cover every one of their values, and a switch expression is already exhaustive.
		No default needed, unlike the plain switch statement from the first switch chapter.
	`,
	code: {
		animation: stack(
			slot("shape", {
				str: stack(
					line("m", 'String month = IO.readln("Month: ");'),
					line("decl", "int days = switch (month) {"),
					line("feb", ['    case "February" -> 28;', slot.optional("err", output("error: not exhaustive"))]),
					slot.optional("def", line("def", "    default -> 30;")),
					line("close", "};"),
				),
				en: stack(
					line("decl", "Gear gear = switch (today) {"),
					line("c1", "    case SUNNY -> Gear.SUNGLASSES;"),
					slot.optional("c2", line("c2", "    case RAINY -> Gear.UMBRELLA;")),
					slot.optional("c3", line("c3", "    case SNOWY -> Gear.BOOTS;")),
					line("close", "};"),
				),
			}),
		),
		flow: [
			on("exhaustive").nth(1).focus.all(),
			on("February").focus("feb"),
			on("refuses").slots({ err: "shown" }).squiggle('case "February" -> 28;').sound("error"),
			on("default").nth(1).slots({ err: "hidden", def: "shown" }).focus("def").sound("success"),
			on("Enums").slots({ shape: "en" }).focus.all(),
			on("Cover").slots({ c2: "shown", c3: "shown" }).focus("c1", "c2", "c3"),
			on("needed").sound("success"),
		],
	},
})

const returnSwitch = section("return-a-switch", {
	since: { version: 14, note: "Switch expressions: preview in 12 and 13, final in 14" },
	transcript: `
		You don't have to store the result of a switch expression in a variable at all.
		A method can **return** the switch directly.

		Whatever the matching case produces becomes the method's return value.
		Sunny weather means no coat. Rain or snow means bundle up.

		Short decision methods like this read almost like a table: each kind of weather on the left, and its answer on the right.
	`,
	code: {
		animation: stack(
			line("sig", "boolean needsCoat(Weather weather) {"),
			line("ret", "    return switch (weather) {"),
			line("c1", "        case SUNNY -> false;"),
			line("c2", "        case RAINY -> true;"),
			line("c3", "        case SNOWY -> true;"),
			line("close", "    };"),
			line("end", "}"),
		),
		flow: [
			on("store").focus("sig", "ret"),
			on("directly").cursor("return switch"),
			on("Sunny").focus("c1"),
			on("bundle").focus("c2", "c3").sound("pop"),
		],
	},
})

export default chapter(
	"switch-ii",
	"Switch II",
	[
		group("switch-expressions", "Switch Expressions", [assigning, yieldSection, omitted]),
		group("switch-rules", "Rules and Uses", [exhaustive, returnSwitch]),
	],
	{ description: "Switch expressions, yield, exhaustiveness and returning a switch", order: 37 },
)

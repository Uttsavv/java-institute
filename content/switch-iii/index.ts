import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Switch III" in Modern Java by Ethan McCue (https://javabook.mccue.dev/switch_iii, Apache-2.0).
// Lesson text and examples are original.

const cStyle = section("c-style-switch", {
	transcript: `
		Java's switch was borrowed from an older language called **C**. Along with it came a second style of switch.

		Instead of an arrow, each case label ends with a **colon**. The code for that case goes on the lines underneath.

		For many years this was the only switch Java had, so you'll find it all over older code.
		It's worth learning how it behaves, because it hides a few surprises.
	`,
	code: {
		animation: stack(
			line("sw", "switch (light) {"),
			line("g", ['    case "green"', slot("sep1", { arrow: ' -> IO.println("Go");', colon: ":" })]),
			slot.optional("gb", line("gb", '        IO.println("Go");')),
			line("r", ['    case "red"', slot("sep2", { arrow: ' -> IO.println("Stop");', colon: ":" })]),
			slot.optional("rb", line("rb", '        IO.println("Stop");')),
			line("close", "}"),
		),
		flow: [
			on("borrowed").focus("sw"),
			on("arrow").nth(1).cursor("->", { nth: 1 }),
			on("colon").slots({ sep1: "colon", sep2: "colon" }).cursor(":", { nth: 1 }),
			on("underneath").slots({ gb: "shown", rb: "shown" }).focus("gb", "rb"),
			on("surprises").focus.all(),
		],
	},
})

const breakSection = section("break", {
	transcript: `
		In a colon style switch, you finish each case with **break**. It tells Java this case is done, so leave the switch.

		That break only leaves the switch. If the switch sits inside a loop, the loop carries on as usual.

		To escape the loop as well, put a label on the loop, then break with that label's name. That way, one case can stop the whole loop.
	`,
	code: {
		animation: stack(
			line("for", [slot.optional("label", "lights: "), "for (int i = 0; i < 3; i++) {"]),
			line("sw", "    switch (light) {"),
			line("g", '        case "green":'),
			line("gb", '            IO.println("Go");'),
			line("gbr", "            break;"),
			line("r", '        case "red":'),
			line("rb", '            IO.println("Stop");'),
			line("rbr", ["            break", slot.optional("lb", " lights"), ";"]),
			line("swc", "    }"),
			line("close", "}"),
		),
		flow: [
			on("finish").focus("gbr", "rbr").cursor("break", { nth: 1 }),
			on("leaves").focus("sw", "swc"),
			on("loop").nth(1).focus("for", "close"),
			on("label").nth(1).slots({ label: "shown" }).cursor("lights:"),
			on("name").slots({ lb: "shown" }).focus("rbr").bright("break lights"),
		],
	},
})

const fallthrough = section("fallthrough", {
	transcript: `
		Now the big surprise. Leave out a break, and Java doesn't stop at the end of the case.
		It **falls through**, and keeps running the code for the cases below it.

		Here, the yellow case has no break. So when the light is yellow, it prints slow down, and then it also prints stop.

		Once in a while that's handy. Far more often it's a bug, and a very easy one to write by accident.
	`,
	code: {
		animation: stack(
			line("sw", "switch (light) {"),
			line("y", '    case "yellow":'),
			line("yb", ['        IO.println("Slow down");', slot.optional("o1", output("Slow down"))]),
			line("r", '    case "red":'),
			line("rb", ['        IO.println("Stop");', slot.optional("o2", output("Stop"))]),
			line("rbr", "        break;"),
			line("close", "}"),
		),
		flow: [
			on("Leave").focus("yb", "r"),
			on("falls").status('IO.println("Slow down");', "running"),
			on("prints").nth(1).slots({ o1: "shown" }).focus("yb"),
			on("stop").nth(2).slots({ o2: "shown" }).focus("rb"),
			on("bug").squiggle('IO.println("Slow down");').sound("derp"),
		],
	},
})

const returnDefault = section("return-and-default", {
	transcript: `
		A **return** inside a case leaves the whole method right away, so nothing can fall through and no break is needed.

		Stacking two labels with nothing between them is the one place fall through is genuinely useful.
		Red and yellow both share the same code.

		And just like the arrow version, a colon switch can have a **default** label. It runs when no other case matches.
	`,
	code: {
		animation: stack(
			line("sig", "boolean mustStop(String light) {"),
			line("sw", "    switch (light) {"),
			line("r", '        case "red":'),
			line("y", '        case "yellow":'),
			line("rt", "            return true;"),
			slot.optional("d", line("d", "        default:")),
			slot.optional("df", line("df", "            return false;")),
			line("swc", "    }"),
			line("close", "}"),
		),
		flow: [
			on("return").nth(1).focus("rt").cursor("return"),
			on("Stacking").focus("r", "y"),
			on("share").bright("return true"),
			on("default").nth(1).slots({ d: "shown", df: "shown" }).focus("d", "df"),
			on("matches").cursor("default"),
		],
	},
})

const enums = section("enums-need-default", {
	transcript: `
		There's a wrinkle with enums. Say your colon switch covers every value of an enum, and every case returns.

		Java still isn't convinced. It doesn't check switch statements over enums for exhaustiveness, so it thinks the method
		could reach the end without returning anything. That's a compile error.

		The fix is a default label. Usually it throws an exception, since it should never actually happen.
	`,
	code: {
		animation: stack(
			line("en", "enum Light { RED, YELLOW, GREEN }"),
			line("sig", "boolean mustStop(Light light) {"),
			line("sw", "    switch (light) {"),
			line("r", "        case RED: return true;"),
			line("y", "        case YELLOW: return true;"),
			line("g", "        case GREEN: return false;"),
			slot.optional("d", line("d", "        default: throw new IllegalStateException();")),
			line("swc", "    }"),
			line("close", ["}", slot("err", { none: "", bad: "  // error: missing return statement", ok: "" })]),
		),
		flow: [
			on("enums").nth(1).focus("en"),
			on("covers").focus("r", "y", "g"),
			on("convinced").slots({ err: "bad" }).focus("close").sound("error"),
			on("compile").squiggle("missing return statement"),
			on("fix").slots({ d: "shown", err: "ok" }).focus("d"),
			on("throws").cursor("throw"),
		],
	},
})

const yieldSection = section("yield", {
	since: { version: 14, feature: "yield", note: "Switch expressions: preview in 12 and 13, final in 14" },
	transcript: `
		A colon switch can also be an **expression** that produces a value.
		Instead of returning, each case uses **yield** to hand its value back to the switch.

		Used this way, Java does check exhaustiveness. Cover every value of the enum, and no default is required.

		Notice the semicolon after the closing brace. The switch is just part of a larger statement.
	`,
	code: {
		animation: stack(
			line("sw", "boolean stop = switch (light) {"),
			line("r", "    case RED:"),
			line("y", "    case YELLOW:"),
			line("yt", "        yield true;"),
			line("g", "    case GREEN:"),
			line("gf", "        yield false;"),
			line("close", "};"),
		),
		flow: [
			on("expression").focus("sw").cursor("boolean stop ="),
			on("yield").nth(1).focus("yt", "gf").cursor("yield", { nth: 1 }),
			on("exhaustiveness").focus("r", "y", "g"),
			on("required").sound("success"),
			on("semicolon").bright("};"),
		],
	},
})

export default chapter(
	"switch-iii",
	"Switch III",
	[
		group("switch-iii-colons", "Colon Switches", [cStyle, breakSection, fallthrough]),
		group("switch-iii-more", "Return, Default and Yield", [returnDefault, enums, yieldSection]),
	],
	{ description: "C-style switches: break, fallthrough, return, default and yield", order: 57 },
)

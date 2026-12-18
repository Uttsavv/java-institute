import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Static Fields" in Modern Java by Ethan McCue (https://javabook.mccue.dev/static_fields, Apache-2.0).
// Lesson text and examples are original.

const declaration = section("declaration-and-usage", {
	transcript: `
		Earlier you saw that global fields only reach the main class. To make a field truly global,
		mark it **static**.

		A static field doesn't belong to any one object. There's exactly one copy, shared by the whole program.

		From another class, write the class name, a dot, and the field name. So Main can bump the games played from anywhere.

		Inside its own class, the plain field name is enough.
	`,
	code: {
		animation: stack(
			line("h1", "// Stats.java"),
			line("class", "class Stats {"),
			line("field", ["    ", slot.optional("st", "static "), "int gamesPlayed;"]),
			slot.optional("inner", line("inner", "    void reset() { gamesPlayed = 0; }")),
			line("cEnd", "}"),
			line("blank", ""),
			line("h2", "// Main.java"),
			line("main", "void main() {"),
			line("inc", "    Stats.gamesPlayed++;"),
			line("print", ["    IO.println(Stats.gamesPlayed);", slot.optional("out", output("1"))]),
			line("close", "}"),
		),
		flow: [
			on("global").nth(2).focus("field"),
			on("static").nth(1).slots({ st: "shown" }).cursor("static").sound("pop"),
			on("copy").bright("gamesPlayed", { nth: 1 }),
			on("dot").focus("inc").cursor("Stats.gamesPlayed", { nth: 1 }),
			on("anywhere").slots({ out: "shown" }).focus("print"),
			on("Inside").slots({ inner: "shown" }).focus("inner").cursor("gamesPlayed", { nth: 2 }),
		],
	},
})

const initialization = section("initialization", {
	transcript: `
		Static fields start at the same default values as other fields: zero for numbers, null for strings.

		You don't set them in a constructor, because they don't belong to any object being constructed.
		Instead, give them a value directly with an equals sign.

		Or, for more involved setup, use a **static block**: the word static followed by curly braces.
		It runs once, before the field is first used. Keep what goes in there simple.
	`,
	code: {
		animation: stack(
			line("class", "class Settings {"),
			line("vol", ["    static int volume", slot("vInit", { none: "", eq: " = 7" }), ";"]),
			line("name", "    static String player;"),
			slot.optional("b1", line("b1", "    static {")),
			slot.optional("b2", line("b2", '        player = "Guest";')),
			slot.optional("b3", line("b3", "    }")),
			line("end", "}"),
			slot.optional("comment", line("c", "// volume: 0, player: null")),
		),
		base: { comment: "shown" },
		flow: [
			on("default").focus("vol", "name", "c"),
			on("constructor").focus("class"),
			on("equals").slots({ vInit: "eq", comment: "hidden" }).focus("vol").bright("= 7"),
			on("block").nth(1).slots({ b1: "shown", b3: "shown" }).focus("b1", "b3").sound("pop"),
			on("runs").cursor("static {"),
			on("Keep").slots({ b2: "shown" }).focus("b2"),
		],
	},
})

const constants = section("constants-and-naming", {
	transcript: `
		Because static fields are global, they're the usual home for **constants**: values that never change.
		Make them final as well, so nothing can overwrite them.

		By convention, static final fields are named in screaming snake case, all capitals with underscores between words,
		the same way you'd name enum values.

		Anywhere in the program, you can now write the class name, a dot, and the constant.
	`,
	code: {
		animation: stack(
			line("class", "class Limits {"),
			line("a", "    static final int MAX_PLAYERS = 4;"),
			line("b", "    static final double TAX_RATE = 0.08;"),
			line("end", "}"),
			line("blank", ""),
			slot.optional(
				"use",
				line("use", ['IO.println("Up to " + Limits.MAX_PLAYERS);', slot.optional("out", output("Up to 4"))]),
			),
		),
		flow: [
			on("constants").focus("a", "b"),
			on("final").cursor("final", { nth: 1 }),
			on("screaming").bright("MAX_PLAYERS").bright("TAX_RATE"),
			on("Anywhere").slots({ use: "shown", out: "shown" }).focus("use").cursor("Limits.MAX_PLAYERS"),
		],
	},
})

const controversy = section("controversy", {
	transcript: `
		Static fields that can change are **controversial**.

		Any code, anywhere, can change this counter at any moment. In a small program, that's manageable.
		In a program with a hundred thousand lines, figuring out who changed it, and when, gets really hard.

		So expect some pushback if you share code with changeable static fields. Their naming is looser too: some people use capitals, some don't.

		Constants are a different story. A static final field can't be changed, so nobody minds those.
	`,
	code: {
		animation: stack(
			line("class", "class Counter {"),
			line("field", "    static int value = 0;"),
			slot.optional("const", line("const", "    static final int DAYS_IN_WEEK = 7;")),
			line("end", "}"),
			line("blank", ""),
			line("w1", "// FileA.java:   Counter.value++;"),
			line("w2", "// FileB.java:   Counter.value = 0;"),
			line("w3", "// FileC.java:   Counter.value += 10;"),
		),
		flow: [
			on("controversial").focus("field").cursor("static int"),
			on("anywhere").focus("w1", "w2", "w3"),
			on("hundred")
				.squiggle("Counter.value", { nth: 1 })
				.squiggle("Counter.value", { nth: 2 })
				.squiggle("Counter.value", { nth: 3 })
				.sound("alarm"),
			on("pushback").focus("field"),
			on("Constants").slots({ const: "shown" }).focus("const").sound("success"),
		],
	},
})

export default chapter(
	"static-fields",
	"Static Fields",
	[
		group("static-basics", "Truly Global Fields", [declaration, initialization]),
		group("static-practice", "In Practice", [constants, controversy]),
	],
	{ description: "Truly global fields, static blocks, constants and why changeable statics are frowned on", order: 40 },
)

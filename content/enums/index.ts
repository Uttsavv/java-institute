import {
	arr,
	chapter,
	classCard,
	compare,
	diagram,
	group,
	line,
	on,
	output,
	section,
	slot,
	stack,
	vars,
} from "@/lib/content"

// Follows "Enums" in Modern Java by Ethan McCue (https://javabook.mccue.dev/enums, Apache-2.0).
// Lesson text and examples are original.

/** The three Weather variants */
const weather = (o: Parameters<typeof arr>[1] = {}) => arr(["SUNNY", "CLOUDY", "RAINY"], { indices: false, ...o })

const declaration = section("enum-declaration", {
	transcript: `
		Some values come from a short, fixed list. Today's weather might be sunny, cloudy, or rainy, and nothing else.
		For that, Java has **enums**, short for enumerations.

		Write enum, then a name, then the possibilities inside curly braces, separated by commas.
		Each possibility is called a **variant**.

		Name an enum the way you'd name a class. Write its variants in all capitals,
		with underscores between the words.
	`,
	code: {
		animation: stack(
			line("open", ["enum ", slot("kind", { weather: "Weather", size: "CoffeeSize" }), " {"]),
			line("v1", ["    ", slot("kind", { weather: "SUNNY,", size: "SMALL," })]),
			line("v2", ["    ", slot("kind", { weather: "CLOUDY,", size: "MEDIUM," })]),
			line("v3", ["    ", slot("kind", { weather: "RAINY", size: "LARGE," })]),
			slot.optional("v4", line("v4", "    EXTRA_LARGE")),
			line("close", "}"),
		),
		flow: [
			on("sunny").focus("v1", "v2", "v3"),
			on("enums").nth(1).focus.all().cursor("enum"),
			on("name").nth(1).cursor("Weather"),
			on("commas").focus("v1", "v2"),
			on("variant").focus("v1", "v2", "v3").bright("CLOUDY"),
			on("class").slots({ kind: "size" }).focus.all().cursor("CoffeeSize"),
			on("capitals").focus("v1", "v2", "v3"),
			on("underscores").slots({ v4: "shown" }).focus("v4").cursor("EXTRA_LARGE"),
		],
	},
	component: diagram({ a: weather({ tones: { 0: "dim", 1: "dim", 2: "dim" }, note: "a fixed list" }) }, [
		on("sunny").state({ a: weather({ tones: { 0: "on", 1: "dim", 2: "dim" } }) }),
		on("rainy").state({ a: weather({ tones: { 0: "on", 1: "on", 2: "on" } }) }),
		on("nothing").state({ a: weather({ tones: { 0: "on", 1: "on", 2: "on" }, note: "nothing else" }) }),
		on("enums")
			.nth(1)
			.state({ a: weather({ label: "enum\nWeather" }) }),
		on("variant").state({
			a: weather({ label: "enum\nWeather", tones: { 0: "good", 1: "good", 2: "good" }, note: "variants" }),
		}),
		on("class").state({
			a: arr(["SMALL", "MEDIUM", "LARGE"], { label: "Coffee\nSize", indices: false, note: "like a class" }),
		}),
		on("capitals").state({
			a: arr(["SMALL", "MEDIUM", "LARGE"], {
				label: "Coffee\nSize",
				indices: false,
				tones: { 0: "on", 1: "on", 2: "on" },
			}),
		}),
		on("underscores").state({
			a: arr(["SMALL", "MEDIUM", "LARGE", "EXTRA_LARGE"], {
				label: "Coffee\nSize",
				indices: false,
				tones: { 3: "good" },
			}),
		}),
	]),
})

const usage = section("using-enums", {
	transcript: `
		To use an enum, make a variable whose type is the enum.
		Then give it a variant, written as the enum's name, a dot, and the variant's name.

		When you print an enum value, you see the variant's name, exactly as you wrote it.

		Enums work anywhere other types do. A class can have an enum field, and methods can take or return them.
	`,
	code: {
		animation: stack(
			line("decl", "enum Weather { SUNNY, CLOUDY, RAINY }"),
			line("var", "Weather today = Weather.RAINY;"),
			line("print", ['IO.println("Today is " + today);', slot.optional("out", output("Today is RAINY"))]),
			slot.optional("cls", line("cls", "class Trip {")),
			slot.optional("field", line("f", "    Weather forecast;")),
			slot.optional("cls", line("clsEnd", "}")),
		),
		flow: [
			on("type").focus("var").cursor("Weather", { nth: 2 }),
			on("dot").bright("Weather.RAINY"),
			on("print").slots({ out: "shown" }).focus("print"),
			on("class").slots({ cls: "shown" }).focus("cls", "clsEnd"),
			on("field").slots({ field: "shown" }).focus("cls", "f", "clsEnd").cursor("Weather forecast"),
		],
	},
	component: diagram({ a: weather({ label: "Weather" }), b: null, c: null }, [
		on("type").state({ b: vars({ today: "?" }, { label: "Weather" }) }),
		on("dot").state({
			a: weather({ label: "Weather", tones: { 2: "on" } }),
			b: vars({ today: "RAINY" }, { label: "Weather", tones: { today: "on" } }),
		}),
		on("print").state({ b: vars({ today: "RAINY" }, { label: "Weather", note: "prints RAINY" }) }),
		on("class").state({ c: classCard("Trip", ["Weather forecast"]) }),
		on("field").state({ c: classCard("Trip", ["Weather forecast"], { note: "an enum field" }) }),
	]),
})

const equality = section("enum-equality", {
	transcript: `
		To check which variant you've got, compare with double equals, the same operator you use for numbers.

		Here, today is rainy, so the first branch runs, and you're told to grab an umbrella.

		Each variant exists exactly once in your whole program.
		That's why double equals works reliably for enums, unlike strings, where you reach for the equals method.
	`,
	code: {
		animation: stack(
			line("var", "Weather today = Weather.RAINY;"),
			line("if", "if (today == Weather.RAINY) {"),
			line("yes", ['    IO.println("Grab an umbrella");', slot.optional("out", output("Grab an umbrella"))]),
			line("else", "} else {"),
			line("no", '    IO.println("Leave it at home");'),
			line("close", "}"),
		),
		flow: [
			on("double").nth(1).focus("if").cursor("=="),
			on("rainy").focus("var"),
			on("branch").focus("if", "yes"),
			on("umbrella").slots({ out: "shown" }).sound("success"),
			on("once").focus.all().bright("Weather.RAINY"),
		],
	},
})

const vsBoolean = section("enums-and-booleans", {
	transcript: `
		An enum might remind you of a boolean. A boolean has exactly two values, true and false.
		An enum also has a fixed set of values, but you pick the names, and there can be more than two.

		Sometimes a two variant enum reads better than a boolean.
		A door that's LOCKED or UNLOCKED says more than true or false.
		The cost is a little more code to write.
	`,
	code: {
		animation: stack(
			slot.optional("decl", line("decl", "enum Lock { LOCKED, UNLOCKED }")),
			line("var", [slot("style", { bool: "boolean locked = true;", en: "Lock door = Lock.LOCKED;" })]),
			line("if", ["if (", slot("style", { bool: "locked", en: "door == Lock.LOCKED" }), ") {"]),
			line("print", '    IO.println("The door is locked");'),
			line("close", "}"),
		),
		flow: [
			on("boolean").nth(1).focus("var").cursor("boolean"),
			on("true").nth(1).bright("true"),
			on("names").focus.all(),
			on("reads").slots({ decl: "shown", style: "en" }).focus("decl").sound("whoosh"),
			on("LOCKED").nth(1).focus("var", "if").bright("Lock.LOCKED", { nth: 1 }),
			on("cost").focus("decl"),
		],
	},
	component: diagram({ a: arr(["true", "false"], { label: "boolean", indices: false }), b: null, c: null }, [
		on("true")
			.nth(1)
			.state({
				a: arr(["true", "false"], {
					label: "boolean",
					indices: false,
					tones: { 0: "on", 1: "on" },
					note: "exactly two",
				}),
			}),
		on("names").state({ b: weather({ label: "enum", note: "your names" }) }),
		on("two")
			.nth(2)
			.state({ b: weather({ label: "enum", tones: { 0: "on", 1: "on", 2: "on" }, note: "more than two" }) }),
		on("reads").state({ b: arr(["LOCKED", "UNLOCKED"], { label: "Lock", indices: false }) }),
		on("LOCKED")
			.nth(1)
			.state({ b: arr(["LOCKED", "UNLOCKED"], { label: "Lock", indices: false, tones: { 0: "on" } }) }),
		on("says").state({ c: compare("locked = true", "Lock.LOCKED", { goodNote: "says more" }) }),
		on("cost").state({ b: arr(["LOCKED", "UNLOCKED"], { label: "Lock", indices: false, note: "a bit more code" }) }),
	]),
})

export default chapter(
	"enums",
	"Enums",
	[
		group("enum-basics", "Declaring Enums", [declaration, usage]),
		group("enum-compare", "Comparing Enums", [equality, vsBoolean]),
	],
	{ description: "Types with a fixed set of named values", order: 27 },
)

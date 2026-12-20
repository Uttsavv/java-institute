import { arr, chapter, diagram, group, line, obj, on, output, refs, section, slot, stack } from "@/lib/content"

// Follows "Strings II" in Modern Java by Ethan McCue (https://javabook.mccue.dev/strings_ii, Apache-2.0).
// Lesson text and examples are original.

/** A String object card */
const str = (text: string) => obj("String", { "": `"${text}"` })

/** "   Ada Lovelace   " drawn as pieces, with the spaces at each end as ␣ */
const padded = (o: Parameters<typeof arr>[1] = {}) =>
	arr(["␣", "␣", "␣", "Ada", "␣", "Lovelace", "␣", "␣", "␣"], { indices: false, ...o })

const changingCase = section("changing-case", {
	transcript: `
		Strings come up constantly, so let's add a few more tools to your belt.

		\`toUpperCase\` gives you a new string with every letter capitalized. \`toLowerCase\` does the opposite.
		Neither one changes the original. Strings never change, so you always get a fresh copy back.

		Case rules differ between languages, and by default Java follows the computer's language settings.
		Pass \`Locale.US\` to get the same result on every machine.
	`,
	code: {
		animation: stack(
			line("decl", 'String title = "Hello, World";'),
			line("up", [
				"IO.println(title.toUpperCase(",
				slot.optional("loc", "Locale.US"),
				"));",
				slot.optional("o1", output("HELLO, WORLD")),
			]),
			slot.optional(
				"low",
				line("low", ["IO.println(title.toLowerCase());", slot.optional("o2", output("hello, world"))]),
			),
			slot.optional("orig", line("orig", ["IO.println(title);", slot.optional("o3", output("Hello, World"))])),
		),
		flow: [
			on("tools").focus("decl"),
			on("toUpperCase").slots({ o1: "shown" }).focus("up").cursor("toUpperCase"),
			on("toLowerCase").slots({ low: "shown", o2: "shown" }).focus("low").cursor("toLowerCase"),
			on("original").slots({ orig: "shown", o3: "shown" }).focus("orig"),
			on("languages").focus("up"),
			on("Locale").slots({ loc: "shown" }).cursor("Locale.US"),
		],
	},
	component: diagram({ a: refs({ title: "@t" }, { t: str("Hello, World") }) }, [
		on("toUpperCase").state({
			a: refs(
				{ title: "@t" },
				{ t: str("Hello, World"), u: str("HELLO, WORLD") },
				{ tones: { u: "good" }, note: "a new string" },
			),
		}),
		on("toLowerCase").state({
			a: refs(
				{ title: "@t" },
				{ t: str("Hello, World"), u: str("HELLO, WORLD"), l: str("hello, world") },
				{ tones: { l: "good" } },
			),
		}),
		on("original").state({
			a: refs(
				{ title: "@t" },
				{ t: str("Hello, World"), u: str("HELLO, WORLD"), l: str("hello, world") },
				{ tones: { t: "on" }, note: "unchanged" },
			),
		}),
		on("fresh").state({
			a: refs(
				{ title: "@t" },
				{ t: str("Hello, World"), u: str("HELLO, WORLD"), l: str("hello, world") },
				{ tones: { u: "good", l: "good" }, note: "fresh copies" },
			),
		}),
		on("Locale").state({
			a: refs(
				{ title: "@t" },
				{ t: str("Hello, World"), u: str("HELLO, WORLD") },
				{ tones: { u: "good" }, note: "same on every machine" },
			),
		}),
	]),
})

const ignoreCase = section("equals-ignore-case", {
	transcript: `
		Remember that the equals method is strict. Even one letter in a different case makes it say false.

		When capitals shouldn't matter, use \`equalsIgnoreCase\` instead.
		It compares the letters while ignoring whether each one is upper or lower case.

		That's handy for anything typed by people, who don't always mind the shift key.
	`,
	code: {
		animation: stack(
			line("a", 'String a = "Java";'),
			line("b", 'String b = "JAVA";'),
			line("eq", ["IO.println(a.equals(b));", slot.optional("o1", output("false"))]),
			slot.optional("ic", line("ic", ["IO.println(a.equalsIgnoreCase(b));", slot.optional("o2", output("true"))])),
		),
		flow: [
			on("strict").focus("eq").cursor("equals"),
			on("letter").focus("a", "b"),
			on("false").slots({ o1: "shown" }).focus("eq"),
			on("equalsIgnoreCase").slots({ ic: "shown" }).focus("ic").cursor("equalsIgnoreCase"),
			on("ignoring").slots({ o2: "shown" }).sound("success"),
		],
	},
})

const emptyBlank = section("empty-and-blank", {
	since: { version: 11, feature: "isBlank", note: "isEmpty dates back to Java 6" },
	transcript: `
		An **empty** string has no characters at all. You could check that its length is zero,
		but \`isEmpty\` says it more clearly.

		A **blank** string might have characters, but only whitespace, like spaces, tabs, or newlines.
		\`isBlank\` is true for those. So a string of three spaces is blank, but it isn't empty.
	`,
	code: {
		animation: stack(
			line("none", 'String none = "";'),
			slot.optional("sp", line("sp", 'String spaces = "   ";')),
			line("len", ["IO.println(none.length() == 0);", slot.optional("o1", output("true"))]),
			slot.optional("ie", line("ie", ["IO.println(none.isEmpty());", slot.optional("o2", output("true"))])),
			slot.optional("se", line("se", ["IO.println(spaces.isEmpty());", slot.optional("o3", output("false"))])),
			slot.optional("sb", line("sb", ["IO.println(spaces.isBlank());", slot.optional("o4", output("true"))])),
		),
		flow: [
			on("empty").nth(1).focus("none"),
			on("length").slots({ o1: "shown" }).focus("len"),
			on("isEmpty").slots({ ie: "shown", o2: "shown" }).focus("ie").cursor("isEmpty"),
			on("blank").nth(1).slots({ sp: "shown" }).focus("sp"),
			on("isBlank").slots({ sb: "shown", o4: "shown" }).focus("sb").cursor("isBlank"),
			on("three").focus("sp", "sb"),
			on("empty").nth(2).slots({ se: "shown", o3: "shown" }).focus("se"),
		],
	},
	component: diagram({ a: arr([], { label: "none", ghosts: 1, indices: false, note: "no characters" }), b: null }, [
		on("length").state({ a: arr([], { label: "none", ghosts: 1, indices: false, note: "length() == 0" }) }),
		on("isEmpty").state({ a: arr([], { label: "none", ghosts: 1, indices: false, note: "isEmpty() true" }) }),
		on("blank")
			.nth(1)
			.state({ b: arr(["␣", "␣", "␣"], { label: "spaces", tones: { 0: "dim", 1: "dim", 2: "dim" } }) }),
		on("isBlank").state({
			b: arr(["␣", "␣", "␣"], { label: "spaces", tones: { 0: "dim", 1: "dim", 2: "dim" }, note: "isBlank() true" }),
		}),
		on("three").state({
			b: arr(["␣", "␣", "␣"], { label: "spaces", tones: { 0: "on", 1: "on", 2: "on" }, note: "blank" }),
		}),
		on("empty")
			.nth(2)
			.state({
				b: arr(["␣", "␣", "␣"], { label: "spaces", tones: { 0: "on", 1: "on", 2: "on" }, note: "blank, not empty" }),
			}),
	]),
})

const strip = section("strip", {
	since: { version: 11, note: "strip, stripLeading and stripTrailing" },
	transcript: `
		People often type extra spaces by accident, at the start or the end of what they enter.

		\`strip\` returns a new string with that leading and trailing whitespace removed.
		Spaces in the middle stay put.

		If you only want one side cleaned up, use \`stripLeading\` for the front, or \`stripTrailing\` for the back.
	`,
	code: {
		animation: stack(
			line("decl", 'String name = "   Ada Lovelace   ";'),
			line("print", [
				'IO.println("[" + name.',
				slot("m", { strip: "strip", lead: "stripLeading", trail: "stripTrailing" }),
				'() + "]");',
				slot.optional("o1", output("[Ada Lovelace]")),
				slot.optional("o2", output("[Ada Lovelace   ]")),
				slot.optional("o3", output("[   Ada Lovelace]")),
			]),
		),
		flow: [
			on("spaces").nth(1).focus("decl"),
			on("strip").nth(1).focus("print").cursor("strip"),
			on("removed").slots({ o1: "shown" }),
			on("middle").bright("Ada Lovelace", { nth: 1 }),
			on("stripLeading").slots({ m: "lead", o1: "hidden", o2: "shown" }).cursor("stripLeading"),
			on("stripTrailing").slots({ m: "trail", o2: "hidden", o3: "shown" }).cursor("stripTrailing"),
		],
	},
	component: diagram({ a: padded() }, [
		on("spaces")
			.nth(1)
			.state({
				a: padded({
					tones: { 0: "warn", 1: "warn", 2: "warn", 6: "warn", 7: "warn", 8: "warn" },
					note: "extra spaces",
				}),
			}),
		on("strip")
			.nth(1)
			.state({
				a: padded({ tones: { 0: "warn", 1: "warn", 2: "warn", 6: "warn", 7: "warn", 8: "warn" }, note: "strip()" }),
			}),
		on("removed").state({ a: padded({ crossed: [0, 1, 2, 6, 7, 8], note: "strip()" }) }),
		on("middle").state({ a: padded({ crossed: [0, 1, 2, 6, 7, 8], tones: { 4: "good" }, note: "middle stays" }) }),
		on("stripLeading").state({ a: padded({ crossed: [0, 1, 2], note: "stripLeading()" }) }),
		on("stripTrailing").state({ a: padded({ crossed: [6, 7, 8], note: "stripTrailing()" }) }),
	]),
})

export default chapter(
	"strings-ii",
	"Strings II",
	[
		group("case", "Upper and Lower Case", [changingCase, ignoreCase]),
		group("whitespace", "Empty, Blank and Whitespace", [emptyBlank, strip]),
	],
	{ description: "Changing case, comparing without case, blank checks and strip", order: 28 },
)

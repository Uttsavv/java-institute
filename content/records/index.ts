import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Records" in Modern Java by Ethan McCue (https://javabook.mccue.dev/records, Apache-2.0).
// Lesson text and examples are original.

const declaration = section("record-declaration", {
	since: { version: 16, note: "Records: preview in 14 and 15, final in 16" },
	transcript: `
		Some classes exist only to carry data around. For those, Java has a shorter option: a **record**.

		Write record, the name, and then, in parentheses, the pieces of data it holds.
		Those pieces are called **components**. This song has a title and a length in seconds.

		Every record automatically gets a constructor that takes the components in that same order.
		That's the **canonical constructor**, and you get it for free.
	`,
	code: {
		animation: stack(
			line("decl", "record Song(String title, int seconds) {}"),
			slot.optional("make", line("make", 'var song = new Song("Clocks", 307);')),
		),
		flow: [
			on("record").nth(1).cursor("record"),
			on("parentheses").bright("(String title, int seconds)"),
			on("components").nth(1).bright("String title").bright("int seconds"),
			on("constructor").nth(1).slots({ make: "shown" }).focus("make"),
			on("canonical").cursor('new Song("Clocks", 307)'),
		],
	},
})

const accessors = section("component-accessors", {
	since: { version: 16 },
	transcript: `
		To read a component back out, call the method with the component's name.
		A record named song with a title component has a \`title\` method, with empty parentheses.

		These are called **accessors**. There's one for each component, and they're always public,
		so any package that can see the record can read its data.

		Notice there's no setter. Components are final, so a record never changes after it's made.
	`,
	code: {
		animation: stack(
			line("decl", "record Song(String title, int seconds) {}"),
			line("make", 'var song = new Song("Clocks", 307);'),
			slot.optional("t", line("t", ["IO.println(song.title());", slot.optional("o1", output("Clocks"))])),
			slot.optional("s", line("s", ["IO.println(song.seconds());", slot.optional("o2", output("307"))])),
		),
		flow: [
			on("method").slots({ t: "shown", o1: "shown" }).focus("t").cursor("title()"),
			on("accessors").slots({ s: "shown", o2: "shown" }).focus("t", "s"),
			on("public").cursor("seconds()"),
			on("setter").focus("decl"),
			on("final").bright("String title").bright("int seconds"),
		],
	},
})

const printingEquality = section("record-printing-and-equality", {
	since: { version: 16 },
	transcript: `
		Records also print nicely. Instead of a jumble of letters and numbers,
		you see the record's name and each component with its value.

		They know how to compare themselves, too.
		Two separate songs with the same title and seconds are **equal**, so \`equals\` says true.
		That's the same way you compare strings: by what's inside, not by which object it is.
	`,
	code: {
		animation: stack(
			line("a", 'var a = new Song("Clocks", 307);'),
			line("p", ["IO.println(a);", slot.optional("o1", output("Song[title=Clocks, seconds=307]"))]),
			slot.optional("b", line("b", 'var b = new Song("Clocks", 307);')),
			slot.optional("eq", line("eq", ["IO.println(a.equals(b));", slot.optional("o2", output("true"))])),
		),
		flow: [
			on("print").slots({ o1: "shown" }).focus("p"),
			on("component").bright("title=Clocks"),
			on("compare").nth(1).slots({ b: "shown" }).focus("a", "b"),
			on("equal").nth(1).slots({ eq: "shown" }).focus("eq").cursor("equals"),
			on("true").slots({ o2: "shown" }).sound("success"),
		],
	},
})

const multiple = section("return-multiple-values", {
	since: { version: 16 },
	transcript: `
		Records shine when a method needs to return **more than one value**.
		Declare a small record that bundles them, and return that.

		Here, a method finds the cheapest flight and hands back both the airline and the price at once.
		The caller reads each part with its accessor.

		You can think of a record as **shorthand** for a regular class with private final fields,
		a constructor, accessors, and the printing and equality behavior, all written for you.
	`,
	code: {
		animation: stack(
			line("rec", "record Deal(String airline, int price) {}"),
			line("sig", "Deal cheapest() {"),
			line("ret", '    return new Deal("Skyway", 89);'),
			line("close", "}"),
			slot.optional("use", line("use", "var deal = cheapest();")),
			slot.optional("print", line("print", ["IO.println(deal.airline());", output("Skyway")])),
			slot.optional("print", line("print2", ["IO.println(deal.price());", output("89")])),
		),
		flow: [
			on("more").focus("sig"),
			on("bundles").focus("rec").cursor("Deal", { nth: 1 }),
			on("both").focus("ret").bright('new Deal("Skyway", 89)'),
			on("caller").slots({ use: "shown" }).focus("use"),
			on("each").slots({ print: "shown" }).focus("print", "print2"),
			on("shorthand").focus("rec"),
		],
	},
})

export default chapter(
	"records",
	"Records",
	[group("records", "Records", [declaration, accessors, printingEquality, multiple])],
	{ description: "Compact data classes with constructors, accessors, printing and equality built in", order: 46 },
)

import { chapter, group, line, on, section, slot, stack } from "@/lib/content"

// Follows "Hyrum's Law" in Modern Java by Ethan McCue (https://javabook.mccue.dev/hyrums_law, Apache-2.0).
// Lesson text and examples are original.

const theLaw = section("the-law", {
	transcript: `
		Here's a famous rule of thumb from a software engineer named Hyrum Wright. It's called **Hyrum's Law**.

		It says that once enough people use your code, it no longer matters what you promised.
		Every behavior they can observe will end up depended on by somebody.

		Picture a method whose comment says the names come back in no particular order.
		Today, by luck, they happen to come back sorted. Sooner or later, someone writes code that assumes the first name is alphabetically first.
		Change the order, and you break them, even though you never promised it.
	`,
	code: {
		animation: stack(
			line("doc", "// Returns every user name, in no particular order."),
			line("sig", "ArrayList<String> userNames() { ... }"),
			slot.optional("blank", line("blank", "")),
			slot.optional("them", line("them", "// Somebody else's code:")),
			slot.optional("use", line("use", "String first = userNames().get(0);")),
			slot.optional("oops", line("oops", "// assumes this is alphabetically first!")),
		),
		flow: [
			on("Law").nth(1).focus.all(),
			on("promised").nth(1).focus("doc"),
			on("observe").focus("sig"),
			on("comment").focus("doc").bright("no particular order"),
			on("sorted").focus("sig"),
			on("someone").slots({ blank: "shown", them: "shown" }).focus("them"),
			on("assumes").slots({ use: "shown", oops: "shown" }).focus("use", "oops"),
			on("break").squiggle("get(0)").sound("derp"),
		],
	},
})

const validity = section("authority-and-validity", {
	transcript: `
		Is it really a law? Not in the way gravity is. Laws in physics are truths that have been tested again and again.
		Hyrum's Law is an **aphorism**: one experienced person's observation, said in a catchy way.

		Taken literally, it can't even be true. A program has more observable details than there are people on Earth.
		Nobody is going to depend on exactly how warm your laptop gets while it runs.

		Still, in programming, hard won observations like this are often the best guidance we have.
	`,
	code: {
		animation: stack(
			line("h", "// Things someone could observe about userNames():"),
			line("a", "//   the names it returns       <- promised"),
			line("b", "//   the order they come in     <- not promised"),
			line("c", "//   how long it takes          <- not promised"),
			line("d", "//   how warm the CPU gets      <- nobody cares"),
		),
		flow: [
			on("gravity").focus("a"),
			on("aphorism").focus("b", "c"),
			on("literally").focus.all(),
			on("warm").focus("d").bright("nobody cares"),
			on("guidance").focus("b", "c"),
		],
	},
})

const emergent = section("emergent-properties", {
	transcript: `
		Nobody sits down and decides to misuse your code. It just happens.
		One person leans on the ordering. Another counts on it being fast. A third reads the exact wording of an error message.

		That makes Hyrum's Law an **emergent property**. It arises on its own, out of many small choices by many people.

		So there's no use blaming the users. Treat it like the weather, and plan for it.
	`,
	code: {
		animation: stack(
			line("a", "// user A: relies on the names being sorted"),
			line("b", "// user B: relies on it finishing in under a second"),
			line("c", '// user C: checks if the error text says "not found"'),
		),
		flow: [
			on("ordering").focus("a"),
			on("fast").focus("b"),
			on("wording").focus("c").bright('"not found"'),
			on("emergent").focus.all(),
			on("weather").sound("chime"),
		],
	},
})

const importance = section("importance", {
	transcript: `
		Why does this matter to you? Because it explains a lot about how Java is designed.
		Many of its features exist to shrink how much of your code other people can see.

		You've already met the simplest one: **private**. A private field can't be touched from outside its class.
		If nobody can see it, nobody can depend on it.

		That means you're free to change it later, say by renaming it to ticks, without breaking anyone.
	`,
	code: {
		animation: stack(
			line("cls", "class Counter {"),
			line("field", ["    private int ", slot("name", { count: "count", ticks: "ticks" }), ";"]),
			line("inc", ["    void increment() { ", slot("name", { count: "count", ticks: "ticks" }), "++; }"]),
			line("val", ["    int value() { return ", slot("name", { count: "count", ticks: "ticks" }), "; }"]),
			line("close", "}"),
			slot.optional("outside", line("outside", "counter.count = 5;  // error: count is private")),
		),
		flow: [
			on("designed").focus("cls"),
			on("private").nth(1).cursor("private"),
			on("outside").nth(1).slots({ outside: "shown" }).focus("outside").squiggle("counter.count"),
			on("nobody").nth(2).focus("field"),
			on("renaming").slots({ name: "ticks", outside: "hidden" }).bright("ticks", { nth: 1 }),
			on("breaking").focus("inc", "val").sound("success"),
		],
	},
})

export default chapter(
	"hyrums-law",
	"Hyrum's Law",
	[group("hyrums-law-ideas", "Hyrum's Law", [theLaw, validity, emergent, importance])],
	{ description: "Why every observable behavior of your code ends up depended on", order: 56 },
)

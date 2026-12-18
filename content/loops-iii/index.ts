import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Loops III" in Modern Java by Ethan McCue (https://javabook.mccue.dev/loops_iii, Apache-2.0).
// Lesson text and examples are original.

const forEach = section("for-each-loops", {
	transcript: `
		Counting through indexes works, but it gets tiring when all you want is each item in turn.
		The **for each** loop handles that bookkeeping for you.

		Inside the parentheses, declare a variable, then a colon, then the thing to loop over.
		You can read the colon as the word "in". For each string called planet, in planets.

		On every pass, the variable holds the next item, from first to last.
	`,
	code: {
		animation: stack(
			line("decl", 'String[] planets = { "Mercury", "Venus", "Earth" };'),
			line("for", [
				"for (",
				slot("head", { index: "int i = 0; i < planets.length; i++", each: "String planet : planets" }),
				") {",
			]),
			slot("getter", { shown: line("get", "    String planet = planets[i];") }),
			line("print", ["    IO.println(planet);", slot.optional("o", output("Mercury Venus Earth"))]),
			line("close", "}"),
		),
		base: { getter: "shown" },
		flow: [
			on("Counting").focus("for", "get"),
			on("bookkeeping").slots({ head: "each", getter: "hidden" }).focus("for").sound("whoosh"),
			on("declare").cursor("String planet"),
			on("colon").nth(1).cursor(":"),
			on("pass").slots({ o: "shown" }).focus("print"),
		],
	},
})

const arrays = section("arrays-and-var", {
	since: { version: 10, feature: "var loop variables" },
	transcript: `
		Over an array, a for each loop does exactly what the index loop did. It's just shorter.

		That doesn't make the old style useless. Keep the index loop when you actually need the index,
		like numbering the items as you print them, or replacing an item in the array.
		The for each variable is only a copy of each item, so assigning to it changes nothing in the array.

		One more shortcut: the loop variable can use \`var\`, and Java infers its type.
	`,
	code: {
		animation: stack(
			line("for", "for (int i = 0; i < planets.length; i++) {"),
			line("print", ['    IO.println((i + 1) + ". " + planets[i]);', slot.optional("o", output("1. Mercury…"))]),
			line("set", "    planets[i] = planets[i].toUpperCase();"),
			line("close", "}"),
			slot.optional("var", line("var", "for (var planet : planets) { IO.println(planet); }")),
		),
		flow: [
			on("shorter").focus.all(),
			on("useless").focus("for"),
			on("numbering").slots({ o: "shown" }).focus("print").bright("i + 1"),
			on("replacing").focus("set"),
			on("infers").slots({ var: "shown" }).focus("var").cursor("var", { nth: 1 }),
		],
	},
})

const iterators = section("iterable-and-iterator", {
	transcript: `
		For everything except arrays, a for each loop is built on two interfaces.

		An **Iterator** walks through items one at a time. \`hasNext\` says whether there's another item, and \`next\` hands it to you and moves forward.

		Iterators are one shot. Once they reach the end, they're used up. So an **Iterable** is anything that can give you a fresh iterator whenever you ask.

		A for each loop over an iterable is really just this while loop in disguise.
	`,
	code: {
		animation: stack(
			line("it", "interface Iterator<T> { boolean hasNext(); T next(); }"),
			line("ib", "interface Iterable<T> { Iterator<T> iterator(); }"),
			slot.optional("blank", line("blank", "")),
			slot.optional("get", line("get", "Iterator<String> walker = items.iterator();")),
			slot.optional("while", line("while", "while (walker.hasNext()) {")),
			slot.optional("next", line("next", "    String item = walker.next();")),
			slot.optional("close", line("close", "}")),
		),
		flow: [
			on("interfaces").focus("it", "ib"),
			on("walks").focus("it"),
			on("hasNext").nth(1).cursor("hasNext"),
			on("moves").cursor("next", { nth: 1 }),
			on("shot").focus("it"),
			on("fresh").focus("ib").cursor("iterator()"),
			on("over").slots({ blank: "shown", get: "shown" }).focus("get"),
			on("really").slots({ while: "shown", close: "shown" }).focus("while", "close"),
			on("while").slots({ next: "shown" }).focus("get", "while", "next", "close"),
		],
	},
})

const listsAndStrings = section("arraylist-and-strings", {
	transcript: `
		ArrayList is iterable, so you can use a for each loop on it, exactly like an array.
		This is how you'll loop over lists most of the time.

		Strings, surprisingly, are not iterable. Trying a for each loop over a string won't compile.
		To visit each character, you still use a regular loop with charAt. It's a small annoyance, but now you know why the for each loop refuses.
	`,
	code: {
		animation: stack(
			line("note", "// chores holds dishes, laundry"),
			line("list", "ArrayList<String> chores = new ArrayList<>();"),
			line("for", ["for (String chore : chores) {", slot.optional("o", output("dishes laundry"))]),
			line("print", "    IO.println(chore);"),
			line("close", "}"),
			slot.optional("str", line("str", 'for (char c : "hello") { }  // error: not iterable')),
			slot.optional("fix", line("fix", "for (int i = 0; i < word.length(); i++) { word.charAt(i); }")),
		),
		flow: [
			on("iterable").nth(1).focus("for").cursor("chores", { nth: 2 }),
			on("lists").slots({ o: "shown" }),
			on("surprisingly").slots({ str: "shown" }).focus("str"),
			on("compile").squiggle('"hello"').sound("error"),
			on("visit").slots({ fix: "shown" }).focus("fix").cursor("charAt"),
		],
	},
})

const concurrent = section("concurrent-modifications", {
	transcript: `
		Here's a rule to remember. While a for each loop is walking a list, don't remove items from that same list.
		The iterator notices the list changed underneath it, and throws a **ConcurrentModificationException**.

		If you need to remove items while looping through an ArrayList, use a regular index loop.
		After removing, step the index back by one, because everything after it just slid down a spot.
	`,
	code: {
		animation: stack(
			slot("form", {
				each: stack(
					line("for", "for (String chore : chores) {"),
					line("if", '    if (chore.equals("laundry")) {'),
					line("rm", ["        chores.remove(chore);", slot.optional("o", output("ConcurrentModificationException"))]),
					line("endif", "    }"),
					line("close", "}"),
				),
				index: stack(
					line("for", "for (int i = 0; i < chores.size(); i++) {"),
					line("if", '    if (chores.get(i).equals("laundry")) {'),
					line("rm", "        chores.remove(i);"),
					line("back", "        i--;"),
					line("endif", "    }"),
					line("close", "}"),
				),
			}),
		),
		flow: [
			on("remove").nth(1).focus("rm"),
			on("notices").slots({ o: "shown" }).sound("doom"),
			on("regular").slots({ form: "index" }).focus("for").sound("whoosh"),
			on("removing").focus("rm"),
			on("back").focus("back").cursor("i--"),
		],
	},
})

export default chapter(
	"loops-iii",
	"Loops III",
	[
		group("loops-iii-each", "For Each", [forEach, arrays]),
		group("loops-iii-under", "Under the Hood", [iterators, listsAndStrings, concurrent]),
	],
	{ description: "For-each loops, Iterable and Iterator, and concurrent modification", order: 59 },
)

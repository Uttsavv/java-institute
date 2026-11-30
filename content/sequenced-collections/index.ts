import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for JDK 25/27. Modern Java by Ethan McCue (https://javabook.mccue.dev, Apache-2.0)
// ends with Streams; this chapter covers sequenced collections (JDK 21) and stream gatherers (JDK 24).
// Lesson text and examples are original.

const firstAndLast = section("first-and-last", {
	since: { version: 21, note: "Sequenced collections" },
	transcript: `
		Lists, ordered sets and deques all have a first item and a last item.
		But for years, each one had its own way of asking for them.
		For a list, the last item meant calling get with the size minus one. That's easy to get wrong.

		Java twenty one added **sequenced collections**.
		Any collection with a defined order now has \`getFirst\` and \`getLast\`.
		You met them briefly with lists in the Collections chapter. They say exactly what you mean.
	`,
	code: {
		animation: stack(
			line("decl", 'List<String> queue = new ArrayList<>(List.of("Ana", "Ben", "Cy"));'),
			line("a", [
				"IO.println(queue.get",
				slot("m", { old: "(0)", new: "First()" }),
				");",
				slot.optional("o1", output("Ana")),
			]),
			line("b", [
				"IO.println(queue.get",
				slot("m", { old: "(queue.size() - 1)", new: "Last()" }),
				");",
				slot.optional("o2", output("Cy")),
			]),
		),
		flow: [
			on("years").focus("a", "b"),
			on("minus").focus("b").bright("queue.size() - 1"),
			on("wrong").sound("derp"),
			on("sequenced").slots({ m: "new" }).focus.all().sound("whoosh"),
			on("getFirst").slots({ o1: "shown" }).cursor("getFirst"),
			on("getLast").slots({ o2: "shown" }).cursor("getLast"),
		],
	},
})

const endsAndReversed = section("ends-and-reversed", {
	since: { version: 21 },
	transcript: `
		The same methods let you change either end. \`addFirst\` puts an item at the front,
		and \`removeLast\` takes one off the back.

		Then there's **reversed**. It gives you a view of the collection in the opposite order,
		without copying anything. Print it, loop over it or stream it, and you go from back to front.

		One warning: an unmodifiable list, like one from List.of, still has these methods,
		but calling addFirst on it throws an exception.
	`,
	code: {
		animation: stack(
			line("decl", 'List<String> queue = new ArrayList<>(List.of("Ana", "Ben", "Cy"));'),
			line("add", 'queue.addFirst("Zoe");'),
			line("rem", "queue.removeLast();"),
			line("p1", ["IO.println(queue);", slot.optional("o1", output("[Zoe, Ana, Ben]"))]),
			slot.optional(
				"rev",
				line("p2", ["IO.println(queue.reversed());", slot.optional("o2", output("[Ben, Ana, Zoe]"))]),
			),
			slot.optional(
				"bad",
				line("bad", ['List.of("x").addFirst("y");', slot.optional("o3", output("UnsupportedOperationException"))]),
			),
		),
		flow: [
			on("addFirst").nth(1).focus("add").cursor("addFirst"),
			on("removeLast").focus("rem").cursor("removeLast"),
			on("back").nth(1).slots({ o1: "shown" }).focus("p1"),
			on("reversed").slots({ rev: "shown" }).focus("p2").cursor("reversed"),
			on("copying").slots({ o2: "shown" }),
			on("unmodifiable").slots({ bad: "shown" }).focus("bad"),
			on("throws").slots({ o3: "shown" }).squiggle("addFirst", { nth: 2 }).sound("error"),
		],
	},
})

const sequencedMaps = section("sequenced-maps", {
	since: { version: 21 },
	transcript: `
		Maps get the same treatment. A LinkedHashMap remembers the order you put things in,
		and a TreeMap keeps its keys sorted, so both are **sequenced maps**.

		\`firstEntry\` and \`lastEntry\` give you the first and last key value pairs.
		\`putFirst\` adds an entry at the very front.
		And \`pollFirstEntry\` removes the first entry and hands it back to you.

		A plain HashMap has no reliable order, so it doesn't get any of these methods. The same goes for HashSet.
	`,
	code: {
		animation: stack(
			line("decl", "var stock = new LinkedHashMap<String, Integer>();"),
			line("p1", 'stock.put("apples", 4);'),
			line("p2", 'stock.put("pears", 2);'),
			line("f", ["IO.println(stock.firstEntry());", slot.optional("o1", output("apples=4"))]),
			line("l", ["IO.println(stock.lastEntry());", slot.optional("o2", output("pears=2"))]),
			line("pf", 'stock.putFirst("plums", 7);'),
			line("poll", ["IO.println(stock.pollFirstEntry());", slot.optional("o3", output("plums=7"))]),
		),
		flow: [
			on("LinkedHashMap").cursor("LinkedHashMap"),
			on("order").nth(1).focus("p1", "p2"),
			on("firstEntry").slots({ o1: "shown" }).focus("f"),
			on("lastEntry").slots({ o2: "shown" }).focus("l"),
			on("putFirst").focus("pf").cursor("putFirst"),
			on("pollFirstEntry").focus("poll").cursor("pollFirstEntry"),
			on("hands").slots({ o3: "shown" }),
			on("HashMap").nth(1).focus.all(),
		],
	},
})

const gatherers = section("gatherers", {
	since: { version: 24, note: "Stream gatherers: preview in 22 and 23, final in 24" },
	transcript: `
		Streams come with plenty of built-in steps, like filter and map.
		But some jobs never fit, such as splitting the items into chunks.

		Java twenty four added **gatherers**, a way to plug your own intermediate steps into a stream,
		using the stream's gather method. You got a quick peek at it in the Streams chapter.
		The Gatherers class comes with several ready-made ones.

		\`windowFixed\` with three groups the stream into lists of three items.
		The last window holds whatever is left over, which here is just the seven.
	`,
	code: {
		animation: stack(
			line("decl", "var chunks = Stream.of(1, 2, 3, 4, 5, 6, 7)"),
			line("g", "    .gather(Gatherers.windowFixed(3))"),
			line("t", "    .toList();"),
			line("p", ["IO.println(chunks);", slot.optional("out", output("[[1, 2, 3], [4, 5, 6], [7]]"))]),
		),
		flow: [
			on("chunks").focus("decl"),
			on("plug").focus("g"),
			on("method").cursor(".gather"),
			on("ready").cursor("Gatherers"),
			on("windowFixed").bright("windowFixed(3)"),
			on("left").slots({ out: "shown" }).focus("p").sound("success"),
		],
	},
})

const moreGatherers = section("more-gatherers", {
	since: { version: 24 },
	transcript: `
		Two more gatherers are worth knowing.

		\`windowSliding\` makes overlapping windows. Each window slides forward by one item,
		which is handy for comparing neighbors, like each day's sales next to the day before.

		\`scan\` keeps a running result. Give it a starting value and a way to combine two values,
		and it emits every step along the way. Starting from zero and adding, that's a running total.
	`,
	code: {
		animation: stack(
			line("decl", "var sales = List.of(3, 5, 2, 4);"),
			line("s", "IO.println(sales.stream()"),
			line("g", [
				"    .gather(Gatherers.",
				slot("g", { slide: "windowSliding(2)", scan: "scan(() -> 0, Integer::sum)" }),
				")",
			]),
			line("t", [
				"    .toList());",
				slot.optional("o1", output("[[3, 5], [5, 2], [2, 4]]")),
				slot.optional("o2", output("[3, 8, 10, 14]")),
			]),
		),
		flow: [
			on("windowSliding").cursor("windowSliding"),
			on("overlapping").slots({ o1: "shown" }).focus("t"),
			on("neighbors").focus("decl"),
			on("scan").nth(1).slots({ g: "scan", o1: "hidden" }).cursor("scan"),
			on("zero").bright("() -> 0"),
			on("adding").bright("Integer::sum"),
			on("total").slots({ o2: "shown" }).focus("t").sound("success"),
		],
	},
})

export default chapter(
	"sequenced-collections",
	"Sequenced Collections and Gatherers",
	[
		group("sequenced", "Sequenced Collections", [firstAndLast, endsAndReversed, sequencedMaps]),
		group("gather", "Stream Gatherers", [gatherers, moreGatherers]),
	],
	{ description: "getFirst, getLast, reversed, sequenced maps and stream gatherers", order: 77 },
)

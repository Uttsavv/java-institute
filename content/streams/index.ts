import { chapter, empty, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Streams" in Modern Java by Ethan McCue (https://javabook.mccue.dev/streams, Apache-2.0).
// Lesson text and examples are original.

const whyStreams = section("why-streams", {
	since: { version: 8, note: "The Stream API" },
	transcript: `
		Here's a common job: take a collection, keep some of its items, transform them, and gather the results.

		With a loop, you go through each dish, check whether it's under five hundred calories,
		and add its name to a set.

		**Streams** describe the same work as a pipeline.
		Start a stream from the list, filter out what you don't want, map each dish to its name,
		and collect what's left into a set. Same answer, fewer moving parts.
	`,
	code: {
		animation: stack(
			line("rec", "record Dish(String name, int calories) {}"),
			line("list", "List<Dish> menu = List.of(/* ... */);"),
			slot.optional(
				"loop",
				stack(
					line("s", "Set<String> light = new HashSet<>();"),
					line("f", "for (var dish : menu) {"),
					line("i", "    if (dish.calories() < 500) {"),
					line("a", "        light.add(dish.name());"),
					line("ci", "    }"),
					line("cf", "}"),
				),
			),
			slot.optional("ss", line("ss", "Set<String> light = menu.stream()")),
			slot.optional("sf", line("sf", "    .filter(dish -> dish.calories() < 500)")),
			slot.optional("sm", line("sm", "    .map(Dish::name)")),
			slot.optional("sc", line("sc", "    .collect(Collectors.toSet());")),
		),
		base: { loop: "shown" },
		flow: [
			on("loop").focus("s", "f", "i", "a", "ci", "cf"),
			on("each").nth(1).focus("f"),
			on("under").focus("i"),
			on("add").focus("a"),
			on("pipeline").slots({ loop: "hidden", ss: "shown" }).focus("ss"),
			on("Start").cursor("stream()"),
			on("filter").slots({ sf: "shown" }).focus("sf"),
			on("map").slots({ sm: "shown" }).focus("sm"),
			on("collect").nth(2).slots({ sc: "shown" }).focus("sc"),
			on("fewer").focus.all().sound("success"),
		],
	},
})

const creating = section("creating-streams", {
	transcript: `
		Every stream needs a **source**. Lists and sets have a stream method that gives you one.

		Arrays don't have that method. Instead, pass the array to the static stream method on the Arrays class.

		And if you have no collection at all, just some values, \`Stream.of\` builds a stream straight from them.

		Picture a real stream of water. Items flow from the source, through whatever steps you add, to the end.
	`,
	code: {
		animation: stack(
			line("l", 'Stream<String> a = List.of("tea", "jam").stream();'),
			slot.optional("ar", line("ar", 'Stream<String> b = Arrays.stream(new String[] { "egg" });')),
			slot.optional("of", line("of", "Stream<Integer> c = Stream.of(1, 2, 3);")),
		),
		flow: [
			on("source").nth(1).focus("l"),
			on("method").nth(1).cursor("stream()"),
			on("pass").slots({ ar: "shown" }).focus("ar").cursor("Arrays.stream"),
			on("values").slots({ of: "shown" }).focus("of").cursor("Stream.of"),
			on("water").focus.all(),
		],
	},
})

const map = section("map", {
	transcript: `
		Once you have a stream, **map** transforms each item as it flows past.
		You hand it a function, and every item gets replaced by that function's result.

		Here, each string becomes a number, using parseInt. You can chain maps, too.
		The second one doubles every number.

		Notice what map gives back: another stream, holding the new items. Nothing has been gathered yet.
	`,
	code: {
		animation: stack(
			line("src", 'Stream<Integer> nums = List.of("1", "2", "3").stream()'),
			line("m1", [
				"    .map(Integer::parseInt)",
				slot("t1", { end: ";", more: empty }),
				slot.optional("c1", "   // 1, 2, 3"),
			]),
			slot.optional("m2", line("m2", "    .map(x -> x * 2);   // 2, 4, 6")),
		),
		flow: [
			on("map").nth(1).focus("m1"),
			on("function").nth(1).cursor("Integer::parseInt"),
			on("parseInt").slots({ c1: "shown" }),
			on("chain").slots({ m2: "shown", t1: "more" }).focus("m2"),
			on("doubles").bright("x * 2"),
			on("back").focus("src").cursor("Stream<Integer>"),
		],
	},
})

const filter = section("filter", {
	transcript: `
		**Filter** decides which items keep flowing. You give it a test that answers true or false for each item.

		True means the item stays. False means it's dropped, like a rock stuck on the riverbank.

		This test keeps only the odd numbers. One and three make it through, and two is left behind.
		Like map, filter hands you back a new stream.

		Those two cover most jobs. For fancier steps, Java twenty four added gather,
		with ready made helpers in the Gatherers class, like grouping items into windows of two.
	`,
	code: {
		animation: stack(
			line("src", "Stream<Integer> odds = List.of(1, 2, 3).stream()"),
			line("f", ["    .filter(x -> x % 2 == 1);", slot.optional("c", "   // 1, 3")]),
			slot.optional("t", line("t", "// 1 % 2 == 1   true  -> stays")),
			slot.optional("ff", line("ff", "// 2 % 2 == 1   false -> dropped")),
			slot.optional("g", line("g", "// .gather(Gatherers.windowFixed(2))  -> [1, 2], [3]")),
		),
		flow: [
			on("Filter").nth(1).focus("f").cursor("filter"),
			on("test").nth(1).bright("x % 2 == 1"),
			on("stays").slots({ t: "shown" }).focus("t"),
			on("dropped").slots({ ff: "shown" }).focus("ff"),
			on("odd").slots({ c: "shown" }).focus("f").bright("// 1, 3").sound("success"),
			on("gather").slots({ g: "shown" }).focus("g").cursor(".gather"),
			on("windows").bright("windowFixed(2)"),
		],
	},
})

const terminal = section("terminal-operations", {
	transcript: `
		Map and filter are **intermediate operations**. They sit in the middle of the pipeline.
		To get anything out, you end with a **terminal operation**.

		The simplest is \`forEach\`. It runs some code for every item that reaches the end.
		Here, it prints each city that doesn't start with S.

		Careful, though. A stream can only be used once. After a terminal operation, it's spent.
		Try another one, and Java throws an exception.
	`,
	code: {
		animation: stack(
			line("src", 'var cities = List.of("Seoul", "Lima", "Oslo").stream()'),
			line("f", '    .filter(city -> !city.startsWith("S"));'),
			slot.optional("fe", line("fe", ["cities.forEach(IO::println);", slot.optional("o", output("Lima  Oslo"))])),
			slot.optional(
				"again",
				line("again", ["cities.forEach(IO::println);", slot.optional("o2", output("IllegalStateException"))]),
			),
		),
		flow: [
			on("intermediate").focus("f"),
			on("forEach").slots({ fe: "shown" }).focus("fe").cursor("forEach"),
			on("prints").slots({ o: "shown" }),
			on("once").focus("fe"),
			on("Try").slots({ again: "shown" }).focus("again"),
			on("throws").slots({ o2: "shown" }).sound("error"),
		],
	},
})

const collectors = section("collectors", {
	since: {
		version: 16,
		feature: "Stream.toList()",
		note: "Collectors is from Java 8; the toList shortcut was added in 16",
	},
	transcript: `
		The most common terminal operation is **collect**. It gathers the items into a new collection, using a collector.

		The Collectors class has ready made ones. To list makes a list. To set makes a set.
		And to map builds a map from two functions: one for the keys, one for the values.

		Lists are so common that streams have a shortcut. Just call \`toList\` at the end.
	`,
	code: {
		animation: stack(
			line("src", 'var fruit = List.of("fig", "kiwi", "plum");'),
			line("st", "List<Integer> sizes = fruit.stream()"),
			line("mp", "    .map(String::length)"),
			line("col", [
				"    ",
				slot("how", { long: ".collect(Collectors.toList());", short: ".toList();" }),
				slot.optional("o", output("[3, 4, 4]")),
			]),
			slot.optional("set", line("set", "// Collectors.toSet()  -> a Set")),
			slot.optional("map", line("map", "// Collectors.toMap(f -> f, f -> f.length())  -> a Map")),
		),
		flow: [
			on("collect").nth(1).focus("col").cursor(".collect"),
			on("ready").cursor("Collectors.toList"),
			on("set").nth(1).slots({ set: "shown" }).focus("set"),
			on("builds").slots({ map: "shown" }).focus("map"),
			on("keys").bright("f -> f"),
			on("shortcut").slots({ how: "short" }).focus("col").cursor(".toList()"),
			on("end").slots({ o: "shown" }).sound("success"),
		],
	},
})

const purpose = section("purpose-of-streams", {
	transcript: `
		Why bother with streams when loops work fine? Streams separate three things:
		where the data comes from, what to do to it, and what shape you want at the end.

		Compare. Both versions add one to every price.
		The loop spells out how: make a list, go through, add each result.
		The stream just states what you want. That style is called **declarative**, and the loop style is **imperative**.

		Neither is always better. Pick whichever reads clearer to you.
		And because a stream only describes the work, Java gets room to be clever about how it runs it.
	`,
	code: {
		animation: stack(
			line("src", "List<Double> prices = List.of(1.5, 2.5);"),
			slot.optional(
				"loop",
				stack(
					line("l1", "List<Double> raised = new ArrayList<>();"),
					line("l2", "for (double p : prices) {"),
					line("l3", "    raised.add(p + 1);"),
					line("l4", "}"),
				),
			),
			slot.optional("s1", line("s1", "List<Double> raised = prices.stream()")),
			slot.optional("s2", line("s2", "    .map(p -> p + 1)")),
			slot.optional("s3", line("s3", "    .toList();")),
		),
		base: { loop: "shown" },
		flow: [
			on("separate").focus("src"),
			on("spells").focus("l1", "l2", "l3", "l4"),
			on("states").slots({ loop: "hidden", s1: "shown", s2: "shown" }).focus("s1", "s2"),
			on("want").nth(2).slots({ s3: "shown" }).focus("s3"),
			on("declarative").bright("p -> p + 1"),
			on("Neither").focus.all(),
			on("clever").sound("success"),
		],
	},
})

export default chapter(
	"streams",
	"Streams",
	[
		group("stream-basics", "Streams", [whyStreams, creating, map, filter]),
		group("stream-results", "Getting Results", [terminal, collectors, purpose]),
	],
	{ description: "Stream sources, map, filter, terminal operations and collectors", order: 74 },
)

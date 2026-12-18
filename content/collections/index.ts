import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Collections" in Modern Java by Ethan McCue (https://javabook.mccue.dev/collections, Apache-2.0).
// Lesson text and examples are original.

const list = section("list", {
	since: { version: 21, feature: "getFirst / getLast", note: "Sequenced collections" },
	transcript: `
		Arrays, ArrayList and HashMap are all **collections**: objects that hold groups of other objects.
		Java's set of collection types is known as the Collections Framework.

		A **List** is an ordered collection that usually allows duplicates. \`List\` is an interface, and it describes methods like size, get and add.

		ArrayList is one class that implements it. So you can store an ArrayList in a variable whose type is just List.
		Everything you did with ArrayList still works, for each loops included.
		Lists are also **sequenced**, so \`getFirst\` and \`getLast\` reach either end without counting indexes.
	`,
	code: {
		animation: stack(
			line("iface", "interface List<E> {"),
			line("lm", "    int size(); E get(int i); boolean add(E e);"),
			line("lmore", "    // ..."),
			line("lend", "}"),
			slot.optional("decl", line("decl", "List<String> groceries = new ArrayList<>();")),
			slot.optional("add", line("add", 'groceries.add("eggs");  groceries.add("eggs");')),
			slot.optional(
				"for",
				line("for", ["for (var item : groceries) IO.println(item);", slot.optional("o", output("eggs eggs"))]),
			),
			slot.optional("first", line("first", ["IO.println(groceries.getFirst());", slot.optional("o2", output("eggs"))])),
		),
		flow: [
			on("Framework").focus.all(),
			on("interface").nth(1).focus("iface", "lm", "lmore", "lend").cursor("interface"),
			on("methods").focus("lm"),
			on("implements").slots({ decl: "shown" }).focus("decl").cursor("ArrayList"),
			on("type").nth(2).bright("List<String>"),
			on("Everything").slots({ add: "shown" }).focus("add"),
			on("loops").slots({ for: "shown", o: "shown" }).focus("for"),
			on("sequenced").slots({ first: "shown", o2: "shown" }).focus("first").cursor("getFirst"),
		],
	},
})

const map = section("map", {
	transcript: `
		A **Map** connects keys to values. It's also an interface, with methods like put and get.

		HashMap is the implementation you'll reach for most often.
		Just like with lists, write the variable's type as Map, and put a HashMap behind it.
		Every useful thing a HashMap can do is available through the Map interface. Printing a map shows each key, an equals sign, and its value, all inside curly braces.
	`,
	code: {
		animation: stack(
			line("iface", "interface Map<K, V> {"),
			line("mm", "    V get(Object key); V put(K key, V value);"),
			line("mmore", "    // ..."),
			line("mend", "}"),
			slot.optional("decl", line("decl", "Map<String, Integer> petAges = new HashMap<>();")),
			slot.optional("put", line("put", 'petAges.put("Biscuit", 4);  petAges.put("Mochi", 2);')),
			slot.optional("p", line("p", ["IO.println(petAges);", slot.optional("o", output("{Biscuit=4, Mochi=2}"))])),
		),
		flow: [
			on("keys").focus("iface").bright("K, V"),
			on("put").nth(1).cursor("put"),
			on("reach").slots({ decl: "shown" }).focus("decl").cursor("HashMap"),
			on("type").bright("Map<String, Integer>"),
			on("useful").slots({ put: "shown" }).focus("put"),
			on("Printing").slots({ p: "shown", o: "shown" }).focus("p"),
		],
	},
})

const set = section("set", {
	transcript: `
		A **Set** is a collection that never holds duplicates. Add something that's already there, and nothing happens. No crash, just no second copy.

		The usual implementation is **HashSet**. It uses hash codes and equals, the same machinery as a HashMap.
		One catch: a HashSet keeps no particular order, so don't count on getting items back in the order you added them.
		That makes asking whether a set contains something fast, even when the set is huge. A set is the right choice whenever you only care whether something is present, not how many times.
	`,
	code: {
		animation: stack(
			line("decl", "Set<String> visited = new HashSet<>();"),
			line("a", 'visited.add("Lisbon");  visited.add("Oslo");'),
			slot.optional("dup", line("dup", 'visited.add("Lisbon");')),
			slot.optional("p", line("p", ["IO.println(visited);", slot.optional("o1", output("[Oslo, Lisbon]"))])),
			slot.optional("has", line("has", ['IO.println(visited.contains("Oslo"));', slot.optional("o2", output("true"))])),
		),
		flow: [
			on("duplicates").focus("decl", "a"),
			on("already").slots({ dup: "shown" }).focus("dup"),
			on("copy").slots({ p: "shown", o1: "shown" }).focus("p"),
			on("HashSet").nth(1).cursor("HashSet"),
			on("contains").slots({ has: "shown", o2: "shown" }).focus("has"),
		],
	},
})

const arraysView = section("arrays-as-lists", {
	transcript: `
		Arrays are the odd one out. They behave a lot like lists, but they aren't Lists.

		\`Arrays.asList\` wraps an array in a List. It's a view, not a copy. Set an item through the list, and the array changes too.

		But an array can't grow. So calling add on that list throws an **UnsupportedOperationException**.
		The List interface allows that: some methods are optional, and a collection may refuse them.
	`,
	code: {
		animation: stack(
			line("arr", 'String[] seats = { "aisle", "middle", "window" };'),
			line("view", "List<String> seatList = Arrays.asList(seats);"),
			slot.optional("set", line("set", 'seatList.set(1, "exit row");')),
			slot.optional("p", line("p", ["IO.println(seats[1]);", slot.optional("o1", output("exit row"))])),
			slot.optional(
				"add",
				line("add", ['seatList.add("lap");', slot.optional("o2", output("UnsupportedOperationException"))]),
			),
		),
		flow: [
			on("odd").focus("arr"),
			on("wraps").focus("view").cursor("Arrays.asList"),
			on("Set").slots({ set: "shown" }).focus("set"),
			on("changes").slots({ p: "shown", o1: "shown" }).focus("p"),
			on("grow").slots({ add: "shown" }).focus("add"),
			on("throws").slots({ o2: "shown" }).sound("error"),
			on("optional").focus.all(),
		],
	},
})

const factories = section("factories", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9. List.copyOf: Java 10" },
	transcript: `
		The fastest way to make a small collection is with \`of\`. List dot of, Set dot of, and Map dot of each build one in a single line.

		These collections are **immutable**. Try to add or remove, and you get an UnsupportedOperationException.
		That's often a good thing: one less thing that can change behind your back.

		Want a list you can grow? Pass it to the ArrayList constructor, which copies it.
		Going the other way, \`List.copyOf\` makes an unchangeable copy of any list.
	`,
	code: {
		animation: stack(
			line("of", 'List<String> colors = List.of("red", "green");'),
			line("map", 'Map<String, Integer> scores = Map.of("Ana", 3, "Ben", 5);'),
			slot.optional(
				"bad",
				line("bad", ['colors.add("blue");', slot.optional("o", output("UnsupportedOperationException"))]),
			),
			slot.optional("copy", line("copy", "List<String> paints = new ArrayList<>(colors);")),
			slot.optional("ok", line("ok", 'paints.add("blue");  // fine')),
			slot.optional("freeze", line("freeze", "List<String> frozen = List.copyOf(paints);")),
		),
		flow: [
			on("fastest").focus("of").cursor("List.of"),
			on("line").focus("of", "map"),
			on("immutable").slots({ bad: "shown" }).focus("bad"),
			on("remove").slots({ o: "shown" }).sound("error"),
			on("grow").slots({ copy: "shown", ok: "shown" }).focus("copy", "ok"),
			on("copies").cursor("new ArrayList<>"),
			on("unchangeable").slots({ freeze: "shown" }).focus("freeze").cursor("List.copyOf"),
		],
	},
})

const specificity = section("specificity", {
	transcript: `
		When a method takes or returns a collection, the custom in Java is to use the interface type, not a specific class.

		Accept a List, not an ArrayList. The method probably works with any kind of list, so why force callers to pick one?
		And return a List too. Then later you're free to change which kind you actually hand back.

		Part of it is simply social. Other Java programmers expect it, and writing List costs you nothing.
	`,
	code: {
		animation: stack(
			line("good", [
				"",
				slot("style", {
					good: "List<String> namesOver(Set<Integer> ids)",
					bad: "ArrayList<String> namesOver(HashSet<Integer> ids)",
				}),
				" {",
			]),
			line("body", "    ..."),
			line("close", "}"),
		),
		base: { style: "bad" },
		flow: [
			on("interface").slots({ style: "good" }).sound("whoosh"),
			on("Accept").bright("Set<Integer> ids"),
			on("return").nth(2).cursor("List<String>"),
			on("social").focus.all(),
		],
	},
})

export default chapter(
	"collections",
	"Collections",
	[
		group("collections-kinds", "Lists, Maps and Sets", [list, map, set]),
		group("collections-more", "Views, Factories and Style", [arraysView, factories, specificity]),
	],
	{ description: "List, Map and Set interfaces, Arrays.asList, factory methods and specificity", order: 61 },
)

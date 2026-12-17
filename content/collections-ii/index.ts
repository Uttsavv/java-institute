import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const family = section("interface-family", {
	transcript: `
		Almost every DSA solution uses five interfaces.

		A **List** keeps order and allows duplicates. A **Set** throws duplicates out.
		A **Queue** serves from the front. A **Deque** works both ends, so it's also your stack.
		A **Map** stores key value pairs, and it isn't a Collection at all.

		The habit: interface on the left, implementation on the right.
		Then switching ArrayList to LinkedList is a one word change, and everything else still compiles.
	`,
	code: {
		animation: stack(
			line("list", ["List<Integer> nums = new ", slot("impl", { array: "ArrayList", linked: "LinkedList" }), "<>();"]),
			line("set", "Set<String> seen = new HashSet<>();"),
			line("queue", "Queue<int[]> bfs = new ArrayDeque<>();"),
			line("deque", "Deque<Integer> stack = new ArrayDeque<>();"),
			line("map", "Map<String, Integer> freq = new HashMap<>();"),
		),
		base: { impl: "array" },
		flow: [
			on("five").focus.all(),
			on("keeps").focus("list").cursor("List<Integer>"),
			on("throws").focus("set").cursor("Set<String>"),
			on("serves").focus("queue").cursor("Queue<int[]>"),
			on("ends").focus("deque").cursor("Deque<Integer>"),
			on("pairs").focus("map").cursor("Map<String, Integer>"),
			on("isn't").bright("Map"),
			on("habit").focus.all(),
			on("left").bright("List<Integer>").bright("Set<String>").bright("Map<String, Integer>"),
			on("implementation").cursor("ArrayList"),
			on("switching").slots({ impl: "linked" }).focus("list").cursor("LinkedList").sound("whoosh"),
			on("compiles").focus.all().sound("success"),
		],
	},
})

const lists = section("list-implementations", {
	transcript: `
		**ArrayList** is a resizable array. Get by index is O of one.
		Adding at the end is O of one amortized: it sometimes copies into a bigger array, but that averages out.
		Inserting at the front is O of n, because every later item shifts right.

		**LinkedList** is a chain of nodes. Get by index walks the chain: O of n. Only the ends are cheap.

		In practice ArrayList almost always wins. Its items sit together in memory, and the CPU loves that.
	`,
	code: {
		animation: stack(
			line("decl", [
				"List<Integer> a = new ",
				slot("impl", { array: "ArrayList", linked: "LinkedList" }),
				"<>(List.of(10, 20, 30));",
			]),
			line("get", [
				"IO.println(a.get(2));  // ",
				slot("getc", { array: "O(1)", linked: "O(n) walks" }),
				slot.optional("o1", output("30")),
			]),
			line("add", "a.add(40);              // O(1) amortized"),
			line("front", [
				"a.add(0, 5);            // ",
				slot("frontc", { array: "O(n) shift", linked: "O(1) at the ends" }),
			]),
			line("print", ["IO.println(a);", slot.optional("o2", output("[5, 10, 20, 30, 40]"))]),
		),
		base: { impl: "array", getc: "array", frontc: "array" },
		flow: [
			on("resizable").focus("decl").cursor("ArrayList"),
			on("index").nth(1).slots({ o1: "shown" }).focus("get").cursor("a.get(2)"),
			on("amortized").focus("add").bright("O(1) amortized"),
			on("Inserting").focus("front").cursor("a.add(0, 5)"),
			on("shifts").slots({ o2: "shown" }).focus("front", "print").bright("O(n) shift").sound("pop"),
			on("chain")
				.nth(1)
				.slots({ impl: "linked", getc: "linked", frontc: "linked" })
				.focus("decl", "get", "front")
				.cursor("LinkedList")
				.sound("whoosh"),
			on("walks").bright("O(n) walks", { substring: true }),
			on("ends").bright("O(1) at the ends"),
			on("practice").slots({ impl: "array", getc: "array", frontc: "array" }).focus.all().cursor("ArrayList"),
			on("loves").sound("success"),
		],
	},
})

const traps = section("list-traps", {
	transcript: `
		Two List traps. First, \`remove\` is overloaded.
		You want to delete the value one, but that one is a plain int, so Java removes index one instead. Bye, five.

		Pass an object to remove by value: \`Integer.valueOf\` of one. Fixed.

		Second, \`subList\` doesn't copy. It's a **view** onto the original list.
		Clear the view, and those items vanish from the original too.
		Used on purpose, that deletes a whole range in one line.
	`,
	code: {
		animation: stack(
			line("nums", "List<Integer> s = new ArrayList<>(List.of(7, 5, 1, 9));"),
			line("rm", ["s.remove(", slot("call", { idx: "1);  // index 1!", val: "Integer.valueOf(1));" })]),
			line("print", [
				"IO.println(s);",
				slot.optional("o1", output("[7, 1, 9]")),
				slot.optional("o2", output("[7, 5, 9]")),
			]),
			slot.optional(
				"sub",
				stack(
					line("big", "List<Integer> r = new ArrayList<>(List.of(0, 1, 2, 3, 4));"),
					line("clear", "r.subList(1, 4).clear();  // end is exclusive"),
					line("pr", ["IO.println(r);", slot.optional("o3", output("[0, 4]"))]),
				),
			),
		),
		base: { call: "idx" },
		flow: [
			on("overloaded").focus("rm").cursor("remove"),
			on("plain").squiggle("remove(1)", { color: "red" }),
			on("removes").slots({ o1: "shown" }).focus("rm", "print").bright("index 1!"),
			on("Bye").sound("derp"),
			on("object").slots({ call: "val", o1: "hidden" }).focus("rm").cursor("Integer.valueOf(1)").sound("whoosh"),
			on("Fixed").slots({ o2: "shown" }).focus("rm", "print").sound("success"),
			on("copy").slots({ sub: "shown" }).focus("big", "clear").cursor("subList"),
			on("Clear").cursor("clear()"),
			on("vanish").slots({ o3: "shown" }).focus("clear", "pr").sound("pop"),
			on("range").bright("end is exclusive"),
		],
	},
})

const sets = section("set-implementations", {
	transcript: `
		Three sets, three orders. **HashSet** promises no order at all, so never depend on what it prints.
		**LinkedHashSet** keeps insertion order: pear came first, so pear prints first.
		**TreeSet** keeps items sorted. All three drop the second apple.

		Costs: add, remove and contains are O of one on average for the hash sets.
		A TreeSet is a red black tree, so it's O of log n.
		Pay that log only when you need sorted order.
	`,
	code: {
		animation: stack(
			line("words", 'String[] words = { "pear", "apple", "fig", "kiwi", "apple" };'),
			line("decl", [
				"Set<String> set = new ",
				slot("impl", { hash: "HashSet", linked: "LinkedHashSet", tree: "TreeSet" }),
				"<>();",
			]),
			line("loop", [
				"for (String w : words) set.add(w);  // ",
				slot("cost", { hash: "O(1) avg", linked: "O(1) avg", tree: "O(log n)" }),
			]),
			line("print", [
				"IO.println(set);",
				slot.optional("o1", output("[apple, pear, kiwi, fig]")),
				slot.optional("o2", output("[pear, apple, fig, kiwi]")),
				slot.optional("o3", output("[apple, fig, kiwi, pear]")),
			]),
		),
		base: { impl: "hash", cost: "hash" },
		flow: [
			on("orders").focus.all(),
			on("HashSet").slots({ o1: "shown" }).focus("decl", "print").cursor("HashSet"),
			on("depend").squiggle("IO.println(set)", { color: "yellow" }),
			on("LinkedHashSet")
				.slots({ impl: "linked", cost: "linked", o1: "hidden", o2: "shown" })
				.cursor("LinkedHashSet")
				.sound("whoosh"),
			on("pear").nth(1).focus("words").cursor('"pear"'),
			on("TreeSet")
				.nth(1)
				.slots({ impl: "tree", cost: "tree", o2: "hidden", o3: "shown" })
				.focus("decl", "print")
				.cursor("TreeSet")
				.sound("whoosh"),
			on("apple").focus("words").bright('"apple"', { nth: 2 }).sound("pop"),
			on("Costs")
				.slots({ impl: "hash", cost: "hash", o3: "hidden", o1: "shown" })
				.focus("decl", "loop")
				.bright("O(1) avg"),
			on("red").slots({ impl: "tree", cost: "tree", o1: "hidden", o3: "shown" }).cursor("TreeSet").bright("O(log n)"),
			on("need").focus.all(),
		],
	},
})

const maps = section("map-implementations", {
	transcript: `
		Maps follow the same pattern. In fact, a HashSet is just a HashMap that ignores its values.

		**HashMap** has no order. **LinkedHashMap** keeps insertion order. **TreeMap** sorts its keys.
		Putting apple twice overwrites its value, so there's still one apple key.

		The costs match the sets: O of one on average for the hash maps, O of log n for a TreeMap.
		Default to HashMap. Reach for TreeMap when you need sorted keys or the nearest key.
	`,
	code: {
		animation: stack(
			line("words", 'String[] words = { "pear", "apple", "fig", "kiwi", "apple" };'),
			line("decl", [
				"Map<String, Integer> len = new ",
				slot("impl", { hash: "HashMap", linked: "LinkedHashMap", tree: "TreeMap" }),
				"<>();",
			]),
			line("loop", [
				"for (String w : words) len.put(w, w.length());  // ",
				slot("cost", { hash: "O(1) avg", linked: "O(1) avg", tree: "O(log n)" }),
			]),
			line("print", [
				"IO.println(len);",
				slot.optional("o1", output("{apple=5, pear=4, kiwi=4, fig=3}")),
				slot.optional("o2", output("{pear=4, apple=5, fig=3, kiwi=4}")),
				slot.optional("o3", output("{apple=5, fig=3, kiwi=4, pear=4}")),
			]),
		),
		base: { impl: "hash", cost: "hash" },
		flow: [
			on("pattern").focus.all(),
			on("ignores").cursor("HashMap"),
			on("HashMap").nth(2).slots({ o1: "shown" }).focus("decl", "print"),
			on("LinkedHashMap")
				.nth(1)
				.slots({ impl: "linked", cost: "linked", o1: "hidden", o2: "shown" })
				.cursor("LinkedHashMap")
				.sound("whoosh"),
			on("TreeMap")
				.nth(1)
				.slots({ impl: "tree", cost: "tree", o2: "hidden", o3: "shown" })
				.cursor("TreeMap")
				.sound("whoosh"),
			on("overwrites").focus("words", "print").bright('"apple"', { nth: 2 }).bright("apple=5"),
			on("costs").slots({ impl: "hash", cost: "hash", o3: "hidden", o1: "shown" }).focus("loop").bright("O(1) avg"),
			on("TreeMap").nth(2).slots({ impl: "tree", cost: "tree", o1: "hidden", o3: "shown" }).bright("O(log n)"),
			on("Default").slots({ impl: "hash", cost: "hash", o3: "hidden", o1: "shown" }).focus("decl").cursor("HashMap"),
			on("nearest").slots({ impl: "tree", cost: "tree", o1: "hidden", o3: "shown" }).cursor("TreeMap").sound("success"),
		],
	},
})

const keys = section("good-keys", {
	transcript: `
		A hash set finds a key with \`hashCode\`, then confirms it with \`equals\`. Both must compare by value.

		A **record** gets both for free, so a fresh Cell with the same row and column is found.
		Perfect for grid coordinates in a visited set.

		A plain class compares identity, so the same lookup says false. Arrays do too, so never use an int array as a key.

		And never change a key after you insert it. Its hash changes, and the set loses it.
	`,
	code: {
		animation: stack(
			line("kind", [
				slot("kind", {
					rec: "record Cell(int r, int c) {}",
					cls: "class Cell { int r, c; Cell(int a, int b) { r = a; c = b; } }",
				}),
			]),
			line("seen", "Set<Cell> seen = new HashSet<>();"),
			line("add", "seen.add(new Cell(1, 2));"),
			line("has", [
				"IO.println(seen.contains(new Cell(1, 2)));",
				slot.optional("o1", output("true")),
				slot.optional("o2", output("false")),
			]),
			slot.optional(
				"mut",
				stack(
					line("key", "List<Integer> key = new ArrayList<>(List.of(1, 2));"),
					line("keys", "Set<List<Integer>> keys = new HashSet<>();"),
					line("put", "keys.add(key);"),
					line("grow", "key.add(3);  // hash changes"),
					line("p2", ["IO.println(keys.contains(key));", slot.optional("o3", output("false"))]),
				),
			),
		),
		base: { kind: "rec" },
		flow: [
			on("finds").focus("seen", "add", "has").cursor("contains"),
			on("record").focus("kind").cursor("record"),
			on("fresh").slots({ o1: "shown" }).focus("has").bright("new Cell(1, 2)", { nth: 2 }).sound("success"),
			on("plain").slots({ kind: "cls", o1: "hidden" }).focus("kind").cursor("class").sound("whoosh"),
			on("false").slots({ o2: "shown" }).focus("has").sound("sad"),
			on("insert")
				.slots({ kind: "rec", o2: "hidden", mut: "shown" })
				.focus("key", "keys", "put", "grow")
				.cursor("key.add(3)"),
			on("loses")
				.slots({ o3: "shown" })
				.focus("grow", "p2")
				.squiggle("keys.contains(key)", { color: "red" })
				.sound("derp"),
		],
	},
})

export default chapter(
	"collections-ii",
	"Collections in Depth",
	[
		group("collections-ii-lists-sets", "Interfaces, Lists and Sets", [family, lists, traps, sets]),
		group("collections-ii-maps-keys", "Maps and Keys", [maps, keys]),
	],
	{ description: "The collection interfaces, which implementation to pick, ordering, keys and big-O costs", order: 80 },
)

import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const family = section("interface-family", {
	transcript: `
		You already know List, Set and Map. Now let's see how the whole family fits together.

		At the top sits **Collection**. List, Set and Queue all build on it.
		A List is ordered and indexed. A Set refuses duplicates. A Queue hands items out from the front,
		and a **Deque** adds the other end, so you can work at both ends.

		Map stands apart. It isn't a Collection at all, because it holds pairs of keys and values.

		On the left side of each declaration, write the interface. On the right, pick the implementation.
		Then switching from ArrayList to LinkedList changes one word, and the rest of your solution keeps compiling,
		because it only uses methods the interface promises.
	`,
	code: {
		animation: stack(
			line("c", "// Collection<E>"),
			line("list", "//   List<E>      ordered, indexed, duplicates allowed"),
			line("set", "//   Set<E>       no duplicates"),
			line("queue", "//   Queue<E>     take from the front"),
			line("deque", "//     Deque<E>   both ends"),
			line("map", "// Map<K, V>      key -> value pairs, not a Collection"),
			slot.optional(
				"decls",
				stack(
					line("d1", [
						"List<Integer> nums = new ",
						slot("impl", { array: "ArrayList", linked: "LinkedList" }),
						"<>();",
					]),
					line("d2", "Set<String> seen = new HashSet<>();"),
					line("d3", "Deque<Integer> stack = new ArrayDeque<>();"),
					line("d4", "Map<Character, Integer> freq = new HashMap<>();"),
				),
			),
		),
		flow: [
			on("family").focus.all(),
			on("top").focus("c").cursor("Collection<E>"),
			on("indexed").focus("list"),
			on("refuses").focus("set"),
			on("hands").focus("queue"),
			on("Deque").focus("deque").cursor("Deque<E>"),
			on("apart").focus("map").bright("not a Collection"),
			on("left").slots({ decls: "shown" }).focus("d1", "d2", "d3", "d4").bright("List<Integer>"),
			on("implementation").cursor("ArrayList"),
			on("switching").slots({ impl: "linked" }).focus("d1").cursor("LinkedList").sound("whoosh"),
			on("promises").focus.all(),
		],
	},
})

const lists = section("list-implementations", {
	transcript: `
		Pick a List implementation by the operations your algorithm does most.

		An **ArrayList** stores items in one array. Reading by index is O of one: it jumps straight to the slot.
		Adding at the end is O of one amortized. Now and then the array fills up and gets copied into a bigger one,
		but averaged over many adds that cost is constant.

		Inserting or removing near the start or the middle is O of n, because every later item shifts over.

		A **LinkedList** is a chain of nodes. Removing at the very front is O of one.
		But get by index must walk the chain, so it's O of n, and inserting at an index walks there first.

		In practice, ArrayList wins almost every time. Its items sit side by side in memory, which the CPU cache loves.
	`,
	code: {
		animation: stack(
			line("decl", [
				"List<Integer> a = new ",
				slot("impl", { array: "ArrayList", linked: "LinkedList" }),
				"<>(List.of(10, 20, 30, 40));",
			]),
			line("get", [
				"IO.println(a.get(2));    // ",
				slot("impl", { array: "O(1) jump to slot", linked: "O(n) walk the chain" }),
				slot.optional("o1", output("30")),
			]),
			line("add", ["a.add(50);               // O(1)", slot("impl", { array: " amortized", linked: "" })]),
			line("mid", [
				"a.add(1, 15);            // O(n) ",
				slot("impl", { array: "shift later items", linked: "walk to index" }),
			]),
			line("front", [
				"a.remove(0);             // ",
				slot("impl", { array: "O(n) shift everything", linked: "O(1) unlink head" }),
			]),
			slot.optional("print", line("print", ["IO.println(a);", slot.optional("o2", output("[15, 20, 30, 40, 50]"))])),
		),
		base: { impl: "array" },
		flow: [
			on("operations").focus.all(),
			on("stores").focus("decl").cursor("ArrayList"),
			on("index").nth(1).focus("get").slots({ o1: "shown" }).bright("O(1) jump to"),
			on("amortized").focus("add").bright("O(1) amortized"),
			on("middle").focus("mid", "front"),
			on("shifts").bright("shift later items").bright("O(n) shift everything"),
			on("chain").nth(1).slots({ impl: "linked" }).focus("decl").cursor("LinkedList").sound("whoosh"),
			on("front").nth(1).focus("front").bright("O(1) unlink head"),
			on("walk").focus("get").bright("O(n) walk the"),
			on("walks").focus("mid").bright("walk to index"),
			on("practice").slots({ impl: "array", print: "shown", o2: "shown" }).focus.all().cursor("ArrayList"),
		],
	},
})

const sets = section("set-implementations", {
	transcript: `
		Sets come in three main flavors, and the big difference is the order you get back.

		**HashSet** promises no order at all. Here apple comes first, but that's an accident of hash codes.

		**LinkedHashSet** remembers insertion order. Pear was added first, so pear prints first.

		**TreeSet** keeps items sorted, here alphabetically. Notice the duplicate apple vanished in all three.

		The costs differ too. Add, remove and contains are O of one on average for both hash based sets.
		A TreeSet is a balanced red black tree, so each of those is O of log n.
		Pay that log factor only when you actually need sorted order.
	`,
	code: {
		animation: stack(
			line("words", 'String[] words = { "pear", "apple", "fig", "kiwi", "apple" };'),
			line("decl", [
				"Set<String> set = new ",
				slot("impl", { hash: "HashSet", linked: "LinkedHashSet", tree: "TreeSet" }),
				"<>();",
			]),
			line("loop", "for (String w : words) set.add(w);"),
			line("print", [
				"IO.println(set);",
				slot.optional("o1", output("[apple, pear, kiwi, fig]")),
				slot.optional("o2", output("[pear, apple, fig, kiwi]")),
				slot.optional("o3", output("[apple, fig, kiwi, pear]")),
			]),
			slot.optional(
				"cost",
				line("cost", [
					"// add, remove, contains: ",
					slot("impl", { hash: "O(1) average", linked: "O(1) average", tree: "O(log n)" }),
				]),
			),
		),
		base: { impl: "hash" },
		flow: [
			on("flavors").focus.all(),
			on("HashSet").slots({ o1: "shown" }).focus("decl", "print").cursor("HashSet"),
			on("accident").focus("print"),
			on("LinkedHashSet").slots({ impl: "linked", o1: "hidden", o2: "shown" }).cursor("LinkedHashSet").sound("whoosh"),
			on("Pear").nth(1).focus("words").cursor('"pear"'),
			on("TreeSet")
				.nth(1)
				.slots({ impl: "tree", o2: "hidden", o3: "shown" })
				.focus("decl", "print")
				.cursor("TreeSet")
				.sound("whoosh"),
			on("vanished").focus("words").bright('"apple"', { nth: 2 }),
			on("costs").slots({ impl: "hash", o3: "hidden", cost: "shown" }).focus("decl", "cost").bright("O(1) average"),
			on("balanced").slots({ impl: "tree" }).bright("O(log n)"),
			on("actually").focus.all(),
		],
	},
})

const maps = section("map-implementations", {
	transcript: `
		Maps follow the exact same pattern. In fact each hash set is really a map underneath:
		a HashSet is backed by a HashMap whose values it ignores.

		**HashMap** promises no order. **LinkedHashMap** keeps keys in insertion order. **TreeMap** keeps keys sorted.

		Here each word maps to its length. Putting apple a second time just overwrites its value, so there's still one apple key.

		For costs: put, get, remove and contains key are O of one on average in the hash maps, and O of log n in a TreeMap.
		Reach for HashMap by default, LinkedHashMap when you need to replay insertion order,
		and TreeMap when you need sorted keys, or the navigation tricks coming up next chapter.
	`,
	code: {
		animation: stack(
			line("words", 'String[] words = { "pear", "apple", "fig", "kiwi", "apple" };'),
			line("decl", [
				"Map<String, Integer> len = new ",
				slot("impl", { hash: "HashMap", linked: "LinkedHashMap", tree: "TreeMap" }),
				"<>();",
			]),
			line("loop", "for (String w : words) len.put(w, w.length());"),
			line("print", [
				"IO.println(len);",
				slot.optional("o1", output("{apple=5, pear=4, kiwi=4, fig=3}")),
				slot.optional("o2", output("{pear=4, apple=5, fig=3, kiwi=4}")),
				slot.optional("o3", output("{apple=5, fig=3, kiwi=4, pear=4}")),
			]),
			slot.optional(
				"cost",
				line("cost", [
					"// put, get, remove, containsKey: ",
					slot("impl", { hash: "O(1) average", linked: "O(1) average", tree: "O(log n)" }),
				]),
			),
		),
		base: { impl: "hash" },
		flow: [
			on("pattern").focus.all(),
			on("backed").cursor("HashMap"),
			on("HashMap").nth(2).slots({ o1: "shown" }).focus("decl", "print"),
			on("LinkedHashMap")
				.nth(1)
				.slots({ impl: "linked", o1: "hidden", o2: "shown" })
				.cursor("LinkedHashMap")
				.sound("whoosh"),
			on("TreeMap").nth(1).slots({ impl: "tree", o2: "hidden", o3: "shown" }).cursor("TreeMap").sound("whoosh"),
			on("length").focus("loop").bright("w.length()"),
			on("overwrites").focus("words").bright('"apple"', { nth: 2 }),
			on("costs").slots({ impl: "hash", o3: "hidden", cost: "shown" }).focus("decl", "cost").bright("O(1) average"),
			on("TreeMap").nth(2).slots({ impl: "tree" }).bright("O(log n)"),
			on("default").slots({ impl: "hash" }).cursor("HashMap"),
			on("navigation").slots({ impl: "tree" }).cursor("TreeMap"),
		],
	},
})

const keys = section("good-keys", {
	transcript: `
		Hash based collections find a key with two methods. \`hashCode\` picks the bucket, and \`equals\` confirms the match.
		If those don't compare by value, lookups quietly fail.

		A **record** gets both for free, built from its components. So a fresh Cell with the same row and column is found.
		That makes records perfect for grid coordinates in a visited set.

		A plain class inherits identity checks from Object. Two cells with the same numbers count as different objects, so contains says false.
		Arrays have the same problem, so never use an int array as a key. A record, a List or a string all work.

		One more trap: never mutate a key after you insert it. Here the list key grows to three items, so its hash code changes.
		The set still files it under the old hash, and now even the very same object can't be found.
	`,
	code: {
		animation: stack(
			line("kind", [
				slot("kind", {
					rec: "record Cell(int r, int c) {}",
					cls: "class Cell { int r, c; Cell(int r, int c) { this.r = r; this.c = c; } }",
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
					line("grow", "key.add(3);    // hash code changes"),
					line("p2", ["IO.println(keys.contains(key));", slot.optional("o3", output("false"))]),
				),
			),
		),
		base: { kind: "rec" },
		flow: [
			on("bucket").focus("seen", "add", "has"),
			on("record").nth(1).focus("kind").cursor("record"),
			on("fresh").slots({ o1: "shown" }).focus("has").bright("new Cell(1, 2)", { nth: 2 }).sound("success"),
			on("coordinates").focus.all(),
			on("plain").slots({ kind: "cls", o1: "hidden" }).focus("kind").cursor("class").sound("whoosh"),
			on("false").nth(1).slots({ o2: "shown" }).focus("has").sound("sad"),
			on("mutate")
				.slots({ kind: "rec", o2: "hidden", mut: "shown" })
				.focus("key", "keys", "put")
				.cursor("keys.add(key)"),
			on("grows").focus("grow").cursor("key.add(3)"),
			on("found").nth(2).slots({ o3: "shown" }).focus("p2").sound("doom"),
		],
	},
})

const cheatSheet = section("cheat-sheet", {
	transcript: `
		Here's this whole chapter on one screen. Each row is a structure, and each column is an operation.

		ArrayList gives O of one get by index, but contains has to scan, so it's O of n.

		The hash structures give O of one on average for add, remove and contains.
		Their worst case is worse, but with decent hash codes you'll rarely see it.

		Tree structures pay O of log n for everything, and in return they keep keys sorted.

		The ArrayDeque and PriorityQueue rows are a preview. Both are coming up in the next chapter.

		A star means amortized, and a tilde means average. Keep this table handy while you practice.
	`,
	code: {
		animation: stack(
			line("head", "//                add       remove(x)  contains   get(i)"),
			line("al", "// ArrayList      O(1)*     O(n)       O(n)       O(1)"),
			line("ll", "// LinkedList     O(1)      O(n)       O(n)       O(n)"),
			line("hs", "// HashSet/Map    O(1)~     O(1)~      O(1)~      -"),
			line("lh", "// LinkedHash*    O(1)~     O(1)~      O(1)~      -"),
			line("ts", "// TreeSet/Map    O(log n)  O(log n)   O(log n)   -"),
			line("ad", "// ArrayDeque     O(1)*     O(n)       O(n)       -"),
			line("pq", "// PriorityQueue  O(log n)  O(n)       O(n)       -"),
			line("ends", "// ArrayDeque ends: O(1)*   PQ poll O(log n), peek O(1)"),
			line("key", "// * amortized   ~ average (worst case is worse)"),
		),
		flow: [
			on("screen").focus.all(),
			on("column").focus("head"),
			on("scan").focus("al").bright("O(1)", { nth: 2 }).bright("O(n)", { nth: 2 }),
			on("hash").nth(1).focus("hs", "lh"),
			on("worst").focus("key").bright("worst case is worse"),
			on("Tree").nth(1).focus("ts"),
			on("preview").focus("ad", "pq", "ends"),
			on("star").focus("key").bright("* amortized"),
			on("practice").focus.all(),
		],
	},
})

export default chapter(
	"collections-ii",
	"Collections in Depth",
	[
		group("collections-ii-lists-sets", "Interfaces, Lists and Sets", [family, lists, sets]),
		group("collections-ii-maps-keys", "Maps, Keys and Costs", [maps, keys, cheatSheet]),
	],
	{ description: "The collection interfaces, which implementation to pick, ordering, keys and big-O costs", order: 80 },
)

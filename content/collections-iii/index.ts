import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const counting = section("counting", {
	transcript: `
		Anagrams, majority element, first unique character: they all start by counting. Let's count banana.

		The classic line uses \`getOrDefault\`: read the count, or zero if the letter is new, add one, and put it back.

		\`merge\` does the same in one call. If the key is absent, it stores the one. Otherwise it adds with Integer sum.

		To read the results, loop over the \`entrySet\`. Each entry carries its key and value, so there's no second lookup.
		Here, a and n repeat.
	`,
	code: {
		animation: stack(
			line("decl", "Map<Character, Integer> freq = new HashMap<>();"),
			line("for", 'for (char ch : "banana".toCharArray())'),
			line("body", [
				"    ",
				slot("style", {
					god: "freq.put(ch, freq.getOrDefault(ch, 0) + 1);",
					merge: "freq.merge(ch, 1, Integer::sum);",
				}),
			]),
			line("print", ["IO.println(freq);", slot.optional("o1", output("{a=3, b=1, n=2}"))]),
			slot.optional(
				"entries",
				stack(
					line("efor", "for (var e : freq.entrySet())"),
					line("eif", ['    if (e.getValue() > 1) IO.print(e.getKey() + " ");', slot.optional("o2", output("a n"))]),
				),
			),
		),
		base: { style: "god" },
		flow: [
			on("counting").focus("decl", "for"),
			on("banana").cursor('"banana"'),
			on("classic").focus("body").cursor("getOrDefault"),
			on("zero").bright("0"),
			on("back").cursor("freq.put").slots({ o1: "shown" }).focus("body", "print"),
			on("merge").slots({ style: "merge" }).focus("body").cursor("merge").sound("whoosh"),
			on("absent").bright("1", { nth: 1 }),
			on("sum").cursor("Integer::sum"),
			on("results").slots({ entries: "shown" }).focus("efor", "eif").cursor("entrySet"),
			on("carries").bright("e.getKey()").bright("e.getValue()"),
			on("repeat").slots({ o2: "shown" }).focus("eif").sound("success"),
		],
	},
})

const grouping = section("grouping", {
	transcript: `
		Grouping keeps a list per key instead of a count. The classic case is group anagrams.
		Sort each word's letters to build a key, so eat, tea and ate all land under a e t.

		\`computeIfAbsent\` makes an empty list the first time it sees a key, then returns the list, so you can add right away.

		The older way, \`putIfAbsent\` followed by get, builds a throwaway ArrayList on every pass and looks the key up twice.
	`,
	code: {
		animation: stack(
			line("words", 'String[] words = { "eat", "tea", "tan", "ate", "nat" };'),
			line("decl", "Map<String, List<String>> groups = new HashMap<>();"),
			line("for", "for (String w : words) {"),
			line("chars", "    char[] cs = w.toCharArray();"),
			line("sort", "    Arrays.sort(cs);"),
			line("key", "    String key = new String(cs);"),
			slot("style", {
				cia: line("cia", "    groups.computeIfAbsent(key, k -> new ArrayList<>()).add(w);"),
				old: stack(
					line("pia", "    groups.putIfAbsent(key, new ArrayList<>());"),
					line("get", "    groups.get(key).add(w);"),
				),
			}),
			line("close", "}"),
			line("print", ["IO.println(groups);", slot.optional("o1", output("{aet=[eat, tea, ate], ant=[tan, nat]}"))]),
		),
		base: { style: "cia" },
		flow: [
			on("Grouping").focus("decl").bright("List<String>"),
			on("anagrams").focus("words"),
			on("Sort").focus("chars", "sort", "key").cursor("Arrays.sort"),
			on("land").focus("words").bright('"eat"').bright('"tea"').bright('"ate"'),
			on("computeIfAbsent").focus("cia").cursor("computeIfAbsent"),
			on("empty").bright("k -> new ArrayList<>()"),
			on("returns").cursor(".add(w)"),
			on("away").slots({ o1: "shown" }).focus("cia", "print").sound("success"),
			on("older").slots({ style: "old", o1: "hidden" }).focus("pia", "get").cursor("putIfAbsent").sound("whoosh"),
			on("throwaway").squiggle("new ArrayList<>()", { color: "yellow" }),
			on("twice").squiggle("groups.get(key)", { color: "yellow" }).sound("derp"),
		],
	},
})

const keyVsValue = section("contains-key-vs-value", {
	transcript: `
		Maps are lopsided. \`containsKey\` hashes the key and jumps straight to its bucket: O of one expected.

		\`containsValue\` can't do that. Values aren't hashed, so it scans every entry: O of n.
		Call it inside a loop, and your O of n solution quietly becomes O of n squared.

		Need fast lookups by value? Keep a second map that points the other way, from value back to key.
	`,
	code: {
		animation: stack(
			line("decl", 'var age = Map.of("Ana", 31, "Raj", 27, "Mei", 45);'),
			line("key", ['IO.println(age.containsKey("Raj"));  // O(1)', slot.optional("o1", output("true"))]),
			slot.optional(
				"val",
				line("val", ["IO.println(age.containsValue(99));  // O(n)", slot.optional("o2", output("false"))]),
			),
			slot.optional(
				"rev",
				stack(
					line("rdecl", "Map<Integer, String> byAge = new HashMap<>();"),
					line("rput", "age.forEach((name, a) -> byAge.put(a, name));"),
					line("rget", ["IO.println(byAge.containsKey(45));  // O(1)", slot.optional("o3", output("true"))]),
				),
			),
		),
		flow: [
			on("lopsided").focus("decl"),
			on("hashes").focus("key").cursor("containsKey"),
			on("straight").slots({ o1: "shown" }).sound("pop"),
			on("can't").slots({ val: "shown" }).focus("val").cursor("containsValue"),
			on("scans").slots({ o2: "shown" }).bright("O(n)"),
			on("squared").squiggle("containsValue", { color: "yellow" }).sound("derp"),
			on("second").slots({ rev: "shown" }).focus("rdecl", "rput").cursor("byAge"),
			on("back").slots({ o3: "shown" }).focus("rget").cursor("byAge.containsKey(45)").sound("success"),
		],
	},
})

const treeNav = section("tree-navigation", {
	transcript: `
		A **TreeMap** answers nearest key questions. Here the keys are reward tiers.
		\`floorKey\` gives the largest key at or below yours, so seven hundred thirty lands on five hundred.
		\`ceilingKey\` gives the smallest key at or above: one thousand.
		\`lowerKey\` and \`higherKey\` are the strict versions.

		No match returns null, so an int crashes. Use an Integer.

		\`headMap\` gives keys below a bound, \`tailMap\` from the bound up.
		All of these are O of log n, and TreeSet has the same moves.
	`,
	code: {
		animation: stack(
			line("decl", "var tier = new TreeMap<Integer, String>();"),
			line("put1", 'tier.put(0, "bronze");  tier.put(500, "silver");'),
			line("put2", 'tier.put(1000, "gold");'),
			line("floor", ["IO.println(tier.floorKey(730));", slot.optional("o1", output("500"))]),
			line("ceil", ["IO.println(tier.ceilingKey(730));", slot.optional("o2", output("1000"))]),
			line("strict", [
				'IO.println(tier.lowerKey(500) + " " + tier.higherKey(500));',
				slot.optional("o3", output("0 1000")),
			]),
			slot.optional(
				"none",
				line("none", [
					slot("box", { bad: "int", good: "Integer" }),
					" none = tier.floorKey(-5);",
					slot.optional("o4", output("NullPointerException")),
				]),
			),
			slot.optional(
				"head",
				line("head", ["IO.println(tier.headMap(500));", slot.optional("o5", output("{0=bronze}"))]),
			),
			slot.optional(
				"tail",
				line("tail", ["IO.println(tier.tailMap(500));", slot.optional("o6", output("{500=silver, 1000=gold}"))]),
			),
		),
		base: { box: "bad" },
		flow: [
			on("nearest").focus("decl").cursor("TreeMap"),
			on("tiers").focus("put1", "put2"),
			on("floorKey").focus("floor").cursor("floorKey"),
			on("hundred").nth(2).slots({ o1: "shown" }),
			on("ceilingKey").focus("ceil").cursor("ceilingKey"),
			on("thousand").slots({ o2: "shown" }),
			on("strict").slots({ o3: "shown" }).focus("strict").cursor("lowerKey").sound("pop"),
			on("match").slots({ none: "shown" }).focus("none").cursor("-5"),
			on("crashes").slots({ o4: "shown" }).squiggle("int", { color: "red" }).sound("derp"),
			on("Integer").slots({ box: "good", o4: "hidden" }).cursor("Integer none").sound("whoosh"),
			on("headMap").slots({ head: "shown", o5: "shown" }).focus("head").cursor("headMap"),
			on("tailMap").slots({ tail: "shown", o6: "shown" }).focus("tail").cursor("tailMap"),
			on("log").focus.all().sound("success"),
		],
	},
})

const deques = section("queues-and-stacks", {
	transcript: `
		For queues and stacks, use **ArrayDeque**.

		As a queue, \`offer\` joins the back, \`poll\` takes the front, and \`peek\` looks without taking.
		First in, first out: exactly what breadth first search needs.

		As a stack, \`push\`, \`pop\` and \`peek\` all work on the top. Last in, first out: perfect for matching brackets.

		On an empty queue, poll just returns null, but \`remove\` throws.
		And skip the legacy Stack class. Deque replaces it.
	`,
	code: {
		animation: stack(
			line("q", "Queue<Integer> q = new ArrayDeque<>();"),
			line("offer", "q.offer(1);  q.offer(2);  q.offer(3);"),
			line("qpoll", ['IO.println(q.poll() + " " + q.peek());', slot.optional("o1", output("1 2"))]),
			line("st", "Deque<Character> st = new ArrayDeque<>();"),
			line("push", "st.push('(');  st.push('[');"),
			line("pop", ['IO.println(st.pop() + " " + st.peek());', slot.optional("o2", output("[ ("))]),
			slot.optional(
				"empty",
				stack(
					line("e", "Queue<Integer> empty = new ArrayDeque<>();"),
					line("call", [
						"IO.println(empty.",
						slot("call", { poll: "poll", remove: "remove" }),
						"());",
						slot.optional("o3", output("null")),
						slot.optional("o4", output("NoSuchElementException")),
					]),
				),
			),
		),
		base: { call: "poll" },
		flow: [
			on("ArrayDeque").focus("q", "st").cursor("ArrayDeque"),
			on("offer").focus("offer").cursor("offer"),
			on("poll").nth(1).focus("qpoll").cursor("q.poll()"),
			on("peek").nth(1).cursor("q.peek()"),
			on("breadth").slots({ o1: "shown" }).sound("pop"),
			on("push").focus("push").cursor("push"),
			on("pop").nth(1).focus("pop").cursor("st.pop()"),
			on("brackets").slots({ o2: "shown" }).sound("pop"),
			on("empty").slots({ empty: "shown", o3: "shown" }).focus("e", "call").cursor("empty.poll()"),
			on("throws").slots({ call: "remove", o3: "hidden", o4: "shown" }).cursor("empty.remove()").sound("derp"),
			on("legacy").slots({ call: "poll", o4: "hidden", o3: "shown" }).focus("st").bright("Deque<Character>"),
		],
	},
})

const priority = section("priority-queue", {
	transcript: `
		A **PriorityQueue** serves the smallest item next, not the oldest. By default it's a min heap.
		\`offer\` and \`poll\` cost O of log n, and \`peek\` is O of one.

		Gotcha: printing it doesn't give sorted order. You see the heap's internal array: one, three, eight, five.
		Only polling comes out sorted.

		For a max heap, pass \`Comparator.reverseOrder\`. Now poll gives eight.
		Top k, merging sorted lists, Dijkstra: all heap jobs.
	`,
	code: {
		animation: stack(
			line("decl", "PriorityQueue<Integer> pq = new PriorityQueue<>();"),
			line("offer", "for (int n : new int[] { 5, 1, 8, 3 }) pq.offer(n);"),
			line("peek", ["IO.println(pq.peek());  // O(1)", slot.optional("o1", output("1"))]),
			slot.optional(
				"print",
				line("print", ["IO.println(pq);  // heap order", slot.optional("o2", output("[1, 3, 8, 5]"))]),
			),
			slot.optional(
				"drain",
				line("drain", ['while (!pq.isEmpty()) IO.print(pq.poll() + " ");', slot.optional("o3", output("1 3 5 8"))]),
			),
			slot.optional(
				"max",
				stack(
					line("mdecl", "PriorityQueue<Integer> max ="),
					line("mnew", "    new PriorityQueue<>(Comparator.reverseOrder());"),
					line("madd", "max.addAll(List.of(5, 1, 8, 3));"),
					line("mpoll", ["IO.println(max.poll());", slot.optional("o4", output("8"))]),
				),
			),
		),
		flow: [
			on("smallest").focus("decl", "offer").cursor("PriorityQueue"),
			on("min").bright("1", { nth: 1 }),
			on("offer").focus("offer").cursor("pq.offer"),
			on("peek").slots({ o1: "shown" }).focus("peek").cursor("pq.peek()"),
			on("Gotcha").slots({ print: "shown" }).focus("print"),
			on("array").slots({ o2: "shown" }).bright("heap order").sound("derp"),
			on("polling").slots({ drain: "shown", o3: "shown" }).focus("drain").cursor("pq.poll()").sound("success"),
			on("max").slots({ max: "shown" }).focus("mdecl", "mnew").cursor("Comparator.reverseOrder()"),
			on("eight").nth(2).slots({ o4: "shown" }).focus("madd", "mpoll"),
			on("Dijkstra").focus.all(),
		],
	},
})

const pitfalls = section("iteration-pitfalls", {
	transcript: `
		A for each loop runs on a hidden **Iterator**. \`hasNext\` asks if anything is left, and \`next\` hands you the item.

		Remove from the list inside that loop, and the iterator notices on its next step and throws a
		ConcurrentModificationException. The check is only best effort, so sometimes the bug slips by silently.

		The fix: remove through the iterator itself. Even simpler, \`removeIf\` does it in one line, and in O of n on an ArrayList.
	`,
	code: {
		animation: stack(
			line("decl", "List<Integer> nums = new ArrayList<>(List.of(1, 2, 3, 4));"),
			slot("style", {
				bad: stack(
					line("for", "for (int n : nums)"),
					line("rm", [
						"    if (n % 2 == 0) nums.remove(Integer.valueOf(n));",
						slot.optional("o1", output("ConcurrentModificationException")),
					]),
				),
				iter: stack(
					line("it", "Iterator<Integer> it = nums.iterator();"),
					line("while", "while (it.hasNext())"),
					line("itrm", "    if (it.next() % 2 == 0) it.remove();"),
				),
				rif: line("rif", "nums.removeIf(n -> n % 2 == 0);  // O(n)"),
			}),
			slot.optional("print", line("print", ["IO.println(nums);", slot.optional("o2", output("[1, 3]"))])),
		),
		base: { style: "bad" },
		flow: [
			on("hidden").focus("for"),
			on("hasNext").slots({ style: "iter" }).focus("while").cursor("it.hasNext()").sound("whoosh"),
			on("hands").cursor("it.next()"),
			on("Remove").nth(1).slots({ style: "bad" }).focus("for", "rm").cursor("nums.remove").sound("whoosh"),
			on("throws").slots({ o1: "shown" }).squiggle("nums.remove", { color: "red" }).sound("derp"),
			on("silently").squiggle("nums.remove", { color: "yellow" }),
			on("fix")
				.slots({ style: "iter", o1: "hidden", print: "shown", o2: "shown" })
				.focus("it", "while", "itrm")
				.cursor("it.remove()")
				.sound("whoosh"),
			on("simpler").slots({ style: "rif" }).focus("rif", "print").cursor("removeIf").sound("whoosh"),
			on("ArrayList").bright("O(n)").sound("success"),
		],
	},
})

const immutable = section("immutable-vs-unmodifiable", {
	since: { version: 10, feature: "List.copyOf", note: "List.of: Java 9. List.copyOf: Java 10" },
	transcript: `
		\`List.of\` builds a truly **immutable** list. Adding throws, and it rejects null, even in contains.

		\`Collections.unmodifiableList\` is only a read only **view**. You can't change it, but whoever holds the original can, and the view shows it.

		For a frozen snapshot, use \`List.copyOf\`. That matters in backtracking: when you save the current path as an answer,
		copy it, or the saved list keeps changing.
	`,
	code: {
		animation: stack(
			line("of", "List<Integer> fixed = List.of(1, 2, 3);"),
			slot.optional(
				"add",
				line("add", ["fixed.add(4);", slot.optional("o1", output("UnsupportedOperationException"))]),
			),
			slot.optional("nul", line("nul", ["fixed.contains(null);", slot.optional("o2", output("NullPointerException"))])),
			slot.optional(
				"view",
				stack(
					line("base", "List<Integer> base = new ArrayList<>(List.of(1, 2));"),
					line("um", "List<Integer> view = Collections.unmodifiableList(base);"),
					line("badd", "base.add(3);"),
					line("pview", ["IO.println(view);", slot.optional("o3", output("[1, 2, 3]"))]),
				),
			),
			slot.optional(
				"snap",
				stack(
					line("copy", "List<Integer> snap = List.copyOf(base);"),
					line("badd2", "base.add(4);"),
					line("psnap", ["IO.println(snap);", slot.optional("o4", output("[1, 2, 3]"))]),
				),
			),
		),
		flow: [
			on("immutable").focus("of").cursor("List.of"),
			on("Adding").slots({ add: "shown", o1: "shown" }).focus("add").sound("derp"),
			on("rejects").slots({ nul: "shown", o2: "shown" }).focus("nul").cursor("null"),
			on("view").nth(1).slots({ view: "shown" }).focus("base", "um").cursor("Collections.unmodifiableList"),
			on("whoever").focus("badd").cursor("base.add(3)"),
			on("shows").slots({ o3: "shown" }).focus("badd", "pview").sound("pop"),
			on("snapshot").slots({ snap: "shown" }).focus("copy").cursor("List.copyOf"),
			on("backtracking").slots({ o4: "shown" }).focus("badd2", "psnap").sound("success"),
		],
	},
})

const toArray = section("to-array", {
	transcript: `
		Some methods want an array, not a list. \`toArray\` with no arguments returns an Object array, which is rarely what you want.

		Pass an empty Integer array, and you get a typed Integer array back. The empty one is just a type hint.

		For a primitive int array, stream the list, map each item to an int, and finish with toArray.
		Now Arrays sort and binary search work on it directly.
	`,
	code: {
		animation: stack(
			line("list", "List<Integer> list = new ArrayList<>(List.of(3, 1, 2));"),
			line("conv", [
				slot("how", {
					obj: "Object[] a = list.toArray();",
					boxed: "Integer[] a = list.toArray(new Integer[0]);",
					prim: "int[] a = list.stream().mapToInt(i -> i).toArray();",
				}),
			]),
			slot.optional(
				"sort",
				stack(
					line("sort", "Arrays.sort(a);"),
					line("print", ["IO.println(Arrays.toString(a));", slot.optional("o1", output("[1, 2, 3]"))]),
				),
			),
		),
		base: { how: "obj" },
		flow: [
			on("methods").focus("list"),
			on("arguments").focus("conv").cursor("toArray"),
			on("Object").squiggle("Object[]", { color: "yellow" }),
			on("Pass").slots({ how: "boxed" }).cursor("new Integer[0]").sound("whoosh"),
			on("typed").bright("Integer[] a"),
			on("primitive").slots({ how: "prim" }).cursor("stream()").sound("whoosh"),
			on("map").cursor("mapToInt(i -> i)"),
			on("finish").cursor("toArray()"),
			on("directly")
				.slots({ sort: "shown", o1: "shown" })
				.focus("conv", "sort", "print")
				.cursor("Arrays.sort(a)")
				.sound("success"),
		],
	},
})

export default chapter(
	"collections-iii",
	"Maps, Queues and Iteration",
	[
		group("collections-iii-maps", "Map Power Tools", [counting, grouping, keyVsValue, treeNav]),
		group("collections-iii-queues", "Queues, Stacks and Heaps", [deques, priority]),
		group("collections-iii-safety", "Iterating, Freezing and Converting", [pitfalls, immutable, toArray]),
	],
	{
		description:
			"Counting and grouping with Map, TreeMap navigation, ArrayDeque, Queue methods, PriorityQueue, safe removal, immutability and conversions",
		order: 81,
	},
)

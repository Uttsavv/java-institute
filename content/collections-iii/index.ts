import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const counting = section("counting", {
	transcript: `
		Counting things is the bread and butter of DSA. Say you want how often each letter appears in banana.

		The classic way is \`getOrDefault\`. Look up the count, use zero if the letter is missing, add one, and put it back.

		\`merge\` does the same in one call. If the key is absent, it stores the one you passed.
		Otherwise it combines the old value with that one using Integer sum.

		To walk the result, loop over the \`entrySet\`. Each entry hands you the key and the value together,
		so you never need a second lookup. Here we print only the letters that repeat: a and n.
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
			on("bread").focus("decl", "for"),
			on("classic").focus("body").cursor("getOrDefault"),
			on("zero").bright("0"),
			on("back").cursor("freq.put").slots({ o1: "shown" }),
			on("merge").nth(1).slots({ style: "merge" }).cursor("merge").sound("whoosh"),
			on("absent").bright("1", { nth: 1 }),
			on("sum").cursor("Integer::sum"),
			on("walk").slots({ entries: "shown" }).focus("efor", "eif").cursor("entrySet"),
			on("together").bright("e.getKey()").bright("e.getValue()"),
			on("repeat").slots({ o2: "shown" }).focus("eif").sound("success"),
		],
	},
})

const grouping = section("grouping", {
	transcript: `
		Grouping is counting's big sibling. Instead of a number per key, you keep a list per key.

		Take the classic anagram problem. Sort each word's letters to build a key, so eat, tea and ate all share the key a e t.

		\`computeIfAbsent\` is the tool. If the key is missing, it calls your function to make an empty list and stores it.
		Either way it returns the list for that key, so you can add to it right away.

		The older pattern uses \`putIfAbsent\` followed by a separate get. It works, but it builds a new ArrayList on every pass,
		even when the key already exists, and it looks the key up twice.
	`,
	code: {
		animation: stack(
			line("words", 'String[] words = { "eat", "tea", "tan", "ate", "nat" };'),
			line("decl", "Map<String, List<String>> groups = new HashMap<>();"),
			line("for", "for (String w : words) {"),
			line("chars", "    char[] k = w.toCharArray();"),
			line("sort", "    Arrays.sort(k);"),
			line("key", "    String key = new String(k);"),
			slot("style", {
				cia: line("cia", "    groups.computeIfAbsent(key, x -> new ArrayList<>()).add(w);"),
				old: stack(
					line("pia", "    groups.putIfAbsent(key, new ArrayList<>());"),
					line("get", "    groups.get(key).add(w);"),
				),
			}),
			line("close", "}"),
			slot.optional(
				"print",
				line("print", ["IO.println(groups);", slot.optional("o1", output("{aet=[eat, tea, ate], ant=[tan, nat]}"))]),
			),
		),
		flow: [
			on("sibling").focus("decl").bright("List<String>"),
			on("anagram").focus("words"),
			on("Sort").focus("chars", "sort", "key").cursor("Arrays.sort"),
			on("share").cursor("key", { nth: 1 }),
			on("tool").focus("cia").cursor("computeIfAbsent"),
			on("function").bright("x -> new ArrayList<>()"),
			on("returns").cursor(".add(w)"),
			on("right").slots({ print: "shown", o1: "shown" }).focus("cia", "print").sound("success"),
			on("older").slots({ style: "old", print: "hidden" }).focus("pia", "get").cursor("putIfAbsent").sound("whoosh"),
			on("builds").squiggle("new ArrayList<>()", { color: "yellow" }),
			on("twice").squiggle("groups.get(key)", { color: "yellow" }),
		],
	},
})

const treeNav = section("tree-navigation", {
	transcript: `
		When you need the nearest key rather than an exact one, use a **TreeMap**.

		Here the keys are point thresholds for reward tiers. \`floorKey\` gives the largest key less than or equal to yours,
		so seven hundred thirty lands on five hundred. \`ceilingKey\` gives the smallest key greater than or equal, so one thousand.
		Their strict cousins, \`lowerKey\` and \`higherKey\`, skip an exact match.

		If nothing qualifies, you get null. Store the result in an Integer, not an int, or unboxing that null crashes.

		\`firstKey\` and \`lastKey\` give the extremes. \`headMap\` gives the entries strictly below a bound,
		and \`tailMap\` the entries from the bound up.

		TreeSet has the same moves, plus \`pollFirst\`, which removes and returns the smallest item.
		Every one of these is O of log n.
	`,
	code: {
		animation: stack(
			line("decl", "TreeMap<Integer, String> tier = new TreeMap<>();"),
			line("put1", 'tier.put(0, "bronze");  tier.put(500, "silver");'),
			line("put2", 'tier.put(1000, "gold");'),
			slot.optional("floor", line("floor", ["IO.println(tier.floorKey(730));", slot.optional("o1", output("500"))])),
			slot.optional("ceil", line("ceil", ["IO.println(tier.ceilingKey(730));", slot.optional("o2", output("1000"))])),
			slot.optional("none", line("none", "Integer none = tier.floorKey(-5);  // null (int would crash)")),
			slot.optional(
				"ends",
				line("ends", ['IO.println(tier.firstKey() + " " + tier.lastKey());', slot.optional("o3", output("0 1000"))]),
			),
			slot.optional(
				"head",
				line("head", ["IO.println(tier.headMap(500));", slot.optional("o4", output("{0=bronze}"))]),
			),
			slot.optional(
				"tail",
				line("tail", ["IO.println(tier.tailMap(500));", slot.optional("o5", output("{500=silver, 1000=gold}"))]),
			),
			slot.optional(
				"set",
				stack(
					line("tset", "TreeSet<Integer> free = new TreeSet<>(List.of(4, 2, 7));"),
					line("poll", ['IO.println(free.pollFirst() + " " + free);', slot.optional("o6", output("2 [4, 7]"))]),
				),
			),
		),
		flow: [
			on("nearest").focus("decl").cursor("TreeMap", { nth: 1 }),
			on("thresholds").focus("put1", "put2"),
			on("floorKey").nth(1).slots({ floor: "shown" }).focus("floor").cursor("floorKey"),
			on("hundred").nth(2).slots({ o1: "shown" }),
			on("ceilingKey").nth(1).slots({ ceil: "shown" }).focus("ceil").cursor("ceilingKey"),
			on("thousand").slots({ o2: "shown" }),
			on("qualifies").slots({ none: "shown" }).focus("none").cursor("-5"),
			on("Integer").bright("Integer none"),
			on("crashes").squiggle("int would crash", { color: "red" }),
			on("extremes").slots({ ends: "shown", o3: "shown" }).focus("ends"),
			on("headMap").nth(1).slots({ head: "shown", o4: "shown" }).focus("head").cursor("headMap"),
			on("tailMap").nth(1).slots({ tail: "shown", o5: "shown" }).focus("tail").cursor("tailMap"),
			on("moves").slots({ set: "shown" }).focus("tset"),
			on("pollFirst").nth(1).slots({ o6: "shown" }).focus("poll").cursor("pollFirst"),
			on("log").focus.all(),
		],
	},
})

const deques = section("queues-and-stacks", {
	transcript: `
		For both queues and stacks, reach for **ArrayDeque**.

		As a queue, declare it as Queue. \`offer\` adds at the back, \`poll\` removes from the front,
		and \`peek\` looks at the front without removing. First in, first out: exactly what breadth first search needs.

		As a stack, declare it as Deque and use \`push\`, \`pop\` and \`peek\`, all working on the same end.
		Last in, first out: perfect for matching brackets. All of these are O of one, amortized when adding.

		Why not the old Stack class? It extends Vector, so its methods are synchronized, which costs time for nothing,
		and it lets code reach into the middle. Its own documentation recommends Deque instead.

		One gotcha: poll on an empty deque returns null, while pop throws.
		ArrayDeque refuses null items, so that null can only mean empty.
	`,
	code: {
		animation: stack(
			line("q", "Queue<Integer> q = new ArrayDeque<>();"),
			line("offer", "q.offer(1);  q.offer(2);  q.offer(3);   // to the back"),
			line("qpoll", ['IO.println(q.poll() + " " + q.peek());', slot.optional("o1", output("1 2"))]),
			slot.optional(
				"stack",
				stack(
					line("st", "Deque<Character> st = new ArrayDeque<>();"),
					line("push", "st.push('(');  st.push('[');"),
					line("pop", ['IO.println(st.pop() + " " + st.peek());', slot.optional("o2", output("[ ("))]),
				),
			),
			slot.optional("old", line("old", "Stack<Integer> old = new Stack<>();   // legacy: avoid")),
			slot.optional(
				"empty",
				line("empty", ["IO.println(new ArrayDeque<Integer>().poll());", slot.optional("o3", output("null"))]),
			),
		),
		flow: [
			on("stacks").focus("q").cursor("ArrayDeque"),
			on("declare").nth(1).bright("Queue<Integer>"),
			on("offer").focus("offer").cursor("offer", { nth: 1 }),
			on("poll").nth(1).focus("qpoll").cursor("poll"),
			on("peek").nth(1).cursor("peek"),
			on("breadth").slots({ o1: "shown" }),
			on("declare").nth(2).slots({ stack: "shown" }).focus("st").bright("Deque<Character>"),
			on("push").focus("push").cursor("push", { nth: 1 }),
			on("brackets").slots({ o2: "shown" }).focus("pop"),
			on("Stack").nth(3).slots({ old: "shown" }).focus("old").squiggle("Stack<Integer>", { color: "yellow" }),
			on("recommends").bright("legacy: avoid"),
			on("gotcha").slots({ empty: "shown" }).focus("empty"),
			on("null").slots({ o3: "shown" }),
		],
	},
})

const priority = section("priority-queue", {
	transcript: `
		A **PriorityQueue** always hands you the smallest item first. By default it's a min heap.

		\`offer\` adds in O of log n. \`peek\` reads the smallest in O of one. \`poll\` removes the smallest in O of log n.

		Careful: printing it or looping over it does **not** give sorted order. You see the heap's internal array:
		here one, three, eight, five. Only repeated polling comes out sorted.

		For a max heap, pass \`Comparator.reverseOrder\` to the constructor. Now poll gives you the largest item, eight.
		This is the go to tool for top k problems, merging sorted lists, and Dijkstra's algorithm.
	`,
	code: {
		animation: stack(
			line("decl", "PriorityQueue<Integer> pq = new PriorityQueue<>();"),
			line("offer", "for (int n : new int[] { 5, 1, 8, 3 }) pq.offer(n);  // O(log n)"),
			slot.optional("peek", line("peek", ["IO.println(pq.peek());   // O(1)", slot.optional("o1", output("1"))])),
			slot.optional(
				"print",
				line("print", ["IO.println(pq);          // heap order!", slot.optional("o2", output("[1, 3, 8, 5]"))]),
			),
			slot.optional(
				"drain",
				line("drain", ['while (!pq.isEmpty()) IO.print(pq.poll() + " ");', slot.optional("o3", output("1 3 5 8"))]),
			),
			slot.optional(
				"max",
				stack(
					line("mdecl", "var max = new PriorityQueue<Integer>(Comparator.reverseOrder());"),
					line("madd", "max.addAll(List.of(5, 1, 8, 3));"),
					line("mpoll", ["IO.println(max.poll());", slot.optional("o4", output("8"))]),
				),
			),
		),
		flow: [
			on("smallest").nth(1).focus("decl").cursor("PriorityQueue", { nth: 1 }),
			on("offer").focus("offer").cursor("pq.offer"),
			on("peek").slots({ peek: "shown", o1: "shown" }).focus("peek"),
			on("Careful").slots({ print: "shown" }).focus("print"),
			on("array").slots({ o2: "shown" }).bright("heap order!").sound("derp"),
			on("polling").slots({ drain: "shown", o3: "shown" }).focus("drain").cursor("pq.poll()"),
			on("max").nth(1).slots({ max: "shown" }).focus("mdecl").cursor("Comparator.reverseOrder()"),
			on("largest").slots({ o4: "shown" }).focus("madd", "mpoll"),
			on("Dijkstra").focus.all(),
		],
	},
})

const pitfalls = section("iteration-pitfalls", {
	transcript: `
		Here's a crash almost every DSA learner meets once. You loop over a list with for each, and remove items inside the loop.

		A for each loop runs on a hidden iterator. When the list changes underneath it, the iterator usually notices on its next step
		and throws a **ConcurrentModificationException**. The check is only best effort, so sometimes the bug slips by silently.

		The fix is to remove through the iterator itself. Call \`next\`, then the iterator's own \`remove\`.

		Even simpler is \`removeIf\` with a condition. It's one line, and on an ArrayList it runs in O of n,
		while removing items one at a time can cost O of n squared. It works on a map's key set, values or entry set too.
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
				rif: line("rif", "nums.removeIf(n -> n % 2 == 0);   // O(n)"),
			}),
			slot.optional("print", line("print", ["IO.println(nums);", slot.optional("o2", output("[1, 3]"))])),
		),
		flow: [
			on("crash").focus("for", "rm"),
			on("remove").nth(1).cursor("nums.remove"),
			on("hidden").focus("for"),
			on("throws").slots({ o1: "shown" }).focus("rm").sound("error"),
			on("silently").squiggle("nums.remove", { color: "red" }),
			on("fix").slots({ style: "iter", o1: "hidden" }).focus("it", "while", "itrm").sound("whoosh"),
			on("next").nth(2).cursor("it.next()"),
			on("own").cursor("it.remove()").slots({ print: "shown", o2: "shown" }),
			on("simpler").slots({ style: "rif" }).focus("rif", "print").cursor("removeIf").sound("whoosh"),
			on("squared").bright("O(n)"),
			on("entry").focus.all(),
		],
	},
})

const immutable = section("immutable-vs-unmodifiable", {
	since: { version: 10, feature: "List.copyOf", note: "List.of: Java 9. List.copyOf: Java 10" },
	transcript: `
		Java has two kinds of read only list, and mixing them up causes subtle bugs.

		You know \`List.of\` builds a truly **immutable** list, so adding throws.
		It's also strict about null. Creating one with a null inside throws a NullPointerException,
		and so does even asking whether it contains null.

		\`Collections.unmodifiableList\` is different. It's a read only **view** of another list.
		You can't change anything through the view, but whoever holds the original still can, and the view shows every change.

		When you want a frozen snapshot, use \`List.copyOf\`. Later changes to the original don't reach it.
		That matters in backtracking: when you record the current path as an answer, copy it,
		or the list you saved keeps changing as the search goes on.
	`,
	code: {
		animation: stack(
			line("of", "List<Integer> fixed = List.of(1, 2, 3);"),
			slot.optional(
				"add",
				line("add", ["fixed.add(4);", slot.optional("o1", output("UnsupportedOperationException"))]),
			),
			slot.optional(
				"nul",
				line("nul", ["List.of(1, null);   fixed.contains(null);", slot.optional("o2", output("NullPointerException"))]),
			),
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
			on("kinds").focus("of"),
			on("immutable").cursor("List.of"),
			on("Adding").slots({ add: "shown", o1: "shown" }).focus("add").sound("error"),
			on("strict").slots({ nul: "shown" }).focus("nul").cursor("null"),
			on("NullPointerException").slots({ o2: "shown" }).sound("error"),
			on("asking").cursor("fixed.contains(null)"),
			on("different").slots({ view: "shown" }).focus("base", "um").cursor("Collections.unmodifiableList"),
			on("original").nth(1).focus("badd"),
			on("shows").slots({ o3: "shown" }).focus("pview").sound("derp"),
			on("snapshot").slots({ snap: "shown" }).focus("copy").cursor("List.copyOf"),
			on("reach").slots({ o4: "shown" }).focus("badd2", "psnap").sound("success"),
			on("backtracking").focus.all(),
		],
	},
})

export default chapter(
	"collections-iii",
	"Maps, Queues and Iteration",
	[
		group("collections-iii-maps", "Map Power Tools", [counting, grouping, treeNav]),
		group("collections-iii-queues", "Queues, Stacks and Heaps", [deques, priority]),
		group("collections-iii-safety", "Iterating and Freezing", [pitfalls, immutable]),
	],
	{
		description:
			"Counting and grouping with Map, TreeMap navigation, ArrayDeque, PriorityQueue, safe removal and immutability",
		order: 81,
	},
)

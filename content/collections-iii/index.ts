import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const hashsetBasics = section("hashset-basics", {
	transcript: `
		A birdwatcher keeps asking one question: have I seen this bird before? That's a job for a lookup container, the **HashSet**.

		\`add\` does more than add. It tells you whether the item was new.
		Robin: \`true\`. Crow: \`true\`. Robin again: \`false\`, already got one. That single line is your "seen it before" check.

		\`contains\` asks without adding: is the crow here? \`true\`. Then the crow flies off, so \`remove\` it.
		\`size\` says \`1\` bird left, and \`isEmpty\` says \`false\`.

		Every one of these is \`O(1)\`, however many birds you've got.
	`,
	code: {
		animation: stack(
			line("decl", "Set<String> seen = new HashSet<>();"),
			line("a1", ['IO.println(seen.add("robin"));      // O(1)', slot.optional("o1", output("true"))]),
			line("a2", ['IO.println(seen.add("crow"));       // O(1)', slot.optional("o2", output("true"))]),
			line("a3", ['IO.println(seen.add("robin"));      // O(1)', slot.optional("o3", output("false"))]),
			line("has", ['IO.println(seen.contains("crow"));  // O(1)', slot.optional("o4", output("true"))]),
			line("rm", 'seen.remove("crow");                // O(1)'),
			line("size", ["IO.println(seen.size());            // O(1)", slot.optional("o5", output("1"))]),
			line("emp", ["IO.println(seen.isEmpty());         // O(1)", slot.optional("o6", output("false"))]),
		),
		flow: [
			on("birdwatcher").focus("decl"),
			on("HashSet").cursor("HashSet"),
			on("add").nth(1).focus("a1", "a2", "a3").cursor("add"),
			on("Robin").nth(1).focus("a1"),
			on("true").nth(1).slots({ o1: "shown" }).sound("pop"),
			on("Crow").nth(1).focus("a2"),
			on("true").nth(2).slots({ o2: "shown" }).sound("pop"),
			on("again").focus("a3"),
			on("false").nth(1).slots({ o3: "shown" }).sound("pop"),
			on("single").focus("a1", "a2", "a3").bright('seen.add("robin")', { nth: 2 }),
			on("contains").focus("has").cursor("contains"),
			on("True").nth(3).slots({ o4: "shown" }).sound("pop"),
			on("flies").focus("rm").cursor("remove"),
			on("size").focus("size", "emp").cursor("size"),
			on("left").slots({ o5: "shown" }).sound("pop"),
			on("isEmpty").cursor("isEmpty"),
			on("false").nth(2).slots({ o6: "shown" }).sound("pop"),
			on("Every").focus.all().sound("success"),
		],
	},
})

const mapBasics = section("map-basics", {
	transcript: `
		A phone book: you know a name, and you want the number.
		That's a **Map**, another lookup container.
		The name is the **key**, and the number is the **value**.

		\`put\` stores Mia with \`204\`, and Leo with \`317\`. \`get("Mia")\` hands back \`204\`.
		Ask for Zed, who never gave you his number, and you get \`null\`. Rude, but no crash.

		\`containsKey\` checks whether Leo is in there: \`true\`. \`remove\` deletes Leo, so \`size\` drops to \`1\`.

		All of these are \`O(1)\`, just like a HashSet.
	`,
	code: {
		animation: stack(
			line("decl", "Map<String, Integer> phone = new HashMap<>();"),
			line("p1", 'phone.put("Mia", 204);                 // O(1)'),
			line("p2", 'phone.put("Leo", 317);'),
			line("g1", ['IO.println(phone.get("Mia"));          // O(1)', slot.optional("o1", output("204"))]),
			line("g2", ['IO.println(phone.get("Zed"));', slot.optional("o2", output("null"))]),
			line("ck", ['IO.println(phone.containsKey("Leo"));  // O(1)', slot.optional("o3", output("true"))]),
			line("rm", 'phone.remove("Leo");                   // O(1)'),
			line("sz", ["IO.println(phone.size());              // O(1)", slot.optional("o4", output("1"))]),
		),
		flow: [
			on("phone").focus("decl"),
			on("Map").cursor("Map"),
			on("key").nth(1).bright("String"),
			on("value").nth(1).bright("Integer"),
			on("put").focus("p1", "p2").cursor("put"),
			on("get").nth(1).focus("g1").cursor("get"),
			on("hands").slots({ o1: "shown" }).sound("pop"),
			on("Zed").focus("g2"),
			on("null").slots({ o2: "shown" }).sound("sad"),
			on("containsKey").focus("ck").cursor("containsKey"),
			on("true").slots({ o3: "shown" }).sound("pop"),
			on("remove").focus("rm", "sz").cursor("remove"),
			on("drops").slots({ o4: "shown" }).sound("pop"),
			on("HashSet").focus.all().sound("success"),
		],
	},
})

const counting = section("counting", {
	transcript: `
		Lots of puzzles start by counting. Are two words made of the same letters? Which letter shows up most?
		Let's count the letters in banana.

		For each letter, read its count so far, add 1, and put it back.
		\`getOrDefault\` handles a brand new letter: no count yet means \`0\`. The result is \`{a=3, b=1, n=2}\`.

		Java has a **shortcut** for that whole line. \`merge\` stores a \`1\` for a new letter, and otherwise adds \`1\` to what's there.
		Same answer, shorter line.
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
				"  // O(1)",
			]),
			line("print", ["IO.println(freq);", slot.optional("o1", output("{a=3, b=1, n=2}"))]),
		),
		base: { style: "god" },
		flow: [
			on("counting").focus("decl", "for"),
			on("banana").cursor('"banana"'),
			on("read").focus("body").cursor("getOrDefault"),
			on("back").cursor("freq.put"),
			on("brand").cursor("getOrDefault"),
			on("0").bright("0"),
			on("result").slots({ o1: "shown" }).focus("body", "print").sound("pop"),
			on("shortcut").slots({ style: "merge", o1: "hidden" }).focus("body").cursor("merge").sound("whoosh"),
			on("stores").bright("1"),
			on("otherwise").cursor("Integer::sum"),
			on("answer").slots({ o1: "shown" }).focus("body", "print").sound("success"),
		],
	},
})

const grouping = section("grouping", {
	transcript: `
		Counting keeps a number for each key. Sometimes you want a whole list for each key instead.
		Say you want to group words that are anagrams, made of the same letters.

		The trick is the **key**: sort each word's letters. "eat", "tea" and "ate" all become "aet", so they land in the same group.

		\`computeIfAbsent\` does the bookkeeping. The first time it sees a key, it makes an empty list.
		Then it hands you the list, so you can add the word right away.
	`,
	code: {
		animation: stack(
			line("words", 'String[] words = { "eat", "tea", "tan", "ate", "nat" };'),
			line("decl", "Map<String, List<String>> groups = new HashMap<>();"),
			line("for", "for (String w : words) {"),
			line("chars", "    char[] cs = w.toCharArray();"),
			line("sort", "    Arrays.sort(cs);"),
			line("key", "    String key = new String(cs);"),
			line("cia", "    groups.computeIfAbsent(key, k -> new ArrayList<>())"),
			line("add", "          .add(w);"),
			line("close", "}"),
			line("print", ["IO.println(groups);", slot.optional("o1", output("{aet=[eat, tea, ate], ant=[tan, nat]}"))]),
		),
		flow: [
			on("whole").focus("decl").bright("List<String>"),
			on("anagrams").focus("words"),
			on("sort").focus("chars", "sort", "key").cursor("Arrays.sort"),
			on("land").focus("words").bright('"eat"').bright('"tea"').bright('"ate"'),
			on("computeIfAbsent").focus("cia", "add").cursor("computeIfAbsent"),
			on("empty").bright("k -> new ArrayList<>()"),
			on("hands").cursor(".add(w)"),
			on("away").slots({ o1: "shown" }).focus("cia", "add", "print").sound("success"),
		],
	},
})

const looping = section("looping-maps", {
	transcript: `
		A fruit stand tracks its stock: 5 apples, 0 figs, 2 pears. At closing time, you want to walk through all of it.

		\`keySet\` gives just the keys: \`apple pear fig\`. Notice the order is scrambled. A HashMap never promises one.

		\`values\` gives just the numbers: \`5 2 0\`.

		When you need both, loop over the **entrySet**. Each entry holds one key with its value, like a name tag.
		\`getKey\` and \`getValue\` read them, so you can spot what sold out. Of course it's the figs.

		Each loop visits everything once, so it's \`O(n)\`.
	`,
	code: {
		animation: stack(
			line("decl", "Map<String, Integer> stock = new HashMap<>();"),
			line("put1", 'stock.put("apple", 5);  stock.put("fig", 0);'),
			line("put2", 'stock.put("pear", 2);'),
			line("kf", "for (String k : stock.keySet())  // O(n)"),
			line("kp", ['    IO.print(k + " ");', slot.optional("o1", output("apple pear fig"))]),
			line("vf", "for (int n : stock.values())     // O(n)"),
			line("vp", ['    IO.print(n + " ");', slot.optional("o2", output("5 2 0"))]),
			line("ef", "for (Map.Entry<String, Integer> e : stock.entrySet())"),
			line("ep", ["    if (e.getValue() == 0) IO.print(e.getKey());", slot.optional("o3", output("fig"))]),
		),
		flow: [
			on("fruit").focus("decl", "put1", "put2"),
			on("keySet").focus("kf", "kp").cursor("keySet"),
			on("Notice").slots({ o1: "shown" }).sound("pop"),
			on("scrambled").bright("HashMap"),
			on("values").focus("vf", "vp").cursor("values"),
			on("numbers").slots({ o2: "shown" }).sound("pop"),
			on("entrySet").focus("ef", "ep").cursor("entrySet"),
			on("tag").bright("Map.Entry<String, Integer> e"),
			on("getKey").cursor("e.getKey()"),
			on("getValue").cursor("e.getValue()"),
			on("figs").nth(2).slots({ o3: "shown" }).sound("pop"),
			on("loop").nth(2).focus("kf", "vf", "ef").bright("O(n)").bright("O(n)", { nth: 2 }).sound("success"),
		],
	},
})

const sortedSetsMaps = section("sorted-sets-and-maps", {
	transcript: `
		A HashSet is quick but messy. Sometimes you want your items sorted, like a leaderboard.

		A **TreeSet** keeps them in order all the time. Add \`70\`, \`95\` and \`40\`, and it prints \`[40, 70, 95]\`.
		\`first\` gives the lowest, and \`last\` gives the highest.

		The price is a little speed. Each add works like guessing a number from 1 to 100, where every guess halves what's left.
		Even 1,000,000 items take only about 20 steps. That's \`O(log n)\`.

		A **TreeMap** does the same for map keys: Ali comes before Zoe.
	`,
	code: {
		animation: stack(
			line("decl", "TreeSet<Integer> scores = new TreeSet<>();"),
			line("a1", "scores.add(70);                           // O(log n)"),
			line("a2", "scores.add(95);  scores.add(40);"),
			line("p", ["IO.println(scores);", slot.optional("o1", output("[40, 70, 95]"))]),
			line("f", ["IO.println(scores.first());               // O(log n)", slot.optional("o2", output("40"))]),
			line("l", ["IO.println(scores.last());                // O(log n)", slot.optional("o3", output("95"))]),
			line("md", "TreeMap<String, Integer> ages = new TreeMap<>();"),
			line("mp", 'ages.put("Zoe", 9);  ages.put("Ali", 7);  // O(log n)'),
			line("mpr", ["IO.println(ages);", slot.optional("o4", output("{Ali=7, Zoe=9}"))]),
		),
		flow: [
			on("leaderboard").focus("decl"),
			on("TreeSet").cursor("TreeSet"),
			on("Add").nth(1).focus("a1", "a2", "p"),
			on("prints").slots({ o1: "shown" }).sound("pop"),
			on("first").nth(1).focus("f").cursor("first").slots({ o2: "shown" }),
			on("last").nth(1).focus("l").cursor("last").slots({ o3: "shown" }),
			on("price").focus("a1", "a2").cursor("scores.add(70)"),
			on("halves").sound("pop"),
			on("steps")
				.focus("a1", "f", "l")
				.bright("O(log n)")
				.bright("O(log n)", { nth: 2 })
				.bright("O(log n)", { nth: 3 }),
			on("TreeMap").focus("md", "mp", "mpr").cursor("TreeMap"),
			on("Ali").slots({ o4: "shown" }).sound("success"),
		],
	},
})

const treeNav = section("tree-navigation", {
	transcript: `
		A shop gives rewards by points: bronze from \`0\`, silver from \`500\`, gold from \`1000\`.
		You have \`730\` points. Which tier are you?

		You want the highest tier that starts at or below your points. A **TreeMap** keeps its keys sorted, so it can answer that.
		\`floorKey(730)\` gives \`500\`: silver.

		\`ceilingKey\` looks the other way, for the smallest key at or above. That's \`1000\`, your next goal.

		Ask above the top tier, and there's nothing there, so you get \`null\`.
	`,
	code: {
		animation: stack(
			line("decl", "TreeMap<Integer, String> tier = new TreeMap<>();"),
			line("p1", 'tier.put(0, "bronze");'),
			line("p2", 'tier.put(500, "silver");'),
			line("p3", 'tier.put(1000, "gold");'),
			line("floor", ["IO.println(tier.floorKey(730));    // O(log n)", slot.optional("o1", output("500"))]),
			line("ceil", ["IO.println(tier.ceilingKey(730));  // O(log n)", slot.optional("o2", output("1000"))]),
			slot.optional("none", line("none", ["IO.println(tier.ceilingKey(2000));", slot.optional("o3", output("null"))])),
		),
		flow: [
			on("rewards").focus("p1", "p2", "p3"),
			on("TreeMap").focus("decl").cursor("TreeMap"),
			on("floorKey").focus("floor").cursor("floorKey"),
			on("silver").nth(2).slots({ o1: "shown" }).sound("pop"),
			on("ceilingKey").focus("ceil").cursor("ceilingKey"),
			on("goal").slots({ o2: "shown" }).sound("pop"),
			on("top").slots({ none: "shown" }).focus("none").cursor("2000"),
			on("null").slots({ o3: "shown" }).sound("sad"),
		],
	},
})

const keepingOrder = section("keeping-order", {
	transcript: `
		Print a HashSet of pear, apple, fig and apple, and the order comes out scrambled, like socks from a dryer.
		A HashSet files items by hash code, not by when they arrived.

		When arrival order matters, swap in a **LinkedHashSet**. Pear went in first, so pear comes out first.
		The second apple is still gone. It's still a set.

		Maps have the same trick. A **LinkedHashMap** remembers the order you put the keys in.

		Both stay \`O(1)\`. They just keep a little list on the side.
	`,
	code: {
		animation: stack(
			line("words", 'String[] words = { "pear", "apple", "fig", "apple" };'),
			line("sd", ["Set<String> set = new ", slot("l1", { hash: "", linked: "Linked" }), "HashSet<>();"]),
			line("sa", "for (String w : words) set.add(w);              // O(1) each"),
			line("sp", [
				"IO.println(set);",
				slot.optional("o1", output("[apple, pear, fig]")),
				slot.optional("o2", output("[pear, apple, fig]")),
			]),
			line("md", ["Map<String, Integer> len = new ", slot("l2", { hash: "", linked: "Linked" }), "HashMap<>();"]),
			line("ma", "for (String w : words) len.put(w, w.length());  // O(1) each"),
			line("mp", [
				"IO.println(len);",
				slot.optional("o3", output("{apple=5, pear=4, fig=3}")),
				slot.optional("o4", output("{pear=4, apple=5, fig=3}")),
			]),
		),
		base: { l1: "hash", l2: "hash" },
		flow: [
			on("Print").focus("words", "sd", "sa", "sp"),
			on("scrambled").slots({ o1: "shown" }).sound("pop"),
			on("files").cursor("HashSet"),
			on("LinkedHashSet").slots({ l1: "linked", o1: "hidden", o2: "shown" }).cursor("LinkedHashSet").sound("whoosh"),
			on("went").bright('"pear"'),
			on("gone").bright('"apple"', { nth: 2 }),
			on("Maps").focus("md", "ma", "mp").slots({ o3: "shown" }),
			on("LinkedHashMap").slots({ l2: "linked", o3: "hidden", o4: "shown" }).cursor("LinkedHashMap").sound("whoosh"),
			on("Both").focus("sa", "ma").bright("O(1)").bright("O(1)", { nth: 2 }).sound("success"),
		],
	},
})

const keys = section("good-keys", {
	since: { version: 16, feature: "records" },
	transcript: `
		Sets are great for remembering where you've been, like squares on a game board.
		Each square has a row and a column, so you make a small type for it.

		Make it a **record**, and a brand new \`Cell\` with the same row and column counts as the same key. So \`contains\` says \`true\`.

		Make it a plain class, and Java compares which object it is, not what's inside.
		The new \`Cell\` is a stranger, so \`contains\` says \`false\`. Records compare what's inside for free.
	`,
	code: {
		animation: stack(
			slot("kind", {
				rec: line("kind", "record Cell(int r, int c) {}"),
				cls: stack(
					line("c1", "class Cell {"),
					line("c2", "    int r, c;"),
					line("c3", "    Cell(int r, int c) { this.r = r; this.c = c; }"),
					line("c4", "}"),
				),
			}),
			line("seen", "Set<Cell> seen = new HashSet<>();"),
			line("add", "seen.add(new Cell(1, 2));"),
			line("has", [
				"IO.println(seen.contains(new Cell(1, 2)));",
				slot.optional("o1", output("true")),
				slot.optional("o2", output("false")),
			]),
		),
		base: { kind: "rec" },
		flow: [
			on("remembering").focus("seen"),
			on("square").nth(1).focus("kind"),
			on("record").nth(1).cursor("record"),
			on("brand").focus("has").bright("new Cell(1, 2)", { nth: 2 }),
			on("true").slots({ o1: "shown" }).sound("success"),
			on("plain").slots({ kind: "cls", o1: "hidden" }).focus("c1", "c2", "c3", "c4").cursor("class").sound("whoosh"),
			on("stranger").focus("has").bright("new Cell(1, 2)", { nth: 2 }),
			on("false").slots({ o2: "shown" }).sound("sad"),
			on("free").slots({ kind: "rec", o2: "hidden", o1: "shown" }).focus("kind", "has").sound("whoosh"),
		],
	},
})

const pitfalls = section("iteration-pitfalls", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Say you want to remove the even numbers from a list.
		The obvious move is a for-each loop that removes each even number as it finds it.

		Java stops you. The loop notices the list changed under its feet, and throws a \`ConcurrentModificationException\`.
		A mouthful, but it just means "you changed this while I was walking through it".

		The **fix** is a single line, and you've met it: \`removeIf\` takes a rule and removes every match, safely. \`1\` and \`3\` survive.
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
				rif: line("rif", "nums.removeIf(n -> n % 2 == 0);"),
			}),
			slot.optional("print", line("print", ["IO.println(nums);", output("[1, 3]")])),
		),
		base: { style: "bad" },
		flow: [
			on("even").nth(1).focus("decl"),
			on("obvious").focus("for", "rm").cursor("nums.remove"),
			on("throws").slots({ o1: "shown" }).squiggle("nums.remove", { color: "red" }).sound("derp"),
			on("fix").slots({ style: "rif", o1: "hidden" }).focus("rif").cursor("removeIf").sound("whoosh"),
			on("rule").bright("n -> n % 2 == 0"),
			on("survive").slots({ print: "shown" }).focus("rif", "print").sound("success"),
		],
	},
})

const immutable = section("immutable-vs-unmodifiable", {
	since: { version: 10, feature: "List.copyOf", note: "List.of: Java 9. List.copyOf: Java 10" },
	transcript: `
		Sometimes you want to hand someone a list they can't change.
		\`Collections.unmodifiableList\` does that, but it's only a read-only **view**.
		Think of a shop window: customers can't touch, but the owner can still rearrange things behind the glass.

		So when the original list gets a \`3\`, the view shows it too.

		If you want a frozen photo instead, use \`List.copyOf\`. Later changes never reach it.
		That matters when you save a list as an answer and then keep changing the original.
	`,
	code: {
		animation: stack(
			line("base", "List<Integer> base = new ArrayList<>(List.of(1, 2));"),
			line("um", "List<Integer> view = Collections.unmodifiableList(base);"),
			slot.optional("vadd", line("vadd", ["view.add(9);", output("UnsupportedOperationException")])),
			slot.optional(
				"grow",
				stack(
					line("badd", "base.add(3);"),
					line("pview", ["IO.println(view);", slot.optional("o1", output("[1, 2, 3]"))]),
				),
			),
			slot.optional(
				"snap",
				stack(
					line("copy", "List<Integer> snap = List.copyOf(base);"),
					line("badd2", "base.add(4);"),
					line("psnap", ["IO.println(snap);", slot.optional("o2", output("[1, 2, 3]"))]),
				),
			),
		),
		flow: [
			on("hand").focus("base"),
			on("read").focus("um").cursor("Collections.unmodifiableList"),
			on("touch").slots({ vadd: "shown" }).focus("vadd").sound("derp"),
			on("original").nth(1).slots({ vadd: "hidden", grow: "shown" }).focus("badd").cursor("base.add(3)"),
			on("shows").slots({ o1: "shown" }).focus("badd", "pview").sound("pop"),
			on("frozen").slots({ snap: "shown" }).focus("copy").cursor("List.copyOf"),
			on("reach").slots({ o2: "shown" }).focus("badd2", "psnap").sound("success"),
		],
	},
})

export default chapter(
	"collections-iii",
	"Sets and Maps",
	[
		group("collections-iii-basics", "Set and Map Toolbox", [hashsetBasics, mapBasics]),
		group("collections-iii-power", "Counting, Grouping and Looping", [counting, grouping, looping]),
		group("collections-iii-order", "Sorted and Ordered", [sortedSetsMaps, treeNav, keepingOrder]),
		group("collections-iii-safety", "Good Keys and Safe Changes", [keys, pitfalls, immutable]),
	],
	{
		description: "The everyday HashSet and HashMap methods, plus counting, grouping, sorted order and safe changes.",
		order: 81,
	},
)

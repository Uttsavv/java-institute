import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const hashsetBasics = section("hashset-basics", {
	transcript: `
		Have I seen this bird before? That's a job for a **HashSet**.

		\`add\` also tells you whether the item was new. Robin: \`true\`. Crow: \`true\`. Robin again: \`false\`.
		That one line is your "seen it" check.

		\`contains\` asks without adding: \`true\` for the crow. \`remove\` lets it fly off.
		\`size\` says \`1\`, and \`isEmpty\` says \`false\`.

		All of these are \`O(1)\`, however many birds you've got.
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
			on("bird").focus("decl"),
			on("HashSet").cursor("HashSet"),
			on("add").nth(1).focus("a1", "a2", "a3").cursor("add"),
			on("Robin").nth(1).focus("a1"),
			on("true").nth(1).slots({ o1: "shown" }).sound("pop"),
			on("Crow").nth(1).focus("a2"),
			on("true").nth(2).slots({ o2: "shown" }).sound("pop"),
			on("again").focus("a3"),
			on("false").nth(1).slots({ o3: "shown" }).sound("pop"),
			on("line").focus("a1", "a2", "a3").bright('seen.add("robin")', { nth: 2 }),
			on("contains").focus("has").cursor("contains"),
			on("True").nth(3).slots({ o4: "shown" }).sound("pop"),
			on("fly").focus("rm").cursor("remove"),
			on("size").focus("size", "emp").cursor("size"),
			on("says").nth(1).slots({ o5: "shown" }).sound("pop"),
			on("isEmpty").cursor("isEmpty"),
			on("false").nth(2).slots({ o6: "shown" }).sound("pop"),
			on("All").focus.all().sound("success"),
		],
	},
})

const mapBasics = section("map-basics", {
	transcript: `
		A phone book: you know a name and want the number. That's a **Map**.
		The name is the **key**, and the number is the **value**.

		\`put\` stores Mia with \`204\` and Leo with \`317\`. \`get("Mia")\` hands back \`204\`.
		Ask for Zed and you get \`null\`. Rude, but no crash.

		\`containsKey\` finds Leo: \`true\`. \`remove\` deletes him, and \`size\` drops to \`1\`.

		All \`O(1)\`, like a HashSet.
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

const hashingInside = section("hashing-inside", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		How does a HashSet jump straight to an item? Every object has a \`hashCode\`, a number made from its contents.
		For "cat" it's \`98262\`.

		Picture 16 **buckets**. \`% 16\` turns that number into a bucket: \`6\`. A lookup repeats the math and goes straight there.

		"rat" and "bat" both land in bucket \`5\`. Then \`equals\` picks the right one.

		So lookups are \`O(1)\` on average, and keys need both \`equals\` and \`hashCode\`.
	`,
	code: {
		animation: stack(
			line("h1", ['IO.println("cat".hashCode());', slot.optional("o1", output("98262"))]),
			slot.optional("b", line("b1", ['IO.println("cat".hashCode() % 16);', slot.optional("o2", output("6"))])),
			slot.optional(
				"clash",
				stack(
					line("b2", ['IO.println("rat".hashCode() % 16);', slot.optional("o3", output("5"))]),
					line("b3", ['IO.println("bat".hashCode() % 16);', slot.optional("o4", output("5"))]),
				),
			),
			slot.optional(
				"set",
				stack(
					line("sd", 'Set<String> pets = new HashSet<>(List.of("rat", "bat"));'),
					line("has", ['IO.println(pets.contains("bat"));  // O(1)', slot.optional("o5", output("true"))]),
				),
			),
		),
		flow: [
			on("jump").focus("h1"),
			on("hashCode").nth(1).cursor("hashCode"),
			on("98262").slots({ o1: "shown" }).sound("pop"),
			on("buckets").slots({ b: "shown" }).focus("b1").cursor("% 16"),
			on("6").slots({ o2: "shown" }).sound("pop"),
			on("repeats").bright("% 16"),
			on("rat").slots({ clash: "shown" }).focus("b2", "b3"),
			on("land").slots({ o3: "shown", o4: "shown" }).sound("pop"),
			on("equals").nth(1).slots({ set: "shown" }).focus("sd", "has").cursor("contains"),
			on("right").slots({ o5: "shown" }).sound("pop"),
			on("average").focus("has").bright("O(1)"),
			on("keys").focus.all().sound("success"),
		],
	},
})

const counting = section("counting", {
	transcript: `
		Many puzzles start by counting. Which letter shows up most in banana?

		For each letter, read its count, add 1, and put it back.
		\`getOrDefault\` covers a new letter: no count yet means \`0\`. The result is \`{a=3, b=1, n=2}\`.

		\`merge\` is the **shortcut**. It stores \`1\` for a new letter, and otherwise adds \`1\` to what's there.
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
			on("getOrDefault").cursor("getOrDefault"),
			on("0").bright("0"),
			on("result").slots({ o1: "shown" }).focus("body", "print").sound("pop"),
			on("merge").slots({ style: "merge", o1: "hidden" }).focus("body").cursor("merge").sound("whoosh"),
			on("stores").bright("1"),
			on("otherwise").cursor("Integer::sum"),
			on("answer").slots({ o1: "shown" }).focus("body", "print").sound("success"),
		],
	},
})

const grouping = section("grouping", {
	transcript: `
		Counting keeps a number per key. Sometimes you want a whole list per key, like grouping anagrams: words made of the same letters.

		The trick is the **key**: sort each word's letters. "eat", "tea" and "ate" all become "aet", so they share a group.

		\`computeIfAbsent\` makes an empty list the first time it sees a key, then hands you that list to add to.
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
			on("share").focus("words").bright('"eat"').bright('"tea"').bright('"ate"'),
			on("computeIfAbsent").focus("cia", "add").cursor("computeIfAbsent"),
			on("empty").bright("k -> new ArrayList<>()"),
			on("hands").cursor(".add(w)"),
			on("add").slots({ o1: "shown" }).focus("cia", "add", "print").sound("success"),
		],
	},
})

const looping = section("looping-maps", {
	transcript: `
		A fruit stand has 5 apples, 0 figs and 2 pears. At closing time, you walk through it all.

		\`keySet\` gives the keys: \`apple pear fig\`. The order is scrambled, because a HashMap never promises one.
		\`values\` gives the numbers: \`5 2 0\`.

		For both, loop over \`entrySet\`. Each **entry** holds a key with its value, so you can spot what sold out. Of course it's the figs.

		Each loop is \`O(n)\`.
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
			on("keys").nth(2).slots({ o1: "shown" }).sound("pop"),
			on("scrambled").bright("HashMap"),
			on("values").focus("vf", "vp").cursor("values"),
			on("numbers").slots({ o2: "shown" }).sound("pop"),
			on("entrySet").focus("ef", "ep").cursor("entrySet"),
			on("entry").nth(2).bright("Map.Entry<String, Integer> e"),
			on("spot").cursor("e.getValue()"),
			on("figs").nth(2).slots({ o3: "shown" }).sound("pop"),
			on("loop").nth(2).focus("kf", "vf", "ef").bright("O(n)").bright("O(n)", { nth: 2 }).sound("success"),
		],
	},
})

const sortedSetsMaps = section("sorted-sets-and-maps", {
	transcript: `
		A HashSet is quick but messy. For a leaderboard, you want order.

		A **TreeSet** stays sorted. Add \`70\`, \`95\` and \`40\`, and it prints \`[40, 70, 95]\`.
		\`first\` gives the lowest, and \`last\` the highest.

		The price is \`O(log n)\` per add, like guessing a number by halving the range each time.
		1,000,000 items take about 20 steps.

		A **TreeMap** does the same for map keys: Ali before Zoe.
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
			on("halving").sound("pop"),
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
		Reward tiers start at \`0\` for bronze, \`500\` for silver and \`1000\` for gold. You have \`730\` points. Which tier are you?

		You want the highest key at or below \`730\`. A **TreeMap** keeps keys sorted, so \`floorKey(730)\` finds \`500\`: silver.

		\`ceilingKey\` looks up instead: \`1000\`, your next goal. Above the top tier there's nothing, so you get \`null\`.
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
			on("Reward").focus("p1", "p2", "p3"),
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
		Print a HashSet of pear, apple, fig and apple, and the order is scrambled, like socks from a dryer.
		It files items by hash code, not by arrival.

		When arrival order matters, use a **LinkedHashSet**. Pear went in first, so it comes out first. The second apple is still gone.

		A **LinkedHashMap** does the same for map keys. Both stay \`O(1)\`, with a little list on the side.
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
			on("LinkedHashMap")
				.focus("md", "ma", "mp")
				.slots({ l2: "linked", o4: "shown" })
				.cursor("LinkedHashMap")
				.sound("whoosh"),
			on("Both").focus("sa", "ma").bright("O(1)").bright("O(1)", { nth: 2 }).sound("success"),
		],
	},
})

const keys = section("good-keys", {
	since: { version: 16, feature: "records" },
	transcript: `
		Say you store visited board squares in a Set, as a small type with a row and a column.

		Make it a **record**, and Java writes \`equals\` and \`hashCode\` for you. A new \`Cell(1, 2)\` matches the stored one: \`true\`.

		Make it a plain class, and both compare which object it is, not what's inside. The new \`Cell\` is a stranger: \`false\`.
		Records give you both for free.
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
			on("visited").focus("seen"),
			on("square").nth(1).focus("kind"),
			on("record").nth(1).cursor("record"),
			on("matches").focus("has").bright("new Cell(1, 2)", { nth: 2 }),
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
		To remove the even numbers from a list, the obvious move is a for-each loop that removes them as it goes.

		Java stops you with a \`ConcurrentModificationException\`. It means "you changed this while I was walking through it".

		The **fix** is one line you've met: \`removeIf\` with a rule. \`1\` and \`3\` survive.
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
			on("stops").slots({ o1: "shown" }).squiggle("nums.remove", { color: "red" }).sound("derp"),
			on("fix").slots({ style: "rif", o1: "hidden" }).focus("rif").cursor("removeIf").sound("whoosh"),
			on("rule").bright("n -> n % 2 == 0"),
			on("survive").slots({ print: "shown" }).focus("rif", "print").sound("success"),
		],
	},
})

const immutable = section("immutable-vs-unmodifiable", {
	since: { version: 10, feature: "List.copyOf", note: "List.of: Java 9. List.copyOf: Java 10" },
	transcript: `
		To hand someone a list they can't change, use \`Collections.unmodifiableList\`.
		It's a read-only **view**, like a shop window: customers can't touch, but the owner can still rearrange.

		So when the original list gets a \`3\`, the view shows it too.

		For a frozen **copy**, use \`List.copyOf\`. Later changes never reach it.
		That matters when you save a list as an answer, then keep changing the original.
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
		group("collections-iii-basics", "Set and Map Toolbox", [hashsetBasics, mapBasics, hashingInside]),
		group("collections-iii-power", "Counting, Grouping and Looping", [counting, grouping, looping]),
		group("collections-iii-order", "Sorted and Ordered", [sortedSetsMaps, treeNav, keepingOrder]),
		group("collections-iii-safety", "Good Keys and Safe Changes", [keys, pitfalls, immutable]),
	],
	{
		description: "The everyday HashSet and HashMap methods, plus counting, grouping, sorted order and safe changes.",
		order: 81,
	},
)

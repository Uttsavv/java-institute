import { arr, chapter, diagram, group, kv, line, linked, on, output, section, slot, stack } from "@/lib/content"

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
			line("a1", ['IO.println(seen.add("robin"));', slot.optional("o1", output("true"))]),
			line("a2", ['IO.println(seen.add("crow"));', slot.optional("o2", output("true"))]),
			line("a3", ['IO.println(seen.add("robin"));', slot.optional("o3", output("false"))]),
			line("has", ['IO.println(seen.contains("crow"));', slot.optional("o4", output("true"))]),
			line("rm", 'seen.remove("crow");'),
			line("size", ["IO.println(seen.size());", slot.optional("o5", output("1"))]),
			line("emp", ["IO.println(seen.isEmpty());", slot.optional("o6", output("false"))]),
			slot.optional("cost", line("cost", "// every call above: O(1)")),
		),
		flow: [
			on("bird").focus("decl"),
			on("HashSet").cursor("HashSet"),
			on("also").focus("a1", "a2", "a3").cursor("add"),
			on("true").nth(1).focus("a1").slots({ o1: "shown" }).sound("pop"),
			on("true").nth(2).focus("a2").slots({ o2: "shown" }).sound("pop"),
			on("false").nth(1).focus("a3").slots({ o3: "shown" }).sound("pop"),
			on("line").bright('seen.add("robin")', { nth: 2 }),
			on("contains").focus("has").cursor("contains"),
			on("true").nth(3).slots({ o4: "shown" }).sound("pop"),
			on("remove").focus("rm").cursor("remove"),
			on("size").focus("size").slots({ o5: "shown" }).sound("pop"),
			on("isEmpty").focus("emp").slots({ o6: "shown" }).sound("pop"),
			on("All").slots({ cost: "shown" }).focus.all().sound("success"),
		],
	},
	component: diagram({ s: null }, [
		on("HashSet").state({ s: arr([], { label: "seen", indices: false }) }),
		on("true")
			.nth(1)
			.state({ s: arr(["robin"], { label: "seen", indices: false, tones: { 0: "good" } }) }),
		on("true")
			.nth(2)
			.state({ s: arr(["robin", "crow"], { label: "seen", indices: false, tones: { 1: "good" } }) }),
		on("false")
			.nth(1)
			.state({ s: arr(["robin", "crow"], { label: "seen", indices: false, tones: { 0: "bad" }, note: "already in" }) }),
		on("contains").state({ s: arr(["robin", "crow"], { label: "seen", indices: false, tones: { 1: "on" } }) }),
		on("remove").state({ s: arr(["robin", "crow"], { label: "seen", indices: false, tones: { 1: "bad" } }) }),
		on("fly").state({ s: arr(["robin"], { label: "seen", indices: false }) }),
		on("size").state({ s: arr(["robin"], { label: "seen", indices: false, note: "size 1" }) }),
	]),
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
			line("decl", "Map<String, Integer> tel = new HashMap<>();"),
			line("p1", 'tel.put("Mia", 204);'),
			line("p2", 'tel.put("Leo", 317);'),
			line("g1", ['IO.println(tel.get("Mia"));', slot.optional("o1", output("204"))]),
			line("g2", ['IO.println(tel.get("Zed"));', slot.optional("o2", output("null"))]),
			line("ck", ['IO.println(tel.containsKey("Leo"));', slot.optional("o3", output("true"))]),
			line("rm", 'tel.remove("Leo");'),
			line("sz", ["IO.println(tel.size());", slot.optional("o4", output("1"))]),
			slot.optional("cost", line("cost", "// every call above: O(1)")),
		),
		flow: [
			on("phone").focus("decl"),
			on("Map").cursor("Map"),
			on("key").nth(1).bright("String"),
			on("value").nth(1).bright("Integer"),
			on("put").focus("p1").cursor("put"),
			on("Leo").nth(1).focus("p2"),
			on("get").nth(1).focus("g1").cursor("get"),
			on("204").nth(2).slots({ o1: "shown" }).sound("pop"),
			on("Zed").focus("g2"),
			on("null").slots({ o2: "shown" }).sound("sad"),
			on("containsKey").focus("ck").cursor("containsKey"),
			on("true").slots({ o3: "shown" }).sound("pop"),
			on("deletes").focus("rm").cursor("remove"),
			on("drops").focus("sz").slots({ o4: "shown" }).sound("pop"),
			on("HashSet").slots({ cost: "shown" }).focus.all().sound("success"),
		],
	},
	component: diagram({ m: null }, [
		on("put").state({ m: kv([["Mia", 204]], { label: "tel" }) }),
		on("Leo")
			.nth(1)
			.state({
				m: kv(
					[
						["Mia", 204],
						["Leo", 317],
					],
					{ label: "tel" },
				),
			}),
		on("get")
			.nth(1)
			.state({
				m: kv(
					[
						["Mia", 204],
						["Leo", 317],
					],
					{ label: "tel", tones: { Mia: "on" } },
				),
			}),
		on("204")
			.nth(2)
			.state({
				m: kv(
					[
						["Mia", 204],
						["Leo", 317],
					],
					{ label: "tel", tones: { Mia: "good" } },
				),
			}),
		on("null").state({
			m: kv(
				[
					["Mia", 204],
					["Leo", 317],
				],
				{ label: "tel", note: "no Zed: null" },
			),
		}),
		on("containsKey").state({
			m: kv(
				[
					["Mia", 204],
					["Leo", 317],
				],
				{ label: "tel", tones: { Leo: "on" } },
			),
		}),
		on("deletes").state({
			m: kv(
				[
					["Mia", 204],
					["Leo", 317],
				],
				{ label: "tel", tones: { Leo: "bad" } },
			),
		}),
		on("drops").state({ m: kv([["Mia", 204]], { label: "tel", note: "size 1" }) }),
	]),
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
				stack(line("sd1", "Set<String> pets ="), line("sd2", '    new HashSet<>(List.of("rat", "bat"));')),
			),
			slot.optional("avg", line("avg", "// O(1) on average")),
			slot.optional("look", line("has", ['IO.println(pets.contains("bat"));', output("true")])),
		),
		flow: [
			on("jump").focus("h1"),
			on("hashCode").nth(1).cursor("hashCode"),
			on("98262").slots({ o1: "shown" }).sound("pop"),
			on("buckets").slots({ b: "shown" }).focus("b1"),
			on("% 16").cursor("% 16"),
			on("6").slots({ o2: "shown" }).sound("pop"),
			on("repeats").bright("% 16"),
			on("rat").slots({ clash: "shown" }).focus("b2", "b3"),
			on("land").slots({ o3: "shown", o4: "shown" }).sound("pop"),
			on("equals").nth(1).slots({ set: "shown" }).focus("sd1", "sd2"),
			on("right").slots({ look: "shown" }).focus("has").sound("pop"),
			on("O(1)").slots({ avg: "shown" }).focus("avg", "has"),
			on("keys").focus.all().sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("98262").state({ a: kv([["cat", 98262]], { label: "hash" }) }),
		on("buckets").state({
			b: arr([null, null, null, null, null, null, null, null], { label: "buckets", note: "… to 15" }),
		}),
		on("6").state({
			b: arr([null, null, null, null, null, null, "cat", null], {
				label: "buckets",
				note: "… to 15",
				tones: { 6: "good" },
			}),
		}),
		on("goes").state({
			b: arr([null, null, null, null, null, null, "cat", null], {
				label: "buckets",
				note: "… to 15",
				tones: { 6: "on" },
			}),
		}),
		on("rat").state({
			a: null,
			b: arr([null, null, null, null, null, null, "cat", null], { label: "buckets", note: "… to 15" }),
		}),
		on("land").state({
			b: arr([null, null, null, null, null, "rat", "cat", null], {
				label: "buckets",
				note: "… to 15",
				tones: { 5: "warn" },
			}),
			c: linked(["rat", "bat"], { label: "bucket 5" }),
		}),
		on("equals")
			.nth(1)
			.state({ c: linked(["rat", "bat"], { label: "bucket 5", tones: { 1: "pick" } }) }),
		on("right").state({ c: linked(["rat", "bat"], { label: "bucket 5", tones: { 1: "good" } }) }),
	]),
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
			line("decl", "Map<Character, Integer> freq ="),
			line("decl2", "    new HashMap<>();"),
			line("for", 'for (char ch : "banana".toCharArray()) {'),
			slot("style", {
				god: stack(line("get", "    int n = freq.getOrDefault(ch, 0);"), line("put", "    freq.put(ch, n + 1);")),
				merge: line("merge", "    freq.merge(ch, 1, Integer::sum);"),
			}),
			line("close", "}"),
			line("print", ["IO.println(freq);", slot.optional("o1", output("{a=3, b=1, n=2}"))]),
		),
		base: { style: "god" },
		flow: [
			on("counting").focus("decl", "decl2"),
			on("banana").focus("for").cursor('"banana"'),
			on("read").focus("get"),
			on("put").nth(1).focus("put"),
			on("getOrDefault").focus("get").cursor("getOrDefault"),
			on("means").bright("0"),
			on("result").slots({ o1: "shown" }).focus("print").sound("pop"),
			on("merge").slots({ style: "merge", o1: "hidden" }).focus("merge").cursor("merge").sound("whoosh"),
			on("stores").bright("1"),
			on("otherwise").cursor("Integer::sum"),
			on("answer").slots({ o1: "shown" }).focus("merge", "print").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("banana").state({ a: arr(["b", "a", "n", "a", "n", "a"], { label: "word" }) }),
		on("read").state({
			a: arr(["b", "a", "n", "a", "n", "a"], { label: "word", ptr: { ch: 0 }, tones: { 0: "on" } }),
			b: kv([], { label: "freq" }),
		}),
		on("put")
			.nth(1)
			.state({ b: kv([["b", 1]], { label: "freq", tones: { b: "good" } }) }),
		on("new")
			.nth(1)
			.state({ a: arr(["b", "a", "n", "a", "n", "a"], { label: "word", ptr: { ch: 1 }, tones: { 1: "on" } }) }),
		on("means").state({
			b: kv(
				[
					["b", 1],
					["a", 1],
				],
				{ label: "freq", tones: { a: "good" }, note: "0 + 1" },
			),
		}),
		on("result").state({
			a: arr(["b", "a", "n", "a", "n", "a"], {
				label: "word",
				tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim", 4: "dim", 5: "dim" },
			}),
			b: kv(
				[
					["a", 3],
					["b", 1],
					["n", 2],
				],
				{ label: "freq", tones: { a: "good", b: "good", n: "good" } },
			),
		}),
	]),
})

const grouping = section("grouping", {
	transcript: `
		Counting keeps a number per key. Sometimes you want a whole list per key, like grouping anagrams: words made of the same letters.

		The trick is the **key**: sort each word's letters. "eat", "tea" and "ate" all become "aet", so they share a group.

		\`computeIfAbsent\` makes an empty list the first time it sees a key, then hands you that list to add to.
	`,
	code: {
		animation: stack(
			line("words", "String[] words ="),
			line("words2", '    { "eat", "tea", "tan", "ate", "nat" };'),
			line("decl", "Map<String, List<String>> groups ="),
			line("decl2", "    new HashMap<>();"),
			line("for", "for (String w : words) {"),
			line("chars", "    char[] cs = w.toCharArray();"),
			line("sort", "    Arrays.sort(cs);"),
			line("key", "    String key = new String(cs);"),
			line("cia", "    groups.computeIfAbsent("),
			line("cia2", "        key, k -> new ArrayList<>())"),
			line("add", "        .add(w);"),
			line("close", "}"),
			line("print", "IO.println(groups);"),
			slot.optional("o1", line("out", "// {aet=[eat, tea, ate], ant=[tan, nat]}")),
		),
		flow: [
			on("whole").focus("decl", "decl2").bright("List<String>"),
			on("anagrams").focus("words", "words2"),
			on("sort").focus("chars", "sort", "key").cursor("Arrays.sort"),
			on("eat").focus("words2").bright('"eat"').bright('"tea"').bright('"ate"'),
			on("share").slots({ o1: "shown" }).focus("print", "out").sound("pop"),
			on("computeIfAbsent").focus("cia", "cia2").cursor("computeIfAbsent"),
			on("empty").bright("k -> new ArrayList<>()"),
			on("hands").focus("add").cursor(".add(w)").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("anagrams").state({ a: arr(["eat", "tea", "tan", "ate", "nat"], { label: "words" }) }),
		on("sort").state({
			a: arr(["eat", "tea", "tan", "ate", "nat"], { label: "words", tones: { 0: "on" }, note: "eat → aet" }),
		}),
		on("eat").state({
			a: arr(["eat", "tea", "tan", "ate", "nat"], { label: "words", tones: { 0: "pick", 1: "pick", 3: "pick" } }),
		}),
		on("aet").state({ b: kv([["aet", "[eat, tea, ate]"]], { label: "groups", tones: { aet: "pick" } }) }),
		on("share").state({
			a: arr(["eat", "tea", "tan", "ate", "nat"], { label: "words" }),
			b: kv(
				[
					["aet", "[eat, tea, ate]"],
					["ant", "[tan, nat]"],
				],
				{ label: "groups" },
			),
		}),
	]),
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
			line("decl", "Map<String, Integer> shop = new HashMap<>();"),
			line("put1", 'shop.put("apple", 5);'),
			line("put2", 'shop.put("fig", 0);'),
			line("put3", 'shop.put("pear", 2);'),
			line("kf", "for (String k : shop.keySet())"),
			line("kp", ['    IO.print(k + " ");', slot.optional("o1", output("apple pear fig"))]),
			line("vf", "for (int n : shop.values())"),
			line("vp", ['    IO.print(n + " ");', slot.optional("o2", output("5 2 0"))]),
			line("ef", "for (Map.Entry<String, Integer> e :"),
			line("ef2", "        shop.entrySet())"),
			line("ep", "    if (e.getValue() == 0)"),
			line("ep2", ["        IO.print(e.getKey());", slot.optional("o3", output("fig"))]),
			slot.optional("cost", line("cost", "// each loop: O(n)")),
		),
		flow: [
			on("fruit").focus("decl", "put1", "put2", "put3"),
			on("keySet").focus("kf", "kp").cursor("keySet"),
			on("apple pear fig").slots({ o1: "shown" }).sound("pop"),
			on("HashMap").bright("HashMap"),
			on("values").focus("vf", "vp").cursor("values"),
			on("5 2 0").slots({ o2: "shown" }).sound("pop"),
			on("entrySet").focus("ef", "ef2").cursor("entrySet"),
			on("with").bright("Map.Entry<String, Integer> e"),
			on("spot").focus("ep", "ep2").cursor("e.getValue()"),
			on("figs").nth(2).slots({ o3: "shown" }).sound("pop"),
			on("loop").nth(2).slots({ cost: "shown" }).focus("kf", "vf", "ef", "cost").sound("success"),
		],
	},
	component: diagram({ m: null }, [
		on("fruit").state({
			m: kv(
				[
					["apple", 5],
					["pear", 2],
					["fig", 0],
				],
				{ label: "shop" },
			),
		}),
		on("keySet").state({
			m: kv(
				[
					["apple", 5],
					["pear", 2],
					["fig", 0],
				],
				{ label: "shop", tones: { apple: "on", pear: "on", fig: "on" } },
			),
		}),
		on("values").state({
			m: kv(
				[
					["apple", 5],
					["pear", 2],
					["fig", 0],
				],
				{ label: "shop" },
			),
		}),
		on("spot").state({
			m: kv(
				[
					["apple", 5],
					["pear", 2],
					["fig", 0],
				],
				{ label: "shop", tones: { fig: "on" } },
			),
		}),
		on("figs")
			.nth(2)
			.state({
				m: kv(
					[
						["apple", 5],
						["pear", 2],
						["fig", 0],
					],
					{ label: "shop", tones: { fig: "good" }, note: "sold out" },
				),
			}),
	]),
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
			line("a1", "scores.add(70);"),
			line("a2", "scores.add(95);"),
			line("a3", "scores.add(40);"),
			line("p", ["IO.println(scores);", slot.optional("o1", output("[40, 70, 95]"))]),
			line("f", ["IO.println(scores.first());", slot.optional("o2", output("40"))]),
			line("l", ["IO.println(scores.last());", slot.optional("o3", output("95"))]),
			slot.optional("cost", line("cost", "// add, first, last: O(log n)")),
			line("md", "Map<String, Integer> ages = new TreeMap<>();"),
			line("mp1", 'ages.put("Zoe", 9);'),
			line("mp2", 'ages.put("Ali", 7);'),
			line("mpr", ["IO.println(ages);", slot.optional("o4", output("{Ali=7, Zoe=9}"))]),
		),
		flow: [
			on("leaderboard").focus("decl"),
			on("TreeSet").cursor("TreeSet"),
			on("Add").nth(1).focus("a1"),
			on("95").nth(1).focus("a2"),
			on("40").nth(1).focus("a3"),
			on("prints").focus("p").slots({ o1: "shown" }).sound("pop"),
			on("first").nth(1).focus("f").slots({ o2: "shown" }).sound("pop"),
			on("last").nth(1).focus("l").slots({ o3: "shown" }).sound("pop"),
			on("O(log n)").slots({ cost: "shown" }).focus("cost"),
			on("TreeMap").focus("md", "mp1", "mp2").cursor("TreeMap"),
			on("Ali").focus("mpr").slots({ o4: "shown" }).sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("TreeSet").state({ a: arr([], { label: "scores" }) }),
		on("70")
			.nth(1)
			.state({ a: arr([70], { label: "scores" }) }),
		on("95")
			.nth(1)
			.state({ a: arr([70, 95], { label: "scores" }) }),
		on("40")
			.nth(1)
			.state({ a: arr([40, 70, 95], { label: "scores", tones: { 0: "on" } }) }),
		on("prints").state({ a: arr([40, 70, 95], { label: "scores" }) }),
		on("first")
			.nth(1)
			.state({ a: arr([40, 70, 95], { label: "scores", tones: { 0: "good" }, note: "first" }) }),
		on("last")
			.nth(1)
			.state({ a: arr([40, 70, 95], { label: "scores", tones: { 2: "good" }, note: "last" }) }),
		on("TreeMap").state({
			a: null,
			b: kv(
				[
					["Ali", 7],
					["Zoe", 9],
				],
				{ label: "ages" },
			),
		}),
		on("Ali").state({
			b: kv(
				[
					["Ali", 7],
					["Zoe", 9],
				],
				{ label: "ages", tones: { Ali: "good" } },
			),
		}),
	]),
})

const treeNav = section("tree-navigation", {
	transcript: `
		Reward tiers start at \`0\` for bronze, \`500\` for silver and \`1000\` for gold. You have \`730\` points. Which tier are you?

		You want the highest key at or below \`730\`. A **TreeMap** keeps keys sorted, so \`floorKey(730)\` finds \`500\`: silver.

		\`ceilingKey\` looks up instead: \`1000\`, your next goal. Above the top tier there's nothing, so you get \`null\`.
	`,
	code: {
		animation: stack(
			line("decl", "TreeMap<Integer, String> tier ="),
			line("decl2", "    new TreeMap<>();"),
			line("p1", 'tier.put(0, "bronze");'),
			line("p2", 'tier.put(500, "silver");'),
			line("p3", 'tier.put(1000, "gold");'),
			line("floor", ["IO.println(tier.floorKey(730));", slot.optional("o1", output("500"))]),
			line("ceil", ["IO.println(tier.ceilingKey(730));", slot.optional("o2", output("1000"))]),
			slot.optional("none", line("none", ["IO.println(tier.ceilingKey(2000));", slot.optional("o3", output("null"))])),
		),
		flow: [
			on("bronze").focus("p1"),
			on("silver").nth(1).focus("p2"),
			on("gold").focus("p3"),
			on("TreeMap").focus("decl", "decl2").cursor("TreeMap"),
			on("floorKey").focus("floor").cursor("floorKey"),
			on("silver").nth(2).slots({ o1: "shown" }).sound("pop"),
			on("ceilingKey").focus("ceil").cursor("ceilingKey"),
			on("goal").slots({ o2: "shown" }).sound("pop"),
			on("top").slots({ none: "shown" }).focus("none"),
			on("null").slots({ o3: "shown" }).sound("sad"),
		],
	},
	component: diagram({ a: null }, [
		on("bronze").state({ a: arr([0], { label: "tier" }) }),
		on("silver")
			.nth(1)
			.state({ a: arr([0, 500], { label: "tier" }) }),
		on("gold").state({ a: arr([0, 500, 1000], { label: "tier" }) }),
		on("730")
			.nth(1)
			.state({ a: arr([0, 500, 1000], { label: "tier", note: "you: 730" }) }),
		on("finds").state({
			a: arr([0, 500, 1000], { label: "tier", note: "you: 730", ptr: { floor: 1 }, tones: { 1: "on" } }),
		}),
		on("silver")
			.nth(2)
			.state({ a: arr([0, 500, 1000], { label: "tier", note: "you: 730", ptr: { floor: 1 }, tones: { 1: "good" } }) }),
		on("ceilingKey").state({
			a: arr([0, 500, 1000], { label: "tier", note: "you: 730", ptr: { ceil: 2 }, tones: { 2: "on" } }),
		}),
		on("1000")
			.nth(2)
			.state({ a: arr([0, 500, 1000], { label: "tier", note: "you: 730", ptr: { ceil: 2 }, tones: { 2: "good" } }) }),
		on("top").state({
			a: arr([0, 500, 1000], { label: "tier", note: "ask 2000", ptr: { ceil: 3 }, ghosts: 1, tones: { 3: "bad" } }),
		}),
		on("null").state({
			a: arr([0, 500, 1000], { label: "tier", note: "null", ptr: { ceil: 3 }, ghosts: 1, tones: { 3: "bad" } }),
		}),
	]),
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
			line("words", "String[] words ="),
			line("words2", '    { "pear", "apple", "fig", "apple" };'),
			line("sd", ["Set<String> set = new ", slot("l1", { hash: "", linked: "Linked" }), "HashSet<>();"]),
			line("sa", "for (String w : words)"),
			line("sa2", "    set.add(w);"),
			line("sp", [
				"IO.println(set);",
				slot.optional("o1", output("[apple, pear, fig]")),
				slot.optional("o2", output("[pear, apple, fig]")),
			]),
			line("md", "Map<String, Integer> len ="),
			line("md2", "    new LinkedHashMap<>();"),
			line("ma", "for (String w : words)"),
			line("ma2", "    len.put(w, w.length());"),
			line("mp", ["IO.print(len);", slot.optional("o3", output("{pear=4, apple=5, fig=3}"))]),
			slot.optional("cost", line("cost", "// add and put: still O(1)")),
		),
		base: { l1: "hash" },
		flow: [
			on("Print").focus("words", "words2"),
			on("scrambled").focus("sd", "sp").slots({ o1: "shown" }).sound("pop"),
			on("files").cursor("HashSet"),
			on("LinkedHashSet").slots({ l1: "linked", o1: "hidden" }).focus("sd").cursor("LinkedHashSet").sound("whoosh"),
			on("went").focus("words2").bright('"pear"'),
			on("comes").focus("sp").slots({ o2: "shown" }).sound("pop"),
			on("second").focus("words2").bright('"apple"', { nth: 2 }),
			on("LinkedHashMap").focus("md", "md2").cursor("LinkedHashMap"),
			on("map").focus("mp").slots({ o3: "shown" }).sound("pop"),
			on("Both").slots({ cost: "shown" }).focus("cost").sound("success"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("Print").state({ a: arr(["pear", "apple", "fig", "apple"], { label: "words" }) }),
		on("scrambled").state({ b: arr(["apple", "pear", "fig"], { label: "set", indices: false, note: "hash order" }) }),
		on("LinkedHashSet").state({ b: linked(["pear", "apple", "fig"], { label: "set", note: "add order" }) }),
		on("went").state({ a: arr(["pear", "apple", "fig", "apple"], { label: "words", tones: { 0: "on" } }) }),
		on("comes").state({
			b: linked(["pear", "apple", "fig"], { label: "set", note: "add order", tones: { 0: "good" } }),
		}),
		on("second").state({ a: arr(["pear", "apple", "fig", "apple"], { label: "words", tones: { 3: "bad" } }) }),
	]),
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
					slot.optional(
						"body",
						stack(line("c2", "    int r, c;"), line("c3", "    Cell(int a, int b) { r = a; c = b; }")),
					),
					line("c4", "}"),
				),
			}),
			line("seen", "Set<Cell> seen = new HashSet<>();"),
			line("add", "seen.add(new Cell(1, 2));"),
			line("twin", "Cell twin = new Cell(1, 2);"),
			line("has", [
				"IO.println(seen.contains(twin));",
				slot.optional("o1", output("true")),
				slot.optional("o2", output("false")),
			]),
		),
		base: { kind: "rec" },
		flow: [
			on("Set").focus("seen"),
			on("type").focus("kind"),
			on("record").nth(1).cursor("record"),
			on("new").nth(1).focus("twin").bright("new Cell(1, 2)", { nth: 2 }),
			on("matches").focus("has"),
			on("true").slots({ o1: "shown" }).sound("success"),
			on("Make").nth(2).slots({ kind: "cls", o1: "hidden" }).focus("c1", "c4").sound("whoosh"),
			on("class").slots({ body: "shown" }).focus("c1", "c2", "c3", "c4"),
			on("new").nth(2).focus("twin").bright("new Cell(1, 2)", { nth: 2 }),
			on("false").focus("has").slots({ o2: "shown" }).sound("sad"),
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
			line("decl", "List<Integer> nums ="),
			line("decl2", "    new ArrayList<>(List.of(1, 2, 3, 4));"),
			slot("style", {
				bad: stack(
					line("for", "for (int n : nums)"),
					line("if", "    if (n % 2 == 0)"),
					line("rm", "        nums.remove(Integer.valueOf(n));"),
					slot.optional("o1", line("err", "// throws ConcurrentModificationException")),
				),
				rif: line("rif", "nums.removeIf(n -> n % 2 == 0);"),
			}),
			slot.optional("print", line("print", ["IO.println(nums);", output("[1, 3]")])),
		),
		base: { style: "bad" },
		flow: [
			on("even").nth(1).focus("decl", "decl2"),
			on("obvious").focus("for"),
			on("removes").focus("if", "rm").cursor("nums.remove"),
			on("stops").slots({ o1: "shown" }).focus("rm", "err").squiggle("nums.remove", { color: "red" }).sound("derp"),
			on("fix").slots({ style: "rif", o1: "hidden" }).focus("rif").cursor("removeIf").sound("whoosh"),
			on("rule").bright("n -> n % 2 == 0"),
			on("survive").slots({ print: "shown" }).focus("rif", "print").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("even")
			.nth(1)
			.state({ a: arr([1, 2, 3, 4], { label: "nums" }) }),
		on("removes").state({ a: arr([1, 2, 3, 4], { label: "nums", ptr: { n: 1 }, tones: { 1: "bad" } }) }),
		on("stops").state({ a: arr([1, 3, 4], { label: "nums", ptr: { n: 1 }, note: "list changed" }) }),
		on("fix").state({ a: arr([1, 2, 3, 4], { label: "nums" }) }),
		on("rule").state({ a: arr([1, 2, 3, 4], { label: "nums", tones: { 1: "bad", 3: "bad" } }) }),
		on("survive").state({ a: arr([1, 3], { label: "nums", tones: { 0: "good", 1: "good" } }) }),
	]),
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
			line("base", "List<Integer> base ="),
			line("base2", "    new ArrayList<>(List.of(1, 2));"),
			line("um", "List<Integer> view ="),
			line("um2", "    Collections.unmodifiableList(base);"),
			slot.optional("vadd", stack(line("vadd", "view.add(9);"), line("verr", "// UnsupportedOperationException"))),
			slot.optional("grow", line("badd", "base.add(3);")),
			slot.optional("pv", line("pview", ["IO.println(view);", output("[1, 2, 3]")])),
			slot.optional("snap", line("copy", "List<Integer> snap = List.copyOf(base);")),
			slot.optional("later", line("badd2", "base.add(4);")),
			slot.optional("ps", line("psnap", ["IO.println(snap);", output("[1, 2, 3]")])),
		),
		flow: [
			on("hand").focus("base", "base2"),
			on("Collections.unmodifiableList").focus("um", "um2").cursor("Collections.unmodifiableList"),
			on("view").nth(1).bright("view"),
			on("touch").slots({ vadd: "shown" }).focus("vadd", "verr").sound("derp"),
			on("gets").slots({ vadd: "hidden", grow: "shown" }).focus("badd"),
			on("shows").slots({ pv: "shown" }).focus("pview").sound("pop"),
			on("frozen").slots({ snap: "shown" }).focus("copy").cursor("List.copyOf"),
			on("Later").slots({ later: "shown" }).focus("badd2"),
			on("reach").slots({ ps: "shown" }).focus("psnap").sound("success"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("hand").state({ a: arr([1, 2], { label: "base" }) }),
		on("Collections.unmodifiableList").state({ b: arr([1, 2], { label: "view", note: "read-only" }) }),
		on("touch").state({ b: arr([1, 2], { label: "view", note: "can't add" }) }),
		on("gets").state({
			a: arr([1, 2, 3], { label: "base", tones: { 2: "on" } }),
			b: arr([1, 2], { label: "view", note: "read-only" }),
		}),
		on("shows").state({ b: arr([1, 2, 3], { label: "view", note: "read-only", tones: { 2: "on" } }) }),
		on("frozen").state({
			a: arr([1, 2, 3], { label: "base" }),
			b: null,
			c: arr([1, 2, 3], { label: "snap", note: "a copy" }),
		}),
		on("Later").state({ a: arr([1, 2, 3, 4], { label: "base", tones: { 3: "on" } }) }),
		on("reach").state({
			c: arr([1, 2, 3], { label: "snap", note: "unchanged", tones: { 0: "good", 1: "good", 2: "good" } }),
		}),
	]),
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

import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const stringBasics = section("string-basics", {
	transcript: `
		Lots of puzzles hand you a word and ask about its pieces. Take pancake.

		\`length\` says it has \`7\` letters. \`charAt\` grabs one character by its **index**.
		Counting from \`0\`, index \`3\` is \`c\`.

		\`substring\` cuts out a slice. Indexes \`0\` to \`3\` give \`pan\`, because the end is left out.
		Leave off the end, and you get \`cake\`.

		\`indexOf\` finds where \`cake\` starts: \`3\`. \`contains\` just answers yes or no: \`true\`.

		The first two are \`O(1)\`. The others walk through the letters, so they're \`O(n)\`. Breakfast is served.
	`,
	code: {
		animation: stack(
			line("s", 'String s = "pancake";'),
			slot.optional("len", line("len", ["IO.println(s.length());         // O(1)", slot.optional("r1", output("7"))])),
			slot.optional("c", line("c", ["IO.println(s.charAt(3));        // O(1)", slot.optional("r2", output("c"))])),
			slot.optional(
				"sub",
				line("sub", ["IO.println(s.substring(0, 3));  // O(n)", slot.optional("r3", output("pan"))]),
			),
			slot.optional(
				"tail",
				line("tail", ["IO.println(s.substring(3));     // O(n)", slot.optional("r4", output("cake"))]),
			),
			slot.optional("idx", line("idx", ['IO.println(s.indexOf("cake"));  // O(n)', slot.optional("r5", output("3"))])),
			slot.optional(
				"con",
				line("con", ['IO.println(s.contains("pan")); // O(n)', slot.optional("r6", output("true"))]),
			),
		),
		flow: [
			on("pancake").focus("s"),
			on("length").slots({ len: "shown" }).focus("len").cursor("length"),
			on("7").slots({ r1: "shown" }).sound("pop"),
			on("charAt").slots({ c: "shown" }).focus("c").cursor("charAt"),
			on("3").nth(1).slots({ r2: "shown" }).sound("pop"),
			on("substring").slots({ sub: "shown" }).focus("sub").cursor("substring"),
			on("pan").nth(2).slots({ r3: "shown" }).bright("0, 3").sound("pop"),
			on("Leave").slots({ tail: "shown" }).focus("tail"),
			on("cake").nth(1).slots({ r4: "shown" }).sound("pop"),
			on("indexOf").slots({ idx: "shown" }).focus("idx").cursor("indexOf"),
			on("3").nth(3).slots({ r5: "shown" }),
			on("contains").slots({ con: "shown" }).focus("con").cursor("contains"),
			on("true").slots({ r6: "shown" }).sound("pop"),
			on("first").focus("len", "c").bright("O(1)"),
			on("others").focus("sub", "tail", "idx", "con").bright("O(n)"),
			on("Breakfast").focus.all().sound("success"),
		],
	},
})

const stringChanges = section("string-changes", {
	since: { version: 11, feature: "strip / repeat", note: "String.strip and String.repeat: Java 11" },
	transcript: `
		Someone types their name into a form, with stray spaces on both ends. Time to tidy it.

		\`strip\` cuts the spaces off the ends. \`toLowerCase\` gives \`ana smith\`.
		\`replace\` swaps every space for an underscore.

		None of these change the original. A string can **never change**, so each one hands you a brand new string.
		The raw text is still \`13\` characters long.

		Since Java 11, \`repeat\` copies a string a few times: \`hahaha\`.
		Each of these walks the whole string, so they're \`O(n)\`.
	`,
	code: {
		animation: stack(
			line("raw", 'String raw = "  Ana Smith  ";'),
			slot.optional("st", line("st", "String name = raw.strip();          // O(n)")),
			slot.optional("st", line("pn", ["IO.println(name);", slot.optional("r1", output("Ana Smith"))])),
			slot.optional(
				"lo",
				line("lo", ["IO.println(name.toLowerCase());     // O(n)", slot.optional("r2", output("ana smith"))]),
			),
			slot.optional(
				"rep",
				line("rep", ['IO.println(name.replace(" ", "_")); // O(n)', slot.optional("r3", output("Ana_Smith"))]),
			),
			slot.optional("len", line("len", ["IO.println(raw.length());", slot.optional("r4", output("13"))])),
			slot.optional(
				"rp",
				line("rp", ['IO.println("ha".repeat(3));         // O(n)', slot.optional("r5", output("hahaha"))]),
			),
		),
		flow: [
			on("spaces").focus("raw"),
			on("strip").slots({ st: "shown", r1: "shown" }).focus("st", "pn").cursor("strip"),
			on("toLowerCase").slots({ lo: "shown", r2: "shown" }).focus("lo").cursor("toLowerCase"),
			on("replace").slots({ rep: "shown", r3: "shown" }).focus("rep").cursor("replace"),
			on("original").focus("raw"),
			on("13").slots({ len: "shown", r4: "shown" }).focus("raw", "len").sound("pop"),
			on("11").slots({ rp: "shown" }).focus("rp").cursor("repeat"),
			on("hahaha").slots({ r5: "shown" }).sound("pop"),
			on("walks").focus.all().bright("O(n)"),
		],
	},
})

const split = section("split-and-join", {
	transcript: `
		Input often arrives as one long line, like a shopping list with commas between the items.

		\`split\` chops a string wherever it finds the **separator**, and gives you back an array.
		Here that's \`3\` pieces, and \`items[1]\` is \`milk\`.

		\`String.join\` does the opposite. It glues the pieces back together, with whatever you put between them.
		That gives \`eggs and milk and jam\`. A strange breakfast.

		Both walk the whole text once, so they're \`O(n)\`.
	`,
	code: {
		animation: stack(
			line("line", 'String line = "eggs,milk,jam";'),
			slot.optional("split", line("split", 'String[] items = line.split(",");         // O(n)')),
			slot.optional("len", line("len", ["IO.println(items.length);", slot.optional("o1", output("3"))])),
			slot.optional("one", line("one", ["IO.println(items[1]);", slot.optional("o2", output("milk"))])),
			slot.optional(
				"join",
				line("join", [
					'IO.println(String.join(" and ", items));  // O(n)',
					slot.optional("o3", output("eggs and milk and jam")),
				]),
			),
		),
		flow: [
			on("commas").focus("line").bright(","),
			on("chops").slots({ split: "shown" }).focus("split").cursor("split"),
			on("pieces").nth(1).slots({ len: "shown", o1: "shown" }).focus("split", "len"),
			on("milk").nth(1).slots({ one: "shown", o2: "shown" }).focus("one"),
			on("opposite").slots({ join: "shown" }).focus("join").cursor("String.join"),
			on("between").nth(2).bright('" and "'),
			on("eggs").slots({ o3: "shown" }).sound("pop"),
			on("walk").focus("split", "join").bright("O(n)"),
		],
	},
})

const stringEquality = section("string-equality", {
	transcript: `
		Here's the most famous Java bug. Two strings hold the same letters, yet \`==\` says \`false\`.

		That's because \`==\` asks whether they are the very same **object**, not whether they spell the same thing.

		Two strings typed straight into your code share one object, so it seems to work.
		But a string built while the program runs, like a substring, is a brand new object. Now \`==\` says \`false\`.

		For text, always use \`equals\`.
	`,
	code: {
		animation: stack(
			line("a", 'String a = "cake";'),
			line("b", ["String b = ", slot("src", { lit: '"cake";', sub: '"pancake".substring(3);' })]),
			line("eq", [
				"IO.println(",
				slot("cmp", { same: "a == b", equals: "a.equals(b)" }),
				");",
				slot.optional("o1", output("true")),
				slot.optional("o2", output("false")),
				slot.optional("o3", output("true")),
			]),
		),
		flow: [
			on("famous").focus("eq").cursor("=="),
			on("object").nth(1).focus("eq"),
			on("typed").slots({ o1: "shown" }).focus("a", "b", "eq"),
			on("substring").slots({ src: "sub", o1: "hidden" }).focus("b").cursor("substring"),
			on("false").nth(2).slots({ o2: "shown" }).focus("eq").squiggle("a == b", { color: "red" }).sound("derp"),
			on("always").slots({ cmp: "equals", o2: "hidden", o3: "shown" }).cursor("equals").sound("whoosh"),
		],
	},
})

const builder = section("string-builder", {
	transcript: `
		Say you want to build the string \`01234\` from the numbers \`0\` to \`4\`.

		\`+=\` looks innocent. But a string can never change, so every \`+=\` makes a brand new copy of everything so far.
		That's \`O(n)\` every time round the loop, and a long loop gets really slow.

		A \`StringBuilder\` is a string you're **allowed to change**. \`append\` adds to the end without copying, so it's \`O(1)\`.
		When you're done, \`toString\` hands you a normal string back.
	`,
	code: {
		animation: stack(
			line("decl", slot("d", { slow: 'String s = "";', fast: "StringBuilder sb = new StringBuilder();" })),
			line("loop", [
				"for (int i = 0; i < 5; i++) ",
				slot("body", { slow: "s += i;        // O(n)", fast: "sb.append(i);  // O(1)" }),
			]),
			line("p", [
				"IO.println(",
				slot("pv", { slow: "s", fast: "sb.toString()" }),
				");",
				slot.optional("o1", output("01234")),
			]),
		),
		flow: [
			on("build").nth(1).slots({ o1: "shown" }).focus.all(),
			on("innocent").focus("loop").cursor("s += i"),
			on("copy").squiggle("s += i", { color: "red" }),
			on("slow").bright("O(n)").sound("derp"),
			on("StringBuilder")
				.slots({ d: "fast", body: "fast", pv: "fast" })
				.focus("decl")
				.cursor("StringBuilder")
				.sound("whoosh"),
			on("append").focus("loop").cursor("sb.append"),
			on("toString").focus("p").cursor("toString"),
		],
	},
})

const builderEdits = section("builder-edits", {
	transcript: `
		A \`StringBuilder\` can do more than add to the end. Say you typed \`stresed\`, missing an \`s\`.

		\`insert\` slips a character in at an index. Put an \`s\` at index \`4\`, and the word is fixed.

		\`reverse\` flips the whole thing around. Stressed backwards is \`desserts\`. Coincidence? Probably not.

		\`deleteCharAt\` drops one character. Remove the last one, and you get \`dessert\`.

		These can shift the other letters along, so they're \`O(n)\`.
	`,
	code: {
		animation: stack(
			line("decl", 'StringBuilder sb = new StringBuilder("stresed");'),
			slot.optional("ins", line("ins", "sb.insert(4, 's');                 // O(n)")),
			slot.optional("ins", line("pi", ["IO.println(sb);", slot.optional("r1", output("stressed"))])),
			slot.optional("rev", line("rev", "sb.reverse();                      // O(n)")),
			slot.optional("rev", line("pr", ["IO.println(sb);", slot.optional("r2", output("desserts"))])),
			slot.optional("del", line("del", "sb.deleteCharAt(sb.length() - 1);  // O(n)")),
			slot.optional("del", line("pd", ["IO.println(sb);", slot.optional("r3", output("dessert"))])),
		),
		flow: [
			on("StringBuilder").focus("decl").cursor("StringBuilder"),
			on("missing").bright('"stresed"').sound("derp"),
			on("insert").slots({ ins: "shown" }).focus("ins").cursor("insert"),
			on("fixed").slots({ r1: "shown" }).focus("ins", "pi").sound("success"),
			on("reverse").slots({ rev: "shown" }).focus("rev").cursor("reverse"),
			on("desserts").slots({ r2: "shown" }).focus("rev", "pr").sound("pop"),
			on("deleteCharAt").slots({ del: "shown" }).focus("del").cursor("deleteCharAt"),
			on("dessert").nth(2).slots({ r3: "shown" }).focus("del", "pd").sound("pop"),
			on("shift").focus.all().bright("O(n)"),
		],
	},
})

const charArrays = section("char-arrays", {
	transcript: `
		Are listen and silent made of the same letters? Words like that are called **anagrams**.

		You can't sort a string, but you can sort an array. \`toCharArray\` copies the letters into a \`char\` array.

		\`Arrays.sort\` puts them in alphabetical order. That costs \`O(n log n)\`, a little more than one walk through the letters.

		\`new String\` turns the sorted letters back into text: \`eilnst\`.
		Both arrays match, so \`Arrays.equals\` says \`true\`. Silent was listening all along.
	`,
	code: {
		animation: stack(
			line("a", 'char[] a = "listen".toCharArray();   // O(n)'),
			line("b", 'char[] b = "silent".toCharArray();   // O(n)'),
			slot.optional("sort", line("sa", "Arrays.sort(a);                      // O(n log n)")),
			slot.optional("sort", line("sb", "Arrays.sort(b);                      // O(n log n)")),
			slot.optional(
				"ps",
				line("ps", ["IO.println(new String(a));           // O(n)", slot.optional("r1", output("eilnst"))]),
			),
			slot.optional(
				"eq",
				line("eq", ["IO.println(Arrays.equals(a, b));     // O(n)", slot.optional("r2", output("true"))]),
			),
		),
		flow: [
			on("listen").focus("a", "b"),
			on("toCharArray").focus("a", "b").cursor("toCharArray"),
			on("alphabetical").slots({ sort: "shown" }).focus("sa", "sb").cursor("Arrays.sort"),
			on("costs").bright("O(n log n)"),
			on("turns").slots({ ps: "shown" }).focus("ps").cursor("new String"),
			on("text").slots({ r1: "shown" }).sound("pop"),
			on("match").slots({ eq: "shown" }).focus("eq").cursor("Arrays.equals"),
			on("true").slots({ r2: "shown" }).sound("success"),
		],
	},
})

const characterHelpers = section("character-helpers", {
	transcript: `
		A password checker looks at one character at a time. Is it a digit? Is it a letter?

		The \`Character\` class answers both. Take the character \`'7'\`. \`isDigit\` says \`true\`. \`isLetter\` says \`false\`.
		\`isLetterOrDigit\` catches symbols. An exclamation mark is neither, so \`false\`.

		\`toUpperCase\` turns a small \`'q'\` into a capital \`'Q'\`.

		One more trick: characters are secretly **numbers**, and the digits sit next to each other.
		So \`c - '0'\` turns the character \`'7'\` into the real number \`7\`. All of these are \`O(1)\`.
	`,
	code: {
		animation: stack(
			line("c", "char c = '7';"),
			slot.optional(
				"dg",
				line("dg", ["IO.println(Character.isDigit(c));           // O(1)", slot.optional("r1", output("true"))]),
			),
			slot.optional(
				"lt",
				line("lt", ["IO.println(Character.isLetter(c));          // O(1)", slot.optional("r2", output("false"))]),
			),
			slot.optional(
				"ld",
				line("ld", ["IO.println(Character.isLetterOrDigit('!')); // O(1)", slot.optional("r3", output("false"))]),
			),
			slot.optional(
				"up",
				line("up", ["IO.println(Character.toUpperCase('q'));     // O(1)", slot.optional("r4", output("Q"))]),
			),
			slot.optional(
				"mi",
				line("mi", ["IO.println(c - '0');                        // O(1)", slot.optional("r5", output("7"))]),
			),
		),
		flow: [
			on("password").focus("c"),
			on("class").slots({ dg: "shown" }).focus("dg").cursor("Character"),
			on("7").nth(1).focus("c").bright("'7'"),
			on("isDigit").focus("dg").cursor("isDigit"),
			on("true").slots({ r1: "shown" }).sound("pop"),
			on("isLetter").slots({ lt: "shown", r2: "shown" }).focus("lt").cursor("isLetter"),
			on("isLetterOrDigit").slots({ ld: "shown" }).focus("ld").cursor("isLetterOrDigit"),
			on("neither").slots({ r3: "shown" }).sound("pop"),
			on("toUpperCase").slots({ up: "shown" }).focus("up").cursor("toUpperCase"),
			on("capital").slots({ r4: "shown" }).sound("pop"),
			on("secretly").slots({ mi: "shown" }).focus("mi").cursor("c - '0'"),
			on("real").slots({ r5: "shown" }).sound("success"),
			on("these").focus.all().bright("O(1)"),
		],
	},
})

const letterIndex = section("letter-index", {
	transcript: `
		How many times does each letter appear in banana?
		A \`HashMap\` would work, but there's a lighter trick when you only have lowercase letters.

		Make an \`int\` array with \`26\` slots, one per letter.
		Just like with digits, \`c - 'a'\` turns \`'a'\` into \`0\`, \`'b'\` into \`1\`, and so on up to \`'z'\`.

		Add \`1\` to that slot for every letter you see. That's one **pass** over the word, so \`O(n)\`.
		Banana has 3 a's, 1 b and 2 n's.
	`,
	code: {
		animation: stack(
			line("count", "int[] count = new int[26];"),
			slot.optional("loop", line("loop", 'for (char c : "banana".toCharArray())   // O(n)')),
			slot.optional("loop", line("inc", "    count[c - 'a']++;                    // O(1)")),
			slot.optional(
				"p",
				line("p", ['IO.println(count[0] + " " + count[1] + " " + count[13]);', slot.optional("o1", output("3 1 2"))]),
			),
		),
		flow: [
			on("banana").nth(1).focus("count"),
			on("26").bright("26"),
			on("Just").slots({ loop: "shown" }).focus("loop", "inc").cursor("c - 'a'"),
			on("Add").focus("inc").cursor("++"),
			on("pass").focus("loop").bright("O(n)"),
			on("Banana").nth(2).slots({ p: "shown" }).focus("p"),
			on("3").slots({ o1: "shown" }).sound("pop"),
		],
	},
})

const numberHelpers = section("number-helpers", {
	transcript: `
		Input often arrives as text, even when it's a number. Here a score comes in as the text \`"42"\`.

		\`Integer.parseInt\` turns it into a real \`int\`, so adding \`8\` gives \`50\`.
		\`String.valueOf\` goes back the other way. Now \`+ 8\` just glues an \`8\` on the end: \`428\`. Oops.

		\`Math.max\` keeps the bigger number: \`9\`. \`Math.min\` keeps the smaller: \`3\`. \`Math.abs\` drops the minus sign: \`5\`.

		\`Integer.MAX_VALUE\` is the biggest \`int\` there is. It's a great starting point when you hunt for a minimum,
		because any real number beats it.
	`,
	code: {
		animation: stack(
			line("parse", 'int score = Integer.parseInt("42");    // O(1)'),
			slot.optional("p1", line("p1", ["IO.println(score + 8);", slot.optional("r1", output("50"))])),
			slot.optional("vo", line("vo", "String text = String.valueOf(score);   // O(1)")),
			slot.optional("p2", line("p2", ["IO.println(text + 8);", slot.optional("r2", output("428"))])),
			slot.optional(
				"mx",
				line("mx", ["IO.println(Math.max(3, 9));            // O(1)", slot.optional("r3", output("9"))]),
			),
			slot.optional(
				"mn",
				line("mn", ["IO.println(Math.min(3, 9));            // O(1)", slot.optional("r4", output("3"))]),
			),
			slot.optional(
				"ab",
				line("ab", ["IO.println(Math.abs(-5));              // O(1)", slot.optional("r5", output("5"))]),
			),
			slot.optional("best", line("best", "int best = Integer.MAX_VALUE;")),
			slot.optional("pm", line("pm", ["IO.println(Math.min(best, 12));", slot.optional("r6", output("12"))])),
		),
		flow: [
			on("score").focus("parse").bright('"42"'),
			on("turns").cursor("Integer.parseInt"),
			on("50").slots({ p1: "shown", r1: "shown" }).focus("p1").sound("pop"),
			on("goes").slots({ vo: "shown" }).focus("vo").cursor("String.valueOf"),
			on("glues").slots({ p2: "shown" }).focus("vo", "p2"),
			on("428").slots({ r2: "shown" }),
			on("Oops").squiggle("text + 8", { color: "yellow" }).sound("derp"),
			on("bigger").slots({ mx: "shown", r3: "shown" }).focus("mx").cursor("Math.max"),
			on("smaller").slots({ mn: "shown", r4: "shown" }).focus("mn").cursor("Math.min"),
			on("minus").slots({ ab: "shown", r5: "shown" }).focus("ab").cursor("Math.abs"),
			on("biggest").slots({ best: "shown" }).focus("best").cursor("Integer.MAX_VALUE"),
			on("hunt").slots({ pm: "shown" }).focus("best", "pm"),
			on("beats").slots({ r6: "shown" }).sound("success"),
		],
	},
})

const comparators = section("comparators", {
	since: { version: 16, feature: "Records", note: "Records and stream.toList(): Java 16. var: Java 10" },
	transcript: `
		Sorting numbers is easy, because Java knows 2 is smaller than 5.
		But what about a list of chores? Is washing smaller than cooking? Java can't guess.

		You tell it with a **Comparator**: a small rule that decides which of two things goes first.
		\`Comparator.comparingInt\` builds that rule from a number. Here, the number is each chore's cost.
		Sort with it, and the cheapest chore comes first.

		Add \`reversed\`, and the priciest one comes first instead.
	`,
	code: {
		animation: stack(
			line("rec", "record Task(String name, int cost) {}"),
			line("list", 'var tasks = new ArrayList<>(List.of(new Task("wash", 3),'),
			line("list2", '    new Task("cook", 5), new Task("shop", 1)));'),
			slot.optional(
				"sort",
				line("sort", ["tasks.sort(Comparator.comparingInt(Task::cost)", slot.optional("rev", ".reversed()"), ");"]),
			),
			slot.optional(
				"p",
				line("p", [
					"IO.println(tasks.stream().map(Task::name).toList());",
					slot.optional("o1", output("[shop, wash, cook]")),
					slot.optional("o2", output("[cook, wash, shop]")),
				]),
			),
		),
		flow: [
			on("easy").focus("rec"),
			on("chores").focus("list", "list2"),
			on("guess").sound("derp"),
			on("rule").nth(1).slots({ sort: "shown" }).focus("sort"),
			on("builds").cursor("Comparator.comparingInt"),
			on("cost").nth(1).cursor("Task::cost"),
			on("cheapest").slots({ p: "shown", o1: "shown" }).focus("sort", "p").sound("pop"),
			on("reversed").slots({ rev: "shown", o1: "hidden", o2: "shown" }).cursor(".reversed()").sound("whoosh"),
		],
	},
})

const ties = section("comparator-ties", {
	since: { version: 16, feature: "Records", note: "Records and stream.toList(): Java 16. var: Java 10" },
	transcript: `
		What if two chores cost the same? Here, wash and dust both cost \`3\`.

		With only cost to go on, Java leaves tied items in the order they started, so wash stays ahead of dust.
		Often you want a **tiebreaker** instead, like a sports table where teams level on points are split by goals.

		\`thenComparing\` adds that second rule. Cost first, and when costs tie, sort by name.
		Now dust comes before wash.
	`,
	code: {
		animation: stack(
			line("list", 'var tasks = new ArrayList<>(List.of(new Task("wash", 3),'),
			line("list2", '    new Task("cook", 5), new Task("dust", 3)));'),
			line("sort", ["tasks.sort(Comparator.comparingInt(Task::cost)", slot("e1", { done: ");", more: "" })]),
			slot.optional("tieBy", line("then", "    .thenComparing(Task::name));")),
			line("p", [
				"IO.println(tasks.stream().map(Task::name).toList());",
				slot.optional("o1", output("[wash, dust, cook]")),
				slot.optional("o2", output("[dust, wash, cook]")),
			]),
		),
		flow: [
			on("same").focus("list", "list2").bright("3", { nth: 1 }),
			on("order").slots({ o1: "shown" }).focus("sort", "p"),
			on("tiebreaker").sound("pop"),
			on("thenComparing").slots({ e1: "more", tieBy: "shown" }).focus("sort", "then").cursor("thenComparing"),
			on("name").nth(1).cursor("Task::name", { nth: 1 }),
			on("dust").nth(3).slots({ o1: "hidden", o2: "shown" }).focus("sort", "then", "p").sound("whoosh"),
		],
	},
})

const safeCompare = section("safe-compare", {
	transcript: `
		Say you have meetings, each with a start and an end time, and you want them sorted by start.

		You can write the rule yourself as a **lambda**. It gets two meetings and returns a number.
		Negative means the first one goes first.

		A popular shortcut is to subtract the two starts. It works here.
		But an \`int\` only holds about 2 billion. With huge numbers, a subtraction can spill past that and wrap around to the wrong sign.
		Then the sort is quietly wrong.

		\`Integer.compare\` does the same job safely.
	`,
	code: {
		animation: stack(
			line("decl", "int[][] meet = { { 9, 10 }, { 7, 8 }, { 8, 9 } };"),
			line("sort", [
				"Arrays.sort(meet, (a, b) -> ",
				slot("cmp", { minus: "a[0] - b[0]", safe: "Integer.compare(a[0], b[0])" }),
				");",
			]),
			line("p", ['for (int[] m : meet) IO.print(m[0] + " ");', slot.optional("o1", output("7 8 9"))]),
			slot.optional(
				"ov",
				line("ov", ["IO.println(-2_000_000_000 - 2_000_000_000);", slot.optional("o2", output("294967296"))]),
			),
		),
		flow: [
			on("meetings").nth(1).focus("decl"),
			on("lambda").focus("sort").cursor("(a, b) ->"),
			on("Negative").bright("a[0] - b[0]"),
			on("subtract").cursor("a[0] - b[0]"),
			on("works").slots({ o1: "shown" }).focus("sort", "p").sound("pop"),
			on("huge").slots({ ov: "shown" }).focus("ov"),
			on("wrap").slots({ o2: "shown" }).sound("derp"),
			on("quietly").squiggle("a[0] - b[0]", { color: "red" }).focus("sort"),
			on("safely").slots({ cmp: "safe" }).focus("sort", "p").cursor("Integer.compare").sound("whoosh"),
		],
	},
})

export default chapter(
	"dsa-strings",
	"Strings, Chars and Numbers",
	[
		group("dsa-strings-text", "Strings", [stringBasics, stringChanges, split, stringEquality]),
		group("dsa-strings-builder", "StringBuilder", [builder, builderEdits]),
		group("dsa-strings-chars", "Chars", [charArrays, characterHelpers, letterIndex]),
		group("dsa-strings-numbers", "Numbers and Comparators", [numberHelpers, comparators, ties, safeCompare]),
	],
	{
		description: "The everyday methods for strings, characters and numbers, plus comparators for sorting your own way.",
		order: 83,
	},
)

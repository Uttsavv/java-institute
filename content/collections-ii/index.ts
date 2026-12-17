import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const family = section("interface-family", {
	transcript: `
		Every collection has to answer one question: how do you find an item again? Java gives two answers.

		A **linear container** keeps items in a line, in the order you added them.
		Roll a die 3 times, add each roll to an ArrayList, and it prints \`[3, 1, 3]\`.

		In a line, you find things by **position**. \`get(0)\` is the first roll, \`3\`, and \`get(1)\` is the second, \`1\`.
		Both rolls of \`3\` stay, because each one has its own spot. Stacks and queues are linear too.

		A **lookup container** finds an item by what it is, not where it is. Sets and maps work this way.
		Add the same rolls to a HashSet, and it prints \`[1, 3]\`. The second \`3\` is ignored, since a \`3\` is already there.

		So you don't ask "what's at position 1?" You ask "is \`3\` in here?", and \`contains(3)\` says \`true\`.
	`,
	code: {
		animation: stack(
			line("ldecl", "ArrayList<Integer> rolls = new ArrayList<>();"),
			line("ladd", "rolls.add(3);  rolls.add(1);  rolls.add(3);"),
			line("lprint", ["IO.println(rolls);", slot.optional("o1", output("[3, 1, 3]"))]),
			slot.optional("g0", line("g0", ["IO.println(rolls.get(0));", slot.optional("o2", output("3"))])),
			slot.optional("g1", line("g1", ["IO.println(rolls.get(1));", slot.optional("o3", output("1"))])),
			slot.optional(
				"set",
				stack(
					line("sdecl", "HashSet<Integer> faces = new HashSet<>();"),
					line("sadd", "faces.add(3);  faces.add(1);  faces.add(3);"),
					line("sprint", ["IO.println(faces);", slot.optional("o4", output("[1, 3]"))]),
				),
			),
			slot.optional("has", line("has", ["IO.println(faces.contains(3));", slot.optional("o5", output("true"))])),
		),
		flow: [
			on("linear").focus("ldecl").cursor("ArrayList"),
			on("ArrayList").focus("ldecl", "ladd"),
			on("prints").slots({ o1: "shown" }).focus("ladd", "lprint").sound("pop"),
			on("position").nth(1).slots({ g0: "shown", g1: "shown" }).focus("g0", "g1"),
			on("get(0)").slots({ o2: "shown" }).cursor("get(0)").sound("pop"),
			on("get(1)").slots({ o3: "shown" }).cursor("get(1)").sound("pop"),
			on("stay").focus("ladd", "lprint").bright("rolls.add(3)", { nth: 2 }),
			on("lookup").slots({ set: "shown" }).focus("sdecl").cursor("HashSet"),
			on("HashSet").focus("sdecl", "sadd"),
			on("prints").nth(2).slots({ o4: "shown" }).focus("sadd", "sprint").sound("pop"),
			on("ignored").bright("faces.add(3)", { nth: 2 }).sound("pop"),
			on("contains(3)").slots({ has: "shown", o5: "shown" }).focus("has").cursor("contains").sound("success"),
		],
	},
})

const whyInterface = section("why-interface-types", {
	transcript: `
		You'll often see the left side written as \`List<Integer>\`, not \`ArrayList<Integer>\`. Why?

		**List** says what you can do: keep items in a line, add them, get them by position.
		ArrayList is how it's done, with an array that grows as you add. In Java, a "what" like List is called an **interface**.

		Your variable only needs the what, so you're free to change the how.
		Swap \`ArrayList\` for \`LinkedList\`, a single word, and everything below still works. Same output.
	`,
	code: {
		animation: stack(
			line("decl", [
				slot("left", { concrete: "ArrayList", iface: "List" }),
				"<Integer> nums = new ",
				slot("impl", { array: "ArrayList", linked: "LinkedList" }),
				"<>();",
			]),
			line("add", "nums.add(3);  nums.add(1);"),
			line("print", ["IO.println(nums);", output("[3, 1]")]),
		),
		base: { left: "concrete", impl: "array" },
		flow: [
			on("left").slots({ left: "iface" }).focus("decl").cursor("List").sound("whoosh"),
			on("what").nth(1).bright("List"),
			on("how").nth(1).cursor("ArrayList"),
			on("interface").bright("List"),
			on("Swap").slots({ impl: "linked" }).cursor("LinkedList").sound("whoosh"),
			on("works").focus.all(),
			on("Same").focus("print").sound("success"),
		],
	},
})

const howFast = section("how-fast", {
	transcript: `
		The two families really differ when you search. Is Mei on the guest list?

		A linear container only knows positions. So \`contains\` walks the line, checking every name in turn.
		10 guests can mean 10 checks, and 10,000 guests 10,000 checks. It gets slower as the list grows.

		Programmers write that as \`O(n)\`. The \`n\` is how many items you have, and the whole thing means "the work grows along with \`n\`".

		A HashSet is a lookup container, so it files each name by what it is. It jumps straight to the right spot.
		10 guests or 10,000, it's about a single step. That's \`O(1)\`.

		Each family is fast at its own question: an ArrayList at "what's at position 2?", a set at "is Mei here?"
	`,
	code: {
		animation: stack(
			line("decl", [
				slot("t", { list: "ArrayList", set: "HashSet" }),
				"<String> guests = new ",
				slot("t2", { list: "ArrayList", set: "HashSet" }),
				"<>();",
			]),
			line("add", 'guests.add("Ana");  guests.add("Raj");  guests.add("Mei");'),
			line("has", [
				'IO.println(guests.contains("Mei"));',
				slot("cost", { none: "", n: "  // O(n)", one: "  // O(1)" }),
				slot.optional("o1", output("true")),
			]),
		),
		base: { t: "list", t2: "list", cost: "none" },
		flow: [
			on("guest").nth(1).focus("decl", "add"),
			on("contains").focus("has").cursor("contains"),
			on("checking").slots({ o1: "shown" }),
			on("slower").squiggle("contains", { color: "yellow" }).sound("alarm"),
			on("Programmers").slots({ cost: "n" }).bright("O(n)"),
			on("HashSet").slots({ t: "set", t2: "set", cost: "one" }).focus("decl", "has").cursor("HashSet").sound("whoosh"),
			on("step").bright("O(1)").sound("pop"),
			on("own").focus.all().sound("success"),
		],
	},
})

const arraylistBasics = section("arraylist-basics", {
	transcript: `
		Let's build a playlist. \`add\` puts each song on the end: Rain, then Polka, then Sunrise.
		Adding at the end is \`O(1)\`, so it stays fast even for a huge playlist.

		\`get(1)\` grabs the second song, because counting starts at \`0\`. That's Polka. Hmm.
		\`set\` swaps it for something better: Disco. The list now reads \`[Rain, Disco, Sunrise]\`.

		\`size\` counts the songs: \`3\`. \`contains\` asks if Sunrise is on there: \`true\`. \`indexOf\` tells you where: index \`2\`.
		Those last two walk the list from the start, so they're \`O(n)\`.
	`,
	code: {
		animation: stack(
			line("decl", "List<String> songs = new ArrayList<>();"),
			line("add", 'songs.add("Rain");                      // O(1)'),
			line("add2", 'songs.add("Polka");  songs.add("Sunrise");'),
			line("get", ["IO.println(songs.get(1));               // O(1)", slot.optional("o1", output("Polka"))]),
			line("set", 'songs.set(1, "Disco");                  // O(1)'),
			line("print", ["IO.println(songs);", slot.optional("o2", output("[Rain, Disco, Sunrise]"))]),
			line("size", ["IO.println(songs.size());               // O(1)", slot.optional("o3", output("3"))]),
			line("has", ['IO.println(songs.contains("Sunrise"));  // O(n)', slot.optional("o4", output("true"))]),
			line("idx", ['IO.println(songs.indexOf("Sunrise"));   // O(n)', slot.optional("o5", output("2"))]),
		),
		flow: [
			on("playlist").nth(1).focus("decl"),
			on("add").nth(1).focus("add", "add2").cursor("add"),
			on("Adding").focus("add").bright("O(1)"),
			on("get").focus("get").cursor("get"),
			on("Polka").nth(2).slots({ o1: "shown" }).sound("pop"),
			on("set").focus("set", "print").cursor("songs.set"),
			on("Disco").slots({ o2: "shown" }).sound("pop"),
			on("size").focus("size").cursor("size"),
			on("3").slots({ o3: "shown" }).sound("pop"),
			on("contains").focus("has").cursor("contains"),
			on("true").slots({ o4: "shown" }).sound("pop"),
			on("indexOf").focus("idx").cursor("indexOf"),
			on("2").slots({ o5: "shown" }).sound("pop"),
			on("walk").focus("has", "idx").bright("O(n)").bright("O(n)", { nth: 2 }).sound("success"),
		],
	},
})

const arraylistRemove = section("arraylist-remove", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Your list is \`[7, 5, 1, 9]\`, and you want to delete the number \`1\`.
		Easy: \`remove(1)\`. Except Java reads a plain int as an **index**, so it deletes index \`1\`. That's the \`5\`. Bye, \`5\`.

		To remove by value, hand it an Integer: \`Integer.valueOf(1)\`. Now the \`1\` is gone, and the \`5\` is safe.
		Either way it's \`O(n)\`, because everything after the gap shuffles left.

		\`removeIf\` takes a rule, here \`n > 6\`, and drops every match. The \`7\` and the \`9\` leave.
		\`clear\` empties the rest, and \`isEmpty\` says \`true\`.
	`,
	code: {
		animation: stack(
			line("nums", "List<Integer> nums = new ArrayList<>(List.of(7, 5, 1, 9));"),
			line("rm", [
				"nums.remove(",
				slot("call", { idx: "1", val: "Integer.valueOf(1)" }),
				");  // ",
				slot("note", { idx: "index 1!", val: "O(n)" }),
			]),
			line("p1", [
				"IO.println(nums);",
				slot.optional("o1", output("[7, 1, 9]")),
				slot.optional("o2", output("[7, 5, 9]")),
			]),
			line("rif", "nums.removeIf(n -> n > 6);   // O(n)"),
			line("p2", ["IO.println(nums);", slot.optional("o3", output("[5]"))]),
			line("clr", "nums.clear();                // O(n)"),
			line("emp", ["IO.println(nums.isEmpty());  // O(1)", slot.optional("o4", output("true"))]),
		),
		base: { call: "idx", note: "idx" },
		flow: [
			on("delete").nth(1).focus("nums"),
			on("Easy").focus("rm").cursor("remove"),
			on("plain").squiggle("remove(1)", { color: "red" }),
			on("deletes").slots({ o1: "shown" }).focus("rm", "p1").bright("index 1!"),
			on("Bye").sound("derp"),
			on("Integer")
				.nth(1)
				.slots({ call: "val", note: "val", o1: "hidden" })
				.focus("rm")
				.cursor("Integer.valueOf(1)")
				.sound("whoosh"),
			on("safe").slots({ o2: "shown" }).focus("rm", "p1").sound("success"),
			on("gap").bright("O(n)"),
			on("removeIf").focus("rif", "p2").cursor("removeIf"),
			on("rule").bright("n > 6"),
			on("leave").slots({ o3: "shown" }).sound("pop"),
			on("clear").focus("clr", "emp").cursor("clear"),
			on("true").slots({ o4: "shown" }).cursor("isEmpty").sound("success"),
		],
	},
})

const listSorting = section("list-sorting", {
	since: { version: 21, feature: "getFirst / getLast / reversed", note: "Sequenced collections. List.of: Java 9" },
	transcript: `
		In a race, 3 runners finish in \`42\`, \`17\` and \`30\` seconds. \`42\`? Someone stopped for a snack.

		\`Collections.sort\` puts them smallest first: \`[17, 30, 42]\`.
		**Sorting** costs \`O(n log n)\`. In plain words, a bit more than one look at every item.

		Want the slowest first? Call \`sort\` on the list with \`reverseOrder\`, and it flips.

		Since Java 21, lists have \`getFirst\` and \`getLast\`. First is \`42\`, and last is \`17\`, our winner.
		And \`reversed\` gives you the list back to front, without sorting again.
	`,
	code: {
		animation: stack(
			line("decl", "List<Integer> times = new ArrayList<>(List.of(42, 17, 30));"),
			line("cs", "Collections.sort(times);                // O(n log n)"),
			line("p1", ["IO.println(times);", slot.optional("o1", output("[17, 30, 42]"))]),
			line("rs", "times.sort(Comparator.reverseOrder());  // O(n log n)"),
			line("p2", ["IO.println(times);", slot.optional("o2", output("[42, 30, 17]"))]),
			line("gf", ["IO.println(times.getFirst());           // O(1)", slot.optional("o3", output("42"))]),
			line("gl", ["IO.println(times.getLast());            // O(1)", slot.optional("o4", output("17"))]),
			line("rv", ["IO.println(times.reversed());           // O(1)", slot.optional("o5", output("[17, 30, 42]"))]),
		),
		flow: [
			on("runners").focus("decl"),
			on("snack").bright("42").sound("derp"),
			on("Collections.sort").focus("cs", "p1").cursor("Collections.sort"),
			on("smallest").slots({ o1: "shown" }).sound("pop"),
			on("Sorting").nth(1).bright("O(n log n)"),
			on("slowest").focus("rs", "p2").cursor("reverseOrder"),
			on("flips").slots({ o2: "shown" }).sound("pop"),
			on("getFirst").focus("gf", "gl").cursor("getFirst"),
			on("First").nth(3).slots({ o3: "shown" }).sound("pop"),
			on("winner").slots({ o4: "shown" }).cursor("getLast").sound("pop"),
			on("reversed").focus("rv").cursor("reversed").slots({ o5: "shown" }),
			on("again").sound("success"),
		],
	},
})

const lists = section("list-implementations", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Java has a second list, the **LinkedList**. Is it ever the better pick?

		An ArrayList keeps its items side by side, like houses on a numbered street.
		Ask for index \`2\` and it walks straight to the door: \`30\`, in \`O(1)\`.
		But squeezing \`5\` in at the front shoves every item one step right. That's \`O(n)\`.

		A LinkedList is a treasure hunt where each clue points to the next.
		Reaching index \`2\` means walking from the start: \`O(n)\`. Adding at the front just makes a new first clue: \`O(1)\`.

		Lots of front work? Use an ArrayDeque, coming soon. Everything else? ArrayList.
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
				slot("getc", { array: "O(1)", linked: "O(n)" }),
				slot.optional("o1", output("30")),
			]),
			line("add", ["a.add(0, 5);           // ", slot("addc", { array: "O(n)", linked: "O(1)" })]),
			line("print", ["IO.println(a);", slot.optional("o2", output("[5, 10, 20, 30]"))]),
		),
		base: { impl: "array", getc: "array", addc: "array" },
		flow: [
			on("LinkedList").nth(1).focus("decl"),
			on("side").cursor("ArrayList"),
			on("door").slots({ o1: "shown" }).focus("get").cursor("a.get(2)").bright("O(1)").sound("pop"),
			on("squeezing").slots({ o2: "shown" }).focus("add", "print").cursor("a.add(0, 5)"),
			on("shoves").bright("O(n)"),
			on("treasure")
				.slots({ impl: "linked", getc: "linked", addc: "linked" })
				.focus("decl")
				.cursor("LinkedList")
				.sound("whoosh"),
			on("walking").focus("get").bright("O(n)"),
			on("Adding").focus("add", "print").bright("O(1)"),
			on("ArrayDeque").focus.all(),
			on("Everything").slots({ impl: "array", getc: "array", addc: "array" }).cursor("ArrayList").sound("success"),
		],
	},
})

const arrayBasics = section("array-basics", {
	transcript: `
		Lists grow, plain arrays don't. But arrays are fast, and lots of puzzles hand you one. Say you track 4 nights of sleep.

		\`new int[4]\` makes 4 slots, and \`length\` says \`4\`.
		Print it with \`Arrays.toString\`: all zeros. \`0\` hours, 4 nights running? Rough week.

		Really, \`0\` means "not logged yet", so \`Arrays.fill\` sets every slot to \`-1\`.
		Log \`8\` hours, then \`5\`. Writing by index is \`O(1)\`.

		Finally, \`Arrays.sort\` puts them in order: \`[-1, -1, 5, 8]\`.
	`,
	code: {
		animation: stack(
			line("decl", "int[] sleep = new int[4];"),
			line("len", ["IO.println(sleep.length);            // O(1)", slot.optional("o1", output("4"))]),
			line("p0", ["IO.println(Arrays.toString(sleep));  // O(n)", slot.optional("o2", output("[0, 0, 0, 0]"))]),
			line("fill", "Arrays.fill(sleep, -1);              // O(n)"),
			line("set", "sleep[0] = 8;  sleep[1] = 5;         // O(1)"),
			line("p1", ["IO.println(Arrays.toString(sleep));", slot.optional("o3", output("[8, 5, -1, -1]"))]),
			line("sort", "Arrays.sort(sleep);                  // O(n log n)"),
			line("p2", ["IO.println(Arrays.toString(sleep));", slot.optional("o4", output("[-1, -1, 5, 8]"))]),
		),
		flow: [
			on("sleep").focus("decl"),
			on("slots").cursor("new int[4]"),
			on("length").focus("len").cursor("length"),
			on("says").slots({ o1: "shown" }).sound("pop"),
			on("Arrays.toString").focus("p0").cursor("Arrays.toString"),
			on("zeros").slots({ o2: "shown" }).sound("pop"),
			on("Rough").sound("sad"),
			on("Arrays.fill").focus("fill").cursor("Arrays.fill"),
			on("-1").bright("-1"),
			on("8").focus("set", "p1").cursor("sleep[0]"),
			on("then").slots({ o3: "shown" }).sound("pop"),
			on("index").bright("O(1)", { nth: 2 }),
			on("Arrays.sort").focus("sort", "p2").cursor("Arrays.sort"),
			on("order").slots({ o4: "shown" }).sound("success"),
		],
	},
})

const arrays2d = section("arrays-2d", {
	transcript: `
		A tiny cinema has 2 rows of 3 seats. That's a **grid**: an array of arrays.
		\`new int[2][3]\` starts full of zeros, meaning empty.

		Someone books row \`1\`, seat \`2\`, so write a \`1\` there. \`seats.length\` counts the rows: \`2\`.
		\`seats[0].length\` counts the seats in a row: \`3\`.
		To see the whole thing, use \`Arrays.deepToString\`. Plain \`toString\` prints gibberish.

		Arrays of **pairs** are common too, like meetings with a start and an end time.
		To sort by start, tell \`sort\` which number to compare: \`comparingInt\` on \`m[0]\`. The meeting at 8 goes first.
	`,
	code: {
		animation: stack(
			line("decl", "int[][] seats = new int[2][3];"),
			line("book", "seats[1][2] = 1;                          // O(1)"),
			line("rows", ["IO.println(seats.length);                 // O(1)", slot.optional("o1", output("2"))]),
			line("cols", ["IO.println(seats[0].length);              // O(1)", slot.optional("o2", output("3"))]),
			line("deep", [
				"IO.println(Arrays.deepToString(seats));   // O(n)",
				slot.optional("o3", output("[[0, 0, 0], [0, 0, 1]]")),
			]),
			line("meet", "int[][] meet = { {9, 11}, {8, 10}, {13, 14} };"),
			line("sort1", "Arrays.sort(meet,"),
			line("sort2", "    Comparator.comparingInt(m -> m[0]));  // O(n log n)"),
			line("mp", [
				"IO.println(Arrays.deepToString(meet));",
				slot.optional("o4", output("[[8, 10], [9, 11], [13, 14]]")),
			]),
		),
		flow: [
			on("cinema").focus("decl"),
			on("grid").nth(1).cursor("int[][]"),
			on("zeros").bright("new int[2][3]"),
			on("books").focus("book").cursor("seats[1][2]"),
			on("counts").nth(1).focus("rows").cursor("seats.length"),
			on("rows").nth(2).slots({ o1: "shown" }).sound("pop"),
			on("counts").nth(2).focus("cols").cursor("seats[0].length"),
			on("3").nth(2).slots({ o2: "shown" }).sound("pop"),
			on("Arrays.deepToString").focus("deep").cursor("deepToString").slots({ o3: "shown" }).sound("pop"),
			on("gibberish").sound("derp"),
			on("pairs").focus("meet"),
			on("comparingInt").focus("sort1", "sort2").cursor("comparingInt").bright("m[0]"),
			on("8").slots({ o4: "shown" }).focus("sort1", "sort2", "mp").sound("success"),
		],
	},
})

const converting = section("converting", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Puzzles love to hand you an array when you wanted a list, or the other way round.

		\`Arrays.asList\` wraps an array as a list: \`[fig, kiwi]\`. It's only a thin wrapper, so it can't grow.
		To add lime, copy it into a new ArrayList first.

		Going back, \`toArray\` with an empty String array as a hint gives a real String array. Its length is \`3\`.

		Numbers are fussier. \`List.of\`, from Java 9, makes a quick list: \`[3, 1, 2]\`.
		To get a plain \`int[]\`, stream it and map each item to an int.
		Each of these **copies**, so it's \`O(n)\`. The exception is \`asList\`, which just wraps.
	`,
	code: {
		animation: stack(
			line("arr", 'String[] arr = { "fig", "kiwi" };'),
			line("as", "List<String> list = Arrays.asList(arr);              // O(1)"),
			line("p1", ["IO.println(list);", slot.optional("o1", output("[fig, kiwi]"))]),
			line("more", "List<String> more = new ArrayList<>(list);           // O(n)"),
			line("add", 'more.add("lime");'),
			line("back", "String[] back = more.toArray(new String[0]);         // O(n)"),
			line("len", ["IO.println(back.length);", slot.optional("o2", output("3"))]),
			line("nums", "List<Integer> nums = List.of(3, 1, 2);"),
			line("ints", "int[] a = nums.stream().mapToInt(i -> i).toArray();  // O(n)"),
			line("p2", ["IO.println(Arrays.toString(a));", slot.optional("o3", output("[3, 1, 2]"))]),
		),
		flow: [
			on("Puzzles").focus("arr"),
			on("Arrays.asList").focus("as", "p1").cursor("Arrays.asList"),
			on("wraps").nth(1).slots({ o1: "shown" }).sound("pop"),
			on("grow").squiggle("Arrays.asList", { color: "yellow" }),
			on("lime").focus("more", "add").cursor("new ArrayList<>(list)"),
			on("toArray").focus("back", "len").cursor("toArray"),
			on("hint").bright("new String[0]"),
			on("length").slots({ o2: "shown" }).sound("pop"),
			on("List.of").focus("nums").cursor("List.of"),
			on("stream").focus("ints", "p2").cursor("stream()"),
			on("map").cursor("mapToInt").slots({ o3: "shown" }).sound("pop"),
			on("copies").focus("more", "back", "ints").bright("O(n)").bright("O(n)", { nth: 2 }).bright("O(n)", { nth: 3 }),
			on("wraps").nth(2).focus("as").bright("O(1)").sound("success"),
		],
	},
})

export default chapter(
	"collections-ii",
	"Lists and Arrays",
	[
		group("collections-ii-boxes", "Linear and Lookup Containers", [family, whyInterface, howFast]),
		group("collections-ii-lists", "ArrayList Toolbox", [arraylistBasics, arraylistRemove, listSorting, lists]),
		group("collections-ii-arrays", "Array Toolbox", [arrayBasics, arrays2d, converting]),
	],
	{
		description: "The everyday ArrayList and array methods you type all the time, and how fast each one is.",
		order: 80,
	},
)

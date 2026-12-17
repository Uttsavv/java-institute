import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const family = section("interface-family", {
	transcript: `
		Before you solve anything, you need somewhere to keep your stuff. The first choice is between two kinds of box.

		Put three, one and three into an **ArrayList**, then print it. It keeps all three, in the order you added them.

		Now put the same numbers into a **HashSet**. Print it, and you get one, three.
		The second three just vanishes, no goodbye. A **Set** keeps each value only once.

		Rule of thumb: need order or repeats? Use a List. Need to ask "have I seen this before?" Use a Set.
	`,
	code: {
		animation: stack(
			line("ldecl", "ArrayList<Integer> list = new ArrayList<>();"),
			line("ladd", "list.add(3);  list.add(1);  list.add(3);"),
			line("lprint", ["IO.println(list);", slot.optional("o1", output("[3, 1, 3]"))]),
			slot.optional(
				"set",
				stack(
					line("sdecl", "HashSet<Integer> set = new HashSet<>();"),
					line("sadd", "set.add(3);  set.add(1);  set.add(3);"),
					line("sprint", ["IO.println(set);", slot.optional("o2", output("[1, 3]"))]),
				),
			),
			slot.optional("seen", line("seen", ["IO.println(set.contains(3));", slot.optional("o3", output("true"))])),
		),
		flow: [
			on("stuff").focus("ldecl"),
			on("ArrayList").focus("ldecl", "ladd").cursor("ArrayList"),
			on("keeps").nth(1).slots({ o1: "shown" }).focus("ladd", "lprint").sound("pop"),
			on("HashSet").slots({ set: "shown" }).focus("sdecl", "sadd").cursor("HashSet"),
			on("get").slots({ o2: "shown" }).focus("sadd", "sprint"),
			on("vanishes").bright("set.add(3)", { nth: 2 }).sound("pop"),
			on("order").nth(2).focus("ldecl", "ladd", "lprint"),
			on("seen").slots({ seen: "shown", o3: "shown" }).focus("seen").cursor("contains").sound("success"),
		],
	},
})

const whyInterface = section("why-interface-types", {
	transcript: `
		You'll often see the left side written differently: List of Integer, not ArrayList of Integer. Why?

		Think of a job ad. **List** is the job description: keep items in order, let me add and get them.
		**ArrayList** is the worker who does the job. In Java, a job description like that is called an **interface**.

		The variable only asks for a List, so you can hire a different worker.
		Swap ArrayList for LinkedList, just one word, and everything below still works. Same output.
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
			on("differently").slots({ left: "iface" }).focus("decl").cursor("List").sound("whoosh"),
			on("description").nth(1).bright("List"),
			on("worker").nth(1).cursor("ArrayList"),
			on("interface").bright("List"),
			on("Swap").slots({ impl: "linked" }).cursor("LinkedList").sound("whoosh"),
			on("works").focus.all(),
			on("Same").focus("print").sound("success"),
		],
	},
})

const howFast = section("how-fast", {
	transcript: `
		Here's a question you'll ask all the time: is this name on the guest list?

		With an ArrayList, \`contains\` checks every name, one by one. Ten guests could mean ten checks.
		A million guests, a million checks. It gets slower as the list grows.
		Programmers write that as **O of n**. The n is how many items you have, and the whole thing means "the work grows along with n".

		A HashSet jumps straight to the right drawer, like a HashMap does. Ten guests or a million, it's about one step.
		That's **O of one**.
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
			on("checks").nth(1).slots({ o1: "shown" }),
			on("slower").squiggle("contains", { color: "yellow" }).sound("alarm"),
			on("Programmers").slots({ cost: "n" }).bright("O(n)"),
			on("HashSet").slots({ t: "set", t2: "set", cost: "one" }).focus("decl", "has").cursor("HashSet").sound("whoosh"),
			on("step").bright("O(1)").sound("success"),
		],
	},
})

const arraylistBasics = section("arraylist-basics", {
	transcript: `
		Let's build a playlist. \`add\` puts each song on the end: Rain, then Polka, then Sunrise.
		Adding at the end is O of one, so it stays fast even for a huge playlist.

		\`get\` of one grabs the second song, because counting starts at zero. That's Polka. Hmm.
		\`set\` swaps it for something better, and the list now reads Rain, Disco, Sunrise.

		\`size\` counts three songs. \`contains\` asks if Sunrise is on there: true. \`indexOf\` tells you where: index two.
		Those two walk the list from the start, so they're O of n.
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
			on("three").slots({ o3: "shown" }).sound("pop"),
			on("contains").focus("has").cursor("contains"),
			on("true").slots({ o4: "shown" }).sound("pop"),
			on("indexOf").focus("idx").cursor("indexOf"),
			on("two").nth(1).slots({ o5: "shown" }).sound("pop"),
			on("walk").focus("has", "idx").bright("O(n)").bright("O(n)", { nth: 2 }).sound("success"),
		],
	},
})

const arraylistRemove = section("arraylist-remove", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Your list is seven, five, one, nine, and you want to delete the number one.
		Easy: remove of one. Except Java reads a plain int as an index, so it deletes index one. That's the five. Bye, five.

		To remove by value, hand it an Integer: Integer dot valueOf of one. Now the one is gone, and five is safe.
		Either way it's O of n, because everything after the gap shuffles left.

		\`removeIf\` takes a rule, here bigger than six, and drops every match. Seven and nine leave.
		\`clear\` empties the rest, and \`isEmpty\` says true.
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
			on("six").bright("n > 6"),
			on("leave").slots({ o3: "shown" }).sound("pop"),
			on("clear").focus("clr", "emp").cursor("clear"),
			on("true").slots({ o4: "shown" }).cursor("isEmpty").sound("success"),
		],
	},
})

const listSorting = section("list-sorting", {
	since: { version: 21, feature: "getFirst / getLast / reversed", note: "Sequenced collections. List.of: Java 9" },
	transcript: `
		Three runners finish a race in forty two, seventeen and thirty seconds. Forty two? Someone stopped for a snack.

		\`Collections.sort\` puts them smallest first: seventeen, thirty, forty two.
		Sorting costs **O of n log n**. In plain words, a bit more than one look at every item.

		Want the slowest first? Call \`sort\` on the list with \`reverseOrder\`, and it flips.

		Since Java twenty one, lists have \`getFirst\` and \`getLast\`. First is forty two, and last is seventeen, our winner.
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
			on("seventeen").nth(2).slots({ o1: "shown" }).sound("pop"),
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
		Ask for index two and it walks straight to the door: thirty, O of one.
		But squeezing five in at the front shoves every item one step right. That's O of n.

		A LinkedList is a treasure hunt where each clue points to the next.
		Reaching index two means walking from the start: O of n. Adding at the front just makes a new first clue: O of one.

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
		Lists grow, plain arrays don't. But arrays are fast, and lots of puzzles hand you one. Say you track four nights of sleep.

		A new int array of four makes four slots, and \`length\` says four.
		Print it with \`Arrays.toString\`: all zeros. Zero hours, four nights running? Rough week.

		Really, zero means "not logged yet", so \`Arrays.fill\` sets every slot to minus one.
		Log eight hours, then five. Writing by index is O of one.

		Finally, \`Arrays.sort\` puts them in order: minus one, minus one, five, eight.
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
			on("minus").nth(1).bright("-1"),
			on("eight").nth(1).focus("set", "p1").cursor("sleep[0]"),
			on("then").slots({ o3: "shown" }).sound("pop"),
			on("index").bright("O(1)", { nth: 2 }),
			on("Arrays.sort").focus("sort", "p2").cursor("Arrays.sort"),
			on("eight").nth(2).slots({ o4: "shown" }).sound("success"),
		],
	},
})

const arrays2d = section("arrays-2d", {
	transcript: `
		A tiny cinema has two rows of three seats. That's a grid: an array of arrays.
		A new int grid of two by three starts full of zeros, meaning empty.

		Someone books row one, seat two, so write a one there. Seats dot length counts the rows: two.
		Seats of zero dot length counts the seats in a row: three.
		To see the whole thing, use \`Arrays.deepToString\`. The plain toString prints gibberish.

		Arrays of pairs are common too, like meetings with a start and an end time.
		To sort by start, tell sort which number to compare: \`comparingInt\` on slot zero. Eight o'clock goes first.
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
			on("two").nth(4).slots({ o1: "shown" }).sound("pop"),
			on("counts").nth(2).focus("cols").cursor("seats[0].length"),
			on("three").nth(3).slots({ o2: "shown" }).sound("pop"),
			on("Arrays.deepToString").focus("deep").cursor("deepToString").slots({ o3: "shown" }).sound("pop"),
			on("gibberish").sound("derp"),
			on("pairs").focus("meet"),
			on("comparingInt").focus("sort1", "sort2").cursor("comparingInt").bright("m[0]"),
			on("Eight").slots({ o4: "shown" }).focus("sort1", "sort2", "mp").sound("success"),
		],
	},
})

const converting = section("converting", {
	since: { version: 9, feature: "List.of", note: "List.of, Set.of and Map.of: Java 9" },
	transcript: `
		Puzzles love to hand you an array when you wanted a list, or the other way round.

		\`Arrays.asList\` wraps an array as a list: fig, kiwi. It's only a thin wrapper, so it can't grow.
		To add lime, copy it into a new ArrayList first.

		Going back, \`toArray\` with an empty String array as a hint gives a real String array. Three fruits.

		Numbers are fussier. \`List.of\`, from Java nine, makes a quick list of three, one, two.
		To get a plain int array, stream it and map each item to an int.
		Every one of these copies, so O of n, except asList, which just wraps.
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
			on("kiwi").slots({ o1: "shown" }).sound("pop"),
			on("grow").squiggle("Arrays.asList", { color: "yellow" }),
			on("lime").focus("more", "add").cursor("new ArrayList<>(list)"),
			on("toArray").focus("back", "len").cursor("toArray"),
			on("hint").bright("new String[0]"),
			on("Three").nth(1).slots({ o2: "shown" }).sound("pop"),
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
		group("collections-ii-boxes", "Picking a Container", [family, whyInterface, howFast]),
		group("collections-ii-lists", "ArrayList Toolbox", [arraylistBasics, arraylistRemove, listSorting, lists]),
		group("collections-ii-arrays", "Array Toolbox", [arrayBasics, arrays2d, converting]),
	],
	{
		description: "The everyday ArrayList and array methods you type all the time, and how fast each one is.",
		order: 80,
	},
)

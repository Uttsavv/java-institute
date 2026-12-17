import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const fastIo = section("fast-io", {
	transcript: `
		Practice sites feed your program huge inputs, sometimes a million numbers, and they time every run.

		\`Scanner\` is friendly, but slow. On big inputs, it alone can push you past the time limit.

		The fast way reads a whole line at once with a \`BufferedReader\`.
		Then a \`StringTokenizer\` chops that line into pieces at each space,
		and \`Integer.parseInt\` turns each piece into a number.

		Feed it three, then four five six, and it prints fifteen. More typing, much less waiting.
	`,
	code: {
		animation: stack(
			line("sc", [
				slot("reader", { slow: "Scanner", fast: "BufferedReader" }),
				" in = new ",
				slot("reader", { slow: "Scanner(System.in);", fast: "BufferedReader(" }),
			]),
			slot.optional("fast", line("isr", "        new InputStreamReader(System.in));")),
			slot.optional("fast", line("n", "int n = Integer.parseInt(in.readLine().trim());  // 3")),
			slot.optional("fast", line("st", "StringTokenizer st = new StringTokenizer(in.readLine());")),
			slot.optional("fast", line("sum", "long sum = 0;")),
			slot.optional("fast", line("for", "for (int i = 0; i < n; i++)")),
			slot.optional("fast", line("add", "    sum += Integer.parseInt(st.nextToken());")),
			slot.optional("fast", line("p", ["IO.println(sum);", slot.optional("o", output("15"))])),
		),
		flow: [
			on("huge").focus("sc"),
			on("Scanner").cursor("Scanner"),
			on("limit").squiggle("Scanner", { color: "red" }).sound("alarm"),
			on("line").nth(1).slots({ reader: "fast", fast: "shown" }).focus("sc", "isr", "n").cursor("readLine"),
			on("chops").focus("st").cursor("StringTokenizer"),
			on("turns").focus("for", "add").cursor("Integer.parseInt", { nth: 2 }),
			on("Feed").nth(2).focus("n", "st").bright("// 3"),
			on("fifteen").slots({ o: "shown" }).focus("p").sound("success"),
		],
	},
})

const fastOutput = section("fast-output", {
	transcript: `
		Printing has the same problem. Each print sends its text out right away, and a million tiny trips add up.

		A \`PrintWriter\` saves your output in a holding area called a buffer, then sends it out in big batches.

		There's one catch. Stop here, and your program prints nothing at all. Very relaxing, totally wrong.
		At the end, call \`flush\`. It pushes out whatever is still waiting, and there's your output.
	`,
	code: {
		animation: stack(
			slot.optional("out", line("out", "PrintWriter out = new PrintWriter(System.out);")),
			line("for", "for (int i = 1; i <= 3; i++)"),
			line("pr", [
				"    ",
				slot("printer", { sys: "System.out", pw: "out" }),
				'.print(i + " ");',
				slot.optional("o0", output("1 2 3")),
			]),
			slot.optional("flush", line("flush", ["out.flush();", slot.optional("o1", output("1 2 3"))])),
		),
		flow: [
			on("Printing").slots({ o0: "shown" }).focus("for", "pr").cursor("System.out"),
			on("trips").bright(".print"),
			on("PrintWriter").slots({ out: "shown", printer: "pw", o0: "hidden" }).focus("out", "pr").cursor("PrintWriter"),
			on("batches").sound("whoosh"),
			on("nothing").squiggle("out.print", { color: "red" }).sound("derp"),
			on("flush").slots({ flush: "shown" }).focus("flush").cursor("flush"),
			on("output").nth(2).slots({ o1: "shown" }).sound("success"),
		],
	},
})

const overflow = section("integer-overflow", {
	transcript: `
		An int is like an old car's mileage counter. It only has so many digits.

		The biggest int is just over two billion. Add one more, and it rolls over to the most negative number. No error, no warning.

		This bites when you multiply. Fifty thousand times fifty thousand is two and a half billion. Too big, so you get a weird negative.
		Storing it in a \`long\` isn't enough, because the multiply already happened as an int.
		Make one side a long first, and the answer comes out right.
	`,
	code: {
		animation: stack(
			line("max", ["IO.println(Integer.MAX_VALUE);", slot.optional("o1", output("2147483647"))]),
			slot.optional(
				"max1",
				line("max1", ["IO.println(Integer.MAX_VALUE + 1);", slot.optional("o2", output("-2147483648"))]),
			),
			slot.optional("ab", line("a", "int a = 50_000;")),
			slot.optional("ab", line("big", ["long big = ", slot("mul", { bad: "a * a", good: "1L * a * a" }), ";"])),
			slot.optional(
				"ab",
				line("pb", [
					"IO.println(big);",
					slot.optional("o3", output("-1794967296")),
					slot.optional("o4", output("2500000000")),
				]),
			),
		),
		flow: [
			on("counter").focus("max"),
			on("biggest").slots({ o1: "shown" }),
			on("rolls").slots({ max1: "shown", o2: "shown" }).focus("max1").cursor("+ 1"),
			on("warning").sound("derp"),
			on("multiply").nth(1).slots({ ab: "shown" }).focus("a", "big").cursor("a * a"),
			on("weird").slots({ o3: "shown" }).focus("big", "pb").sound("derp"),
			on("Storing").cursor("long"),
			on("happened").squiggle("a * a", { color: "red" }),
			on("first").slots({ mul: "good", o3: "hidden", o4: "shown" }).cursor("1L").sound("whoosh"),
		],
	},
})

const midpoint = section("overflow-midpoint", {
	transcript: `
		Binary search keeps finding the middle between two spots, low and high. The obvious way is to add them and halve.

		But say low is one and a half billion, and high is two billion.
		Adding them rolls past the int limit before you ever halve, and the middle comes out negative.

		The safe way: take the gap between them, halve that, and add it to low. Same middle, and nothing ever gets too big.
	`,
	code: {
		animation: stack(
			line("lohi", "int lo = 1_500_000_000, hi = 2_000_000_000;"),
			line("mid", ["int mid = ", slot("m", { bad: "(lo + hi) / 2", good: "lo + (hi - lo) / 2" }), ";"]),
			line("pm", [
				"IO.println(mid);",
				slot.optional("o1", output("-397483648")),
				slot.optional("o2", output("1750000000")),
			]),
		),
		flow: [
			on("middle").nth(1).focus("mid"),
			on("obvious").cursor("(lo + hi) / 2"),
			on("billion").nth(1).focus("lohi"),
			on("Adding").focus("mid").squiggle("lo + hi", { color: "red" }),
			on("negative").slots({ o1: "shown" }).focus("mid", "pm").sound("derp"),
			on("gap").slots({ m: "good", o1: "hidden" }).cursor("(hi - lo) / 2"),
			on("Same").slots({ o2: "shown" }).sound("whoosh"),
		],
	},
})

const boxedEquality = section("boxed-equality", {
	transcript: `
		Lists and maps can't hold a plain int. They hold an \`Integer\`, which is an int packed inside a little box.

		Double equals on two boxes asks: is this the same box? It doesn't check the number inside.

		Java keeps ready made boxes for small numbers, up to one twenty seven, and hands out the same one each time.
		So small numbers seem fine.
		A thousand gets a fresh box every time, so double equals says false.

		Compare boxes with \`equals\`.
	`,
	code: {
		animation: stack(
			line("small", "Integer a = 127, b = 127;"),
			line("p1", ["IO.println(a == b);", slot.optional("o1", output("true"))]),
			slot.optional("big", line("big", "Integer c = 1000, d = 1000;")),
			slot.optional(
				"big",
				line("p2", [
					"IO.println(",
					slot("cmp", { same: "c == d", equals: "c.equals(d)" }),
					");",
					slot.optional("o2", output("false")),
					slot.optional("o3", output("true")),
				]),
			),
		),
		flow: [
			on("packed").focus("small").cursor("Integer"),
			on("Double").focus("p1").cursor("=="),
			on("ready").bright("127", { nth: 1 }),
			on("fine").slots({ o1: "shown" }).sound("pop"),
			on("thousand").slots({ big: "shown" }).focus("big", "p2"),
			on("false").slots({ o2: "shown" }).squiggle("c == d", { color: "red" }).sound("derp"),
			on("Compare").slots({ cmp: "equals", o2: "hidden", o3: "shown" }).cursor("equals").sound("whoosh"),
		],
	},
})

const mapNull = section("map-get-null", {
	transcript: `
		Say you're counting letters with a map, and you ask for a letter you've never seen.
		The map gives back null, which means nothing there.

		Now try to store that null in a plain int. There's no number to unpack, so Java throws a \`NullPointerException\`.

		\`getOrDefault\` takes a backup value. If the key is missing, you get the backup instead of a crash.
		Here that's zero.
	`,
	code: {
		animation: stack(
			line("map", "Map<Character, Integer> seen = new HashMap<>();"),
			line("put", "seen.put('a', 3);"),
			line("get", [
				"int n = seen.",
				slot("g", { get: "get('z')", def: "getOrDefault('z', 0)" }),
				";",
				slot.optional("o1", output("NullPointerException")),
			]),
			slot.optional("pn", line("pn", ["IO.println(n);", slot.optional("o2", output("0"))])),
		),
		flow: [
			on("counting").focus("map", "put"),
			on("never").focus("get").cursor("get('z')"),
			on("store").bright("int n"),
			on("throws").slots({ o1: "shown" }).squiggle("seen.get('z')", { color: "red" }).sound("error"),
			on("backup").nth(1).slots({ g: "def", o1: "hidden" }).cursor("getOrDefault"),
			on("zero").slots({ pn: "shown", o2: "shown" }).focus("get", "pn").sound("whoosh"),
		],
	},
})

const modulo = section("modulo", {
	transcript: `
		Picture five seats around a round table, numbered zero to four.
		You're on seat one, and you step back three. You should land on seat three.

		Percent gives you the remainder, but Java keeps the minus sign. So you get minus two.
		That's not a seat. That's the floor.

		\`Math.floorMod\` always lands on a real seat. Minus two becomes three.

		Remainders have a second job. Counting puzzles often have giant answers, so they ask for the answer modulo one billion and seven.
		Take the remainder after every multiply, and the number stays small.
		Fifty factorial has sixty five digits. Now it fits in nine.
	`,
	code: {
		animation: stack(
			line("seats", "int seats = 5, at = 1;"),
			line("back", ["int back = ", slot("m", { rem: "(at - 3) % seats", fm: "Math.floorMod(at - 3, seats)" }), ";"]),
			line("p", ["IO.println(back);", slot.optional("o1", output("-2")), slot.optional("o2", output("3"))]),
			slot.optional("big", line("mod", "final int MOD = 1_000_000_007;")),
			slot.optional("big", line("ways", "long ways = 1;")),
			slot.optional("big", line("for", "for (int i = 1; i <= 50; i++)")),
			slot.optional("big", line("mul", "    ways = ways * i % MOD;")),
			slot.optional("big", line("pw", ["IO.println(ways);", slot.optional("o3", output("318608048"))])),
		),
		flow: [
			on("round").focus("seats"),
			on("back").focus("back").cursor("at - 3"),
			on("Percent").cursor("%"),
			on("minus").nth(2).slots({ o1: "shown" }).focus("back", "p").sound("derp"),
			on("floor").squiggle("(at - 3) % seats", { color: "red" }),
			on("always").slots({ m: "fm", o1: "hidden" }).cursor("Math.floorMod"),
			on("becomes").slots({ o2: "shown" }).sound("whoosh"),
			on("second").slots({ big: "shown" }).focus("mod", "ways", "for", "mul", "pw"),
			on("billion").focus("mod").cursor("1_000_000_007"),
			on("every").focus("for", "mul").cursor("% MOD"),
			on("Fifty").focus("for", "mul", "pw"),
			on("nine").slots({ o3: "shown" }).sound("success"),
		],
	},
})

const recursionDepth = section("recursion-depth", {
	transcript: `
		Every time a method calls itself, Java sets aside a little memory for that call, called a stack frame.
		The frames pile up on the call stack, and that pile has a size limit.

		Five thousand calls deep is fine. A million deep, and you get a \`StackOverflowError\`. The pile hit the ceiling.

		The fix is to keep your own to-do pile in an \`ArrayDeque\`, used as a stack, and loop instead of calling yourself.
		That pile can grow as big as you need.
	`,
	code: {
		animation: slot("view", {
			rec: stack(
				line("fn", "int depth(int n) {"),
				line("body", "    return n == 0 ? 0 : 1 + depth(n - 1);"),
				line("close", "}"),
				slot.optional("ok", line("ok", ["IO.println(depth(5_000));", slot.optional("o1", output("5000"))])),
				slot.optional(
					"boom",
					line("boom", ["IO.println(depth(1_000_000));", slot.optional("o2", output("StackOverflowError"))]),
				),
			),
			iter: stack(
				line("dq", "Deque<Integer> todo = new ArrayDeque<>();"),
				line("push", "todo.push(1_000_000);"),
				line("steps", "int steps = 0;"),
				line("while", "while (!todo.isEmpty()) {"),
				line("pop", "    int n = todo.pop();"),
				line("if", "    if (n > 0) { steps++; todo.push(n - 1); }"),
				line("wclose", "}"),
				line("ps", ["IO.println(steps);", slot.optional("o3", output("1000000"))]),
			),
		}),
		flow: [
			on("itself").nth(1).focus("body").cursor("depth(n - 1)"),
			on("pile").nth(1).focus("fn", "body", "close"),
			on("Five").slots({ ok: "shown", o1: "shown" }).focus("ok").sound("pop"),
			on("million").slots({ boom: "shown" }).focus("boom"),
			on("StackOverflowError").slots({ o2: "shown" }).squiggle("depth(1_000_000)", { color: "red" }).sound("error"),
			on("fix").slots({ view: "iter" }).focus("dq", "push").cursor("ArrayDeque"),
			on("loop").focus("while", "pop", "if", "wclose").cursor("todo.pop"),
			on("need").slots({ o3: "shown" }).focus("ps").sound("success"),
		],
	},
})

const binary = section("binary-numbers", {
	transcript: `
		Computers store every number as **bits**, which are just ones and zeros.
		Each place is worth double the one to its right. So one, then two, then four, then eight.

		\`Integer.toBinaryString\` shows you the bits. Six is one one zero: a four plus a two.
		Three is one one: a two plus a one.

		Why care? Some puzzles get much easier when you can test and combine single bits. That's the next few sections.
	`,
	code: {
		animation: stack(
			slot.optional("b1", line("b1", ["IO.println(Integer.toBinaryString(1));", slot.optional("o1", output("1"))])),
			slot.optional("b2", line("b2", ["IO.println(Integer.toBinaryString(2));", slot.optional("o2", output("10"))])),
			slot.optional("b4", line("b4", ["IO.println(Integer.toBinaryString(4));", slot.optional("o4", output("100"))])),
			slot.optional("b8", line("b8", ["IO.println(Integer.toBinaryString(8));", slot.optional("o8", output("1000"))])),
			slot.optional("b6", line("b6", ["IO.println(Integer.toBinaryString(6));", slot.optional("o6", output("110"))])),
			slot.optional("b3", line("b3", ["IO.println(Integer.toBinaryString(3));", slot.optional("o3", output("11"))])),
		),
		flow: [
			on("So").slots({ b1: "shown", o1: "shown" }).focus("b1"),
			on("then").nth(1).slots({ b2: "shown", o2: "shown" }).focus("b2"),
			on("then").nth(2).slots({ b4: "shown", o4: "shown" }).focus("b4"),
			on("then").nth(3).slots({ b8: "shown", o8: "shown" }).focus("b8").sound("pop"),
			on("shows").focus.all().cursor("Integer.toBinaryString", { nth: 1 }),
			on("Six").slots({ b6: "shown", o6: "shown" }).focus("b6", "b4", "b2"),
			on("Three").slots({ b3: "shown", o3: "shown" }).focus("b3", "b2", "b1"),
			on("combine").focus.all(),
		],
	},
})

const bitOps = section("bit-operators", {
	transcript: `
		Now let's combine two numbers, bit by bit. We'll use six and three again.

		The ampersand keeps a bit only when it's on in both numbers.
		Six and three share just the twos place, so you get two.

		The bar keeps a bit that's on in either one, giving seven.

		The caret keeps bits that are on in exactly one of them. The shared bit drops out, leaving five.
	`,
	code: {
		animation: stack(
			line("b6", ["IO.println(Integer.toBinaryString(6));", slot.optional("o6", output("110"))]),
			line("b3", ["IO.println(Integer.toBinaryString(3));", slot.optional("o3", output("11"))]),
			slot.optional(
				"ops",
				line("bop", [
					"IO.println(Integer.toBinaryString(6 ",
					slot("op", { and: "&", or: "|", xor: "^" }),
					" 3));",
					slot.optional("a1", output("10")),
					slot.optional("r1", output("111")),
					slot.optional("x1", output("101")),
				]),
			),
			slot.optional(
				"ops",
				line("dop", [
					"IO.println(6 ",
					slot("op", { and: "&", or: "|", xor: "^" }),
					" 3);",
					slot.optional("a2", output("2")),
					slot.optional("r2", output("7")),
					slot.optional("x2", output("5")),
				]),
			),
		),
		flow: [
			on("combine").slots({ o6: "shown", o3: "shown" }).focus("b6", "b3"),
			on("ampersand").slots({ ops: "shown" }).focus("bop", "dop").cursor("&", { nth: 1 }),
			on("both").slots({ a1: "shown" }).focus("b6", "b3", "bop"),
			on("twos").slots({ a2: "shown" }).focus("bop", "dop").sound("pop"),
			on("bar")
				.slots({ op: "or", a1: "hidden", a2: "hidden", r1: "shown" })
				.focus("b6", "b3", "bop")
				.cursor("|", { nth: 1 }),
			on("seven").slots({ r2: "shown" }).focus("bop", "dop").sound("pop"),
			on("caret").slots({ op: "xor", r1: "hidden", r2: "hidden" }).focus("bop", "dop").cursor("^", { nth: 1 }),
			on("exactly").slots({ x1: "shown" }).focus("b6", "b3", "bop"),
			on("five").slots({ x2: "shown" }).focus("bop", "dop").sound("pop"),
		],
	},
})

const shiftsMasks = section("shifts-and-masks", {
	transcript: `
		Shifting slides every bit to the left or right.
		Shift one left by three places, and you get one zero zero zero, which is eight.

		That's handy for checking a single bit. Ten is one zero one zero. Is bit one switched on?
		Shift ten right by one, so that bit lands at the end. Then ampersand it with one, to keep only that bit.
		One means yes.

		Bit two gives zero, so that one is off.
	`,
	code: {
		animation: stack(
			line("l", ["IO.println(1 << 3);", slot.optional("o1", output("8"))]),
			slot.optional("t", line("t", ["IO.println(Integer.toBinaryString(10));", slot.optional("o2", output("1010"))])),
			slot.optional("c1", line("c1", ["IO.println((10 >> 1) & 1);", slot.optional("o3", output("1"))])),
			slot.optional("c2", line("c2", ["IO.println((10 >> 2) & 1);", slot.optional("o4", output("0"))])),
		),
		flow: [
			on("Shifting").focus("l").cursor("<<"),
			on("eight").slots({ o1: "shown" }).sound("pop"),
			on("Ten").slots({ t: "shown", o2: "shown" }).focus("t"),
			on("right").nth(2).slots({ c1: "shown" }).focus("c1").cursor("10 >> 1"),
			on("keep").cursor("& 1"),
			on("yes").slots({ o3: "shown" }).sound("pop"),
			on("gives").slots({ c2: "shown", o4: "shown" }).focus("c2"),
		],
	},
})

const subsets = section("bitmask-subsets", {
	transcript: `
		Say you're packing a lunchbox from an apple, a bun and a cookie, and you want to try every possible combination.

		Give each food a bit. Bit zero is the apple, bit one is the bun, bit two is the cookie.
		Now every number from zero to seven is one combination. Five is one zero one, so apple and cookie.

		Count through them all, check each bit, and you've listed every **subset**, meaning every possible pick.
		That's eight lunches. Each extra food doubles the count, so keep the list short.
	`,
	code: {
		animation: stack(
			slot.optional(
				"five",
				line("five", ["IO.println(Integer.toBinaryString(5));", slot.optional("o1", output("101"))]),
			),
			line("food", "char[] food = { 'a', 'b', 'c' };"),
			line("for", "for (int mask = 0; mask < 1 << 3; mask++) {"),
			line("sub", "    StringBuilder pick = new StringBuilder();"),
			line("inner", "    for (int i = 0; i < 3; i++)"),
			line("if", "        if ((mask >> i & 1) == 1) pick.append(food[i]);"),
			line("print", '    IO.print("[" + pick + "] ");'),
			line("close", ["}", slot.optional("o2", output("[] [a] [b] [ab] [c] [ac] [bc] [abc]"))]),
		),
		flow: [
			on("lunchbox").focus("food"),
			on("seven").focus("for").cursor("1 << 3"),
			on("Five").slots({ five: "shown", o1: "shown" }).focus("five", "food").sound("pop"),
			on("Count").focus("for"),
			on("check").focus("inner", "if").cursor("mask >> i & 1"),
			on("listed").slots({ o2: "shown" }).focus("print", "close").sound("pop"),
			on("doubles").focus("for").sound("doom"),
		],
	},
})

export default chapter(
	"dsa-pitfalls",
	"Gotchas and Bits",
	[
		group("dsa-pitfalls-numbers", "Numbers That Bite", [overflow, midpoint, boxedEquality, mapNull, modulo]),
		group("dsa-pitfalls-speed", "Fast Input and Output", [fastIo, fastOutput]),
		group("dsa-pitfalls-stack-bits", "Stack Depth and Bits", [recursionDepth, binary, bitOps, shiftsMasks, subsets]),
	],
	{
		description: "The small traps that break correct solutions, and how to work with single bits.",
		order: 84,
	},
)

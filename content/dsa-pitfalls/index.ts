import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const fastIo = section("fast-io", {
	transcript: `
		Judge sites throw huge inputs at you and time every run.
		\`Scanner\` is friendly but slow, and that alone can cost you a time limit.

		Read whole lines with a \`BufferedReader\`, chop them with a \`StringTokenizer\`, and parse each token.

		Printing one call at a time is slow too, so print through a \`PrintWriter\`, which buffers.
		Just remember to **flush** at the end, or your output never shows up.
	`,
	code: {
		animation: stack(
			line("sc", ["var in = ", slot("reader", { slow: "new Scanner(System.in);", fast: "new BufferedReader(" })]),
			slot.optional("fast", line("isr", "        new InputStreamReader(System.in));")),
			slot.optional("fast", line("n", "int n = Integer.parseInt(in.readLine().trim());")),
			slot.optional("fast", line("st", "var st = new StringTokenizer(in.readLine());")),
			slot.optional("out", line("out", "var out = new PrintWriter(System.out);")),
			slot.optional("fast", line("sum", "long sum = 0;")),
			slot.optional("fast", line("for", "for (int i = 0; i < n; i++) {")),
			slot.optional("fast", line("add", "    sum += Integer.parseInt(st.nextToken());")),
			slot.optional(
				"fast",
				line("print", ["    ", slot("printer", { sys: "System.out", pw: "out" }), '.print(sum + " ");']),
			),
			slot.optional("fast", line("close", "}")),
			slot.optional("flush", line("flush", ["out.flush();", slot.optional("o", output("4 9 15"))])),
		),
		flow: [
			on("Scanner").focus("sc").cursor("Scanner"),
			on("limit").squiggle("Scanner", { color: "red" }).sound("alarm"),
			on("BufferedReader").slots({ reader: "fast", fast: "shown" }).focus("sc", "isr", "n").cursor("readLine"),
			on("StringTokenizer").focus("st").cursor("StringTokenizer"),
			on("parse").focus("add").cursor("Integer.parseInt", { nth: 2 }),
			on("Printing").focus("print").cursor("System.out"),
			on("PrintWriter")
				.slots({ out: "shown", printer: "pw" })
				.focus("out", "print")
				.cursor("PrintWriter")
				.sound("whoosh"),
			on("flush").slots({ flush: "shown" }).focus("flush").cursor("flush"),
			on("shows").slots({ o: "shown" }).sound("success"),
		],
	},
})

const overflow = section("integer-overflow", {
	transcript: `
		An int tops out just above two point one billion.
		Fifty thousand times fifty thousand blows past that and wraps to a negative number. No warning.

		Storing it in a long doesn't help, because the multiply already happened in int.
		Make one operand a long first.

		The same bug hides in binary search. Low plus high can overflow, so add half the gap to low instead.
		And never use MAX_VALUE as infinity. Add one and it wraps.
	`,
	code: {
		animation: stack(
			line("max", ["IO.println(Integer.MAX_VALUE);", slot.optional("o1", output("2147483647"))]),
			slot.optional("ab", line("ab", "int a = 50_000, b = 50_000;")),
			slot.optional("ab", line("big", ["long big = ", slot("mul", { bad: "a * b", good: "1L * a * b" }), ";"])),
			slot.optional(
				"ab",
				line("pb", [
					"IO.println(big);",
					slot.optional("o2", output("-1794967296")),
					slot.optional("o3", output("2500000000")),
				]),
			),
			slot.optional("mid", line("lohi", "int lo = 1_500_000_000, hi = 2_000_000_000;")),
			slot.optional(
				"mid",
				line("mid", ["int mid = ", slot("m", { bad: "(lo + hi) / 2", good: "lo + (hi - lo) / 2" }), ";"]),
			),
			slot.optional(
				"mid",
				line("pm", [
					"IO.println(mid);",
					slot.optional("o4", output("-397483648")),
					slot.optional("o5", output("1750000000")),
				]),
			),
			slot.optional(
				"inf",
				line("inf", ["IO.println(Integer.MAX_VALUE + 1);", slot.optional("o6", output("-2147483648"))]),
			),
		),
		flow: [
			on("tops").slots({ o1: "shown" }).focus("max"),
			on("Fifty").slots({ ab: "shown" }).focus("ab", "big").cursor("a * b"),
			on("negative").slots({ o2: "shown" }).focus("big", "pb").sound("derp"),
			on("Storing").squiggle("a * b", { color: "red" }).cursor("long"),
			on("operand").slots({ mul: "good", o2: "hidden", o3: "shown" }).cursor("1L").sound("whoosh"),
			on("binary")
				.slots({ mid: "shown", o4: "shown" })
				.focus("lohi", "mid", "pm")
				.squiggle("lo + hi", { color: "red" }),
			on("gap").slots({ m: "good", o4: "hidden", o5: "shown" }).cursor("(hi - lo) / 2").sound("whoosh"),
			on("infinity").slots({ inf: "shown" }).focus("inf").cursor("MAX_VALUE + 1"),
			on("wraps").nth(2).slots({ o6: "shown" }).sound("derp"),
		],
	},
})

const boxedEquality = section("boxed-equality", {
	transcript: `
		Collections hold boxed Integers, and double equals on two boxes compares references, not values.
		Java caches boxes from minus one twenty eight to one twenty seven, so small numbers seem fine.
		A thousand versus a thousand? False. Use \`equals\`.

		The second trap is null. A missing key makes get return null,
		and unboxing that into an int throws. Use getOrDefault instead.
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
			slot.optional("map", line("map", "var seen = new HashMap<Character, Integer>();")),
			slot.optional(
				"map",
				line("get", [
					"int n = seen.",
					slot("g", { get: "get('z')", def: "getOrDefault('z', 0)" }),
					";",
					slot.optional("o4", output("NullPointerException")),
				]),
			),
			slot.optional("pn", line("pn", ["IO.println(n);", slot.optional("o5", output("0"))])),
		),
		flow: [
			on("references").focus("p1").cursor("=="),
			on("caches").slots({ o1: "shown" }).bright("127", { nth: 1 }),
			on("thousand").nth(1).slots({ big: "shown" }).focus("big", "p2"),
			on("False").slots({ o2: "shown" }).squiggle("c == d", { color: "red" }).sound("derp"),
			on("equals").nth(2).slots({ cmp: "equals", o2: "hidden", o3: "shown" }).cursor("equals").sound("whoosh"),
			on("null").nth(1).slots({ map: "shown" }).focus("map", "get"),
			on("throws").slots({ o4: "shown" }).squiggle("seen.get('z')", { color: "red" }).sound("error"),
			on("getOrDefault")
				.slots({ g: "def", o4: "hidden", pn: "shown", o5: "shown" })
				.focus("get", "pn")
				.cursor("getOrDefault")
				.sound("whoosh"),
		],
	},
})

const modulo = section("modulo", {
	transcript: `
		Java's percent is a remainder, and it keeps the sign of the left side.
		So minus seven mod three is minus one, a bad index for a circular array.
		\`Math.floorMod\` gives two, always in range for a positive divisor.

		Counting problems want answers modulo ten to the ninth plus seven.
		Reduce after every step, and keep the running value in a long so the multiply can't overflow.
	`,
	code: {
		animation: stack(
			line("rem", [
				"IO.println(",
				slot("m", { rem: "-7 % 3", fm: "Math.floorMod(-7, 3)" }),
				");",
				slot.optional("o1", output("-1")),
				slot.optional("o2", output("2")),
			]),
			slot.optional("mod", line("mod", "final int MOD = 1_000_000_007;")),
			slot.optional("loop", line("ways", "long ways = 1;")),
			slot.optional("loop", line("for", "for (int i = 1; i <= 50; i++)")),
			slot.optional("loop", line("step", "    ways = ways * i % MOD;")),
			slot.optional("loop", line("p", ["IO.println(ways);", slot.optional("o3", output("318608048"))])),
		),
		flow: [
			on("sign").cursor("%"),
			on("minus").nth(2).slots({ o1: "shown" }).sound("derp"),
			on("circular").squiggle("-7 % 3", { color: "red" }),
			on("gives").slots({ m: "fm", o1: "hidden", o2: "shown" }).cursor("Math.floorMod").sound("whoosh"),
			on("Counting").slots({ mod: "shown" }).focus("mod").bright("1_000_000_007"),
			on("Reduce").slots({ loop: "shown" }).focus("for", "step").cursor("% MOD"),
			on("long").focus("ways").cursor("long"),
			on("overflow").slots({ o3: "shown" }).focus("p").sound("success"),
		],
	},
})

const mathHelpers = section("math-helpers", {
	transcript: `
		\`Math.pow\` always returns a **double**, so ten to the ninth prints as one point oh E nine.
		A double keeps only about sixteen digits, so seven to the twentieth comes back off by one.
		For exact integer powers, multiply longs in a loop.

		Integer division rounds toward zero. To round up, add the divisor minus one first:
		seven eggs, three per box, needs three boxes.
		For negatives, \`Math.floorDiv\` rounds down.
	`,
	code: {
		animation: slot("view", {
			pow: stack(
				line("ten", ["IO.println(Math.pow(10, 9));", slot.optional("o1", output("1.0E9"))]),
				slot.optional(
					"seven",
					line("seven", ["IO.println((long) Math.pow(7, 20));", slot.optional("o2", output("79792266297612000"))]),
				),
				slot.optional("loop", line("lp", "long p = 1;")),
				slot.optional("loop", line("lf", "for (int i = 0; i < 20; i++) p *= 7;")),
				slot.optional("loop", line("pp", ["IO.println(p);", slot.optional("o3", output("79792266297612001"))])),
			),
			div: stack(
				line("eggs", "int eggs = 7, perBox = 3;"),
				line("d", [
					"IO.println(",
					slot("expr", { floor: "eggs / perBox", ceil: "(eggs + perBox - 1) / perBox" }),
					");",
					slot.optional("o4", output("2")),
					slot.optional("o5", output("3")),
				]),
				slot.optional(
					"neg",
					line("neg", ['IO.println(-7 / 2 + " " + Math.floorDiv(-7, 2));', slot.optional("o6", output("-3 -4"))]),
				),
			),
		}),
		flow: [
			on("double").nth(1).focus("ten").cursor("Math.pow"),
			on("prints").slots({ o1: "shown" }).sound("derp"),
			on("sixteen").slots({ seven: "shown" }).focus("seven"),
			on("off").slots({ o2: "shown" }).squiggle("(long) Math.pow(7, 20)", { color: "red" }).sound("derp"),
			on("multiply").slots({ loop: "shown", o3: "shown" }).focus("lp", "lf", "pp").cursor("p *= 7").sound("whoosh"),
			on("division").slots({ view: "div", o4: "shown" }).focus("eggs", "d"),
			on("round").nth(2).slots({ expr: "ceil", o4: "hidden" }).cursor("+ perBox - 1"),
			on("needs").slots({ o5: "shown" }).sound("pop"),
			on("negatives").slots({ neg: "shown", o6: "shown" }).focus("neg").cursor("Math.floorDiv"),
		],
	},
})

const recursionDepth = section("recursion-depth", {
	transcript: `
		Every recursive call takes a stack frame, and the stack is small.
		Five thousand levels is fine. A depth first search down a million node path throws a StackOverflowError.
		The exact limit depends on the JVM and the frame size.

		One fix: make the stack explicit. Push onto an ArrayDeque and loop. That stack lives on the heap.

		The other: run your solver in a Thread that asks for a bigger stack.
	`,
	code: {
		animation: slot("view", {
			rec: stack(
				line("fn", "int depth(int n) { return n == 0 ? 0 : 1 + depth(n - 1); }"),
				slot.optional("ok", line("ok", ["IO.println(depth(5_000));", slot.optional("o1", output("5000"))])),
				slot.optional(
					"boom",
					line("boom", ["IO.println(depth(1_000_000));", slot.optional("o2", output("StackOverflowError"))]),
				),
			),
			iter: stack(
				line("dq", "var stack = new ArrayDeque<Integer>();"),
				line("push", "stack.push(0);"),
				line("while", "while (!stack.isEmpty()) {"),
				line("pop", "    int node = stack.pop();"),
				line("nb", "    for (int nb : adj.get(node))"),
				line("if", "        if (seen.add(nb)) stack.push(nb);"),
				line("close", "}"),
				slot.optional("thread", line("thread", 'new Thread(null, () -> solve(), "big", 1 << 28).start();')),
			),
		}),
		flow: [
			on("frame").focus("fn").cursor("depth(n - 1)"),
			on("Five").slots({ ok: "shown", o1: "shown" }).focus("ok").sound("pop"),
			on("million").slots({ boom: "shown" }).focus("boom"),
			on("throws").slots({ o2: "shown" }).squiggle("depth(1_000_000)", { color: "red" }).sound("error"),
			on("explicit").slots({ view: "iter" }).focus("dq", "push").cursor("ArrayDeque"),
			on("loop").focus("while", "pop", "nb", "if", "close").cursor("stack.pop"),
			on("heap").sound("whoosh"),
			on("Thread").slots({ thread: "shown" }).focus("thread").cursor("new Thread"),
			on("bigger").bright("1 << 28"),
		],
	},
})

const bitOps = section("bit-operators", {
	transcript: `
		\`Integer.toBinaryString\` shows you the bits, so let's use it. Six is one one zero. Three is one one.

		And keeps bits that are on in **both**, giving two.
		Or keeps bits on in **either**, giving seven.
		Exclusive or keeps the bits that **differ**, giving five.

		Tilde flips every bit, including the sign bit on the far left. So not six is minus seven.
	`,
	code: {
		animation: stack(
			line("b6", ["IO.println(Integer.toBinaryString(6));", slot.optional("o1", output("110"))]),
			line("b3", ["IO.println(Integer.toBinaryString(3));", slot.optional("o2", output("11"))]),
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
			slot.optional(
				"not",
				line("bn", [
					"IO.println(Integer.toBinaryString(~6));",
					slot.optional("n1", output("11111111111111111111111111111001")),
				]),
			),
			slot.optional("not", line("dn", ["IO.println(~6);", slot.optional("n2", output("-7"))])),
		),
		flow: [
			on("shows").focus("b6", "b3").cursor("Integer.toBinaryString"),
			on("Six").slots({ o1: "shown" }).focus("b6"),
			on("Three").slots({ o2: "shown" }).focus("b3"),
			on("both").slots({ ops: "shown", a1: "shown" }).focus("b6", "b3", "bop").cursor("&", { nth: 1 }),
			on("two").slots({ a2: "shown" }).focus("bop", "dop").sound("pop"),
			on("either").slots({ op: "or", a1: "hidden", a2: "hidden", r1: "shown" }).focus("b6", "b3", "bop"),
			on("seven").nth(1).slots({ r2: "shown" }).focus("bop", "dop").sound("pop"),
			on("differ").slots({ op: "xor", r1: "hidden", r2: "hidden", x1: "shown" }).focus("b6", "b3", "bop"),
			on("five").slots({ x2: "shown" }).focus("bop", "dop").sound("pop"),
			on("Tilde").slots({ not: "shown", n1: "shown" }).focus("bn").cursor("~6"),
			on("sign").cursor("11111111111111111111111111111001"),
			on("minus").slots({ n2: "shown" }).focus("dn").sound("pop"),
		],
	},
})

const shiftsMasks = section("shifts-and-masks", {
	transcript: `
		Left shift by k multiplies by two to the k, so one shifted left by four is sixteen.
		Right shift divides and keeps the sign. Three arrows is the unsigned shift.
		It fills with zeros, so a negative turns positive.

		Shifts let you touch single bits. To test bit one, shift it down and mask with one.
		Or with a shifted one to set a bit. And with its complement to clear one.
	`,
	code: {
		animation: slot("view", {
			shifts: stack(
				line("l", ["IO.println(1 << 4);", slot.optional("o1", output("16"))]),
				slot.optional("r", line("r", ["IO.println(-16 >> 2);", slot.optional("o2", output("-4"))])),
				slot.optional("u", line("u", ["IO.println(-16 >>> 28);", slot.optional("o3", output("15"))])),
			),
			masks: stack(
				line("m", "int m = 0b1010;"),
				line("chk", ["IO.println((m >> 1) & 1);", slot.optional("c1", output("1"))]),
				slot.optional("set", line("set", "m |= 1 << 0;")),
				slot.optional("clr", line("clr", "m &= ~(1 << 3);")),
				line("pm", [
					"IO.println(Integer.toBinaryString(m));",
					slot.optional("m0", output("1010")),
					slot.optional("m1", output("1011")),
					slot.optional("m2", output("11")),
				]),
			),
		}),
		flow: [
			on("Left").focus("l").cursor("<<"),
			on("sixteen").slots({ o1: "shown" }).sound("pop"),
			on("Right").slots({ r: "shown", o2: "shown" }).focus("r").cursor(">>"),
			on("arrows").slots({ u: "shown" }).focus("u").cursor(">>>"),
			on("positive").slots({ o3: "shown" }).sound("pop"),
			on("single").slots({ view: "masks", m0: "shown" }).focus("m", "pm"),
			on("test").focus("chk").cursor("(m >> 1) & 1"),
			on("mask").nth(1).slots({ c1: "shown" }).sound("pop"),
			on("set").slots({ set: "shown", m0: "hidden", m1: "shown" }).focus("set", "pm").cursor("|="),
			on("clear").slots({ clr: "shown", m1: "hidden", m2: "shown" }).focus("clr", "pm").cursor("~(1 << 3)"),
		],
	},
})

const bitTricks = section("bit-tricks", {
	transcript: `
		A few tricks come up constantly. x and x minus one drops the lowest set bit, so twelve becomes eight.
		\`Integer.bitCount\` counts the ones for you.
		x and minus x keeps only the lowest set bit, which is four. That's the heart of a Fenwick tree.

		And xor cancels itself. If every number appears twice except one, xor them all.
		The pairs vanish and the loner is left, in O of n time and O of one space.
	`,
	code: {
		animation: slot("view", {
			low: stack(
				line("x", "int x = 12;"),
				line("bx", ["IO.println(Integer.toBinaryString(x));", slot.optional("o0", output("1100"))]),
				slot.optional(
					"drop",
					line("drop", ["IO.println(Integer.toBinaryString(x & (x - 1)));", slot.optional("o1", output("1000"))]),
				),
				slot.optional("cnt", line("cnt", ["IO.println(Integer.bitCount(x));", slot.optional("o2", output("2"))])),
				slot.optional("lowp", line("lowp", ["IO.println(x & -x);", slot.optional("o3", output("4"))])),
			),
			xor: stack(
				line("single", "int single = 0;"),
				line("loop", "for (int v : new int[] { 4, 1, 2, 1, 2 }) single ^= v;"),
				line("ps", ["IO.println(single);", slot.optional("o4", output("4"))]),
			),
		}),
		flow: [
			on("constantly").slots({ o0: "shown" }).focus("x", "bx"),
			on("drops").slots({ drop: "shown" }).focus("drop").cursor("x & (x - 1)"),
			on("eight").slots({ o1: "shown" }).sound("pop"),
			on("counts").slots({ cnt: "shown", o2: "shown" }).focus("cnt").cursor("Integer.bitCount"),
			on("keeps").slots({ lowp: "shown" }).focus("lowp").cursor("x & -x"),
			on("four").slots({ o3: "shown" }).sound("pop"),
			on("cancels").slots({ view: "xor" }).focus("single", "loop").cursor("^="),
			on("twice").bright("1, 2", { nth: 2 }),
			on("loner").slots({ o4: "shown" }).focus("ps").sound("success"),
		],
	},
})

const subsets = section("bitmask-subsets", {
	transcript: `
		A mask can stand for a **subset**. Bit i says whether item i is in.
		Five is one zero one, so that's a and c.

		Count from zero up to two to the n, minus one, and every mask is a different subset.
		Test each bit and collect the items that are on.

		That's two to the n subsets, so keep n under about twenty.
		Two to the twenty is a million. Two to the forty is a trillion.
	`,
	code: {
		animation: stack(
			slot.optional(
				"five",
				line("five", ["IO.println(Integer.toBinaryString(5));", slot.optional("o1", output("101"))]),
			),
			line("items", "char[] items = { 'a', 'b', 'c' };"),
			line("n", "int n = items.length;"),
			line("for", "for (int mask = 0; mask < 1 << n; mask++) {  // O(2^n)"),
			line("sub", "    var sub = new StringBuilder();"),
			line("inner", "    for (int i = 0; i < n; i++)"),
			line("if", "        if ((mask >> i & 1) == 1) sub.append(items[i]);"),
			line("print", '    IO.print("[" + sub + "] ");'),
			line("close", ["}", slot.optional("o2", output("[] [a] [b] [ab] [c] [ac] [bc] [abc]"))]),
		),
		flow: [
			on("subset").nth(1).focus("items"),
			on("Five").slots({ five: "shown", o1: "shown" }).focus("five", "items").sound("pop"),
			on("Count").focus("for").cursor("1 << n"),
			on("Test").focus("inner", "if").cursor("mask >> i & 1"),
			on("collect").slots({ o2: "shown" }).focus("print", "close").sound("pop"),
			on("subsets").focus("for").bright("O(2^n)"),
			on("trillion").sound("doom"),
		],
	},
})

export default chapter(
	"dsa-pitfalls",
	"Speed, Overflow and Bits",
	[
		group("dsa-pitfalls-speed", "Fast Input and Output", [fastIo]),
		group("dsa-pitfalls-numbers", "Numbers That Bite", [overflow, boxedEquality, modulo, mathHelpers]),
		group("dsa-pitfalls-stack-bits", "Stack Depth and Bits", [recursionDepth, bitOps, shiftsMasks, bitTricks, subsets]),
	],
	{
		description:
			"Fast I/O, integer overflow, boxed equality, modulo, Math helpers, recursion depth and bit manipulation",
		order: 83,
	},
)

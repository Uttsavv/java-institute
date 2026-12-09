import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const fastIo = section("fast-io", {
	transcript: `
		On competitive programming sites, input can be hundreds of thousands of numbers.
		\`Scanner\` is convenient but slow, because it parses with regular expressions.
		That alone can be the difference between passing and timing out.

		The fast pattern reads whole lines with a \`BufferedReader\`.
		Then a \`StringTokenizer\` breaks each line on spaces, and parseInt turns each token into a number.
		Calling split on the line works too, though it's usually a little slower.

		Output has the same problem. Printing a million numbers one call at a time is slow,
		so wrap System out in a \`PrintWriter\`, which buffers. Or collect everything in a StringBuilder and print once.
		Either way, remember to **flush** at the end. Forget it, and your output may never appear.
	`,
	code: {
		animation: stack(
			line("note", "// input: 3, then 4 5 6 on the next line"),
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
			on("expressions").squiggle("Scanner", { color: "red" }),
			on("BufferedReader").slots({ reader: "fast", fast: "shown" }).focus("sc", "isr", "n").cursor("readLine"),
			on("StringTokenizer").focus("st").cursor("StringTokenizer"),
			on("parseInt").focus("add").cursor("Integer.parseInt", { nth: 2 }),
			on("million").focus("print").cursor("System.out"),
			on("PrintWriter").slots({ out: "shown", printer: "pw" }).focus("out", "print").cursor("PrintWriter"),
			on("flush").slots({ flush: "shown" }).focus("flush").cursor("flush"),
			on("never").slots({ o: "shown" }).sound("success"),
		],
	},
})

const overflow = section("integer-overflow", {
	transcript: `
		An int tops out at \`Integer.MAX_VALUE\`, a bit over two point one billion.
		Problem limits like ten to the ninth blow past that the moment you multiply.

		Multiply fifty thousand by fifty thousand and the result wraps around to a negative number.
		No error, just a wrong answer.

		Storing it in a long doesn't help. The multiplication already happened in int arithmetic, before the assignment.
		The fix is to make one operand a long first. Writing one L times a times b promotes the whole expression to long,
		and you get two point five billion.

		When you'd rather fail loudly, \`Math.multiplyExact\` and \`addExact\` throw an ArithmeticException on overflow instead of wrapping.
	`,
	code: {
		animation: stack(
			line("max", ["IO.println(Integer.MAX_VALUE);", slot.optional("o1", output("2147483647"))]),
			slot.optional("ab", line("ab", "int a = 50_000, b = 50_000;")),
			slot.optional("ab", line("bad", ["IO.println(a * b);", slot.optional("o2", output("-1794967296"))])),
			slot.optional("still", line("still", "long still = a * b;      // still -1794967296")),
			slot.optional("good", line("good", ["IO.println(1L * a * b);", slot.optional("o3", output("2500000000"))])),
			slot.optional("exact", line("exact", "Math.multiplyExact(a, b);  // throws ArithmeticException")),
		),
		flow: [
			on("tops").slots({ o1: "shown" }).cursor("Integer.MAX_VALUE"),
			on("fifty").nth(1).slots({ ab: "shown" }).focus("ab", "bad"),
			on("negative").slots({ o2: "shown" }).sound("derp"),
			on("Storing").slots({ still: "shown" }).focus("still").cursor("long"),
			on("happened").bright("a * b", { nth: 2 }),
			on("operand").slots({ good: "shown" }).focus("good").cursor("1L"),
			on("billion").nth(2).slots({ o3: "shown" }).sound("success"),
			on("loudly").slots({ exact: "shown" }).focus("exact").cursor("Math.multiplyExact"),
		],
	},
})

const overflowTraps = section("overflow-traps", {
	transcript: `
		Two overflow traps hide inside everyday algorithms.

		First, the binary search midpoint. Adding low and high can overflow when both are large,
		and you end up with a negative index. Instead, add half the gap to low.
		The gap always fits, so this midpoint is safe.

		Second, infinity. It's tempting to start distances at \`Integer.MAX_VALUE\`.
		But the moment you add an edge weight to it, it wraps to the most negative int,
		and an unreachable node suddenly looks like the shortest path.
		Either check for infinity before adding, or pick a smaller sentinel like one billion.
		Two of those still add up to less than the maximum, so nothing overflows.
	`,
	code: {
		animation: stack(
			line("lohi", "int lo = 1_500_000_000, hi = 2_000_000_000;"),
			line("mid", [
				"IO.println(",
				slot("calc", { naive: "(lo + hi) / 2", safe: "lo + (hi - lo) / 2" }),
				");",
				slot.optional("o1", output("-397483648")),
				slot.optional("o2", output("1750000000")),
			]),
			slot.optional("inf", line("inf", "int INF = Integer.MAX_VALUE;")),
			slot.optional("inf", line("wrap", ["IO.println(INF + 1);", slot.optional("o3", output("-2147483648"))])),
			slot.optional("sent", line("sent", "int INF2 = 1_000_000_000;  // INF2 + INF2 still fits")),
		),
		flow: [
			on("traps").focus.all(),
			on("midpoint").nth(1).focus("lohi", "mid").cursor("(lo + hi) / 2"),
			on("negative").nth(1).slots({ o1: "shown" }).sound("derp"),
			on("gap").nth(1).slots({ calc: "safe", o1: "hidden" }).cursor("(hi - lo) / 2"),
			on("safe").slots({ o2: "shown" }).sound("success"),
			on("infinity").nth(1).slots({ inf: "shown" }).focus("inf").cursor("Integer.MAX_VALUE"),
			on("weight").focus("wrap").cursor("INF + 1"),
			on("unreachable").slots({ o3: "shown" }).sound("doom"),
			on("sentinel").slots({ sent: "shown" }).focus("sent").bright("1_000_000_000"),
			on("nothing").bright("INF2 + INF2"),
		],
	},
})

const boxedEquality = section("boxed-equality", {
	transcript: `
		Collections hold boxed values, and that sets two traps.

		Comparing two \`Integer\` objects with double equals compares references, not numbers.
		For small values it seems to work, because Java caches boxes from negative one hundred twenty eight
		up to one hundred twenty seven. But a thousand compared with a thousand is false. Two separate boxes.
		This bites when you compare two map lookups with double equals, and your tests only fail on big counts.
		Call equals, or unbox to int first.

		The second trap is null. When a key is missing, get returns null.
		Assigning that to an int unboxes it, and you get a NullPointerException.
		Use getOrDefault, or check containsKey first.
	`,
	code: {
		animation: stack(
			line("small", "Integer a = 127, b = 127;"),
			line("p1", ["IO.println(a == b);", slot.optional("o1", output("true"))]),
			slot.optional("big", line("big", "Integer c = 1000, d = 1000;")),
			slot.optional("big", line("p2", ["IO.println(c == d);", slot.optional("o2", output("false"))])),
			slot.optional("eq", line("p3", ["IO.println(c.equals(d));", slot.optional("o3", output("true"))])),
			slot.optional("map", line("map", "Map<Character, Integer> seen = new HashMap<>();")),
			slot.optional("map", line("get", "int n = seen.get('z');     // NullPointerException")),
			slot.optional("def", line("def", "int m = seen.getOrDefault('z', 0);   // 0")),
		),
		flow: [
			on("references").cursor("==").focus("p1"),
			on("caches").slots({ o1: "shown" }).bright("127", { nth: 1 }),
			on("thousand").nth(1).slots({ big: "shown" }).focus("big", "p2"),
			on("separate").slots({ o2: "shown" }).squiggle("c == d", { color: "red" }).sound("derp"),
			on("Call").slots({ eq: "shown", o3: "shown" }).focus("p3").cursor("equals"),
			on("null").nth(1).slots({ map: "shown" }).focus("map", "get"),
			on("NullPointerException").squiggle("seen.get('z')", { color: "red" }).sound("error"),
			on("getOrDefault").slots({ def: "shown" }).focus("def").cursor("getOrDefault"),
		],
	},
})

const modulo = section("modulo", {
	transcript: `
		Java's remainder operator keeps the sign of the left side.
		So negative seven mod three is minus one, not two.
		That breaks things like wrapping an index around a circular array.
		\`Math.floorMod\` takes the sign of the divisor instead, so with a positive modulus you always land between zero and the modulus minus one.

		Counting problems often ask for the answer modulo ten to the ninth plus seven, because the true answer is astronomically large.
		Fifty factorial alone has sixty five digits.
		The trick is to reduce at every step, not just at the end.
		After a subtraction, add the modulus back before reducing, or use floorMod, so the result never goes negative.
		Keep the running value in a long. It always stays below the modulus,
		so multiplying it by anything under the modulus stays under about ten to the eighteenth, and that fits in a long.
	`,
	code: {
		animation: stack(
			line("rem", ["IO.println(-7 % 3);", slot.optional("o1", output("-1"))]),
			slot.optional("fm", line("fm", ["IO.println(Math.floorMod(-7, 3));", slot.optional("o2", output("2"))])),
			slot.optional("mod", line("mod", "final int MOD = 1_000_000_007;")),
			slot.optional("loop", line("ways", "long ways = 1;")),
			slot.optional("loop", line("for", "for (int i = 1; i <= 50; i++)")),
			slot.optional("loop", line("step", "    ways = ways * i % MOD;     // reduce every step")),
			slot.optional(
				"loop",
				line("p", ["IO.println(ways);   // 50! mod MOD", slot.optional("o3", output("318608048"))]),
			),
		),
		flow: [
			on("sign").nth(1).cursor("%"),
			on("minus").nth(1).slots({ o1: "shown" }).sound("derp"),
			on("circular").focus("rem"),
			on("divisor").slots({ fm: "shown", o2: "shown" }).focus("fm").cursor("Math.floorMod"),
			on("Counting").slots({ mod: "shown" }).focus("mod").bright("1_000_000_007"),
			on("Fifty").slots({ loop: "shown" }).focus("for").bright("50"),
			on("reduce").focus("step").cursor("% MOD"),
			on("running").focus("ways").cursor("long"),
			on("fits").slots({ o3: "shown" }).focus("p").sound("success"),
		],
	},
})

const recursionDepth = section("recursion-depth", {
	transcript: `
		Recursion is natural for trees and graphs, but every call takes a stack frame, and the stack is small.
		With default settings, a tiny method can usually recurse somewhere in the tens of thousands of levels.
		The exact limit depends on the JVM and on how big each frame is.
		A depth first search down a path of a million nodes blows straight past that with a StackOverflowError.

		One fix is to make the stack explicit. Push the start onto an ArrayDeque, then loop:
		pop a node, handle it, and push its neighbors. Your stack now lives on the heap, which is far bigger.

		The other fix, common in competitive programming, runs the solution in a new Thread that asks for a bigger stack,
		here two hundred fifty six megabytes. That size is only a request, and some platforms may ignore it.
	`,
	code: {
		animation: stack(
			line("fn", "int depth(int n) { return n == 0 ? 0 : 1 + depth(n - 1); }"),
			line("ok", "depth(10_000);       // fine"),
			slot.optional("boom", line("boom", "depth(1_000_000);    // StackOverflowError")),
			slot.optional("iter", line("dq", "Deque<Integer> stack = new ArrayDeque<>();")),
			slot.optional("iter", line("push", "stack.push(start);")),
			slot.optional("iter", line("while", "while (!stack.isEmpty()) {")),
			slot.optional("iter", line("pop", "    int node = stack.pop();")),
			slot.optional("iter", line("next", "    // handle node, then push unseen neighbors")),
			slot.optional("iter", line("close", "}")),
			slot.optional("thread", line("thread", 'new Thread(null, () -> solve(), "big", 1 << 28).start();')),
		),
		flow: [
			on("frame").focus("fn").cursor("depth(n - 1)"),
			on("tens").focus("ok"),
			on("million").slots({ boom: "shown" }).focus("boom"),
			on("StackOverflowError").squiggle("depth(1_000_000)", { color: "red" }).sound("error"),
			on("explicit").slots({ iter: "shown" }).focus("dq").cursor("ArrayDeque"),
			on("Push").nth(1).focus("push"),
			on("pop").focus("while", "pop", "next", "close").cursor("stack.pop"),
			on("heap").focus("dq"),
			on("Thread").nth(1).slots({ thread: "shown" }).focus("thread").cursor("new Thread"),
			on("megabytes").bright("1 << 28"),
		],
	},
})

const bitOps = section("bit-operators", {
	transcript: `
		Bit manipulation treats an int as thirty two switches.

		And keeps a bit only when both sides have it, so six and three gives two.
		Or keeps a bit when either side has it, giving seven.
		Exclusive or keeps the bits that differ, giving five.
		Tilde flips every bit, so not six is minus seven.

		Left shift by k multiplies by two to the k.
		Right shift with two arrows divides by a power of two but keeps the sign.
		Three arrows is the unsigned shift. It fills with zeros, so a negative number turns into a positive one.

		With those you can work on bit i of a mask. To check it, shift right by i and mask with one.
		To turn it on, or with one shifted left by i. To clear it, and with the complement of that.
	`,
	code: {
		animation: stack(
			line("note", "// 6 = 0110, 3 = 0011"),
			line("ops", [
				"IO.println(6 ",
				slot("op", { and: "&", or: "|", xor: "^" }),
				" 3);",
				slot.optional("o1", output("2")),
				slot.optional("o2", output("7")),
				slot.optional("o3", output("5")),
			]),
			slot.optional("not", line("not", ["IO.println(~6);", slot.optional("o4", output("-7"))])),
			slot.optional("shl", line("shl", ["IO.println(1 << 4);", slot.optional("o5", output("16"))])),
			slot.optional("shr", line("shr", ["IO.println(-16 >> 2);", slot.optional("o6", output("-4"))])),
			slot.optional("ushr", line("ushr", ["IO.println(-16 >>> 28);", slot.optional("o7", output("15"))])),
			slot.optional("mask", line("mask", "int m = 0b1010;")),
			slot.optional("mask", line("check", "boolean on = ((m >> 1) & 1) == 1;  // check bit 1: true")),
			slot.optional("set", line("set", "m |= 1 << 0;      // set bit 0:   0b1011")),
			slot.optional("clr", line("clr", "m &= ~(1 << 3);   // clear bit 3: 0b0011")),
		),
		flow: [
			on("switches").focus("note"),
			on("both").slots({ o1: "shown" }).focus("ops").cursor("&"),
			on("either").slots({ op: "or", o1: "hidden", o2: "shown" }).cursor("|"),
			on("differ").slots({ op: "xor", o2: "hidden", o3: "shown" }).cursor("^"),
			on("Tilde").slots({ not: "shown", o4: "shown" }).focus("not"),
			on("Left").slots({ shl: "shown", o5: "shown" }).focus("shl"),
			on("arrows").nth(1).slots({ shr: "shown", o6: "shown" }).focus("shr").cursor(">>"),
			on("unsigned").slots({ ushr: "shown", o7: "shown" }).focus("ushr").cursor(">>>"),
			on("mask").nth(1).slots({ mask: "shown" }).focus("mask"),
			on("check").focus("check").cursor("(m >> 1) & 1"),
			on("turn").nth(2).slots({ set: "shown" }).focus("set").cursor("|="),
			on("clear").slots({ clr: "shown" }).focus("clr").cursor("~(1 << 3)"),
		],
	},
})

const bitTricks = section("bit-tricks", {
	transcript: `
		A few bit tricks show up again and again.

		X and x minus one drops the lowest set bit, so twelve becomes eight.
		Repeat it until you reach zero and you've counted the set bits, though \`Integer.bitCount\` does that for you.
		X and negative x keeps only the lowest set bit, which is the heart of a Fenwick tree.

		Exclusive or has a lovely property: any value xored with itself is zero.
		So if every number appears twice except one, xor them all together.
		The pairs cancel, and the single number is left, in O of n time and O of one space.

		Finally, masks can stand for subsets. With n items, every number from zero to two to the n, minus one, is one subset,
		and bit i says whether item i is in it. That's two to the n subsets, so keep n to about twenty.
	`,
	code: {
		animation: slot("view", {
			tricks: stack(
				line("x", "int x = 12;                 // 0b1100"),
				line("drop", ["IO.println(x & (x - 1));", slot.optional("o1", output("8"))]),
				slot.optional("cnt", line("cnt", ["IO.println(Integer.bitCount(x));", slot.optional("o2", output("2"))])),
				slot.optional("low", line("low", ["IO.println(x & -x);", slot.optional("o3", output("4"))])),
				slot.optional("xor", line("single", "int single = 0;")),
				slot.optional("xor", line("loop", "for (int v : new int[] { 4, 1, 2, 1, 2 }) single ^= v;")),
				slot.optional("xor", line("ps", ["IO.println(single);", slot.optional("o4", output("4"))])),
			),
			subsets: stack(
				line("items", "char[] items = { 'a', 'b', 'c' };  int n = items.length;"),
				line("for", "for (int mask = 0; mask < 1 << n; mask++) {  // O(2^n * n)"),
				line("sub", "    var sub = new StringBuilder();"),
				line("inner", "    for (int i = 0; i < n; i++)"),
				line("if", "        if ((mask >> i & 1) == 1) sub.append(items[i]);"),
				line("print", '    IO.print("[" + sub + "] ");'),
				line("close", ["}", slot.optional("o5", output("[] [a] [b] [ab] [c] [ac] [bc] [abc]"))]),
			),
		}),
		flow: [
			on("tricks").focus("x"),
			on("drops").focus("drop").cursor("x & (x - 1)"),
			on("twelve").slots({ o1: "shown" }),
			on("counted").slots({ cnt: "shown", o2: "shown" }).focus("cnt").cursor("Integer.bitCount"),
			on("negative").slots({ low: "shown", o3: "shown" }).focus("low").cursor("x & -x"),
			on("itself").slots({ xor: "shown" }).focus("single", "loop").cursor("^="),
			on("cancel").slots({ o4: "shown" }).focus("ps").sound("success"),
			on("subsets").nth(1).slots({ view: "subsets" }).focus("items", "for").cursor("1 << n"),
			on("bit").nth(1).after("subset").focus("if").cursor("mask >> i & 1"),
			on("twenty").slots({ o5: "shown" }).focus("close").bright("O(2^n * n)"),
		],
	},
})

export default chapter(
	"dsa-pitfalls",
	"Speed, Overflow and Bits",
	[
		group("dsa-pitfalls-speed", "Fast Input and Output", [fastIo]),
		group("dsa-pitfalls-numbers", "Numbers That Bite", [overflow, overflowTraps, boxedEquality, modulo]),
		group("dsa-pitfalls-stack-bits", "Stack Depth and Bits", [recursionDepth, bitOps, bitTricks]),
	],
	{
		description: "Fast I/O, integer overflow, boxed equality, modulo, recursion depth and bit manipulation",
		order: 83,
	},
)

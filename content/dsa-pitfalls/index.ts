import { arr, chapter, diagram, group, line, on, output, pile, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const fastIo = section("fast-io", {
	transcript: `
		Practice sites feed huge inputs and time every run.

		\`Scanner\` is friendly but slow. On big inputs, it alone can blow the time limit.

		The fast way reads a whole line with a \`BufferedReader\`.
		A \`StringTokenizer\` chops it at each space, and \`Integer.parseInt\` turns each piece into a number.

		Feed it \`3\`, then \`4 5 6\`, and it prints \`15\`. More typing, less waiting.
	`,
	code: {
		base: { sysin: "shown" },
		animation: stack(
			line("sc", [
				slot("reader", { slow: "Scanner", fast: "BufferedReader" }),
				" in = new ",
				slot("reader", { slow: "Scanner", fast: "BufferedReader" }),
				"(",
				slot.optional("sysin", "System.in);"),
			]),
			slot.optional("isr", line("isr", "        new InputStreamReader(System.in));")),
			slot.optional("n", line("n", "int n = Integer.parseInt(in.readLine());")),
			slot.optional("st", line("st", "StringTokenizer st =")),
			slot.optional("st", line("st2", "        new StringTokenizer(in.readLine());")),
			slot.optional("sum", line("sum", "long sum = 0;")),
			slot.optional("loop", line("for", "for (int i = 0; i < n; i++)")),
			slot.optional("loop", line("add", "    sum += Integer.parseInt(st.nextToken());")),
			slot.optional("p", line("p", ["IO.println(sum);", slot.optional("o", output("15"))])),
		),
		flow: [
			on("huge").focus("sc"),
			on("Scanner").cursor("Scanner"),
			on("limit").squiggle("Scanner", { color: "red" }).sound("alarm"),
			on("line")
				.nth(1)
				.slots({ reader: "fast", sysin: "hidden", isr: "shown", n: "shown" })
				.focus("sc", "isr", "n")
				.cursor("readLine"),
			on("StringTokenizer").slots({ st: "shown" }).focus("st", "st2").cursor("StringTokenizer"),
			on("Integer.parseInt").slots({ loop: "shown" }).focus("for", "add").cursor("Integer.parseInt", { nth: 2 }),
			on("Feed").nth(2).focus("n"),
			on("4 5 6").slots({ sum: "shown" }).focus("sum", "for", "add"),
			on("15").slots({ p: "shown", o: "shown" }).focus("p").sound("success"),
		],
	},
})

const fastOutput = section("fast-output", {
	transcript: `
		Printing has the same problem. Each print goes out right away, and a million tiny trips add up.

		A \`PrintWriter\` holds output in a **buffer** and sends it in big batches.

		The catch: stop here, and nothing prints.
		Call \`flush\` at the end to push out what's waiting, and there's your output.
	`,
	code: {
		base: { sys: "shown" },
		animation: stack(
			slot.optional("out", line("out", "PrintWriter out =")),
			slot.optional("out", line("out2", "        new PrintWriter(System.out);")),
			line("for", "for (int i = 1; i <= 3; i++)"),
			line("pr", [
				"    ",
				slot.optional("sys", "System."),
				'out.print(i + " ");',
				slot.optional("o0", output("1 2 3")),
			]),
			slot.optional("flush", line("flush", ["out.flush();", slot.optional("o1", output("1 2 3"))])),
		),
		flow: [
			on("Printing").focus("for", "pr").cursor("System.out"),
			on("goes").slots({ o0: "shown" }).bright(".print"),
			on("PrintWriter")
				.slots({ out: "shown", sys: "hidden", o0: "hidden" })
				.focus("out", "out2", "pr")
				.cursor("PrintWriter"),
			on("batches").sound("whoosh"),
			on("nothing").squiggle("out.print", { color: "red" }).sound("derp"),
			on("flush").slots({ flush: "shown" }).focus("flush").cursor("flush"),
			on("output").nth(2).slots({ o1: "shown" }).sound("success"),
		],
	},
})

const overflow = section("integer-overflow", {
	transcript: `
		An \`int\` is like an old mileage counter: it only has so many digits.

		The biggest \`int\` is just over 2 billion. Add \`1\`, and it **rolls over** to the most negative number. No error, no warning.

		Multiplying bites too. \`50_000\` times \`50_000\` is 2.5 billion: a weird negative.
		Storing it in a \`long\` doesn't help, because the multiply already happened as \`int\`.
		Make one side a \`long\` first.
	`,
	code: {
		animation: stack(
			line("mx", "int max = Integer.MAX_VALUE;"),
			line("max", ["IO.println(max);", slot.optional("o1", output("2147483647"))]),
			slot.optional("max1", line("max1", ["IO.println(max + 1);", slot.optional("o2", output("-2147483648"))])),
			slot.optional("a", line("a", "int a = 50_000;")),
			slot.optional("big", line("big", ["long big = ", slot.optional("L", "1L * "), "a * a;"])),
			slot.optional(
				"pb",
				line("pb", [
					"IO.println(big);",
					slot.optional("o3", output("-1794967296")),
					slot.optional("o4", output("2500000000")),
				]),
			),
		),
		flow: [
			on("counter").focus("mx", "max"),
			on("biggest").slots({ o1: "shown" }),
			on("Add").slots({ max1: "shown" }).focus("max1").cursor("+ 1"),
			on("negative").nth(1).slots({ o2: "shown" }),
			on("warning").sound("derp"),
			on("multiply").nth(1).slots({ a: "shown" }).focus("a"),
			on("times").slots({ big: "shown" }).focus("a", "big").cursor("a * a"),
			on("weird").slots({ pb: "shown", o3: "shown" }).focus("big", "pb").sound("derp"),
			on("Storing").cursor("long"),
			on("multiply").nth(2).squiggle("a * a", { color: "red" }),
			on("Make").slots({ L: "shown", o3: "hidden", o4: "shown" }).cursor("1L").sound("whoosh"),
		],
	},
})

const midpoint = section("overflow-midpoint", {
	transcript: `
		Binary search keeps finding the middle of \`lo\` and \`hi\`. The obvious way adds them and halves.

		With \`lo\` at 1.5 billion and \`hi\` at 2 billion, the sum passes the \`int\` limit, and the middle comes out negative.

		The safe way: halve the **gap** and add it to \`lo\`. Same middle, and nothing gets too big.
	`,
	code: {
		animation: stack(
			line("lo", "int lo = 1_500_000_000;"),
			line("hi", "int hi = 2_000_000_000;"),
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
			on("billion").nth(1).focus("lo", "hi"),
			on("sum").focus("mid").squiggle("lo + hi", { color: "red" }),
			on("negative").slots({ o1: "shown" }).focus("mid", "pm").sound("derp"),
			on("halve").nth(2).slots({ m: "good", o1: "hidden" }).focus("mid").cursor("(hi - lo) / 2"),
			on("Same").slots({ o2: "shown" }).focus("mid", "pm").sound("whoosh"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("billion")
			.nth(1)
			.state({ a: arr(["1.5B"], { label: "lo", indices: false }) }),
		on("billion")
			.nth(2)
			.state({ a: arr(["1.5B", "2B"], { label: "lo, hi", indices: false }) }),
		on("sum").state({ b: arr(["3.5B"], { label: "lo + hi", indices: false, tones: { 0: "bad" } }) }),
		on("limit").state({
			b: arr(["3.5B"], { label: "lo + hi", indices: false, tones: { 0: "bad" }, note: "max is 2.1B" }),
		}),
		on("negative").state({ c: arr(["-397M"], { label: "mid", indices: false, tones: { 0: "bad" } }) }),
		on("gap").state({
			b: arr(["0.25B"], { label: "gap / 2", indices: false, tones: { 0: "warn" } }),
			c: null,
		}),
		on("Same").state({ c: arr(["1.75B"], { label: "mid", indices: false, tones: { 0: "good" } }) }),
	]),
})

const boxedEquality = section("boxed-equality", {
	transcript: `
		Lists and maps can't hold a plain \`int\`. They hold an \`Integer\`: an \`int\` packed in a **box**.

		\`==\` on two boxes asks if they're the same box, not the same number.

		Java reuses ready-made boxes for numbers up to \`127\`, so small numbers seem fine.
		\`1000\` gets a fresh box each time, so \`==\` says \`false\`.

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
			on("Integer").focus("small").cursor("Integer"),
			on("==").nth(1).focus("p1").cursor("=="),
			on("ready").bright("127", { nth: 1 }),
			on("small").slots({ o1: "shown" }).sound("pop"),
			on("1000").slots({ big: "shown" }).focus("big", "p2"),
			on("says").slots({ o2: "shown" }).squiggle("c == d", { color: "red" }).sound("derp"),
			on("Compare").slots({ cmp: "equals", o2: "hidden", o3: "shown" }).cursor("equals").sound("whoosh"),
		],
	},
})

const mapNull = section("map-get-null", {
	transcript: `
		You're counting letters with a map, and you ask for one you've never seen.
		The map returns \`null\`: nothing there.

		Store that \`null\` in a plain \`int\`, and there's no number to unpack. Java throws a \`NullPointerException\`.

		\`getOrDefault\` takes a **backup value**. A missing key gives the backup instead of a crash: \`0\`.
	`,
	code: {
		animation: stack(
			line("map", "Map<Character, Integer> m = new HashMap<>();"),
			line("put", "m.put('a', 3);"),
			line("get", [
				"int n = m.",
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
			on("throws").slots({ o1: "shown" }).squiggle("m.get('z')", { color: "red" }).sound("error"),
			on("getOrDefault").slots({ g: "def", o1: "hidden" }).cursor("getOrDefault"),
			on("0").slots({ pn: "shown", o2: "shown" }).focus("get", "pn").sound("whoosh"),
		],
	},
})

const modulo = section("modulo", {
	transcript: `
		Picture 5 seats round a table, \`0\` to \`4\`. From seat \`1\`, step back 3 to land on seat \`3\`.

		\`%\` gives the **remainder**, but keeps the minus sign: \`-2\`. Not a seat. That's the floor.

		\`Math.floorMod\` always lands on a real seat: \`-2\` becomes \`3\`.

		Counting puzzles with giant answers ask for them modulo \`1_000_000_007\`.
		Take the remainder after every multiply: 50 factorial has 65 digits, but this fits in 9.
	`,
	code: {
		animation: stack(
			line("seats", "int seats = 5, at = 1;"),
			line("back", ["int back = ", slot("m", { rem: "(at - 3) % seats", fm: "Math.floorMod(at - 3, seats)" }), ";"]),
			line("p", ["IO.println(back);", slot.optional("o1", output("-2")), slot.optional("o2", output("3"))]),
			slot.optional("mod", line("mod", "final int MOD = 1_000_000_007;")),
			slot.optional("ways", line("ways", "long ways = 1;")),
			slot.optional("loop", line("for", "for (int i = 1; i <= 50; i++)")),
			slot.optional("loop", line("mul", "    ways = ways * i % MOD;")),
			slot.optional("pw", line("pw", ["IO.println(ways);", slot.optional("o3", output("318608048"))])),
		),
		flow: [
			on("table").focus("seats"),
			on("back").focus("back").cursor("at - 3"),
			on("%").cursor("%"),
			on("-2").nth(1).slots({ o1: "shown" }).focus("back", "p").sound("derp"),
			on("floor").squiggle("(at - 3) % seats", { color: "red" }),
			on("Math.floorMod").slots({ m: "fm", o1: "hidden" }).cursor("Math.floorMod"),
			on("becomes").slots({ o2: "shown" }).sound("whoosh"),
			on("answers").slots({ ways: "shown" }).focus("ways"),
			on("modulo").slots({ mod: "shown" }).focus("mod").cursor("1_000_000_007"),
			on("every").slots({ loop: "shown" }).focus("for", "mul").cursor("% MOD"),
			on("factorial").slots({ pw: "shown" }).focus("for", "mul", "pw"),
			on("fits").slots({ o3: "shown" }).focus("pw").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("table").state({ a: arr([0, 1, 2, 3, 4], { label: "seats", indices: false }) }),
		on("From").state({
			a: arr([0, 1, 2, 3, 4], { label: "seats", indices: false, ptr: { at: 1 }, tones: { 1: "on" } }),
		}),
		on("land").state({
			a: arr([0, 1, 2, 3, 4], { label: "seats", indices: false, ptr: { at: 3 }, tones: { 3: "good" }, note: "back 3" }),
		}),
		on("-2")
			.nth(1)
			.state({ a: arr([0, 1, 2, 3, 4], { label: "seats", indices: false, note: "-2: no seat" }) }),
		on("becomes").state({
			a: arr([0, 1, 2, 3, 4], {
				label: "seats",
				indices: false,
				ptr: { at: 3 },
				tones: { 3: "good" },
				note: "floorMod: 3",
			}),
		}),
	]),
})

const recursionDepth = section("recursion-depth", {
	transcript: `
		Each time a method calls itself, Java reserves a little memory for the call: a **stack frame**.
		Frames pile up, and the pile has a size limit.

		5,000 calls deep is fine. 1,000,000 deep throws a \`StackOverflowError\`.

		The fix: keep your own to-do pile in an \`ArrayDeque\`, and loop instead of calling yourself.
		That pile can grow as big as you need.
	`,
	code: {
		animation: slot("view", {
			rec: stack(
				line("fn", "int depth(int n) {"),
				line("body", "    return n == 0 ? 0 : 1 + depth(n - 1);"),
				line("close", "}"),
				slot.optional("ok", line("ok", ["IO.println(depth(5_000));", slot.optional("o1", output("5000"))])),
				slot.optional("boom", line("boom", ["depth(1_000_000);", slot.optional("o2", output("StackOverflowError"))])),
			),
			iter: stack(
				line("dq", "Deque<Integer> todo = new ArrayDeque<>();"),
				line("push", "todo.push(1_000_000);"),
				slot.optional("loop", line("while", "while (!todo.isEmpty()) {")),
				slot.optional("body", line("pop", "    int n = todo.pop();")),
				slot.optional("body", line("if", "    if (n > 0) todo.push(n - 1);")),
				slot.optional("loop", line("wclose", "}")),
				slot.optional("done", line("pd", ['IO.println("done");', slot.optional("o3", output("done"))])),
			),
		}),
		flow: [
			on("itself").nth(1).focus("body").cursor("depth(n - 1)"),
			on("pile").nth(1).focus("fn", "body", "close"),
			on("5,000").slots({ ok: "shown", o1: "shown" }).focus("ok").sound("pop"),
			on("1,000,000").slots({ boom: "shown" }).focus("boom"),
			on("StackOverflowError").slots({ o2: "shown" }).squiggle("depth(1_000_000)", { color: "red" }).sound("error"),
			on("fix").slots({ view: "iter" }).focus("dq", "push"),
			on("pile").nth(3).cursor("ArrayDeque"),
			on("loop").slots({ loop: "shown" }).focus("while", "wclose"),
			on("calling").slots({ body: "shown" }).focus("pop", "if").cursor("todo.push(n - 1)"),
			on("need").slots({ done: "shown", o3: "shown" }).focus("pd").sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("stack")
			.nth(1)
			.state({ a: pile(["n=5000"], { label: "calls", tones: { 0: "on" } }) }),
		on("Frames").state({ a: pile(["n=5000", "n=4999", "n=4998"], { label: "calls" }) }),
		on("limit").state({ a: pile(["n=5000", "n=4999", "n=4998"], { label: "calls", note: "size limit" }) }),
		on("5,000").state({
			a: pile(["n=5000", "n=4999", "n=4998"], {
				label: "calls",
				tones: { 0: "good", 1: "good", 2: "good" },
				note: "5,000: fine",
			}),
		}),
		on("1,000,000").state({
			a: pile(["n=1000000", "n=999999", "n=999998", "..."], { label: "calls", note: "1,000,000 deep" }),
		}),
		on("StackOverflowError").state({
			a: pile(["n=1000000", "n=999999", "n=999998", "..."], {
				label: "calls",
				tones: { 0: "bad", 1: "bad", 2: "bad", 3: "bad" },
				note: "overflow",
			}),
		}),
		on("fix").state({ a: pile(["1000000"], { label: "todo" }) }),
		on("calling").state({ a: pile(["999999"], { label: "todo", tones: { 0: "on" }, note: "pop, push n-1" }) }),
	]),
})

const binary = section("binary-numbers", {
	transcript: `
		Computers store numbers as **bits**: ones and zeros.
		Each place is worth double the one to its right: \`1\`, then \`2\`, then \`4\`, then \`8\`.

		\`Integer.toBinaryString\` shows the bits. \`6\` is \`110\`: a 4 plus a 2.
		\`3\` is \`11\`: a 2 plus a 1.

		Some puzzles get much easier when you can test and combine single bits.
	`,
	code: {
		animation: stack(
			line("n", ["int n = ", slot("v", { v1: "1", v2: "2", v4: "4", v8: "8", v6: "6", v3: "3" }), ";"]),
			line("b", "String bits = Integer.toBinaryString(n);"),
			line("p", [
				"IO.println(bits);",
				slot.optional("o1", output("1")),
				slot.optional("o2", output("10")),
				slot.optional("o4", output("100")),
				slot.optional("o8", output("1000")),
				slot.optional("o6", output("110")),
				slot.optional("o3", output("11")),
			]),
		),
		flow: [
			on("worth").slots({ o1: "shown" }).focus("n", "p"),
			on("then").nth(1).slots({ v: "v2", o1: "hidden", o2: "shown" }),
			on("then").nth(2).slots({ v: "v4", o2: "hidden", o4: "shown" }),
			on("then").nth(3).slots({ v: "v8", o4: "hidden", o8: "shown" }).sound("pop"),
			on("Integer.toBinaryString").focus("b").cursor("Integer.toBinaryString"),
			on("6").slots({ v: "v6", o8: "hidden", o6: "shown" }).focus("n", "p"),
			on("3").slots({ v: "v3", o6: "hidden", o3: "shown" }),
			on("combine").focus.all(),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("worth").state({ a: arr([null, null, null, 1], { label: "worth", indices: false }) }),
		on("then")
			.nth(1)
			.state({ a: arr([null, null, 2, 1], { label: "worth", indices: false }) }),
		on("then")
			.nth(2)
			.state({ a: arr([null, 4, 2, 1], { label: "worth", indices: false }) }),
		on("then")
			.nth(3)
			.state({ a: arr([8, 4, 2, 1], { label: "worth", indices: false }) }),
		on("6").state({
			b: arr([0, 1, 1, 0], { label: "6", indices: false, tones: { 1: "good", 2: "good" }, note: "4 + 2" }),
		}),
		on("3").state({
			b: arr([0, 0, 1, 1], { label: "3", indices: false, tones: { 2: "good", 3: "good" }, note: "2 + 1" }),
		}),
	]),
})

const bitOps = section("bit-operators", {
	transcript: `
		To combine two numbers bit by bit, take \`6\` and \`3\` again.

		\`&\` keeps a bit only when it's on in **both** numbers.
		\`6\` and \`3\` share just the 2s place, so you get \`2\`.

		\`|\` keeps a bit that's on in either one, giving \`7\`.

		\`^\` keeps bits that are on in exactly one. The shared bit drops out, leaving \`5\`.
	`,
	code: {
		animation: stack(
			line("a", "int a = 6;  // 110"),
			line("b", "int b = 3;  // 011"),
			slot.optional(
				"r",
				line("r", [
					"int r = a ",
					slot("op", { and: "&", or: "|", xor: "^" }),
					" b;",
					slot.optional("c1", "  // 010"),
					slot.optional("c2", "  // 111"),
					slot.optional("c3", "  // 101"),
				]),
			),
			slot.optional(
				"p",
				line("p", [
					"IO.println(r);",
					slot.optional("a2", output("2")),
					slot.optional("r2", output("7")),
					slot.optional("x2", output("5")),
				]),
			),
		),
		flow: [
			on("combine").focus("a", "b"),
			on("&").slots({ r: "shown" }).focus("r").cursor("&"),
			on("both").slots({ c1: "shown" }).focus("a", "b", "r"),
			on("get").slots({ p: "shown", a2: "shown" }).focus("r", "p").sound("pop"),
			on("|").slots({ op: "or", c1: "hidden", c2: "shown", a2: "hidden" }).focus("a", "b", "r").cursor("|"),
			on("7").slots({ r2: "shown" }).focus("r", "p").sound("pop"),
			on("^").slots({ op: "xor", c2: "hidden", r2: "hidden" }).focus("r").cursor("^"),
			on("exactly").slots({ c3: "shown" }).focus("a", "b", "r"),
			on("5").slots({ x2: "shown" }).focus("r", "p").sound("pop"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("take").state({
			a: arr([1, 1, 0], { label: "6", indices: false }),
			b: arr([0, 1, 1], { label: "3", indices: false }),
		}),
		on("share").state({
			a: arr([1, 1, 0], { label: "6", indices: false, tones: { 1: "pick" } }),
			b: arr([0, 1, 1], { label: "3", indices: false, tones: { 1: "pick" } }),
		}),
		on("get").state({ c: arr([0, 1, 0], { label: "6 & 3", indices: false, tones: { 1: "good" }, note: "2" }) }),
		on("|").state({
			a: arr([1, 1, 0], { label: "6", indices: false }),
			b: arr([0, 1, 1], { label: "3", indices: false }),
			c: null,
		}),
		on("giving").state({
			c: arr([1, 1, 1], { label: "6 | 3", indices: false, tones: { 0: "good", 1: "good", 2: "good" }, note: "7" }),
		}),
		on("^").state({ c: null }),
		on("exactly").state({
			a: arr([1, 1, 0], { label: "6", indices: false, tones: { 0: "pick" } }),
			b: arr([0, 1, 1], { label: "3", indices: false, tones: { 2: "pick" } }),
		}),
		on("shared").state({
			a: arr([1, 1, 0], { label: "6", indices: false, tones: { 0: "pick", 1: "bad" } }),
			b: arr([0, 1, 1], { label: "3", indices: false, tones: { 1: "bad", 2: "pick" } }),
		}),
		on("5").state({
			c: arr([1, 0, 1], { label: "6 ^ 3", indices: false, tones: { 0: "good", 2: "good" }, note: "5" }),
		}),
	]),
})

const shiftsMasks = section("shifts-and-masks", {
	transcript: `
		**Shifting** slides every bit to the left or right.
		Shift \`1\` left by 3 places, and you get \`1000\`, which is \`8\`.

		That's handy for checking a single bit. \`10\` is \`1010\`. Is bit 1 switched on?
		Shift \`10\` right by 1, so that bit lands at the end. Then use \`& 1\` to keep only that bit.
		\`1\` means yes.

		Bit 2 gives \`0\`, so that one is off.
	`,
	code: {
		animation: stack(
			line("l", ["IO.println(1 << 3);", slot.optional("o1", output("8"))]),
			slot.optional("t", line("t", "int n = 10;  // 1010")),
			slot.optional("c1", line("c1", ["IO.println((n >> 1) & 1);", slot.optional("o3", output("1"))])),
			slot.optional("c2", line("c2", ["IO.println((n >> 2) & 1);", slot.optional("o4", output("0"))])),
		),
		flow: [
			on("Shifting").focus("l"),
			on("Shift").nth(2).cursor("<<"),
			on("8").slots({ o1: "shown" }).sound("pop"),
			on("10").slots({ t: "shown" }).focus("t"),
			on("right").nth(2).slots({ c1: "shown" }).focus("c1").cursor("n >> 1"),
			on("& 1").cursor("& 1"),
			on("yes").slots({ o3: "shown" }).sound("pop"),
			on("gives").slots({ c2: "shown", o4: "shown" }).focus("c2"),
		],
	},
	component: diagram({ a: null, b: null, c: null }, [
		on("Shift")
			.nth(2)
			.state({ a: arr([0, 0, 0, 1], { label: "1", indices: false, tones: { 3: "on" } }) }),
		on("get").state({ a: arr([1, 0, 0, 0], { label: "1 << 3", indices: false, tones: { 0: "on" } }) }),
		on("8").state({ a: arr([1, 0, 0, 0], { label: "1 << 3", indices: false, tones: { 0: "good" }, note: "8" }) }),
		on("10").state({ a: null, b: arr([1, 0, 1, 0], { label: "10", indices: false }) }),
		on("switched").state({
			b: arr([1, 0, 1, 0], { label: "10", indices: false, ptr: { "bit 1": 2 }, tones: { 2: "on" } }),
		}),
		on("right")
			.nth(2)
			.state({ c: arr([0, 1, 0, 1], { label: "10 >> 1", indices: false }) }),
		on("lands").state({ c: arr([0, 1, 0, 1], { label: "10 >> 1", indices: false, tones: { 3: "on" } }) }),
		on("& 1").state({
			c: arr([0, 1, 0, 1], { label: "10 >> 1", indices: false, tones: { 0: "dim", 1: "dim", 2: "dim", 3: "on" } }),
		}),
		on("yes").state({
			c: arr([0, 1, 0, 1], {
				label: "10 >> 1",
				indices: false,
				tones: { 0: "dim", 1: "dim", 2: "dim", 3: "good" },
				note: "1",
			}),
		}),
		on("gives").state({
			b: arr([1, 0, 1, 0], { label: "10", indices: false, ptr: { "bit 2": 1 }, tones: { 1: "on" } }),
			c: arr([0, 0, 1, 0], {
				label: "10 >> 2",
				indices: false,
				tones: { 0: "dim", 1: "dim", 2: "dim", 3: "on" },
				note: "0",
			}),
		}),
	]),
})

const subsets = section("bitmask-subsets", {
	transcript: `
		Packing a lunchbox from an apple, a bun and a cookie? Try every combination.

		Give each food a bit: bit 0 is the apple, bit 1 the bun, bit 2 the cookie.
		Every number from \`0\` to \`7\` is one combination. \`5\` is \`101\`: apple and cookie.

		Count through them, check each bit, and you've listed every **subset**: 8 lunches.
		Each extra food doubles the count.
	`,
	code: {
		animation: stack(
			slot.optional("five", line("five", "String bits = Integer.toBinaryString(5);")),
			slot.optional("five", line("pf", ["IO.println(bits);", slot.optional("o1", output("101"))])),
			line("food", "char[] food = { 'a', 'b', 'c' };"),
			line("for", "for (int mask = 0; mask < 1 << 3; mask++) {"),
			line("sub", '    String pick = "";'),
			line("inner", "    for (int i = 0; i < 3; i++)"),
			line("if", "        if ((mask >> i & 1) == 1)"),
			line("app", "            pick += food[i];"),
			line("print", '    IO.print("[" + pick + "] ");'),
			line("close", ["}", slot.optional("o2", output("[] [a] [b] [ab] [c] [ac] [bc] [abc]"))]),
		),
		flow: [
			on("lunchbox").focus("food"),
			on("0").nth(1).bright("'a'"),
			on("1").nth(1).bright("'b'"),
			on("2").nth(1).bright("'c'"),
			on("7").focus("for").cursor("1 << 3"),
			on("5").slots({ five: "shown", o1: "shown" }).focus("five", "pf").sound("pop"),
			on("apple").nth(3).focus("food"),
			on("Count").focus("for"),
			on("check").focus("inner", "if", "app").cursor("mask >> i & 1"),
			on("listed").slots({ o2: "shown" }).focus("print", "close").sound("pop"),
			on("doubles").focus("for").sound("doom"),
		],
	},
	component: diagram({ a: null }, [
		on("lunchbox").state({ a: arr(["a", "b", "c"], { label: "food" }) }),
		on("0")
			.nth(1)
			.state({ a: arr(["a", "b", "c"], { label: "food", tones: { 0: "on" } }) }),
		on("1")
			.nth(1)
			.state({ a: arr(["a", "b", "c"], { label: "food", tones: { 1: "on" } }) }),
		on("2")
			.nth(1)
			.state({ a: arr(["a", "b", "c"], { label: "food", tones: { 2: "on" } }) }),
		on("7").state({ a: arr(["a", "b", "c"], { label: "food" }) }),
		on("5").state({
			a: arr(["a", "b", "c"], { label: "food", tones: { 0: "good", 2: "good" }, note: "mask 5 = 101" }),
		}),
		on("listed").state({ a: arr(["a", "b", "c"], { label: "food", note: "8 subsets" }) }),
	]),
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

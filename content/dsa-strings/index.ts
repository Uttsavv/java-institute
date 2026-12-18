import { arr, chapter, diagram, group, kv, line, on, output, section, slot, stack } from "@/lib/content"

const PANCAKE = ["p", "a", "n", "c", "a", "k", "e"]
const BANANA = ["b", "a", "n", "a", "n", "a"]
const DIGITS = ["'0'", "'1'", "'2'", "'3'", "'4'", "'5'", "'6'", "'7'"]
const counts = (a: number, b: number, n: number) =>
	kv(
		[
			["[0] a", a],
			["[1] b", b],
			["[13] n", n],
		],
		{ label: "count" },
	)
const countsTone = (a: number, b: number, n: number, key: string, tone: "on" | "good") => ({
	...counts(a, b, n),
	tones: { [key]: tone },
})

// Not in the book: added for DSA practice. Lesson text and examples are original.

const stringBasics = section("string-basics", {
	transcript: `
		Take the word pancake, and pick it apart.

		\`length\` gives \`7\`. \`charAt\` grabs one character by its **index**, counting from \`0\`: index \`3\` is \`c\`.

		\`substring\` cuts a slice. \`0\` to \`3\` gives \`pan\`, since the end is left out. With no end, you get \`cake\`.

		\`indexOf\` finds where \`cake\` starts: \`3\`. \`contains\` answers \`true\`.

		The first two are \`O(1)\`. The others walk the letters: \`O(n)\`. Breakfast is served.
	`,
	code: {
		animation: stack(
			line("s", 'String s = "pancake";'),
			slot.optional("h1", line("h1", "// O(1)")),
			slot.optional("len", line("len", ["IO.println(s.length());", slot.optional("r1", output("7"))])),
			slot.optional("c", line("c", ["IO.println(s.charAt(3));", slot.optional("r2", output("c"))])),
			slot.optional("h2", line("h2", "// O(n)")),
			slot.optional("sub", line("sub", ["IO.println(s.substring(0, 3));", slot.optional("r3", output("pan"))])),
			slot.optional("tail", line("tail", ["IO.println(s.substring(3));", slot.optional("r4", output("cake"))])),
			slot.optional("idx", line("idx", ['IO.println(s.indexOf("cake"));', slot.optional("r5", output("3"))])),
			slot.optional("con", line("con", ['IO.println(s.contains("pan"));', slot.optional("r6", output("true"))])),
		),
		flow: [
			on("pancake").focus("s"),
			on("length").slots({ len: "shown", r1: "shown" }).focus("len").cursor("length").sound("pop"),
			on("grabs").slots({ c: "shown" }).focus("c").cursor("charAt"),
			on("3").nth(1).slots({ r2: "shown" }).sound("pop"),
			on("substring").slots({ sub: "shown" }).focus("sub").cursor("substring"),
			on("0").nth(2).bright("0, 3"),
			on("pan").nth(2).slots({ r3: "shown" }).sound("pop"),
			on("With").slots({ tail: "shown" }).focus("tail"),
			on("cake").nth(1).slots({ r4: "shown" }).sound("pop"),
			on("indexOf").slots({ idx: "shown" }).focus("idx").cursor("indexOf"),
			on("starts").slots({ r5: "shown" }).sound("pop"),
			on("contains").slots({ con: "shown", r6: "shown" }).focus("con").cursor("contains").sound("pop"),
			on("first").slots({ h1: "shown" }).focus("h1", "len", "c"),
			on("others").slots({ h2: "shown" }).focus("h2", "sub", "tail", "idx", "con"),
			on("Breakfast").focus.all().sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("pancake").state({ a: arr(PANCAKE, { label: "s" }) }),
		on("length").state({ a: arr(PANCAKE, { label: "s", note: "length 7" }) }),
		on("0").state({ a: arr(PANCAKE, { label: "s", tones: { 0: "on" } }) }),
		on("3").state({ a: arr(PANCAKE, { label: "s", tones: { 3: "on" } }) }),
		on("substring").state({ a: arr(PANCAKE, { label: "s" }) }),
		on("0")
			.nth(2)
			.state({ a: arr(PANCAKE, { label: "s", span: [0, 2] }) }),
		on("pan")
			.nth(2)
			.state({ a: arr(PANCAKE, { label: "s", span: [0, 2], tones: { 0: "good", 1: "good", 2: "good" } }) }),
		on("left").state({
			a: arr(PANCAKE, { label: "s", span: [0, 2], tones: { 0: "good", 1: "good", 2: "good", 3: "dim" } }),
		}),
		on("With").state({ a: arr(PANCAKE, { label: "s", span: [3, 6] }) }),
		on("cake")
			.nth(1)
			.state({ a: arr(PANCAKE, { label: "s", span: [3, 6], tones: { 3: "good", 4: "good", 5: "good", 6: "good" } }) }),
		on("indexOf").state({ a: arr(PANCAKE, { label: "s" }) }),
		on("starts").state({ a: arr(PANCAKE, { label: "s", ptr: { start: 3 }, tones: { 3: "on" } }) }),
		on("contains").state({ a: arr(PANCAKE, { label: "s", span: [0, 2], tones: { 0: "good", 1: "good", 2: "good" } }) }),
	]),
})

const stringChanges = section("string-changes", {
	since: { version: 11, feature: "strip / repeat", note: "String.strip and String.repeat: Java 11" },
	transcript: `
		A name arrives from a form with stray spaces on both ends.

		\`strip\` cuts them off. \`toLowerCase\` gives \`ana smith\`. \`replace\` swaps each space for an underscore.

		None of these change the original. A string can **never change**, so each call returns a new one.
		The raw text is still \`13\` characters.

		\`repeat\`, from Java 11, copies a string: \`hahaha\`.
		Each of these walks the whole string, so \`O(n)\`.
	`,
	code: {
		animation: stack(
			line("raw", 'String raw = "  Ana Smith  ";'),
			slot.optional("st", line("st", "String s = raw.strip();")),
			slot.optional("st", line("pn", ["IO.println(s);", slot.optional("r1", output("Ana Smith"))])),
			slot.optional("lo", line("lo", ["IO.println(s.toLowerCase());", slot.optional("r2", output("ana smith"))])),
			slot.optional("rep", line("rep", ['IO.println(s.replace(" ", "_"));', slot.optional("r3", output("Ana_Smith"))])),
			slot.optional("len", line("len", ["IO.println(raw.length());", slot.optional("r4", output("13"))])),
			slot.optional("rp", line("rp", ['IO.println("ha".repeat(3));', slot.optional("r5", output("hahaha"))])),
			slot.optional("cx", line("cx", "// each of these calls: O(n)")),
		),
		flow: [
			on("spaces").focus("raw"),
			on("strip").slots({ st: "shown", r1: "shown" }).focus("st", "pn").cursor("strip"),
			on("toLowerCase").slots({ lo: "shown", r2: "shown" }).focus("lo").cursor("toLowerCase"),
			on("replace").slots({ rep: "shown" }).focus("rep").cursor("replace"),
			on("underscore").slots({ r3: "shown" }).sound("pop"),
			on("original").focus("raw"),
			on("13").slots({ len: "shown", r4: "shown" }).focus("raw", "len").sound("pop"),
			on("repeat").slots({ rp: "shown" }).focus("rp").cursor("repeat"),
			on("hahaha").slots({ r5: "shown" }).sound("pop"),
			on("walks").slots({ cx: "shown" }).focus("st", "lo", "rep", "rp", "cx"),
		],
	},
})

const split = section("split-and-join", {
	transcript: `
		Input often arrives as one line, like a shopping list with commas.

		\`split\` chops it at each **separator** and returns an array: \`3\` pieces, and \`items[1]\` is \`milk\`.

		\`String.join\` does the opposite. It glues the pieces with whatever you put between them: \`eggs and milk and jam\`. A strange breakfast.

		Both walk the text once, so \`O(n)\`.
	`,
	code: {
		animation: stack(
			line("line", 'String line = "eggs,milk,jam";'),
			slot.optional("split", line("split", 'String[] items = line.split(",");')),
			slot.optional("len", line("len", ["IO.println(items.length);", slot.optional("o1", output("3"))])),
			slot.optional("one", line("one", ["IO.println(items[1]);", slot.optional("o2", output("milk"))])),
			slot.optional("join", line("join", 'String j = String.join(" and ", items);')),
			slot.optional("pj", line("pj", ["IO.println(j);", slot.optional("o3", output("eggs and milk and jam"))])),
			slot.optional("cx", line("cx", "// split and join: O(n)")),
		),
		flow: [
			on("commas").focus("line").bright(","),
			on("chops").slots({ split: "shown" }).focus("split").cursor("split"),
			on("pieces").nth(1).slots({ len: "shown", o1: "shown" }).focus("split", "len"),
			on("milk").nth(1).slots({ one: "shown", o2: "shown" }).focus("one"),
			on("opposite").slots({ join: "shown" }).focus("join").cursor("String.join"),
			on("between").bright('" and "'),
			on("eggs").slots({ pj: "shown", o3: "shown" }).focus("join", "pj").sound("pop"),
			on("walk").slots({ cx: "shown" }).focus("split", "join", "cx"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("chops").state({ a: arr(["eggs", "milk", "jam"], { label: "items" }) }),
		on("pieces").state({ a: arr(["eggs", "milk", "jam"], { label: "items", note: "length 3" }) }),
		on("milk").state({ a: arr(["eggs", "milk", "jam"], { label: "items", tones: { 1: "on" } }) }),
		on("opposite").state({ a: arr(["eggs", "milk", "jam"], { label: "items" }) }),
		on("between").state({
			b: arr(["eggs", "and", "milk", "and", "jam"], { label: "j", indices: false, tones: { 1: "warn", 3: "warn" } }),
		}),
		on("eggs").state({
			b: arr(["eggs", "and", "milk", "and", "jam"], {
				label: "j",
				indices: false,
				tones: { 0: "good", 1: "good", 2: "good", 3: "good", 4: "good" },
			}),
		}),
	]),
})

const stringEquality = section("string-equality", {
	transcript: `
		The most famous Java bug: two strings hold the same letters, yet \`==\` says \`false\`.

		\`==\` asks whether they're the very same **object**, not whether they spell the same thing.

		Two strings typed into your code share one object, so it seems to work.
		A string built while the program runs, like a substring, is a new object. Now \`==\` says \`false\`.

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
		Build \`01234\` from the numbers \`0\` to \`4\`.

		\`+=\` looks innocent. But strings never change, so each \`+=\` copies everything so far.
		That's \`O(n)\` per loop, and long loops crawl.

		A \`StringBuilder\` is a string you're **allowed to change**. \`append\` adds to the end without copying: \`O(1)\`.
		\`toString\` turns it back into a normal string.
	`,
	code: {
		animation: stack(
			line("decl", slot("d", { slow: 'String s = "";', fast: "StringBuilder sb = new StringBuilder();" })),
			line("loop", "for (int i = 0; i < 5; i++)"),
			line("body", [
				"    ",
				slot("b", { slow: "s += i;      ", fast: "sb.append(i);" }),
				" // ",
				slot("bc", { slow: "O(n)", fast: "O(1)" }),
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
			on("innocent").focus("loop", "body").cursor("s += i"),
			on("copies").squiggle("s += i", { color: "red" }),
			on("crawl").bright("O(n)").sound("derp"),
			on("StringBuilder").slots({ d: "fast" }).focus("decl").cursor("StringBuilder").sound("whoosh"),
			on("append").slots({ b: "fast", bc: "fast" }).focus("loop", "body").cursor("sb.append"),
			on("toString").slots({ pv: "fast" }).focus("p").cursor("toString"),
		],
	},
})

const builderEdits = section("builder-edits", {
	transcript: `
		A \`StringBuilder\` can edit anywhere. You typed \`stresed\`, missing an \`s\`.

		\`insert\` puts an \`s\` at index \`4\`. Fixed.

		\`reverse\` flips it: \`desserts\`. Stressed backwards. Coincidence? Probably not.

		\`deleteCharAt\` drops one character. Remove the last, and you get \`dessert\`.

		These shift the other letters, so they're \`O(n)\`.
	`,
	code: {
		animation: stack(
			line("decl", "StringBuilder sb ="),
			line("decl2", '    new StringBuilder("stresed");'),
			slot.optional("ins", line("ins", "sb.insert(4, 's');                // O(n)")),
			slot.optional("pi", line("pi", ["IO.println(sb);", slot.optional("r1", output("stressed"))])),
			slot.optional("rev", line("rev", "sb.reverse();                     // O(n)")),
			slot.optional("pr", line("pr", ["IO.println(sb);", slot.optional("r2", output("desserts"))])),
			slot.optional("del", line("del", "sb.deleteCharAt(sb.length() - 1); // O(n)")),
			slot.optional("pd", line("pd", ["IO.println(sb);", slot.optional("r3", output("dessert"))])),
		),
		flow: [
			on("StringBuilder").focus("decl", "decl2").cursor("StringBuilder"),
			on("missing").bright('"stresed"').sound("derp"),
			on("insert").slots({ ins: "shown" }).focus("ins").cursor("insert"),
			on("fixed").slots({ pi: "shown", r1: "shown" }).focus("ins", "pi").sound("success"),
			on("reverse").slots({ rev: "shown" }).focus("rev").cursor("reverse"),
			on("desserts").slots({ pr: "shown", r2: "shown" }).focus("rev", "pr").sound("pop"),
			on("deleteCharAt").slots({ del: "shown" }).focus("del").cursor("deleteCharAt"),
			on("dessert").nth(2).slots({ pd: "shown", r3: "shown" }).focus("del", "pd").sound("pop"),
			on("shift").focus("ins", "rev", "del").bright("O(n)"),
		],
	},
	component: diagram({ a: arr(["s", "t", "r", "e", "s", "e", "d"], { label: "sb" }) }, [
		on("insert").state({ a: arr(["s", "t", "r", "e", "s", "e", "d"], { label: "sb", ptr: { here: 4 } }) }),
		on("Fixed").state({ a: arr(["s", "t", "r", "e", "s", "s", "e", "d"], { label: "sb", tones: { 4: "good" } }) }),
		on("flips").state({ a: arr(["d", "e", "s", "s", "e", "r", "t", "s"], { label: "sb" }) }),
		on("last").state({ a: arr(["d", "e", "s", "s", "e", "r", "t", "s"], { label: "sb", tones: { 7: "bad" } }) }),
		on("dessert")
			.nth(2)
			.state({ a: arr(["d", "e", "s", "s", "e", "r", "t"], { label: "sb" }) }),
	]),
})

const charArrays = section("char-arrays", {
	transcript: `
		Are listen and silent made of the same letters? Words like that are **anagrams**.

		You can't sort a string, but you can sort an array. \`toCharArray\` copies the letters into a \`char\` array.

		\`Arrays.sort\` puts them in alphabetical order. That costs \`O(n log n)\`.

		\`new String\` turns them back into text: \`eilnst\`.
		Both arrays match, so \`Arrays.equals\` says \`true\`. Silent was listening all along.
	`,
	code: {
		animation: stack(
			line("a", 'char[] a = "listen".toCharArray(); // O(n)'),
			line("b", 'char[] b = "silent".toCharArray(); // O(n)'),
			slot.optional("sort", line("sa", "Arrays.sort(a); // O(n log n)")),
			slot.optional("sort", line("sb", "Arrays.sort(b); // O(n log n)")),
			slot.optional("ps", line("ps", ["IO.println(new String(a));", slot.optional("r1", output("eilnst"))])),
			slot.optional("eq", line("eq", ["IO.println(Arrays.equals(a, b));", slot.optional("r2", output("true"))])),
		),
		flow: [
			on("listen").focus("a", "b"),
			on("toCharArray").focus("a", "b").cursor("toCharArray"),
			on("Arrays.sort").slots({ sort: "shown" }).focus("sa", "sb").cursor("Arrays.sort"),
			on("costs").bright("O(n log n)"),
			on("new String").slots({ ps: "shown" }).focus("ps").cursor("new String"),
			on("eilnst").slots({ r1: "shown" }).sound("pop"),
			on("match").slots({ eq: "shown" }).focus("eq").cursor("Arrays.equals"),
			on("true").slots({ r2: "shown" }).sound("success"),
		],
	},
	component: diagram({ a: arr(["l", "i", "s", "t", "e", "n"], { label: "a" }), b: null }, [
		on("silent").state({ b: arr(["s", "i", "l", "e", "n", "t"], { label: "b" }) }),
		on("Arrays.sort").state({ a: arr(["e", "i", "l", "n", "s", "t"], { label: "a" }) }),
		on("alphabetical").state({ b: arr(["e", "i", "l", "n", "s", "t"], { label: "b" }) }),
		on("match").state({
			a: arr(["e", "i", "l", "n", "s", "t"], {
				label: "a",
				tones: { 0: "good", 1: "good", 2: "good", 3: "good", 4: "good", 5: "good" },
			}),
			b: arr(["e", "i", "l", "n", "s", "t"], {
				label: "b",
				tones: { 0: "good", 1: "good", 2: "good", 3: "good", 4: "good", 5: "good" },
			}),
		}),
	]),
})

const characterHelpers = section("character-helpers", {
	transcript: `
		A password checker looks at one character at a time.

		The \`Character\` class helps. For \`'7'\`, \`isDigit\` says \`true\` and \`isLetter\` says \`false\`.
		\`isLetterOrDigit\` spots symbols: \`'!'\` is neither.

		\`toUpperCase\` turns \`'q'\` into a capital \`'Q'\`.

		Characters are secretly **numbers**, and the digits sit side by side.
		\`c - '0'\` turns \`'7'\` into the real number \`7\`. All of these are \`O(1)\`.
	`,
	code: {
		animation: stack(
			line("c", "char c = '7';"),
			slot.optional("dg", line("dg", ["IO.println(Character.isDigit(c));", slot.optional("r1", output("true"))])),
			slot.optional("lt", line("lt", ["IO.println(Character.isLetter(c));", slot.optional("r2", output("false"))])),
			slot.optional("ld", line("ld", "boolean ok = Character.isLetterOrDigit('!');")),
			slot.optional("pl", line("pl", ["IO.println(ok);", slot.optional("r3", output("false"))])),
			slot.optional("up", line("up", "char big = Character.toUpperCase('q');")),
			slot.optional("pu", line("pu", ["IO.println(big);", slot.optional("r4", output("Q"))])),
			slot.optional("mi", line("mi", ["IO.println(c - '0');", slot.optional("r5", output("7"))])),
			slot.optional("cx", line("cx", "// all of these: O(1)")),
		),
		flow: [
			on("password").focus("c"),
			on("7").nth(1).focus("c").bright("'7'"),
			on("isDigit").slots({ dg: "shown", r1: "shown" }).focus("dg").cursor("isDigit").sound("pop"),
			on("isLetter").slots({ lt: "shown", r2: "shown" }).focus("lt").cursor("isLetter"),
			on("isLetterOrDigit").slots({ ld: "shown" }).focus("ld").cursor("isLetterOrDigit"),
			on("neither").slots({ pl: "shown", r3: "shown" }).focus("ld", "pl").sound("pop"),
			on("toUpperCase").slots({ up: "shown" }).focus("up").cursor("toUpperCase"),
			on("capital").slots({ pu: "shown", r4: "shown" }).focus("up", "pu").sound("pop"),
			on("c - '0'").slots({ mi: "shown" }).focus("mi").cursor("c - '0'"),
			on("real").slots({ r5: "shown" }).sound("success"),
			on("these").slots({ cx: "shown" }).focus.all(),
		],
	},
	component: diagram({ a: null }, [
		on("side").state({ a: arr(DIGITS, { label: "chars" }) }),
		on("c - '0'").state({ a: arr(DIGITS, { label: "chars", tones: { 0: "pick", 7: "on" } }) }),
		on("real").state({ a: arr(DIGITS, { label: "chars", tones: { 0: "pick", 7: "good" }, note: "7 apart" }) }),
	]),
})

const letterIndex = section("letter-index", {
	transcript: `
		How often does each letter appear in banana? With only lowercase letters, there's a lighter trick than a \`HashMap\`.

		Make an \`int\` array with \`26\` slots, one per letter.
		Just like with digits, \`c - 'a'\` turns \`'a'\` into \`0\`, \`'b'\` into \`1\`, and so on up to \`'z'\`.

		Add \`1\` to that slot for each letter: one **pass**, so \`O(n)\`.
		Banana has 3 a's, 1 b and 2 n's.
	`,
	code: {
		animation: stack(
			line("count", "int[] count = new int[26];"),
			slot.optional("cx", line("cx", "// one pass: O(n)")),
			slot.optional("loop", line("loop", 'for (char c : "banana".toCharArray())')),
			slot.optional("loop", line("inc", "    count[c - 'a']++;")),
			slot.optional("pa", line("pa", ["IO.println(count[0]);", slot.optional("oa", output("3"))])),
			slot.optional("pb", line("pb", ["IO.println(count[1]);", slot.optional("ob", output("1"))])),
			slot.optional("pn", line("pn", ["IO.println(count[13]);", slot.optional("o13", output("2"))])),
		),
		flow: [
			on("banana").nth(1).focus("count"),
			on("26").bright("26"),
			on("c - 'a'").slots({ loop: "shown" }).focus("loop", "inc").cursor("c - 'a'"),
			on("Add").focus("inc").cursor("++"),
			on("pass").slots({ cx: "shown" }).focus("cx", "loop"),
			on("Banana").nth(2).slots({ pa: "shown", oa: "shown" }).focus("pa").sound("pop"),
			on("1").nth(3).slots({ pb: "shown", ob: "shown" }).focus("pb"),
			on("2").slots({ pn: "shown", o13: "shown" }).focus("pn"),
		],
	},
	component: diagram({ a: null, b: null }, [
		on("banana").state({ a: arr(BANANA, { label: "word" }) }),
		on("26").state({ b: counts(0, 0, 0) }),
		on("0").state({ b: countsTone(0, 0, 0, "[0] a", "on") }),
		on("1").state({ b: countsTone(0, 0, 0, "[1] b", "on") }),
		on("Add").state({
			a: arr(BANANA, { label: "word", ptr: { c: 0 }, tones: { 0: "on" } }),
			b: countsTone(0, 1, 0, "[1] b", "on"),
		}),
		on("each")
			.nth(2)
			.state({
				a: arr(BANANA, { label: "word", ptr: { c: 1 }, tones: { 1: "on" } }),
				b: countsTone(1, 1, 0, "[0] a", "on"),
			}),
		on("pass").state({
			a: arr(BANANA, { label: "word", tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim", 4: "dim", 5: "dim" } }),
			b: counts(3, 1, 2),
		}),
		on("Banana")
			.nth(2)
			.state({ b: countsTone(3, 1, 2, "[0] a", "good") }),
		on("1")
			.nth(3)
			.state({ b: countsTone(3, 1, 2, "[1] b", "good") }),
		on("2").state({ b: countsTone(3, 1, 2, "[13] n", "good") }),
	]),
})

const numberHelpers = section("number-helpers", {
	transcript: `
		Input often arrives as text, like the score \`"42"\`.

		\`Integer.parseInt\` turns it into an \`int\`, so adding \`8\` gives \`50\`.
		\`String.valueOf\` goes back to text. Now \`+ 8\` glues on an \`8\`: \`428\`. Oops.

		\`Math.max\` keeps the bigger: \`9\`. \`Math.min\` keeps the smaller: \`3\`. \`Math.abs\` drops the minus: \`5\`.

		\`Integer.MAX_VALUE\` is the biggest \`int\`, a great start when you hunt for a minimum. Any real number beats it.
	`,
	code: {
		animation: stack(
			line("parse", 'int score = Integer.parseInt("42");'),
			slot.optional("p1", line("p1", ["IO.println(score + 8);", slot.optional("r1", output("50"))])),
			slot.optional("vo", line("vo", "String text = String.valueOf(score);")),
			slot.optional("p2", line("p2", ["IO.println(text + 8);", slot.optional("r2", output("428"))])),
			slot.optional("mx", line("mx", ["IO.println(Math.max(3, 9));", slot.optional("r3", output("9"))])),
			slot.optional("mn", line("mn", ["IO.println(Math.min(3, 9));", slot.optional("r4", output("3"))])),
			slot.optional("ab", line("ab", ["IO.println(Math.abs(-5));", slot.optional("r5", output("5"))])),
			slot.optional("best", line("best", "int best = Integer.MAX_VALUE;")),
			slot.optional("pm", line("pm", ["IO.println(Math.min(best, 12));", slot.optional("r6", output("12"))])),
		),
		flow: [
			on("score").focus("parse").bright('"42"'),
			on("Integer.parseInt").cursor("Integer.parseInt"),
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
		Java knows 2 is smaller than 5. But is washing smaller than cooking? With chores, Java can't guess.

		A **Comparator** is a rule that decides which of two things goes first.
		\`Comparator.comparingInt\` builds one from a number, here each chore's cost.
		Sort with it, and the cheapest chore comes first.

		Add \`reversed\`, and the priciest comes first.
	`,
	code: {
		animation: stack(
			line("rec", "record Task(String name, int cost) {}"),
			line("list", "var tasks = new ArrayList<>(List.of("),
			line("t1", '    new Task("wash", 3),'),
			line("t2", '    new Task("cook", 5),'),
			line("t3", '    new Task("shop", 1)));'),
			slot.optional("sort", line("sort", "tasks.sort(Comparator.comparingInt(")),
			slot.optional("sort", line("sort2", ["    Task::cost)", slot.optional("rev", ".reversed()"), ");"])),
			slot.optional("p", line("loop", "for (Task t : tasks)")),
			slot.optional(
				"p",
				line("pr", [
					'    IO.print(t.name() + " ");',
					slot.optional("o1", output("shop wash cook")),
					slot.optional("o2", output("cook wash shop")),
				]),
			),
		),
		flow: [
			on("knows").focus("rec"),
			on("chores").focus("list", "t1", "t2", "t3"),
			on("guess").sound("derp"),
			on("rule").nth(1).slots({ sort: "shown" }).focus("sort", "sort2"),
			on("Comparator.comparingInt").cursor("Comparator.comparingInt"),
			on("cost").nth(1).cursor("Task::cost"),
			on("cheapest").slots({ p: "shown", o1: "shown" }).focus("loop", "pr").sound("pop"),
			on("reversed")
				.slots({ rev: "shown", o1: "hidden", o2: "shown" })
				.focus("sort", "sort2", "loop", "pr")
				.cursor(".reversed()")
				.sound("whoosh"),
		],
	},
})

const ties = section("comparator-ties", {
	since: { version: 16, feature: "Records", note: "Records and stream.toList(): Java 16. var: Java 10" },
	transcript: `
		What if two chores tie? Wash and dust both cost \`3\`.

		With only cost to go on, Java keeps tied items in their starting order: wash before dust.
		Often you want a **tiebreaker**, like goals splitting teams level on points.

		\`thenComparing\` adds a second rule: when costs tie, sort by name. Now dust comes first.
	`,
	code: {
		animation: stack(
			line("list", "var tasks = new ArrayList<>(List.of("),
			line("t1", '    new Task("wash", 3),'),
			line("t2", '    new Task("cook", 5),'),
			line("t3", '    new Task("dust", 3)));'),
			line("sort", "tasks.sort(Comparator.comparingInt("),
			line("sort2", ["    Task::cost)", slot("e1", { done: ");", more: "" })]),
			slot.optional("tieBy", line("then", "    .thenComparing(Task::name));")),
			line("loop", "for (Task t : tasks)"),
			line("pr", [
				'    IO.print(t.name() + " ");',
				slot.optional("o1", output("wash dust cook")),
				slot.optional("o2", output("dust wash cook")),
			]),
		),
		flow: [
			on("both").focus("t1", "t3").bright("3", { nth: 1 }).bright("3", { nth: 2 }),
			on("order").slots({ o1: "shown" }).focus("sort", "sort2", "loop", "pr"),
			on("tiebreaker").sound("pop"),
			on("thenComparing").slots({ e1: "more", tieBy: "shown" }).focus("sort", "sort2", "then").cursor("thenComparing"),
			on("dust").nth(3).slots({ o1: "hidden", o2: "shown" }).focus("then", "loop", "pr").sound("whoosh"),
		],
	},
})

const safeCompare = section("safe-compare", {
	transcript: `
		Sort meetings by their start time.

		You can write the rule as a **lambda**: it takes two meetings and returns a number. Negative means the first goes first.

		A popular shortcut subtracts the two starts. It works here.
		But an \`int\` holds only about 2 billion. With huge numbers, subtraction can wrap around to the wrong sign, and the sort is quietly wrong.

		\`Integer.compare\` does the job safely.
	`,
	code: {
		animation: stack(
			line("decl", "int[][] meet = {{9, 10}, {7, 8}, {8, 9}};"),
			line("sort", "Arrays.sort(meet,"),
			line("sort2", [
				"    (a, b) -> ",
				slot("cmp", { minus: "a[0] - b[0]", safe: "Integer.compare(a[0], b[0])" }),
				");",
			]),
			line("loop", "for (int[] m : meet)"),
			line("p", ['    IO.print(m[0] + " ");', slot.optional("o1", output("7 8 9"))]),
			slot.optional("big", line("big", "int big = 2_000_000_000;")),
			slot.optional("ov", line("ov", ["IO.println(-big - big);", slot.optional("o2", output("294967296"))])),
		),
		flow: [
			on("meetings").nth(1).focus("decl"),
			on("lambda").focus("sort", "sort2").cursor("(a, b) ->"),
			on("Negative").bright("a[0] - b[0]"),
			on("subtract").cursor("a[0] - b[0]"),
			on("works").slots({ o1: "shown" }).focus("sort", "sort2", "loop", "p").sound("pop"),
			on("huge").slots({ big: "shown" }).focus("big"),
			on("subtraction").slots({ ov: "shown" }).focus("big", "ov"),
			on("wrap").slots({ o2: "shown" }).sound("derp"),
			on("quietly").squiggle("a[0] - b[0]", { color: "red" }).focus("sort", "sort2"),
			on("Integer.compare")
				.slots({ cmp: "safe" })
				.focus("sort", "sort2", "loop", "p")
				.cursor("Integer.compare")
				.sound("whoosh"),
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

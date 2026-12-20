import { chapter, diagram, group, kv, line, obj, on, output, refs, section, slot, stack } from "@/lib/content"

// Follows "null" in Modern Java by Ethan McCue (https://javabook.mccue.dev/null, Apache-2.0).
// Lesson text and examples are original.

const nullIntro = section("what-is-null", {
	transcript: `
		Java has a special value called **null**. It means "no value here", and you can assign it
		to most types, like strings and arrays.

		Print a null variable and you'll just see the word null.

		There's one big exception. The primitive types, like int, double, char and boolean, can't hold null.
		Try it, and Java won't compile your program. Those types always hold a real value.
	`,
	code: {
		animation: stack(
			line("s", "String nickname = null;"),
			line("a", "int[] scores = null;"),
			slot.optional("p", line("p", ["IO.println(nickname);", slot.optional("o1", output("null"))])),
			slot.optional("bad", line("bad", ["int age = null;", slot.optional("err", "  // error!")])),
		),
		flow: [
			on("null").nth(1).bright("null", { nth: 1 }),
			on("strings").focus("s", "a"),
			on("Print").slots({ p: "shown", o1: "shown" }).focus("p"),
			on("exception").slots({ bad: "shown" }).focus("bad"),
			on("primitive").cursor("int", { nth: 2 }),
			on("compile").slots({ err: "shown" }).squiggle("null", { nth: 4, color: "red" }).sound("error"),
		],
	},
	component: diagram({ a: refs({ nickname: "" }), b: null }, [
		on("null")
			.nth(1)
			.state({ a: refs({ nickname: null }, {}, { tones: { nickname: "on" }, note: "no value here" }) }),
		on("strings").state({ a: refs({ nickname: null, scores: null }, {}, { note: "String, int[]" }) }),
		on("Print").state({
			a: refs({ nickname: null, scores: null }, {}, { tones: { nickname: "on" }, note: "prints null" }),
		}),
		on("exception").state({ b: refs({ age: "null" }, {}, { tones: { age: "warn" }, note: "an int?" }) }),
		on("compile").state({ b: refs({ age: "null" }, {}, { tones: { age: "bad" }, note: "won't compile" }) }),
		on("real").state({ b: refs({ age: "null" }, {}, { tones: { age: "bad" }, note: "an int can't hold null" }) }),
	]),
})

const nullMeanings = section("null-absent-or-unknown", {
	transcript: `
		So when would you use null? There are two common meanings.

		The first is **absence**. Some things genuinely don't exist. A pet with no middle name
		doesn't have one, and never will. Null says exactly that.

		The second is **unknown**. You don't know the value yet, but you will.
		Before the user answers your question, their city is unknown. Unlike a plain delayed assignment,
		you're allowed to use the variable while it's null. Later, you fill in the real value.
	`,
	code: {
		animation: stack(
			line("first", 'String first = "Biscuit";'),
			line("middle", "String middle = null;  // there isn't one"),
			line("blank", ""),
			line("city", "String city = null;    // not known yet"),
			slot.optional("ask", line("ask", 'city = IO.readln("Your city? ");')),
		),
		flow: [
			on("absence").focus("first", "middle"),
			on("middle").nth(1).cursor("null", { nth: 1 }),
			on("unknown").nth(1).focus("city"),
			on("allowed").cursor("null", { nth: 2 }),
			on("fill").slots({ ask: "shown" }).focus("ask").sound("pop"),
		],
	},
	component: diagram({ a: refs({ first: "@f" }, { f: obj("String", { "": '"Biscuit"' }) }), b: null }, [
		on("absence").state({
			a: refs(
				{ first: "@f", middle: null },
				{ f: obj("String", { "": '"Biscuit"' }) },
				{
					tones: { middle: "dim" },
					note: "absent",
				},
			),
		}),
		on("unknown")
			.nth(1)
			.state({ b: refs({ city: null }, {}, { tones: { city: "warn" }, note: "not known yet" }) }),
		on("allowed").state({ b: refs({ city: null }, {}, { tones: { city: "warn" }, note: "usable while null" }) }),
		on("fill").state({
			b: refs({ city: "@c" }, { c: obj("String", { "": '"Oslo"' }) }, { tones: { city: "good" }, note: "filled in" }),
		}),
	]),
})

const greetings = (o: Parameters<typeof kv>[1] = {}) =>
	kv(
		[
			["null", "Hi first"],
			["else", "Hi first middle"],
		],
		o,
	)

const checking = section("checking-for-null", {
	transcript: `
		When a value might be null, check before you rely on it. Compare it to null with double equals.

		This method greets a pet by name. If there's no middle name, it skips that part.
		Otherwise it includes it.

		Call it with a middle name, and you get all three words.
		Pass null instead, and you just get the first name.
	`,
	code: {
		animation: stack(
			line("sig", "void greet(String first, String middle) {"),
			line("if", "    if (middle == null) {"),
			line("a", '        IO.println("Hi " + first);'),
			line("else", "    } else {"),
			line("b", '        IO.println("Hi " + first + " " + middle);'),
			line("end", "    }"),
			line("close", "}"),
			slot.optional("c1", line("c1", ['greet("Biscuit", "Von");', slot.optional("o1", output("Hi Biscuit Von"))])),
			slot.optional("c2", line("c2", ['greet("Biscuit", null);', slot.optional("o2", output("Hi Biscuit"))])),
		),
		flow: [
			on("Compare").focus("if").cursor("=="),
			on("skips").focus("if", "a"),
			on("Otherwise").focus("else", "b"),
			on("Call").slots({ c1: "shown", o1: "shown" }).focus("c1"),
			on("Pass").slots({ c2: "shown", o2: "shown" }).focus("c2").sound("pop"),
		],
	},
	component: diagram({ a: refs({ middle: null }, {}, { note: "might be null" }), b: null }, [
		on("Compare").state({ a: refs({ middle: null }, {}, { tones: { middle: "on" }, note: "== null?" }) }),
		on("skips").state({ b: greetings({ tones: { null: "on" } }) }),
		on("Otherwise").state({ b: greetings({ tones: { else: "on" } }) }),
		on("Call").state({
			a: refs({ middle: "@m" }, { m: obj("String", { "": '"Von"' }) }, { tones: { middle: "good" } }),
			b: greetings({ tones: { else: "good" } }),
		}),
		on("Pass").state({
			a: refs({ middle: null }, {}, { tones: { middle: "warn" }, note: "null" }),
			b: greetings({ tones: { null: "good" } }),
		}),
	]),
})

const npe = section("null-pointer-exception", {
	since: { version: 15, feature: "Helpful NPE messages", note: "Added in 14 behind a flag, on by default since 15" },
	transcript: `
		Forget to check, and things go wrong. Asking a null for anything, like its length, crashes your program.

		The crash is called a **NullPointerException**. You'll see it a lot, so learn to read it.
		The message tells you what you tried to do, call length, and which variable was null.
		Here it's \`word\`. That points you straight at the bug.
	`,
	code: {
		animation: stack(
			line("decl", "String word = null;"),
			line("len", "IO.println(word.length());"),
			slot.optional("e1", line("e1", '// Exception in thread "main"')),
			slot.optional("e1", line("e1b", "//   java.lang.NullPointerException:")),
			slot.optional("e2", line("e2", '//   Cannot invoke "String.length()" because "word" is null')),
		),
		flow: [
			on("Asking").focus("len").cursor("length()", { persist: true }),
			on("crashes").focus("len").sound("doom"),
			on("NullPointerException").slots({ e1: "shown" }).focus("e1", "e1b").cursor.clear(),
			on("message").slots({ e2: "shown" }).focus("e2"),
			on("tried").bright('"String.length()"'),
			on("which").bright('"word"'),
			on("bug").focus("decl"),
		],
	},
	component: diagram({ a: refs({ word: null }), b: null }, [
		on("Asking").state({ a: refs({ word: null }, {}, { tones: { word: "on" }, note: "word.length()?" }) }),
		on("crashes").state({ a: refs({ word: null }, {}, { tones: { word: "bad" }, crossed: ["word"], note: "crash!" }) }),
		on("NullPointerException").state({
			a: refs({ word: null }, {}, { tones: { word: "bad" }, crossed: ["word"], note: "NullPointerException" }),
		}),
		on("tried").state({ b: kv([["call", "length()"]], { tones: { call: "on" } }) }),
		on("which").state({
			b: kv(
				[
					["call", "length()"],
					["null", "word"],
				],
				{ tones: { null: "bad" } },
			),
		}),
		on("bug").state({ a: refs({ word: null }, {}, { tones: { word: "warn" }, note: "the bug" }) }),
	]),
})

export default chapter(
	"null",
	"null",
	[group("null-basics", "null", [nullIntro, nullMeanings]), group("null-safety", "Working with null", [checking, npe])],
	{ description: "The null value, what it means, checking for it, and NullPointerException", order: 21 },
)

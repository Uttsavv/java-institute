import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Generics" in Modern Java by Ethan McCue (https://javabook.mccue.dev/generics, Apache-2.0).
// Lesson text and examples are original.

const typeVariables = section("type-variables", {
	transcript: `
		Some classes just hold data, like a growable array. Their code barely depends on what kind of data it is.
		Writing a separate version for ints, strings, and everything else would be silly.

		**Generics** fix that. After the class name, put angle brackets with a **type variable** inside, here \`T\`.

		Inside the class, use \`T\` anywhere a type goes: a field, a parameter, or a return type.
		It stands for whatever type someone picks later.
	`,
	code: {
		animation: stack(
			line("cls", ["class Jar", slot.optional("tv", "<T>"), " {"]),
			slot.optional("field", line("field", "    T contents;")),
			slot.optional("put", line("put", "    void put(T item) { contents = item; }")),
			slot.optional("take", line("take", "    T take() { return contents; }")),
			line("close", "}"),
		),
		flow: [
			on("hold").focus("cls"),
			on("brackets").slots({ tv: "shown" }).cursor("<T>"),
			on("field").slots({ field: "shown" }).focus("field"),
			on("parameter").slots({ put: "shown" }).focus("put").cursor("T item"),
			on("return").slots({ take: "shown" }).focus("take"),
			on("picks").focus.all(),
		],
	},
})

const instantiation = section("naming-and-instantiation", {
	transcript: `
		Type variables are usually a single capital letter, but longer names are allowed.
		If you use one, name it like a class, with a capital at the start.

		When you create an instance, you fill in the real type in angle brackets after the class name.
		A jar of strings holds strings. Put one in, and you get a string back out, no conversion needed.
	`,
	code: {
		animation: stack(
			line("cls", ["class Jar<", slot("name", { short: "T", long: "Contents" }), "> { ... }"]),
			slot.optional("make", line("make", "var cookies = new Jar<String>();")),
			slot.optional("put", line("put", 'cookies.put("oatmeal");')),
			slot.optional("take", line("take", ["String c = cookies.take();", slot.optional("out", output("oatmeal"))])),
		),
		flow: [
			on("single").cursor("T"),
			on("longer").slots({ name: "long" }).cursor("Contents"),
			on("instance").slots({ make: "shown", name: "short" }).focus("make"),
			on("brackets").cursor("<String>"),
			on("Put").slots({ put: "shown" }).focus("put"),
			on("back").slots({ take: "shown", out: "shown" }).focus("take").sound("pop"),
		],
	},
})

const inference = section("type-inference", {
	transcript: `
		Writing the type twice gets repetitive. When the variable's type already says it,
		you can leave the angle brackets empty on the right. That's called the **diamond**,
		and Java infers what goes inside.

		Inference only works on the right side of the equals sign, never on the left.
		If you want Java to infer the variable's type, use \`var\` and spell the type on the right instead.
	`,
	code: {
		animation: stack(
			line("a", ["Jar<String> cookies = new Jar<", slot("dia", { full: "String", empty: "" }), ">();"]),
			slot.optional("bad", line("bad", "Jar<> nope = new Jar<String>();  // error")),
			slot.optional("good", line("good", "var also = new Jar<String>();")),
		),
		flow: [
			on("twice").bright("String", { nth: 1 }).bright("String", { nth: 2 }),
			on("empty").slots({ dia: "empty" }).cursor("<>"),
			on("infers").bright("Jar<String>", { nth: 1 }),
			on("left").slots({ bad: "shown" }).focus("bad").squiggle("Jar<>", { nth: 2 }).sound("error"),
			on("spell").slots({ good: "shown" }).focus("good").cursor("var"),
		],
	},
})

const soundness = section("generics-soundness", {
	transcript: `
		Here's a puzzle. A string is an \`Object\`. So is a jar of strings a jar of objects?

		Java says no, and for good reason. If it were allowed, you could put a number into that jar
		through the object view. Then someone taking from the string view would get a number and crash.

		Rules that stop the types from lying like this are called **soundness**.
		Java isn't perfectly sound, but it's sound enough to catch most mistakes like this one.
	`,
	code: {
		animation: stack(
			line("a", "Jar<String> words = new Jar<>();"),
			line("b", "Jar<Object> stuff = words;  // not allowed"),
			slot.optional("c", line("c", "stuff.put(99);")),
			slot.optional("d", line("d", "String w = words.take();  // but it's 99!")),
		),
		flow: [
			on("puzzle").focus("a", "b"),
			on("no").squiggle("words", { nth: 2 }).sound("error"),
			on("number").nth(1).slots({ c: "shown" }).focus("c"),
			on("crash").slots({ d: "shown" }).focus("d").sound("doom"),
			on("soundness").focus.all(),
		],
	},
})

const rawTypes = section("raw-types", {
	transcript: `
		If you leave the angle brackets off completely, you get a **raw type**.
		Generics switch off, and every \`T\` acts like \`Object\`. Anything goes in, with nothing more than a warning.

		Raw types exist mostly for history. Generics were added to Java later,
		and old code that used these classes without brackets had to keep working.

		So know that they exist, but always write the brackets yourself.
	`,
	code: {
		animation: stack(
			line("a", "Jar raw = new Jar();"),
			slot.optional("b", line("b", "raw.put(99);")),
			slot.optional("c", line("c", 'raw.put("anything");')),
			slot.optional("d", line("d", "Object out = raw.take();")),
		),
		flow: [
			on("raw").nth(1).cursor("Jar", { nth: 1 }).squiggle("Jar", { nth: 2 }),
			on("Object").slots({ d: "shown" }).focus("d").cursor("Object"),
			on("Anything").slots({ b: "shown", c: "shown" }).focus("b", "c"),
			on("history").focus.all(),
			on("always").focus("a"),
		],
	},
})

export default chapter(
	"generics",
	"Generics",
	[group("generics", "Generics", [typeVariables, instantiation, inference, soundness, rawTypes])],
	{ description: "Type variables, instantiation, the diamond, soundness and raw types", order: 51 },
)

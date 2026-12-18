import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Object" in Modern Java by Ethan McCue (https://javabook.mccue.dev/objects, Apache-2.0).
// Lesson text and examples are original.

const subtypes = section("everything-is-an-object", {
	transcript: `
		You may have heard people say that in Java, everything is an object.
		That phrase has a precise meaning. There's a class called \`Object\`, and every other class is derived from it.

		That makes every class a **subtype** of \`Object\`, and \`Object\` their **supertype**.
		So a variable of type \`Object\` can hold anything: a string, a number, or one of your own classes.
	`,
	code: {
		animation: stack(
			line("a", 'Object thing = "lantern";'),
			slot.optional("b", line("b", "thing = 42;")),
			slot.optional("c", line("c", "thing = new Ticket(4, 12);")),
		),
		flow: [
			on("Object").nth(1).cursor("Object"),
			on("subtype").focus("a"),
			on("anything").focus("a").bright('"lantern"'),
			on("number").slots({ b: "shown" }).focus("b"),
			on("own").slots({ c: "shown" }).focus("c"),
		],
	},
})

const instanceOf = section("instanceof", {
	since: {
		version: 16,
		feature: "instanceof patterns",
		note: "Pattern matching for instanceof: preview in 14 and 15, final in 16. Plain instanceof is as old as Java",
	},
	transcript: `
		Once something is stored as an \`Object\`, Java forgets what it really is.
		You can't call string methods on it anymore, even if it is a string.

		To get the real type back, use **instanceof**. Write the variable, then instanceof, then the type to check for.

		Add a name after the type, and inside the if, that name has the real type.
		Now you can call string methods again.
	`,
	code: {
		animation: stack(
			line("a", 'Object thing = "lantern";'),
			line("if", ["if (thing instanceof String", slot.optional("name", " s"), ") {"]),
			line("body", [
				"    IO.println(",
				slot("call", { plain: '"a string!"', len: "s.length()" }),
				");",
				slot.optional("o1", output("a string!")),
				slot.optional("o2", output("7")),
			]),
			line("close", "}"),
		),
		flow: [
			on("forgets").focus("a"),
			on("instanceof").nth(1).focus("if").cursor("instanceof"),
			on("check").bright("String").slots({ o1: "shown" }),
			on("name").slots({ name: "shown" }).cursor("s", { nth: 1 }),
			on("Now").slots({ call: "len", o1: "hidden", o2: "shown" }).focus("body").cursor("s.length()"),
		],
	},
})

const toStringSection = section("override-tostring", {
	transcript: `
		Every object has a \`toString\` method. Printing calls it for you.
		Built in types give sensible text, but your own class prints its name and a jumble of characters.

		To customize that, **override** it. Write a method with exactly the same shape as the one in \`Object\`:
		public, returning a string, named to string, taking nothing.

		A good habit is to include the field values. It makes debugging much easier.
	`,
	code: {
		animation: stack(
			line("cls", "class Ticket {"),
			line("f", "    int row, seat;"),
			line("ctor", "    Ticket(int row, int seat) {"),
			line("ctor1", "        this.row = row;"),
			line("ctor2", "        this.seat = seat;"),
			line("ctorEnd", "    }"),
			slot.optional("ts", line("ts", "    public String toString() {")),
			slot.optional("ret", line("ret", ['        return "Ticket[row=" + row + ", seat=" + seat + "]";'])),
			slot.optional("tsend", line("tsend", "    }")),
			line("close", "}"),
			line("p", [
				"IO.println(new Ticket(4, 12));",
				slot.optional("o1", output("Ticket@1b6d3586")),
				slot.optional("o2", output("Ticket[row=4, seat=12]")),
			]),
		),
		flow: [
			on("Printing").focus("p"),
			on("jumble").slots({ o1: "shown" }).sound("derp"),
			on("override").slots({ ts: "shown", tsend: "shown" }).focus("ts", "tsend"),
			on("public").cursor("public"),
			on("nothing").cursor("()", { nth: 1 }),
			on("include").slots({ ret: "shown" }).focus("ret"),
			on("debugging").slots({ o1: "hidden", o2: "shown" }).focus("ret", "p").sound("success"),
		],
	},
})

const overrideAnnotation = section("override-annotation", {
	transcript: `
		When you mean to override a method, put \`@Override\` on the line above it.

		It doesn't change how the program runs. It's a note to Java that says: I'm replacing a method from above.

		That note pays off when you make a mistake. Here, the method accidentally takes a parameter,
		so it isn't the real to string at all. Without the annotation, Java would happily accept it as a new method.
		With it, you get an error right away.
	`,
	code: {
		animation: stack(
			slot.optional("ann", line("ann", "@Override")),
			line("ts", ["public String toString(", slot("param", { ok: "", bad: "int width" }), ") {"]),
			line("ret", '    return "Ticket[row=" + row + ", seat=" + seat + "]";'),
			line("end", "}"),
			slot.optional("err", line("err", "// error: method does not override or")),
			slot.optional("err", line("err2", "//   implement a method from a supertype")),
		),
		flow: [
			on("above").nth(1).slots({ ann: "shown" }).cursor("@Override"),
			on("note").nth(1).focus("ann"),
			on("mistake").slots({ param: "bad" }).squiggle("int width"),
			on("accept").focus("ts"),
			on("error").slots({ err: "shown" }).focus("err", "err2").sound("error"),
		],
	},
})

const equalsHash = section("equals-and-hashcode", {
	transcript: `
		Two more methods every object has are \`equals\` and \`hashCode\`.

		By default, \`equals\` acts exactly like double equals: an object is only equal to itself.
		So two separate tickets for the same seat are not equal.

		The hash code is a number that hints whether two things might be equal.
		If the hash codes differ, the objects are definitely different. If they match, they might be equal, or not.
		It's like comparing first letters of two names. Different letters, different names. Same letter, keep checking.
	`,
	code: {
		animation: stack(
			line("a", "var a = new Ticket(4, 12);"),
			line("b", "var b = new Ticket(4, 12);"),
			slot.optional("self", line("self", ["IO.println(a.equals(a));", slot.optional("o1", output("true"))])),
			slot.optional("other", line("other", ["IO.println(a.equals(b));", slot.optional("o2", output("false"))])),
			slot.optional(
				"hash",
				line("hash", ["IO.println(a.hashCode() == b.hashCode());", slot.optional("o3", output("false"))]),
			),
		),
		flow: [
			on("equals").nth(2).slots({ self: "shown", o1: "shown" }).focus("self"),
			on("itself").cursor("a.equals(a)"),
			on("separate").slots({ other: "shown", o2: "shown" }).focus("other").sound("derp"),
			on("hints").slots({ hash: "shown" }).focus("hash"),
			on("differ").slots({ o3: "shown" }),
			on("letters").focus.all(),
		],
	},
})

const overrideEquals = section("override-equals-and-hashcode", {
	transcript: `
		To make equal tickets count as equal, override \`equals\`. It takes any \`Object\`,
		so first use instanceof to check it's really a ticket. If not, return false.

		Then compare every field. Double equals is fine for ints, but use \`equals\` for fields like strings.

		Whenever you override equals, override hash code too, so equal objects give equal hash codes.
		The easy way is \`Objects.hash\`, given every field you compared.
	`,
	code: {
		animation: stack(
			line("ann1", "@Override"),
			line("eq", "public boolean equals(Object o) {"),
			line("if", "    if (o instanceof Ticket other) {"),
			line("cmp", "        return row == other.row && seat == other.seat;"),
			line("else", "    }"),
			line("false", "    return false;"),
			line("eqend", "}"),
			slot.optional("ann2", line("ann2", "@Override")),
			slot.optional("hc", line("hc", "public int hashCode() {")),
			slot.optional("hret", line("hret", "    return Objects.hash(row, seat);")),
			slot.optional("hend", line("hend", "}")),
		),
		flow: [
			on("override").nth(1).focus("ann1", "eq"),
			on("Object").cursor("Object o"),
			on("instanceof").focus("if").cursor("instanceof"),
			on("false").focus("false"),
			on("compare").focus("cmp"),
			on("override").nth(3).slots({ ann2: "shown", hc: "shown" }).focus("ann2", "hc"),
			on("easy").slots({ hret: "shown", hend: "shown" }).focus("hret").cursor("Objects.hash"),
		],
	},
})

export default chapter(
	"object",
	"Object",
	[
		group("object-basics", "Everything Is an Object", [subtypes, instanceOf]),
		group("object-tostring", "toString", [toStringSection, overrideAnnotation]),
		group("object-equality", "equals and hashCode", [equalsHash, overrideEquals]),
	],
	{ description: "The Object class, instanceof, and overriding toString, equals and hashCode", order: 50 },
)

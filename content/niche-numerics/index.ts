import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Niche Numerics" in Modern Java by Ethan McCue (https://javabook.mccue.dev/niche_numerics, Apache-2.0).
// Lesson text and examples are original.

const byteType = section("byte", {
	transcript: `
		Most programs get by with int and double. But Java has a few more number types for special jobs.

		A **byte** holds a whole number from negative one hundred twenty eight
		up to one hundred twenty seven.

		Do math on two bytes, and Java promotes the result to an int.
		To squeeze it back into a byte you need a cast, because that's a narrowing conversion.
		Going from byte to int is widening, so no cast is needed.
		And capital B \`Byte\` is the box, which can be null.

		Bytes shine when handling raw binary data, like the contents of a file.
	`,
	code: {
		animation: stack(
			line("lo", "byte lowest = -128;"),
			line("hi", "byte highest = 127;"),
			slot.optional("ab", line("ab", "byte a = 5, b = 6;")),
			slot.optional("c", line("c", ["byte c = ", slot("expr", { bad: "a * b", fixed: "(byte) (a * b)" }), ";"])),
			slot.optional("wide", line("wide", "int wide = a;")),
			slot.optional("box", line("box", "Byte maybe = null;")),
			slot.optional("raw", line("raw", "byte[] data = { 80, 75, 3, 4 };")),
		),
		flow: [
			on("special").focus.all(),
			on("byte").nth(1).cursor("byte"),
			on("negative").bright("-128"),
			on("seven").bright("127"),
			on("math").slots({ ab: "shown", c: "shown" }).focus("ab", "c"),
			on("promotes").squiggle("a * b", { color: "red" }).sound("error"),
			on("cast").nth(1).slots({ expr: "fixed" }).cursor("(byte)"),
			on("widening").slots({ wide: "shown" }).focus("wide"),
			on("box").slots({ box: "shown" }).focus("box").cursor("Byte"),
			on("binary").slots({ raw: "shown" }).focus("raw"),
		],
	},
})

const shortType = section("short", {
	transcript: `
		A **short** is the next size up. It holds values from about negative thirty two thousand
		to about positive thirty two thousand. It takes twice the memory of a byte, and half of an int.

		It follows the same rules. Math promotes to int, so you cast back down.
		Capital S \`Short\` is the box.

		A short is exactly as big as a char, and you can convert between them.
		But Java still wants a cast in both directions,
		since a number and a character mean different things.
	`,
	code: {
		animation: stack(
			line("max", "short biggest = 32767;"),
			slot.optional("math", line("math", ["short doubled = (short) (300 * 2);", slot.optional("o1", output("600"))])),
			slot.optional("box", line("box", "Short maybe = null;")),
			slot.optional("code", line("code", "short code = 65;")),
			slot.optional("toChar", line("toChar", ["char letter = (char) code;", slot.optional("o2", output("A"))])),
			slot.optional("back", line("back", "code = (short) letter;")),
		),
		flow: [
			on("short").nth(1).cursor("short"),
			on("thousand").nth(2).bright("32767"),
			on("rules").slots({ math: "shown" }).focus("math"),
			on("cast").nth(1).cursor("(short)").slots({ o1: "shown" }),
			on("box").slots({ box: "shown" }).focus("box"),
			on("char").slots({ code: "shown", toChar: "shown", o2: "shown" }).focus("code", "toChar"),
			on("directions").slots({ back: "shown" }).focus("toChar", "back").bright("(char)").bright("(short)", { nth: 2 }),
		],
	},
})

const longType = section("long", {
	transcript: `
		When an int isn't big enough, use a **long**. It's twice the size,
		and it reaches into the quintillions.

		There's a catch with literals. A plain number in your code is treated as an int,
		so a really big one won't compile. Add a capital L to the end to mark it as a long.

		Mix a long with an int, and the result is a long. Capital L \`Long\` is the box.

		One limit: array indexes must be ints, so you can't index an array with a long.
	`,
	code: {
		animation: stack(
			line("big", ["long stars = ", slot("lit", { plain: "100000000000", suffixed: "100000000000L" }), ";"]),
			slot.optional("days", line("days", "int days = 3;")),
			slot.optional(
				"total",
				line("total", ["long total = stars * days;", slot.optional("o1", output("300000000000"))]),
			),
			slot.optional("box", line("box", "Long maybe = null;")),
			slot.optional("arr", line("arr", 'String[] moons = { "Io", "Europa" };')),
			slot.optional("idx", line("idx", "long i = 1;  IO.println(moons[i]);")),
		),
		flow: [
			on("long").nth(1).cursor("long"),
			on("compile").squiggle("100000000000", { color: "red" }).sound("error"),
			on("end").slots({ lit: "suffixed" }).cursor("L", { substring: true, after: "100000000000" }),
			on("Mix").slots({ days: "shown", total: "shown" }).focus("days", "total"),
			on("result").slots({ o1: "shown" }),
			on("box").slots({ box: "shown" }).focus("box"),
			on("indexes").slots({ arr: "shown", idx: "shown" }).focus("arr", "idx"),
			on("index").nth(2).squiggle("moons[i]", { color: "red" }).sound("error"),
		],
	},
})

const unsigned = section("unsigned", {
	since: { version: 8, feature: "Unsigned helpers", note: "Byte.toUnsignedInt, Integer.compareUnsigned and friends" },
	transcript: `
		Every number type in Java is **signed**, meaning it can go negative.
		But sometimes you want a byte to mean zero to two hundred fifty five instead.
		That's called unsigned.

		Java has no unsigned types, but it has helper methods that read the same bits as unsigned.
		Cast two hundred fifty five into a byte and Java prints negative one.
		The byte class's to unsigned int method shows the value you meant.

		Addition works the same either way. But comparison doesn't.
		To Java, negative one is smaller than five, so use compare unsigned instead.
	`,
	code: {
		animation: stack(
			line("b", "byte b = (byte) 255;"),
			slot.optional("p1", line("p1", ["IO.println(b);", slot.optional("o1", output("-1"))])),
			slot.optional("p2", line("p2", ["IO.println(Byte.toUnsignedInt(b));", slot.optional("o2", output("255"))])),
			slot.optional("i", line("i", "int i = -1;")),
			slot.optional("cmp1", line("cmp1", ["IO.println(5 > i);", slot.optional("o3", output("true"))])),
			slot.optional(
				"cmp2",
				line("cmp2", ["IO.println(Integer.compareUnsigned(5, i) > 0);", slot.optional("o4", output("false"))]),
			),
		),
		flow: [
			on("signed").nth(1).focus.all(),
			on("zero").bright("255"),
			on("helper").focus("b"),
			on("prints").slots({ p1: "shown", o1: "shown" }).focus("p1").sound("derp"),
			on("meant").slots({ p2: "shown", o2: "shown" }).focus("p2").cursor("Byte.toUnsignedInt"),
			on("comparison").slots({ i: "shown", cmp1: "shown", o3: "shown" }).focus("i", "cmp1"),
			on("compare").slots({ cmp2: "shown", o4: "shown" }).focus("cmp2").cursor("Integer.compareUnsigned"),
		],
	},
})

const floatType = section("float", {
	transcript: `
		Finally, **float**. It's to double what int is to long: half the size.
		That's actually where double gets its name. It's double the size of a float.

		A decimal literal is a double by default. So to write a float, put an f on the end.

		Going from double to float is narrowing and needs a cast.
		Float to double is widening and doesn't. And capital F \`Float\` is the box.

		Honestly, only reach for float when you need to save memory.
		Otherwise, stick with double.
	`,
	code: {
		animation: stack(
			line("lit", ["float price = ", slot("val", { plain: "3.5", suffixed: "3.5f" }), ";"]),
			slot.optional("exact", line("exact", "double exact = 6.25;")),
			slot.optional("rough", line("rough", "float rough = (float) exact;")),
			slot.optional("back", line("back", "double back = rough;")),
			slot.optional("box", line("box", "Float maybe = null;")),
		),
		flow: [
			on("float").nth(1).cursor("float"),
			on("decimal").squiggle("3.5", { color: "red" }),
			on("end").slots({ val: "suffixed" }).cursor("3.5f"),
			on("narrowing").slots({ exact: "shown", rough: "shown" }).focus("exact", "rough").cursor("(float)"),
			on("widening").slots({ back: "shown" }).focus("back"),
			on("box").slots({ box: "shown" }).focus("box"),
			on("memory").focus.all(),
		],
	},
})

export default chapter(
	"niche-numerics",
	"Niche Numerics",
	[
		group("small-integers", "Smaller Integers", [byteType, shortType]),
		group("bigger-and-odd", "Long, Unsigned and Float", [longType, unsigned, floatType]),
	],
	{ description: "byte, short, long, unsigned operations and float", order: 66 },
)

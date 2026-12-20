import {
	arr,
	chapter,
	classCard,
	diagram,
	flow,
	group,
	line,
	obj,
	on,
	output,
	refs,
	section,
	slot,
	stack,
	vars,
} from "@/lib/content"

// Follows "Classes" in Modern Java by Ethan McCue (https://javabook.mccue.dev/classes, Apache-2.0).
// Lesson text and examples are original.

/** A Plant object's fields in one compact row; fields not given yet show "?" */
const plantFields = (
	v: Partial<Record<"name" | "height" | "price" | "alive", string | number>>,
	opts: Parameters<typeof vars>[1] = {},
) => vars({ name: v.name ?? "?", height: v.height ?? "?", price: v.price ?? "?", alive: v.alive ?? "?" }, opts)

/** A Plant with just a name */
const plant = (name: string) => obj("Plant", { name })

const declaration = section("class-declaration", {
	transcript: `
		Every type you've used so far, like \`int\` and \`String\`, came built into Java.
		Sooner or later you'll want types of your own. That's what a **class** is for.

		A class describes a kind of thing: the data it holds, and what you can do with it.
		To declare one, write the word class, then a name, then a pair of curly braces.

		By convention, class names start with a capital letter, and every new word gets a capital too.
		So a class for a house plant is called HousePlant.
	`,
	code: {
		animation: stack(
			line("decl", ["class ", slot("name", { plant: "Plant", house: "HousePlant" }), " {"]),
			line("body", "    // data and behavior go here"),
			line("close", "}"),
		),
		flow: [
			on("class").nth(1).cursor("class"),
			on("describes").focus("body"),
			on("name").nth(1).focus.all().cursor("Plant"),
			on("braces").bright("{").bright("}"),
			on("capital").nth(1).slots({ name: "house" }).cursor("HousePlant"),
			on("HousePlant").bright("HousePlant"),
		],
	},
	component: diagram({ a: arr(["int", "String"], { label: "built in", indices: false }), b: null }, [
		on("own").state({ b: classCard("Plant", [], { note: "your own type" }) }),
		on("describes").state({ b: classCard("Plant", [], { note: "a kind of thing" }) }),
		on("data").state({ b: classCard("Plant", ["data it holds"]) }),
		on("do").state({ b: classCard("Plant", ["data it holds", "what it can do"]) }),
		on("capital")
			.nth(1)
			.state({ b: classCard("Plant", ["data it holds", "what it can do"], { note: "Capital first" }) }),
		on("HousePlant").state({
			b: classCard("HousePlant", ["data it holds", "what it can do"], { note: "every word capital" }),
		}),
	]),
})

const fields = section("fields-and-instances", {
	transcript: `
		A class can hold **fields**. A field is like a variable, but instead of living inside a method,
		it belongs to each object made from the class. Declare it with a type, a name, and a semicolon.

		To make an object, also called an **instance**, write new, then the class name and parentheses.
		Think of it as Java building a fresh box with room for every field.

		Then use a dot to reach a field. You can assign to it, and read it back out.
	`,
	code: {
		animation: stack(
			line("decl", "class Plant {"),
			slot.optional("fields", stack(line("f1", "    String name;"), line("f2", "    int height;"))),
			line("close", "}"),
			slot.optional("main", line("main", "void main() {")),
			slot.optional("mk", line("mk", "    Plant fern = new Plant();")),
			slot.optional("set", line("set", '    fern.name = "Fern";')),
			slot.optional("print", line("print", ["    IO.println(fern.name);", slot.optional("out", output("Fern"))])),
			slot.optional("main", line("mainClose", "}")),
		),
		flow: [
			on("fields").nth(1).slots({ fields: "shown" }).focus("f1", "f2"),
			on("semicolon").cursor(";"),
			on("make").slots({ main: "shown" }).focus("main", "mainClose"),
			on("instance").slots({ mk: "shown" }).focus("mk").cursor("new"),
			on("box").focus("f1", "f2"),
			on("dot").slots({ set: "shown" }).focus("set").cursor("fern.name"),
			on("assign").bright('"Fern"'),
			on("read").slots({ print: "shown", out: "shown" }).focus("print"),
		],
	},
	component: diagram({ a: classCard("Plant", []), b: null }, [
		on("fields")
			.nth(1)
			.state({ a: classCard("Plant", ["String name", "int height"], { note: "fields" }) }),
		on("belongs").state({ a: classCard("Plant", ["String name", "int height"], { note: "one set per object" }) }),
		on("instance").state({
			b: refs({ fern: "@p" }, { p: obj("Plant", { name: "null", height: 0 }) }, { tones: { p: "on" } }),
		}),
		on("box").state({
			b: refs(
				{ fern: "@p" },
				{ p: obj("Plant", { name: "null", height: 0 }) },
				{ tones: { p: "on" }, note: "a fresh box" },
			),
		}),
		on("dot").state({
			b: refs(
				{ fern: "@p" },
				{ p: obj("Plant", { name: "null", height: 0 }) },
				{ fieldTones: { "p.name": "on" }, note: "fern.name" },
			),
		}),
		on("assign").state({
			b: refs({ fern: "@p" }, { p: obj("Plant", { name: '"Fern"', height: 0 }) }, { fieldTones: { "p.name": "good" } }),
		}),
		on("read").state({
			b: refs(
				{ fern: "@p" },
				{ p: obj("Plant", { name: '"Fern"', height: 0 }) },
				{ fieldTones: { "p.name": "on" }, note: 'reads "Fern"' },
			),
		}),
	]),
})

const defaults = section("field-defaults", {
	transcript: `
		What happens if you read a field before giving it a value? You get a **default**,
		the same one an array slot would start with.
		Zero for an int, zero point zero for a double, false for a boolean, and null for a String.

		If most objects should start out the same, write the value right in the field's declaration.
		Now every new plant begins alive, unless you change it.
	`,
	code: {
		animation: stack(
			line("decl", "class Plant {"),
			line("f1", "    String name;"),
			line("f2", "    int height;"),
			line("f3", "    double price;"),
			line("f4", ["    boolean alive", slot.optional("init", " = true"), ";"]),
			line("close", "}"),
			line("mk", "Plant p = new Plant();"),
			line("p1", ["IO.println(p.height);", slot.optional("o1", output("0"))]),
			line("p2", ["IO.println(p.price);", slot.optional("o2", output("0.0"))]),
			line("p3", ["IO.println(p.alive);", slot.optional("o3", output("false")), slot.optional("o3b", output("true"))]),
			line("p4", ["IO.println(p.name);", slot.optional("o4", output("null"))]),
		),
		flow: [
			on("before").focus("mk", "p1", "p2", "p3", "p4"),
			on("default").nth(1).cursor("new Plant()"),
			on("Zero").slots({ o1: "shown" }).focus("f2", "p1"),
			on("point").slots({ o2: "shown" }).focus("f3", "p2"),
			on("false").slots({ o3: "shown" }).focus("f4", "p3"),
			on("null").slots({ o4: "shown" }).focus("f1", "p4"),
			on("declaration").slots({ init: "shown" }).focus("f4").cursor("= true"),
			on("alive").slots({ o3: "hidden", o3b: "shown" }).focus("f4", "p3").sound("pop"),
		],
	},
	component: diagram({ a: plantFields({}) }, [
		on("before").state({ a: plantFields({}, { note: "never set" }) }),
		on("default")
			.nth(1)
			.state({ a: plantFields({}, { note: "a default" }) }),
		on("Zero").state({ a: plantFields({ height: 0 }, { tones: { height: "on" } }) }),
		on("point").state({ a: plantFields({ height: 0, price: "0.0" }, { tones: { price: "on" } }) }),
		on("false").state({
			a: plantFields({ height: 0, price: "0.0", alive: "false" }, { tones: { alive: "on" } }),
		}),
		on("null").state({
			a: plantFields({ name: "null", height: 0, price: "0.0", alive: "false" }, { tones: { name: "on" } }),
		}),
		on("declaration").state({
			a: plantFields(
				{ name: "null", height: 0, price: "0.0", alive: "false" },
				{ tones: { alive: "warn" }, note: "= true" },
			),
		}),
		on("alive").state({
			a: plantFields(
				{ name: "null", height: 0, price: "0.0", alive: "true" },
				{ tones: { alive: "good" }, note: "starts alive" },
			),
		}),
	]),
})

const multiple = section("multiple-instances-and-aliasing", {
	transcript: `
		Each use of new makes a separate object, with its own fields.
		Name one plant fern and another cactus, and each one keeps its own name.
		We say every object has its own **identity**.

		But assigning one variable to another does not make a copy.
		Just like with arrays, both variables now point at the same object.
		Change the name through one of them, and the other sees it too. That's aliasing again.
	`,
	code: {
		animation: stack(
			line("cls", "class Plant { String name; }"),
			line("a", "Plant a = new Plant();"),
			line("aset", 'a.name = "Fern";'),
			line("b", ["Plant b = ", slot("b", { separate: "new Plant()", alias: "a" }), ";"]),
			line("bset", 'b.name = "Cactus";'),
			line("print", [
				"IO.println(a.name);",
				slot.optional("o1", output("Fern")),
				slot.optional("o2", output("Cactus")),
			]),
		),
		flow: [
			on("separate").focus("a", "b"),
			on("fern").focus("aset"),
			on("cactus").focus("bset"),
			on("identity").slots({ o1: "shown" }).focus("print"),
			on("copy").slots({ b: "alias", o1: "hidden" }).focus("b").bright("= a"),
			on("same").focus("a", "b"),
			on("Change").focus("bset"),
			on("aliasing").slots({ o2: "shown" }).focus("print").sound("pop"),
		],
	},
	component: diagram({ a: refs({ a: "@p1" }, { p1: plant("null") }) }, [
		on("separate").state({
			a: refs({ a: "@p1", b: "@p2" }, { p1: plant("null"), p2: plant("null") }, { note: "two objects" }),
		}),
		on("fern").state({
			a: refs(
				{ a: "@p1", b: "@p2" },
				{ p1: plant('"Fern"'), p2: plant("null") },
				{ fieldTones: { "p1.name": "good" } },
			),
		}),
		on("cactus").state({
			a: refs(
				{ a: "@p1", b: "@p2" },
				{ p1: plant('"Fern"'), p2: plant('"Cactus"') },
				{ fieldTones: { "p2.name": "good" } },
			),
		}),
		on("identity").state({
			a: refs(
				{ a: "@p1", b: "@p2" },
				{ p1: plant('"Fern"'), p2: plant('"Cactus"') },
				{ tones: { p1: "good", p2: "good" }, note: "own identity" },
			),
		}),
		on("copy").state({
			a: refs({ a: "@p1", b: "@p1" }, { p1: plant('"Fern"') }, { tones: { b: "on" }, note: "no copy" }),
		}),
		on("same").state({
			a: refs({ a: "@p1", b: "@p1" }, { p1: plant('"Fern"') }, { tones: { p1: "on" }, note: "one object" }),
		}),
		on("Change").state({
			a: refs(
				{ a: "@p1", b: "@p1" },
				{ p1: plant('"Cactus"') },
				{ tones: { b: "on" }, fieldTones: { "p1.name": "on" } },
			),
		}),
		on("sees").state({
			a: refs({ a: "@p1", b: "@p1" }, { p1: plant('"Cactus"') }, { tones: { a: "good" }, note: "a sees it too" }),
		}),
		on("aliasing").state({
			a: refs({ a: "@p1", b: "@p1" }, { p1: plant('"Cactus"') }, { tones: { a: "on", b: "on" }, note: "aliasing" }),
		}),
	]),
})

const returnMultiple = section("return-multiple-values", {
	transcript: `
		A method can only return one value. One int, or one String.
		But what if you need two numbers back, like a width and a height?

		Make a class with both as fields. Inside the method, create an instance,
		fill in its fields, and hand it back. The caller gets one object,
		and pulls both values out of it with a dot.
	`,
	code: {
		animation: stack(
			line("cls", "class Size {"),
			line("w", "    int width;"),
			line("h", "    int height;"),
			line("clsEnd", "}"),
			line("sig", "Size measure() {"),
			line("mk", "    Size s = new Size();"),
			line("sw", "    s.width = 1920;"),
			line("sh", "    s.height = 1080;"),
			line("ret", "    return s;"),
			line("sigEnd", "}"),
			line("call", "Size size = measure();"),
			line("print", ['IO.println(size.width + "x" + size.height);', slot.optional("out", output("1920x1080"))]),
		),
		flow: [
			on("one").nth(1).cursor("Size", { nth: 2 }),
			on("width").nth(1).focus("w", "h"),
			on("class").focus("cls", "w", "h", "clsEnd"),
			on("create").focus("mk"),
			on("fill").focus("sw", "sh"),
			on("hand").focus("ret").cursor("return"),
			on("caller").focus("call"),
			on("dot").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
	component: diagram({ a: flow(["measure()", "?"]), b: null, c: null }, [
		on("one")
			.nth(1)
			.state({ a: flow(["measure()", "one value"], { active: 1 }) }),
		on("width")
			.nth(1)
			.state({ a: flow(["measure()", "width, height?"], { active: 1, note: "two?" }) }),
		on("class").state({ a: null, b: classCard("Size", ["int width", "int height"]) }),
		on("create").state({ c: refs({ s: "@o" }, { o: obj("Size", { width: 0, height: 0 }) }, { tones: { o: "on" } }) }),
		on("fill").state({
			c: refs(
				{ s: "@o" },
				{ o: obj("Size", { width: 1920, height: 1080 }) },
				{ fieldTones: { "o.width": "good", "o.height": "good" } },
			),
		}),
		on("hand").state({ c: refs({ s: "@o" }, { o: obj("Size", { width: 1920, height: 1080 }) }, { note: "return s" }) }),
		on("caller").state({
			c: refs(
				{ size: "@o" },
				{ o: obj("Size", { width: 1920, height: 1080 }) },
				{ tones: { size: "on" }, note: "one object" },
			),
		}),
		on("dot").state({
			c: refs(
				{ size: "@o" },
				{ o: obj("Size", { width: 1920, height: 1080 }) },
				{ fieldTones: { "o.width": "on", "o.height": "on" }, note: "size.width" },
			),
		}),
	]),
})

export default chapter(
	"classes",
	"Classes",
	[
		group("class-basics", "Your Own Types", [declaration, fields, defaults]),
		group("class-objects", "Working with Objects", [multiple, returnMultiple]),
	],
	{ description: "Declaring classes, fields, instances, defaults and aliasing", order: 24 },
)

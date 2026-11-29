import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Classes" in Modern Java by Ethan McCue (https://javabook.mccue.dev/classes, Apache-2.0).
// Lesson text and examples are original.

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
			on("instance").slots({ main: "shown", mk: "shown" }).focus("mk"),
			on("new").nth(1).cursor("new"),
			on("box").focus("f1", "f2"),
			on("dot").slots({ set: "shown" }).focus("set").cursor("fern.name"),
			on("assign").bright('"Fern"'),
			on("read").slots({ print: "shown", out: "shown" }).focus("print"),
		],
	},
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
			on("int").nth(1).slots({ o1: "shown" }).focus("f2", "p1"),
			on("double").slots({ o2: "shown" }).focus("f3", "p2"),
			on("false").slots({ o3: "shown" }).focus("f4", "p3"),
			on("null").slots({ o4: "shown" }).focus("f1", "p4"),
			on("declaration").slots({ init: "shown" }).focus("f4").cursor("= true"),
			on("alive").slots({ o3: "hidden", o3b: "shown" }).focus("f4", "p3").sound("pop"),
		],
	},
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
			line("call", "Size screen = measure();"),
			line("print", [
				'IO.println(screen.width + " by " + screen.height);',
				slot.optional("out", output("1920 by 1080")),
			]),
		),
		flow: [
			on("one").nth(1).cursor("Size", { nth: 2 }),
			on("width").nth(1).focus("w", "h"),
			on("class").focus("cls", "w", "h", "clsEnd"),
			on("create").focus("mk"),
			on("fill").focus("sw", "sh"),
			on("back").nth(2).focus("ret").cursor("return"),
			on("caller").focus("call"),
			on("dot").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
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

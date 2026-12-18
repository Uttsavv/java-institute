import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Inner Classes" in Modern Java by Ethan McCue (https://javabook.mccue.dev/inner_classes, Apache-2.0).
// Lesson text and examples are original.

const declaring = section("inner-declaration-and-type", {
	transcript: `
		You can declare a class inside another class. The one inside is called an **inner class**.

		Here, \`Timer\` lives inside \`Oven\`.
		Outside of \`Oven\`, the type of a timer is written with the outer name first, then a dot,
		then the inner name: Oven dot Timer.

		Inside \`Oven\` itself, you can skip the prefix and just write \`Timer\`.
		The long form would still work there, it's just not needed.
	`,
	code: {
		animation: stack(
			line("cls", "class Oven {"),
			slot.optional("field", line("field", "    Timer timer;  // no prefix needed in here")),
			line("inner", "    class Timer {}"),
			line("close", "}"),
			slot.optional("use", line("use", "Oven.Timer t = ...;")),
		),
		flow: [
			on("inside").nth(1).focus("inner"),
			on("Timer").nth(1).cursor("Timer"),
			on("Outside").slots({ use: "shown" }).focus("use"),
			on("dot").nth(1).cursor("Oven.Timer"),
			on("skip").slots({ field: "shown" }).focus("field").cursor("Timer", { nth: 1 }),
		],
	},
})

const instances = section("inner-instances", {
	transcript: `
		An inner class belongs to an **instance** of the outer class.
		So you can only build one when you already have an oven to attach it to.

		The usual way is an instance method on the outer class that calls \`new\` for you.

		There's also a special form. Take a variable holding an oven, then write dot new and the inner class name.
		It reads a little oddly, but it means: make a timer that belongs to this particular oven.
	`,
	code: {
		animation: stack(
			line("cls", "class Oven {"),
			line("inner", "    class Timer {}"),
			line("make", "    Timer makeTimer() { return new Timer(); }"),
			line("close", "}"),
			line("oven", "var oven = new Oven();"),
			slot.optional("t1", line("t1", "Oven.Timer a = oven.makeTimer();")),
			slot.optional("t2", line("t2", "Oven.Timer b = oven.new Timer();")),
		),
		flow: [
			on("instance").nth(1).focus("oven"),
			on("method").slots({ t1: "shown" }).focus("make", "t1"),
			on("special").slots({ t2: "shown" }).focus("t2"),
			on("dot").cursor("oven.new"),
			on("particular").bright("Oven.Timer b"),
		],
	},
})

const scope = section("inner-scope", {
	transcript: `
		Because a timer is made by a specific oven, it can see that oven's fields and methods.
		Here the timer reads \`degrees\` straight from its oven.

		Think of it as if the timer secretly holds a reference to the oven that made it.

		But what if the inner class has a field with the same name? Then the plain name means the inner one.
		To reach the outer field, write the outer class name, then dot this, then the field.
	`,
	code: {
		animation: stack(
			line("cls", "class Oven {"),
			line("deg", "    int degrees = 180;"),
			line("inner", "    class Timer {"),
			slot.optional("shadow", line("shadow", "        int degrees = 5;")),
			line("show", "        void show() {"),
			line("print", [
				"            IO.println(",
				slot("ref", { plain: "degrees", outer: "Oven.this.degrees" }),
				");",
				slot.optional("o1", output("180")),
				slot.optional("o2", output("5")),
				slot.optional("o3", output("180")),
			]),
			line("sclose", "        }"),
			line("iclose", "    }"),
			line("close", "}"),
		),
		flow: [
			on("fields").focus("deg"),
			on("reads").slots({ o1: "shown" }).focus("print").cursor("degrees", { nth: 2 }),
			on("reference").focus("cls", "inner"),
			on("same").slots({ shadow: "shown", o1: "hidden" }).focus("shadow"),
			on("plain").slots({ o2: "shown" }).focus("print"),
			on("this").slots({ ref: "outer", o2: "hidden", o3: "shown" }).cursor("Oven.this"),
		],
	},
})

const anonymousMain = section("anonymous-main-class", {
	since: { version: 25, note: "Implicitly declared classes: preview in 21 to 24, final in 25" },
	transcript: `
		Think back to the classes you wrote next to a plain \`void main\`. They were sitting inside the
		**anonymous main class** the whole time.

		Java quietly wraps that file in a class. That means every class you declared there was really an inner class.

		That's why those classes could see your top level fields.
		It's also why a static factory method on them won't compile: a static method has no instance around,
		so it can't make an inner class. Put such a class in its own file instead.
	`,
	code: {
		animation: stack(
			slot.optional("open", line("open", "class Main {  // added for you")),
			line("pet", "class Pet {"),
			line("name", "    String name;"),
			slot.optional("fac", line("fac", "    static Pet named(String n) { return new Pet(); }")),
			line("pclose", "}"),
			line("main", "void main() {"),
			line("body", "    var p = new Pet();"),
			line("mclose", "}"),
			slot.optional("close", line("close", "}")),
		),
		flow: [
			on("void").focus("main"),
			on("anonymous").slots({ open: "shown", close: "shown" }).focus("open", "close"),
			on("inner").focus("pet"),
			on("static").slots({ fac: "shown" }).focus("fac").squiggle("new Pet()").sound("error"),
		],
	},
})

const staticPrivate = section("static-and-private-inner", {
	transcript: `
		Mark an inner class **static**, and it behaves much more like a normal class.
		You can create one directly, with no outer instance needed.

		The trade off is that it can't see the outer instance's fields, because it wasn't made by an instance.
		This is the kind of inner class you'll see most in real code. Less magic means fewer surprises.

		Either kind can also be marked **private**. Then only code inside the outer class can use it.
	`,
	code: {
		animation: stack(
			line("cls", "class Oven {"),
			line("deg", "    int degrees = 180;"),
			line("inner", ["    ", slot.optional("priv", "private "), slot.optional("stat", "static "), "class Timer {}"]),
			line("close", "}"),
			slot.optional("use", line("use", "var t = new Oven.Timer();  // works when static")),
		),
		flow: [
			on("static").nth(1).slots({ stat: "shown" }).cursor("static"),
			on("directly").slots({ use: "shown" }).focus("use"),
			on("fields").focus("deg").squiggle("degrees"),
			on("magic").focus("inner"),
			on("private").slots({ priv: "shown", use: "hidden" }).cursor("private"),
		],
	},
})

export default chapter(
	"inner-classes",
	"Inner Classes",
	[
		group("inner-basics", "Inner Classes", [declaring, instances, scope]),
		group("inner-kinds", "Kinds of Inner Class", [anonymousMain, staticPrivate]),
	],
	{ description: "Classes inside classes: types, instances, scope, static and private", order: 44 },
)

import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Interfaces" in Modern Java by Ethan McCue (https://javabook.mccue.dev/interfaces, Apache-2.0).
// Lesson text and examples are original.

const declaration = section("interface-declaration", {
	transcript: `
		Generics let code ignore what's different between types. **Interfaces** do the opposite:
		they let code rely on what types have in common.

		To declare one, write interface, a name, and curly braces.
		Inside, list method signatures, each ending in a semicolon.
		No bodies, and no public or private. Just the promise that these methods exist.

		This one says that any instrument can play, and can tune a note, handing back a string.
	`,
	code: {
		animation: stack(
			line("decl", "interface Instrument {"),
			slot.optional("play", line("play", "    void play();")),
			slot.optional("tune", line("tune", "    String tune(String note);")),
			line("close", "}"),
		),
		flow: [
			on("common").focus("decl"),
			on("interface").nth(2).cursor("interface"),
			on("signatures").slots({ play: "shown", tune: "shown" }).focus("play", "tune"),
			on("semicolon").cursor(";", { nth: 1 }),
			on("promise").focus.all(),
			on("tune").nth(1).focus("tune").cursor("tune"),
		],
	},
})

const implementation = section("implementing-an-interface", {
	transcript: `
		A class signs up for an interface by writing \`implements\` and the interface name.

		Then it must define every method the interface lists, with matching names, parameters and return types.
		Leave one out, and the class won't compile.

		One detail to remember: the interface didn't say public, but your implementations must be **public**.
		Every method that comes from an interface is public.
	`,
	code: {
		animation: stack(
			line("cls", "class Guitar implements Instrument {"),
			slot.optional("play", line("play", ['    public void play() { IO.println("strum"); }'])),
			slot.optional("tune", line("tune", "    public String tune(String note) {")),
			slot.optional("ret", line("ret", '        return note + " sharp";')),
			slot.optional("tuneEnd", line("tuneEnd", "    }")),
			line("close", "}"),
		),
		flow: [
			on("implements").cursor("implements"),
			on("define").slots({ play: "shown" }).focus("play"),
			on("lists").slots({ tune: "shown", tuneEnd: "shown" }).focus("tune"),
			on("return").slots({ ret: "shown" }).focus("ret"),
			on("Leave").focus("cls").squiggle("Guitar"),
			on("public").nth(2).bright("public", { nth: 1 }).bright("public", { nth: 2 }),
		],
	},
})

const overrideNaming = section("override-and-naming", {
	transcript: `
		You can put \`@Override\` on methods that come from an interface, just like with to string.
		Java would already complain about a wrong signature here, but the annotation makes it obvious,
		at a glance, which methods fulfill the interface.

		Name interfaces the same way as classes, with a capital at the start of each word.
		Some teams add a capital I in front, like I instrument. It's not wrong, just a style. Follow the team you're on.
	`,
	code: {
		animation: stack(
			line("cls", ["class Guitar implements ", slot("name", { plain: "Instrument", prefixed: "IInstrument" }), " {"]),
			slot.optional("a1", line("a1", "    @Override")),
			line("play", '    public void play() { IO.println("strum"); }'),
			slot.optional("a2", line("a2", "    @Override")),
			line("tune", "    public String tune(String note) {"),
			line("ret", '        return note + " sharp";'),
			line("tuneEnd", "    }"),
			line("close", "}"),
		),
		flow: [
			on("@Override").slots({ a1: "shown", a2: "shown" }).focus("a1", "a2"),
			on("glance").focus("a1", "play", "a2", "tune", "ret", "tuneEnd"),
			on("Name").focus("cls").cursor("Instrument"),
			on("front").slots({ name: "prefixed" }).cursor("IInstrument"),
			on("Follow").slots({ name: "plain" }),
		],
	},
})

const subtypes = section("interface-subtypes", {
	transcript: `
		A class that implements an interface becomes a **subtype** of it.
		So a variable of type \`Instrument\` can hold a guitar.

		Through that variable, you can call any method the interface declares.
		Java runs the guitar's version, so calling play prints strum.

		Remember the split. The variable's type decides which methods you're allowed to call.
		The object's real class decides what actually happens when you call them.
		If guitars had an extra method, like a solo, you couldn't call it through an instrument variable.
	`,
	code: {
		animation: stack(
			line("v", "Instrument i = new Guitar();"),
			slot.optional("p", line("p", ["i.play();", slot.optional("o1", output("strum"))])),
			slot.optional("t", line("t", ['IO.println(i.tune("C"));', slot.optional("o2", output("C sharp"))])),
		),
		flow: [
			on("subtype").focus("v"),
			on("guitar").nth(1).cursor("new Guitar()"),
			on("method").slots({ p: "shown", t: "shown" }).focus("p", "t"),
			on("version").slots({ o2: "shown" }).focus("t"),
			on("strum").slots({ o1: "shown" }).focus("p").sound("pop"),
			on("allowed").cursor("Instrument"),
			on("real").cursor("Guitar"),
		],
	},
})

const multiple = section("multiple-implementations", {
	transcript: `
		Any number of classes can implement the same interface. Here's a kazoo, which plays very differently.

		Now write a method that takes an \`Instrument\`. It has no idea which kind it will get.
		It only knows the methods are there.

		Hand it a guitar, and it strums. Hand it a kazoo, and it buzzes.
		That flexibility is the whole point: one piece of code that works with things you haven't even written yet.
	`,
	code: {
		animation: stack(
			line("kazoo", "class Kazoo implements Instrument {"),
			line("kbody", '    // play prints "bzzz"'),
			line("kend", "}"),
			slot.optional("sig", line("sig", "void perform(Instrument i) {")),
			slot.optional("body", line("body", "    i.play();")),
			slot.optional("end", line("end", "}")),
			slot.optional("g", line("g", ["perform(new Guitar());", slot.optional("o1", output("strum"))])),
			slot.optional("k", line("k", ["perform(new Kazoo());", slot.optional("o2", output("bzzz"))])),
		),
		flow: [
			on("kazoo").nth(1).focus("kazoo", "kbody", "kend").cursor("Kazoo"),
			on("takes").slots({ sig: "shown", end: "shown" }).focus("sig").cursor("Instrument i"),
			on("knows").slots({ body: "shown" }).focus("body"),
			on("strums").slots({ g: "shown", o1: "shown" }).focus("g"),
			on("buzzes").slots({ k: "shown", o2: "shown" }).focus("k"),
			on("flexibility").focus("sig", "body", "end").sound("success"),
		],
	},
})

export default chapter(
	"interfaces",
	"Interfaces",
	[group("interfaces", "Interfaces", [declaration, implementation, overrideNaming, subtypes, multiple])],
	{ description: "Declare interfaces, implement them, and write code that works with any implementation", order: 52 },
)

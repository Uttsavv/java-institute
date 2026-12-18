import { chapter, empty, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Class Extension" in Modern Java by Ethan McCue (https://javabook.mccue.dev/class_extension, Apache-2.0).
// Lesson text and examples are original.

const extendAClass = section("extend-a-class", {
	transcript: `
		Just as interfaces can extend interfaces, classes can extend classes.
		Write extends, then the class being extended.
		We call that one the superclass, and the new one the subclass.

		If the superclass constructor needs arguments, the subclass constructor has to hand them over
		by calling super. Here, a guitar is an instrument, and it passes the instrument's name up
		to the constructor it extends.

		Older Java insisted that super came first in the constructor.
		Since Java twenty five, you may run statements before it, like checking an argument,
		as long as they don't touch the object that's still being built.
	`,
	code: {
		animation: stack(
			line("i1", "class Instrument {"),
			line("i2", "    String name;"),
			line("i3", "    Instrument(String name) { this.name = name; }"),
			line("i4", "}"),
			line("g1", ["class Guitar", slot.optional("ext", " extends Instrument"), " {"]),
			line("g2", "    int strings;"),
			line("g3", "    Guitar(int strings) {"),
			slot.optional("chk", line("chk", "        if (strings < 1)")),
			slot.optional("chk", line("thr", "            throw new IllegalArgumentException();")),
			slot.optional("sup", line("sup", '        super("guitar");')),
			line("g4", "        this.strings = strings;"),
			line("g5", "    }"),
			line("g6", "}"),
		),
		flow: [
			on("extends").nth(1).slots({ ext: "shown" }).cursor("extends"),
			on("superclass").nth(1).focus("i1", "i2", "i3", "i4"),
			on("subclass").nth(1).focus("g1", "g2", "g3", "g4", "g5", "g6"),
			on("arguments").focus("i3").cursor("String name", { after: "Instrument(" }),
			on("calling").slots({ sup: "shown" }).focus("sup").cursor("super"),
			on("passes").bright('"guitar"'),
			on("insisted").focus("g3", "sup"),
			on("checking").slots({ chk: "shown" }).focus("chk", "thr", "sup").cursor("if (strings < 1)"),
			on("touch").focus("chk", "thr"),
		],
	},
})

const inheritance = section("inheritance-and-override", {
	transcript: `
		When a class extends another, it **inherits** from it.
		All the superclass's fields and methods carry over.
		So a guitar can play, even though the guitar class never wrote a play method.

		But you can also override an inherited method to change what it does,
		just like overriding a default method in an interface.

		And while overriding, you can still reach the original.
		Writing super dot play runs the superclass version first,
		then the guitar adds its own flourish.
	`,
	code: {
		animation: stack(
			line("i1", "class Instrument {"),
			line("i2", '    void play() { IO.println("a note"); }'),
			line("i3", "}"),
			line("g1", "class Guitar extends Instrument {"),
			slot.optional("ov1", line("ov1", "    @Override void play() {")),
			slot.optional("sup", line("sup", "        super.play();")),
			slot.optional("ov2", line("ov2", '        IO.println("a strum");')),
			slot.optional("ov3", line("ov3", "    }")),
			line("g2", "}"),
			line("call", [
				"new Guitar().play();",
				slot.optional("o1", output("a note")),
				slot.optional("o2", output("a strum")),
				slot.optional("o3", output("a note, a strum")),
			]),
		),
		flow: [
			on("inherits").focus("i1", "i2", "i3"),
			on("play").nth(1).slots({ o1: "shown" }).focus("call"),
			on("override").nth(1).slots({ ov1: "shown", ov3: "shown" }).focus("ov1", "ov3").cursor("@Override"),
			on("change").slots({ ov2: "shown", o1: "hidden", o2: "shown" }).focus("ov1", "ov2", "ov3"),
			on("original").slots({ sup: "shown" }).focus("sup").cursor("super.play"),
			on("flourish").slots({ o2: "hidden", o3: "shown" }).focus("call").sound("success"),
		],
	},
})

const finalAndProtected = section("final-and-protected", {
	transcript: `
		Sometimes you don't want a method overridden. Mark it **final**,
		and any subclass that tries gets a compile error.
		A method the subclass can't see, like a private one, can't be overridden either.

		There's also a middle ground for visibility, called protected.
		A protected member is visible inside its own package, just like package private,
		plus to any subclass, even one in a different package.
		Use it for things that only subclasses should need.
	`,
	code: {
		animation: stack(
			line("i1", "class Instrument {"),
			line("tune", [
				"    ",
				slot("mod", { plain: empty, fin: "final ", priv: "private " }),
				'void tune() { IO.println("tuning"); }',
			]),
			slot.optional("vol", line("vol", "    protected int volume;")),
			line("i2", "}"),
			line("g1", "class Guitar extends Instrument {"),
			line("g2", '    void tune() { IO.println("twang"); }'),
			slot.optional("louder", line("louder", "    void louder() { volume++; }")),
			line("g3", "}"),
		),
		flow: [
			on("overridden").nth(1).focus("tune", "g2"),
			on("final").slots({ mod: "fin" }).cursor("final"),
			on("tries").squiggle('void tune() { IO.println("twang"); }', { color: "red" }).sound("error"),
			on("private").slots({ mod: "priv" }).cursor("private"),
			on("middle").slots({ mod: "plain" }),
			on("protected").nth(1).slots({ vol: "shown" }).focus("vol").cursor("protected"),
			on("plus").slots({ louder: "shown" }).focus("louder").cursor("volume++"),
		],
	},
})

const abstractClasses = section("abstract-classes", {
	transcript: `
		An **abstract** class can't be created directly. It exists only to be extended.
		Writing new instrument is now an error.

		An abstract class can declare abstract methods, with no body at all.
		Every concrete subclass, meaning one that isn't abstract itself, must fill them in.
		An abstract subclass is allowed to pass the job further down.

		Java's own \`AbstractList\` works this way. Write just get and size,
		and you inherit the rest of an entire list.
	`,
	code: {
		animation: stack(
			line("i1", ["", slot.optional("abs", "abstract "), "class Instrument {"]),
			slot.optional("m1", line("m1", "    abstract String sound();")),
			line("m2", "    void play() { IO.println(sound()); }"),
			line("i2", "}"),
			line("d1", "class Drum extends Instrument {"),
			line("d2", '    @Override String sound() { return "boom"; }'),
			line("d3", "}"),
			line("call", ["new Drum().play();", slot.optional("out", output("boom"))]),
			slot.optional("bad", line("bad", "var x = new Instrument();")),
			slot.optional("al", line("al", "// AbstractList: write get and size, inherit the rest")),
		),
		flow: [
			on("abstract").nth(1).slots({ abs: "shown" }).cursor("abstract"),
			on("error").slots({ bad: "shown" }).squiggle("new Instrument()", { color: "red" }).sound("error"),
			on("declare").slots({ bad: "hidden", m1: "shown" }).focus("m1"),
			on("body").cursor("sound()", { nth: 1 }),
			on("concrete").focus("d1", "d2", "d3"),
			on("fill").slots({ out: "shown" }).focus("d2", "call"),
			on("AbstractList").slots({ al: "shown" }).focus("al"),
		],
	},
})

const vsInterfaces = section("compared-to-interfaces", {
	transcript: `
		So how does extending a class compare with implementing an interface?
		Both give you a contract and some inherited behavior.
		But a class can pass down more: fields, behavior that depends on those fields,
		and real constructors.

		That power comes with a limit. A class can implement many interfaces,
		but it can extend only one class.

		The usual advice: use interfaces to describe what something can do.
		Reach for abstract classes mainly to share code and avoid duplication.
	`,
	code: {
		animation: stack(
			line("c1", "abstract class Counter {"),
			line("c2", "    private int count = 0;"),
			line("c3", "    abstract void onTick();"),
			line("c4", "    void tick() { count++; onTick(); IO.println(count); }"),
			line("c5", "}"),
			line("ifs", "interface Loud {}  interface Portable {}"),
			line("m1", "class Metronome extends Counter implements Loud, Portable {"),
			line("m2", '    void onTick() { IO.println("tock"); }'),
			line("m3", "}"),
		),
		flow: [
			on("contract").focus("c3", "m2"),
			on("fields").nth(1).focus("c2").cursor("count"),
			on("depends").focus("c2", "c4"),
			on("many").focus("m1").cursor("Loud, Portable"),
			on("only").cursor("extends Counter"),
			on("describe").focus("ifs"),
			on("share").focus("c1", "c2", "c3", "c4", "c5"),
		],
	},
})

const encapsulation = section("breaking-encapsulation", {
	transcript: `
		Inheritance has a subtle cost. A subclass can end up depending on
		the hidden details of how its superclass works.

		Here, the playlist's add all method calls add once for each song.
		A subclass overrides add to print every song, and that works.

		But suppose someone later tweaks add all to put songs straight into the list, skipping add.
		Nothing in the subclass changed, yet it silently stops printing.
		That's why people say inheritance breaks encapsulation.
	`,
	code: {
		animation: stack(
			line("p1", "class Playlist {"),
			line("p2", "    private final List<String> songs = new ArrayList<>();"),
			line("p3", "    void add(String song) { songs.add(song); }"),
			line("p4", "    void addAll(List<String> more) {"),
			line("p5", ["        for (var s : more) ", slot("loop", { viaAdd: "add(s);", direct: "songs.add(s);" })]),
			line("p6", "    }"),
			line("p7", "}"),
			line("l1", "class LoudPlaylist extends Playlist {"),
			line("l2", "    @Override void add(String song) {"),
			line("l3", "        IO.println(song); super.add(song);"),
			line("l5", "    }"),
			line("l6", "}"),
			line("call", 'new LoudPlaylist().addAll(List.of("Hey", "Yo"));'),
			slot.optional(
				"outL",
				line("out", [slot.optional("o1", output("Hey, Yo")), slot.optional("o2", output("(nothing)"))]),
			),
		),
		flow: [
			on("subtle").focus("p1", "p2", "p3", "p4", "p5", "p6", "p7"),
			on("calls").focus("p4", "p5").cursor("add(s)"),
			on("overrides").focus("l1", "l2", "l3", "l5", "l6"),
			on("print").nth(1).slots({ outL: "shown", o1: "shown" }).focus("call", "out"),
			on("tweaks").slots({ loop: "direct", o1: "hidden" }).focus("p5").cursor("songs.add(s)"),
			on("silently").slots({ o2: "shown" }).focus("call", "out").sound("doom"),
			on("encapsulation").focus.all(),
		],
	},
})

const finalClasses = section("final-classes", {
	transcript: `
		If all that sounds exhausting, there's a simple escape.
		Mark the class **final**, and nobody can extend it.

		Plenty of people make every class final unless they have a reason not to.
		It's not that extending would break anything. It's that never having to think about it
		is a relief.

		Records and enums are already final, automatically. You can't extend them at all.
	`,
	code: {
		animation: stack(
			line("t1", ["", slot.optional("fin", "final "), "class Ticket { int seat; }"]),
			slot.optional("sub", line("sub", "class VipTicket extends Ticket {}")),
			slot.optional("rec", line("rec", "record Point(int x, int y) {}")),
			slot.optional("en", line("en", "enum Light { RED, GREEN }")),
		),
		flow: [
			on("Mark").slots({ fin: "shown" }).cursor("final"),
			on("nobody").slots({ sub: "shown" }).squiggle("extends Ticket", { color: "red" }).sound("error"),
			on("relief").slots({ sub: "hidden" }).focus("t1"),
			on("Records").slots({ rec: "shown", en: "shown" }).focus("rec", "en"),
		],
	},
})

export default chapter(
	"class-extension",
	"Class Extension",
	[
		group("extension-basics", "Extending Classes", [extendAClass, inheritance, finalAndProtected]),
		group("extension-abstract", "Abstract Classes", [abstractClasses, vsInterfaces]),
		group("extension-cost", "The Cost of Inheritance", [encapsulation, finalClasses]),
	],
	{ description: "extends, super, overriding, protected, abstract and final classes", order: 65 },
)

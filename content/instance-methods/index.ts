import { chapter, classCard, diagram, group, line, obj, on, output, refs, section, slot, stack } from "@/lib/content"

// Follows "Instance Methods" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/instance_methods, Apache-2.0). Lesson text and examples are original.

const invocation = section("declaring-and-calling", {
	transcript: `
		Classes can hold methods too, not just fields. A method declared inside a class is an **instance method**.
		It looks like any method you've written before. It just lives between the class's curly braces.

		To call it, you need an object first. Write the variable, a dot, the method name,
		and the arguments in parentheses.

		And yes, instance methods take parameters, exactly like the methods you already know.
	`,
	code: {
		animation: stack(
			line("cls", "class Robot {"),
			line("w1", "    void wave() {"),
			line("w2", '        IO.println("*waves*");'),
			line("w3", "    }"),
			slot.optional("s1", line("s1", "    void say(String words) {")),
			slot.optional("s2", line("s2", '        IO.println("Robot says: " + words);')),
			slot.optional("s3", line("s3", "    }")),
			line("clsEnd", "}"),
			line("main", "void main() {"),
			line("mk", "    Robot bolt = new Robot();"),
			line("callWave", ["    bolt.wave();", slot.optional("o1", output("*waves*"))]),
			slot.optional(
				"callSay",
				line("callSay", ['    bolt.say("hello");', slot.optional("o2", output("Robot says: hello"))]),
			),
			line("mainEnd", "}"),
		),
		flow: [
			on("methods").nth(1).focus("w1", "w2", "w3"),
			on("instance").nth(1).cursor("void wave()"),
			on("braces").focus("cls", "w1", "w2", "w3", "clsEnd"),
			on("object").focus("mk"),
			on("dot").slots({ o1: "shown" }).focus("callWave").cursor(".wave"),
			on("parentheses").bright("()", { nth: 4 }),
			on("instance").nth(2).slots({ s1: "shown", s3: "shown" }).focus("s1"),
			on("parameters").slots({ s2: "shown" }).focus("s1", "s2").cursor("String words"),
			on("already").slots({ callSay: "shown", o2: "shown" }).focus("callSay"),
		],
	},
	component: diagram({ a: classCard("Robot"), b: null }, [
		on("methods")
			.nth(1)
			.state({ a: classCard("Robot", ["void wave()"], { note: "methods too" }) }),
		on("instance")
			.nth(1)
			.state({ a: classCard("Robot", ["void wave()"], { note: "instance method" }) }),
		on("object").state({ b: refs({ bolt: "@r" }, { r: obj("Robot") }) }),
		on("dot").state({
			b: refs({ bolt: "@r" }, { r: obj("Robot") }, { tones: { bolt: "on", r: "on" }, note: "bolt.wave()" }),
		}),
		on("parameters").state({
			a: classCard("Robot", ["void wave()", "void say(String w)"]),
			b: refs({ bolt: "@r" }, { r: obj("Robot") }, { tones: { bolt: "on", r: "on" }, note: 'bolt.say("hello")' }),
		}),
	]),
})

const fieldUse = section("using-fields", {
	transcript: `
		Inside an instance method, you can use the object's fields just by writing their names. No dot needed.

		You can change them, too, exactly like a local variable.
		Here, charge adds ten to the battery.

		Each call updates this robot's own battery, so the second report shows a bigger number.
	`,
	code: {
		animation: stack(
			line("cls", "class Robot {"),
			line("field", "    int battery;"),
			line("r1", "    void report() {"),
			line("r2", '        IO.println("Battery: " + battery);'),
			line("r3", "    }"),
			slot.optional("c1", line("c1", "    void charge() {")),
			slot.optional("c2", line("c2", "        battery = battery + 10;")),
			slot.optional("c3", line("c3", "    }")),
			line("clsEnd", "}"),
			line("mk", "Robot bolt = new Robot();"),
			line("set", "bolt.battery = 50;"),
			line("rep1", ["bolt.report();", slot.optional("o1", output("Battery: 50"))]),
			slot.optional(
				"calls",
				stack(
					line("cc", "bolt.charge();"),
					line("rep2", ["bolt.report();", slot.optional("o2", output("Battery: 60"))]),
				),
			),
		),
		flow: [
			on("Inside").focus("r1", "r2", "r3"),
			on("names").slots({ o1: "shown" }).cursor("battery", { nth: 2 }),
			on("change").slots({ c1: "shown", c3: "shown" }).focus("c1"),
			on("adds").slots({ c2: "shown" }).focus("c2").bright("battery + 10"),
			on("call").slots({ calls: "shown" }).focus("cc"),
			on("second").slots({ o2: "shown" }).focus("rep2").sound("success"),
		],
	},
	component: diagram({ a: refs({ bolt: "@r" }, { r: obj("Robot", { battery: 50 }) }) }, [
		on("names").state({
			a: refs(
				{ bolt: "@r" },
				{ r: obj("Robot", { battery: 50 }) },
				{ fieldTones: { "r.battery": "on" }, note: "just battery" },
			),
		}),
		on("change").state({
			a: refs(
				{ bolt: "@r" },
				{ r: obj("Robot", { battery: 50 }) },
				{ fieldTones: { "r.battery": "warn" }, note: "can change it" },
			),
		}),
		on("adds").state({
			a: refs(
				{ bolt: "@r" },
				{ r: obj("Robot", { battery: 60 }) },
				{ fieldTones: { "r.battery": "good" }, note: "+ 10" },
			),
		}),
		on("call").state({
			a: refs({ bolt: "@r" }, { r: obj("Robot", { battery: 60 }) }, { tones: { r: "on" }, note: "bolt's own battery" }),
		}),
		on("second").state({
			a: refs(
				{ bolt: "@r" },
				{ r: obj("Robot", { battery: 60 }) },
				{ fieldTones: { "r.battery": "on" }, note: "Battery: 60" },
			),
		}),
	]),
})

const derived = section("derived-values", {
	transcript: `
		A common job for a method is computing a value from the fields.
		Store a first and last name, and a method can answer the question: what's the full name?

		The method builds a new String each time you ask. Nothing extra is stored.
		So if the first name changes later, the full name stays in sync automatically.
	`,
	code: {
		animation: stack(
			line("cls", "class Person {"),
			line("f1", "    String first;"),
			line("f2", "    String last;"),
			line("m1", "    String fullName() {"),
			line("m2", '        return first + " " + last;'),
			line("m3", "    }"),
			line("clsEnd", "}"),
			line("mk", "Person p = new Person();"),
			line("s1", 'p.first = "Ada";'),
			line("s2", 'p.last = "Lovelace";'),
			line("print", ["IO.println(p.fullName());", slot.optional("out", output("Ada Lovelace"))]),
		),
		flow: [
			on("computing").focus("m1", "m2", "m3"),
			on("Store").focus("f1", "f2", "s1", "s2"),
			on("full").nth(1).focus("m1").cursor("fullName"),
			on("builds").focus("m2").bright('first + " " + last'),
			on("ask").slots({ out: "shown" }).focus("print"),
			on("stored").focus("f1", "f2"),
			on("sync").focus.all().sound("success"),
		],
	},
})

const callOthers = section("calling-other-methods", {
	transcript: `
		An instance method can call another method on the same object, just by writing its name.

		Here, greet starts by calling introduce, then prints a welcome.
		Notice there's no variable and no dot in front of that call.
		Java knows you mean the very object that greet was called on.

		Splitting the work up like this keeps each method small and focused on one job.
	`,
	code: {
		animation: stack(
			line("cls", "class Guide {"),
			line("field", "    String name;"),
			line("i1", "    void introduce() {"),
			line("i2", '        IO.println("I\'m " + name + ".");'),
			line("i3", "    }"),
			line("g1", "    void greet(String place) {"),
			line("g2", "        introduce();"),
			line("g3", '        IO.println("Welcome to " + place + "!");'),
			line("g4", "    }"),
			line("clsEnd", "}"),
			line("mk", 'Guide sam = new Guide();  sam.name = "Sam";'),
			line("call", ['sam.greet("the museum");', slot.optional("out", output("I'm Sam. Welcome to the museum!"))]),
		),
		flow: [
			on("another").focus("i1", "i2", "i3"),
			on("greet").nth(1).focus("g1"),
			on("introduce").focus("g2").cursor("introduce();"),
			on("welcome").focus("g3"),
			on("dot").bright("introduce();"),
			on("object").nth(2).slots({ out: "shown" }).focus("call"),
			on("Splitting").focus.all(),
		],
	},
})

const thisKeyword = section("this", {
	transcript: `
		Inside an instance method, there's a special variable called **this**.
		It holds the object the method was called on.

		You'll need it when a parameter has the same name as a field.
		Plain age means the parameter. this dot age means the field. Writing it out removes any doubt.

		Some people write this dot before every field, purely for clarity, even when Java doesn't require it.
	`,
	code: {
		animation: stack(
			line("cls", "class Cat {"),
			line("field", "    int age;"),
			line("m1", "    boolean isOlderThan(int age) {"),
			line("m2", "        return this.age > age;"),
			line("m3", "    }"),
			line("clsEnd", "}"),
			line("mk", "Cat tom = new Cat();"),
			line("set", "tom.age = 4;"),
			line("print", ["IO.println(tom.isOlderThan(2));", slot.optional("out", output("true"))]),
		),
		flow: [
			on("this").nth(1).focus("m2").cursor("this"),
			on("parameter").nth(1).focus("field", "m1").cursor("int age", { nth: 2 }),
			on("means").nth(1).bright("> age"),
			on("means").nth(2).bright("this.age"),
			on("doubt").slots({ out: "shown" }).focus("print"),
			on("clarity").focus("m2").bright("this."),
		],
	},
	component: diagram({ a: refs({ tom: "@c" }, { c: obj("Cat", { age: 4 }) }) }, [
		on("this")
			.nth(1)
			.state({ a: refs({ tom: "@c", this: "@c" }, { c: obj("Cat", { age: 4 }) }, { tones: { this: "on" } }) }),
		on("called")
			.nth(2)
			.state({
				a: refs(
					{ tom: "@c", this: "@c" },
					{ c: obj("Cat", { age: 4 }) },
					{ tones: { this: "on", c: "on" }, note: "the object called on" },
				),
			}),
		on("parameter")
			.nth(1)
			.state({
				a: refs(
					{ tom: "@c", this: "@c", age: 2 },
					{ c: obj("Cat", { age: 4 }) },
					{ tones: { age: "warn" }, fieldTones: { "c.age": "warn" }, note: "same name" },
				),
			}),
		on("means")
			.nth(1)
			.state({
				a: refs(
					{ tom: "@c", this: "@c", age: 2 },
					{ c: obj("Cat", { age: 4 }) },
					{ tones: { age: "on" }, note: "age: parameter" },
				),
			}),
		on("means")
			.nth(2)
			.state({
				a: refs(
					{ tom: "@c", this: "@c", age: 2 },
					{ c: obj("Cat", { age: 4 }) },
					{ tones: { this: "on" }, fieldTones: { "c.age": "on" }, note: "this.age: field" },
				),
			}),
		on("doubt").state({
			a: refs(
				{ tom: "@c", this: "@c", age: 2 },
				{ c: obj("Cat", { age: 4 }) },
				{ tones: { this: "good", age: "good" }, note: "4 > 2" },
			),
		}),
		on("clarity").state({
			a: refs({ tom: "@c", this: "@c" }, { c: obj("Cat", { age: 4 }) }, { tones: { this: "on" }, note: "this.field" }),
		}),
	]),
})

export default chapter(
	"instance-methods",
	"Instance Methods",
	[
		group("methods-on-objects", "Methods on Objects", [invocation, fieldUse, derived]),
		group("inside-methods", "Inside a Method", [callOthers, thisKeyword]),
	],
	{ description: "Methods that live in a class, use its fields, and this", order: 25 },
)

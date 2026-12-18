import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Reflection" in Modern Java by Ethan McCue (https://javabook.mccue.dev/reflection, Apache-2.0).
// Lesson text and examples are original.

const classObjects = section("class-objects", {
	transcript: `
		**Reflection** is when a program looks at its own structure while it runs.
		It's like your code glancing in a mirror.

		Everything starts with a class object. If you know the class up front,
		write its name followed by dot class. That gives you a \`Class\` object describing \`String\`.

		If all you have is some unknown value, call \`getClass\` on it. Every object has that method.
		Since you can't know the exact type ahead of time, write a question mark in the angle brackets.
		That's a wildcard.
	`,
	code: {
		animation: stack(
			line("a", "Class<String> s = String.class;"),
			line("pa", ["IO.println(s);", slot.optional("o1", output("class java.lang.String"))]),
			slot.optional("thing", line("thing", "Object mystery = 42;")),
			slot.optional("b", line("b", "Class<?> c = mystery.getClass();")),
			slot.optional("pb", line("pb", ["IO.println(c);", slot.optional("o2", output("class java.lang.Integer"))])),
		),
		flow: [
			on("mirror").focus.all(),
			on("dot").cursor("String.class"),
			on("describing").slots({ o1: "shown" }).focus("pa"),
			on("unknown").slots({ thing: "shown" }).focus("thing"),
			on("getClass").slots({ b: "shown" }).cursor("getClass").focus("b"),
			on("question").cursor("<?>"),
			on("wildcard").slots({ pb: "shown", o2: "shown" }).focus("pb"),
		],
	},
})

const fields = section("fields", {
	transcript: `
		Once you have a class object, you can ask it about its fields.
		\`getFields\` returns an array of \`Field\` objects, one for each public field.
		Here that's name and moons.

		Notice the private mass field is missing. To see every field, whatever its visibility,
		use \`getDeclaredFields\` instead.

		To grab one field by its name, use \`getField\`. If no public field has that name,
		it throws a \`NoSuchFieldException\`.
	`,
	code: {
		animation: stack(
			line("cls", "class Planet {"),
			line("f1", "    public String name;"),
			line("f2", "    public int moons;"),
			line("f3", "    private double mass;"),
			line("end", "}"),
			line("loop", [
				"for (Field f : Planet.class.",
				slot("getter", { pub: "getFields()", all: "getDeclaredFields()" }),
				")",
			]),
			line("print", [
				"    IO.println(f.getName());",
				slot.optional("o1", output("name, moons")),
				slot.optional("o2", output("name, moons, mass")),
			]),
			slot.optional("one", line("one", 'Field moons = Planet.class.getField("moons");')),
		),
		flow: [
			on("fields").nth(1).focus("f1", "f2", "f3"),
			on("getFields").cursor("getFields").focus("loop", "print"),
			on("moons").nth(1).slots({ o1: "shown" }),
			on("mass").squiggle("private double mass", { color: "yellow" }),
			on("visibility").slots({ getter: "all", o1: "hidden", o2: "shown" }).cursor("getDeclaredFields"),
			on("grab").slots({ one: "shown" }).focus("one").cursor("getField"),
			on("NoSuchFieldException").bright('"moons"'),
		],
	},
})

const readWrite = section("read-and-write", {
	transcript: `
		A \`Field\` object isn't tied to any one planet. To read a value, call \`get\`
		and pass the object you want to read from. The same field gives a different answer for each object.

		To change a value, call \`set\` with the object and the new value.
		Now Earth has two moons.

		Two things can go wrong. Touching a field you aren't allowed to, like a private or final one,
		throws an \`IllegalAccessException\`. And setting a value of the wrong type,
		like a string into an int field, throws an \`IllegalArgumentException\`.
	`,
	code: {
		animation: stack(
			line("field", 'Field moons = Planet.class.getField("moons");'),
			line("earth", 'var earth = new Planet("Earth", 1);'),
			line("mars", 'var mars = new Planet("Mars", 2);'),
			slot.optional("g1", line("g1", ["IO.println(moons.get(earth));", slot.optional("o1", output("1"))])),
			slot.optional("g2", line("g2", ["IO.println(moons.get(mars));", slot.optional("o2", output("2"))])),
			slot.optional("set", line("set", "moons.set(earth, 2);")),
			slot.optional("g3", line("g3", ["IO.println(moons.get(earth));", slot.optional("o3", output("2"))])),
			slot.optional(
				"bad",
				line("bad", ['moons.set(mars, "lots");', slot.optional("o4", output("IllegalArgumentException"))]),
			),
		),
		flow: [
			on("tied").focus("field"),
			on("read").nth(1).slots({ g1: "shown" }).cursor("get"),
			on("from").slots({ o1: "shown" }).focus("g1"),
			on("different").slots({ g2: "shown", o2: "shown" }).focus("g2"),
			on("change").slots({ set: "shown" }).focus("set").cursor("set"),
			on("Now").slots({ g3: "shown", o3: "shown" }).focus("g3").sound("pop"),
			on("wrong").slots({ bad: "shown" }).focus("bad"),
			on("string").squiggle('"lots"', { color: "red" }),
			on("IllegalArgumentException").slots({ o4: "shown" }).sound("error"),
		],
	},
})

const methods = section("methods", {
	transcript: `
		Methods work the same way. \`getMethods\` lists every public method,
		including the ones every class picks up from \`Object\`, like \`toString\` and \`equals\`.
		\`getDeclaredMethods\` lists only the ones written in the class itself, private ones included.

		Fetching a single method is trickier than a field, because methods can be overloaded.
		Two methods can share a name and differ only in what they take.
		So \`getMethod\` wants the name, followed by the class object of each parameter type.
		Ask for beep with no extras, or beep with int dot class, and you get two different methods.
		No match means a \`NoSuchMethodException\`.
	`,
	code: {
		animation: stack(
			line("cls", "class Robot {"),
			line("m1", "    public void beep() {}"),
			line("m2", "    public void beep(int times) {}"),
			line("end", "}"),
			line("all", [
				"Robot.class.",
				slot("getter", { pub: "getMethods()", own: "getDeclaredMethods()" }),
				slot.optional("o1", output("beep, beep, toString, equals, …")),
				slot.optional("o2", output("beep, beep")),
			]),
			slot.optional("a", line("a", 'Method plain = Robot.class.getMethod("beep");')),
			slot.optional("b", line("b", 'Method counted = Robot.class.getMethod("beep", int.class);')),
		),
		flow: [
			on("getMethods").cursor("getMethods").slots({ o1: "shown" }).focus("all"),
			on("Object").bright("toString, equals"),
			on("getDeclaredMethods").slots({ getter: "own", o1: "hidden", o2: "shown" }).cursor("getDeclaredMethods"),
			on("overloaded").focus("m1", "m2"),
			on("getMethod").nth(2).slots({ a: "shown" }).cursor("getMethod"),
			on("extras").focus("a"),
			on("dot").slots({ b: "shown" }).focus("b").cursor("int.class"),
			on("different").focus("a", "b"),
		],
	},
})

const invoke = section("invoke", {
	transcript: `
		Once you have a \`Method\`, call \`invoke\` to run it.

		For an ordinary instance method, the first argument is the object to run it on.
		Any arguments after that get passed along to the method.
		Here we make a robot beep three times.

		Static methods don't belong to any object, so that first argument is ignored.
		By convention you pass \`null\`. It looks odd, but it works.
	`,
	code: {
		animation: stack(
			line("cls", "class Robot {"),
			line("beep", "    public void beep(int times) {"),
			line("beepBody", '        IO.println("beep x" + times);'),
			line("beepEnd", "    }"),
			line("reset", '    public static void reset() { IO.println("reset!"); }'),
			line("end", "}"),
			line("getBeep", 'Method beep = Robot.class.getMethod("beep", int.class);'),
			slot.optional(
				"callBeep",
				line("callBeep", ["beep.invoke(new Robot(), 3);", slot.optional("o1", output("beep x3"))]),
			),
			slot.optional("getReset", line("getReset", 'Method reset = Robot.class.getMethod("reset");')),
			slot.optional("callReset", line("callReset", ["reset.invoke(null);", slot.optional("o2", output("reset!"))])),
		),
		flow: [
			on("invoke").slots({ callBeep: "shown" }).cursor("invoke"),
			on("ordinary").cursor("new Robot()"),
			on("along").bright("3", { nth: 1, after: "Robot()" }),
			on("three").slots({ o1: "shown" }).focus("callBeep").sound("pop"),
			on("Static").focus("reset"),
			on("ignored").slots({ getReset: "shown" }).focus("getReset"),
			on("null").slots({ callReset: "shown" }).focus("callReset").cursor("null"),
			on("works").slots({ o2: "shown" }).sound("success"),
		],
	},
})

const constructors = section("constructors", {
	transcript: `
		Constructors follow the same pattern. \`getConstructor\` takes the parameter types, just like \`getMethod\`.
		One quirk: if nothing matches, there's no special constructor exception.
		Java reuses \`NoSuchMethodException\`.

		To make an object, call \`newInstance\` with the arguments.
		Because we started from a class of \`Lamp\`, we get back a constructor of \`Lamp\`,
		so no cast is needed.

		And if you want them all, \`getConstructors\` returns an array of every public one.
	`,
	code: {
		animation: stack(
			line("cls", "class Lamp {"),
			line("field", "    public boolean on;"),
			line("c0", "    public Lamp() {}"),
			line("c1", "    public Lamp(boolean on) { this.on = on; }"),
			line("end", "}"),
			line("get", "Constructor<Lamp> c = Lamp.class"),
			line("get2", "    .getConstructor(boolean.class);"),
			slot.optional("make", line("make", "Lamp lamp = c.newInstance(true);")),
			slot.optional("show", line("show", ["IO.println(lamp.on);", slot.optional("o1", output("true"))])),
			slot.optional("all", line("all", "var all = Lamp.class.getConstructors();")),
			slot.optional("count", line("count", ["IO.println(all.length);", slot.optional("o2", output("2"))])),
		),
		flow: [
			on("pattern").focus("get", "get2"),
			on("getConstructor").nth(1).cursor("boolean.class"),
			on("quirk").focus("c0", "c1"),
			on("NoSuchMethodException").focus("get", "get2"),
			on("newInstance").slots({ make: "shown" }).cursor("newInstance").focus("make"),
			on("back").bright("Constructor<Lamp>"),
			on("cast").slots({ show: "shown", o1: "shown" }).focus("show"),
			on("getConstructors").slots({ all: "shown" }).focus("all").cursor("getConstructors"),
			on("every").slots({ count: "shown", o2: "shown" }).focus("count"),
		],
	},
})

export default chapter(
	"reflection",
	"Reflection",
	[
		group("reflection-fields", "Classes and Fields", [classObjects, fields, readWrite]),
		group("reflection-calls", "Methods and Constructors", [methods, invoke, constructors]),
	],
	{ description: "Class objects, fields, methods and constructors inspected at runtime", order: 62 },
)

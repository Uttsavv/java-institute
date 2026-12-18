import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Constructors" in Modern Java by Ethan McCue (https://javabook.mccue.dev/constructors, Apache-2.0).
// Lesson text and examples are original.

const declaration = section("declaration", {
	transcript: `
		A **constructor** is a special method that sets up a new object before any other code gets to use it.

		To declare one, write the name of the class again, with no return type at all. Not even void.

		Inside its body, give the fields their starting values. Here, every new robot begins awake.

		When you write new, followed by the class name and empty parentheses, Java runs the constructor for you.
		So printing the field shows true.
	`,
	code: {
		animation: stack(
			line("class", "class Robot {"),
			line("field", "    boolean awake;"),
			line("ctor", "    Robot() {"),
			line("set", "        awake = true;"),
			line("ctorEnd", "    }"),
			line("close", "}"),
			line("blank", ""),
			line("make", "Robot bolt = new Robot();"),
			line("print", ["IO.println(bolt.awake);", slot.optional("out", output("true"))]),
		),
		flow: [
			on("constructor").nth(1).focus("ctor", "set", "ctorEnd"),
			on("declare").cursor("Robot()", { nth: 1 }),
			on("void").squiggle("Robot()", { nth: 1 }),
			on("starting").focus("set").bright("awake = true"),
			on("new").nth(3).focus("make").cursor("new"),
			on("printing").slots({ out: "shown" }).focus("print").sound("success"),
		],
	},
})

const defaultConstructor = section("the-default-constructor", {
	transcript: `
		What if you never write a constructor? Java quietly gives you one anyway.
		It's called the **default constructor**.

		It takes no arguments and runs no code, so every field keeps its default value,
		like zero, false, or null.

		That's why making objects worked back before you had ever heard of constructors.

		Write a constructor of your own, though, and that free one is gone. You'll see what that means next.
	`,
	code: {
		animation: stack(
			line("class", "class Robot {"),
			line("field", "    boolean awake;"),
			line("hint", ["    ", slot.optional("ghost", "// Robot() {}  <- Java adds this for you")]),
			line("close", "}"),
			line("blank", ""),
			line("make", "Robot bolt = new Robot();"),
			line("print", ["IO.println(bolt.awake);", slot.optional("out", output("false"))]),
		),
		flow: [
			on("never").focus("class", "field", "close"),
			on("quietly").slots({ ghost: "shown" }).focus("hint").sound("pop"),
			on("default").nth(1).cursor("Robot() {}"),
			on("false").slots({ out: "shown" }).focus("print"),
			on("making").focus("make").cursor("new"),
		],
	},
})

const args = section("arguments", {
	transcript: `
		Constructors can take arguments, just like methods. Use them to fill in fields with values the caller picks.

		Here the argument and the field share a name. Writing this, then a dot, means the field.
		So this line copies the argument into the field.

		You pass the arguments inside the parentheses after new. This robot is named Bolt.

		One catch. Once you declare a constructor with arguments, the default one disappears.
		Empty parentheses no longer compile.
	`,
	code: {
		animation: stack(
			line("class", "class Robot {"),
			line("field", "    String name;"),
			line("ctor", "    Robot(String name) {"),
			line("set", "        this.name = name;"),
			line("ctorEnd", "    }"),
			line("close", "}"),
			line("blank", ""),
			line("make", 'Robot bolt = new Robot("Bolt");'),
			line("print", ["IO.println(bolt.name);", slot.optional("out", output("Bolt"))]),
			slot.optional("bad", line("bad", "Robot nobody = new Robot();  // error")),
		),
		flow: [
			on("arguments").nth(1).cursor("String name", { nth: 2 }),
			on("share").focus("field", "ctor"),
			on("dot").cursor("this.name"),
			on("copies").focus("set").bright("this.name = name"),
			on("pass").focus("make").bright('"Bolt"'),
			on("named").slots({ out: "shown" }).focus("print"),
			on("disappears").slots({ bad: "shown" }).focus("bad"),
			on("compile").squiggle("new Robot()").sound("error"),
		],
	},
})

const finalFields = section("final-fields", {
	transcript: `
		Mark a field **final**, and it can never change once the object exists.

		Java insists that the constructor gives every final field a value.
		Leave out this assignment, and the class won't compile.

		Later on, trying to rename the robot is an error too.

		You can also give a final field its value right where you declare it.
		Now every robot gets four wheels, no constructor work needed.
	`,
	code: {
		animation: stack(
			line("class", "class Robot {"),
			line("field", "    final String name;"),
			slot.optional("wheels", line("wheels", "    final int wheels = 4;")),
			line("ctor", "    Robot(String name) {"),
			line("set", "        this.name = name;"),
			line("ctorEnd", "    }"),
			line("close", "}"),
			line("blank", ""),
			line("make", 'Robot bolt = new Robot("Bolt");'),
			line("rename", 'bolt.name = "Zap";  // error'),
		),
		flow: [
			on("final").nth(1).cursor("final"),
			on("insists").focus("ctor", "set", "ctorEnd"),
			on("Leave").squiggle("this.name = name"),
			on("rename").focus("rename").squiggle("bolt.name").sound("error"),
			on("declare").slots({ wheels: "shown" }).focus("wheels"),
			on("four").bright("= 4"),
		],
	},
})

const invariants = section("invariants", {
	transcript: `
		Constructors can throw exceptions too, and that turns out to be surprisingly useful.

		This constructor refuses any battery level below zero or above one hundred.
		Try it, and the program crashes before the object ever exists.

		So every robot that does exist has a sensible battery. Because the field is final, it stays sensible forever.

		A rule like that, true for every single instance, is called an **invariant**.
	`,
	code: {
		animation: stack(
			line("class", "class Robot {"),
			line("battery", "    final int battery;"),
			line("ctor", "    Robot(int battery) {"),
			line("if", "        if (battery < 0 || battery > 100) {"),
			line("throw", '            throw new RuntimeException("Bad battery");'),
			line("endif", "        }"),
			line("set", "        this.battery = battery;"),
			line("ctorEnd", "    }"),
			line("close", "}"),
			line("blank", ""),
			line("bad", ["Robot r = new Robot(150);", slot.optional("out", output("RuntimeException: Bad battery"))]),
		),
		flow: [
			on("throw").focus("throw").cursor("throw"),
			on("refuses").focus("if").bright("battery < 0 || battery > 100"),
			on("crashes").slots({ out: "shown" }).focus("bad").sound("doom"),
			on("sensible").nth(1).focus("set"),
			on("final").cursor("final"),
			on("invariant").focus.all().sound("success"),
		],
	},
})

const overloads = section("overloads", {
	transcript: `
		Just like methods, a class can have several constructors, as long as each one takes
		a different number or different types of arguments. These are **overloads**.

		The first one only needs a name, and starts the battery full.
		The second lets you choose the battery level yourself.

		When you call new, Java looks at the arguments you passed and picks the matching constructor.
		One argument runs the first. Two arguments run the second.
	`,
	code: {
		animation: stack(
			line("class", "class Robot {"),
			line("name", "    final String name;"),
			line("battery", "    final int battery;"),
			line("c1", "    Robot(String name) {"),
			line("c1a", "        this.name = name;"),
			line("c1b", "        this.battery = 100;"),
			line("c1End", "    }"),
			line("c2", "    Robot(String name, int battery) {"),
			line("c2a", "        this.name = name;"),
			line("c2b", "        this.battery = battery;"),
			line("c2End", "    }"),
			line("close", "}"),
			line("bolt", 'Robot bolt = new Robot("Bolt");'),
			line("zap", 'Robot zap = new Robot("Zap", 40);'),
		),
		flow: [
			on("several").focus("c1", "c2"),
			on("first").nth(1).focus("c1", "c1a", "c1b", "c1End"),
			on("starts").bright("this.battery = 100"),
			on("second").nth(1).focus("c2", "c2a", "c2b", "c2End"),
			on("picks").focus("bolt", "zap"),
			on("argument").after("picks").focus("bolt", "c1"),
			on("Two").focus("zap", "c2"),
		],
	},
})

const delegation = section("delegation", {
	since: {
		version: 25,
		feature: "Statements before this()",
		note: "Flexible constructor bodies: preview in 22 to 24, final in 25",
	},
	transcript: `
		Overloads often do the same work, with the shorter one just filling in a default.
		That means any checks get copied too, and copies drift apart.

		Instead, one constructor can **delegate** to another. Write this, followed by arguments in parentheses.
		Here the short version hands over the name, plus a full battery of one hundred.

		Now the checking lives in exactly one place.

		The call to this used to be required as the very first line.
		Since Java twenty five, a few statements may come before it, like checking an argument,
		as long as they don't use the object that's still being built.
	`,
	code: {
		animation: stack(
			line("class", "class Robot {"),
			line("fields", "    final String name;  final int battery;"),
			line("c1", "    Robot(String name) {"),
			slot("body", {
				copy: stack(
					line("dup1", "        if (name.length() == 0)"),
					line("dup1b", "            throw new RuntimeException();"),
					line("dup2", "        this.name = name;  this.battery = 100;"),
				),
				delegate: line("del", "        this(name, 100);"),
			}),
			line("c1End", "    }"),
			line("c2", "    Robot(String name, int battery) {"),
			line("check", "        if (name.length() == 0)"),
			line("checkb", "            throw new RuntimeException();"),
			line("set", "        this.name = name;  this.battery = battery;"),
			line("c2End", "    }"),
			line("close", "}"),
		),
		flow: [
			on("same").focus("dup1", "dup1b", "check", "checkb"),
			on("drift").squiggle("if (name.length() == 0)", { nth: 1 }).squiggle("throw new RuntimeException()", { nth: 1 }),
			on("delegate").slots({ body: "delegate" }).focus("c1", "del", "c1End").sound("whoosh"),
			on("parentheses").cursor("this("),
			on("hands").bright("this(name, 100)"),
			on("exactly").focus("check", "checkb", "set").sound("success"),
			on("very").focus("c1", "del", "c1End").cursor("this("),
			on("statements").bright("this(name, 100)"),
		],
	},
})

export default chapter(
	"constructors",
	"Constructors",
	[
		group("setting-up", "Setting Up Objects", [declaration, defaultConstructor, args]),
		group("ctor-rules", "Rules and Shortcuts", [finalFields, invariants, overloads, delegation]),
	],
	{
		description: "Give new objects their starting state, enforce rules, and offer several ways to build them",
		order: 32,
	},
)

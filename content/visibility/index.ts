import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Visibility" in Modern Java by Ethan McCue (https://javabook.mccue.dev/visibility, Apache-2.0).
// Lesson text and examples are original.

const privateMethods = section("private-methods", {
	transcript: `
		When all your code sits in one file, everything is visible. Any method can call any other method.

		Once you split code into files, you get a choice. Mark a method **private**,
		and only code inside that class can call it.

		The kettle uses this helper to decide when the water is boiling. Code in Main.java can't call it at all.

		That lets you box up a piece of logic without worrying about what happens if outside code calls it at the wrong time.
	`,
	code: {
		animation: stack(
			line("h1", "// Kettle.java"),
			line("class", "class Kettle {"),
			line("temp", "    int temperature;"),
			line("helper", ["    ", slot.optional("priv", "private "), "boolean isBoiling() {"]),
			line("hBody", "        return temperature >= 100;"),
			line("hClose", "    }"),
			line("heat", "    void heat() {"),
			line("inc", "        temperature += 10;"),
			line("check", '        if (isBoiling()) IO.println("Click!");'),
			line("hEnd", "    }"),
			line("cEnd", "}"),
			line("blank", ""),
			line("h2", "// Main.java"),
			line("bad", "new Kettle().isBoiling();  // error"),
		),
		flow: [
			on("visible").focus("check", "bad"),
			on("private").nth(1).slots({ priv: "shown" }).cursor("private").sound("pop"),
			on("helper").focus("helper", "hBody", "hClose", "check"),
			on("Main.java").focus("bad").squiggle("isBoiling()", { nth: 3 }).sound("error"),
			on("box").focus("helper", "hBody", "hClose"),
		],
	},
})

const privateFields = section("private-fields", {
	transcript: `
		Fields can be private too. Then code in other files can't read the field or change it directly.

		This scoreboard keeps its points private. The only way to change them is to call score,
		which adds exactly one.

		Outside code that tries to set the points to a million won't compile.

		Because every change has to go through score, the scoreboard stays in full control of its own points.
	`,
	code: {
		animation: stack(
			line("h1", "// Scoreboard.java"),
			line("class", "class Scoreboard {"),
			line("field", "    private int points = 0;"),
			line("score", "    void score() { points++; }"),
			line("cEnd", "}"),
			line("blank", ""),
			line("h2", "// Main.java"),
			line("make", "var board = new Scoreboard();"),
			line("ok", "board.score();"),
			line("bad", "board.points = 1000000;  // error"),
		),
		flow: [
			on("private").nth(1).cursor("private"),
			on("scoreboard").focus("field"),
			on("score").nth(1).after("call").focus("score", "ok"),
			on("million").focus("bad").squiggle("board.points").sound("error"),
		],
	},
})

const invariants = section("invariants", {
	transcript: `
		Why hide a field? Usually to protect an **invariant**, a rule that should always hold.

		Say a bank balance must never go negative. The constructor can reject a bad starting amount.
		Making the field final would keep it safe, but then you could never deposit anything.

		A private field is the middle ground. Other code can only go through your methods,
		and every method checks the rule. Try to withdraw too much, and it refuses.
	`,
	code: {
		animation: stack(
			line("class", "class Account {"),
			line("field", "    private int balance;"),
			line("ctor", "    Account(int start) {"),
			line("cCheck", "        if (start < 0)"),
			line("cThrow", '            throw new RuntimeException("Negative");'),
			line("cSet", "        balance = start;"),
			line("cEnd", "    }"),
			line("dep", "    void deposit(int amount) { balance += amount; }"),
			line("wd", "    void withdraw(int amount) {"),
			line("wCheck", "        if (amount > balance)"),
			line("wThrow", '            throw new RuntimeException("Too much");'),
			line("wSet", "        balance -= amount;"),
			line("wEnd", "    }"),
			line("end", "}"),
		),
		flow: [
			on("hide").focus("field"),
			on("negative").focus("ctor", "cCheck", "cThrow", "cSet", "cEnd"),
			on("reject").bright("start < 0"),
			on("deposit").focus("dep"),
			on("middle").cursor("private"),
			on("checks").focus("wd", "wCheck", "wThrow", "wSet", "wEnd"),
			on("refuses").bright("amount > balance").sound("error"),
		],
	},
})

const accessors = section("accessors", {
	transcript: `
		If the balance is private, how does anyone find out what it is? You give them a method.

		A method that simply hands back a field's value is called an **accessor**.
		Here it shares the field's name, so you read the balance by calling balance with empty parentheses.

		You've used accessors before. A string's length method lets you see its length,
		without ever showing you how the string stores its characters.
	`,
	code: {
		animation: stack(
			line("class", "class Account {"),
			line("field", "    private int balance;"),
			line("dots", "    // constructor, deposit and withdraw..."),
			slot.optional("acc", line("acc", "    int balance() { return balance; }")),
			line("end", "}"),
			line("blank", ""),
			slot.optional("use", line("use", ["IO.println(account.balance());", slot.optional("out", output("50"))])),
			slot.optional("str", line("str", ['IO.println("hello".length());', slot.optional("o2", output("5"))])),
		),
		flow: [
			on("private").focus("field"),
			on("method").nth(1).slots({ acc: "shown" }).focus("acc"),
			on("accessor").cursor("int balance()"),
			on("calling").slots({ use: "shown", out: "shown" }).focus("use").cursor("balance()", { nth: 2 }),
			on("length").nth(1).slots({ str: "shown", o2: "shown" }).focus("str").cursor("length()"),
		],
	},
})

const gettersSetters = section("getters-and-setters", {
	transcript: `
		Browse code online and you'll often see classes like this. Every field is private,
		and every field gets a pair of methods: a **getter** that starts with get, and a **setter** that starts with set.

		You might reasonably ask how that's any different from leaving the fields visible.
		In a class like this, it barely is.

		It's mostly a habit left over from the early two thousands. We'll come back to why.
		For now, just know you're not missing anything.
	`,
	code: {
		animation: stack(
			slot("shape", {
				gs: stack(
					line("class", "class Person {"),
					line("f", "    private String name;"),
					line("get", "    String getName() { return name; }"),
					line("set", "    void setName(String name) { this.name = name; }"),
					line("end", "}"),
				),
				plain: stack(line("class", "class Person {"), line("f", "    String name;"), line("end", "}")),
			}),
		),
		flow: [
			on("private").nth(1).cursor("private"),
			on("getter").focus("get").cursor("getName"),
			on("setter").focus("set").cursor("setName"),
			on("visible").slots({ shape: "plain" }).focus.all().sound("whoosh"),
			on("habit").slots({ shape: "gs" }),
		],
	},
})

export default chapter(
	"visibility",
	"Visibility",
	[
		group("hiding", "Hiding Things", [privateMethods, privateFields, invariants]),
		group("access", "Controlled Access", [accessors, gettersSetters]),
	],
	{ description: "Private methods and fields, invariants, accessors, and getters and setters", order: 39 },
)

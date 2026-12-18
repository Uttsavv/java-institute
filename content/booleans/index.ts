import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Booleans" in Modern Java by Ethan McCue (https://javabook.mccue.dev/boolean, Apache-2.0).
// Lesson text and examples are original.

const booleans = section("true-and-false", {
	transcript: `
		Our first new type is \`boolean\`.
		A boolean has exactly two possible values: \`true\` and \`false\`.

		Use one whenever something is a yes or no question.
		Is it raining? Is the door locked? Did the player win?
	`,
	code: {
		animation: stack(
			line("a", "boolean isRaining = true;"),
			slot.optional("b", line("b", "boolean doorLocked = false;")),
			slot.optional("c", line("c", "boolean playerWon = false;")),
		),
		flow: [
			on("boolean").nth(1).cursor("boolean"),
			on("values").bright("true"),
			on("false").nth(1).slots({ b: "shown" }).bright("false"),
			on("raining").focus("a"),
			on("locked").focus("b"),
			on("win").slots({ c: "shown" }).focus("c"),
		],
	},
})

const not = section("not", {
	transcript: `
		The **not** operator, an exclamation mark, flips a boolean.
		Not true is false, and not false is true.

		If there are cookies in the house, then I have not stuck to my diet.
		If there are no cookies, I have. Flip one, and the other flips with it.
	`,
	code: {
		animation: stack(
			line("a", ["boolean cookiesInHouse = ", slot("cookies", { yes: "true", no: "false" }), ";"]),
			line("b", [
				"boolean stuckToDiet = !cookiesInHouse;",
				slot.optional("rf", output("false")),
				slot.optional("rt", output("true")),
			]),
		),
		flow: [
			on("exclamation").cursor("!"),
			on("cookies").nth(1).focus("a").bright("true"),
			on("stuck").slots({ rf: "shown" }).focus("b"),
			on("no").slots({ cookies: "no", rf: "hidden", rt: "shown" }).sound("pop"),
			on("Flip").nth(2).focus.all(),
		],
	},
})

const and = section("and", {
	transcript: `
		Two booleans can be combined with **and**, written as two ampersands.

		The result is true only when both sides are true.
		I'll go for a swim if it's sunny and the pool is open.
		If either one is false, so is the whole thing.
	`,
	code: {
		animation: stack(
			line("a", ["boolean sunny = ", slot("sunny", { t: "true", f: "false" }), ";"]),
			line("b", "boolean poolOpen = true;"),
			line("c", [
				"boolean goSwimming = sunny && poolOpen;",
				slot.optional("rt", output("true")),
				slot.optional("rf", output("false")),
			]),
		),
		flow: [
			on("ampersands").cursor("&&"),
			on("both").slots({ rt: "shown" }).focus("c"),
			on("swim").focus.all(),
			on("either").slots({ sunny: "f", rt: "hidden", rf: "shown" }).bright("false").sound("sad"),
		],
	},
})

const or = section("or", {
	transcript: `
		The other way to combine booleans is **or**, written as two vertical bars.

		Now the result is true if at least one side is true.
		I'll pet the dog if the dog looks friendly, or the owner does.

		Notice that both being true is fine too. Java's or means one, the other, or both.
	`,
	code: {
		animation: stack(
			line("a", ["boolean dogFriendly = ", slot("dog", { f: "false", t: "true" }), ";"]),
			line("b", "boolean ownerFriendly = true;"),
			line("c", ["boolean petTheDog = dogFriendly || ownerFriendly;", slot.optional("rt", output("true"))]),
		),
		flow: [
			on("bars").cursor("||"),
			on("least").slots({ rt: "shown" }).focus("c"),
			on("owner").bright("true", { nth: 1 }),
			on("both").slots({ dog: "t" }).bright("true").sound("success"),
		],
	},
})

const precedence = section("operator-precedence", {
	transcript: `
		When you mix these operators, Java follows an order, just like multiplication comes before addition in math.

		Not goes first. Then and. Then or.

		So here, not \`b\` becomes true, then \`a\` and true is true, and finally true or \`c\` is true.

		Parentheses change the order, just like in math. When in doubt, add them.
		They make your intent obvious to the next reader.
	`,
	code: {
		animation: stack(
			line("a", "boolean a = true;"),
			line("b", "boolean b = false;"),
			line("c", "boolean c = false;"),
			line("r", [
				"boolean result = ",
				slot("expr", { plain: "a && !b || c", parens: "a && (!b || c)" }),
				";",
				slot.optional("out", output("true")),
			]),
		),
		flow: [
			on("order").nth(1).focus("r"),
			on("Not").nth(1).cursor("!"),
			on("and").nth(1).cursor("&&"),
			on("or").nth(1).cursor("||"),
			on("becomes").bright("!b"),
			on("finally").slots({ out: "shown" }).sound("success"),
			on("Parentheses").slots({ expr: "parens" }).bright("(!b || c)"),
		],
	},
})

export default chapter(
	"booleans",
	"Booleans",
	[group("logic", "True and False", [booleans, not, and, or, precedence])],
	{ description: "true, false, and the !, && and || operators", order: 5 },
)

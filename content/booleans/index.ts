import { arr, chapter, diagram, flow, group, kv, line, on, output, section, slot, stack, vars } from "@/lib/content"

type Tone = "on" | "good" | "bad" | "dim" | "warn" | "pick"

const TF = [
	["true", "true"],
	["true", "false"],
	["false", "true"],
	["false", "false"],
]
/** A truth table as four rows like `true && false → false`; results show "?" until revealed. Tones by case 0-3 */
const table = (op: string, results: string[] | null, tones: Record<number, Tone> = {}, note?: string) => {
	const keys = TF.map(([a, b]) => `${a} ${op} ${b}`)
	return kv(
		keys.map((k, i) => [k, results ? (results[i] ?? "?") : "?"] as const),
		{
			tones: Object.fromEntries(Object.entries(tones).map(([i, t]) => [keys[Number(i)], t])),
			...(note ? { note } : {}),
		},
	)
}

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
	component: diagram({ order: ["v", "k"], v: arr(["true", "false"], { label: "boolean", indices: false }) }, [
		on("values").state({ v: arr(["true", "false"], { label: "boolean", indices: false, note: "only two" }) }),
		on("false")
			.nth(1)
			.state({ v: arr(["true", "false"], { label: "boolean", indices: false, tones: { 0: "on", 1: "on" } }) }),
		on("yes").state({
			v: arr(["true", "false"], { label: "boolean", indices: false, under: { 0: "yes", 1: "no" } }),
		}),
		on("raining").state({ k: kv([["raining?", "true"]], { tones: { "raining?": "on" } }) }),
		on("locked").state({
			k: kv(
				[
					["raining?", "true"],
					["locked?", "false"],
				],
				{ tones: { "locked?": "on" } },
			),
		}),
		on("win").state({
			k: kv(
				[
					["raining?", "true"],
					["locked?", "false"],
					["won?", "false"],
				],
				{ tones: { "won?": "on" } },
			),
		}),
	]),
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
			line("b", "boolean stuckToDiet = !cookiesInHouse;"),
		),
		flow: [
			on("exclamation").cursor("!"),
			on("cookies").nth(1).focus("a").bright("true"),
			on("stuck").focus("b"),
			on("no").slots({ cookies: "no" }).sound("pop"),
			on("Flip").nth(2).focus.all(),
		],
	},
	component: diagram({ order: ["f", "v"], f: flow(["true", "!", "false"]) }, [
		on("exclamation").state({ f: flow(["true", "!", "false"], { active: 1 }) }),
		on("false").state({ f: flow(["true", "!", "false"], { active: 2 }) }),
		on("false")
			.nth(2)
			.state({ f: flow(["false", "!", "true"], { active: 0 }) }),
		on("true")
			.nth(2)
			.state({ f: flow(["false", "!", "true"], { active: 2 }) }),
		on("cookies")
			.nth(1)
			.state({ f: flow(["true", "!", "false"]), v: vars({ cookies: "true" }) }),
		on("stuck").state({ f: flow(["true", "!", "false"], { active: 2 }), v: vars({ cookies: "true", diet: "false" }) }),
		on("no").state({
			f: flow(["false", "!", "true"], { active: 2 }),
			v: vars({ cookies: "false", diet: "true" }, { prev: { cookies: "true", diet: "false" } }),
		}),
		on("Flip")
			.nth(2)
			.state({
				v: vars({ cookies: "false", diet: "true" }, { tones: { cookies: "on", diet: "on" }, note: "always opposite" }),
			}),
	]),
})

const ANDS = ["true", "false", "false", "false"]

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
			line("c", "boolean goSwimming = sunny && poolOpen;"),
		),
		flow: [
			on("ampersands").cursor("&&"),
			on("both").focus("c"),
			on("swim").focus.all(),
			on("either").slots({ sunny: "f" }).bright("false").sound("sad"),
		],
	},
	component: diagram({ t: table("&&", null) }, [
		on("both").state({ t: table("&&", ANDS, { 0: "good" }) }),
		on("swim").state({ t: table("&&", ANDS, { 0: "good" }, "swim!") }),
		on("either").state({ t: table("&&", ANDS, { 1: "bad", 2: "bad", 3: "bad" }, "any false → false") }),
	]),
})

const ORS = ["true", "true", "true", "false"]

const or = section("or", {
	transcript: `
		The other way to combine booleans is **or**, written as two vertical bars.

		Now the result is true if at least one side is true.
		I'll pet the dog if the dog looks friendly, or the owner does.

		Notice that both being true is fine too. Java's or means one, the other, or both.
	`,
	code: {
		animation: stack(
			line("a", ["boolean dogNice = ", slot("dog", { f: "false", t: "true" }), ";"]),
			line("b", "boolean ownerNice = true;"),
			line("c", "boolean pet = dogNice || ownerNice;"),
		),
		flow: [
			on("bars").cursor("||"),
			on("least").focus("c"),
			on("owner").bright("true", { nth: 1 }),
			on("both").slots({ dog: "t" }).bright("true").sound("success"),
		],
	},
	component: diagram({ t: table("||", null) }, [
		on("least").state({ t: table("||", ORS, { 0: "good", 1: "good", 2: "good" }) }),
		on("owner").state({ t: table("||", ORS, { 2: "on" }, "pet the dog") }),
		on("both").state({ t: table("||", ORS, { 0: "on" }, "both is fine") }),
		on("means").state({ t: table("||", ORS, { 0: "good", 1: "good", 2: "good", 3: "bad" }) }),
	]),
})

const expr = (cells: string[], opts: Parameters<typeof arr>[1] = {}) => arr(cells, { indices: false, ...opts })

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
	component: diagram({ order: ["o", "r"], r: expr(["a", "&&", "!b", "||", "c"]) }, [
		on("order")
			.nth(1)
			.state({ o: flow(["!", "&&", "||"], { label: "order" }) }),
		on("Not")
			.nth(1)
			.state({ o: flow(["!", "&&", "||"], { label: "order", active: 0 }) }),
		on("and")
			.nth(1)
			.state({ o: flow(["!", "&&", "||"], { label: "order", active: 1 }) }),
		on("or")
			.nth(1)
			.state({ o: flow(["!", "&&", "||"], { label: "order", active: 2 }) }),
		on("not")
			.nth(2)
			.state({ r: expr(["a", "&&", "!b", "||", "c"], { tones: { 2: "on" } }) }),
		on("becomes").state({ r: expr(["a", "&&", "true", "||", "c"], { tones: { 2: "good" } }) }),
		on("true")
			.nth(3)
			.state({ r: expr(["true", "||", "c"], { tones: { 0: "good" } }) }),
		on("c").state({ r: expr(["true"], { tones: { 0: "good" } }) }),
		on("Parentheses").state({
			o: null,
			r: expr(["a", "&&", "(!b || c)"], { tones: { 2: "on" }, note: "( ) goes first" }),
		}),
	]),
})

export default chapter(
	"booleans",
	"Booleans",
	[group("logic", "True and False", [booleans, not, and, or, precedence])],
	{ description: "true, false, and the !, && and || operators", order: 5 },
)

import { arr, chapter, diagram, flow, group, kv, line, on, output, section, slot, stack, vars } from "@/lib/content"

type ArrOpts = Parameters<typeof arr>[1]

// Follows "Integers" in Modern Java by Ethan McCue (https://javabook.mccue.dev/integers, Apache-2.0).
// Lesson text and examples are original.

const integers = section("int", {
	transcript: `
		Whole numbers in Java have the type \`int\`, short for integer.
		Positive, negative, or zero, as long as there's no decimal point.

		Writing a number straight into your code is called an **integer literal**,
		because the number is literally right there in the program.
	`,
	code: {
		animation: stack(
			line("a", "int lives = 3;"),
			slot.optional("b", line("b", "int temperature = -12;")),
			slot.optional("c", line("c", "int score = 0;")),
		),
		flow: [
			on("int").nth(1).cursor("int"),
			on("Positive").focus("a"),
			on("negative").slots({ b: "shown" }).focus("b"),
			on("zero").slots({ c: "shown" }).focus("c"),
			on("literal").focus.all().bright("3").bright("-12").bright("0"),
		],
	},
})

const arithmetic = section("arithmetic", {
	transcript: `
		Integers support the math you'd expect.
		Plus adds, minus subtracts, and a star multiplies.

		Each line computes a new int from two others.
		Ten plus three is thirteen. Ten minus three is seven. Ten times three is thirty.
	`,
	code: {
		animation: stack(
			line("a", "int a = 10;"),
			line("b", "int b = 3;"),
			slot.optional("sum", line("sum", ["IO.println(a + b);", slot.optional("o1", output("13"))])),
			slot.optional("diff", line("diff", ["IO.println(a - b);", slot.optional("o2", output("7"))])),
			slot.optional("prod", line("prod", ["IO.println(a * b);", slot.optional("o3", output("30"))])),
		),
		flow: [
			on("Plus").slots({ sum: "shown" }).bright("+"),
			on("minus").nth(1).slots({ diff: "shown" }).bright("-"),
			on("star").slots({ prod: "shown" }).bright("*"),
			on("thirteen").slots({ o1: "shown" }).focus("sum"),
			on("seven").slots({ o2: "shown" }).focus("diff"),
			on("thirty").slots({ o3: "shown" }).focus("prod").sound("success"),
		],
	},
})

const PAIRS = { 0: "on", 1: "on", 2: "pick", 3: "pick", 4: "on", 5: "on" } as const
const dots = (opts: ArrOpts = {}) => arr(["●", "●", "●", "●", "●", "●", "●"], { indices: false, ...opts })

const division = section("division", {
	transcript: `
		Division is where integers get surprising.

		Seven divided by two should be three and a half. But an int can't hold a half,
		so Java simply throws the fraction away. The answer is three.

		To get what was thrown away, use the percent sign. It gives the **remainder**.
		Two goes into seven three times, with one left over. So seven remainder two is one.
	`,
	code: {
		animation: stack(
			line("div", ["IO.println(7 / 2);", slot.optional("guess", output("3.5 ?")), slot.optional("real", output("3"))]),
			slot.optional("rem", line("rem", ["IO.println(7 % 2);", slot.optional("o2", output("1"))])),
		),
		flow: [
			on("Seven").nth(1).cursor("/"),
			on("half").nth(1).slots({ guess: "shown" }),
			on("away").nth(1).slots({ guess: "hidden", real: "shown" }).sound("derp"),
			on("percent").slots({ rem: "shown" }).cursor("%"),
			on("over").focus("rem"),
			on("one").nth(2).slots({ o2: "shown" }).sound("success"),
		],
	},
	component: diagram({ d: dots({ label: "7" }) }, [
		on("two").state({ d: dots({ label: "7", tones: PAIRS, note: "pairs of 2" }) }),
		on("half")
			.nth(1)
			.state({ d: dots({ label: "7", tones: PAIRS, note: "3½ ?" }) }),
		on("half")
			.nth(2)
			.state({ d: dots({ label: "7", tones: { ...PAIRS, 6: "warn" }, under: { 6: "half" } }) }),
		on("away")
			.nth(1)
			.state({ d: dots({ label: "7", tones: PAIRS, crossed: [6], note: "7 / 2 = 3" }) }),
		on("percent").state({ d: dots({ label: "7", tones: { ...PAIRS, 6: "on" }, note: "7 % 2 = ?" }) }),
		on("over").state({ d: dots({ label: "7", tones: { ...PAIRS, 6: "good" }, under: { 6: "left" } }) }),
		on("one")
			.nth(2)
			.state({ d: dots({ label: "7", tones: { ...PAIRS, 6: "good" }, under: { 6: "left" }, note: "7 % 2 = 1" }) }),
	]),
})

const ring = (opts: ArrOpts = {}) => arr([0, 1, 2], { indices: false, ...opts })

const remainderCircle = section("going-in-circles", {
	transcript: `
		The remainder is handy for making numbers go in a circle.

		Say we want to count zero, one, two, and then wrap back to zero.
		Add one, then take the remainder after dividing by three.
		Three divided by three leaves nothing, so the value wraps back to zero.

		Clock faces, turns in a game, days of the week. They all go in circles like this.
	`,
	code: {
		animation: stack(
			line("decl", "int turn = 0;"),
			line("step", [
				"turn = (turn + 1) % 3;",
				slot.optional("v1", output("1")),
				slot.optional("v2", output("2")),
				slot.optional("v0", output("0")),
			]),
		),
		flow: [
			on("count").focus("decl"),
			on("Add").slots({ v1: "shown" }).cursor("+"),
			on("remainder").nth(2).slots({ v1: "hidden", v2: "shown" }).cursor("%"),
			on("nothing").slots({ v2: "hidden", v0: "shown" }).sound("pop"),
			on("Clock").focus.all(),
		],
	},
	component: diagram({ order: ["c", "f"], c: ring() }, [
		on("circle").state({ c: ring({ note: "round and round" }) }),
		on("count").state({ c: ring({ ptr: { turn: 0 }, tones: { 0: "on" } }) }),
		on("one").state({ c: ring({ ptr: { turn: 1 }, tones: { 1: "on" } }) }),
		on("and").state({ c: ring({ ptr: { turn: 2 }, tones: { 2: "on" } }) }),
		on("wrap").state({
			c: ring({ ptr: { turn: 0 }, tones: { 0: "good" }, note: "back to 0" }),
		}),
		on("Add").state({ c: ring({ ptr: { turn: 0 } }), f: flow(["turn", "+ 1", "% 3"], { active: 1 }) }),
		on("remainder")
			.nth(2)
			.state({ f: flow(["turn", "+ 1", "% 3"], { active: 2 }) }),
		on("three").state({
			c: arr([0, 1, 2, 3], {
				indices: false,
				ptr: { turn: 3 },
				tones: { 3: "warn" },
				note: "3 % 3 = 0",
			}),
		}),
		on("nothing").state({
			c: arr([0, 1, 2, 3], {
				indices: false,
				ptr: { turn: 0 },
				crossed: [3],
				tones: { 0: "good" },
				note: "back to 0",
			}),
		}),
		on("wraps").state({ c: ring({ ptr: { turn: 0 }, tones: { 0: "good" }, note: "back to 0" }) }),
		on("Clock").state({ c: ring({ note: "clocks, turns, days" }), f: null }),
	]),
})

const line5 = (opts: ArrOpts = {}) => arr([0, 1, 2, 3, 4, 5], { indices: false, ptr: { x: 3 }, ...opts })

const comparison = section("comparison", {
	transcript: `
		Comparing two ints gives you a boolean.

		Two equals signs ask whether they are equal.
		An exclamation mark and an equals sign ask whether they are not equal.
		And you also get less than, greater than, and their "or equal" versions.

		One catch. In math you might write that \`x\` is between zero and five all at once.
		Java doesn't allow that. Instead, check each side separately and join them with and.
	`,
	code: {
		animation: stack(
			line("x", "int x = 3;"),
			slot.optional("eq", line("eq", ["IO.println(x == 3);", slot.optional("o1", output("true"))])),
			slot.optional("ne", line("ne", ["IO.println(x != 3);", slot.optional("o2", output("false"))])),
			slot.optional("lt", line("lt", ["IO.println(x < 5);", slot.optional("o3", output("true"))])),
			slot.optional(
				"range",
				line("range", ["boolean inRange = ", slot("rangeExpr", { math: "0 < x < 5", java: "0 < x && x < 5" }), ";"]),
			),
		),
		flow: [
			on("signs").slots({ eq: "shown" }).cursor("=="),
			on("equal").after("whether").slots({ o1: "shown" }),
			on("exclamation").slots({ ne: "shown", o2: "shown" }).cursor("!="),
			on("less").slots({ lt: "shown", o3: "shown" }).cursor("<"),
			on("between").slots({ range: "shown" }).focus("range"),
			on("allow").squiggle("0 < x < 5", { color: "red" }).sound("error"),
			on("join").slots({ rangeExpr: "java" }).cursor("&&").sound("success"),
		],
	},
	component: diagram({ order: ["x", "k", "n"], x: vars({ x: 3 }) }, [
		on("signs").state({ k: kv([["x == 3", "?"]]) }),
		on("equal")
			.after("whether")
			.state({ k: kv([["x == 3", "true"]], { tones: { "x == 3": "good" } }) }),
		on("exclamation").state({
			k: kv(
				[
					["x == 3", "true"],
					["x != 3", "false"],
				],
				{ tones: { "x != 3": "on" } },
			),
		}),
		on("less").state({
			k: kv(
				[
					["x == 3", "true"],
					["x != 3", "false"],
					["x < 5", "true"],
				],
				{ tones: { "x < 5": "on" }, note: "answers are booleans" },
			),
		}),
		on("between").state({ k: null, n: line5({ span: [1, 4] }) }),
		on("allow").state({ n: line5({ span: [1, 4], note: "0 < x < 5 ✗" }) }),
		on("side").state({ n: line5({ tones: { 0: "on" }, note: "0 < x" }) }),
		on("join").state({ n: line5({ tones: { 0: "on", 5: "on" }, span: [1, 4], note: "0 < x && x < 5" }) }),
	]),
})

const shorthands = section("shorthands", {
	transcript: `
		Updating a variable using its own value is so common that Java has shortcuts.

		Plus equals adds to the current value. Star equals multiplies it.
		There are matching ones for minus, divide and remainder.

		Adding exactly one is so common it gets an even shorter form: plus plus.
		And minus minus subtracts one.
	`,
	code: {
		animation: stack(
			line("decl", "int score = 10;"),
			line("long", ["score = score + 5;", slot.optional("o0", output("15"))]),
			slot.optional("plusEq", line("plusEq", ["score += 5;", slot.optional("o1", output("20"))])),
			slot.optional("timesEq", line("timesEq", ["score *= 2;", slot.optional("o2", output("40"))])),
			slot.optional("inc", line("inc", ["score++;", slot.optional("o3", output("41"))])),
			slot.optional("dec", line("dec", ["score--;", slot.optional("o4", output("40"))])),
		),
		flow: [
			on("own").focus("long").slots({ o0: "shown" }),
			on("Plus").nth(1).slots({ plusEq: "shown", o1: "shown" }).cursor("+="),
			on("Star").slots({ timesEq: "shown", o2: "shown" }).cursor("*="),
			on("plus").nth(2).slots({ inc: "shown", o3: "shown" }).cursor("++"),
			on("subtracts").slots({ dec: "shown", o4: "shown" }).cursor("--"),
		],
	},
})

const range = (opts: ArrOpts = {}) =>
	arr(["min", "…", "0", "…", "max"], { indices: false, under: { 0: "-2.1B", 4: "+2.1B" }, ...opts })

const limits = section("limits", {
	transcript: `
		Unlike numbers in math, an \`int\` has limits.
		It can only hold values from about negative two point one billion to positive two point one billion.

		Go past the top and the number **overflows**. It wraps all the way around to the most negative value.
		No error, no warning. Just a very wrong number.

		For now, \`int\` is plenty. Later we'll meet types that hold bigger numbers.
	`,
	code: {
		animation: stack(
			line("max", "int atLimit = 2147483647;"),
			slot.optional("over", line("over", ["int oneMore = atLimit + 1;", slot.optional("out", output("-2147483648"))])),
		),
		flow: [
			on("limits").bright("2147483647"),
			on("top").slots({ over: "shown" }).focus("over"),
			on("wraps").slots({ out: "shown" }).sound("doom"),
			on("wrong").squiggle("oneMore", { color: "red" }),
		],
	},
	component: diagram({ n: range() }, [
		on("limits").state({ n: range({ tones: { 0: "warn", 4: "warn" }, note: "int has ends" }) }),
		on("negative").state({ n: range({ tones: { 0: "on" } }) }),
		on("positive").state({ n: range({ tones: { 4: "on" } }) }),
		on("top").state({ n: range({ ptr: { x: 4 }, tones: { 4: "on" }, note: "max + 1 ?" }) }),
		on("wraps").state({ n: range({ ptr: { x: 0 }, trail: { x: [4] }, tones: { 0: "bad" }, note: "wraps to min" }) }),
		on("error").state({ n: range({ ptr: { x: 0 }, trail: { x: [4] }, tones: { 0: "bad" }, note: "no error!" }) }),
	]),
})

export default chapter(
	"integers",
	"Integers",
	[
		group("int-math", "Integer Math", [integers, arithmetic, division, remainderCircle]),
		group("int-compare", "Comparing and Updating", [comparison, shorthands, limits]),
	],
	{ description: "int, arithmetic, division, remainder, comparison and overflow", order: 6 },
)

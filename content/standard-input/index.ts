import { chapter, diagram, flow, group, kv, line, on, output, section, slot, stack, term, vars } from "@/lib/content"

const RUN = "java Main.java"
const Q = "Name? "
/** The program running in a terminal: its printed lines so far, with no shell prompt until it ends */
const running = (out: string[], note?: string) =>
	term([{ cmd: RUN, out }], { prompt: false, ...(note ? { note } : {}) })

// Follows "Standard Input" in Modern Java by Ethan McCue (https://javabook.mccue.dev/standard_input, Apache-2.0).
// Lesson text and examples are original.

const prompting = section("prompting", {
	since: { version: 25, feature: "IO.readln", note: "java.lang.IO: preview in 23 and 24 (as java.io.IO), final in 25" },
	transcript: `
		So far our programs talk, but they never listen. Let's fix that.

		\`IO.readln\` prints a question, then waits for the person at the keyboard to type an answer and press enter.
		Whatever they typed comes back as a String.

		Here, if they type Ada, the program says hello to Ada.
		Our programs can finally react to people.
	`,
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("ask", '    String name = IO.readln("Name? ");'),
			slot.optional("greet", line("greet", '    IO.println("Hello, " + name);')),
			line("close", "}"),
		),
		flow: [
			on("listen").focus("ask"),
			on("question").bright('"Name? "'),
			on("waits").cursor("readln"),
			on("String").at("String", (t) => t.bright().cursor()),
			on("Ada").nth(1).bright("name"),
			on("hello").slots({ greet: "shown" }).focus("greet").sound("success"),
		],
	},
	component: diagram({ order: ["t", "v"], t: term([]) }, [
		on("listen").state({ t: running([]) }),
		on("question").state({ t: running([Q]) }),
		on("waits").state({ t: running([`${Q}▌`], "waiting for you") }),
		on("enter").state({ t: running([`${Q}▌`], "type, then Enter") }),
		on("String").state({ t: running([`${Q}▌`]), v: vars({ name: "?" }, { label: "String", tones: { name: "dim" } }) }),
		on("Ada")
			.nth(1)
			.state({
				t: running([`${Q}Ada`]),
				v: vars({ name: '"Ada"' }, { label: "String", tones: { name: "good" } }),
			}),
		on("hello").state({ t: term([{ cmd: RUN, out: [`${Q}Ada`, "Hello, Ada"], tone: "good" }]) }),
	]),
})

const parsing = section("reading-numbers", {
	transcript: `
		\`readln\` always gives you a String, even if the person typed a number.
		The text four two is not the same as the number forty two.

		To turn it into an int, use \`Integer.parseInt\`.
		For a double, use \`Double.parseDouble\`.

		Now we can do real math with it.
		But if someone types something that isn't a number, like the word potato, the program crashes.
		Later in the book we'll learn how to handle that gracefully.
	`,
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("ask", '    String ageText = IO.readln("Age? ");'),
			slot.optional("parse", line("parse", "    int age = Integer.parseInt(ageText);")),
			slot.optional(
				"dbl",
				stack(line("dbl", "    double height = Double.parseDouble("), line("dbl2", '        IO.readln("Height? "));')),
			),
			slot.optional("math", line("math", ["    IO.println(age + 1);", slot.optional("out", output("43"))])),
			line("close", "}"),
		),
		flow: [
			on("String").nth(1).cursor("String"),
			on("forty").squiggle("ageText"),
			on("Integer.parseInt").slots({ parse: "shown" }).focus("parse").cursor("parseInt"),
			on("Double.parseDouble").slots({ dbl: "shown" }).focus("dbl", "dbl2").cursor("parseDouble"),
			on("math").slots({ math: "shown", out: "shown" }).focus("math").sound("success"),
			on("potato").focus("parse").squiggle("Integer.parseInt(ageText)", { color: "red" }).sound("doom"),
		],
	},
	component: diagram({ order: ["k", "f", "d"], k: vars({ ageText: '"42"' }) }, [
		on("String")
			.nth(1)
			.state({ k: vars({ ageText: '"42"' }, { tones: { ageText: "warn" }, note: "a String" }) }),
		on("two").state({ k: kv([['"42"', "text: 4, then 2"]]) }),
		on("forty").state({
			k: kv([
				['"42"', "text: 4, then 2"],
				["42", "the number"],
			]),
		}),
		on("Integer.parseInt").state({ k: null, f: flow(['"42"', "parseInt", "42"], { active: 2 }) }),
		on("Double.parseDouble").state({ d: flow(['"1.8"', "parseDouble", "1.8"], { active: 2 }) }),
		on("math").state({ d: null, f: flow(["42", "+ 1", "43"], { active: 2 }) }),
		on("potato").state({ f: flow(['"potato"', "parseInt", "?"], { active: 1 }) }),
		on("crashes").state({ f: flow(['"potato"', "parseInt", "crash"], { active: 2, note: "not a number" }) }),
	]),
})

export default chapter("standard-input", "Standard Input", [group("input", "Talking Back", [prompting, parsing])], {
	description: "Asking questions with IO.readln and reading numbers",
	order: 10,
})

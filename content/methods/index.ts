import { arr, chapter, diagram, empty, group, line, on, output, pile, section, slot, stack, vars } from "@/lib/content"

// Follows "Methods" in Modern Java by Ethan McCue (https://javabook.mccue.dev/methods, Apache-2.0).
// Lesson text and examples are original.

type ArrOpts = NonNullable<Parameters<typeof arr>[1]>
type Cells = Parameters<typeof arr>[0]

const mainBlocks = (cells: Cells, o: ArrOpts = {}) => arr(cells, { label: "main", indices: false, ...o })
const banners = ["banner", "code", "banner"]
const calls = ["banner()", "code", "banner()"]
/** void cheer() { … } as its four pieces */
const all4 = (tone: NonNullable<ArrOpts["tones"]>[string]) => ({ 0: tone, 1: tone, 2: tone, 3: tone })
const pieces = (o: ArrOpts = {}) => arr(["void", "cheer", "()", "{ … }"], { indices: false, ...o })

const whyMethods = section("why-methods", {
	transcript: `
		Up to now, every line you've written has lived inside \`main\`. That's fine for tiny programs,
		but it doesn't scale.

		Picture a program that prints the same banner in two places. You'd copy those lines each time,
		and when the banner changes, you'd have to fix every copy.

		A **method** is a named chunk of code that you can run whenever you like.
		Methods let you split a big program into small, reusable pieces.
		You might also hear them called functions.
	`,
	code: {
		animation: stack(
			line("top", ["void ", slot("shape", { repeated: "main", extracted: "banner" }), "() {"]),
			line("b1", '    IO.println("+--------+");'),
			line("b2", '    IO.println("| SCORES |");'),
			line("b3", '    IO.println("+--------+");'),
			slot("shape", {
				repeated: empty,
				extracted: stack(line("close", "}"), line("blank", ""), line("main", "void main() {")),
			}),
			slot("calls", { copied: empty, called: line("call1", "    banner();") }),
			line("more0", "    // ... lots more code ..."),
			slot("calls", {
				copied: stack(
					line("c1", '    IO.println("+--------+");'),
					line("c2", '    IO.println("| SCORES |");'),
					line("c3", '    IO.println("+--------+");'),
				),
				called: line("call2", "    banner();"),
			}),
			line("end", "}"),
		),
		flow: [
			on("main").focus("top"),
			on("banner").nth(1).focus("b1", "b2", "b3", "c1", "c2", "c3"),
			on("fix").focus("c1", "c2", "c3").sound("derp"),
			on("method").nth(1).slots({ shape: "extracted" }).focus("top", "close").cursor("banner"),
			on("run").slots({ calls: "called" }).focus("call1", "call2"),
			on("reusable").focus("call1", "call2").sound("success"),
			on("functions").focus.all(),
		],
	},
	component: diagram({ a: mainBlocks(["code"]), b: null }, [
		on("two").state({ a: mainBlocks(banners) }),
		on("copy").state({ a: mainBlocks(banners, { tones: { 0: "warn", 2: "warn" }, under: { 2: "copy" } }) }),
		on("changes").state({
			a: mainBlocks(banners, { tones: { 0: "on", 2: "warn" }, under: { 0: "changed", 2: "copy" } }),
		}),
		on("copy")
			.nth(2)
			.state({ a: mainBlocks(banners, { tones: { 0: "bad", 2: "bad" }, note: "fix both" }) }),
		on("named").state({ b: arr(["banner"], { label: "method", indices: false, tones: { 0: "good" } }) }),
		on("like").state({ a: mainBlocks(calls, { tones: { 0: "on", 2: "on" } }) }),
		on("split").state({ a: mainBlocks(calls, { tones: { 0: "on", 2: "on" }, note: "small pieces" }) }),
	]),
})

const declaration = section("method-declaration", {
	transcript: `
		Let's look closely at how you declare a method.

		You write \`void\`, then the method's name, then an empty pair of parentheses.
		After that comes the body: curly braces holding the code the method will run.

		Don't worry about \`void\` yet. It means this method doesn't hand back a result,
		and you'll see what that means soon.

		By convention, method names start with a lowercase letter, just like variable names.
	`,
	code: {
		animation: stack(
			line("sig", "void cheer() {"),
			line("body", '    IO.println("Hip hip, hooray!");'),
			line("close", "}"),
		),
		flow: [
			on("declare").focus("sig"),
			on("void").nth(1).cursor("void"),
			on("name").nth(1).cursor("cheer"),
			on("parentheses").cursor("()"),
			on("body").focus("body", "close"),
			on("worry").bright("void"),
			on("lowercase").cursor("cheer"),
		],
	},
	component: diagram({ a: pieces({ tones: { 0: "dim", 1: "dim", 2: "dim", 3: "dim" } }) }, [
		on("You")
			.nth(2)
			.state({ a: pieces({ tones: { 0: "on", 1: "dim", 2: "dim", 3: "dim" } }) }),
		on("an").state({ a: pieces({ tones: { 1: "on", 2: "on", 3: "dim" }, under: { 1: "name", 2: "empty" } }) }),
		on("comes").state({ a: pieces({ tones: { 3: "on" }, under: { 1: "name", 2: "empty", 3: "body" } }) }),
		on("hand").state({
			a: pieces({ tones: { 0: "warn" }, under: { 0: "no result", 1: "name", 2: "empty", 3: "body" } }),
		}),
		on("names").state({
			a: pieces({ tones: { 1: "good" }, under: { 0: "no result", 1: "lowercase", 2: "empty", 3: "body" } }),
		}),
	]),
})

const invocation = section("method-invocation", {
	transcript: `
		Declaring a method doesn't run it. To run the code inside, write the method's name
		followed by parentheses, as its own statement.

		That's called calling the method. You'll also hear invoking it.

		You can call a method as many times as you want. Call it twice, and its body runs twice.
		Each call jumps into the method, runs every line in order,
		then comes back to where it left off.
	`,
	code: {
		animation: stack(
			line("sig", "void cheer() {"),
			line("body", '    IO.println("Hip hip, hooray!");'),
			line("close", "}"),
			line("blank", ""),
			line("main", "void main() {"),
			slot.optional("call1", line("call1", ["    cheer();", slot.optional("o1", output("Hip hip, hooray!"))])),
			slot.optional("call2", line("call2", ["    cheer();", slot.optional("o2", output("Hip hip, hooray!"))])),
			line("end", "}"),
		),
		flow: [
			on("Declaring").focus("sig", "body", "close"),
			on("name").nth(1).slots({ call1: "shown" }).focus("call1").cursor("cheer();"),
			on("calling").slots({ o1: "shown" }).sound("pop"),
			on("invoking").cursor("cheer();"),
			on("twice").nth(1).slots({ call2: "shown", o2: "shown" }).focus("call1", "call2"),
			on("jumps").focus("body"),
			on("comes").focus("call2"),
		],
	},
	component: diagram({ a: pile(["main"], { label: "running" }), b: null }, [
		on("doesn't").state({ a: pile(["main"], { label: "running", note: "cheer waits" }) }),
		on("statement").state({ a: pile(["main", "cheer()"], { label: "running", tones: { 1: "on" }, note: "call" }) }),
		on("method")
			.nth(3)
			.state({ a: pile(["main"], { label: "running", tones: { 0: "on" } }), b: vars({ printed: 1 }) }),
		on("Call")
			.nth(4)
			.state({ a: pile(["main", "cheer()"], { label: "running", tones: { 1: "on" } }) }),
		on("runs").state({
			a: pile(["main"], { label: "running", tones: { 0: "on" } }),
			b: vars({ printed: 2 }, { prev: { printed: 1 } }),
		}),
		on("Each").state({ a: pile(["main", "cheer()"], { label: "running", tones: { 1: "on" }, note: "jump in" }) }),
		on("runs")
			.nth(2)
			.state({ a: pile(["main", "cheer()"], { label: "running", tones: { 1: "good" }, note: "every line" }) }),
		on("where").state({ a: pile(["main"], { label: "running", tones: { 0: "on" }, note: "back to main" }) }),
	]),
})

const scope = section("method-scope", {
	transcript: `
		A method body can hold any code you like, including variable declarations.

		But a variable declared inside a method belongs to that method. We say it's **scoped** to it.
		No other method can see it.

		So if \`main\` tries to print \`total\`, Java refuses to compile.
		As far as \`main\` is concerned, there's no such variable.

		That's why these are called **local** variables. They're local to the method that declares them.
	`,
	code: {
		animation: stack(
			line("sig", "void addUp() {"),
			line("decl", "    int total = 3 + 4;"),
			line("print", '    IO.println("sum: " + total);'),
			line("close", "}"),
			line("blank", ""),
			line("main", "void main() {"),
			line("call", "    addUp();"),
			slot.optional("bad", line("bad", "    IO.println(total);  // error!")),
			line("end", "}"),
		),
		flow: [
			on("declarations").focus("decl"),
			on("scoped").focus.range("sig", "close"),
			on("print").nth(1).slots({ bad: "shown" }).focus("bad"),
			on("refuses").squiggle("total", { nth: 3, color: "red" }).sound("error"),
			on("local").nth(1).focus("decl").bright("int total"),
		],
	},
	component: diagram({ a: vars({}, { label: "addUp" }), b: null }, [
		on("including").state({ a: vars({ total: 7 }, { label: "addUp" }) }),
		on("belongs").state({ a: vars({ total: 7 }, { label: "addUp", tones: { total: "on" }, note: "belongs here" }) }),
		on("other").state({ b: vars({}, { label: "main" }) }),
		on("tries").state({ b: vars({ total: "?" }, { label: "main", tones: { total: "bad" } }) }),
		on("such").state({ b: vars({ total: "?" }, { label: "main", tones: { total: "bad" }, note: "no such variable" }) }),
		on("local")
			.nth(2)
			.state({ a: vars({ total: 7 }, { label: "addUp", tones: { total: "good" }, note: "local" }) }),
	]),
})

const mainMethod = section("main-is-a-method", {
	transcript: `
		Look again at \`main\`. It's declared exactly like any other method: void, a name,
		parentheses, and a body.

		The only special thing about it is that Java calls it for you.
		When your program starts, Java finds the method named \`main\` and invokes it.

		So anything you can do in other methods, you can do in \`main\` too.
		It's simply where your program begins.
	`,
	code: {
		animation: stack(
			line("sig", "void cheer() {"),
			line("body", '    IO.println("Hip hip, hooray!");'),
			line("close", "}"),
			line("blank", ""),
			line("main", "void main() {"),
			line("first", '    IO.println("Java starts here");'),
			line("call", "    cheer();"),
			line("end", "}"),
		),
		flow: [
			on("Look").focus("main", "first", "call", "end"),
			on("exactly").cursor("main"),
			on("special").focus("main"),
			on("starts").focus("first").sound("pop"),
			on("anything").focus("call"),
			on("begins").focus.all().sound("success"),
		],
	},
	component: diagram({ a: arr(["void", "main", "()", "{ … }"], { indices: false }), b: null }, [
		on("exactly").state({ a: arr(["void", "main", "()", "{ … }"], { indices: false, tones: all4("on") }) }),
		on("calls").state({ a: null, b: pile([], { label: "running", note: "Java calls main" }) }),
		on("invokes").state({ b: pile(["main"], { label: "running", tones: { 0: "on" }, note: "Java starts it" }) }),
		on("anything").state({
			b: pile(["main", "cheer()"], { label: "running", tones: { 1: "on" }, note: "main calls cheer" }),
		}),
		on("begins").state({ b: pile(["main"], { label: "running", tones: { 0: "good" }, note: "starts here" }) }),
	]),
})

export default chapter(
	"methods",
	"Methods",
	[
		group("methods-basics", "Methods", [whyMethods, declaration, invocation]),
		group("methods-more", "Scope and main", [scope, mainMethod]),
	],
	{ description: "Declaring and calling methods, scope, and main", order: 16 },
)

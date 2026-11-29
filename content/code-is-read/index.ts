import { chapter, group, line, on, section, slot, stack } from "@/lib/content"

// Follows "Code is Read more than Written" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/code_is_read_more_than_written, Apache-2.0).
// Lesson text and examples are original.

const meaning = section("meaning", {
	transcript: `
		You can now write whole programs, so it's time for a bigger idea about how software really gets made.

		Here it is: **code is read more than it is written**.

		Most of a programmer's time goes into reading code that already exists.
		When you join a team, you rarely start from a blank file. You inherit a pile of code someone else wrote.
		It's normal to spend a whole day reading a dozen files, just to change six lines in one of them.
	`,
	code: {
		animation: stack(
			line("c1", "// A typical day on a real project"),
			slot.optional("read", line("read", "// Files read:     12")),
			slot.optional("changed", line("changed", "// Lines changed:   6")),
		),
		flow: [
			on("read").nth(1).focus("c1"),
			on("dozen").slots({ read: "shown" }).focus("read"),
			on("six").slots({ changed: "shown" }).focus("changed"),
		],
	},
})

const implications = section("implications", {
	transcript: `
		If code gets read far more often than it gets written, then the writing should serve the reader.

		Sometimes that means doing a little extra work. Picking a clear name takes longer than typing one letter.
		So does tidy formatting, a careful comment, or a method that says plainly what it promises.

		Both of these lines compute the same thing. Only one of them still makes sense to you next month.
	`,
	code: {
		animation: stack(
			line("calc", ["int ", slot("v", { short: "d = s * h;", long: "distanceKm = speedKmPerHour * hours;" })]),
		),
		flow: [
			on("serve").cursor("d"),
			on("name").nth(1).slots({ v: "long" }).cursor("distanceKm").sound("whoosh"),
			on("month").bright("distanceKm = speedKmPerHour * hours"),
		],
	},
})

const density = section("information-density", {
	transcript: `
		A related idea is **information density**: how much meaning is packed into each bit of text.

		Pack it too tightly, and the reader has to decode every symbol, like a message made only of initials.

		Spread it too thin, and the important part drowns. A comment on every single line can do that,
		repeating what the code already says.

		You want something in between. Clear code, and a comment only where it adds something the code can't.
	`,
	code: {
		animation: stack(
			slot("version", {
				dense: line("dense", "int t=0;for(int i=0;i<p.length;i++)if(p[i]>0)t+=p[i];"),
				sparse: stack(
					line("s1", "// make a total"),
					line("s2", "int total = 0;  // set total to zero"),
					line("s3", "for (int i = 0; i < prices.length; i++) {  // loop"),
					line("s4", "    if (prices[i] > 0) {  // check if positive"),
					line("s5", "        total += prices[i];  // add the price"),
					line("s6", "    }"),
					line("s7", "}"),
				),
				right: stack(
					line("r1", "// Refunds are stored as negative prices; skip them."),
					line("r2", "int total = 0;"),
					line("r3", "for (int i = 0; i < prices.length; i++) {"),
					line("r4", "    if (prices[i] > 0) {"),
					line("r5", "        total += prices[i];"),
					line("r6", "    }"),
					line("r7", "}"),
				),
			}),
		),
		flow: [
			on("tightly").squiggle("t+=p[i]"),
			on("thin").slots({ version: "sparse" }),
			on("repeating").bright("// set total to zero"),
			on("between").slots({ version: "right" }).sound("success"),
			on("adds").nth(1).focus("r1"),
		],
	},
})

const audience = section("audience", {
	transcript: `
		Whenever you write anything, think about who will read it. That's your **audience**.

		Your readers are other programmers. That's why a loop counter named i is perfectly fine,
		even though one letter names are usually vague. Every programmer knows that pattern.

		It's also why you shouldn't explain how a loop works in a comment. Your audience already knows.
		Save comments for the things they couldn't guess.
	`,
	code: {
		animation: stack(
			slot.optional("baby", line("baby", "// start i at zero and add one until it reaches the length")),
			line("for", "for (int i = 0; i < names.length; i++) {"),
			line("print", "    IO.println(names[i]);"),
			line("close", "}"),
		),
		flow: [
			on("programmers").nth(1).focus("for"),
			on("counter").cursor("i", { nth: 1 }),
			on("pattern").bright("int i = 0; i < names.length; i++"),
			on("explain")
				.slots({ baby: "shown" })
				.focus("baby")
				.squiggle("// start i at zero and add one until it reaches the length"),
			on("Save").slots({ baby: "hidden" }).focus.all(),
		],
	},
})

const practice = section("practice", {
	transcript: `
		Reading code is a skill, and skills need **practice**. Writing your own programs isn't enough.

		An easy way in: read code written by classmates, or by strangers online.
		Try to understand why they made each choice, even the strange ones. Then change something small and see what happens.

		You'll start to notice what you like in a codebase and what you don't.
		And you'll get an honest taste of what programming for a living feels like.
	`,
	code: {
		animation: stack(
			line("c1", "// Found in a classmate's project:"),
			line("m", "boolean isWeekend(int day) {"),
			line("r", "    return day % 7 == 0 || day % 7 == 6;"),
			line("e", "}"),
			slot.optional("q", line("q", "// Why % 7? Which day is zero? Try changing it.")),
		),
		flow: [
			on("classmates").focus("c1", "m"),
			on("choice").bright("day % 7"),
			on("change").nth(1).slots({ q: "shown" }).focus("q"),
			on("notice").focus.all(),
		],
	},
})

export default chapter(
	"code-is-read",
	"Code Is Read More Than Written",
	[
		group("reading", "Why Reading Matters", [meaning, implications]),
		group("writing-for-readers", "Writing for Readers", [density, audience, practice]),
	],
	{ description: "Why most programming time is spent reading code, and how to write for the reader", order: 35 },
)

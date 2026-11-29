import { chapter, group, line, on, section, slot, stack } from "@/lib/content"

// Follows "Projects: ASCII Art Generator" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/projects/ascii_art, Apache-2.0). Lesson text is original.

const aboutAsciiArt = section("about-ascii-art", {
	transcript: `
		Project time again. This one is about **ASCII art**.

		Back when the internet was slow, sending pictures was hard, so people drew them with plain text characters instead.
		Slashes, underscores and stars became cats, castles and spaceships.
		It's named after ASCII, an old standard set of characters that early computers agreed on.

		Text art is still everywhere today, in terminals, game chats and code comments.
		And drawing it with a program is great practice for loops and methods.
	`,
	links: { project: "https://javabook.mccue.dev/projects/ascii_art" },
	code: {
		animation: stack(
			line("a1", "  /\\_/\\"),
			line("a2", " ( o.o )"),
			line("a3", "  > ^ <"),
		),
		flow: [on("cats").focus("a2").sound("pop"), on("loops").focus.all()],
	},
})

const treeGoal = section("christmas-tree", {
	transcript: `
		Your goal: ask the user for a height, then print a Christmas tree that many rows tall,
		with a trunk underneath.

		For a height of three, the top row has one star, the next has three, and the bottom has five.
		Each row is pushed right with spaces so the tree stays centered. Find the pattern for how many spaces
		and stars each row needs, and loops will do the rest. A method that prints one row helps a lot.

		Once it works, try extensions from the book. Reject zero, negative numbers or text without crashing.
		Draw a snowman next to the tree. Or build your own version of cowsay.
	`,
	links: { book: "https://javabook.mccue.dev/projects/ascii_art" },
	code: {
		animation: stack(
			line("row", "void printRow(int spaces, int stars) {"),
			line("rowBody", "    // print spaces, then stars, then a newline"),
			line("rowEnd", "}"),
			line("blank", ""),
			line("main", "void main() {"),
			line("ask", '    int height = Integer.parseInt(IO.readln("Height: "));'),
			line("loop", "    for (int i = 0; i < height; i++) {"),
			line("call", "        printRow(/* ??? */, /* ??? */);"),
			line("endLoop", "    }"),
			line("trunk", '    // print the trunk: spaces, then "|"'),
			slot.optional("ext", line("ext", "    // Next: reprompt on bad input")),
			line("end", "}"),
		),
		flow: [
			on("height").nth(1).focus("ask"),
			on("trunk").nth(1).focus("trunk"),
			on("pattern").focus("call").cursor("/* ??? */"),
			on("loops").focus("loop", "endLoop"),
			on("method").focus("row", "rowBody", "rowEnd"),
			on("Reject").slots({ ext: "shown" }).focus("ext"),
			on("cowsay").focus.all().sound("success"),
		],
	},
})

export default chapter(
	"project-ascii-art",
	"Project: ASCII Art",
	[group("ascii-project", "Project", [aboutAsciiArt, treeGoal])],
	{ description: "Draw a Christmas tree of any height with loops and methods", order: 20 },
)

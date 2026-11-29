import { chapter, group, line, on, section, slot, stack } from "@/lib/content"

// Follows "Documentation" in Modern Java by Ethan McCue (https://javabook.mccue.dev/documentation, Apache-2.0).
// Lesson text and examples are original.

const docComments = section("documentation-comments", {
	transcript: `
		When you share a library, people need to know how to use it. If they can ask you, great.
		But with millions of programmers out there, you can't answer everyone. So you write it down.
		That's **documentation**.

		In Java, you write it right in your code, with documentation comments.
		They're like normal comments, but with three slashes instead of two.
		Put one above a class or a method to say what it's for.
	`,
	code: {
		animation: stack(
			slot.optional("d1", line("d1", "/// A loaf of bread, ready to sell.")),
			line("cls", "public class Loaf {"),
			slot.optional("d2", line("d2", "    /// Cuts the loaf into equal slices.")),
			line("m", "    public void slice(int pieces) {"),
			line("m1", "        // ..."),
			line("m2", "    }"),
			line("c", "}"),
		),
		flow: [
			on("library").focus("cls", "m", "m2", "c"),
			on("normal").focus("m1").cursor("//"),
			on("three").slots({ d1: "shown" }).focus("d1").cursor("///"),
			on("method").slots({ d2: "shown" }).focus("d1", "d2").sound("pop"),
		],
	},
})

const format = section("markdown-format", {
	transcript: `
		Inside a documentation comment, you write **Markdown**: the same simple format used for readme files all over the web.

		Plain lines are just paragraphs. A hash sign starts a heading. Hyphens make a bulleted list.
		And backticks mark a bit of code.

		Leave an empty documentation line between paragraphs, just like you would in any Markdown file.
		Otherwise, the lines run together into one.
	`,
	code: {
		animation: stack(
			line("a", "/// Bread baked fresh every morning."),
			line("b", "///"),
			slot.optional("hd", line("hd", "/// # Storage")),
			slot.optional("l", line("l1", "/// - Keep it in a paper bag")),
			slot.optional("l", line("l2", "/// - Best within `3` days")),
			line("cls", "public class Loaf { }"),
		),
		flow: [
			on("Markdown").nth(1).focus("a", "b"),
			on("Plain").focus("a"),
			on("heading").slots({ hd: "shown" }).focus("hd").cursor("# Storage"),
			on("Hyphens").slots({ l: "shown" }).focus("l1", "l2"),
			on("backticks").bright("`3`"),
			on("empty").focus("b").cursor("///", { nth: 2 }),
		],
	},
})

const tags = section("tags", {
	transcript: `
		Java adds a few special markers on top of Markdown, called **tags**. Each one starts with an at sign.

		The param tag describes one parameter. The throws tag explains when an exception can happen.
		The author tag says who wrote the code.

		To point readers at another class or method, put link inside curly braces.
		On the generated pages, that becomes a clickable link.
	`,
	code: {
		animation: stack(
			slot.optional("a", line("a", "/// @author The Bakery Team")),
			line("cls", "public class Loaf {"),
			line("d0", "    /// Cuts the loaf into equal slices."),
			slot.optional("p", line("p", "    /// @param pieces how many slices, at least one")),
			slot.optional("t", line("t", "    /// @throws IllegalArgumentException if pieces < 1")),
			slot.optional("l", line("l", "    /// See also {@link Loaf#weigh()}.")),
			line("m", "    public void slice(int pieces) { /* ... */ }"),
			line("c", "}"),
		),
		flow: [
			on("tags").focus("d0"),
			on("param").nth(1).slots({ p: "shown" }).focus("p").cursor("@param"),
			on("throws").slots({ t: "shown" }).focus("t").cursor("@throws"),
			on("author").nth(1).slots({ a: "shown" }).focus("a").cursor("@author"),
			on("link").nth(1).slots({ l: "shown" }).focus("l").cursor("{@link"),
			on("clickable").bright("Loaf#weigh()").sound("success"),
		],
	},
})

const javadoc = section("javadoc", {
	transcript: `
		To turn those comments into a website, run the **javadoc** tool.
		With the multi module layout, it takes the same module source path and module options as javac.

		Out comes a folder full of web pages, one for every public class,
		with all your descriptions, parameters and links.

		This is the same tool that builds Java's own official documentation,
		and the docs for most libraries you'll ever use.
	`,
	links: { official: "https://javadoc.mccue.dev/api/index.html" },
	code: {
		animation: stack(
			line("c1", "$ javadoc \\"),
			line("c2", "    -d output/javadoc \\"),
			line("c3", '    --module-source-path "./*/src" \\'),
			line("c4", "    --module bakery"),
			slot.optional("o", line("o1", "# output/javadoc/index.html")),
			slot.optional("o", line("o2", "# ...plus one page per public class")),
		),
		flow: [
			on("javadoc").nth(1).cursor("javadoc"),
			on("same").nth(1).focus("c3", "c4"),
			on("comes").slots({ o: "shown" }).focus("c2", "o1", "o2"),
			on("official").focus.all().sound("success"),
		],
	},
})

export default chapter(
	"documentation",
	"Documentation",
	[group("documentation-writing", "Writing Documentation", [docComments, format, tags, javadoc])],
	{ description: "Documentation comments, Markdown, tags and the javadoc tool", order: 73 },
)

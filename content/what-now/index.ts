import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "What Now?" in Modern Java by Ethan McCue (https://javabook.mccue.dev/conclusion/what_now, Apache-2.0).
// Lesson text is original.

const nextSteps = section("where-to-go-next", {
	transcript: `
		You made it. If you've followed along this far, you've learned Java. Congratulations!

		No course covers everything, but you now have a solid foundation to learn from anywhere.
		The book suggests some next steps. First, a **build tool**, which compiles your code and downloads libraries for you.
		Maven is the most common at work, and Gradle rules Android.

		From there, pick a path. Websites start with an HTTP server and a SQL database.
		Desktop apps mean Swing or JavaFX. And plenty of people learn Java to write Minecraft mods.
		If you do, be careful with anyone online who wants you to work for them.
	`,
	links: { book: "https://javabook.mccue.dev/conclusion/what_now" },
	code: {
		animation: stack(
			line("c0", "// What now?"),
			slot.optional("b", line("b", "// Build tools:   Maven, Gradle, bld")),
			slot.optional("w", line("w", "// Websites:      jdk.httpserver, SQL, JDBC, Spring")),
			slot.optional("d", line("d", "// Desktop apps:  Swing, JavaFX")),
			slot.optional("m", line("m", "// Minecraft:     Forge, Fabric, Spigot, PaperMC")),
		),
		flow: [
			on("Congratulations").focus("c0").sound("celebrate"),
			on("tool").slots({ b: "shown" }).focus("b"),
			on("Maven").cursor("Maven"),
			on("Websites").slots({ w: "shown" }).focus("w"),
			on("Desktop").slots({ d: "shown" }).focus("d"),
			on("Minecraft").slots({ m: "shown" }).focus("m"),
			on("careful").focus.all(),
		],
	},
})

const farewell = section("thank-you", {
	transcript: `
		The book also recommends learning a second language, especially one that's different from Java.
		JavaScript runs in every web browser. C sharp is big in game development.
		And Kotlin powers Android apps and Gradle build scripts.

		Everything in this course follows **Modern Java**, the free book by Ethan McCue,
		apart from a few extra chapters at the end on newer features:
		pattern matching, sequenced collections, virtual threads, and the previews in Java twenty seven.
		The course itself is built on Effect Institute, by Kit Langton.
		Read the book's final chapter for links to everything we just mentioned.

		Thanks for learning with me. Now go build something.
	`,
	links: { Modern: "https://javabook.mccue.dev", Effect: "https://github.com/kitlangton/effect-institute" },
	code: {
		animation: stack(
			slot.optional("langs", line("langs", "// Next languages: JavaScript, C#, Kotlin")),
			slot.optional("extra", line("extra", "// Extras: patterns, sequenced collections, virtual threads")),
			line("main", "void main() {"),
			line("p", [
				'    IO.println("Thanks for learning Java!");',
				slot.optional("o", output("Thanks for learning Java!")),
			]),
			line("c", "}"),
		),
		flow: [
			on("second").slots({ langs: "shown" }).focus("langs"),
			on("JavaScript").cursor("JavaScript"),
			on("sharp").cursor("C#"),
			on("Kotlin").cursor("Kotlin"),
			on("Modern").focus("main", "p", "c"),
			on("extra").slots({ extra: "shown" }).focus("extra"),
			on("previews").focus("main", "p", "c"),
			on("Thanks").slots({ o: "shown" }).sound("success"),
		],
	},
})

export default chapter("what-now", "What Now?", [group("what-now-wrap-up", "Wrapping Up", [nextSteps, farewell])], {
	description: "Where to go after this course",
	order: 99,
})

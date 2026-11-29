import { chapter, group, line, on, section, stack } from "@/lib/content"

// Adapted from Effect Institute's welcome sections (MIT, Kit Langton); transcripts rewritten for Java.

const welcome = section("welcome", {
	transcript: `
		Welcome to the **Java Institute**.
		I'm your narrator, and together we're going to learn Java.

		First, a tiny tutorial. Pressing \`SPACE\` will play or pause the current section.
		The \`↑\` and \`↓\` arrow keys move between sections.

		When I finish this sentence, you'll claim a small greenish square to mark your progress,
		and then you can press \`SPACE\` to start the next section.
	`,
	component: {
		name: "KeyboardDiagram",
		base: { pressed: "none", activeWord: -1, showSpace: false, showArrows: false, showCompletion: false },
		flow: [
			on("Welcome").offset(0.1).state({ activeWord: 0 }),
			on("to").after("Welcome").state({ activeWord: 1 }),
			on("the").state({ activeWord: 2 }),
			on("Java").state({ activeWord: 3 }),
			on("Institute").state({ activeWord: 4 }),
			on("narrator").state({ activeWord: 999 }),
			on("SPACE").state({ showSpace: true }),
			on("play").state({ pressed: "space" }),
			on("play").offset(0.4).state({ pressed: "none" }),
			on("pause").state({ pressed: "space" }),
			on("pause").offset(0.4).state({ pressed: "none" }),
			on("The").after("section").state({ showArrows: true }),
			on("↑").state({ pressed: "up" }),
			on("↑").offset(0.4).state({ pressed: "none" }),
			on("↓").state({ pressed: "down" }),
			on("↓").offset(0.4).state({ pressed: "none" }),
			on("move").state({ pressed: "up" }),
			on("move").offset(0.4).state({ pressed: "none" }),
			on("between").state({ pressed: "down" }),
			on("between").offset(0.4).state({ pressed: "none" }),
			on("claim").state({ showCompletion: true }),
			on("SPACE").nth(2).state({ pressed: "space" }),
			on("SPACE").nth(2).offset(0.4).state({ pressed: "none" }),
		],
	},
})

const welcomeControls = section("welcome-controls", {
	transcript: `
		Nicely done. Your reward is a little more tutorial.

		The \`R\` key will restart the current section.
		And the \`←\` and \`→\` arrow keys jump
		backward and forward a couple of seconds.
	`,
	component: {
		name: "WelcomeControls",
		base: { highlightedKey: "none", hasRotated: false },
		flow: [
			on("restart").state({ highlightedKey: "restart", hasRotated: true }),
			on("restart", { offset: 0.4 }).state({ highlightedKey: "none" }),
			on("←").state({ highlightedKey: "seek_left" }),
			on("←", { offset: 0.4 }).state({ highlightedKey: "none" }),
			on("→").state({ highlightedKey: "seek_right" }),
			on("→", { offset: 0.4 }).state({ highlightedKey: "none" }),
			on("backward").state({ highlightedKey: "seek_left" }),
			on("backward", { offset: 0.4 }).state({ highlightedKey: "none" }),
			on("forward").state({ highlightedKey: "seek_right" }),
			on("forward", { offset: 0.4 }).state({ highlightedKey: "none" }),
		],
	},
})

const welcomeSettings = section("welcome-settings", {
	transcript: `
		Finally, there's a settings button at the top of the screen. In there, you can change playback speed, as well as send feedback. All feedback is welcome.

		If I talk too slowly, speed me up. If I talk too fast, slow me down. I won't be offended.

		Now, let's go and **learn some Java**.
	`,
	component: {
		name: "WelcomeFeedback",
		base: {
			stage: "settings",
			cursorState: "hidden",
			selectedSpeed: "none",
			sendButtonPressed: false,
			feedbackSent: false,
			actualSpeed: null,
		},
		flow: [
			on("Finally").state({ cursorState: "approaching" }),
			on("settings").state({ cursorState: "hovering" }),
			on("screen").state({ cursorState: "clicking" }),
			on("In").state({ stage: "playback", cursorState: "hidden", selectedSpeed: "1×", actualSpeed: null }),
			on("you").state({ selectedSpeed: "0.75×", actualSpeed: 0.75 }),
			on("change").state({ selectedSpeed: "0.5×", actualSpeed: 0.5 }),
			on("speed").state({ selectedSpeed: "1.5×", actualSpeed: 1.5 }),
			on("as").state({ selectedSpeed: "2×", actualSpeed: 2 }),
			on("as").nth(2).state({ selectedSpeed: "1×", actualSpeed: 1 }),
			on("feedback").state({ stage: "feedback" }),
			on("is").state({ sendButtonPressed: true }),
			on("welcome").state({ sendButtonPressed: false, feedbackSent: true }),
			on("learn").state({ stage: "badge" }),
		],
	},
})

const aboutTheBook = section("about-the-book", {
	transcript: `
		This course follows a free online book called **Modern Java**, written by Ethan McCue.
		We'll go through it in the same order, one small idea at a time.

		The book teaches Java the way it's written today.
		So instead of the long, scary program you may have seen in older tutorials,
		our very first program will be just three lines.

		If you ever want more detail, or extra challenges, the book is one click away.
	`,
	links: {
		Modern: "https://javabook.mccue.dev",
		book: "https://javabook.mccue.dev",
	},
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("print", '    IO.println("Hello, World!");'),
			line("close", "}"),
		),
		flow: [
			on("first").focus("main", "print", "close"),
			on("three")
				.at("IO.println", (t) => t.bright().cursor())
				.sound("pop"),
		],
	},
})

export default chapter(
	"intro",
	"Welcome",
	[
		group("welcome", "Welcome", [welcome, welcomeControls, welcomeSettings]),
		group("course", "The Course", [aboutTheBook]),
	],
	{ description: "How this course works, and the book it follows", order: 1 },
)

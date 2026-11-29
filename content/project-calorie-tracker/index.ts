import { chapter, group, line, on, section, slot, stack } from "@/lib/content"

// Follows "Projects: Prelude" and "Calorie Tracker" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/projects/calorie_tracker, Apache-2.0). Lesson text is original.

const projectsPrelude = section("about-projects", {
	transcript: `
		Time for something different: a **project**.

		Challenges make you practice one idea. Projects make you combine everything you know to build something real,
		for real people. You'll get stuck. That's the point. Struggling is how the knowledge sticks,
		and you can always ask for help.

		The full project descriptions are in the book. Here I'll set the scene and give you a starting shape.
	`,
	links: { book: "https://javabook.mccue.dev/projects/prelude" },
	code: {
		animation: stack(line("todo", "// Your program goes here."), line("todo2", "// You know enough to build it.")),
		flow: [on("combine").focus("todo2")],
	},
})

const calorieTracker = section("calorie-tracker", {
	transcript: `
		Your first project is a **calorie tracker**.

		Whether people gain or lose weight comes down to calories in versus calories out.
		Your program should help someone keep a running total of the calories they eat in a day.

		You already have every tool you need. Ask what they ate with readln, turn the answer into a number with parseInt,
		add it to a total, and loop until they say they're done.

		Once that works, try extending it. Track a daily goal and show how close they are,
		or remember the name of each food. Later in the course, come back and make it save to a file.
	`,
	links: { tracker: "https://javabook.mccue.dev/projects/calorie_tracker" },
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("total", "    int total = 0;"),
			line("while", "    while (true) {"),
			line("ask", '        String input = IO.readln("Calories (or done): ");'),
			line("done", '        if (input.equals("done")) {'),
			line("brk", "            break;"),
			line("doneEnd", "        }"),
			line("add", "        total += Integer.parseInt(input);"),
			line("show", '        IO.println("Total so far: " + total);'),
			line("wc", "    }"),
			slot.optional("goal", line("goal", "    // Next: compare total to a daily goal")),
			line("close", "}"),
		),
		flow: [
			on("total").nth(1).focus("total"),
			on("readln").focus("ask"),
			on("parseInt").focus("add").cursor("Integer.parseInt"),
			on("loop").focus("while", "done", "brk", "doneEnd"),
			on("goal").slots({ goal: "shown" }).focus("goal"),
		],
	},
})

export default chapter(
	"project-calorie-tracker",
	"Project: Calorie Tracker",
	[group("project", "Project", [projectsPrelude, calorieTracker])],
	{ description: "Put input, math and loops together in a real program", order: 13 },
)

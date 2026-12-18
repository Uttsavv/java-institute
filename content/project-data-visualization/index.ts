import { chapter, group, line, on, section, slot, stack } from "@/lib/content"

// Follows "Projects: Data Visualization" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/projects/data_visualization, Apache-2.0). Lesson text is original.

const problem = section("data-viz-problem", {
	transcript: `
		Back in eighteen fifty four, a cholera outbreak hit a London neighborhood.
		Most people blamed bad air. A doctor named John Snow had a different idea.

		He wrote down where each sick person lived and marked them on a map of the streets.
		The marks crowded around one water pump. The water, not the air, was spreading the disease.

		The lesson for you: a pile of numbers is hard to understand,
		but a picture of those numbers can make the answer jump out. Computers are great at drawing those pictures.
		The full story is in the book.
	`,
	links: { book: "https://javabook.mccue.dev/projects/data_visualization" },
	code: {
		animation: stack(
			line("data", "// 3, 0, 1, 14, 2, 0, 9, 21, 1, 0 ..."),
			slot.optional("bars", line("bars", "// ▁ ▁ ▁ ▆ ▁ ▁ ▄ █ ▁ ▁")),
			slot.optional("note", line("note", "// the tall bars point at the problem")),
		),
		flow: [
			on("wrote").focus("data"),
			on("map").slots({ bars: "shown" }).focus("bars"),
			on("pump").slots({ note: "shown" }).bright("█"),
			on("pile").focus("data"),
			on("picture").focus("bars", "note"),
		],
	},
})

const goal = section("data-viz-goal", {
	transcript: `
		Your goal: fill a file called data dot text with digits mashed randomly on your keyboard.
		Then write a program that reads it, counts how often each digit appears, and draws a **bar chart** as an image.
		People are bad at being random, so some bars will stand out.

		To make the image, use the **PPM** format. It's just text: a header with the width, height and max color,
		then one red, green, blue triple per pixel. Save it with a dot p p m extension and open it.

		Once that works, try other charts, read real data from a CSV file, or pick the chart type with a command line flag.
	`,
	links: { ppm: "https://en.wikipedia.org/wiki/Netpbm" },
	code: {
		animation: stack(
			line("main", "void main() throws IOException {"),
			line("read", '    String digits = Files.readString(Path.of("data.txt"));'),
			line("counts", "    int[] counts = new int[10];"),
			line("loop", "    // for each char: if it's a digit, counts[digit]++"),
			line("header", '    String ppm = "P3\\n" + width + " " + height + "\\n255\\n";'),
			line("pixels", '    // add an "r g b" line for every pixel, row by row'),
			line("write", '    Files.writeString(Path.of("chart.ppm"), ppm);'),
			line("close", "}"),
			slot.optional("next", line("next", "// Next: other charts, CSV input, a --chart flag")),
		),
		flow: [
			on("program").nth(1).focus("read"),
			on("counts").focus("counts", "loop"),
			on("image").nth(1).focus("write"),
			on("header").focus("header").bright("P3"),
			on("pixel").focus("pixels"),
			on("extension").focus("write").cursor('"chart.ppm"'),
			on("charts").slots({ next: "shown" }).focus("next"),
		],
	},
})

export default chapter(
	"project-data-visualization",
	"Project: Data Visualization",
	[group("project", "Project", [problem, goal])],
	{ description: "Count digits in a file and draw them as a bar chart image", order: 49 },
)

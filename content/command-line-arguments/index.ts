import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Command Line Arguments" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/command_line_arguments, Apache-2.0). Lesson text and examples are original.

const whatTheyAre = section("what-are-arguments", {
	transcript: `
		So far you've started programs by typing java, then the path to your file.

		Anything you type after that path gets handed to your program.
		These extra words are called **command line arguments**. They come from the command line,
		and they're arguments to your program, just like arguments to a method.

		Here, the words pizza and tacos are two arguments.
	`,
	code: {
		animation: stack(
			line("run", ["$ java src/Main.java", slot.optional("args", " pizza tacos")]),
			slot.optional("note", line("note", "# two command line arguments: pizza, tacos")),
		),
		flow: [
			on("java").nth(1).cursor("java"),
			on("after").slots({ args: "shown" }).bright("pizza tacos"),
			on("command").nth(1).slots({ note: "shown" }).focus("note"),
			on("Here").focus("run").cursor("pizza tacos"),
		],
	},
})

const accessing = section("accessing-arguments", {
	transcript: `
		To get at the arguments, change your main method.
		Instead of empty parentheses, give it one parameter: an array of strings, usually named \`args\`.

		Each word from the command line lands in that array, in order.
		So you can loop over it like any other array.

		Run it with pizza and tacos, and it prints a line for each.
		Run it with nothing after the path, and the array is simply empty.
	`,
	code: {
		animation: stack(
			line("main", ["void main(", slot("param", { none: "", args: "String[] args" }), ") {"]),
			slot.optional("for", line("for", "    for (int i = 0; i < args.length; i++) {")),
			slot.optional(
				"print",
				line("print", [
					'        IO.println("I love " + args[i]);',
					slot.optional("o1", output("I love pizza")),
					slot.optional("o2", output("I love tacos")),
				]),
			),
			slot.optional("endfor", line("endfor", "    }")),
			line("close", "}"),
			slot.optional("run", line("run", "// $ java src/Main.java pizza tacos")),
		),
		flow: [
			on("main").nth(1).cursor("main"),
			on("parameter").slots({ param: "args" }).cursor("String[] args"),
			on("order").bright("args"),
			on("loop").slots({ for: "shown", endfor: "shown" }).focus("for", "endfor").cursor("args.length"),
			on("Run").nth(1).slots({ run: "shown" }).focus("run"),
			on("prints").slots({ print: "shown", o1: "shown" }).focus("print"),
			on("each").nth(2).slots({ o1: "hidden", o2: "shown" }),
			on("nothing").slots({ o2: "hidden" }).focus("run"),
			on("empty").nth(2).focus("for").bright("args.length"),
		],
	},
})

const conventions = section("argument-conventions", {
	transcript: `
		Since \`args\` is just an array of strings, you decide what the words mean.

		Still, terminal tools share some habits. Named options start with two dashes,
		followed by a value, like dash dash size, then large.
		A short form often uses one dash and a single letter.

		And most importantly, if someone passes dash dash help, print a message explaining every option.
		Try running java with dash dash help to see what that looks like.
	`,
	code: {
		animation: stack(
			line("run", [
				"// $ java src/Order.java ",
				slot("cmd", { long: "--size large", short: "-s large", help: "--help" }),
			]),
			line("decl", 'String size = "medium";'),
			line("for", "for (int i = 0; i < args.length; i++) {"),
			line("long", '    if (args[i].equals("--size") || args[i].equals("-s")) {'),
			line("value", "        size = args[i + 1];"),
			line("elif", '    } else if (args[i].equals("--help")) {'),
			line("help", '        IO.println("--size, -s   small, medium or large");'),
			line("end", "    }"),
			line("close", "}"),
		),
		flow: [
			on("decide").focus("for"),
			on("two").cursor("--size", { nth: 2 }),
			on("large").focus("value").bright("args[i + 1]"),
			on("short").slots({ cmd: "short" }).cursor('"-s"'),
			on("help").nth(1).slots({ cmd: "help" }).focus("elif", "help"),
			on("message").cursor("IO.println"),
		],
	},
})

export default chapter(
	"command-line-arguments",
	"Command Line Arguments",
	[group("cli-args", "Command Line Arguments", [whatTheyAre, accessing, conventions])],
	{ description: "Read the words typed after your program's name, and follow the usual conventions", order: 43 },
)

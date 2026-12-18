import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Multi-Dimensional Arrays" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/multi_dimensional_arrays, Apache-2.0). Lesson text and examples are original.

const declaring = section("grid-declaration", {
	transcript: `
		An array can hold anything, including other arrays. An array of arrays is called a
		**multi-dimensional** array.

		To declare one, add an extra pair of brackets for each dimension.
		Two pairs gives you a grid, like rows and columns. Three pairs gives you a cube, and so on.

		To fill one in, nest initializers inside an initializer.
		Each inner set of braces is one row. Here's a little seating chart with three rows of seats.
	`,
	code: {
		animation: stack(
			slot("decls", {
				shown: stack(
					line("d2", "int[][] grid;       // two dimensions"),
					line("d3", "int[][][] cube;     // three dimensions"),
				),
			}),
			slot.optional(
				"init",
				stack(
					line("open", "String[][] seats = {"),
					slot.optional("row0", line("r0", '    { "Ana", "Ben", "Cy" },')),
					slot.optional("rest", line("r1", '    { "Dee", "Eli", "Fay" },')),
					slot.optional("rest", line("r2", '    { "Gus", "Hal", "Ivy" },')),
					line("close", "};"),
				),
			),
		),
		flow: [
			on("arrays").nth(1).focus("d2"),
			on("brackets").cursor("[][]"),
			on("grid").focus("d2"),
			on("cube").focus("d3").cursor("[][][]"),
			on("nest").slots({ decls: "hidden", init: "shown" }).focus("open", "close"),
			on("Each").nth(2).slots({ row0: "shown" }).focus("r0"),
			on("seating").slots({ rest: "shown" }).focus("r0", "r1", "r2").sound("pop"),
		],
	},
})

const accessing = section("grid-access", {
	transcript: `
		To read one seat, index twice. The first index picks a row, and the second picks a seat in that row.

		So row two, seat one, is Hal. Remember, indexes still start at zero.

		That double index is really two steps. Indexing once gives you a whole row, which is a regular array.
		Then you index into that.

		Setting works the same way. Assign to both indexes, and that one seat changes.
	`,
	code: {
		animation: stack(
			line("open", "String[][] seats = {"),
			line("r0", ['    { "Ana", "Ben", "Cy" },']),
			line("r1", ['    { "Dee", "Eli", "Fay" },']),
			line("r2", ['    { "Gus", ', slot("hal", { old: '"Hal"', new: '"Zoe"' }), ', "Ivy" },']),
			line("close", "};"),
			line("get", ["IO.println(seats[2][1]);", slot.optional("o1", output("Hal"))]),
			slot.optional("row", line("row", "String[] back = seats[2];")),
			slot.optional("seat", line("seat", ["IO.println(back[1]);", slot.optional("o2", output("Hal"))])),
			slot.optional("set", line("set", 'seats[2][1] = "Zoe";')),
		),
		flow: [
			on("index").nth(1).cursor("[2][1]", { persist: true }),
			on("first").bright("[2]", { substring: true }),
			on("Hal").slots({ o1: "shown" }).focus("r2").cursor.clear(),
			on("steps").slots({ row: "shown" }).focus("row"),
			on("regular").bright("String[]", { nth: 2 }),
			on("into").slots({ seat: "shown", o2: "shown" }).focus("seat"),
			on("Setting").slots({ set: "shown" }).focus("set"),
			on("changes").slots({ hal: "new" }).focus("r2", "set").sound("success"),
		],
	},
})

const withSize = section("grid-with-size", {
	transcript: `
		Big grids are a pain to write out by hand. Instead, create one with \`new\`
		and give a size for each dimension.

		This makes a board that's eight rows tall and eight columns wide.

		Every inner row is created for you, and every element gets the usual default value.
		Zero for numbers, false for booleans.
		Strings get a special value called null, which means no value at all. We'll look at null properly soon.
		Asking for the length of the outer array tells you how many rows there are.
	`,
	code: {
		animation: stack(
			line("decl", "int[][] board = new int[8][8];"),
			slot.optional("p1", line("p1", ["IO.println(board[3][5]);", slot.optional("o1", output("0"))])),
			slot.optional(
				"p2",
				line("p2", ["String[][] names = new String[2][2];", slot.optional("o2", output("names[0][0] is null"))]),
			),
			slot.optional("p3", line("p3", ["IO.println(board.length);", slot.optional("o3", output("8"))])),
		),
		flow: [
			on("new").nth(1).cursor("new"),
			on("eight").nth(1).bright("[8]", { nth: 1, substring: true }),
			on("columns").bright("[8]", { nth: 2, substring: true }),
			on("default").slots({ p1: "shown", o1: "shown" }).focus("p1"),
			on("null").slots({ p2: "shown", o2: "shown" }).focus("p2"),
			on("outer").slots({ p3: "shown", o3: "shown" }).focus("p3").cursor("length"),
		],
	},
})

const populate = section("grid-populate", {
	transcript: `
		If the default values aren't what you want, fill the grid with nested loops.

		The outer loop walks through the rows, using \`i\`. The inner loop walks across each row, using \`j\`.
		When you nest loops like this, naming them i, then j, then k is a common habit.

		Notice the inner loop asks the current row for its own length.
		Then each cell gets a value. Here, every cell becomes the row number times the column number,
		which builds a little multiplication table.
	`,
	code: {
		animation: stack(
			line("decl", "int[][] table = new int[4][4];"),
			line("outer", "for (int i = 0; i < table.length; i++) {"),
			line("inner", "    for (int j = 0; j < table[i].length; j++) {"),
			line("set", "        table[i][j] = i * j;"),
			line("ci", "    }"),
			line("co", "}"),
		),
		flow: [
			on("nested").focus("outer", "inner", "ci", "co"),
			on("rows").nth(1).focus("outer").cursor("i", { nth: 1 }),
			on("across").focus("inner").cursor("j", { nth: 1 }),
			on("habit").focus("outer", "inner"),
			on("current").bright("table[i].length"),
			on("cell").nth(1).focus("set"),
			on("times").bright("i * j"),
			on("multiplication").sound("success"),
		],
	},
})

const ragged = section("ragged-arrays", {
	transcript: `
		The rows don't all have to be the same length. A grid with rows of different sizes is called a
		**ragged** array.

		One way to make one is with initializers of different lengths.
		Another is to give \`new\` only the number of rows, and leave the second size blank.
		Each row starts out as null, and you create the rows one at a time, at whatever size you like.
	`,
	code: {
		animation: stack(
			slot("init", {
				shown: stack(
					line("open", "int[][] stairs = {"),
					line("r0", "    { 1 },"),
					line("r1", "    { 1, 2 },"),
					line("r2", "    { 1, 2, 3 },"),
					line("close", "};"),
				),
			}),
			slot.optional(
				"byNew",
				stack(
					line("open", "int[][] stairs = new int[3][];"),
					slot.optional("n0", line("r0", "stairs[0] = new int[1];")),
					slot.optional("n12", line("r1", "stairs[1] = new int[2];")),
					slot.optional("n12", line("r2", "stairs[2] = new int[3];")),
				),
			),
		),
		flow: [
			on("length").nth(1).focus("r0", "r1", "r2"),
			on("ragged").sound("pop"),
			on("Another").slots({ init: "hidden", byNew: "shown" }).focus("open"),
			on("blank").cursor("[3][]"),
			on("create").slots({ n0: "shown" }).focus("r0"),
			on("time").slots({ n12: "shown" }).focus("r0", "r1", "r2"),
		],
	},
})

export default chapter(
	"multi-dimensional-arrays",
	"Multi-Dimensional Arrays",
	[
		group("grids-basics", "Arrays of Arrays", [declaring, accessing]),
		group("grids-more", "Building Grids", [withSize, populate, ragged]),
	],
	{ description: "Arrays of arrays: grids, nested initializers, nested loops and ragged arrays", order: 19 },
)

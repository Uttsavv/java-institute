import { chapter, group, line, on, section, slot, stack } from "@/lib/content"

// Follows "Projects: Tic-Tac-Toe" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/projects/tic_tac_toe, Apache-2.0). Lesson text is original.

const goal = section("tic-tac-toe", {
	transcript: `
		Your next project is a game almost everyone has played on a napkin: **tic-tac-toe**.

		Write a program where a person plays against the computer. Show the board,
		ask the player which square they want, and let the computer answer with a move of its own.

		The hard part isn't drawing the board. It's being strict. The player must never be allowed an illegal move,
		like a square that's already taken. The computer must never make one either.
		And if someone types nonsense, the game should complain politely, not crash.

		A class for the board is a good start. The details are in the book.
	`,
	links: { book: "https://javabook.mccue.dev/projects/tic_tac_toe" },
	code: {
		animation: stack(
			line("class", "class Board {"),
			line("cells", "    char[] cells = { '1','2','3','4','5','6','7','8','9' };"),
			line("show", "    void show() { /* print three rows */ }"),
			line("free", "    boolean isFree(int square) { /* TODO */ }"),
			line("place", "    void place(int square, char mark) { /* TODO */ }"),
			line("won", "    boolean hasWinner() { /* TODO */ }"),
			line("cEnd", "}"),
			line("blank", ""),
			line("main", "void main() {"),
			line("board", "    Board board = new Board();"),
			line("loop", "    while (!board.hasWinner()) {"),
			line("turn", "        // player move, validate it, computer move"),
			line("lEnd", "    }"),
			line("close", "}"),
		),
		flow: [
			on("against").focus("main", "board", "loop", "turn", "lEnd", "close"),
			on("Show").focus("show"),
			on("square").nth(1).focus("place"),
			on("strict").focus("free").bright("isFree"),
			on("taken").cursor("isFree"),
			on("nonsense").focus("turn"),
			on("class").focus("class", "cells", "show", "free", "place", "won", "cEnd"),
		],
	},
})

const extend = section("extensions", {
	transcript: `
		Once the basic game works, there's plenty of room to grow it.

		Give the computer a few different personalities, starting with one that just picks a random free square.
		Then let two computer players face each other and see which strategy wins more often.

		For a real challenge, try **ultimate tic-tac-toe**, where every square holds a smaller board of its own.

		Later in the course you'll learn enough to add a clickable window, or even play against a friend over the internet.
	`,
	code: {
		animation: stack(
			line("c1", "// Ideas for later:"),
			slot.optional("random", line("random", "// 1. A computer player that picks a random free square")),
			slot.optional("match", line("match", "// 2. Computer vs computer: which strategy wins?")),
			slot.optional("ultimate", line("ultimate", "// 3. Ultimate tic-tac-toe: a board of boards")),
			slot.optional("gui", line("gui", "// 4. A window you can click on")),
			slot.optional("net", line("net", "// 5. Play a friend over the internet")),
		),
		flow: [
			on("personalities").slots({ random: "shown" }).focus("random"),
			on("face").slots({ match: "shown" }).focus("match"),
			on("ultimate").slots({ ultimate: "shown" }).focus("ultimate"),
			on("clickable").slots({ gui: "shown" }).focus("gui"),
			on("internet").slots({ net: "shown" }).focus.all().sound("success"),
		],
	},
})

export default chapter(
	"project-tic-tac-toe",
	"Project: Tic-Tac-Toe",
	[group("project", "Project", [goal, extend])],
	{ description: "Build a game of tic-tac-toe against the computer that never accepts an illegal move", order: 34 },
)

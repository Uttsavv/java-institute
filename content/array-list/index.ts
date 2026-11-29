import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "ArrayList" in Modern Java by Ethan McCue (https://javabook.mccue.dev/array_list, Apache-2.0).
// Lesson text and examples are original.

const growable = section("growable-list", {
	transcript: `
		Arrays have one big limitation. You pick their size when you create them, and it never changes.

		You built a growable array yourself, but Java ships with a list that grows for you.
		It's called an **ArrayList**, and it lives in the \`java.util\` package.
		The type in angle brackets says what it holds. This one holds strings.
		On the right is the diamond you met with generics, letting Java fill in that type for you.

		Pay attention here. You'll see this class in nearly every real Java program you ever read.
	`,
	code: {
		animation: stack(
			line("imp", "import java.util.ArrayList;"),
			line("arr", ["String[] fixed = new String[3];", slot.optional("note", "  // stuck at 3")]),
			slot.optional("list", line("list", "ArrayList<String> songs = new ArrayList<>();")),
			slot.optional("p", line("p", ["IO.println(songs);", slot.optional("o", output("[]"))])),
		),
		flow: [
			on("limitation").focus("arr"),
			on("never").slots({ note: "shown" }).squiggle("3", { nth: 1 }),
			on("grows").slots({ list: "shown" }).focus("list"),
			on("package").focus("imp"),
			on("holds").nth(1).cursor("<String>"),
			on("diamond").cursor("<>"),
			on("attention").slots({ p: "shown", o: "shown" }).focus.all(),
		],
	},
})

const addSize = section("add-and-size", {
	transcript: `
		To put something in the list, call \`add\`. Each new item goes on the end.
		You can keep adding as many as you like. The list makes room by itself.

		To find out how many items are inside, call \`size\`. Notice that's a method with parentheses,
		unlike an array's length. Before we added anything, the size was zero. After two items, it's two.
	`,
	code: {
		animation: stack(
			line("list", "ArrayList<String> songs = new ArrayList<>();"),
			slot.optional("s0", line("s0", ["IO.println(songs.size());", slot.optional("o0", output("0"))])),
			line("a1", 'songs.add("Blue Moon");'),
			line("a2", 'songs.add("Clair de Lune");'),
			line("p", ["IO.println(songs);", slot.optional("o1", output("[Blue Moon, Clair de Lune]"))]),
			slot.optional("s2", line("s2", ["IO.println(songs.size());", slot.optional("o2", output("2"))])),
		),
		flow: [
			on("call").nth(1).focus("a1").cursor("add", { nth: 1 }),
			on("end").focus("a2").slots({ o1: "shown" }),
			on("room").focus("p"),
			on("inside").slots({ s2: "shown" }).focus("s2").cursor("size"),
			on("parentheses").bright("size()", { nth: 1 }),
			on("zero").slots({ s0: "shown", o0: "shown" }).focus("s0"),
			on("After").slots({ o2: "shown" }).focus("s2"),
		],
	},
})

const getSet = section("get-and-set", {
	transcript: `
		Lists use indexes just like arrays, starting at zero. But instead of square brackets, you call methods.

		\`get\` with an index gives you the item at that spot. \`set\` takes an index and a new value,
		and replaces whatever was there.

		Ask for an index the list doesn't have, and you get an **IndexOutOfBoundsException**.
		This list has two items, so index five is out of range.
	`,
	code: {
		animation: stack(
			line("list", 'songs: ["Blue Moon", "Clair de Lune"]'),
			slot.optional("get", line("get", ["IO.println(songs.get(0));", slot.optional("o1", output("Blue Moon"))])),
			slot.optional("set", line("set", 'songs.set(1, "Moonlight Sonata");')),
			slot.optional(
				"p",
				line("p", ["IO.println(songs);", slot.optional("o2", output("[Blue Moon, Moonlight Sonata]"))]),
			),
			slot.optional("bad", line("bad", ["songs.get(5);", slot.optional("o3", output("IndexOutOfBoundsException"))])),
		),
		flow: [
			on("indexes").focus("list"),
			on("methods").slots({ get: "shown" }).focus("get"),
			on("spot").slots({ o1: "shown" }).cursor("get(0)"),
			on("replaces").slots({ set: "shown", p: "shown", o2: "shown" }).focus("set", "p"),
			on("doesn't").slots({ bad: "shown" }).focus("bad"),
			on("five").slots({ o3: "shown" }).sound("doom"),
		],
	},
})

const looping = section("loop-over-items", {
	transcript: `
		Since you have \`size\` and \`get\`, you can loop over a list the same way you looped over arrays.

		Start the index at zero, keep going while it's less than the size, and grab each item with get.
		A for loop fits this nicely.

		Every trick you learned for arrays works here too, like counting backwards or skipping items. Pick whichever style reads most clearly to you.
	`,
	code: {
		animation: stack(
			line("for", "for (int i = 0; i < songs.size(); i++) {"),
			line("get", "    String song = songs.get(i);"),
			line("print", [
				'    IO.println("Now playing: " + song);',
				slot.optional("o", output("Now playing: Blue Moon ...")),
			]),
			line("close", "}"),
		),
		flow: [
			on("loop").nth(1).focus("for"),
			on("Start").cursor("i = 0"),
			on("less").bright("i < songs.size()"),
			on("grab").focus("get").cursor("get"),
			on("nicely").slots({ o: "shown" }).focus("print"),
			on("trick").focus.all(),
		],
	},
})

const remove = section("remove-an-item", {
	transcript: `
		To take something out, call \`remove\`. Give it the item itself, and the first matching item disappears.
		Everything after it slides down to fill the gap. You never shuffle anything by hand.

		You can also remove by position. Give it an index, and the item at that index is gone. The list shrinks by one either way, and its size goes down to match.
	`,
	code: {
		animation: stack(
			line("list", 'songs: ["Blue Moon", "Clair de Lune", "Yesterday"]'),
			line("r1", ["songs.remove(", slot("arg", { value: '"Clair de Lune"', index: "0" }), ");"]),
			line("p", [
				"IO.println(songs);",
				slot.optional("o1", output("[Blue Moon, Yesterday]")),
				slot.optional("o2", output("[Clair de Lune, Yesterday]")),
			]),
		),
		flow: [
			on("remove").nth(1).cursor("remove"),
			on("itself").bright('"Clair de Lune"', { nth: 2 }),
			on("disappears").slots({ o1: "shown" }).focus("p"),
			on("slides").bright("Yesterday", { nth: 2 }),
			on("position").slots({ arg: "index", o1: "hidden" }).cursor("0"),
			on("gone").slots({ o2: "shown" }).focus("p"),
		],
	},
})

const integers = section("integer-lists", {
	transcript: `
		Here's a trap. A list of numbers holds \`Integer\` objects, not plain ints.

		Now say you call remove with the number two. Java sees a plain int and picks the version that removes by index.
		So it deletes whatever sits at index two, which is the number thirty, not the two you meant.

		To remove the value instead, wrap it with \`Integer.valueOf\`. Now Java picks the version that searches for the item.
	`,
	code: {
		animation: stack(
			line("decl", "ArrayList<Integer> nums = new ArrayList<>();"),
			line("fill", "nums.add(10); nums.add(2); nums.add(30);"),
			line("r", ["nums.remove(", slot("arg", { raw: "2", boxed: "Integer.valueOf(2)" }), ");"]),
			line("p", ["IO.println(nums);", slot.optional("o1", output("[10, 2]")), slot.optional("o2", output("[10, 30]"))]),
		),
		flow: [
			on("trap").focus("decl").cursor("Integer"),
			on("say").focus("r"),
			on("plain").nth(2).cursor("2", { nth: 2 }),
			on("deletes").slots({ o1: "shown" }).focus("p").sound("derp"),
			on("thirty").bright("30"),
			on("wrap").slots({ arg: "boxed", o1: "hidden" }).cursor("Integer.valueOf"),
			on("searches").slots({ o2: "shown" }).focus("p").sound("success"),
		],
	},
})

export default chapter(
	"array-list",
	"ArrayList",
	[
		group("array-list-basics", "A Growable List", [growable, addSize, getSet]),
		group("array-list-more", "Looping and Removing", [looping, remove, integers]),
	],
	{ description: "ArrayList: add, size, get, set, looping and remove", order: 54 },
)

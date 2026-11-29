import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Growable Arrays" in Modern Java by Ethan McCue (https://javabook.mccue.dev/growable_arrays, Apache-2.0).
// Lesson text and examples are original.

const concept = section("growable-concept", {
	transcript: `
		An array has a fixed size. Make one with room for three items, and it holds three items forever.

		But often you don't know up front how many things you'll need to store.
		What you want is something that works like an array, with fast reads and writes by index,
		but that can **grow**.

		Here's the trick. Keep a real array inside a class, as a private field.
		When someone wants to add an item and there's no room, make a new, bigger array,
		copy every old item across, and put the new one at the end.
	`,
	code: {
		animation: stack(
			line("fixed", "int[] readings = new int[3];  // always 3"),
			slot.optional("cls", line("cls", "class GrowableInts {")),
			slot.optional("field", line("field", "    private int[] data = new int[0];")),
			slot.optional("add", line("add", "    // add: make a bigger array, copy, append")),
			slot.optional("close", line("close", "}")),
		),
		flow: [
			on("fixed").cursor("3"),
			on("forever").bright("// always 3"),
			on("grow").nth(1).focus("fixed"),
			on("class").nth(1).slots({ cls: "shown", close: "shown" }).cursor("GrowableInts"),
			on("private").slots({ field: "shown" }).focus("field"),
			on("bigger").slots({ add: "shown" }).focus("add"),
		],
	},
})

const simple = section("simple-implementation", {
	transcript: `
		Here's the plain version. Reading and writing just pass through to the inner array.
		The size is simply the length of that array.

		Adding is the interesting part. We make a new array, one slot longer than the old one.
		A loop copies each old item into it. The new value goes in the last slot.
		Finally, we swap the field so it points at the bigger array.
	`,
	code: {
		animation: stack(
			line("cls", "class GrowableInts {"),
			line("field", "    private int[] data = new int[0];"),
			line("get", "    int get(int i) { return data[i]; }"),
			line("set", "    void set(int i, int v) { data[i] = v; }"),
			line("size", "    int size() { return data.length; }"),
			line("add", "    void add(int value) {"),
			line("new", "        int[] bigger = new int[data.length + 1];"),
			line("for", "        for (int i = 0; i < data.length; i++) {"),
			line("copy", "            bigger[i] = data[i];"),
			line("endfor", "        }"),
			line("last", "        bigger[data.length] = value;"),
			line("swap", "        data = bigger;"),
			line("endadd", "    }"),
			line("close", "}"),
		),
		flow: [
			on("Reading").focus("get", "set"),
			on("size").focus("size").cursor("data.length"),
			on("Adding").focus("add"),
			on("longer").focus("new").bright("data.length + 1"),
			on("loop").focus("for", "copy", "endfor"),
			on("last").nth(1).focus("last"),
			on("swap").focus("swap").cursor("data = bigger"),
		],
	},
})

const usage = section("growable-usage", {
	transcript: `
		Using it feels like a much friendlier array. You start empty, without choosing a size.
		Each call to \`add\` makes it hold one more number.

		To go through the items, loop from zero up to the size, and get each one by index.
		That prints twelve, fifteen, and nine.

		Keep in mind that nothing is really growing. Behind the scenes, the class keeps
		throwing away its array and making a new one. From the outside, though, you can't tell.
	`,
	code: {
		animation: stack(
			line("make", "var temps = new GrowableInts();"),
			slot.optional("a1", line("a1", "temps.add(12);")),
			slot.optional("a2", line("a2", "temps.add(15);")),
			slot.optional("a3", line("a3", "temps.add(9);")),
			slot.optional("for", line("for", "for (int i = 0; i < temps.size(); i++) {")),
			slot.optional(
				"print",
				line("print", [
					"    IO.println(temps.get(i));",
					slot.optional("o1", output("12")),
					slot.optional("o2", output("15")),
					slot.optional("o3", output("9")),
				]),
			),
			slot.optional("end", line("end", "}")),
		),
		flow: [
			on("empty").focus("make"),
			on("add").nth(1).slots({ a1: "shown", a2: "shown", a3: "shown" }).cursor("add", { nth: 1 }),
			on("loop").slots({ for: "shown", end: "shown" }).focus("for").cursor("temps.size()"),
			on("index").slots({ print: "shown" }).focus("print").cursor("temps.get(i)"),
			on("twelve").slots({ o1: "shown" }),
			on("fifteen").slots({ o1: "hidden", o2: "shown" }),
			on("nine").slots({ o2: "hidden", o3: "shown" }),
			on("growing").focus.all(),
		],
	},
})

const performance = section("performance-problems", {
	transcript: `
		This version works, but it's slow. Every single add copies the entire array.

		The first add copies nothing. The second copies one item. The third copies two, and so on.
		Add a thousand numbers, and that's about half a million copies in total.

		The bigger the array gets, the more each add costs.
		That's a lot of wasted work for something you'll do constantly.
	`,
	code: {
		animation: stack(
			line("make", "var nums = new GrowableInts();"),
			line("for", "for (int i = 0; i < 1000; i++) {"),
			line("add", "    nums.add(i);  // copies everything, every time"),
			line("end", "}"),
			slot.optional("math", line("math", "// copies: 0 + 1 + 2 + ... + 999 = 499,500")),
		),
		flow: [
			on("slow").sound("derp"),
			on("copies").nth(1).focus("add").squiggle("nums.add(i)"),
			on("thousand").slots({ math: "shown" }).focus("math").bright("499,500"),
			on("bigger").focus("add"),
		],
	},
})

const optimized = section("over-allocating", {
	transcript: `
		The fix is to copy less often. We **over allocate**: make the inner array bigger than we need,
		and keep a separate count of how many slots are really used.

		When the array fills up, we double its length, letting \`Arrays.copyOf\` do the copying loop for us. Doubling turns out to be a good balance
		between wasted space and wasted copying. Most adds now just drop the value in and bump the count.

		Since the array is longer than the real size, \`get\` has to check bounds itself.
		Asking past the count throws an \`IndexOutOfBoundsException\`.
	`,
	code: {
		animation: stack(
			line("field", "private int[] data = new int[2];"),
			line("count", "private int size = 0;"),
			line("add", "void add(int value) {"),
			line("full", "    if (size == data.length) {"),
			line("grow", "        data = Arrays.copyOf(data, data.length * 2);"),
			line("endif", "    }"),
			line("put", "    data[size] = value;"),
			line("bump", "    size++;"),
			line("endadd", "}"),
			slot.optional("get", line("get", "int get(int i) {")),
			slot.optional("check", line("check", "    if (i >= size) throw new IndexOutOfBoundsException(i);")),
			slot.optional("ret", line("ret", "    return data[i];")),
			slot.optional("endget", line("endget", "}")),
		),
		flow: [
			on("allocate").focus("field").cursor("2"),
			on("count").nth(1).focus("count"),
			on("fills").focus("full"),
			on("double").focus("grow").bright("data.length * 2"),
			on("drop").focus("put", "bump"),
			on("bounds")
				.slots({ get: "shown", check: "shown", ret: "shown", endget: "shown" })
				.focus("get", "check", "ret", "endget"),
			on("IndexOutOfBoundsException").cursor("IndexOutOfBoundsException").sound("doom"),
		],
	},
})

export default chapter(
	"growable-arrays",
	"Growable Arrays",
	[
		group("growable-idea", "The Idea", [concept, simple, usage]),
		group("growable-speed", "Making It Fast", [performance, optimized]),
	],
	{ description: "Build an array that grows, then make it fast by over allocating", order: 42 },
)

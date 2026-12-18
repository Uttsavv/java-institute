import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "HashMap" in Modern Java by Ethan McCue (https://javabook.mccue.dev/hash_maps, Apache-2.0).
// Lesson text and examples are original.

const why = section("why-hash-maps", {
	transcript: `
		Say you have a list of library books, and you want the one with a certain title.
		With an array or a list, you check every book, one at a time, until you find it.
		For ten books that's fine. For ten million, it's painfully slow.

		Think about a wall of filing cabinets instead. One drawer for titles starting with A, another for B, and so on.
		To find a book, you jump straight to the right drawer and only search inside it.

		That idea is the heart of a **HashMap**.
	`,
	code: {
		animation: stack(
			line("sig", "Book find(Book[] shelf, String title) {"),
			line("for", "    for (int i = 0; i < shelf.length; i++) {"),
			line("if", "        if (shelf[i].title().equals(title)) {"),
			line("ret", "            return shelf[i];"),
			line("endif", "        }"),
			line("endfor", "    }"),
			line("none", "    return null;"),
			line("close", "}"),
			slot.optional("drawers", line("drawers", "// drawers: [A] [B] [C] ... [Z]")),
		),
		flow: [
			on("certain").focus("sig"),
			on("every").focus("for", "if"),
			on("painfully").status("for (int i = 0; i < shelf.length; i++)", "running").sound("alarm"),
			on("cabinets").slots({ drawers: "shown" }).focus("drawers"),
			on("straight").bright("[B]"),
			on("heart").focus.all(),
		],
	},
})

const putGet = section("put-and-get", {
	transcript: `
		A HashMap connects **keys** to **values**. You look things up by key, and you get back the value stored with it.

		The type names both halves: here the keys are strings, and the values are integers.
		Call \`put\` with a key and a value to store a pair. Putting the same key again replaces the old value.

		Call \`get\` with a key to look it up. If the key isn't in the map, you get back \`null\`.
	`,
	code: {
		animation: stack(
			line("imp", "import java.util.HashMap;"),
			line("decl", "HashMap<String, Integer> stock = new HashMap<>();"),
			slot.optional("p1", line("p1", 'stock.put("apples", 12);')),
			slot.optional("p2", line("p2", ['stock.put("pears", ', slot("pears", { first: "4", second: "9" }), ");"])),
			slot.optional("g1", line("g1", ['IO.println(stock.get("pears"));', slot.optional("o1", output("9"))])),
			slot.optional("g2", line("g2", ['IO.println(stock.get("kiwis"));', slot.optional("o2", output("null"))])),
		),
		flow: [
			on("connects").focus("decl"),
			on("halves").bright("String, Integer"),
			on("pair").slots({ p1: "shown", p2: "shown" }).focus("p1", "p2").cursor("put", { nth: 1 }),
			on("replaces").slots({ pears: "second" }).bright("9"),
			on("look").nth(2).slots({ g1: "shown", o1: "shown" }).focus("g1").cursor("get"),
			on("isn't").slots({ g2: "shown", o2: "shown" }).focus("g2"),
		],
	},
})

const hashing = section("hash-functions", {
	transcript: `
		How does the map pick a drawer? With a **hash function**. It takes a piece of data and boils it down
		to something smaller and predictable. The first letter of a title is a simple example.
		You can't rebuild the whole title from one letter, but you always know which drawer to open.

		Two different titles can land in the same drawer. That's a **hash collision**, and it's allowed.

		But if most things land in one drawer, you're back to searching everything. A good hash spreads things out evenly.
	`,
	code: {
		animation: stack(
			line("sig", "char hash(String title) {"),
			line("ret", "    return title.charAt(0);"),
			line("close", "}"),
			slot.optional("a", line("a", ['hash("Dune");', slot.optional("o1", output("D"))])),
			slot.optional("b", line("b", ['hash("Dracula");', slot.optional("o2", output("D"))])),
			slot.optional("c", line("c", ['hash("Emma");', slot.optional("o3", output("E"))])),
		),
		flow: [
			on("pick").focus("sig"),
			on("smaller").focus("ret"),
			on("letter").nth(1).cursor("charAt(0)"),
			on("open").slots({ a: "shown", o1: "shown" }).focus("a"),
			on("different").slots({ b: "shown", o2: "shown" }).focus("a", "b"),
			on("collision").sound("pop"),
			on("most").slots({ c: "shown", o3: "shown" }).focus.all(),
			on("evenly").focus("c"),
		],
	},
})

const identity = section("identity", {
	transcript: `
		The real HashMap uses each key's \`hashCode\` method as its hash function, and \`equals\` to check for a match.

		For a class you write yourself, both are based on **identity**. Two separate objects are different,
		even if every field matches. Only the very same object counts as equal.

		Strings, numbers and records use **value based** identity instead.
		Two strings with the same letters have the same hash code and are equal.
		That's why they make such handy keys. Enums work well too, since each constant exists only once.
	`,
	code: {
		animation: stack(
			line("cls", "class Tag { String name; Tag(String n) { name = n; } }"),
			line("rec", "record Label(String name) {}"),
			line("a", 'var t1 = new Tag("red");  var t2 = new Tag("red");'),
			slot.optional("ae", line("ae", ["IO.println(t1.equals(t2));", slot.optional("o1", output("false"))])),
			slot.optional("self", line("self", ["IO.println(t1.equals(t1));", slot.optional("o2", output("true"))])),
			slot.optional("b", line("b", 'var l1 = new Label("red");  var l2 = new Label("red");')),
			slot.optional("be", line("be", ["IO.println(l1.equals(l2));", slot.optional("o3", output("true"))])),
		),
		flow: [
			on("yourself").focus("cls"),
			on("separate").focus("a"),
			on("matches").slots({ ae: "shown", o1: "shown" }).focus("ae"),
			on("very").slots({ self: "shown", o2: "shown" }).focus("self"),
			on("records").focus("rec"),
			on("letters").slots({ b: "shown", be: "shown", o3: "shown" }).focus("b", "be"),
			on("handy").sound("success"),
		],
	},
})

const keys = section("appropriate-keys", {
	transcript: `
		One warning about keys. A map files each key in a drawer based on its hash code at the moment you put it in.

		If the key is an object whose fields you can change, and its equals and hash code depend on those fields,
		changing it later breaks the map. The key now sits in the wrong drawer, and lookups quietly come back null.

		So use keys that don't change. Strings and records are perfect.

		Hash maps show up everywhere, in Java and in nearly every other language. They're worth knowing well.
	`,
	code: {
		animation: stack(
			line("note", "// Spot has fields x and y,"),
			line("note2", "// with equals and hashCode based on them"),
			line("p", "var spot = new Spot(4, 5);"),
			line("put", 'map.put(spot, "treasure");'),
			slot.optional("mut", line("mut", "spot.x = 99;")),
			slot.optional("get", line("get", ["IO.println(map.get(spot));", slot.optional("o", output("null"))])),
		),
		flow: [
			on("files").focus("put"),
			on("fields").nth(1).focus("note", "note2"),
			on("breaks").slots({ mut: "shown" }).focus("mut"),
			on("wrong").slots({ get: "shown" }).focus("get"),
			on("quietly").slots({ o: "shown" }).sound("sad"),
			on("perfect").focus.all(),
		],
	},
})

export default chapter(
	"hash-map",
	"HashMap",
	[
		group("hash-map-basics", "Looking Things Up", [why, putGet]),
		group("hash-map-inside", "How It Works", [hashing, identity, keys]),
	],
	{ description: "HashMap: keys and values, put and get, hash functions, identity and keys", order: 55 },
)

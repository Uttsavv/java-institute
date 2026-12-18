import { arr, chapter, diagram, group, kv, line, on, output, pile, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const stackSection = section("stack", {
	transcript: `
		Undo always takes back your latest change first. That's a **stack**: last in, first out.

		Java's tool is \`ArrayDeque\`, with \`Deque\` as the type, said like deck.
		\`push\` adds changes on top: "type hi", "bold", then, oops, "delete all".

		\`peek\` shows the top: "delete all". \`pop\` removes it. Phew.
		The top is "bold" again, \`size\` is \`2\`, and \`isEmpty\` is \`false\`.

		Skip the old \`Stack\` class. All of these are \`O(1)\`.
	`,
	code: {
		animation: stack(
			line("decl", "Deque<String> undo = new ArrayDeque<>();"),
			slot.optional("p1", line("p1", 'undo.push("type hi");')),
			slot.optional("p2", line("p2", 'undo.push("bold");')),
			slot.optional("p3", line("p3", 'undo.push("delete all");')),
			slot.optional("pk", line("pk", ["IO.println(undo.peek());", slot.optional("r1", output("delete all"))])),
			slot.optional("pp", line("pp", ["IO.println(undo.pop());", slot.optional("r2", output("delete all"))])),
			slot.optional("pk2", line("pk2", ["IO.println(undo.peek());", output("bold")])),
			slot.optional("sz", line("sz", ["IO.println(undo.size());", output("2")])),
			slot.optional("em", line("em", ["IO.println(undo.isEmpty());", output("false")])),
			slot.optional("big", line("big", "// every call above is O(1)")),
		),
		flow: [
			on("undo").focus("decl"),
			on("ArrayDeque").cursor("ArrayDeque"),
			on("type").cursor("Deque<String>"),
			on("push").slots({ p1: "shown" }).focus("p1").cursor("push"),
			on("bold").slots({ p2: "shown" }).focus("p2"),
			on("oops").slots({ p3: "shown" }).focus("p3").sound("derp"),
			on("peek").slots({ pk: "shown" }).focus("pk").cursor("peek"),
			on("delete").nth(2).slots({ r1: "shown" }).focus("pk").sound("pop"),
			on("pop").slots({ pp: "shown" }).focus("pp").cursor("pop"),
			on("Phew").slots({ r2: "shown" }).focus("pp").sound("whoosh"),
			on("top").nth(3).slots({ pk2: "shown" }).focus("pk2"),
			on("size").slots({ sz: "shown" }).focus("sz"),
			on("isEmpty").slots({ em: "shown" }).focus("em").cursor("isEmpty"),
			on("old").focus("decl").cursor("ArrayDeque"),
			on("these").slots({ big: "shown" }).focus.all().bright("O(1)"),
		],
	},
	component: diagram({ a: null }, [
		on("push").state({ a: pile([], { label: "undo" }) }),
		on("type")
			.nth(2)
			.state({ a: pile(["type hi"], { label: "undo" }) }),
		on("bold").state({ a: pile(["type hi", "bold"], { label: "undo" }) }),
		on("delete").state({ a: pile(["type hi", "bold", "delete all"], { label: "undo" }) }),
		on("peek").state({ a: pile(["type hi", "bold", "delete all"], { label: "undo", tones: { 2: "on" } }) }),
		on("pop").state({ a: pile(["type hi", "bold"], { label: "undo" }) }),
		on("top")
			.nth(3)
			.state({ a: pile(["type hi", "bold"], { label: "undo", tones: { 1: "on" } }) }),
		on("size").state({ a: pile(["type hi", "bold"], { label: "undo", tones: { 1: "on" }, note: "size 2" }) }),
		on("isEmpty").state({
			a: pile(["type hi", "bold"], { label: "undo", tones: { 1: "on" }, note: "not empty" }),
		}),
	]),
})

const queue = section("queue", {
	transcript: `
		A printer handles pages in the order they arrive. First in, first out: that's a **queue**.

		\`offer\` adds to the back: an essay, a photo, a cat meme. Priorities.

		\`peek\` shows the front: the essay. \`poll\` takes it out.
		\`size\` says \`2\` are waiting, and printing the queue shows \`[photo, cat meme]\`.

		It's the same \`ArrayDeque\`, typed as a \`Queue\`. Every method here is \`O(1)\`.
	`,
	code: {
		animation: stack(
			line("decl", "Queue<String> printer = new ArrayDeque<>();"),
			slot.optional("o1", line("o1", 'printer.offer("essay");')),
			slot.optional("o2", line("o2", 'printer.offer("photo");')),
			slot.optional("o3", line("o3", 'printer.offer("cat meme");')),
			slot.optional("pk", line("pk", ["IO.println(printer.peek());", slot.optional("r1", output("essay"))])),
			slot.optional("pl", line("pl", ["IO.println(printer.poll());", output("essay")])),
			slot.optional("sz", line("sz", ["IO.println(printer.size());", output("2")])),
			slot.optional("pr", line("pr", ["IO.println(printer);", slot.optional("r4", output("[photo, cat meme]"))])),
			slot.optional("big", line("big", "// every method here is O(1)")),
		),
		flow: [
			on("printer").focus("decl"),
			on("First").cursor("Queue<String>"),
			on("offer").slots({ o1: "shown" }).focus("o1").cursor("offer"),
			on("photo").slots({ o2: "shown" }).focus("o2"),
			on("cat").slots({ o3: "shown" }).focus("o3").sound("pop"),
			on("peek").slots({ pk: "shown" }).focus("pk").cursor("peek", { persist: true }),
			on("front").slots({ r1: "shown" }).focus("pk"),
			on("poll").slots({ pl: "shown" }).focus("pl").cursor("poll"),
			on("size").slots({ sz: "shown" }).focus("sz").cursor("size"),
			on("printing").slots({ pr: "shown" }).focus("pr"),
			on("shows").nth(2).slots({ r4: "shown" }).focus("pr").sound("pop"),
			on("same").focus("decl").cursor("ArrayDeque"),
			on("method").slots({ big: "shown" }).focus.all().bright("O(1)"),
		],
	},
	component: diagram({ a: null }, [
		on("essay").state({ a: arr(["essay"], { label: "printer", indices: false }) }),
		on("photo").state({ a: arr(["essay", "photo"], { label: "printer", indices: false }) }),
		on("cat").state({ a: arr(["essay", "photo", "meme"], { label: "printer", indices: false }) }),
		on("peek").state({ a: arr(["essay", "photo", "meme"], { label: "printer", indices: false, tones: { 0: "on" } }) }),
		on("front").state({
			a: arr(["essay", "photo", "meme"], { label: "printer", indices: false, tones: { 0: "on" }, ptr: { front: 0 } }),
		}),
		on("poll").state({ a: arr(["photo", "meme"], { label: "printer", indices: false, ptr: { front: 0 } }) }),
		on("size").state({
			a: arr(["photo", "meme"], { label: "printer", indices: false, ptr: { front: 0 }, note: "size 2" }),
		}),
		on("shows")
			.nth(2)
			.state({
				a: arr(["photo", "meme"], {
					label: "printer",
					indices: false,
					ptr: { front: 0 },
					tones: { 0: "good", 1: "good" },
					note: "size 2",
				}),
			}),
	]),
})

const deque = section("deque", {
	transcript: `
		A music app has play next and add to queue, so it needs both ends.
		Java calls that a **deque**, short for double-ended queue.

		\`addLast\` adds to the back: jazz, then rock.
		\`addFirst\` jumps the line: polka goes first. Bold choice.

		\`peekFirst\` and \`peekLast\` look at each end: polka and rock.
		\`pollLast\` takes rock, and it's gone. \`pollFirst\` takes polka. Only jazz is left.

		Both ends are \`O(1)\`.
	`,
	code: {
		animation: stack(
			line("decl", "Deque<String> songs = new ArrayDeque<>();"),
			slot.optional("al1", line("al1", 'songs.addLast("jazz");')),
			slot.optional("al2", line("al2", 'songs.addLast("rock");')),
			slot.optional("af", line("af", 'songs.addFirst("polka");')),
			slot.optional("pr1", line("pr1", ["IO.println(songs);", output("[polka, jazz, rock]")])),
			slot.optional("pf", line("pf", ["IO.println(songs.peekFirst());", slot.optional("r2", output("polka"))])),
			slot.optional("pl", line("pl", ["IO.println(songs.peekLast());", slot.optional("r3", output("rock"))])),
			slot.optional("ql", line("ql", ["IO.println(songs.pollLast());", output("rock")])),
			slot.optional("qf", line("qf", ["IO.println(songs.pollFirst());", output("polka")])),
			slot.optional("pr2", line("pr2", ["IO.println(songs);", output("[jazz]")])),
			slot.optional("big", line("big", "// both ends are O(1)")),
		),
		flow: [
			on("music").focus("decl"),
			on("deque").cursor("Deque<String>"),
			on("addLast").slots({ al1: "shown" }).focus("al1").cursor("addLast"),
			on("then").slots({ al2: "shown" }).focus("al2"),
			on("addFirst").slots({ af: "shown" }).focus("af").cursor("addFirst"),
			on("first").slots({ pr1: "shown" }).focus("af", "pr1").sound("pop"),
			on("peekFirst").slots({ pf: "shown" }).focus("pf"),
			on("peekLast").slots({ pl: "shown" }).focus("pf", "pl"),
			on("polka").nth(2).slots({ r2: "shown", r3: "shown" }).focus("pf", "pl").sound("pop"),
			on("pollLast").slots({ ql: "shown" }).focus("ql").cursor("pollLast"),
			on("pollFirst").slots({ qf: "shown" }).focus("qf").cursor("pollFirst"),
			on("Only").slots({ pr2: "shown" }).focus("pr2"),
			on("Both").nth(2).slots({ big: "shown" }).focus.all().bright("O(1)"),
		],
	},
	component: diagram({ a: null }, [
		on("jazz").state({ a: arr(["jazz"], { label: "songs", indices: false }) }),
		on("rock").state({ a: arr(["jazz", "rock"], { label: "songs", indices: false }) }),
		on("polka").state({ a: arr(["polka", "jazz", "rock"], { label: "songs", indices: false }) }),
		on("peekFirst").state({
			a: arr(["polka", "jazz", "rock"], { label: "songs", indices: false, tones: { 0: "on" } }),
		}),
		on("peekLast").state({
			a: arr(["polka", "jazz", "rock"], { label: "songs", indices: false, tones: { 0: "on", 2: "on" } }),
		}),
		on("pollLast").state({
			a: arr(["polka", "jazz", "rock"], { label: "songs", indices: false, tones: { 2: "bad" } }),
		}),
		on("rock")
			.nth(3)
			.state({ a: arr(["polka", "jazz"], { label: "songs", indices: false }) }),
		on("pollFirst").state({ a: arr(["polka", "jazz"], { label: "songs", indices: false, tones: { 0: "bad" } }) }),
		on("polka")
			.nth(3)
			.state({ a: arr(["jazz"], { label: "songs", indices: false }) }),
		on("Only").state({ a: arr(["jazz"], { label: "songs", indices: false, tones: { 0: "good" } }) }),
	]),
})

const emptyBehaviour = section("empty-behaviour", {
	transcript: `
		What does an empty stack give you? It depends on the method.

		\`peek\` returns \`null\`. \`poll\` does too. No crash, but you must check for \`null\`.

		\`pop\` is less polite: it throws a \`NoSuchElementException\`. \`remove\` throws too.

		The **safe** habit: check \`isEmpty\` before you \`pop\`.
	`,
	code: {
		animation: stack(
			line("decl", "Deque<String> stack = new ArrayDeque<>();"),
			slot.optional("pk", line("pk", ["IO.println(stack.peek());", output("null")])),
			slot.optional("pl", line("pl", ["IO.println(stack.poll());", output("null")])),
			slot.optional(
				"pp",
				line("pp", [
					"stack.",
					slot("call", { pop: "pop", remove: "remove" }),
					"();",
					slot.optional("r3", output("NoSuchElementException")),
				]),
			),
			slot.optional("guard", line("guard", "if (!stack.isEmpty()) stack.pop();")),
		),
		base: { call: "pop" },
		flow: [
			on("empty").focus("decl"),
			on("peek").slots({ pk: "shown" }).focus("pk"),
			on("poll").slots({ pl: "shown" }).focus("pl"),
			on("crash").focus("pk", "pl"),
			on("pop").slots({ pp: "shown" }).focus("pp").cursor("pop"),
			on("throws").slots({ r3: "shown" }).focus("pp").squiggle("pop", { color: "red" }).sound("derp"),
			on("remove").slots({ call: "remove" }).focus("pp").cursor("remove"),
			on("safe").slots({ guard: "shown" }).focus("guard"),
			on("isEmpty").focus("guard").cursor("isEmpty").sound("success"),
		],
	},
})

const priorityQueue = section("priority-queue", {
	transcript: `
		Homework is due in 5, 2 and 9 days. Start the one due soonest.

		A **PriorityQueue** keeps the smallest item at the front. \`offer\` adds one.
		\`peek\` shows the smallest: \`2\`. \`poll\` takes it out, and the next \`poll\` gives \`5\`.

		Adding and removing cost \`O(log n)\`: 1,000,000 items take about 20 steps.
		\`peek\` and \`size\` are \`O(1)\`. \`1\` assignment left. Future you's problem.
	`,
	code: {
		animation: stack(
			line("decl", "PriorityQueue<Integer> due ="),
			line("dnew", "    new PriorityQueue<>();"),
			line("o5", "due.offer(5); // O(log n)"),
			line("o2", "due.offer(2); // O(log n)"),
			line("o9", "due.offer(9); // O(log n)"),
			slot.optional("pk", line("pk", ["IO.println(due.peek()); // O(1)", output("2")])),
			slot.optional("p1", line("p1", ["IO.println(due.poll()); // O(log n)", output("2")])),
			slot.optional("p2", line("p2", ["IO.println(due.poll()); // O(log n)", slot.optional("r3", output("5"))])),
			slot.optional("sz", line("sz", ["IO.println(due.size()); // O(1)", slot.optional("r4", output("1"))])),
		),
		flow: [
			on("homework").focus("decl", "dnew"),
			on("PriorityQueue").cursor("PriorityQueue"),
			on("offer").focus("o5", "o2", "o9").cursor("offer"),
			on("peek").slots({ pk: "shown" }).focus("pk").cursor("peek"),
			on("poll").slots({ p1: "shown" }).focus("p1").cursor("poll"),
			on("next").slots({ p2: "shown" }).focus("p2"),
			on("5").nth(2).slots({ r3: "shown" }).focus("p2").sound("pop"),
			on("Adding").focus("o5", "o2", "o9", "p1", "p2"),
			on("size").slots({ sz: "shown" }).focus("pk", "sz"),
			on("assignment").slots({ r4: "shown" }).focus("sz").sound("pop"),
		],
	},
	component: diagram({ a: null }, [
		on("offer").state({ a: arr([2, 5, 9], { label: "due", indices: false }) }),
		on("peek").state({ a: arr([2, 5, 9], { label: "due", indices: false, tones: { 0: "on" }, note: "front" }) }),
		on("poll").state({ a: arr([5, 9], { label: "due", indices: false, note: "front" }) }),
		on("next").state({ a: arr([5, 9], { label: "due", indices: false, tones: { 0: "on" }, note: "front" }) }),
		on("5")
			.nth(2)
			.state({ a: arr([9], { label: "due", indices: false, note: "front" }) }),
		on("assignment").state({ a: arr([9], { label: "due", indices: false, note: "size 1" }) }),
	]),
})

const maxHeap = section("max-heap", {
	transcript: `
		Sometimes you want the biggest first, like the top score in a game.
		By default, \`poll\` gives the smallest: \`40\`. Not very champion-like.

		Pass \`Comparator.reverseOrder\` when you make the queue. Big numbers now come out first:
		\`poll\` gives \`95\`, then \`70\`.

		This is a **max heap**. Same methods, same speed, standing on its head.
	`,
	code: {
		animation: stack(
			line("decl", "PriorityQueue<Integer> scores ="),
			line("mnew", ["    new PriorityQueue<>(", slot("e", { done: ");", more: "" })]),
			slot.optional("rule", line("rule", "        Comparator.reverseOrder());")),
			line("a40", "scores.offer(40);"),
			line("a95", "scores.offer(95);"),
			line("a70", "scores.offer(70);"),
			line("p1", ["IO.println(scores.poll());", slot.optional("o1", output("40")), slot.optional("o2", output("95"))]),
			slot.optional("p2", line("p2", ["IO.println(scores.poll());", output("70")])),
		),
		base: { e: "done" },
		flow: [
			on("biggest").focus("decl", "mnew"),
			on("poll").focus("a40", "a95", "a70", "p1"),
			on("40").slots({ o1: "shown" }).focus("p1").sound("pop"),
			on("champion").focus("p1").sound("sad"),
			on("Pass")
				.slots({ e: "more", rule: "shown", o1: "hidden" })
				.focus("mnew", "rule")
				.cursor("Comparator.reverseOrder()"),
			on("Big").nth(2).focus("p1"),
			on("95").slots({ o2: "shown" }).focus("p1").sound("pop"),
			on("70").slots({ p2: "shown" }).focus("p1", "p2"),
			on("heap").focus.all().sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("poll").state({ a: arr([40, 95, 70], { label: "scores", indices: false }) }),
		on("smallest").state({
			a: arr([40, 95, 70], { label: "scores", indices: false, tones: { 0: "on" }, note: "min first" }),
		}),
		on("champion").state({
			a: arr([40, 95, 70], { label: "scores", indices: false, tones: { 0: "bad" }, note: "min first" }),
		}),
		on("Big")
			.nth(2)
			.state({ a: arr([95, 40, 70], { label: "scores", indices: false, tones: { 0: "on" }, note: "max first" }) }),
		on("95").state({ a: arr([70, 40], { label: "scores", indices: false, tones: { 0: "on" }, note: "max first" }) }),
		on("70").state({ a: arr([40], { label: "scores", indices: false, note: "max first" }) }),
	]),
})

const heapComparator = section("heap-with-comparator", {
	since: { version: 16, feature: "Records" },
	transcript: `
		A taxi app wants the closest driver. Each driver is a record with a name and a distance.

		Offer one to a plain PriorityQueue, and Java throws a \`ClassCastException\`.
		It can't tell which driver is smaller.

		Give it a rule. \`Comparator.comparingInt\` builds one from a number, here the distance in kilometres.
		\`poll\` gives Raj, 2 kilometres away, then Mei. Ana can finish her coffee.
	`,
	code: {
		animation: stack(
			line("rec", "record Driver(String name, int km) {}"),
			line("decl", ["var near = new PriorityQueue<Driver>(", slot("e", { done: ");", more: "" })]),
			slot.optional("rule", line("rule", "    Comparator.comparingInt(Driver::km));")),
			line("oa", 'near.offer(new Driver("Ana", 7));'),
			slot.optional("cce", line("cce", "// throws ClassCastException")),
			line("ob", 'near.offer(new Driver("Raj", 2));'),
			line("oc", 'near.offer(new Driver("Mei", 4));'),
			slot.optional("p1", line("p1", ["IO.println(near.poll().name());", output("Raj")])),
			slot.optional("p2", line("p2", ["IO.println(near.poll().name());", output("Mei")])),
		),
		base: { e: "done" },
		flow: [
			on("taxi").focus("rec"),
			on("record").focus("rec").cursor("record"),
			on("Offer").focus("decl", "oa"),
			on("plain").focus("decl", "oa").cursor("PriorityQueue<Driver>"),
			on("throws")
				.slots({ cce: "shown" })
				.focus("decl", "oa", "cce")
				.squiggle("PriorityQueue<Driver>()", { color: "red" })
				.sound("derp"),
			on("rule").slots({ e: "more", rule: "shown", cce: "hidden" }).focus("decl", "rule"),
			on("builds").focus("decl", "rule").cursor("Comparator.comparingInt"),
			on("distance").nth(2).focus("decl", "rule").cursor("Driver::km"),
			on("poll").slots({ p1: "shown" }).focus("ob", "p1").sound("pop"),
			on("Mei").slots({ p2: "shown" }).focus("oc", "p2"),
			on("coffee").focus.all().sound("success"),
		],
	},
	component: diagram({ a: null }, [
		on("Each").state({
			a: kv(
				[
					["Ana", 7],
					["Raj", 2],
					["Mei", 4],
				],
				{ label: "near" },
			),
		}),
		on("throws").state({
			a: kv(
				[
					["Ana", 7],
					["Raj", 2],
					["Mei", 4],
				],
				{ label: "near", tones: { Ana: "bad" } },
			),
		}),
		on("tell").state({
			a: kv(
				[
					["Ana", 7],
					["Raj", 2],
					["Mei", 4],
				],
				{ label: "near", tones: { Ana: "bad" }, note: "which first?" },
			),
		}),
		on("rule").state({
			a: kv(
				[
					["Ana", 7],
					["Raj", 2],
					["Mei", 4],
				],
				{ label: "near" },
			),
		}),
		on("kilometres").state({
			a: kv(
				[
					["Raj", 2],
					["Mei", 4],
					["Ana", 7],
				],
				{ label: "near", note: "by km" },
			),
		}),
		on("Raj").state({
			a: kv(
				[
					["Mei", 4],
					["Ana", 7],
				],
				{ label: "near", note: "by km" },
			),
		}),
		on("Mei").state({ a: kv([["Ana", 7]], { label: "near", note: "by km" }) }),
	]),
})

export default chapter(
	"dsa-toolkit",
	"Stacks, Queues and Heaps",
	[
		group("dsa-toolkit-lines", "Stacks and Queues", [stackSection, queue, deque, emptyBehaviour]),
		group("dsa-toolkit-heaps", "Heaps", [priorityQueue, maxHeap, heapComparator]),
	],
	{
		description: "The everyday methods of stacks, queues, deques and priority queues, and how fast each one is.",
		order: 82,
	},
)

import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for DSA practice. Lesson text and examples are original.

const stackSection = section("stack", {
	transcript: `
		Every editor has an undo button, and it always takes back your latest change first.
		That's a **stack**, a linear container you only touch at one end, the top. The last thing in is the first thing out.

		Java's tool for it is \`ArrayDeque\`. The type is \`Deque\`, said like deck.
		\`push\` puts a change on top: "type hi", then "bold", then, oops, "delete all".

		\`peek\` looks at the top without taking it: "delete all". \`pop\` takes it off. Phew, your work is back.
		Now the top is "bold", \`size\` says \`2\` changes are left, and \`isEmpty\` says \`false\`.

		There's an old \`Stack\` class too, but reach for ArrayDeque. All of these are \`O(1)\`.
	`,
	code: {
		animation: stack(
			line("decl", "Deque<String> undo = new ArrayDeque<>();"),
			slot.optional("push", line("p1", 'undo.push("type hi");        // O(1)')),
			slot.optional("push", line("p2", 'undo.push("bold");           // O(1)')),
			slot.optional("push", line("p3", 'undo.push("delete all");     // O(1)')),
			slot.optional(
				"pk",
				line("pk", ["IO.println(undo.peek());     // O(1)", slot.optional("r1", output("delete all"))]),
			),
			slot.optional(
				"pp",
				line("pp", ["IO.println(undo.pop());      // O(1)", slot.optional("r2", output("delete all"))]),
			),
			slot.optional("pk2", line("pk2", ["IO.println(undo.peek());     // O(1)", slot.optional("r3", output("bold"))])),
			slot.optional("sz", line("sz", ["IO.println(undo.size());     // O(1)", slot.optional("r4", output("2"))])),
			slot.optional("em", line("em", ["IO.println(undo.isEmpty());  // O(1)", slot.optional("r5", output("false"))])),
		),
		flow: [
			on("undo").focus("decl"),
			on("ArrayDeque").cursor("ArrayDeque"),
			on("deck").cursor("Deque<String>"),
			on("push").slots({ push: "shown" }).focus("p1", "p2", "p3").cursor("push"),
			on("oops").bright('"delete all"').sound("derp"),
			on("peek").slots({ pk: "shown" }).focus("pk").cursor("peek"),
			on("all").nth(2).slots({ r1: "shown" }).sound("pop"),
			on("pop").slots({ pp: "shown" }).focus("pp").cursor("pop"),
			on("Phew").slots({ r2: "shown" }).sound("whoosh"),
			on("bold").nth(2).slots({ pk2: "shown", r3: "shown" }).focus("pk2"),
			on("size").slots({ sz: "shown", r4: "shown" }).focus("sz").cursor("size"),
			on("isEmpty").slots({ em: "shown", r5: "shown" }).focus("em").cursor("isEmpty"),
			on("old").focus("decl").cursor("ArrayDeque"),
			on("these").focus.all().bright("O(1)"),
		],
	},
})

const queue = section("queue", {
	transcript: `
		A printer handles pages in the order they were sent. First in, first out. That's a **queue**, a linear container where items join at the back and leave from the front.

		\`offer\` adds to the back. Send an essay, then a photo, then a cat meme. Priorities.

		\`peek\` shows what's at the front: the essay. \`poll\` takes it out and prints it.
		Now \`size\` says \`2\` are still waiting, and printing the whole queue shows \`[photo, cat meme]\`.

		It's the same \`ArrayDeque\` as the stack, just with \`Queue\` as the type. Again, every method here is \`O(1)\`.
	`,
	code: {
		animation: stack(
			line("decl", "Queue<String> printer = new ArrayDeque<>();"),
			slot.optional("offer", line("o1", 'printer.offer("essay");      // O(1)')),
			slot.optional("offer", line("o2", 'printer.offer("photo");      // O(1)')),
			slot.optional("offer", line("o3", 'printer.offer("cat meme");   // O(1)')),
			slot.optional("pk", line("pk", ["IO.println(printer.peek());  // O(1)", slot.optional("r1", output("essay"))])),
			slot.optional("pl", line("pl", ["IO.println(printer.poll());  // O(1)", slot.optional("r2", output("essay"))])),
			slot.optional("sz", line("sz", ["IO.println(printer.size());  // O(1)", slot.optional("r3", output("2"))])),
			slot.optional("pr", line("pr", ["IO.println(printer);", slot.optional("r4", output("[photo, cat meme]"))])),
		),
		flow: [
			on("printer").focus("decl"),
			on("queue").cursor("Queue<String>"),
			on("offer").slots({ offer: "shown" }).focus("o1", "o2", "o3").cursor("offer"),
			on("Priorities").bright('"cat meme"').sound("pop"),
			on("peek").slots({ pk: "shown" }).focus("pk").cursor("peek"),
			on("essay").nth(2).slots({ r1: "shown" }),
			on("poll").slots({ pl: "shown", r2: "shown" }).focus("pl").cursor("poll"),
			on("size").slots({ sz: "shown", r3: "shown" }).focus("sz").cursor("size"),
			on("printing").slots({ pr: "shown", r4: "shown" }).focus("pr").sound("pop"),
			on("same").focus("decl").cursor("ArrayDeque"),
			on("method").focus.all().bright("O(1)"),
		],
	},
})

const deque = section("deque", {
	transcript: `
		A music app has two buttons: play next, and add to queue. That needs a linear container you can use from both ends.
		Java calls it a **deque**, short for double-ended queue.

		\`addLast\` adds to the back, like add to queue. Jazz, then rock.
		\`addFirst\` jumps to the front, like play next. Polka goes first. Bold choice.

		\`peekFirst\` and \`peekLast\` look at each end: polka and rock.
		\`pollLast\` takes from the back, so rock is gone. \`pollFirst\` takes polka. Only jazz is left.

		Both ends cost \`O(1)\`, so it's fast either way.
	`,
	code: {
		animation: stack(
			line("decl", "Deque<String> songs = new ArrayDeque<>();"),
			slot.optional("al", line("al1", 'songs.addLast("jazz");         // O(1)')),
			slot.optional("al", line("al2", 'songs.addLast("rock");         // O(1)')),
			slot.optional("af", line("af", 'songs.addFirst("polka");       // O(1)')),
			slot.optional("pr1", line("pr1", ["IO.println(songs);", slot.optional("r1", output("[polka, jazz, rock]"))])),
			slot.optional(
				"pf",
				line("pf", ["IO.println(songs.peekFirst());  // O(1)", slot.optional("r2", output("polka"))]),
			),
			slot.optional("pf", line("pl", ["IO.println(songs.peekLast());   // O(1)", slot.optional("r3", output("rock"))])),
			slot.optional("ql", line("ql", ["IO.println(songs.pollLast());   // O(1)", slot.optional("r4", output("rock"))])),
			slot.optional(
				"qf",
				line("qf", ["IO.println(songs.pollFirst());  // O(1)", slot.optional("r5", output("polka"))]),
			),
			slot.optional("pr2", line("pr2", ["IO.println(songs);", slot.optional("r6", output("[jazz]"))])),
		),
		flow: [
			on("music").focus("decl"),
			on("deque").cursor("Deque<String>"),
			on("addLast").slots({ al: "shown" }).focus("al1", "al2").cursor("addLast"),
			on("addFirst").slots({ af: "shown" }).focus("af").cursor("addFirst"),
			on("Bold").slots({ pr1: "shown", r1: "shown" }).focus("af", "pr1").sound("pop"),
			on("peekFirst").slots({ pf: "shown" }).focus("pf", "pl").cursor("peekFirst"),
			on("polka").nth(2).slots({ r2: "shown", r3: "shown" }),
			on("pollLast").slots({ ql: "shown" }).focus("ql").cursor("pollLast"),
			on("gone").slots({ r4: "shown" }).sound("pop"),
			on("pollFirst").slots({ qf: "shown", r5: "shown" }).focus("qf").cursor("pollFirst"),
			on("Only").slots({ pr2: "shown", r6: "shown" }).focus("pr2"),
			on("Both").nth(2).focus.all().bright("O(1)"),
		],
	},
})

const emptyBehaviour = section("empty-behaviour", {
	transcript: `
		What happens when you ask an empty stack for something? It depends on the method.

		\`peek\` shrugs and gives you \`null\`. \`poll\` does the same. No crash, but you have to check for \`null\`.

		\`pop\` is less polite. On an empty stack it throws a \`NoSuchElementException\`, and your program stops.
		\`remove\` throws too.

		The **safe** habit is to ask \`isEmpty\` first, and only \`pop\` when there's something there.
	`,
	code: {
		animation: stack(
			line("decl", "Deque<String> stack = new ArrayDeque<>();"),
			slot.optional("pk", line("pk", ["IO.println(stack.peek());  // O(1)", slot.optional("r1", output("null"))])),
			slot.optional("pl", line("pl", ["IO.println(stack.poll());  // O(1)", slot.optional("r2", output("null"))])),
			slot.optional(
				"pp",
				line("pp", [
					"IO.println(stack.",
					slot("call", { pop: "pop", remove: "remove" }),
					"());",
					slot.optional("r3", output("NoSuchElementException")),
				]),
			),
			slot.optional("guard", line("guard", "if (!stack.isEmpty()) stack.pop();")),
		),
		base: { call: "pop" },
		flow: [
			on("empty").focus("decl"),
			on("peek").slots({ pk: "shown" }).focus("pk").cursor("peek"),
			on("null").slots({ r1: "shown" }).sound("pop"),
			on("poll").slots({ pl: "shown", r2: "shown" }).focus("pl").cursor("poll"),
			on("crash").focus("pk", "pl"),
			on("pop").slots({ pp: "shown" }).focus("pp").cursor("pop"),
			on("throws").slots({ r3: "shown" }).squiggle("pop", { color: "red" }).sound("derp"),
			on("remove").slots({ call: "remove" }).cursor("remove").sound("whoosh"),
			on("safe").slots({ call: "pop", guard: "shown" }).focus("guard").cursor("isEmpty").sound("success"),
		],
	},
})

const priorityQueue = section("priority-queue", {
	transcript: `
		You have homework due in 5, 2 and 9 days. Which do you start first? The one due soonest.

		A **PriorityQueue** always keeps the smallest item at the front. \`offer\` adds one.
		\`peek\` shows the smallest: \`2\`. \`poll\` takes it out, and the next \`poll\` gives \`5\`.

		Adding and removing cost \`O(log n)\`. Doubling the queue adds just one more step, so 1,000,000 items take only about 20.

		\`peek\` and \`size\` are \`O(1)\`. That leaves \`1\` assignment, due in 9 days. Future you's problem.
	`,
	code: {
		animation: stack(
			line("decl", "PriorityQueue<Integer> due = new PriorityQueue<>();"),
			line("o5", "due.offer(5);                // O(log n)"),
			line("o2", "due.offer(2);                // O(log n)"),
			line("o9", "due.offer(9);                // O(log n)"),
			slot.optional("pk", line("pk", ["IO.println(due.peek());      // O(1)", slot.optional("r1", output("2"))])),
			slot.optional("p1", line("p1", ["IO.println(due.poll());      // O(log n)", slot.optional("r2", output("2"))])),
			slot.optional("p2", line("p2", ["IO.println(due.poll());      // O(log n)", slot.optional("r3", output("5"))])),
			slot.optional("sz", line("sz", ["IO.println(due.size());      // O(1)", slot.optional("r4", output("1"))])),
		),
		flow: [
			on("homework").focus("decl"),
			on("PriorityQueue").cursor("PriorityQueue"),
			on("offer").focus("o5", "o2", "o9").cursor("offer"),
			on("peek").slots({ pk: "shown" }).focus("pk").cursor("peek"),
			on("smallest").nth(2).slots({ r1: "shown" }).sound("pop"),
			on("poll").slots({ p1: "shown", r2: "shown" }).focus("p1").cursor("poll"),
			on("next").slots({ p2: "shown" }).focus("p2"),
			on("gives").slots({ r3: "shown" }).sound("pop"),
			on("Adding").focus("o5", "o2", "o9", "p1", "p2").bright("O(log n)"),
			on("items").focus.all(),
			on("size").slots({ sz: "shown" }).focus("pk", "sz").bright("O(1)"),
			on("assignment").slots({ r4: "shown" }).sound("pop"),
		],
	},
})

const maxHeap = section("max-heap", {
	transcript: `
		Sometimes you want the biggest first, like the top score in a game.
		By default, \`poll\` gives the smallest: \`40\`. Not very champion-like.

		Pass \`Comparator.reverseOrder\` when you make the queue. It flips the order, so big numbers come out first.
		Now \`poll\` gives \`95\`, then \`70\`.

		People call this a **max heap**. Same methods, same speed, just standing on its head.
	`,
	code: {
		animation: stack(
			line("decl", "PriorityQueue<Integer> scores ="),
			line("mnew", ["    new PriorityQueue<>(", slot("rule", { none: "", rev: "Comparator.reverseOrder()" }), ");"]),
			line("add", "scores.offer(40);  scores.offer(95);  scores.offer(70);"),
			line("p1", [
				"IO.println(scores.poll());  // O(log n)",
				slot.optional("o1", output("40")),
				slot.optional("o2", output("95")),
			]),
			slot.optional("p2", line("p2", ["IO.println(scores.poll());  // O(log n)", slot.optional("o3", output("70"))])),
		),
		base: { rule: "none" },
		flow: [
			on("biggest").focus("decl", "mnew"),
			on("poll").slots({ o1: "shown" }).focus("add", "p1").sound("pop"),
			on("champion").sound("sad"),
			on("Pass").slots({ rule: "rev", o1: "hidden" }).focus("mnew").cursor("Comparator.reverseOrder()").sound("whoosh"),
			on("95").slots({ o2: "shown" }).focus("p1").sound("pop"),
			on("70").slots({ p2: "shown", o3: "shown" }).focus("p1", "p2"),
			on("heap").focus.all().sound("success"),
		],
	},
})

const heapComparator = section("heap-with-comparator", {
	since: { version: 16, feature: "Records" },
	transcript: `
		A taxi app wants the closest driver. Each driver is a record with a name and a distance.

		Make a plain PriorityQueue, offer a driver, and Java throws a \`ClassCastException\`.
		It has no idea what makes one driver smaller than another.

		So give it a rule. \`Comparator.comparingInt\` builds one from a number, here the distance in kilometres.
		Now \`poll\` gives Raj, 2 kilometres away, then Mei. Ana can finish her coffee.
	`,
	code: {
		animation: stack(
			line("rec", "record Driver(String name, int km) {}"),
			line("decl", ["PriorityQueue<Driver> near = new PriorityQueue<>(", slot("e", { done: ");", more: "" })]),
			slot.optional("rule", line("rule", "    Comparator.comparingInt(Driver::km));")),
			line("oa", ['near.offer(new Driver("Ana", 7));', slot.optional("cce", output("ClassCastException"))]),
			slot.optional("rest", line("ob", 'near.offer(new Driver("Raj", 2));')),
			slot.optional("rest", line("oc", 'near.offer(new Driver("Mei", 4));')),
			slot.optional(
				"p1",
				line("p1", ["IO.println(near.poll().name());  // O(log n)", slot.optional("r1", output("Raj"))]),
			),
			slot.optional(
				"p2",
				line("p2", ["IO.println(near.poll().name());  // O(log n)", slot.optional("r2", output("Mei"))]),
			),
		),
		base: { e: "done" },
		flow: [
			on("taxi").focus("rec"),
			on("record").cursor("record"),
			on("plain").focus("decl"),
			on("offer").focus("decl", "oa").cursor("offer"),
			on("throws").slots({ cce: "shown" }).squiggle("PriorityQueue<>()", { color: "red" }).sound("derp"),
			on("rule").slots({ e: "more", rule: "shown", cce: "hidden" }).focus("decl", "rule").sound("whoosh"),
			on("builds").cursor("Comparator.comparingInt"),
			on("distance").nth(2).cursor("Driver::km"),
			on("poll").slots({ rest: "shown", p1: "shown" }).focus("oa", "ob", "oc", "p1"),
			on("Raj").slots({ r1: "shown" }).focus("p1").sound("pop"),
			on("Mei").slots({ p2: "shown", r2: "shown" }).focus("p2"),
			on("coffee").focus.all().sound("success"),
		],
	},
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

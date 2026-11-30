import { chapter, empty, group, line, on, output, section, slot, stack } from "@/lib/content"

// Not in the book: added for JDK 25/27. Modern Java by Ethan McCue (https://javabook.mccue.dev, Apache-2.0)
// ends with Streams; this chapter introduces threads and virtual threads (final since JDK 21).
// Lesson text and examples are original.

const whatIsAThread = section("what-is-a-thread", {
	transcript: `
		So far, every program you've written does one thing at a time, from top to bottom.
		That path through your code is called a **thread**. Your main method runs on the main thread.

		You can start more threads. Hand one a lambda, and it runs that code at the same time as main.
		Because the two run side by side, their messages can print in either order.

		Calling **join** makes main wait until the worker finishes.
		Waiting can be interrupted, so main has to declare that it throws an InterruptedException.
	`,
	code: {
		animation: stack(
			line("main", ["void main()", slot.optional("throws", " throws InterruptedException"), " {"]),
			line("start", "    Thread worker = Thread.ofPlatform().start(() -> {"),
			line("work", ['        IO.println("worker says hi");', slot.optional("o1", output("worker says hi"))]),
			line("endl", "    });"),
			line("hi", ['    IO.println("main says hi");', slot.optional("o2", output("main says hi"))]),
			slot.optional("join", line("join", "    worker.join();")),
			slot.optional("join", line("done", ['    IO.println("all done");', slot.optional("o3", output("all done"))])),
			line("close", "}"),
		),
		flow: [
			on("top").focus("start", "work", "endl", "hi"),
			on("thread").nth(1).focus("main"),
			on("more").cursor("start"),
			on("lambda").bright("() -> {").focus("start", "work", "endl"),
			on("same").focus("work", "hi"),
			on("either").slots({ o1: "shown", o2: "shown" }).sound("pop"),
			on("join").slots({ join: "shown" }).focus("join").cursor("join"),
			on("finishes").slots({ o3: "shown" }).focus("done"),
			on("declare").slots({ throws: "shown" }).bright("throws InterruptedException"),
		],
	},
})

const waiting = section("waiting-is-expensive", {
	transcript: `
		Lots of programs spend most of their time waiting: for a web page, a database, or a file.
		While a thread waits like that, we say it's **blocked**.

		Here, each task sleeps for one second, to stand in for that kind of wait.
		Ten thousand tasks, one thread each.

		The threads you've seen so far are **platform threads**. Each one is a real thread of the operating system,
		and each one costs a good amount of memory. A few thousand are fine.
		Ask for a million, and your program will likely fail, even though every thread is just sitting there.
	`,
	code: {
		animation: stack(
			line("fn", "void waitASecond() {   // stands in for a web request"),
			line("sleep", "    try { Thread.sleep(Duration.ofSeconds(1)); }"),
			line("catch", "    catch (InterruptedException e) { }"),
			line("fnc", "}"),
			"",
			line("main", "void main() {"),
			line("for", ["    for (int i = 0; i < ", slot("n", { few: "10_000", many: "1_000_000" }), "; i++) {"]),
			line("start", "        Thread.ofPlatform().start(() -> waitASecond());"),
			line("forc", "    }"),
			line("close", "}"),
		),
		flow: [
			on("waiting").focus("fn", "sleep", "catch", "fnc"),
			on("blocked").bright("Thread.sleep"),
			on("sleeps").bright("Duration.ofSeconds(1)"),
			on("thousand").nth(1).focus("for", "start").bright("10_000"),
			on("platform").cursor("ofPlatform"),
			on("operating").focus("start"),
			on("million").slots({ n: "many" }).bright("1_000_000"),
			on("fail").squiggle("1_000_000").sound("doom"),
		],
	},
})

const virtualThreads = section("virtual-threads", {
	since: { version: 21, note: "Preview in 19 and 20, final in 21" },
	transcript: `
		**Virtual threads** fix this. A virtual thread is managed by Java itself, not by the operating system,
		so it's tiny and cheap to create. You make one with \`Thread.ofVirtual\`,
		or with the shortcut, \`Thread.startVirtualThread\`.

		The trick is what happens when a virtual thread blocks. Java sets it aside,
		and lets the real thread underneath run some other virtual thread in the meantime.
		When the wait is over, it picks up right where it left off.

		So a million virtual threads, all sleeping at once, is no problem.
		They've been a standard part of Java since version twenty one.
	`,
	code: {
		animation: stack(
			line("note", "// waitASecond() is the same as before"),
			line("main", "void main() {"),
			line("for", "    for (int i = 0; i < 1_000_000; i++) {"),
			line("start", [
				"        Thread.",
				slot("k", { plat: "ofPlatform().", virt: "ofVirtual().", short: empty }),
				"start",
				slot("k", { plat: empty, virt: empty, short: "VirtualThread" }),
				"(() -> waitASecond());",
			]),
			line("forc", "    }"),
			line("close", "}"),
		),
		flow: [
			on("fix").slots({ k: "virt" }).cursor("ofVirtual").sound("whoosh"),
			on("shortcut").slots({ k: "short" }).cursor("startVirtualThread"),
			on("trick").focus("start"),
			on("aside").bright("waitASecond()", { nth: 2 }),
			on("million").bright("1_000_000").focus("for", "start"),
			on("problem").sound("success"),
		],
	},
})

const executor = section("virtual-thread-executor", {
	since: { version: 21 },
	transcript: `
		Starting threads by hand means you also have to wait for them yourself.
		And virtual threads won't keep your program running once main ends.

		An **executor** handles that for you. The Executors class has a method,
		\`newVirtualThreadPerTaskExecutor\`, that gives you one which starts a fresh virtual thread
		for every task you submit.

		Open it with **try with resources**: the word try, then the executor in parentheses.
		When the block ends, the executor is closed, and closing waits for every task to finish.
		Ten thousand one second waits, and the whole thing takes about one second.
	`,
	code: {
		animation: stack(
			line("try", "try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {"),
			line("for", "    for (int i = 0; i < 10_000; i++) {"),
			line("sub", "        executor.submit(() -> waitASecond());"),
			line("forc", "    }"),
			line("end", "}"),
			line("done", ['IO.println("all done");', slot.optional("out", output("all done"))]),
		),
		flow: [
			on("hand").focus("for", "sub", "forc"),
			on("executor").nth(1).focus("try"),
			on("newVirtualThreadPerTaskExecutor").cursor("newVirtualThreadPerTaskExecutor"),
			on("submit").focus("sub").cursor("submit"),
			on("resources").focus("try").bright("try ("),
			on("parentheses").bright("var executor"),
			on("closed").focus("end"),
			on("finish").focus("end", "done"),
			on("whole").slots({ out: "shown" }).sound("success"),
		],
	},
})

const whenToUse = section("when-to-use", {
	since: { version: 21 },
	transcript: `
		Virtual threads shine when you have lots of tasks that spend their time waiting,
		like a server handling thousands of requests, or a program downloading many files at once.

		They don't make number crunching any faster. When every task keeps the processor busy,
		only as many can run at once as your computer has cores, virtual or not.

		Two more tips. Don't pool or reuse virtual threads. They're cheap, so make a new one for each task.
		And threads that share data still need care,
		because two threads changing the same thing at the same moment can trip over each other.
	`,
	code: {
		animation: stack(
			line("g1", "// Great fit: many tasks that mostly wait"),
			line("g2", "//   web requests, database calls, reading files"),
			line("n1", "// No speedup: tasks that keep the CPU busy"),
			line("n2", "//   number crunching, image processing"),
			line("t1", "// Tips:"),
			line("t2", "//   a new virtual thread per task, no pooling"),
			line("t3", "//   shared data still needs care"),
		),
		flow: [
			on("shine").focus("g1", "g2"),
			on("crunching").focus("n1", "n2"),
			on("tips").focus("t1", "t2"),
			on("share").focus("t3"),
		],
	},
})

export default chapter(
	"virtual-threads",
	"Threads and Virtual Threads",
	[
		group("threads", "Threads", [whatIsAThread, waiting]),
		group("virtual", "Virtual Threads", [virtualThreads, executor, whenToUse]),
	],
	{ description: "What a thread is, platform vs virtual threads, and the virtual thread executor", order: 78 },
)

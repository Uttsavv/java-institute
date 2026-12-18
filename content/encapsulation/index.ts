import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Encapsulation" in Modern Java by Ethan McCue (https://javabook.mccue.dev/encapsulation, Apache-2.0).
// Lesson text and examples are original.

const details = section("implementation-details", {
	transcript: `
		One way to fight back against Hyrum's Law is **encapsulation**. To encapsulate something is to hide it from the outside world,
		so fewer people can see, and depend on, how it works.

		What you hide are **implementation details**: choices that aren't part of what the program actually needs to do.

		Think of a weather app. You type a city, and you see a forecast. That's the job.
		Which weather service it asks, and how long it remembers the answer, are implementation details.
	`,
	code: {
		animation: stack(
			line("h1", "// What the program must do:"),
			line("job", "//   show the forecast for a city"),
			line("h2", "// Implementation details:"),
			line("svc", "//   which weather service it asks"),
			line("cache", "//   how long it remembers each answer"),
			line("names", "//   what its variables are called"),
		),
		flow: [
			on("encapsulation").focus.all(),
			on("implementation").nth(1).focus("h2", "svc", "cache", "names"),
			on("needs").focus("h1"),
			on("forecast").focus("job"),
			on("service").focus("svc"),
			on("remembers").focus("cache"),
		],
	},
})

const implicit = section("implicit-interfaces", {
	transcript: `
		The word "interface" means a few things. There's the Java \`interface\` keyword, which lists methods that classes promise to have.

		But there are real world interfaces too. Learn a steering wheel and two pedals, and you can drive almost any car.

		Here's a broader idea. Everything someone can observe about a piece of code makes up its **implicit interface**.
		Its public methods, what its toString prints, how fast it runs. None of that is written down in one place, but all of it can be depended on.
	`,
	code: {
		animation: stack(
			line("iface", "interface Vehicle { void steer(int degrees); void brake(); }"),
			slot.optional("blank", line("blank", "")),
			slot.optional("h", line("h", "// The implicit interface of a class includes:")),
			slot.optional("pub", line("pub", "//   its public methods and constructors")),
			slot.optional("str", line("str", "//   exactly what toString prints")),
			slot.optional("speed", line("speed", "//   how fast each method runs")),
		),
		flow: [
			on("keyword").focus("iface").cursor("interface"),
			on("steering").bright("steer"),
			on("pedals").bright("brake"),
			on("broader").slots({ blank: "shown", h: "shown" }).focus("h"),
			on("public").slots({ pub: "shown" }).focus("pub"),
			on("prints").slots({ str: "shown" }).focus("str"),
			on("fast").slots({ speed: "shown" }).focus("speed"),
			on("depended").focus.all(),
		],
	},
})

const methods = section("methods", {
	transcript: `
		The simplest tool for encapsulation is a plain **method**.

		When you call \`Math.sqrt\`, you hand it a number and get back its square root. You don't need to know how it works inside.
		It might use a clever guessing loop like this one, or something else entirely.

		A method boils a complicated body of code down to what goes in and what comes out.
		The inside can change, and callers never notice.
	`,
	code: {
		animation: stack(
			line("call", "double root = Math.sqrt(2.0);"),
			line("blank", ""),
			slot.optional("sig", line("sig", "double sqrt(double x) {   // something like this")),
			slot.optional("g", line("g", "    double guess = x / 2;")),
			slot.optional("for", line("for", "    for (int i = 0; i < 20; i++) {")),
			slot.optional("body", line("body", "        guess = (guess + x / guess) / 2;")),
			slot.optional("fc", line("fc", "    }")),
			slot.optional("ret", line("ret", "    return guess;")),
			slot.optional("close", line("close", "}")),
		),
		flow: [
			on("simplest").focus("call"),
			on("root").nth(1).cursor("Math.sqrt"),
			on("works").slots({ sig: "shown", close: "shown" }).focus("sig", "close"),
			on("might").slots({ g: "shown", ret: "shown" }).focus("g", "ret"),
			on("loop").slots({ for: "shown", fc: "shown" }).focus("for", "fc"),
			on("one").nth(1).slots({ body: "shown" }).focus("for", "body", "fc"),
			on("goes").focus("sig"),
			on("comes").focus("ret"),
			on("notice").focus("call"),
		],
	},
})

const classes = section("classes", {
	transcript: `
		One step up from methods are **classes**. A class can keep its fields private and only let the outside world in through its methods.

		The ArrayList you've been using looks a bit like this inside. It keeps a private array, and a private count of how many slots are used.
		When the array fills up, it quietly grows a bigger one.

		You never see any of that. All you rely on is that calling add puts an item in the list.
	`,
	code: {
		animation: stack(
			line("cls", "class ArrayList<E> {"),
			line("arr", "    private Object[] elements = new Object[10];"),
			line("size", "    private int size = 0;"),
			line("add", "    public boolean add(E item) {"),
			line("full", "        if (size == elements.length) grow();"),
			line("put", "        elements[size] = item;"),
			line("inc", "        size++;"),
			line("ret", "        return true;"),
			line("addc", "    }"),
			line("grow", "    private void grow() { /* copy into a bigger array */ }"),
			line("close", "}"),
		),
		flow: [
			on("private").nth(1).bright("private", { nth: 1 }),
			on("methods").nth(2).focus("add"),
			on("array").nth(2).focus("arr"),
			on("count").focus("size"),
			on("fills").focus("full", "grow"),
			on("never").focus("add", "addc"),
			on("rely").cursor("add", { nth: 1 }),
		],
	},
})

const abstraction = section("abstraction-and-coupling", {
	transcript: `
		Hiding details behind a simpler interface is called **abstraction**. You get to think in terms of what something does, not how.

		Its opposite is **coupling**. Two pieces of code are coupled when changing one forces you to change, or at least rethink, the other.
		Here the first line reaches straight into the cart's private details. If the cart changes how it stores items, that line breaks.

		Coupling isn't always bad, though. Code that's tightly coupled but kept close together is often easier to change.
		Much of the craft is deciding when to separate things, and when to keep them together.
	`,
	code: {
		animation: stack(
			line("c1", "int count = cart.items.length;  // coupled to the details"),
			slot.optional("c2", line("c2", "int count = cart.itemCount();  // through the interface")),
		),
		flow: [
			on("abstraction").nth(1).slots({ c2: "shown" }).focus("c2"),
			on("coupling").nth(1).focus("c1"),
			on("reaches").squiggle("cart.items.length"),
			on("breaks").sound("derp"),
			on("craft").focus.all(),
		],
	},
})

const leaky = section("leaky-abstractions", {
	transcript: `
		An abstraction that fails to fully hide what it's covering is called **leaky**.

		Say you model a person as a first name and a last name. That works for most people.
		Then you need to store someone who goes by a single name, like the ancient philosopher Plato.

		Suddenly every piece of code that handles people has to deal with a missing last name. Maybe an empty string, maybe null. The abstraction has leaked.

		That's not a disaster. It usually means the world turned out messier than you planned. You adapt.
	`,
	code: {
		animation: stack(
			line("rec", "record Person(String firstName, String lastName) {}"),
			line("a", 'var ada = new Person("Ada", "Lovelace");'),
			slot.optional(
				"b",
				line("b", ['var plato = new Person("Plato", ', slot("missing", { q: "???", empty: '""' }), ");"]),
			),
			slot.optional("c", line("c", "IO.println(plato.lastName().toUpperCase());  // careful now")),
		),
		flow: [
			on("leaky").focus("rec"),
			on("most").focus("a"),
			on("single").slots({ b: "shown" }).focus("b").squiggle("???"),
			on("missing").slots({ c: "shown" }).focus("c"),
			on("empty").slots({ missing: "empty" }).bright('""'),
			on("adapt").focus.all(),
		],
	},
})

const hiding = section("information-hiding", {
	transcript: `
		Encapsulation is really about **information hiding**. This Total class keeps its numbers in a private list, and only reveals their sum.
		That means it can later switch to a simple running total, and no caller has to change.

		But watch out for **side channels**. Its toString prints the whole list.
		With enough users, someone will pull the numbers back out of that text. Switch the implementation, and their code breaks.

		The information wasn't hidden after all. It leaked through a door you forgot about.
	`,
	code: {
		animation: stack(
			line("cls", "class Total {"),
			line("field", [
				"    private ",
				slot("impl", { list: "ArrayList<Integer> nums = new ArrayList<>();", sum: "int sum = 0;" }),
			]),
			line("add", ["    void add(int n) { ", slot("impl", { list: "nums.add(n);", sum: "sum += n;" }), " }"]),
			line("total", "    int total() { ... }"),
			line("str", [
				'    public String toString() { return "Total" + ',
				slot("impl", { list: "nums", sum: "sum" }),
				"; }",
			]),
			line("close", "}"),
			slot.optional("use", line("use", ["IO.println(t);", slot.optional("o", output("Total[3, 2, 1]"))])),
		),
		flow: [
			on("private").focus("field"),
			on("sum").nth(1).focus("total"),
			on("running").slots({ impl: "sum" }).focus("field", "add").sound("whoosh"),
			on("side").slots({ impl: "list" }).focus("str"),
			on("whole").slots({ use: "shown", o: "shown" }).focus("use"),
			on("pull").bright("[3, 2, 1]", { substring: true }),
			on("Switch").nth(2).slots({ impl: "sum", o: "hidden" }).squiggle("sum", { nth: 3 }).sound("derp"),
			on("door").focus("str"),
		],
	},
})

export default chapter(
	"encapsulation",
	"Encapsulation",
	[
		group("encapsulation-what", "Hiding Details", [details, implicit, methods, classes]),
		group("encapsulation-tradeoffs", "Abstraction and Its Limits", [abstraction, leaky, hiding]),
	],
	{
		description: "Implementation details, implicit interfaces, abstraction, coupling and information hiding",
		order: 60,
	},
)

import { chapter, group, line, on, section, slot, stack } from "@/lib/content"

// Follows "Point of Sale System" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/projects/point_of_sale_system, Apache-2.0). Lesson text is original.

const problem = section("point-of-sale", {
	transcript: `
		Your next project is a **point of sale** system: the program a cashier uses at the checkout.

		Picture a small produce stand. Some items cost a fixed price each, like a melon.
		Others are sold by weight, like grapes by the pound.
		The cashier types an item code, then a count or a weight, and your program keeps a running total.

		When the order is done, the cashier enters how much cash the customer handed over,
		and your program works out the change to give back.
	`,
	links: { book: "https://javabook.mccue.dev/projects/point_of_sale_system" },
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("total", "    double total = 0;"),
			line("while", "    while (true) {"),
			line("ask", '        String code = IO.readln("Item code (or done): ");'),
			line("done", '        if (code.equals("done")) break;'),
			line("look", "        // look up the item, ask for a count or weight"),
			line("add", "        // add its price to total"),
			line("wc", "    }"),
			line("show", '    IO.println("Total: $" + total);'),
			line("paid", '    double paid = Double.parseDouble(IO.readln("Cash: "));'),
			line("change", '    IO.println("Change: $" + (paid - total));'),
			line("close", "}"),
		),
		flow: [
			on("cashier").nth(1).focus("ask"),
			on("price").nth(1).focus("look"),
			on("weight").nth(1).focus("look"),
			on("code").focus("ask").cursor("code"),
			on("total").focus("add", "total"),
			on("done").focus("done", "show"),
			on("customer").focus("paid"),
			on("change").focus("change").bright("paid - total"),
		],
	},
})

const extending = section("building-it-out", {
	transcript: `
		Start small. Support two or three items, get the totals right, then grow the list.

		A class will keep things tidy. Give each item a name, a price, and whether it's sold by weight.
		An instance method can then work out what any amount of that item costs.

		Once the basics work, try some extensions. Print an end of day report of everything sold.
		Make cashiers log in before they can ring anything up.
		And later in the course, save each day's sales to a file, so nothing is lost if the power goes out.
	`,
	links: { book: "https://javabook.mccue.dev/projects/point_of_sale_system" },
	code: {
		animation: stack(
			line("cls", "class Item {"),
			line("name", "    String name;"),
			line("price", "    double price;"),
			line("weight", "    boolean byWeight;"),
			line("c1", "    double cost(double amount) {"),
			line("c2", "        return price * amount;"),
			line("c3", "    }"),
			line("clsEnd", "}"),
			slot.optional(
				"ideas",
				stack(
					line("i1", "// Next: an end of day report"),
					line("i2", "// Next: cashier log in"),
					line("i3", "// Later: save sales to a file"),
				),
			),
		),
		flow: [
			on("class").focus("cls", "clsEnd"),
			on("name").focus("name"),
			on("price").focus("price"),
			on("weight").focus("weight"),
			on("method").focus("c1", "c2", "c3"),
			on("extensions").slots({ ideas: "shown" }).focus("i1", "i2", "i3"),
			on("report").focus("i1"),
			on("log").focus("i2"),
			on("file").focus("i3"),
		],
	},
})

export default chapter(
	"project-point-of-sale",
	"Project: Point of Sale",
	[group("project", "Project", [problem, extending])],
	{ description: "Build a checkout program with totals, weights and change", order: 26 },
)

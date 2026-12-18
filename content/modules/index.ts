import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Modules" in Modern Java by Ethan McCue (https://javabook.mccue.dev/modules, Apache-2.0).
// Lesson text and examples are original.

const declaration = section("module-declaration", {
	since: { version: 9, note: "The Java Platform Module System" },
	transcript: `
		You've grouped classes into packages. Now go one level up: packages can be grouped into a **module**.

		To declare one, make a file called \`module-info.java\` at the top of your source folder.
		Inside, write the word module, a name, and a pair of curly braces.
		Like package names, a module name can have dots in it.

		Notice that nothing lists the packages. A module simply holds the packages sitting next to it.

		Two rules. Every class in a module must be in a named package.
		And no package may live in two modules at once. That's a **split package**, and Java rejects it.
	`,
	code: {
		animation: stack(
			line("t0", "// src/"),
			line("t1", "//   bakery/bread/Loaf.java"),
			line("t2", "//   bakery/cakes/Cake.java"),
			line("t3", "//   module-info.java"),
			slot.optional("decl", line("decl", ["module ", slot.optional("prefix", "com.example."), "bakery {"])),
			slot.optional("decl", line("close", "}")),
			slot.optional("split", line("split", "// bakery.bread in two modules? error")),
		),
		flow: [
			on("file").cursor("module-info.java").focus("t3"),
			on("curly").slots({ decl: "shown" }).focus("decl", "close"),
			on("dots").slots({ prefix: "shown" }).bright("com.example.bakery"),
			on("lists").slots({ prefix: "hidden" }).focus("t1", "t2"),
			on("next").focus.all(),
			on("named").focus("t1", "t2").bright("bakery/bread"),
			on("split").nth(1).slots({ split: "shown" }).focus("split").sound("error"),
		],
	},
})

const exportsSection = section("exports", {
	since: { version: 9 },
	transcript: `
		By default, a module keeps its packages to itself. To let other modules use a package,
		you **export** it, inside the module-info file.

		Here bread and cakes are exported. The recipes package is not, so it's an unexported package.

		Classes in an unexported package stay invisible to other modules, even when the class is public.
		Inside the bakery module, though, packages can still use each other freely.
		The cake class can read the secret recipe just fine.
	`,
	code: {
		animation: stack(
			line("m", "module bakery {"),
			slot.optional("ex", line("e1", "    exports bakery.bread;")),
			slot.optional("ex", line("e2", "    exports bakery.cakes;")),
			line("c", "}"),
			slot.optional("r", line("r", "// bakery.recipes: not exported")),
			slot.optional("pub", line("pub", "public class SecretRecipe { }  // still hidden")),
			slot.optional("inside", line("inside", "// bakery.cakes can still use SecretRecipe")),
		),
		flow: [
			on("itself").focus("m", "c"),
			on("export").nth(1).slots({ ex: "shown" }).cursor("exports"),
			on("bread").focus("e1", "e2"),
			on("recipes").slots({ r: "shown" }).focus("r"),
			on("invisible").slots({ pub: "shown" }).focus("pub"),
			on("even").cursor("public"),
			on("Inside").nth(2).slots({ inside: "shown" }).focus("inside"),
			on("secret").sound("success"),
		],
	},
})

const requiresSection = section("requires", {
	since: { version: 9 },
	transcript: `
		The other side of the deal is **requires**.
		A module can only use classes from its own packages, and from exported packages of modules it requires.

		So a cafe module that requires bakery can use bread and cakes, but never the recipes.

		A module can do both at once: require other modules, and export packages of its own.

		One rule here. Requirements can't go in a circle.
		If bakery required cafe while cafe requires bakery, Java refuses to compile it.
	`,
	code: {
		animation: stack(
			line("m", "module cafe {"),
			slot.optional("req", line("req", "    requires bakery;")),
			slot.optional("exp", line("exp", "    exports cafe.menu;")),
			line("c", "}"),
			slot.optional("sees", line("sees", "// can use: bakery.bread, bakery.cakes")),
			slot.optional("not", line("not", "// cannot use: bakery.recipes")),
			slot.optional("cyc", line("cyc", "// bakery requires cafe too? error: cycle")),
		),
		flow: [
			on("requires").nth(1).slots({ req: "shown" }).cursor("requires"),
			on("cafe").nth(1).slots({ sees: "shown" }).focus("req", "sees"),
			on("never").slots({ not: "shown" }).focus("not"),
			on("both").slots({ exp: "shown" }).focus("exp"),
			on("circle").slots({ cyc: "shown" }).focus("cyc").squiggle("cycle"),
			on("refuses").sound("error"),
		],
	},
})

const moduleImports = section("module-imports", {
	since: { version: 25, note: "Module import declarations: preview in 23 and 24, final in 25" },
	transcript: `
		You've seen imports of one class, and of a whole package with a star.
		A **module import** goes further. It brings in every class from every package that module exports.

		The big one is \`java.base\`. It holds java lang, java util, and the other core packages.
		Every module requires it automatically, so you never have to write that yourself.

		And here's a secret. When your file has a plain main method with no class around it,
		Java acts as if you wrote this import for you.
		That's why \`ArrayList\` and friends work in these files without any import at all.
	`,
	code: {
		animation: stack(
			slot.optional("imp", line("imp", "import module java.base;")),
			slot.optional("same", line("same", "// same as java.util.*, java.io.*, and more")),
			line("main", "void main() {"),
			line("l1", "    var pets = new ArrayList<String>();"),
			line("l2", '    pets.add("Rex");'),
			line("l3", ["    IO.println(pets);", slot.optional("out", output("[Rex]"))]),
			line("cl", "}"),
		),
		flow: [
			on("further").slots({ imp: "shown" }).cursor("import module"),
			on("every").nth(1).slots({ same: "shown" }).focus("same"),
			on("big").bright("java.base"),
			on("automatically").focus("imp"),
			on("secret").slots({ imp: "hidden", same: "hidden" }).focus("main", "l1", "l2", "l3", "cl"),
			on("ArrayList").cursor("ArrayList").slots({ out: "shown" }).sound("success"),
		],
	},
})

const unnamed = section("the-unnamed-module", {
	since: { version: 9 },
	transcript: `
		So far, none of your code had a module-info file. Where did it live? In **the unnamed module**.

		Everything without a module declaration lands there. The unnamed module is generous:
		it requires every other module, so it can see every exported package.

		For your own projects, that's fine. Modules matter when code crosses from one team to another.
		Private fields hide data inside a class. Package private classes hide classes inside a package.
		And unexported packages hide whole packages inside a module.
		When someone shares a module with you, stay out of what they didn't export.
	`,
	code: {
		animation: stack(
			line("u", "// no module-info.java?  -> the unnamed module"),
			slot.optional("u2", line("u2", "// it requires everything, sees all exports")),
			slot.optional("h1", line("h1", "// private field       -> hidden outside its class")),
			slot.optional("h2", line("h2", "// package-private     -> hidden outside its package")),
			slot.optional("h3", line("h3", "// unexported package  -> hidden outside its module")),
		),
		flow: [
			on("unnamed").nth(1).focus("u").bright("the unnamed module"),
			on("generous").slots({ u2: "shown" }).focus("u2"),
			on("hide").nth(1).slots({ h1: "shown" }).focus("h1"),
			on("hide").nth(2).slots({ h2: "shown" }).focus("h2"),
			on("hide").nth(3).slots({ h3: "shown" }).focus("h3"),
			on("stay").focus("h3").sound("success"),
		],
	},
})

const layout = section("multi-module-layout", {
	since: { version: 9 },
	transcript: `
		Want several modules of your own in one project? There's a standard folder layout for that.

		Make one folder per module, named exactly like the module, dots included.
		Inside each, put a src folder, with that module's module-info file at the top of it.
		Then the packages go next to it, as usual.

		This layout pays off soon. In the compilation chapter, the compiler builds every module in one go,
		just from this shape.
	`,
	code: {
		animation: stack(
			line("a", "bakery/"),
			line("a1", "  src/"),
			line("a2", "    module-info.java"),
			line("a3", "    bakery/bread/Loaf.java"),
			line("b", "cafe/"),
			line("b1", "  src/"),
			line("b2", "    module-info.java"),
			line("b3", "    cafe/menu/Menu.java"),
			line("c", "food.trucks/"),
			line("c1", "  src/"),
			line("c2", "    module-info.java"),
		),
		flow: [
			on("per").focus("a", "b", "c"),
			on("dots").focus("c").cursor("food.trucks/"),
			on("src").nth(1).focus("a1", "b1", "c1"),
			on("top").focus("a2", "b2", "c2"),
			on("packages").focus("a3", "b3"),
			on("compiler").focus.all().sound("success"),
		],
	},
})

export default chapter(
	"modules",
	"Modules",
	[
		group("module-basics", "Declaring Modules", [declaration, exportsSection, requiresSection]),
		group("module-practice", "Modules in Practice", [moduleImports, unnamed, layout]),
	],
	{ description: "module-info, exports, requires, module imports and the unnamed module", order: 68 },
)

import { chapter, group, line, on, section, slot, stack } from "@/lib/content"

// Follows "Packages" in Modern Java by Ethan McCue (https://javabook.mccue.dev/packages, Apache-2.0).
// Lesson text and examples are original.

const declaration = section("package-declaration", {
	transcript: `
		Every Java class lives in a **package**, which is a named group of classes.

		To put a class in a package, you do two things.
		First, write a package declaration at the very top of the file: the word package, the name, and a semicolon.

		Second, move the file into a folder with the same name as the package.
		A class in the package called \`kitchen\` goes in a folder called kitchen.
	`,
	code: {
		animation: stack(
			slot.optional("decl", line("decl", "package kitchen;")),
			line("cls", "class Blender {}"),
			slot.optional("tree0", line("tree0", "// src/")),
			slot.optional("tree1", line("tree1", "//   kitchen/")),
			slot.optional("tree2", line("tree2", "//     Blender.java")),
		),
		flow: [
			on("package").nth(1).focus("cls"),
			on("declaration").slots({ decl: "shown" }).focus("decl"),
			on("semicolon").cursor(";"),
			on("move").slots({ tree0: "shown", tree2: "shown" }).focus("tree0", "tree2"),
			on("folder").nth(1).slots({ tree1: "shown" }).focus("tree1"),
			on("kitchen").nth(2).bright("kitchen/"),
		],
	},
})

const visibility = section("package-visibility", {
	transcript: `
		By default, a class can only be seen by other classes in its own package.
		So code in a \`garden\` package can't use \`Blender\` at all.

		To share a class with other packages, mark it **public**.

		Then, from another package, you can refer to it by its **fully qualified name**:
		the package name, a dot, and the class name. That's really the class's full name.
	`,
	code: {
		animation: stack(
			line("pkg", "package kitchen;"),
			line("cls", [slot.optional("pub", "public "), "class Blender {}"]),
			line("gap", ""),
			line("gpkg", "package garden;"),
			line("use", ["class Gardener { ", slot("ref", { simple: "Blender", full: "kitchen.Blender" }), " tool; }"]),
		),
		flow: [
			on("default").focus("pkg", "cls"),
			on("garden").nth(1).focus("gpkg", "use").squiggle("Blender", { nth: 2 }),
			on("public").nth(1).slots({ pub: "shown" }).cursor("public"),
			on("qualified").slots({ ref: "full" }).cursor("kitchen.Blender"),
		],
	},
})

const imports = section("package-imports", {
	transcript: `
		Writing the fully qualified name everywhere gets tiring. An **import** fixes that.

		Write import, then the full name of the class, at the top of the file.
		After that, the short name works everywhere in that file.

		To bring in every class from a package at once, end the import with dot star.
		That's one short line, which is nice, but it also makes it harder to tell where each class came from.

		Since Java twenty five there's an even bigger form, import module, which brings in many packages at once. You'll meet it with modules later.
	`,
	code: {
		animation: stack(
			line("pkg", "package garden;"),
			slot.optional("imp", line("imp", ["import kitchen.", slot("what", { one: "Blender", all: "*" }), ";"])),
			line("use", ["class Gardener { ", slot("ref", { full: "kitchen.Blender", simple: "Blender" }), " tool; }"]),
			slot.optional("mod", line("mod", "// later: import module java.base;")),
		),
		flow: [
			on("everywhere").nth(1).cursor("kitchen.Blender"),
			on("import").nth(2).slots({ imp: "shown" }).focus("imp"),
			on("short").nth(1).slots({ ref: "simple" }).focus("use"),
			on("star").slots({ what: "all" }).cursor("*"),
			on("harder").focus("imp"),
			on("module").nth(1).slots({ mod: "shown" }).focus("mod").cursor("import module"),
		],
	},
})

const defaultPackage = section("default-package", {
	transcript: `
		A file with no package declaration puts its classes in the **default package**.
		That's what you've been using all along.

		Classes in the default package can't be imported by named packages, even if they're public.
		So the default package is best for small programs.

		There's one more catch. An anonymous main class, with a bare \`void main\`, is only allowed in the default package.
		Once you add a package line, wrap main in a named class.
	`,
	code: {
		animation: stack(
			slot.optional("pkg", line("pkg", "package recipes;")),
			slot("shape", {
				bare: stack(line("main", "void main() {"), line("body", '    IO.println("Soup");'), line("close", "}")),
				wrapped: stack(
					line("cls", "class Main {"),
					line("main", "    void main() {"),
					line("body", '        IO.println("Soup");'),
					line("mclose", "    }"),
					line("close", "}"),
				),
			}),
		),
		flow: [
			on("default").nth(1).focus("main"),
			on("imported").focus("main"),
			on("anonymous").cursor("void main"),
			on("add").slots({ pkg: "shown" }).focus("pkg").squiggle("void main"),
			on("wrap").slots({ shape: "wrapped" }).focus("cls").sound("success"),
		],
	},
})

const members = section("public-and-package-private", {
	transcript: `
		Making a class public doesn't make everything inside it public.
		Methods, fields, and constructors each need their own **public** keyword to be used from another package.

		Anything with no modifier at all is **package private**: usable within its package, hidden from everyone else.

		One exception. If a public class has no constructor written out, the one Java gives you is public too.
		As soon as you write your own, you choose its visibility.
	`,
	code: {
		animation: stack(
			line("pkg", "package kitchen;"),
			line("cls", "public class Blender {"),
			line("speed", "    public int speed;"),
			line("motor", "    int motorTemp;"),
			line("blend", "    public void blend() { }"),
			line("clean", "    void selfClean() { }"),
			slot.optional("ctor", line("ctor", "    Blender() { }  // package private")),
			line("close", "}"),
		),
		flow: [
			on("inside").focus("cls"),
			on("public").nth(3).focus("speed", "blend").cursor("public", { nth: 2 }),
			on("modifier").focus("motor", "clean"),
			on("constructor").nth(2).focus("cls"),
			on("own").nth(2).slots({ ctor: "shown" }).focus("ctor"),
		],
	},
})

const subpackages = section("subpackages-and-naming", {
	transcript: `
		Package names can contain dots, like \`com.acme.kitchen\`.
		Each part becomes a nested folder, so the file sits three folders deep.

		That dotted style matters because packages exist to avoid name clashes with other people's code.
		The convention is **reverse domain names**. If you own acme dot com, your packages start with com dot acme.
		Only one person owns a domain, so the names stay unique.

		For code you never share, you don't need to bother.
	`,
	code: {
		animation: stack(
			line("decl", "package com.acme.kitchen;"),
			line("cls", "public class Blender {}"),
			slot.optional("t0", line("t0", "// src/com/acme/kitchen/Blender.java")),
			slot.optional("fq", line("fq", "// full name: com.acme.kitchen.Blender")),
		),
		flow: [
			on("dots").cursor("com.acme.kitchen", { nth: 1 }),
			on("folder").nth(1).slots({ t0: "shown" }).focus("t0"),
			on("clashes").slots({ fq: "shown" }).focus("fq"),
			on("reverse").bright("com.acme", { nth: 1 }),
			on("unique").focus.all(),
		],
	},
})

export default chapter(
	"packages",
	"Packages",
	[
		group("package-basics", "Packages", [declaration, visibility, imports]),
		group("package-rules", "Visibility Rules", [defaultPackage, members, subpackages]),
	],
	{ description: "Group classes into packages, control what other packages can see, and import", order: 45 },
)

import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Files" in Modern Java by Ethan McCue (https://javabook.mccue.dev/files, Apache-2.0).
// Lesson text and examples are original.

const paths = section("paths", {
	since: {
		version: 11,
		feature: "Path.of",
		note: "The Path class arrived in Java 7; Path.of was added in 11 (Paths.get before that)",
	},
	transcript: `
		When your program ends, its variables vanish. **Files** are how information outlives a program run.

		Every file and folder on your computer has a **path**, like music slash playlist dot text.
		Java represents paths with the \`Path\` class, from the java dot nio dot file package.
		A file with a bare void main can use it straight away, but inside a named class you'll need an import.

		Make one by giving a string to the static method \`Path.of\`.
		Print it, and you get the path back as text.
	`,
	code: {
		animation: stack(
			slot.optional("imp", line("imp", "import java.nio.file.Path;")),
			slot.optional("blank", line("blank", "")),
			slot.optional("make", line("make", 'Path playlist = Path.of("music/playlist.txt");')),
			slot.optional(
				"print",
				line("print", ["IO.println(playlist);", slot.optional("out", output("music/playlist.txt"))]),
			),
		),
		flow: [
			on("path").nth(1).slots({ make: "shown" }).bright('"music/playlist.txt"'),
			on("class").slots({ imp: "shown", blank: "shown" }).cursor("Path", { nth: 1 }),
			on("import").focus("imp"),
			on("string").focus("make").cursor("Path.of"),
			on("Print").slots({ print: "shown", out: "shown" }).focus("print"),
		],
	},
})

const exceptions = section("ioexception", {
	transcript: `
		Reading and writing files is a kind of **IO**: input and output.
		Lots of things can go wrong. The file might be missing, or you might not have permission.

		So file methods can throw an \`IOException\`. It's a checked exception, so Java makes you deal with it.
		One choice is to declare it with throws on your method.

		The other is to catch it and rethrow it wrapped in an \`UncheckedIOException\`,
		the unchecked version made just for this. Both classes live in java dot io, so a named class has to import them.
	`,
	code: {
		animation: stack(
			line("imp1", "import java.io.IOException;"),
			slot.optional("imp2", line("imp2", "import java.io.UncheckedIOException;")),
			slot("shape", {
				throws: stack(
					line("sig", "void save() throws IOException {"),
					line("body", "    // file work"),
					line("close", "}"),
				),
				wrap: stack(
					line("sig", "void save() {"),
					line("try", "    try {"),
					line("body", "        // file work"),
					line("catch", "    } catch (IOException e) {"),
					slot.optional("rethrow", line("rethrow", "        throw new UncheckedIOException(e);")),
					slot.optional("end", line("end", "    }")),
					line("close", "}"),
				),
			}),
		),
		flow: [
			on("wrong").focus("body"),
			on("checked").nth(1).cursor("IOException", { nth: 2 }),
			on("throws").nth(1).focus("sig").bright("throws IOException"),
			on("catch").slots({ shape: "wrap" }).focus("try", "catch"),
			on("rethrow").slots({ rethrow: "shown", end: "shown" }).focus("catch", "rethrow"),
			on("unchecked").nth(1).slots({ imp2: "shown" }).focus("rethrow").cursor("UncheckedIOException", { nth: 2 }),
			on("import").focus("imp1", "imp2"),
		],
	},
})

const writing = section("write-to-a-file", {
	since: { version: 11, feature: "Files.writeString" },
	transcript: `
		To write text into a file, use \`Files.writeString\`. The \`Files\` class lives right next to \`Path\`.

		Give it two things: the path to write to, and the string to put there.
		If the file doesn't exist yet, it gets created. If it does exist, its old contents are replaced.

		Since it can throw an \`IOException\`, this main method declares it.
		Run this, and you'll find a new file sitting in your folder.
	`,
	code: {
		animation: stack(
			line("imp0", "import java.io.IOException;"),
			line("imp1", "import java.nio.file.Files;"),
			line("imp2", "import java.nio.file.Path;"),
			line("blank", ""),
			line("main", "void main() throws IOException {"),
			line("path", '    Path list = Path.of("groceries.txt");'),
			line("write", '    Files.writeString(list, "eggs\\nmilk\\nrice\\n");'),
			line("close", "}"),
		),
		flow: [
			on("write").nth(1).focus("write").cursor("Files.writeString"),
			on("next").focus("imp1", "imp2"),
			on("path").nth(2).focus("path", "write").cursor("list", { nth: 2 }),
			on("string").bright('"eggs\\nmilk\\nrice\\n"'),
			on("created").focus("write").sound("pop"),
			on("declares").focus("main").bright("throws IOException"),
			on("new").nth(1).sound("success"),
		],
	},
})

const reading = section("read-from-a-file", {
	since: { version: 11, feature: "Files.readString" },
	transcript: `
		Reading is the mirror image. \`Files.readString\` takes a path and gives back the whole file as one string.

		It can throw an \`IOException\` too, for example when the file isn't there.

		If you'd rather catch it, declare the variable before the try, and assign it inside.
		That keeps the try block tiny, wrapping only the line that can fail,
		and you can still use the text after the try ends.
	`,
	code: {
		animation: stack(
			line("path", 'Path list = Path.of("groceries.txt");'),
			slot.optional("decl", line("decl", "String text;")),
			slot.optional("try", line("try", "try {")),
			line("read", [slot("indent", { flat: "String text = ", inner: "    text = " }), "Files.readString(list);"]),
			slot.optional("catch", line("catch", "} catch (IOException e) {")),
			slot.optional("rethrow", line("rethrow", "    throw new UncheckedIOException(e);")),
			slot.optional("end", line("end", "}")),
			slot.optional(
				"print",
				line("print", [
					"IO.println(text);",
					slot.optional("o1", output("eggs")),
					slot.optional("o2", output("milk")),
					slot.optional("o3", output("rice")),
				]),
			),
		),
		flow: [
			on("mirror").cursor("Files.readString"),
			on("whole").bright("String text"),
			on("there").squiggle("Files.readString(list)"),
			on("catch").nth(1).slots({ catch: "shown", rethrow: "shown" }).focus("catch", "rethrow"),
			on("declare").slots({ decl: "shown" }).focus("decl"),
			on("try").nth(1).slots({ try: "shown", end: "shown", indent: "inner" }).focus("try", "read"),
			on("assign").focus("read"),
			on("tiny").focus("try", "read", "catch", "rethrow", "end"),
			on("after").slots({ print: "shown", o1: "shown", o2: "shown", o3: "shown" }).focus("print").sound("success"),
		],
	},
})

const folders = section("create-a-folder", {
	transcript: `
		Files can also make folders. Call \`Files.createDirectory\` with the path of the folder you want.

		Like the other methods, it can throw an \`IOException\`.
		One common reason: the folder already exists. Running this program a second time fails for exactly that reason.

		Once the folder is there, you can write files into it. Just use a path that starts with the folder's name,
		like backups slash monday dot text.
	`,
	code: {
		animation: stack(
			line("main", "void main() throws IOException {"),
			line("path", '    Path backups = Path.of("backups");'),
			line("make", "    Files.createDirectory(backups);"),
			slot.optional("w", line("w", '    Files.writeString(Path.of("backups/monday.txt"), "ok");')),
			line("close", "}"),
			slot.optional("err", line("err", "// 2nd run: FileAlreadyExistsException: backups")),
		),
		flow: [
			on("folders").cursor("Files.createDirectory"),
			on("path").focus("path"),
			on("IOException").bright("throws IOException"),
			on("exists").focus("make"),
			on("second").slots({ err: "shown" }).squiggle("FileAlreadyExistsException").sound("error"),
			on("into").slots({ w: "shown" }).focus("w"),
			on("monday").bright('"backups/monday.txt"'),
		],
	},
})

export default chapter(
	"files",
	"Files",
	[
		group("files-basics", "Paths and Exceptions", [paths, exceptions]),
		group("files-io", "Reading and Writing", [writing, reading, folders]),
	],
	{ description: "Paths, IOException, and reading, writing and creating files and folders", order: 48 },
)

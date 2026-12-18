import { chapter, group, line, on, section, slot, stack } from "@/lib/content"

// Follows "Music Maker" in Modern Java by Ethan McCue
// (https://javabook.mccue.dev/projects/music_maker, Apache-2.0). Lesson text is original.

const problem = section("music-maker", {
	transcript: `
		Time for another project: a **music maker**.

		Sound is a wave of air pressure, wiggling back and forth at some frequency.
		To store a sound on a computer, you measure that wave thousands of times every second
		and save each measurement as a number. That's called digitizing.

		Your goal is a program that writes a WAV file which, when you play it,
		sounds like a simple tune. The book suggests Three Blind Mice.
		The small number types from the last chapter will help,
		because a WAV file is just a careful arrangement of bytes.
		Expect to do a lot of reading about the format.
	`,
	links: { book: "https://javabook.mccue.dev/projects/music_maker" },
	code: {
		animation: stack(
			line("wave", "// sound: a wave, wiggling at a frequency"),
			slot.optional("samples", line("samples", "// digitized: many samples per second, each a number")),
			slot.optional("goal", line("goal", "// goal: write song.wav that plays Three Blind Mice")),
			slot.optional("hint", line("hint", "// hint: byte and short fit binary formats like WAV")),
		),
		flow: [
			on("wave").nth(1).focus("wave"),
			on("measurement").slots({ samples: "shown" }).focus("samples"),
			on("goal").slots({ goal: "shown" }).focus("goal"),
			on("small").slots({ hint: "shown" }).focus("hint"),
			on("reading").focus.all(),
		],
	},
})

const starting = section("music-maker-start", {
	transcript: `
		Here's one way to begin. Each note is a frequency.
		For every sample, compute a sine wave at that frequency,
		and store it as a short. That's how sixteen bit audio records loudness.

		Then write a header that describes the format, followed by every sample as bytes.
		Get a single note playing first, then string notes together into the tune.

		When you've learned more, come back. Play other songs, read a song from a text file,
		or build a little keyboard that records whatever someone types.
	`,
	links: { book: "https://javabook.mccue.dev/projects/music_maker" },
	code: {
		animation: stack(
			line("main", "void main() {"),
			line("rate", "    int rate = 44100; // samples per second"),
			line("hz", "    double hz = 329.63; // the note E"),
			line("arr", "    short[] samples = new short[rate]; // one second"),
			line("for", "    for (int i = 0; i < samples.length; i++) {"),
			line("t", "        double t = (double) i / rate;"),
			line("calc", "        double wave = Math.sin(2 * Math.PI * hz * t);"),
			line("store", "        samples[i] = (short) (wave * 8000);"),
			line("forEnd", "    }"),
			line("todo", "    // TODO: write the WAV header, then the samples as bytes"),
			slot.optional("next", line("next", "    // Next: more notes, then a whole song")),
			line("close", "}"),
		),
		flow: [
			on("frequency").nth(1).focus("hz"),
			on("sample").nth(1).focus("rate", "for"),
			on("sine").focus("calc").cursor("Math.sin"),
			on("short").focus("store").cursor("(short)"),
			on("header").focus("todo"),
			on("together").slots({ next: "shown" }).focus("next"),
			on("learned").focus.all(),
		],
	},
})

export default chapter(
	"project-music-maker",
	"Project: Music Maker",
	[group("project", "Project", [problem, starting])],
	{ description: "Generate a WAV file that plays a tune, using bytes and shorts", order: 67 },
)

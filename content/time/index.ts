import { chapter, group, line, on, output, section, slot, stack } from "@/lib/content"

// Follows "Time" in Modern Java by Ethan McCue (https://javabook.mccue.dev/time, Apache-2.0).
// Lesson text and examples are original.

const instant = section("instant", {
	since: { version: 8, note: "The java.time package" },
	transcript: `
		Almost every real program has to deal with time. Java keeps its tools for that in a package called \`java.time\`.

		The simplest one is an **Instant**. It marks a single point on the timeline.
		Call \`Instant.now\` and you get the exact moment that line runs.

		You can also build one from a count of milliseconds since midnight, January first, nineteen seventy, in UTC.
		That starting point is called the **epoch**. Skip ahead one full day of milliseconds, and you land on January second.
	`,
	code: {
		animation: stack(
			line("imp", "import java.time.Instant;"),
			line("now", "var now = Instant.now();"),
			line("p1", ["IO.println(now);", slot.optional("o1", output("2026-11-29T14:03:12.481925Z"))]),
			slot.optional("epoch", line("epoch", "var dayTwo = Instant.ofEpochMilli(86_400_000);")),
			slot.optional("p2", line("p2", ["IO.println(dayTwo);", slot.optional("o2", output("1970-01-02T00:00:00Z"))])),
		),
		flow: [
			on("package").focus("imp").cursor("java.time"),
			on("timeline").focus("now"),
			on("runs").slots({ o1: "shown" }).focus("p1"),
			on("milliseconds").nth(1).slots({ epoch: "shown" }).focus("epoch").cursor("ofEpochMilli"),
			on("Skip").bright("86_400_000"),
			on("second").slots({ p2: "shown", o2: "shown" }).focus("p2"),
		],
	},
})

const duration = section("duration", {
	transcript: `
		Two instants let you measure how much time passed between them. That amount of time is a **Duration**.

		\`Duration.between\` takes a beginning and an end. Here we grab the moment before a slow download,
		and again once it's finished. Then we ask how many seconds that was.

		It works in the other direction too. Hand a duration to an instant's \`plus\` method,
		and you get a brand new instant, ninety minutes later.
	`,
	code: {
		animation: stack(
			line("imp", "import java.time.Duration;"),
			line("start", "var before = Instant.now();"),
			line("work", "downloadEverything();"),
			line("end", "var after = Instant.now();"),
			line("dur", "Duration took = Duration.between(before, after);"),
			slot.optional("p", line("p", ["IO.println(took.toSeconds());", slot.optional("o", output("150"))])),
			slot.optional("plus", line("plus", "var later = before.plus(Duration.ofMinutes(90));")),
		),
		flow: [
			on("measure").focus("start", "end"),
			on("amount").focus("dur").cursor("Duration", { nth: 2 }),
			on("beginning").bright("before, after"),
			on("download").focus("start", "work"),
			on("finished").focus("end"),
			on("seconds").slots({ p: "shown", o: "shown" }).focus("p"),
			on("direction").slots({ plus: "shown" }).focus("plus"),
			on("ninety").cursor("ofMinutes"),
		],
	},
})

const local = section("local-date-and-time", {
	transcript: `
		Often you don't care about an exact moment. You just want a day on the calendar, like a birthday.
		That's a **LocalDate**. It holds a year, a month and a day, and nothing about where in the world it applies.

		A **LocalTime** is the other half: the hour, minute and second on a clock face, with no day attached.

		Glue the two together and you get a **LocalDateTime**. Each of these also has a \`now\` method that reads your computer's clock.

		They're still local, though. Seven thirty in the morning in Paris is a different moment than seven thirty in Chicago.
	`,
	code: {
		animation: stack(
			line("d", "var party = LocalDate.of(2026, 7, 4);"),
			line("pd", ["IO.println(party);", slot.optional("o1", output("2026-07-04"))]),
			slot.optional("t", line("t", "var alarm = LocalTime.of(7, 30, 0);")),
			slot.optional("pt", line("pt", ["IO.println(alarm);", slot.optional("o2", output("07:30"))])),
			slot.optional("dt", line("dt", "var both = LocalDateTime.of(party, alarm);")),
			slot.optional("pdt", line("pdt", ["IO.println(both);", slot.optional("o3", output("2026-07-04T07:30"))])),
			slot.optional("now", line("now", "var today = LocalDate.now();")),
		),
		flow: [
			on("calendar").focus("d"),
			on("year").bright("2026, 7, 4").slots({ o1: "shown" }),
			on("half").slots({ t: "shown", pt: "shown", o2: "shown" }).focus("t", "pt"),
			on("Glue").slots({ dt: "shown", pdt: "shown", o3: "shown" }).focus("dt", "pdt"),
			on("reads").slots({ now: "shown" }).focus("now").cursor("now"),
			on("Paris").squiggle("2026-07-04T07:30", { substring: true }),
		],
	},
})

const zones = section("time-zones", {
	transcript: `
		The world is carved into **time zones**. When it's breakfast time in Boston, it's already late evening in Tokyo.

		Java names a zone with a \`ZoneId\`. Ask for the system default, and you get the zone your computer is set to.
		To pick a particular one, pass a name from the official time zone list, like Asia slash Tokyo.

		Pair a local date time with a zone and you get a **ZonedDateTime**. Now Java knows exactly which moment you mean.
		It can even convert that into an instant, which is always shown in UTC.
	`,
	code: {
		animation: stack(
			line("here", "var here = ZoneId.systemDefault();"),
			slot.optional("tokyo", line("tokyo", 'var tokyo = ZoneId.of("Asia/Tokyo");')),
			slot.optional("local", line("local", "var local = LocalDateTime.of(2026, 7, 4, 7, 30);")),
			slot.optional("zoned", line("zoned", "var zoned = ZonedDateTime.of(local, tokyo);")),
			slot.optional(
				"pz",
				line("pz", ["IO.println(zoned);", slot.optional("o1", output("2026-07-04T07:30+09:00[Asia/Tokyo]"))]),
			),
			slot.optional(
				"pi",
				line("pi", ["IO.println(zoned.toInstant());", slot.optional("o2", output("2026-07-03T22:30:00Z"))]),
			),
		),
		flow: [
			on("carved").focus("here"),
			on("default").cursor("systemDefault"),
			on("particular").slots({ tokyo: "shown" }).focus("tokyo"),
			on("slash").bright('"Asia/Tokyo"'),
			on("Pair").slots({ local: "shown", zoned: "shown" }).focus("local", "zoned"),
			on("exactly").slots({ pz: "shown", o1: "shown" }).focus("pz"),
			on("convert").slots({ pi: "shown", o2: "shown" }).focus("pi").cursor("toInstant"),
		],
	},
})

const offset = section("offset-date-time", {
	transcript: `
		Here's a catch. The rules for time zones change. Countries shift their clocks, or give up on daylight saving.
		So a zone name is a shaky thing to write into a file and trust for years.

		An **OffsetDateTime** records a fixed distance from UTC instead, like plus nine hours.
		Call \`toOffsetDateTime\` on a zoned date time to get one.

		When you need to save a date and time somewhere, this is a sensible default.
	`,
	code: {
		animation: stack(
			line("zoned", "var zoned = ZonedDateTime.of(local, tokyo);"),
			slot.optional("off", line("off", "OffsetDateTime fixed = zoned.toOffsetDateTime();")),
			slot.optional("p", line("p", ["IO.println(fixed);", slot.optional("o", output("2026-07-04T07:30+09:00"))])),
		),
		flow: [
			on("change").cursor("tokyo", { nth: 1 }),
			on("shaky").squiggle("tokyo", { nth: 1 }),
			on("fixed").slots({ off: "shown" }).focus("off"),
			on("nine").slots({ p: "shown", o: "shown" }).focus("p").bright("+09:00", { substring: true }),
			on("Call").cursor("toOffsetDateTime"),
			on("save").focus.all().sound("success"),
		],
	},
})

const date = section("date", {
	transcript: `
		One more class, older than everything else here: \`Date\`, from the \`java.util\` package.
		Before java dot time existed, it was all Java had. It stands for an instant, but it comes with a lot of strange baggage.
		Think of it as haunted.

		You'll still run into it in older code. When someone hands you a Date, turn it into an instant right away with \`toInstant\`.
		And when old code insists on a Date, build one from an instant with \`Date.from\`.
	`,
	code: {
		animation: stack(
			line("imp", "import java.util.Date;"),
			line("old", "Date legacy = new Date();"),
			slot.optional("to", line("to", "Instant moment = legacy.toInstant();")),
			slot.optional("from", line("from", "Date again = Date.from(moment);")),
		),
		flow: [
			on("package").focus("imp"),
			on("haunted").focus("old").sound("spooky"),
			on("hands").slots({ to: "shown" }).focus("to").cursor("toInstant"),
			on("insists").slots({ from: "shown" }).focus("from").cursor("Date.from"),
		],
	},
})

export default chapter(
	"time",
	"Time",
	[
		group("time-moments", "Moments", [instant, duration]),
		group("time-calendar", "Dates, Clocks and Zones", [local, zones, offset]),
		group("time-legacy", "The Old Date", [date]),
	],
	{ description: "Instant, Duration, LocalDate, LocalTime, time zones, OffsetDateTime and Date", order: 53 },
)

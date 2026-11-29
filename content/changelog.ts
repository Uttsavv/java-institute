import { change, changelog, release } from "@/lib/changelog"

export default changelog([
	release("2026-11-29", [
		change("content", "Added **Floating Point Numbers**, **Characters**, **Strings** and **Standard Input**."),
	]),
	release("2026-11-29", [
		change(
			"content",
			"First chapters of the **Java Institute**, following the book [Modern Java](https://javabook.mccue.dev).",
		),
		change("feature", "Narration is generated with **Kokoro**, a free neural voice, with word-synced code animations."),
	]),
])

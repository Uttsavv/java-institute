import { RotatingAdjectivePair } from "@/components/chapters/RotatingAdjectives"
import { BOOK_URL } from "@/lib/site"

export function WelcomeBanner() {
	return (
		<div className="px-5 py-4 border-t border-[var(--border-subtle)] bg-white/[0.02]">
			<p className="text-sm text-white/70">
				<RotatingAdjectivePair /> Java lessons
			</p>
			<p className="text-xs text-white/40 mt-0.5">
				Following the free book{" "}
				<a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-white/70">
					Modern Java
				</a>{" "}
				by Ethan McCue. Progress is saved locally in your browser.
			</p>
		</div>
	)
}

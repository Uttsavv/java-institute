import type { SinceInfo } from "@/lib/tooling/types"

/** "Since Java 16", or "Java 27 · preview" for a feature that is still a preview. */
export function sinceVersionLabel(since: Pick<SinceInfo, "version" | "status">): string {
	return since.status === "preview" ? `Java ${since.version} · preview` : `Since Java ${since.version}`
}

/** Full sentence for screen readers, e.g. "Text blocks: since Java 15. Preview in 13 and 14, final in 15." */
export function sinceDescription(since: SinceInfo): string {
	const version = sinceVersionLabel(since)
	const head = since.feature ? `${since.feature}: ${version.charAt(0).toLowerCase()}${version.slice(1)}` : version
	return since.note ? `${head}. ${since.note}` : head
}

/**
 * Small tag above a section's transcript naming the Java release that introduced its feature.
 * The optional feature name keeps its own casing (it is often code, like `IO.println`); the note
 * (e.g. "Preview in 14 and 15, final in 16") shows as a tooltip and is read by screen readers.
 */
export function SinceTag({ since }: { since: SinceInfo }) {
	const preview = since.status === "preview"
	return (
		<p className="mb-3 flex select-none font-mono text-[11px] leading-none text-white/45">
			<span
				className={`inline-flex flex-wrap items-center gap-x-1.5 gap-y-1 border px-1.5 py-1 ${
					preview ? "border-amber-400/30 text-amber-300/75" : "border-white/15"
				}`}
				title={since.note}
			>
				<span aria-hidden="true" className="contents">
					{since.feature && (
						<>
							<span className="text-white/60">{since.feature}</span>
							<span>·</span>
						</>
					)}
					<span className="uppercase tracking-[0.12em]">{sinceVersionLabel(since)}</span>
				</span>
				<span className="sr-only">{sinceDescription(since)}</span>
			</span>
		</p>
	)
}

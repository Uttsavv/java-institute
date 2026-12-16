import { SpeakerSimpleSlashIcon, WarningIcon } from "@phosphor-icons/react"
import type { SectionData } from "@/atoms/narration"

interface DebugSectionBadgeProps {
	chapter: string
	section: SectionData
}

const formatDuration = (secs: number) => {
	const mins = Math.floor(secs / 60)
	const s = Math.floor(secs % 60)
	return `${mins}:${s.toString().padStart(2, "0")}`
}

export function DebugSectionBadge({ chapter, section }: DebugSectionBadgeProps) {
	const duration = section.wordTimings.length > 0 ? section.wordTimings[section.wordTimings.length - 1].end : 0
	const timingsStatus = section._debug?.timingsStatus
	const isMissingAudio = timingsStatus === "none"
	const timingsMismatched = timingsStatus === "mismatched"

	return (
		<div className="px-8 py-1.5 flex items-center gap-2">
			{duration > 0 && <span className="text-[10px] font-mono text-fg-subtle">{formatDuration(duration)}</span>}

			<button
				type="button"
				onClick={() => {
					const filePath = `content/${chapter}/${section.id}.ts`
					fetch(`/__open-in-editor?file=${encodeURIComponent(filePath)}`)
				}}
				className="px-2 py-0.5 text-[10px] font-mono text-fg-subtle hover:text-fg bg-raised hover:bg-highlight border border-[var(--border-subtle)] hover:border-line cursor-pointer"
			>
				{section.id}
			</button>

			{isMissingAudio && (
				<div className="flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-medium text-fg-subtle">
					<SpeakerSimpleSlashIcon size={12} weight="fill" />
					Missing audio
				</div>
			)}

			{timingsMismatched && (
				<div className="flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-medium text-warning">
					<WarningIcon size={12} weight="fill" />
					Timings mismatched
				</div>
			)}
		</div>
	)
}

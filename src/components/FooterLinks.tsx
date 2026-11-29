import { CoffeeIcon, GitMergeIcon, HeartIcon } from "@phosphor-icons/react"
import { Link } from "@tanstack/react-router"
import React from "react"
import { useClickSound } from "@/hooks/useClickSound"
import { BOOK_REPO_URL, INSPIRED_BY_URL } from "@/lib/site"

interface FooterLinksProps {
	uppercase?: boolean
}

export const FooterLinks = React.memo(function FooterLinks({ uppercase = false }: FooterLinksProps) {
	const playClick = useClickSound()
	const changelogLabel = uppercase ? "CHANGELOG" : "Changelog"
	const bookLabel = uppercase ? "BOOK SOURCE" : "Book source"
	const creditLabel = uppercase ? "INSPIRED BY EFFECT INSTITUTE" : "Inspired by Effect Institute"

	return (
		<>
			<Link
				to="/changelog"
				onClick={playClick}
				aria-label="Changelog"
				className="flex items-center gap-1.5 px-3 sm:px-4 h-full text-xs text-white/50 hover:text-white hover:bg-white/6 uppercase tracking-wide cursor-default"
			>
				<GitMergeIcon size={14} weight="fill" className="text-white/30" />
				<span className="hidden sm:inline">{changelogLabel}</span>
			</Link>
			<a
				href={BOOK_REPO_URL}
				target="_blank"
				rel="noopener noreferrer"
				onClick={playClick}
				aria-label="Book source"
				className="flex items-center gap-1.5 px-3 sm:px-4 h-full text-xs text-white/50 hover:text-white hover:bg-white/6 uppercase tracking-wide cursor-default"
			>
				<CoffeeIcon size={14} weight="fill" className="text-white/30" />
				<span className="hidden sm:inline">{bookLabel}</span>
			</a>
			<a
				href={INSPIRED_BY_URL}
				target="_blank"
				rel="noopener noreferrer"
				onClick={playClick}
				aria-label="Inspired by Effect Institute"
				className="group flex items-center gap-1.5 px-3 sm:px-4 h-full text-xs text-white/50 hover:text-white hover:bg-white/6 uppercase tracking-wide cursor-default"
			>
				<HeartIcon size={12} weight="fill" className="text-white/30 group-hover:text-red-500" />
				<span className="hidden sm:inline">{creditLabel}</span>
			</a>
		</>
	)
})

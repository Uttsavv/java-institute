import { BookOpenIcon } from "@phosphor-icons/react"
import { useClickSound } from "@/hooks/useClickSound"
import { BOOK_URL } from "@/lib/site"
import { cn } from "@/lib/utils"

interface FooterEffectLinkProps {
	className?: string
}

/** Footer link to the book this course follows. */
export function FooterEffectLink({ className }: FooterEffectLinkProps) {
	const playClick = useClickSound()

	return (
		<a
			href={BOOK_URL}
			target="_blank"
			rel="noopener noreferrer"
			onClick={playClick}
			aria-label="The book: Modern Java"
			className={cn(
				"flex items-center gap-1.5 px-3 sm:px-4 h-full text-xs text-white/50 hover:text-white hover:bg-white/6 uppercase tracking-wide cursor-default",
				className,
			)}
		>
			<BookOpenIcon size={14} weight="fill" />
			<span className="hidden sm:inline">The book</span>
		</a>
	)
}

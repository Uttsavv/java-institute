import { GearSixIcon, GithubLogoIcon, KeyboardIcon } from "@phosphor-icons/react"
import { Link } from "@tanstack/react-router"
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useClickSound } from "@/hooks/useClickSound"
import { REPO_URL } from "@/lib/site"
import { NavBarLink } from "../NavBarLink"
import { NavBarRow } from "../NavBarRow"
import { NavDropdownContent } from "./NavDropdown"
import { AppearanceSections, ResetSection, SETTINGS_MENU_WIDTH } from "./SettingsItems"

export function IndexNavBar() {
	const playClick = useClickSound()

	return (
		<NavBarRow className="border-b border-[var(--border-subtle)]">
			<NavBarLink to="/">Java Institute</NavBarLink>
			<div className="flex items-center h-full border-l border-[var(--border-subtle)]">
				<DropdownMenu modal={false}>
					<DropdownMenuTrigger asChild>
						<button
							type="button"
							onClick={playClick}
							aria-label="Settings"
							className="flex items-center gap-1.5 px-3 h-full border-r border-[var(--border-subtle)] text-xs text-fg-subtle hover:text-fg hover:bg-raised uppercase tracking-wide cursor-default data-[state=open]:text-fg data-[state=open]:bg-raised"
						>
							<GearSixIcon size={14} weight="fill" />
							<span className="hidden sm:inline">Settings</span>
						</button>
					</DropdownMenuTrigger>
					<NavDropdownContent align="end" sideOffset={0} className={SETTINGS_MENU_WIDTH}>
						<AppearanceSections first />
						<ResetSection />
					</NavDropdownContent>
				</DropdownMenu>
				<Link
					to="/hotkeys"
					onClick={playClick}
					aria-label="Keyboard shortcuts"
					className="flex items-center gap-1.5 px-3 h-full text-xs text-fg-subtle hover:text-fg hover:bg-raised uppercase tracking-wide"
				>
					<KeyboardIcon size={14} weight="fill" />
					<span className="hidden sm:inline">Hotkeys</span>
				</Link>
				<a
					href={REPO_URL}
					target="_blank"
					rel="noopener noreferrer"
					onClick={playClick}
					aria-label="GitHub repository"
					className="flex items-center gap-1.5 px-3 h-full border-l border-[var(--border-subtle)] text-xs text-fg-subtle hover:text-fg hover:bg-raised uppercase tracking-wide"
				>
					<GithubLogoIcon size={14} weight="fill" />
					<span className="hidden sm:inline">GitHub</span>
				</a>
			</div>
		</NavBarRow>
	)
}

import type { ComponentPropsWithoutRef } from "react"
import { DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

type DropdownMenuContentProps = ComponentPropsWithoutRef<typeof DropdownMenuContent>
type DropdownMenuItemProps = ComponentPropsWithoutRef<typeof DropdownMenuItem>

export function NavDropdownContent({ className, ...props }: DropdownMenuContentProps) {
	return (
		<DropdownMenuContent
			{...props}
			className={cn(
				"bg-surface border border-line-strong shadow-[0_12px_32px_rgba(0,0,0,0.35)] p-0 rounded-none",
				className,
			)}
		/>
	)
}

export function NavDropdownItem({ className, ...props }: DropdownMenuItemProps) {
	return (
		<DropdownMenuItem
			{...props}
			className={cn("px-3 py-2 text-sm text-fg-muted hover:text-fg flex items-center gap-2", className)}
		/>
	)
}

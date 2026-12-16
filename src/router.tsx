import { createRouter, type ErrorComponentProps, Link, type RouterHistory } from "@tanstack/react-router"

// Import the generated route tree
import { routeTree } from "./routeTree.gen"

function DefaultErrorComponent({ error, reset }: ErrorComponentProps) {
	const message = error instanceof Error ? error.message : "An unexpected error occurred."

	return (
		<div className="min-h-dvh bg-canvas text-[var(--color-text)] flex items-center justify-center p-6">
			<div className="max-w-md w-full border border-[var(--border-subtle)] bg-surface">
				<div className="px-5 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between">
					<span className="text-xs uppercase tracking-[0.3em] text-danger/80">Error</span>
					<span className="text-xs text-fg-faint">Something went wrong</span>
				</div>
				<div className="p-5 space-y-4">
					<p className="text-sm text-fg-muted leading-relaxed break-words">{message}</p>
					<div className="flex items-center gap-3">
						<button
							type="button"
							onClick={reset}
							className="inline-flex items-center gap-2 px-3 py-1.5 text-xs uppercase tracking-wide bg-primary text-primary-fg font-medium hover:bg-primary/90"
						>
							Try again
						</button>
						<Link
							to="/"
							className="inline-flex items-center gap-2 px-3 py-1.5 text-xs uppercase tracking-wide border border-[var(--border-subtle)] text-fg-muted hover:text-fg hover:bg-raised hover:border-line"
						>
							Back to home
						</Link>
					</div>
				</div>
			</div>
		</div>
	)
}

export function DefaultNotFoundComponent() {
	return (
		<div className="min-h-dvh bg-canvas text-[var(--color-text)] flex items-center justify-center p-6">
			<div className="max-w-md w-full border border-[var(--border-subtle)] bg-surface">
				<div className="px-5 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between">
					<span className="text-xs uppercase tracking-[0.3em] text-fg-subtle">404</span>
					<span className="text-xs text-fg-faint">Not Found</span>
				</div>
				<div className="p-5 space-y-4">
					<p className="text-sm text-fg-muted leading-relaxed">
						The page you requested doesn&apos;t exist or has been moved.
					</p>
					<Link
						to="/"
						className="inline-flex items-center gap-2 px-3 py-1.5 text-xs uppercase tracking-wide border border-[var(--border-subtle)] text-fg-muted hover:text-fg hover:bg-raised hover:border-line"
					>
						Back to home
					</Link>
				</div>
			</div>
		</div>
	)
}

// Create a new router instance
export const getRouter = (options?: { history?: RouterHistory }) => {
	const router = createRouter({
		routeTree,
		...(options?.history ? { history: options.history } : {}),
		scrollRestoration: true,
		defaultPreloadStaleTime: 0,
		defaultErrorComponent: DefaultErrorComponent,
		defaultNotFoundComponent: DefaultNotFoundComponent,
	})

	return router
}

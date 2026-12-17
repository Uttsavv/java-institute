/** Entry for the static preview build (vite.spa.config.ts). Routes live in memory: the host page owns the URL. */
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { applyAppearance } from "./lib/theme"
import { getRouter } from "./router"

/**
 * Hosts cap how many files a page may have, so the build packs every content JSON file into one
 * bundle (scripts/bundle-spa-content.ts). Requests for those files are answered from the bundle.
 */
const installContentBundle = async () => {
	const response = await fetch("./content/bundle.json").catch(() => undefined)
	if (!response?.ok) return
	const bundle: Record<string, unknown> = await response.json()
	const base = new URL("./", window.location.href).href
	const originalFetch = window.fetch.bind(window)
	window.fetch = (input, init) => {
		const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url
		const path = new URL(url, window.location.href).href.replace(base, "").split("?")[0] ?? ""
		if (path in bundle) {
			return Promise.resolve(
				new Response(JSON.stringify(bundle[path]), { headers: { "Content-Type": "application/json" } }),
			)
		}
		return originalFetch(input, init)
	}
}

applyAppearance()

const start = async () => {
	await installContentBundle()
	const router = getRouter({ history: createMemoryHistory({ initialEntries: ["/"] }) })
	const root = document.getElementById("root")
	if (root) {
		createRoot(root).render(
			<StrictMode>
				<RouterProvider router={router} />
			</StrictMode>,
		)
	}
}

void start()

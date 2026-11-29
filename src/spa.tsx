/** Entry for the static preview build (vite.spa.config.ts). Routes live in memory: the host page owns the URL. */
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { getRouter } from "./router"

const router = getRouter({ history: createMemoryHistory({ initialEntries: ["/"] }) })

const root = document.getElementById("root")
if (root) {
	createRoot(root).render(
		<StrictMode>
			<RouterProvider router={router} />
		</StrictMode>,
	)
}

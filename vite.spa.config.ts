/**
 * Static build: a client-only single-page app with relative URLs, for hosting the course
 * as plain files. Output goes to dist-spa/.
 *
 * - `bun run build:spa` (Vercel, any static host that serves it at / and rewrites unknown paths to
 *   index.html, see vercel.json): narration streams from its plain URL and lesson URLs are real.
 * - `bun run build:artifact` sets VITE_BLOB_AUDIO=1: narration is fetched and played from blob: URLs,
 *   for sandboxed hosts (the Claude artifact host) whose content policy only allows blob: media.
 */
import { readFileSync } from "node:fs"
import path from "node:path"
import tailwindcss from "@tailwindcss/vite"
import viteReact from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

/** Inline the web font as a data URI: the preview host only allows fonts from data: URIs. */
function inlineFont(): Plugin {
	const font = readFileSync(path.join(process.cwd(), "public/fonts/CommitMono-Variable.woff2")).toString("base64")
	return {
		name: "inline-font",
		enforce: "pre",
		transform(code, id) {
			if (!id.endsWith(".css")) return
			return code.replace("url('/fonts/CommitMono-Variable.woff2')", `url(data:font/woff2;base64,${font})`)
		},
	}
}

const isArtifact = ["1", "true"].includes(process.env.VITE_BLOB_AUDIO ?? "")

/** Resolve relative URLs from the site root, so they also work on /chapters/<id>. */
function rootBase(): Plugin {
	return {
		name: "root-base",
		transformIndexHtml: () => [{ tag: "base", attrs: { href: "/" }, injectTo: "head-prepend" }],
	}
}

export default defineConfig({
	base: "./",
	define: {
		"import.meta.env.VITE_SPA": "true",
		"import.meta.env.VITE_BLOB_AUDIO": JSON.stringify(isArtifact),
	},
	resolve: { tsconfigPaths: true },
	plugins: [inlineFont(), tailwindcss(), viteReact(), ...(isArtifact ? [] : [rootBase()])],
	build: {
		outDir: "dist-spa",
		emptyOutDir: true,
		assetsInlineLimit: 0,
		rollupOptions: { output: { inlineDynamicImports: true } },
	},
})

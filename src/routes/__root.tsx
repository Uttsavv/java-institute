import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router"
import { useAudioUnlock } from "@/hooks/useAudioUnlock"
import { DefaultNotFoundComponent } from "../router"

import "../styles.css"

const criticalCss = `html,body{background:#000000;margin:0;color:#f1efe8}`

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				name: "theme-color",
				content: "#000000",
			},
			{
				title: "java.institute",
			},
			{
				name: "description",
				content: "Voice-narrated, semi-interactive lessons for learning modern Java.",
			},
			{
				property: "og:title",
				content: "java.institute",
			},
			{
				property: "og:description",
				content: "Voice-narrated, semi-interactive lessons for learning modern Java.",
			},
			{
				property: "og:url",
				content: "https://java.institute",
			},
			{
				property: "og:site_name",
				content: "java.institute",
			},
			{
				property: "og:locale",
				content: "en_US",
			},
			{
				property: "og:image",
				content: "https://java.institute/og/home.png",
			},
			{
				property: "og:image:width",
				content: "1200",
			},
			{
				property: "og:image:height",
				content: "630",
			},
			{
				property: "og:image:alt",
				content: "java.institute - Interactive Java Lessons",
			},
			{
				property: "og:image:type",
				content: "image/png",
			},
			{
				property: "og:type",
				content: "website",
			},
			{
				name: "twitter:card",
				content: "summary_large_image",
			},
			{
				name: "twitter:site",
				content: "",
			},
			{
				name: "twitter:title",
				content: "java.institute",
			},
			{
				name: "twitter:description",
				content: "Voice-narrated, semi-interactive lessons for learning modern Java.",
			},
			{
				name: "twitter:image",
				content: "https://java.institute/og/home.png",
			},
			{
				name: "twitter:url",
				content: "https://java.institute",
			},
		],
		links: [
			{
				rel: "icon",
				href: "/favicon.ico",
				sizes: "any",
			},
			{
				rel: "icon",
				type: "image/png",
				sizes: "32x32",
				href: "/favicon-32x32.png",
			},
			{
				rel: "icon",
				type: "image/png",
				sizes: "16x16",
				href: "/favicon-16x16.png",
			},
			{
				rel: "apple-touch-icon",
				sizes: "180x180",
				href: "/apple-touch-icon.png",
			},
			{
				rel: "manifest",
				href: "/site.webmanifest",
			},
			{
				rel: "preload",
				as: "font",
				type: "font/woff2",
				href: "/fonts/CommitMono-Variable.woff2",
				crossOrigin: "anonymous",
			},
		],
	}),

	...(import.meta.env.VITE_SPA ? { component: SpaRoot } : { shellComponent: RootDocument }),
	notFoundComponent: DefaultNotFoundComponent,
})

function RootDocument({ children }: { children: React.ReactNode }) {
	useAudioUnlock()

	return (
		<html lang="en" style={{ backgroundColor: "#000000" }} suppressHydrationWarning>
			<head>
				<style dangerouslySetInnerHTML={{ __html: criticalCss }} suppressHydrationWarning />
				<HeadContent />
			</head>
			<body style={{ backgroundColor: "#000000", color: "#f1efe8" }} suppressHydrationWarning>
				{children}
				<Scripts />
			</body>
		</html>
	)
}

/** Root for the static preview build: index.html already provides the document. */
function SpaRoot() {
	useAudioUnlock()
	return <Outlet />
}

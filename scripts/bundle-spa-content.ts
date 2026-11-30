/**
 * Packs every JSON file under dist-spa/content into dist-spa/content/bundle.json and deletes the
 * originals (and the authoring-only *.timings.json files), so the static build stays under host file limits.
 * src/spa.tsx serves the bundled files back to fetch.
 */
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs"
import { join, relative } from "node:path"

const root = "dist-spa"
const bundle: Record<string, unknown> = {}
const walk = (dir: string) => {
	for (const name of readdirSync(dir)) {
		const path = join(dir, name)
		if (statSync(path).isDirectory()) walk(path)
		else if (name.endsWith(".timings.json")) rmSync(path)
		else if (name.endsWith(".json")) {
			bundle[relative(root, path)] = JSON.parse(readFileSync(path, "utf8"))
			rmSync(path)
		}
	}
}
walk(join(root, "content"))
writeFileSync(join(root, "content", "bundle.json"), JSON.stringify(bundle))
console.log(`Bundled ${Object.keys(bundle).length} content files`)

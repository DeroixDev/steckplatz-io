/**
 * Rendert alle Szenen aus src/illustrations als SVG nach
 * public/illustrationen und schreibt die Maße ins Manifest.
 *
 *   pnpm illustrationen            alle
 *   pnpm illustrationen kaufen-    nur Szenen, deren Name so beginnt
 */
import fs from "fs"
import path from "path"

import { ARTICLES, categoryScene, GUIDE } from "../src/data/guide"
import { renderScene } from "../src/illustrations/engine"
import { SCENES } from "../src/illustrations/scenes"

const OUT = path.join(process.cwd(), "public/illustrationen")
const MANIFEST = path.join(process.cwd(), "src/illustrations/manifest.json")
const prefix = process.argv[2] ?? ""

fs.mkdirSync(OUT, { recursive: true })
const manifest: Record<string, [number, number]> = {}
let count = 0

for (const [name, build] of Object.entries(SCENES)) {
  const scene = build()
  manifest[name] = scene.size
  if (!name.startsWith(prefix)) continue
  fs.writeFileSync(path.join(OUT, `${name}.svg`), renderScene(scene))
  count++
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n")
const missing = [
  ...ARTICLES.map(({ scene }) => scene),
  ...GUIDE.flatMap(({ categories }) =>
    categories.map(({ slug }) => categoryScene(slug))
  ),
].filter((name) => !(name in manifest))
if (missing.length) {
  console.error(`Banner fehlt in src/illustrations/banners.ts: ${missing}`)
  process.exitCode = 1
}
console.log(`${count} Illustrationen geschrieben`)

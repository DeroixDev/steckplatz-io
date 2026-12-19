/**
 * Legt für jeden Artikel aus src/data/guide.ts, der noch keine Datei hat, ein
 * Markdown-Gerüst an. Vorhandene Dateien werden nie angefasst.
 *
 *   pnpm artikel
 */
import fs from "fs"
import path from "path"

import { BUILD_STEPS } from "../src/data/build-steps"
import { ARTICLES } from "../src/data/guide"
import { slugify } from "../src/lib/utils/string"

let created = 0
for (const { href, title, description, outline } of ARTICLES) {
  const file = path.join(process.cwd(), "public/content", href, "index.md")
  if (fs.existsSync(file)) continue

  const sections = outline
    .map((item) => `## ${item} {#${slugify(item)}}\n\n_Text folgt._\n`)
    .join("\n")

  // Passende Bilder aus der Bauanleitung gleich mitgeben
  const images = BUILD_STEPS.filter((step) => step.href === href)
    .map(({ id }) => `<BuildStep id="${id}" />\n\n`)
    .join("")

  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(
    file,
    `---
title: ${JSON.stringify(title)}
description: ${JSON.stringify(description)}
incomplete: true
---

${images}${sections}`
  )
  created++
}
console.log(
  `${created} neue Artikelgerüste, ${ARTICLES.length} Artikel insgesamt`
)

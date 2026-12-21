/**
 * Prüft vor dem Hochladen auf die eigene Domain, ob Impressum und
 * Datenschutzerklärung fertig sind. Bricht mit Fehler ab, solange dort
 * Platzhalter wie [Vorname Nachname] oder ein Entwurfsvermerk stehen.
 *
 *   NEXT_PUBLIC_SITE_URL=https://steckplatz.de pnpm pruefen
 *
 * Für localhost und die Vorschau auf github.io gilt die Sperre nicht.
 */
import { readFileSync } from "node:fs"
import { join } from "node:path"

const url = process.env.NEXT_PUBLIC_SITE_URL ?? ""
const vorschau =
  !url || url.startsWith("http://localhost") || /\.github\.io(\/|$)/.test(url)

const DATEIEN = ["impressum", "datenschutz"].map((name) =>
  join("public/content", name, "index.md")
)
const MUSTER: [RegExp, string][] = [
  [/\[[A-ZÄÖÜ][^\]\n]*\](?!\()/, "Platzhalter in eckigen Klammern"],
  [/Entwurf/, "Entwurfsvermerk"],
  [/Vor der Veröffentlichung ausfüllen/i, "Hinweis zum Ausfüllen"],
]

const fehler: string[] = []
for (const datei of DATEIEN) {
  const zeilen = readFileSync(datei, "utf8").split("\n")
  zeilen.forEach((zeile, i) => {
    for (const [muster, was] of MUSTER)
      if (muster.test(zeile))
        fehler.push(`${datei}:${i + 1} ${was}: ${zeile.trim()}`)
  })
}

if (!fehler.length) {
  console.log("Rechtstexte ohne Platzhalter.")
} else if (vorschau) {
  console.log(
    `Rechtstexte noch unfertig (${fehler.length} Stellen), für ${url || "die Vorschau"} erlaubt.`
  )
} else {
  console.error(`Nicht hochladen: Rechtstexte sind unfertig für ${url}\n`)
  for (const zeile of fehler) console.error(`  ${zeile}`)
  process.exit(1)
}

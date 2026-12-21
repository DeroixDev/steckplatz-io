/**
 * Misst, wie viel Skript eine Seite beim ersten Laden holt, unkomprimiert und
 * mit gzip komprimiert (Stufe 6, wie ein üblicher Webserver). Nachgeladene
 * Teile, die erst bei einer Eingabe kommen, zählen nicht mit.
 *
 *   pnpm build && pnpm gewicht
 *   pnpm gewicht /kaufen/ /planer/     nur diese Seiten
 *
 * Braucht Playwright mit Chromium (siehe README, Abschnitt Prüfungen). Endet
 * mit Fehler, wenn eine Seite über ihrer Grenze aus dem Gutachten liegt.
 */
import { gzipSync } from "node:zlib"

import { starteBrowser } from "./lib/browser"
import { starteServer } from "./lib/server"

/** Seite und Grenze in KB komprimiert, `null` heißt nur messen */
const SEITEN: [string, number | null][] = [
  ["/", 330],
  ["/fehlerfinder/", 220],
  ["/grundlagen/einstieg/was-steckt-im-pc/", 300],
  ["/grundlagen/komponenten/netzteil/", 300],
  ["/kaufen/kaufberatung/ram-kaufen/", 300],
  ["/fehler/startprobleme/kein-bild/", 300],
  ["/kaufen/beispiel-builds/gaming-wqhd/", 300],
  ["/grundlagen/", null],
  ["/preise/", null],
  ["/planer/", null],
  ["/bauanleitung/", null],
  ["/3d-pc/", null],
]

const kb = (bytes: number) => `${Math.round(bytes / 1024)} KB`

const main = async () => {
  const auswahl = process.argv.slice(2)
  const seiten = auswahl.length
    ? auswahl.map((pfad) => [pfad, null] as [string, number | null])
    : SEITEN
  const { basis, stop } = await starteServer()
  const browser = await starteBrowser()
  const zeilen: string[] = []
  let ueber = 0

  try {
    for (const [pfad, grenze] of seiten) {
      const seite = await browser.newPage({
        viewport: { width: 390, height: 844 },
      })
      const skripte = new Map<string, Promise<Buffer | null>>()
      seite.on("response", (antwort) => {
        if (antwort.request().resourceType() !== "script") return
        skripte.set(
          antwort.url(),
          antwort.body().catch(() => null)
        )
      })
      await seite.goto(basis + pfad, { waitUntil: "networkidle" })
      await seite.waitForTimeout(500)
      let roh = 0
      let gz = 0
      for (const inhalt of await Promise.all(skripte.values())) {
        if (!inhalt) continue
        roh += inhalt.length
        gz += gzipSync(inhalt, { level: 6 }).length
      }
      await seite.close()
      const zuViel = grenze !== null && gz > grenze * 1024
      if (zuViel) ueber++
      zeilen.push(
        [
          pfad.padEnd(44),
          String(skripte.size).padStart(4),
          kb(roh).padStart(9),
          kb(gz).padStart(9),
          grenze === null
            ? ""
            : `${zuViel ? "ÜBER" : "ok"} (Grenze ${grenze} KB)`,
        ].join("  ")
      )
    }
  } finally {
    await browser.close()
    stop()
  }

  console.log(
    `${"Seite".padEnd(44)}  ${"Anz.".padStart(4)}  ${"roh".padStart(9)}  ${"gzip".padStart(9)}`
  )
  for (const zeile of zeilen) console.log(zeile)
  if (ueber) {
    console.error(`\n${ueber} Seite(n) über der Grenze.`)
    process.exit(1)
  }
}

main().catch((fehler) => {
  console.error(fehler)
  process.exit(1)
})

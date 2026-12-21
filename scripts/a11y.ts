/**
 * Barrierefreiheit mit axe-core: WCAG 2 A und AA auf den 15 Seiten aus dem
 * Gutachten, bei 390 und 1280 px, im hellen und dunklen Design.
 *
 *   pnpm build && pnpm a11y
 *   pnpm a11y /planer/ /3d-pc/        nur diese Seiten
 *
 * Braucht Playwright mit Chromium und axe-core, beide nicht in package.json
 * (siehe README, Abschnitt Prüfungen). Endet mit Fehler bei jedem Verstoß.
 */
import { existsSync } from "node:fs"
import { dirname, join } from "node:path"

import { starteBrowser } from "./lib/browser"
import { starteServer } from "./lib/server"

const SEITEN = [
  "/",
  "/grundlagen/",
  "/kaufen/",
  "/bauen/",
  "/fehler/",
  "/grundlagen/einstieg/",
  "/grundlagen/komponenten/prozessor/",
  "/kaufen/beispiel-builds/gaming-wqhd/",
  "/artikel/",
  "/quiz/",
  "/planer/",
  "/3d-pc/",
  "/bauanleitung/",
  "/fehlerfinder/",
  "/preise/",
]
const BREITEN = [390, 1280]
const DESIGNS = ["light", "dark"] as const

type Verstoss = {
  id: string
  impact: string | null
  help: string
  nodes: { target: string[] }[]
}

/** axe.min.js aus der Installation oder aus AXE_PFAD */
const axePfad = () => {
  if (process.env.AXE_PFAD) return process.env.AXE_PFAD
  try {
    return join(dirname(require.resolve("axe-core")), "axe.min.js")
  } catch {
    const lokal = "/tmp/axe/node_modules/axe-core/axe.min.js"
    if (existsSync(lokal)) return lokal
    throw new Error("axe-core fehlt, siehe README, Abschnitt Prüfungen")
  }
}

const main = async () => {
  const auswahl = process.argv.slice(2)
  const seiten = auswahl.length ? auswahl : SEITEN
  const axe = axePfad()
  const { basis, stop } = await starteServer()
  const browser = await starteBrowser()
  let gesamt = 0

  try {
    for (const pfad of seiten)
      for (const breite of BREITEN)
        for (const design of DESIGNS) {
          const seite = await browser.newPage({
            viewport: { width: breite, height: 900 },
            colorScheme: design,
          })
          await seite.goto(basis + pfad, { waitUntil: "networkidle" })
          await seite.waitForTimeout(300)
          await seite.addScriptTag({ path: axe })
          const verstoesse = await seite.evaluate<Verstoss[]>(
            `axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] } }).then((r) => r.violations.map(({ id, impact, help, nodes }) => ({ id, impact, help, nodes: nodes.map(({ target }) => ({ target })) })))`
          )
          await seite.close()
          const stellen = verstoesse.reduce((n, v) => n + v.nodes.length, 0)
          gesamt += stellen
          const kopf = `${pfad} ${breite} px ${design === "light" ? "hell" : "dunkel"}`
          if (!stellen) {
            console.log(`ok     ${kopf}`)
            continue
          }
          console.log(`FEHLER ${kopf}: ${stellen} Stellen`)
          for (const { id, impact, help, nodes } of verstoesse)
            console.log(
              `         ${id} (${impact}): ${help}\n           ${nodes
                .slice(0, 3)
                .map(({ target }) => target.join(" "))
                .join("\n           ")}`
            )
        }
  } finally {
    await browser.close()
    stop()
  }

  if (gesamt) {
    console.error(`\naxe meldet ${gesamt} Stellen.`)
    process.exit(1)
  }
  console.log("\naxe meldet keine Verstöße gegen WCAG 2 A und AA.")
}

main().catch((fehler) => {
  console.error(fehler)
  process.exit(1)
})

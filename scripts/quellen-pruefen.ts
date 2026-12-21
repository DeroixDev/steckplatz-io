/**
 * Prüft, ob die Quellen der Artikel und der Preisseite noch erreichbar sind.
 * Läuft wöchentlich auf GitHub (.github/workflows/quellen.yml), weil dort das
 * Netz offen ist. Lokal: npx tsx scripts/quellen-pruefen.ts
 *
 * Bricht nicht ab: Manche Seiten sperren Bots auch, wenn sie erreichbar sind.
 * Das Ergebnis steht in der Zusammenfassung des Laufs.
 */
import { appendFileSync, readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"

const dateien = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const pfad = join(dir, name)
    return statSync(pfad).isDirectory()
      ? dateien(pfad)
      : name.endsWith(".md")
        ? [pfad]
        : []
  })

const adressen = new Map<string, string[]>()
const merken = (url: string, wo: string) =>
  adressen.set(url, [...(adressen.get(url) ?? []), wo])

for (const datei of dateien("public/content")) {
  const text = readFileSync(datei, "utf8")
  const kopf = text.split(/^---$/m)[1] ?? ""
  for (const [, url] of kopf.matchAll(/url:\s*"?(https?:\/\/[^"\s]+)"?/g))
    merken(url, datei.replace("public/content/", "").replace("/index.md", ""))
}
for (const [, url] of readFileSync("src/data/prices.ts", "utf8").matchAll(
  /"(https?:\/\/[^"]+)"/g
))
  merken(url, "src/data/prices.ts")

const pruefen = async (url: string) => {
  const versuch = async (method: "HEAD" | "GET") => {
    const antwort = await fetch(url, {
      method,
      redirect: "follow",
      signal: AbortSignal.timeout(20000),
      headers: {
        "user-agent":
          "Mozilla/5.0 (compatible; Steckplatz-Quellenpruefung; +https://github.com/DeroixDev/steckplatz-io)",
      },
    })
    return antwort.status
  }
  try {
    const status = await versuch("HEAD")
    // Manche Server können kein HEAD, dann zählt GET
    return status >= 400 ? await versuch("GET") : status
  } catch (fehler) {
    return (fehler as Error).name === "TimeoutError"
      ? "Zeitüberschreitung"
      : "keine Verbindung"
  }
}

const main = async () => {
  const liste = [...adressen.keys()]
  const ergebnisse: [string, number | string][] = []
  // Höchstens acht gleichzeitig, um niemanden zu überlasten
  for (let i = 0; i < liste.length; i += 8) {
    const teil = liste.slice(i, i + 8)
    const status = await Promise.all(teil.map(pruefen))
    teil.forEach((url, k) => ergebnisse.push([url, status[k]]))
  }
  const kaputt = ergebnisse.filter(
    ([, status]) => typeof status !== "number" || status >= 400
  )
  const zeilen = [
    `## Quellen: ${ergebnisse.length - kaputt.length} von ${ergebnisse.length} erreichbar`,
    "",
    ...(kaputt.length
      ? [
          "| Status | Adresse | Verwendet in |",
          "|---|---|---|",
          ...kaputt.map(
            ([url, status]) =>
              `| ${status} | ${url} | ${adressen.get(url)!.join(", ")} |`
          ),
          "",
          "403 und 429 heißen oft nur, dass die Seite Bots sperrt. Im Browser gegenprüfen.",
        ]
      : ["Alle Adressen antworten."]),
  ]
  console.log(zeilen.join("\n"))
  if (process.env.GITHUB_STEP_SUMMARY)
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, zeilen.join("\n") + "\n")
}

main()

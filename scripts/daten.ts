/**
 * Setzt `published` in den Artikeln einmalig aus der Git-Geschichte.
 *
 *   pnpm daten             schreibt fehlende Felder
 *   pnpm daten --trocken   zeigt nur, was sich ändern würde
 *
 * Regel für published: der Tag des ersten Commits, in dem die Datei als
 * fertige Fassung vorliegt, auch unter einem früheren Namen (git log --follow).
 * Gerüste mit `incomplete: true` und "Text folgt" zählen nicht als Fassung.
 * War die Datei nie fertig, gilt der Tag, an dem sie angelegt wurde. Kein
 * Datum liegt vor dem ersten Commit dieses Projekts, Geschichte aus der
 * Vorlage zählt also nicht.
 *
 * Was das Skript ändert:
 * - `published:` kommt direkt hinter die Zeile `title:`, nur wo es fehlt.
 *   Ein gesetztes published bleibt, das Skript ist beliebig oft lauffähig.
 * - `updated` wird nur angehoben, wenn es sonst vor published läge.
 *
 * Nebenbei meldet es Artikel, deren updated nach published liegt, obwohl sich
 * laut Git seitdem weder Titel, Beschreibung noch Text geändert haben. Die
 * Zeile updated bleibt dabei unberührt, das entscheidet ein Mensch.
 */
import matter from "gray-matter"
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import { join } from "node:path"

import {
  dateiIn,
  fassungen,
  git,
  hatGit,
  inhalt,
  isoTag,
  istGeruest,
} from "./lib/versionen"

const INHALT = "public/content"
/** Seiten ohne Artikeldatum: Rechtstexte, Über uns und News mit eigenem published */
const OHNE = ["impressum", "datenschutz", "ueber", "news"].map((name) =>
  join(INHALT, name)
)
const trocken = process.argv.includes("--trocken")

if (!hatGit()) {
  console.log("Kein Git gefunden, published lässt sich nicht bestimmen.")
  process.exit(0)
}

/** Erster Commit des Projekts, früher kann nichts veröffentlicht sein */
const ANFANG = (git("log", "--max-parents=0", "--format=%as") ?? "")
  .trim()
  .split("\n")
  .sort()[0]

const dateien = (ordner: string): string[] =>
  readdirSync(ordner).flatMap((name) => {
    const pfad = join(ordner, name)
    if (OHNE.includes(pfad)) return []
    if (statSync(pfad).isDirectory()) return dateien(pfad)
    return name === "index.md" ? [pfad] : []
  })

/** published und Tag der letzten inhaltlichen Änderung laut Git */
const ausGit = (datei: string) => {
  const liste = fassungen(datei)
  if (!liste.length) return null
  let published = ""
  let geaendert = ""
  let vorher: string | null = null
  for (const { commit, datum, pfad } of liste) {
    const roh = dateiIn(commit, pfad)
    if (roh === null) continue
    if (!published && !istGeruest(roh)) {
      published = datum
      geaendert = datum
    } else if (published && vorher !== null && inhalt(roh) !== vorher) {
      geaendert = datum
    }
    vorher = inhalt(roh)
  }
  if (!published) published = liste[0].datum
  if (published < ANFANG) published = ANFANG
  return { published, geaendert: geaendert || published }
}

/** Ändert die Kopfzeilen als Text, damit Reihenfolge und Format bleiben */
const setzeKopf = (roh: string, published: string, updated?: string) => {
  const ende = roh.indexOf("\n---", 3)
  let kopf = roh.slice(0, ende)
  const rest = roh.slice(ende)
  if (!/^published:/m.test(kopf))
    kopf = kopf.replace(/^(title:.*)$/m, `$1\npublished: ${published}`)
  if (updated) kopf = kopf.replace(/^updated:.*$/m, `updated: ${updated}`)
  return kopf + rest
}

const verteilung: Record<string, number> = {}
const angehoben: string[] = []
const ohneAenderung: string[] = []
let neu = 0

for (const datei of dateien(INHALT)) {
  const roh = readFileSync(datei, "utf8")
  const { data } = matter(roh)
  const daten = ausGit(datei)
  if (!daten) {
    console.log(`${datei}: nicht in Git, übersprungen`)
    continue
  }
  const published = isoTag(data.published) || daten.published
  const updated = isoTag(data.updated)
  verteilung[published] = (verteilung[published] ?? 0) + 1

  const anheben = updated && updated < published ? published : undefined
  if (anheben) angehoben.push(`${datei}: updated ${updated} → ${published}`)
  if (
    !anheben &&
    updated > published &&
    daten.geaendert === published &&
    git("diff", "--quiet", "HEAD", "--", datei) !== null
  )
    ohneAenderung.push(`${datei}: updated ${updated}, published ${published}`)

  const neuRoh = setzeKopf(roh, published, anheben)
  if (neuRoh === roh) continue
  if (!isoTag(data.published)) neu++
  if (!trocken) writeFileSync(datei, neuRoh)
}

console.log(
  `${trocken ? "Würde setzen" : "Gesetzt"}: published in ${neu} Artikeln.`
)
for (const [tag, anzahl] of Object.entries(verteilung).sort())
  console.log(`  ${tag}: ${anzahl}`)
if (angehoben.length) {
  console.log(`\nupdated angehoben, weil es vor published lag:`)
  for (const zeile of angehoben) console.log(`  ${zeile}`)
}
if (ohneAenderung.length) {
  console.log(
    `\nupdated nach published, aber seitdem keine inhaltliche Änderung in Git:`
  )
  for (const zeile of ohneAenderung) console.log(`  ${zeile}`)
}

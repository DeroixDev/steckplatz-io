/**
 * Inhaltsprüfung vor dem Hochladen und in der Prüfung auf GitHub.
 *
 *   pnpm build && pnpm pruefen
 *   NEXT_PUBLIC_SITE_URL=https://steckplatz.de pnpm pruefen
 *
 * Fehler (Lauf scheitert):
 * - Platzhalter wie TODO, XXX oder [Platzhalter] in Artikeln und News
 * - Platzhalter und Entwurfsvermerke in Impressum und Datenschutz, außer für
 *   localhost, github.io und ohne Adresse (Vorschau)
 * - `related` und Links im Text, die auf keine Seite oder keinen Anker zeigen
 *   (braucht den Ordner out/, also erst bauen)
 * - `updated` in der Zukunft oder vor `published`, `pruefen_bis` kein Datum
 * - Messpunkte der Preisreihen in `src/data/prices.ts` ohne Datum je Quelle
 * - Teilelisten der Beispiel-Builds: Preis ohne Quelle, Summe auf der fertigen
 *   Seite ungleich der Addition, Teile, die im Planer einen offenen Punkt
 *   oder einen Fehler ergeben
 *
 * Hinweise (Lauf geht weiter, mit PRUEFEN_STRENG=1 werden sie zu Fehlern):
 * - Quellen von der Sperrliste unten
 * - Wörter in Titeln und Überschriften über 18 Zeichen ohne Trennstelle
 * - Prozentangaben neben einem Preis ohne Zeitraum im selben Satz
 * - Artikel ohne `published` (setzt `pnpm daten`), abgelaufenes `pruefen_bis`
 * - Messpunkte der Preisreihen ab 1. Januar 2027 mit nur einer Quelle, Quellen
 *   mehr als sieben Tage neben ihrem Messpunkt
 * - Artikel, deren Titel, Beschreibung oder Text im Arbeitsstand oder im
 *   letzten Commit geändert wurde, ohne dass `updated` mitgezogen ist
 *   (braucht Git, sonst übersprungen)
 */
import matter from "gray-matter"
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"

import { GPU_MEASUREMENTS } from "../src/data/prices"
import { checkBuild } from "../src/lib/build-check"
import {
  buildFromParts,
  type PlanParts,
  unknownParts,
} from "../src/lib/planer-link"

import { preisquellenPruefen } from "./lib/preisquellen"
import { git, hatGit, heuteBerlin, inhalt, isoTag } from "./lib/versionen"

/** Quellen ohne erkennbare Redaktion oder fachfremd, siehe Gutachten B01 */
export const GESPERRTE_QUELLEN = [
  "drohnen.de",
  "setupking",
  "gaming-insider",
  "gamingpcguru",
  "thelinuxlaptop",
]

const INHALT = "public/content"
const OUT = "out"
const streng = process.env.PRUEFEN_STRENG === "1"
const url = process.env.NEXT_PUBLIC_SITE_URL ?? ""
const vorschau =
  !url || url.startsWith("http://localhost") || /\.github\.io(\/|$)/.test(url)

const fehler: string[] = []
const hinweise: string[] = []

const dateien = (ordner: string): string[] =>
  readdirSync(ordner).flatMap((name) => {
    const pfad = join(ordner, name)
    if (statSync(pfad).isDirectory()) return dateien(pfad)
    return name === "index.md" ? [pfad] : []
  })

/** Zeilennummer zu einer Stelle im Text */
const zeileVon = (text: string, index: number) =>
  text.slice(0, index).split("\n").length

// ---------- Rechtstexte

const RECHT = ["impressum", "datenschutz"].map((name) =>
  join(INHALT, name, "index.md")
)
const RECHT_MUSTER: [RegExp, string][] = [
  [/\[[A-ZÄÖÜ][^\]\n]*\](?!\()/, "Platzhalter in eckigen Klammern"],
  [/Entwurf/, "Entwurfsvermerk"],
  [/Vor der Veröffentlichung ausfüllen/i, "Hinweis zum Ausfüllen"],
]
const recht: string[] = []
for (const datei of RECHT) {
  readFileSync(datei, "utf8")
    .split("\n")
    .forEach((zeile, i) => {
      for (const [muster, was] of RECHT_MUSTER)
        if (muster.test(zeile))
          recht.push(`${datei}:${i + 1} ${was}: ${zeile.trim()}`)
    })
}
if (recht.length && !vorschau) {
  fehler.push(`Rechtstexte sind unfertig für ${url}:`, ...recht)
} else if (recht.length) {
  console.log(
    `Rechtstexte noch unfertig (${recht.length} Stellen), für ${url || "die Vorschau"} erlaubt.`
  )
}

// ---------- Artikel und News

const PLATZHALTER: [RegExp, string][] = [
  [/\bTODO\b|\bFIXME\b|\bTBD\b/, "Merker TODO, FIXME oder TBD"],
  [/\bXXX\b|\?\?\?/, "Platzhalter XXX oder ???"],
  [/lorem ipsum/i, "Blindtext"],
  [
    /\[(Platzhalter|Link|Quelle|Zahl|Preis|Datum)[^\]]*\](?!\()/i,
    "Platzhalter in eckigen Klammern",
  ],
]

const MONATE =
  "Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember"
/** Ein Satz mit Preis und Prozentangabe braucht einen Zeitraum */
const ZEITRAUM = new RegExp(
  `\\b(20\\d\\d|${MONATE}|seit|Woche|Wochen|Monat|Monate|Monaten|Jahr|Jahres|Jahren|Quartal|Tag|Tagen|gestern|heute|zuletzt|vorher|zuvor|damals)\\b|\\d{1,2}\\.\\s?\\d{1,2}\\.`,
  "i"
)
const PROZENT = /\d\s?(%|Prozent)/
const PREIS = /€|\bEuro\b|\bPreis|\bkostet|\bteurer|\bbilliger|\bgünstiger/i

const heute = heuteBerlin()
/** Seiten ohne Artikeldatum */
const OHNE_DATUM = ["impressum", "datenschutz", "ueber", "news"].map(
  (name) => join(INHALT, name) + "/"
)
const links: { datei: string; zeile: number; ziel: string }[] = []

type Builds = {
  datei: string
  pfad: string
  zeilen: [string, string, string, number | null, string?][]
  preise: Record<string, [string, string, string]>
  plan?: PlanParts
}[]
const builds: Builds = []

/** Wandelt ein JS-Objekt aus dem Artikel in JSON: { gs: [...] } */
const alsJson = (text: string) =>
  JSON.parse(text.replace(/([{,]\s*)([A-Za-zÄÖÜäöü_][\w-]*)\s*:/g, '$1"$2":'))

/** Liest den Wert einer Eigenschaft `name={...}` bis zur passenden Klammer */
const eigenschaft = (text: string, name: string, ab: number) => {
  const start = text.indexOf(`${name}={`, ab)
  if (start < 0) return null
  let tiefe = 0
  let inText = false
  for (let i = start + name.length + 1; i < text.length; i++) {
    const zeichen = text[i]
    if (zeichen === '"' && text[i - 1] !== "\\") inText = !inText
    if (inText) continue
    if (zeichen === "{" || zeichen === "[") tiefe++
    if (zeichen === "}" || zeichen === "]") tiefe--
    if (tiefe === 0) return text.slice(start + name.length + 2, i)
  }
  return null
}

for (const datei of dateien(INHALT)) {
  const roh = readFileSync(datei, "utf8")
  const { data, content } = matter(roh)
  const pfad = datei.slice(INHALT.length).replace(/index\.md$/, "")
  const rechtstext = RECHT.includes(datei)

  // Platzhalter
  if (!rechtstext)
    roh.split("\n").forEach((zeile, i) => {
      for (const [muster, was] of PLATZHALTER)
        if (muster.test(zeile))
          fehler.push(`${datei}:${i + 1} ${was}: ${zeile.trim().slice(0, 100)}`)
    })

  // Datum
  const updated = isoTag(data.updated)
  const published = isoTag(data.published)
  const pruefenBis = isoTag(data.pruefen_bis)
  if (updated && updated > heute)
    fehler.push(`${datei}: updated ${updated} liegt in der Zukunft`)
  if (updated && published && updated < published)
    fehler.push(`${datei}: updated ${updated} liegt vor published ${published}`)
  if (!published && !OHNE_DATUM.some((ordner) => datei.startsWith(ordner)))
    hinweise.push(`${datei}: published fehlt, setzt pnpm daten`)
  if (data.pruefen_bis && !/^\d{4}-\d{2}-\d{2}$/.test(pruefenBis))
    fehler.push(`${datei}: pruefen_bis ist kein Datum`)
  else if (pruefenBis && pruefenBis < heute)
    hinweise.push(
      `${datei}: pruefen_bis ${pruefenBis} ist abgelaufen, Preise und Modelle prüfen`
    )

  // Gesperrte Quellen in Kopf und Text
  for (const quelle of GESPERRTE_QUELLEN) {
    const stelle = roh.indexOf(quelle)
    if (stelle >= 0)
      hinweise.push(
        `${datei}:${zeileVon(roh, stelle)} gesperrte Quelle ${quelle}`
      )
  }

  // Lange Wörter in Titel und Überschriften
  const titel = [
    String(data.title ?? ""),
    ...[...content.matchAll(/^#{2,4}\s+(.+?)(\s*\{#[^}]+\})?$/gm)].map(
      (treffer) => treffer[1]
    ),
  ]
  for (const zeile of titel)
    for (const wort of zeile.split(/[\s/]+/)) {
      const rein = wort.replace(/[^\p{L}\u00AD-]/gu, "")
      if (rein.length > 18 && !/[\u00AD-]/.test(rein))
        hinweise.push(
          `${datei}: Wort ohne Trennstelle im Titel: ${rein} (${rein.length} Zeichen)`
        )
    }

  // Prozent neben Preis ohne Zeitraum, Satz für Satz
  if (!rechtstext)
    for (const satz of content.split(/(?<=[.!?])\s+|\n{2,}/)) {
      if (PROZENT.test(satz) && PREIS.test(satz) && !ZEITRAUM.test(satz))
        hinweise.push(
          `${datei}: Prozent und Preis ohne Zeitraum: ${satz.trim().slice(0, 120)}`
        )
    }

  // Links sammeln
  const related: string[] = Array.isArray(data.related) ? data.related : []
  for (const ziel of related) links.push({ datei, zeile: 1, ziel })
  for (const treffer of content.matchAll(/\]\((\/[^)\s]*)\)/g))
    links.push({
      datei,
      zeile: zeileVon(roh, roh.indexOf(treffer[0])),
      ziel: treffer[1],
    })
  // Adressen in Bausteinen, etwa Decide oder Causes
  for (const treffer of content.matchAll(
    /"(\/[a-z0-9-]+(?:\/[a-z0-9-]+)*\/(?:#[a-z0-9-]+)?)"/g
  ))
    links.push({
      datei,
      zeile: zeileVon(roh, roh.indexOf(treffer[0])),
      ziel: treffer[1],
    })

  // Teilelisten
  let ab = 0
  while ((ab = content.indexOf("<PartsList", ab)) >= 0) {
    try {
      const zeilen = JSON.parse(eigenschaft(content, "rows", ab) ?? "[]")
      const preiseText = eigenschaft(content, "prices", ab)
      const planText = eigenschaft(content, "plan", ab)
      builds.push({
        datei,
        pfad,
        zeilen,
        preise: preiseText ? alsJson(preiseText) : {},
        plan: planText ? alsJson(planText) : undefined,
      })
    } catch (fehlerText) {
      fehler.push(`${datei}: Teileliste nicht lesbar (${fehlerText})`)
    }
    ab++
  }
}

// ---------- Geänderte Artikel ohne neues updated

/**
 * Tag der jüngsten inhaltlichen Änderung einer Datei bis zum letzten Commit.
 * Merges zählen nicht, sonst trügen zusammengeführte Texte das Datum des
 * Merges statt das ihrer Änderung.
 */
const geaendertAm = (datei: string): string | null => {
  const log = git(
    "log",
    "--no-merges",
    "-n",
    "20",
    "--format=%H %as",
    "--",
    datei
  )
  for (const zeile of (log ?? "").trim().split("\n").filter(Boolean)) {
    const [commit, tag] = zeile.split(" ")
    const neu = git("show", `${commit}:${datei}`)
    const alt = git("show", `${commit}^:${datei}`)
    // Neu angelegt oder unter anderem Namen: published regelt das, nicht updated
    if (neu === null || alt === null) return null
    if (inhalt(neu) !== inhalt(alt)) return tag
  }
  return null
}

const geaenderteDateien = (...vergleich: string[]) =>
  (
    git("diff", "--name-only", "--diff-filter=M", ...vergleich, "--", INHALT) ??
    ""
  )
    .split("\n")
    .filter((datei) => datei.endsWith("index.md") && existsSync(datei))

if (hatGit() && git("rev-parse", "--verify", "-q", "HEAD") !== null) {
  /** Datei und Tag, ab dem ihr updated gelten muss */
  const pflicht = new Map<string, string>()
  if (git("rev-parse", "--verify", "-q", "HEAD~1") !== null)
    for (const datei of geaenderteDateien("HEAD~1", "HEAD")) {
      const tag = geaendertAm(datei)
      if (tag) pflicht.set(datei, tag)
    }
  for (const datei of geaenderteDateien("HEAD")) {
    const alt = git("show", `HEAD:${datei}`)
    if (alt !== null && inhalt(alt) !== inhalt(readFileSync(datei, "utf8")))
      pflicht.set(datei, heute)
  }
  for (const [datei, tag] of pflicht) {
    if (OHNE_DATUM.some((ordner) => datei.startsWith(ordner))) continue
    const updated = isoTag(matter(readFileSync(datei, "utf8")).data.updated)
    if (updated < tag)
      hinweise.push(
        `${datei}: Text am ${tag} geändert, updated steht auf ${updated || "nichts"}`
      )
  }
} else {
  console.log("Kein Git, Prüfung auf nachgezogenes updated übersprungen.")
}

// ---------- Gesperrte Quellen in den Preisdaten

for (const datei of ["src/data/prices.ts"]) {
  const roh = readFileSync(datei, "utf8")
  for (const quelle of GESPERRTE_QUELLEN) {
    let stelle = roh.indexOf(quelle)
    while (stelle >= 0) {
      hinweise.push(
        `${datei}:${zeileVon(roh, stelle)} gesperrte Quelle ${quelle}`
      )
      stelle = roh.indexOf(quelle, stelle + 1)
    }
  }
}

// ---------- Quellen der Preisreihen

{
  const preise = preisquellenPruefen(GPU_MEASUREMENTS, heute)
  fehler.push(...preise.fehler)
  hinweise.push(...preise.hinweise)
}

// ---------- Links gegen die gebaute Seite

const seiten = new Map<string, string | null>()
const seite = (pfad: string) => {
  if (!seiten.has(pfad)) {
    const datei = join(OUT, pfad, "index.html")
    seiten.set(pfad, existsSync(datei) ? readFileSync(datei, "utf8") : null)
  }
  return seiten.get(pfad)
}
if (!existsSync(OUT)) {
  hinweise.push("out/ fehlt, Links und Summen nicht geprüft. Erst pnpm build.")
} else {
  const gemeldet = new Set<string>()
  for (const { datei, zeile, ziel } of links) {
    const [pfad, anker] = ziel.split("#")
    const html = seite(pfad.endsWith("/") ? pfad : `${pfad}/`)
    let problem = ""
    if (html === null || html === undefined) problem = "Seite fehlt"
    else if (anker && !html.includes(`id="${anker}"`)) problem = "Anker fehlt"
    const schluessel = `${datei}${ziel}`
    if (problem && !gemeldet.has(schluessel)) {
      gemeldet.add(schluessel)
      fehler.push(`${datei}:${zeile} Link ${ziel}: ${problem}`)
    }
  }

  // Summe auf der fertigen Seite gegen die Addition der Zeilen
  for (const { datei, pfad, zeilen } of builds) {
    const html = seite(pfad)
    const summe = zeilen.reduce((sum, zeile) => sum + (zeile[3] ?? 0), 0)
    const gezeigt = html?.match(
      /<span>Summe[^<]*<\/span><span class="[^"]*tabular-nums[^"]*">([\d.]+)\s€/
    )?.[1]
    if (!gezeigt) fehler.push(`${datei}: Summe auf der Seite nicht gefunden`)
    else if (Number(gezeigt.replace(/\./g, "")) !== summe)
      fehler.push(
        `${datei}: Summe auf der Seite ${gezeigt} €, Addition ergibt ${summe} €`
      )
  }
}

// ---------- Beispiel-Builds im Planer

for (const { datei, zeilen, preise, plan } of builds) {
  for (const [teil, , , preis, quelle] of zeilen) {
    if (preis !== null && !(quelle && preise[quelle]))
      fehler.push(`${datei}: Preis für ${teil} ohne Quelle mit Datum`)
    if (
      quelle &&
      preise[quelle] &&
      !/^\d{4}-\d{2}-\d{2}$/.test(preise[quelle][2])
    )
      fehler.push(`${datei}: Preisquelle ${quelle} ohne Datum`)
  }
  if (!datei.includes("beispiel-builds")) continue
  if (!plan) {
    fehler.push(`${datei}: Beispiel-Build ohne plan für den Planer`)
    continue
  }
  const unbekannt = unknownParts(plan)
  if (unbekannt.length)
    fehler.push(`${datei}: unbekannte Teile ${unbekannt.join(", ")}`)
  for (const { state, title, text } of checkBuild(buildFromParts(plan)))
    if (state === "offen" || state === "fehler")
      fehler.push(`${datei}: Planer meldet ${state}: ${title}. ${text}`)
}

// ---------- Ausgabe

if (hinweise.length) {
  console.log(`\n${hinweise.length} Hinweise:`)
  for (const zeile of hinweise) console.log(`  ${zeile}`)
}
if (streng) fehler.push(...hinweise.map((zeile) => `streng: ${zeile}`))
if (fehler.length) {
  console.error(`\n${fehler.length} Fehler:`)
  for (const zeile of fehler) console.error(`  ${zeile}`)
  process.exit(1)
}
console.log(
  `\nInhalt geprüft: ${links.length} Links, ${builds.length} Teilelisten, keine Fehler.`
)

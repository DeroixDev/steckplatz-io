/**
 * Trefferlogik der Suche, ohne React, damit sie sich auch im Build prüfen
 * lässt. Alle Wörter müssen vorkommen. Titel zählen am meisten, Fließtext nur
 * halb. Gleichbedeutende Wörter gelten als gleich, und findet die wörtliche
 * Suche nichts, darf bei langen Wörtern ein Buchstabe falsch sein.
 */
import type { SearchEntry } from "@/lib/search"

export const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")

/** Je Zeile gleichbedeutende Begriffe, auch Englisch und Abkürzungen */
const SYNONYME: string[][] = [
  ["spulenfiepen", "coil whine", "fiepen", "zirpen"],
  ["netzteil", "psu", "power supply"],
  ["grafikkarte", "gpu", "graka", "graphics card"],
  ["prozessor", "cpu"],
  ["arbeitsspeicher", "ram", "speicher"],
  ["mainboard", "mobo", "motherboard", "hauptplatine"],
  ["bluescreen", "bsod", "blue screen"],
  ["wasserkuehlung", "wakue", "aio", "water cooling"],
  ["luefter", "fan", "fans"],
  ["gehaeuse", "case", "tower"],
  ["ssd", "festplatte", "nvme"],
  ["waermeleitpaste", "paste", "thermal paste", "wlp"],
  ["kein bild", "no signal", "schwarzer bildschirm"],
  ["bootschleife", "boot loop", "bootloop"],
  ["uebertakten", "overclocking", "oc"],
  ["undervolting", "untervolten", "undervolt"],
].map((gruppe) => gruppe.map(normalize))

type Teil = { varianten: string[] }

/** Zerlegt die Eingabe in Teile, Wortgruppen aus der Liste bleiben zusammen */
const zerlegen = (query: string): Teil[] => {
  let rest = ` ${normalize(query).replace(/\s+/g, " ").trim()} `
  const teile: Teil[] = []
  // Mehrwortbegriffe zuerst, damit "coil whine" nicht zu zwei Wörtern wird
  for (const gruppe of SYNONYME)
    for (const variante of gruppe.filter((v) => v.includes(" ")))
      if (rest.includes(` ${variante} `)) {
        teile.push({ varianten: gruppe })
        rest = rest.replace(` ${variante} `, " ")
      }
  for (const wort of rest.split(" ").filter(Boolean)) {
    const gruppe = SYNONYME.find((g) => g.includes(wort))
    teile.push({ varianten: gruppe ?? [wort] })
  }
  return teile
}

type Vorbereitet = {
  entry: SearchEntry
  title: string
  rest: string
  text: string
  titelWoerter?: string[]
  woerter?: Set<string>
}

export const prepare = (entries: SearchEntry[]): Vorbereitet[] =>
  entries.map((entry) => ({
    entry,
    title: normalize(entry.title),
    rest: normalize(`${entry.context} ${entry.keywords ?? ""}`),
    text: normalize(entry.text ?? ""),
  }))

/** Unterscheiden sich a und b um höchstens einen Buchstaben? */
const fastGleich = (a: string, b: string) => {
  if (Math.abs(a.length - b.length) > 1) return false
  let i = 0
  let j = 0
  let fehler = 0
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++
      j++
      continue
    }
    if (++fehler > 1) return false
    if (a.length > b.length) i++
    else if (b.length > a.length) j++
    else {
      i++
      j++
    }
  }
  return fehler + (a.length - i) + (b.length - j) <= 1
}

const woerterVon = (p: Vorbereitet) =>
  (p.woerter ??= new Set(
    `${p.title} ${p.rest} ${p.text}`
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4)
  ))

/** Kurze Begriffe wie "d6" oder "am5" nur als ganzes Wort, nicht mitten in "8gd6x" */
const enthaelt = (text: string, v: string) => {
  if (v.length > 3) return text.includes(v)
  let i = text.indexOf(v)
  while (i !== -1) {
    const vor = text[i - 1]
    const nach = text[i + v.length]
    if (!/[a-z0-9]/.test(vor ?? "") && !/[a-z0-9]/.test(nach ?? "")) return true
    i = text.indexOf(v, i + 1)
  }
  return false
}
const beginnt = (text: string, v: string) =>
  text.startsWith(v) && (v.length > 3 || !/[a-z0-9]/.test(text[v.length] ?? ""))

const bewerten = (p: Vorbereitet, teile: Teil[], unscharf: boolean) => {
  let total = 0
  for (const { varianten } of teile) {
    let best = 0
    for (const v of varianten) {
      if (beginnt(p.title, v)) best = Math.max(best, 6)
      else if (enthaelt(p.title, v)) best = Math.max(best, 4)
      else if (enthaelt(p.rest, v)) best = Math.max(best, 1)
      else if (enthaelt(p.text, v))
        // Wer das Wort öfter nennt, handelt eher davon
        best = Math.max(
          best,
          0.5 + Math.min(p.text.split(v).length - 2, 10) * 0.03
        )
    }
    if (!best && unscharf && varianten[0].length >= 5) {
      // Tippfehler im Titel wiegen mehr als irgendwo im Text
      p.titelWoerter ??= p.title.split(/[^a-z0-9]+/).filter(Boolean)
      if (p.titelWoerter.some((w) => varianten.some((v) => fastGleich(v, w))))
        best = 3
      else
        for (const wort of woerterVon(p))
          if (varianten.some((v) => fastGleich(v, wort))) {
            best = 0.3
            break
          }
    }
    if (!best) return 0
    total += best
  }
  return total
}

/** Treffer nach Rang, beste zuerst */
export const search = (prepared: Vorbereitet[], query: string) => {
  const teile = zerlegen(query)
  if (!teile.length) return []
  const run = (unscharf: boolean) =>
    prepared
      .map((p) => ({ entry: p.entry, rank: bewerten(p, teile, unscharf) }))
      .filter(({ rank }) => rank > 0)
      .sort((a, b) => b.rank - a.rank)
  const genau = run(false)
  return genau.length ? genau : run(true)
}

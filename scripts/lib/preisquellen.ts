/**
 * Prüft die Messpunkte der Preisreihen auf ihre Quellen (Gutachten C05).
 * Eigene Datei, damit sich die Prüfung mit einem beliebigen Tag aufrufen lässt.
 */
import type { PriceSource } from "../../src/data/prices"

/** Ab diesem Tag braucht jeder neue Messpunkt zwei unabhängige Quellen */
export const ZWEI_QUELLEN_AB = "2027-01-01"
/** Größter Abstand zwischen dem Tag einer Quelle und ihrem Messpunkt */
const HOECHSTENS_TAGE = 7

const DATEI = "src/data/prices.ts"
const ISO = /^\d{4}-\d{2}-\d{2}$/

export const preisquellenPruefen = (
  messungen: { date: string; sources: PriceSource[] }[],
  heute: string
) => {
  const fehler: string[] = []
  const hinweise: string[] = []
  for (const { date, sources } of messungen) {
    if (!ISO.test(date))
      fehler.push(`${DATEI}: Messpunkt ${date} ist kein Datum`)
    for (const { title, date: tag } of sources) {
      if (!ISO.test(tag))
        fehler.push(`${DATEI}: Messpunkt ${date}, Quelle „${title}“ ohne Datum`)
      else if (
        Math.abs(Date.parse(tag) - Date.parse(date)) / 864e5 >
        HOECHSTENS_TAGE
      )
        hinweise.push(
          `${DATEI}: Quelle „${title}“ vom ${tag} liegt mehr als ${HOECHSTENS_TAGE} Tage neben dem Messpunkt ${date}`
        )
    }
    if (
      heute >= ZWEI_QUELLEN_AB &&
      date >= ZWEI_QUELLEN_AB &&
      new Set(sources.map(({ url }) => url)).size < 2
    )
      hinweise.push(
        `${DATEI}: Messpunkt ${date} hat nur eine Quelle, ab ${ZWEI_QUELLEN_AB} gehören zwei unabhängige dazu`
      )
  }
  return { fehler, hinweise }
}

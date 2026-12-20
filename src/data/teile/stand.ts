import generiert from "./generiert/stand.json"

/**
 * Datenstand der Teiledatenbank, zugleich der Ordnername unter
 * daten/teile/. Alle Werte stammen von der jeweils verlinkten
 * Herstellerseite. Neue oder geänderte Werte kommen in einen neuen Ordner,
 * dann `pnpm teile`. So zeigen Artikel, Planer und 3D immer dieselben Zahlen.
 */
export const DATENSTAND: string = generiert.stand

const MONATE = [
  "Januar",
  "Februar",
  "März",
  "April",
  "Mai",
  "Juni",
  "Juli",
  "August",
  "September",
  "Oktober",
  "November",
  "Dezember",
]
const [jahr, monat] = DATENSTAND.split("-")
export const DATENSTAND_TEXT = `${MONATE[Number(monat) - 1]} ${jahr}`

/** Jeder Eintrag nennt seine Quelle, ohne Quelle kommt nichts hinein */
export type Belegt = { src: string }

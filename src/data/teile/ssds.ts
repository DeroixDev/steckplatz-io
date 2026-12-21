import ssdDaten from "./generiert/ssds.json"
import type { Belegt } from "./stand"

/** SSDs laut Hersteller */
export type Ssd = Belegt & {
  id: string
  name: string
  brand: string
  gb?: number
  form?: string
  anschluss?: string
  lesen?: number
  schreiben?: number
  tbw?: number
  kuehlkoerper?: boolean
  height?: number
}

/** Aus daten/teile, erzeugt mit `pnpm teile` */
export const SSDS = ssdDaten as Ssd[]

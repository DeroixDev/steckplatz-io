import gehaeuseDaten from "./generiert/gehaeuse.json"
import { mitMarke } from "./format"
import type { Belegt } from "./stand"

/**
 * Gehäuse mit den Grenzen laut Hersteller, alles in mm. Außenmaße stehen nur
 * dort, wo der Hersteller sie nennt: Länge (Tiefe) x Breite x Höhe.
 */
export type Brett = "eatx" | "atx" | "matx" | "itx"

export type Gehaeuse = Belegt & {
  id: string
  name: string
  brand: string
  /** Größtes Board zuerst */
  boards: Brett[]
  gpuMax: number
  /** Einschränkung, etwa mit Radiator vorn */
  gpuHinweis?: string
  coolerMax: number
  coolerHinweis?: string
  psuMax?: number
  psuForm?: string
  radiator?: { vorn?: number; oben?: number; seite?: number; unten?: number }
  /** Zwei Kammern: Netzteil hinter dem Mainboard-Träger */
  zweiKammern?: boolean
  size?: { l: number; w: number; h: number }
}

/** Aus daten/teile, erzeugt mit `pnpm teile` */
export const GEHAEUSE = gehaeuseDaten as Gehaeuse[]

export const caseLabel = (item: Gehaeuse) => mitMarke(item.brand, item.name)

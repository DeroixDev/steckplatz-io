import boardDaten from "./generiert/boards.json"
import { mitMarke } from "./format"
import type { Belegt } from "./stand"

/** Mainboards laut Hersteller */
export type Mainboard = Belegt & {
  id: string
  name: string
  brand: string
  sockel: string
  chipsatz?: string
  format?: "eatx" | "atx" | "matx" | "itx"
  speicher?: string
  ramSlots?: number
  ramMaxGb?: number
  m2?: number
  pcieX16?: number
  sata?: number
  wlan?: boolean
}

/** Aus daten/teile, erzeugt mit `pnpm teile` */
export const BOARDS = boardDaten as Mainboard[]

export const boardLabel = (item: Mainboard) => mitMarke(item.brand, item.name)

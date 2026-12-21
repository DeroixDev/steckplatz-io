import ramDaten from "./generiert/ram.json"
import { mitMarke, zahl } from "./format"
import type { Belegt } from "./stand"

/** RAM-Kits laut Hersteller, `height` ist die Bauhöhe eines Riegels in mm */
export type RamKit = Belegt & {
  id: string
  name: string
  brand: string
  typ: "DDR5" | "DDR4"
  kitGb?: number
  riegel?: number
  mts?: number
  cl?: number
  volt?: number
  height?: number
  rgb?: boolean
  profil?: string
}

/** Aus daten/teile, erzeugt mit `pnpm teile` */
export const RAM_KITS = ramDaten as RamKit[]

export const ramLabel = (item: RamKit) =>
  `${mitMarke(item.brand, item.name)}${item.kitGb ? `, ${item.kitGb} GB` : ""}${
    item.height ? `, ${zahl(item.height)} mm hoch` : ""
  }`

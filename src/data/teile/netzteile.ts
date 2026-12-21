import netzteilDaten from "./generiert/netzteile.json"
import { mitMarke } from "./format"
import type { Belegt } from "./stand"

/** Netzteile, Maße in mm laut Hersteller, `length` ist die Tiefe */
export type Netzteil = Belegt & {
  id: string
  name: string
  brand: string
  watt: number
  form?: string
  length?: number
  width?: number
  height?: number
  atx?: string
  /** Zahl der 12V-2x6- oder 12VHPWR-Anschlüsse */
  pin12v2x6?: number
  /** Zahl der PCIe-Stecker mit 6+2 Pin */
  pcie8?: number
  effizienz?: string
  modular?: string
}

/** Aus daten/teile, erzeugt mit `pnpm teile` */
export const NETZTEILE = netzteilDaten as Netzteil[]

export const psuLabel = (item: Netzteil) =>
  `${mitMarke(item.brand, item.name)}, ${item.watt} W`

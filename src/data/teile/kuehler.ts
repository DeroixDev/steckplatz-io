import kuehlerDaten from "./generiert/kuehler.json"
import { mitMarke, zahl } from "./format"
import type { Belegt } from "./stand"

/** CPU-Kühler, Maße in mm laut Hersteller */
export type Kuehler = Belegt & {
  id: string
  name: string
  brand: string
  typ: "luft" | "aio"
  /** Gesamthöhe ab CPU, bei einer AIO die Pumpe */
  height?: number
  width?: number
  depth?: number
  fans?: number
  fanSize?: number
  /** Länge des Radiators einer AIO */
  radiator?: number
  radDicke?: number
  ramFrei?: number
  sockets?: string[]
  tdp?: number
}

/** Aus daten/teile, erzeugt mit `pnpm teile` */
export const KUEHLER = kuehlerDaten as Kuehler[]

export const coolerLabel = (item: Kuehler) =>
  `${mitMarke(item.brand, item.name)}${
    item.typ === "aio"
      ? item.radiator
        ? `, ${item.radiator} mm Radiator`
        : ""
      : item.height
        ? `, ${zahl(item.height)} mm hoch`
        : ""
  }`

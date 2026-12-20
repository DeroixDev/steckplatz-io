import cpuDaten from "./generiert/cpus.json"
import type { Belegt } from "./stand"

/** Desktop-Prozessoren laut AMD und Intel */
export type Cpu = Belegt & {
  id: string
  name: string
  hersteller: "amd" | "intel"
  sockel: string
  kerne?: number
  pKerne?: number
  eKerne?: number
  threads?: number
  baseGhz?: number
  boostGhz?: number
  cacheMb?: number
  /** TDP bei AMD, Processor Base Power bei Intel */
  tdp?: number
  /** PPT bei AMD, Maximum Turbo Power bei Intel */
  maxWatt?: number
  speicher?: string[]
  grafik?: string
  start?: string
}

/** Aus daten/teile, erzeugt mit `pnpm teile` */
export const CPUS = cpuDaten as Cpu[]

export const cpuLabel = (item: Cpu) =>
  `${item.name}${item.kerne ? `, ${item.kerne} Kerne` : ""}`

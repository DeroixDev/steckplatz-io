import chipDaten from "./generiert/chips.json"
import kartenDaten from "./generiert/karten.json"
import { mitMarke, zahl } from "./format"
import type { Belegt } from "./stand"

/**
 * Grafikchips und echte Karten mit Herstellermaßen. Maße in mm, wie der
 * Hersteller sie angibt: Länge, Höhe, Dicke. Bei PowerColor zählt die Länge
 * mit Slotblech. `slots` ist die Dicke geteilt durch den Slotabstand von
 * 20,32 mm, wie ASUS es angibt; manche Hersteller nennen die Zahl selbst.
 */
export type Hersteller = "nvidia" | "amd" | "intel"
export type Stecker = "keiner" | "1x8" | "2x8" | "3x8" | "12v-2x6"

export type GpuChip = Belegt & {
  id: string
  name: string
  hersteller: Hersteller
  serie: string
  /** CUDA-Kerne oder Streamprozessoren */
  shader?: number
  boostGhz?: number
  vramGb?: number
  vramTyp?: string
  busBit?: number
  /** Total Graphics Power oder Typical Board Power */
  watt?: number
  /** Empfohlenes Netzteil laut Hersteller */
  netzteil?: number
  /** Stecker der Referenz oder Founders Edition, Partnerkarten weichen ab */
  stecker?: string
}

/** Aus daten/teile, erzeugt mit `pnpm teile` */
export const GPU_CHIPS = chipDaten as GpuChip[]

export type Grafikkarte = Belegt & {
  id: string
  chip: string
  name: string
  brand: string
  length: number
  height: number
  thickness?: number
  slots: number
  watt?: number
  psu?: number
  plug?: Stecker
  /** Anschluss, wie der Hersteller ihn nennt */
  stecker?: string
}

export const GRAFIKKARTEN = kartenDaten as Grafikkarte[]

export const chipOf = (card: Grafikkarte) =>
  GPU_CHIPS.find(({ id }) => id === card.chip)

/** Anzeige im Auswahlfeld: Chip, dann Hersteller und Modell */
export const cardLabel = (card: Grafikkarte) =>
  `${mitMarke(card.brand, shortName(card))}, ${zahl(card.length)} mm`

/** Modellname ohne Chipmarke, die steht schon in der Gruppe darüber */
export const shortName = (card: Grafikkarte) =>
  card.name
    .replace(/(GeForce |AMD Radeon )/g, "")
    .replace(/\s+/g, " ")
    .trim()

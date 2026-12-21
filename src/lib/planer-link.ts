/**
 * Teile aus der Datenbank in den PC-Planer übernehmen, ohne React. Der Planer
 * nutzt das für seine Auswahlfelder, die Beispiel-Builds für den Knopf „Im
 * Planer öffnen“: Die Ids stehen als Parameter in der Adresse, etwa
 * `/planer/?cpu=r7-7800x3d&board=…&grafik=keine`.
 */
import {
  BOARDS,
  CPUS,
  GEHAEUSE,
  GPU_CHIPS,
  GRAFIKKARTEN,
  KUEHLER,
  NETZTEILE,
  RAM_KITS,
} from "@/data/teile"

import { type Build, EMPTY_BUILD, SOCKETS } from "./build-check"

export const withCard = (build: Build, id: string): Build => {
  const next = GRAFIKKARTEN.find((entry) => entry.id === id)
  if (!next) return { ...EMPTY_BUILD, ...build, gpuId: "" }
  const chip = GPU_CHIPS.find(({ id: chipId }) => chipId === next.chip)
  return {
    ...EMPTY_BUILD,
    ...build,
    gpu: "ja",
    gpuId: next.id,
    gpuLength: next.length,
    gpuWatts: next.watt ?? chip?.watt ?? null,
    gpuPlug: next.plug ?? "",
  }
}

/** Ohne eigene Grafikkarte, das Bild kommt aus dem Prozessor */
export const withoutCard = (build: Build): Build => ({
  ...EMPTY_BUILD,
  ...build,
  gpu: "nein",
  gpuId: "",
  gpuLength: null,
  gpuWatts: null,
  gpuPlug: "",
})

export const withCpu = (build: Build, id: string): Build => {
  const next = CPUS.find((entry) => entry.id === id)
  if (!next) return { ...EMPTY_BUILD, ...build, cpuId: "" }
  return {
    ...EMPTY_BUILD,
    ...build,
    cpuId: next.id,
    cpuSocket:
      next.sockel in SOCKETS ? (next.sockel as Build["cpuSocket"]) : "",
    cpuWatts: next.maxWatt ?? next.tdp ?? null,
    igpu: next.grafik ? "ja" : "nein",
  }
}

export const withCooler = (build: Build, id: string): Build => {
  const next = KUEHLER.find((entry) => entry.id === id)
  if (!next)
    return {
      ...EMPTY_BUILD,
      ...build,
      coolerId: "",
      coolerSockets: [],
      coolerRadiator: null,
    }
  return {
    ...EMPTY_BUILD,
    ...build,
    coolerId: next.id,
    coolerHeight: next.height ?? null,
    coolerSockets: next.sockets ?? [],
    coolerRadiator: next.typ === "aio" ? (next.radiator ?? null) : null,
    coolerRamFree: next.ramFrei ?? null,
  }
}

export const withBoard = (build: Build, id: string): Build => {
  const next = BOARDS.find((entry) => entry.id === id)
  if (!next) return { ...EMPTY_BUILD, ...build, boardId: "" }
  const format = next.format === "eatx" ? "atx" : next.format
  return {
    ...EMPTY_BUILD,
    ...build,
    boardId: next.id,
    boardSocket:
      next.sockel in SOCKETS ? (next.sockel as Build["boardSocket"]) : "",
    boardRam:
      next.speicher === "DDR4" || next.speicher === "DDR5" ? next.speicher : "",
    boardFormat: format ?? "",
  }
}

export const withRam = (build: Build, id: string): Build => {
  const next = RAM_KITS.find((entry) => entry.id === id)
  if (!next) return { ...EMPTY_BUILD, ...build, ramId: "", ramHeight: null }
  const sticks = String(next.riegel ?? "")
  return {
    ...EMPTY_BUILD,
    ...build,
    ramId: next.id,
    ramType: next.typ,
    ramSticks: ["1", "2", "4"].includes(sticks)
      ? (sticks as Build["ramSticks"])
      : build.ramSticks,
    ramHeight: next.height ?? null,
  }
}

export const withPsu = (build: Build, id: string): Build => {
  const next = NETZTEILE.find((entry) => entry.id === id)
  if (!next) return { ...EMPTY_BUILD, ...build, psuId: "", psuLength: null }
  return {
    ...EMPTY_BUILD,
    ...build,
    psuId: next.id,
    psuWatts: next.watt,
    psu8pin: next.pcie8 ?? null,
    psu12v:
      next.pin12v2x6 === undefined ? "" : next.pin12v2x6 > 0 ? "ja" : "nein",
    psuLength: next.length ?? null,
  }
}

export const withCase = (build: Build, id: string): Build => {
  const next = GEHAEUSE.find((entry) => entry.id === id)
  if (!next) return { ...EMPTY_BUILD, ...build, caseId: "" }
  const largest = next.boards[0]
  return {
    ...EMPTY_BUILD,
    ...build,
    caseId: next.id,
    caseFormat: largest === "eatx" ? "atx" : largest,
    caseGpu: next.gpuMax,
    caseCooler: next.coolerMax,
    casePsu: next.psuMax ?? null,
    caseRadiator: Math.max(0, ...Object.values(next.radiator ?? {})),
  }
}

/** Teile eines Builds, so wie sie in der Adresse stehen */
export type PlanParts = {
  cpu: string
  board: string
  ram: string
  /** Id einer Karte oder `keine` für die Grafik im Prozessor */
  grafik: string
  kuehler: string
  gehaeuse: string
  netzteil: string
}

const ORDER: (keyof PlanParts)[] = [
  "cpu",
  "board",
  "ram",
  "grafik",
  "kuehler",
  "gehaeuse",
  "netzteil",
]

/** Adresse des Planers mit diesen Teilen */
export const planHref = (parts: PlanParts) =>
  `/planer/?${ORDER.map((key) => `${key}=${encodeURIComponent(parts[key])}`).join("&")}`

/** Ids, die es in der Datenbank nicht gibt. Leer heißt: alles gefunden. */
export const unknownParts = (parts: PlanParts) => {
  const known: Record<keyof PlanParts, (id: string) => boolean> = {
    cpu: (id) => CPUS.some((entry) => entry.id === id),
    board: (id) => BOARDS.some((entry) => entry.id === id),
    ram: (id) => RAM_KITS.some((entry) => entry.id === id),
    grafik: (id) =>
      id === "keine" || GRAFIKKARTEN.some((entry) => entry.id === id),
    kuehler: (id) => KUEHLER.some((entry) => entry.id === id),
    gehaeuse: (id) => GEHAEUSE.some((entry) => entry.id === id),
    netzteil: (id) => NETZTEILE.some((entry) => entry.id === id),
  }
  return ORDER.filter((key) => !known[key](parts[key])).map(
    (key) => `${key}=${parts[key]}`
  )
}

/** Baut aus den Parametern der Adresse einen Stand für den Planer */
export const buildFromParts = (
  parts: Partial<PlanParts>,
  start: Build = EMPTY_BUILD
): Build => {
  let build = { ...start }
  if (parts.cpu) build = withCpu(build, parts.cpu)
  if (parts.board) build = withBoard(build, parts.board)
  if (parts.ram) build = withRam(build, parts.ram)
  if (parts.grafik === "keine") build = withoutCard(build)
  else if (parts.grafik) build = withCard(build, parts.grafik)
  if (parts.kuehler) build = withCooler(build, parts.kuehler)
  if (parts.gehaeuse) build = withCase(build, parts.gehaeuse)
  if (parts.netzteil) build = withPsu(build, parts.netzteil)
  return build
}

/** Liest die Teile aus `location.search`, null wenn keine drinstehen */
export const partsFromSearch = (search: string): Partial<PlanParts> | null => {
  const params = new URLSearchParams(search)
  const parts: Partial<PlanParts> = {}
  for (const key of ORDER) {
    const value = params.get(key)
    if (value) parts[key] = value
  }
  return Object.keys(parts).length ? parts : null
}

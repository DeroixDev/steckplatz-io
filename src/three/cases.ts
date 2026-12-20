import { GEHAEUSE } from "@/data/teile/gehaeuse"

import { HOLES } from "./board"
import { type CaseSpec, type FanSpot, MIDI, mountOf } from "./case"

import { type CaseId, RADIATORS, radiatorSpot, type Rig } from "@/lib/sandbox"

type P2 = [number, number]

/** Bohrbild: mATX ist kürzer, E-ATX breiter als ATX */
const HOLES_M: P2[] = [0.65, 16.1, 23.35].flatMap((x) =>
  [-1, -16.75, -23.1].map((y): P2 => [x, y])
)
/** So viel ist ein E-ATX-Board breiter */
export const WIDER = 8.6
const HOLES_E: P2[] = HOLES.map(([x, y]) => [x > 20 ? x + WIDER : x, y])

type Draft = Omit<CaseSpec, "fans">
const draft = (
  spec: Draft,
  fans: (edge: {
    hx: number
    hy: number
    hz: number
    /** Ebene des Trägers */
    back: number
  }) => FanSpot[]
): CaseSpec => {
  const { x, y, z } = spec.size
  const back = mountOf({ ...spec, fans: [] })[2] - 0.6
  return {
    ...spec,
    fans: fans({ hx: x / 2, hy: y / 2, hz: z / 2, back }),
  }
}
type FanFn = (edge: {
  hx: number
  hy: number
  hz: number
  back: number
}) => FanSpot[]
/** Bauart: Maßblatt ohne Lüfter und die Regel, wo die Lüfter sitzen */
const kind = (base: Draft, fans: FanFn) => ({ base, fans })

/** Hecklüfter neben der Anschlussblende */
const tail = (
  hx: number,
  hy: number,
  back: number,
  hz: number,
  size = 12
): FanSpot => ({
  role: "rear",
  at: [
    -hx + 1.4,
    hy - 5.4 - size / 2,
    Math.min(back + 6.1 + size / 2, hz - 0.9 - size / 2),
  ],
  way: "-x",
  size,
})

/** Kompakter mATX-Tower mit Wabenfront */
const MIKRO_MESH_K = kind(
  {
    size: { x: 40.5, y: 41, z: 21.5 },
    behind: 2.8,
    front: "mesh",
    top: "mesh",
    slots: 4,
    holes: HOLES_M,
    pass: 25.9,
    radiator: { place: "top", length: 24 },
  },
  ({ hx, hy, hz, back }) => [
    ...[hy - 9.6, hy - 22.4].map((y): FanSpot => ({
      role: "front",
      at: [hx - 1.9, y, 0],
      way: "-x",
      size: 12.4,
    })),
    tail(hx, hy, back, hz),
  ]
)
const MIKRO_MESH = draft(MIKRO_MESH_K.base, MIKRO_MESH_K.fans)

/** mATX-Schaukasten: Glas über Eck, Netzteil in der hinteren Kammer */
const MIKRO_PANORAMA_K = kind(
  {
    size: { x: 44.5, y: 39, z: 29.5 },
    behind: 10,
    front: "glass",
    top: "mesh",
    slots: 4,
    holes: HOLES_M,
    pass: 25.9,
    radiator: { place: "top", length: 24 },
  },
  ({ hx, hy, hz, back }) => [
    ...[hy - 12.2, hy - 24.8].map((y): FanSpot => ({
      role: "side",
      at: [hx - 7, y, back + 1.55],
      way: "+z",
      size: 12.4,
    })),
    ...[-12.6, 0, 12.6].map((x): FanSpot => ({
      role: "bottom",
      at: [x, -hy + 1.6, (back + hz) / 2 + 0.6],
      way: "+y",
      size: 12.4,
    })),
    tail(hx, hy, back, hz),
  ]
)
const MIKRO_PANORAMA = draft(MIKRO_PANORAMA_K.base, MIKRO_PANORAMA_K.fans)

/** ATX mit gedämmter, geschlossener Front und geschlossenem Deckel */
const MIDI_SILENT_K = kind(
  {
    size: { x: 48, y: 47, z: 23 },
    behind: 3,
    front: "solid",
    top: "solid",
    slots: 7,
    holes: HOLES,
    pass: 25.9,
    radiator: { place: "front", length: 24 },
  },
  ({ hx, hy, hz, back }) => [
    ...[hy - 10.2, hy - 24.8].map((y): FanSpot => ({
      role: "front",
      at: [hx - 1.9, y, 0],
      way: "-x",
      size: 14,
    })),
    tail(hx, hy, back, hz),
  ]
)
const MIDI_SILENT = draft(MIDI_SILENT_K.base, MIDI_SILENT_K.fans)

/** Großer E-ATX-Tower: drei 140er vorn, zwei im Deckel, einer hinten */
const MAXI_MESH_K = kind(
  {
    size: { x: 56, y: 56, z: 24.5 },
    behind: 3,
    front: "mesh",
    top: "mesh",
    slots: 8,
    holes: HOLES_E,
    pass: 25.9 + WIDER,
    radiator: { place: "top", length: 36 },
  },
  ({ hx, hy, hz, back }) => [
    ...[hy - 9.2, hy - 23.8, hy - 38.4].map((y): FanSpot => ({
      role: "front",
      at: [hx - 1.9, y, 0],
      way: "-x",
      size: 14,
    })),
    ...[-12, 4].map((x): FanSpot => ({
      role: "top",
      at: [x, hy - 1.75, hz - 8.4],
      way: "+y",
      size: 14,
    })),
    tail(hx, hy, back, hz, 14),
  ]
)
const MAXI_MESH = draft(MAXI_MESH_K.base, MAXI_MESH_K.fans)

/** E-ATX-Schaukasten mit Lüftern seitlich und im Boden */
const MAXI_PANORAMA_K = kind(
  {
    size: { x: 52, y: 48.5, z: 31 },
    behind: 10,
    front: "glass",
    top: "mesh",
    slots: 8,
    holes: HOLES_E,
    pass: 25.9 + WIDER,
    radiator: { place: "top", length: 36 },
  },
  ({ hx, hy, hz, back }) => [
    ...[hy - 12.2, hy - 24.8, hy - 37.4].map((y): FanSpot => ({
      role: "side",
      at: [hx - 7, y, back + 1.55],
      way: "+z",
      size: 12.4,
    })),
    ...[-14, -1.2, 11.6].map((x): FanSpot => ({
      role: "bottom",
      at: [x, -hy + 1.6, (back + hz) / 2 + 0.6],
      way: "+y",
      size: 12.4,
    })),
    tail(hx, hy, back, hz),
  ]
)
const MAXI_PANORAMA = draft(MAXI_PANORAMA_K.base, MAXI_PANORAMA_K.fans)

/** Wie MIDI, aber mit Lüftern relativ zu den Kanten, damit es mitwächst */
const MIDI_K = kind(
  {
    size: MIDI.size,
    behind: MIDI.behind,
    front: MIDI.front,
    top: MIDI.top,
    slots: MIDI.slots,
    holes: MIDI.holes,
    pass: MIDI.pass,
    radiator: MIDI.radiator,
  },
  ({ hx, hy, hz, back }) => [
    ...[hy - 9.4, hy - 22.2, hy - 35].map((y): FanSpot => ({
      role: "front",
      at: [hx - 1.9, y, -0.2],
      way: "-x",
      size: 12.4,
    })),
    tail(hx, hy, back, hz),
  ]
)

const KINDS = {
  "matx-mesh": MIKRO_MESH_K,
  "matx-panorama": MIKRO_PANORAMA_K,
  "atx-mesh": MIDI_K,
  "atx-silent": MIDI_SILENT_K,
  "eatx-mesh": MAXI_MESH_K,
  "eatx-panorama": MAXI_PANORAMA_K,
} satisfies Record<CaseId, ReturnType<typeof kind>>

export type BoardFormat = "matx" | "atx" | "eatx"
/** Radiatoren kommen aus der gemeinsamen Tabelle, damit Knöpfe und Modell übereinstimmen */
const fit = (id: CaseId, spec: CaseSpec): CaseSpec => ({
  ...spec,
  radiator: RADIATORS[id],
})
export const CASES = {
  "matx-mesh": { format: "matx", spec: fit("matx-mesh", MIKRO_MESH) },
  "matx-panorama": {
    format: "matx",
    spec: fit("matx-panorama", MIKRO_PANORAMA),
  },
  "atx-mesh": { format: "atx", spec: fit("atx-mesh", MIDI) },
  "atx-silent": { format: "atx", spec: fit("atx-silent", MIDI_SILENT) },
  "eatx-mesh": { format: "eatx", spec: fit("eatx-mesh", MAXI_MESH) },
  "eatx-panorama": {
    format: "eatx",
    spec: fit("eatx-panorama", MAXI_PANORAMA),
  },
} satisfies Record<CaseId, { format: BoardFormat; spec: CaseSpec }>
export type { CaseId }

/**
 * Maßblatt für ein echtes Gehäuse: Bauart und Lüfterregel der Vorlage, Außenmaße
 * laut Hersteller. Innen bleibt es eine Annäherung, die Grenzen für Karte,
 * Kühler und Netzteil prüft der Planer mit den Herstellerangaben.
 */
export const specOf = (rig: Pick<Rig, "case" | "real">) => {
  const base = CASES[rig.case]
  const real = GEHAEUSE.find(({ id }) => id === rig.real)
  if (!real?.size) return base
  const { base: draftBase, fans } = KINDS[rig.case]
  // Achsen des Modells: x Tiefe, y Höhe, z Breite, in cm. Nie kleiner als
  // das Board samt Rand, sonst ragt es aus dem Blech.
  const size = {
    x: Math.max(real.size.l / 10, draftBase.size.x * 0.82),
    y: Math.max(real.size.h / 10, draftBase.size.y * 0.82),
    z: Math.max(real.size.w / 10, draftBase.size.z * 0.82),
  }
  return {
    format: base.format,
    spec: {
      ...draft({ ...draftBase, size }, fans),
      radiator: radiatorSpot(rig),
    } as CaseSpec,
  }
}

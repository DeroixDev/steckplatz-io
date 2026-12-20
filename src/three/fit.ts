import * as THREE from "three"

import type { CaseSpec, FanSpot } from "./case"
import type { RiserPath } from "./riser"

import type { FitState } from "@/lib/sandbox"

export type { FitState }

export type Check = {
  id: string
  label: string
  /** Freier Platz in cm, negativ heißt Überschneidung */
  free: number | null
  state: FitState
  text: string
  /** Stelle im Bild, an der es eng wird oder kracht */
  zone: THREE.Box3 | null
}

/** Hüllkörper der Teile, alles im Koordinatensystem des Gehäuses */
export type FitInput = {
  spec: CaseSpec
  liquid: boolean
  vertical: boolean
  card: THREE.Box3
  /** Belegte Slots, aufgerundet */
  slots: number
  cooler: THREE.Box3
  radiator: THREE.Box3 | null
  ram: THREE.Box3
  psu: THREE.Box3
  /** Verlauf des Risers samt Lage der Kontaktleiste in x */
  riser: (RiserPath & { length: number; from: number; to: number }) | null
}

const mm = (cm: number) => `${Math.round(Math.abs(cm) * 10)} mm`
const AXES = ["x", "y", "z"] as const
type Axis = (typeof AXES)[number]

/** Liegen zwei Körper in den beiden anderen Achsen übereinander? */
const facing = (a: THREE.Box3, b: THREE.Box3, axis: Axis) =>
  AXES.every(
    (k) =>
      k === axis || (a.min[k] < b.max[k] - 0.05 && b.min[k] < a.max[k] - 0.05)
  )

const slab = (min: [number, number, number], max: [number, number, number]) =>
  new THREE.Box3(new THREE.Vector3(...min), new THREE.Vector3(...max))

/** Rahmen eines Lüfters: 2,6 cm dick in Blasrichtung */
const fanBox = ({ at, way, size }: FanSpot) => {
  const half = size / 2
  const t = 1.3
  const e: [number, number, number] =
    way === "-x"
      ? [t, half, half]
      : way === "+z"
        ? [half, half, t]
        : [half, t, half]
  return slab(
    [at[0] - e[0], at[1] - e[1], at[2] - e[2]],
    [at[0] + e[0], at[1] + e[1], at[2] + e[2]]
  )
}

const grade = (free: number, ok: number, tight: number): FitState =>
  free >= ok ? "ok" : free >= tight ? "eng" : "nein"

/** Überschneidung oder der schmale Spalt zwischen zwei Körpern */
const between = (a: THREE.Box3, b: THREE.Box3) => {
  const zone = new THREE.Box3()
  for (const k of AXES) {
    const lo = Math.max(a.min[k], b.min[k])
    const hi = Math.min(a.max[k], b.max[k])
    // Ohne Überschneidung in dieser Achse: der Spalt dazwischen
    zone.min[k] = Math.min(lo, hi)
    zone.max[k] = Math.max(lo, hi, Math.min(lo, hi) + 0.15)
  }
  return zone
}

export const fitOf = (input: FitInput): Check[] => {
  const { spec, liquid, vertical, card, cooler, radiator, ram, psu } = input
  const [hx, hy, hz] = [spec.size.x / 2, spec.size.y / 2, spec.size.z / 2]
  const split = spec.behind > 8
  const glass = slab([-hx, -hy, hz - 0.3], [hx, hy, hz + 0.5])
  const front = slab([hx - 0.9, -hy, -hz], [hx + 0.5, hy, hz])
  const lid = slab([-hx, hy - 0.6, -hz], [hx, hy + 0.5, hz])
  const floor = split
    ? slab([-hx, -hy - 0.5, -hz], [hx, -hy + 0.9, hz])
    : slab([-hx, -hy - 0.5, -hz], [hx, -hy + 10.87, hz])
  const fans = spec.fans
    .filter(({ role }) => !(liquid && role === spec.radiator.place))
    .map((spot) => ({ role: spot.role, box: fanBox(spot) }))
  const checks: Check[] = []

  /** Nächstes Hindernis in einer Richtung und der Platz bis dahin */
  const nearest = (
    part: THREE.Box3,
    axis: Axis,
    dir: 1 | -1,
    obstacles: THREE.Box3[]
  ) => {
    let best: { free: number; box: THREE.Box3 } | null = null
    for (const box of obstacles) {
      if (!facing(part, box, axis)) continue
      const free =
        dir > 0
          ? box.min[axis] - part.max[axis]
          : part.min[axis] - box.max[axis]
      // Was hinter dem Teil liegt, zählt nicht
      const behind =
        dir > 0
          ? box.max[axis] < part.min[axis] + 2
          : box.min[axis] > part.max[axis] - 2
      if (behind) continue
      if (!best || free < best.free) best = { free, box }
    }
    return best
  }
  const push = (
    id: string,
    label: string,
    hit: { free: number; box: THREE.Box3 } | null,
    part: THREE.Box3,
    [ok, tight]: [number, number],
    say: (free: number, state: FitState) => string
  ) => {
    if (!hit) return
    const state = grade(hit.free, ok, tight)
    checks.push({
      id,
      label,
      free: hit.free,
      state,
      text: say(hit.free, state),
      zone: state === "ok" ? null : between(part, hit.box),
    })
  }

  // ---------- Grafikkarte
  const ahead = [front, ...fans.map(({ box }) => box)]
  if (radiator) ahead.push(radiator)
  push(
    "karte-front",
    "Länge der Grafikkarte",
    nearest(card, "x", 1, ahead),
    card,
    [1, 0],
    (free) =>
      free >= 0
        ? `${mm(free)} Luft nach vorn`
        : `${mm(free)} zu lang für dieses Gehäuse`
  )
  if (vertical) {
    push(
      "karte-scheibe",
      "Kartenlüfter vor der Scheibe",
      { free: glass.min.z - card.max.z, box: glass },
      card,
      [2, 0.6],
      (free, state) =>
        free < 0
          ? `Karte steht ${mm(free)} in der Scheibe`
          : state === "ok"
            ? `${mm(free)} Abstand, die Lüfter bekommen genug Luft`
            : `nur ${mm(free)}, die Lüfter saugen fast an der Scheibe`
    )
  } else {
    push(
      "karte-scheibe",
      "Karte bis zur Scheibe",
      { free: glass.min.z - card.max.z, box: glass },
      card,
      [3.5, 0],
      (free, state) =>
        free < 0
          ? `Karte ist ${mm(free)} zu hoch`
          : state === "ok"
            ? `${mm(free)}, genug für das Stromkabel`
            : `${mm(free)}, das Stromkabel muss eng abknicken`
    )
    const below = nearest(card, "y", -1, [floor, ...fans.map(({ box }) => box)])
    const missing = input.slots - spec.slots
    if (missing > 0)
      checks.push({
        id: "karte-slots",
        label: "Slotblenden",
        free: null,
        state: "nein",
        text: `Karte belegt ${input.slots} Slots, das Gehäuse hat ${spec.slots}`,
        zone: below ? between(card, below.box) : null,
      })
    push(
      "karte-unten",
      "Unter der Grafikkarte",
      below,
      card,
      [1.5, 0],
      (free, state) =>
        free < 0
          ? `Karte stößt ${mm(free)} tief an`
          : state === "ok"
            ? `${mm(free)} Luft zum Ansaugen`
            : `${mm(free)}, die Lüfter saugen schlecht an`
    )
  }

  // ---------- Kühler
  push(
    "kuehler-scheibe",
    liquid ? "Pumpe bis zur Scheibe" : "Höhe des Kühlers",
    { free: glass.min.z - cooler.max.z, box: glass },
    cooler,
    [0.5, 0],
    (free, state) =>
      free < 0
        ? `${mm(free)} zu hoch, die Scheibe geht nicht zu`
        : state === "ok"
          ? `${mm(free)} bis zur Scheibe`
          : `nur ${mm(free)}, die Scheibe drückt fast auf den Kühler`
  )
  const over = fans.filter(({ role }) => role === "top").map(({ box }) => box)
  if (radiator && spec.radiator.place === "top") over.push(radiator)
  push(
    "kuehler-deckel",
    "Kühler unter dem Deckel",
    nearest(cooler, "y", 1, over.length ? over : [lid]),
    cooler,
    [0.5, 0],
    (free) => (free < 0 ? `${mm(free)} zu hoch` : `${mm(free)} bis oben`)
  )

  // ---------- Teile untereinander
  const pair = (
    id: string,
    label: string,
    a: THREE.Box3,
    b: THREE.Box3,
    [ok, tight]: [number, number],
    say: (free: number) => string
  ) => {
    // Kleinster Abstand über die Achsen, in denen sich beide gegenüberstehen
    let best: number | null = null
    for (const axis of AXES) {
      if (!facing(a, b, axis)) continue
      const gap = Math.max(b.min[axis] - a.max[axis], a.min[axis] - b.max[axis])
      best = best === null ? gap : Math.max(best, gap)
    }
    const inside = AXES.every((k) => a.min[k] < b.max[k] && b.min[k] < a.max[k])
    if (inside) {
      // Tiefe der Überschneidung, entlang der flachsten Achse
      best = -Math.min(
        ...AXES.map((k) => Math.min(a.max[k] - b.min[k], b.max[k] - a.min[k]))
      )
    }
    if (best === null || best > 4) return
    const state = grade(best, ok, tight)
    checks.push({
      id,
      label,
      free: best,
      state,
      text: say(best),
      zone: state === "ok" ? null : between(a, b),
    })
  }
  pair("karte-kuehler", "Karte und Kühler", card, cooler, [1, 0.2], (free) =>
    free < 0
      ? `Karte und Kühler überschneiden sich um ${mm(free)}`
      : `${mm(free)} dazwischen`
  )
  if (radiator) {
    pair(
      "ram-radiator",
      "RAM unter dem Radiator",
      ram,
      radiator,
      [0.5, 0],
      (free) =>
        free < 0
          ? `RAM ragt ${mm(free)} in den Radiator`
          : `${mm(free)} über dem RAM`
    )
    pair(
      "karte-radiator",
      "Karte und Radiator",
      card,
      radiator,
      [1, 0],
      (free) =>
        free < 0 ? `Überschneidung um ${mm(free)}` : `${mm(free)} dazwischen`
    )
  } else
    pair(
      "ram-kuehler",
      "RAM unter dem Kühler",
      ram,
      cooler,
      [0.3, 0],
      (free) =>
        free < 0 ? `RAM stößt ${mm(free)} an den Kühler` : `${mm(free)} Luft`
    )

  // ---------- Netzteil samt Steckern
  const plugs = 2.5
  const room = nearest(psu, "x", 1, [front, ...fans.map(({ box }) => box)])
  push(
    "netzteil",
    "Netzteil samt Kabeln",
    room && { free: room.free - plugs, box: room.box },
    psu,
    [1, 0],
    (free) =>
      free < 0
        ? `${mm(free)} zu wenig, die Stecker brauchen vorn etwa 25 mm`
        : `${mm(free)} frei hinter den Steckern`
  )

  // ---------- Riser
  const { riser } = input
  if (vertical && riser) {
    const short = riser.length - riser.shortest
    const state: FitState =
      short < 0 ? "nein" : riser.surplus > 1.5 ? "eng" : "ok"
    checks.push({
      id: "riser",
      label: "Länge des Risers",
      free: short,
      state,
      text:
        short < 0
          ? `${Math.ceil(-short)} cm zu kurz, er reicht nicht bis zur Karte`
          : riser.surplus > 1.5
            ? `${Math.round(riser.surplus)} cm zu lang, das Band staucht sich`
            : `passt, ${Math.round(short)} cm Spiel im Bogen`,
      // Hülle des Bands, damit auch dieser Fehler im Bild markiert ist
      zone:
        state === "ok"
          ? null
          : new THREE.Box3(
              new THREE.Vector3(
                riser.from,
                Math.min(...riser.points.map(([y]) => y)) - 0.3,
                Math.min(...riser.points.map(([, z]) => z)) - 0.3
              ),
              new THREE.Vector3(
                riser.to,
                Math.max(...riser.points.map(([y]) => y)) + 0.3,
                Math.max(...riser.points.map(([, z]) => z)) + 0.3
              )
            ),
    })
  }
  return checks
}

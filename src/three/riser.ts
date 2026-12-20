import * as THREE from "three"

import { add, box, compact, type Materials } from "./kit"

type P2 = [y: number, z: number]

/** Kontaktleiste einer Grafikkarte, gemessen ab dem Slotblech */
export const FINGERS = { from: 6.1, to: 14.6 } as const

const bezier = (p: P2[], t: number): P2 => {
  const u = 1 - t
  const [a, b, c, d] = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]
  return [
    a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0],
    a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1],
  ]
}
const lengthOf = (p: P2[]) => {
  let sum = 0
  let last = p[0]
  for (let i = 1; i <= 40; i++) {
    const next = bezier(p, i / 40)
    sum += Math.hypot(next[0] - last[0], next[1] - last[1])
    last = next
  }
  return sum
}

export type RiserPath = {
  points: P2[]
  /** Kürzester möglicher Weg in cm */
  shortest: number
  /** So viel Länge passt nicht mehr in den Bogen */
  surplus: number
}

/**
 * Weg des Flachbandkabels in der y-z-Ebene: senkrecht aus dem Slot heraus,
 * senkrecht in den Sockel unter der Karte hinein. Überschüssige Länge wölbt
 * sich nach oben in den Raum zwischen Board und Karte, solange er reicht.
 */
export const riserPath = (
  start: P2,
  end: P2,
  length: number,
  /** Raum, den der Bogen nicht verlassen darf: y von bis, z von bis */
  room: { y: [number, number]; z: [number, number] }
): RiserPath => {
  const reach = Math.max(1.2, Math.min(3.2, (end[1] - start[1]) * 0.45))
  // Überschuss wölbt sich nach oben, zwischen Board und Rückseite der Karte
  const shape = (bow: number): P2[] => [
    start,
    [start[0] + bow, start[1] + reach],
    [end[0] + bow * 1.15, end[1] - reach],
    end,
  ]
  const fits = (bow: number) => {
    const p = shape(bow)
    for (let i = 1; i < 24; i++) {
      const [py, pz] = bezier(p, i / 24)
      if (py < room.y[0] || py > room.y[1] || pz < room.z[0] || pz > room.z[1])
        return false
    }
    return true
  }
  const shortest = lengthOf(shape(0))
  // Größter Bogen, der noch Platz hat
  let most = 0
  for (let step = 16; step > 0.05; step /= 2)
    if (fits(most + step)) most += step
  let bow = 0
  if (length > shortest) {
    let [lo, hi] = [0, most]
    if (lengthOf(shape(hi)) <= length) bow = hi
    else {
      for (let i = 0; i < 24; i++) {
        const mid = (lo + hi) / 2
        if (lengthOf(shape(mid)) < length) lo = mid
        else hi = mid
      }
      bow = lo
    }
  }
  const points = shape(bow)
  return {
    points,
    shortest,
    surplus: Math.max(0, length - lengthOf(points)),
  }
}

/** Flaches Band mit Dicke entlang des Wegs, breit in x */
const ribbon = (path: P2[], from: number, to: number, thick = 0.12) => {
  const n = 64
  const pts = Array.from({ length: n + 1 }, (_, i) => bezier(path, i / n))
  const pos: number[] = []
  const idx: number[] = []
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)]
    const b = pts[Math.min(n, i + 1)]
    const [ty, tz] = [b[0] - a[0], b[1] - a[1]]
    const l = Math.hypot(ty, tz) || 1
    // Senkrecht zur Richtung in der y-z-Ebene
    const [ny, nz] = [-tz / l, ty / l]
    for (const s of [-1, 1])
      for (const x of [from, to])
        pos.push(x, p[0] + ny * s * thick * 0.5, p[1] + nz * s * thick * 0.5)
  })
  // Je Stützstelle vier Ecken: unten links, unten rechts, oben links, oben rechts
  for (let i = 0; i < n; i++) {
    const [a, b] = [i * 4, (i + 1) * 4]
    const quad = (p: number, q: number, r: number, s: number) =>
      idx.push(p, q, r, q, s, r)
    quad(a + 2, a + 3, b + 2, b + 3)
    quad(a + 1, a, b + 1, b)
    quad(a, a + 2, b, b + 2)
    quad(a + 3, a + 1, b + 3, b + 1)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
  geometry.setIndex(idx)
  geometry.computeVertexNormals()
  return geometry
}

/**
 * Riser samt Halterung für eine senkrecht stehende Karte. Koordinaten wie im
 * Gehäuse, x zeigt nach vorn, z zur Scheibe.
 */
export const riser = (
  m: Materials,
  {
    x,
    path,
    card,
  }: {
    /** Slotblech der Karte */
    x: number
    path: P2[]
    /** Unterkante der Karte und Ebene ihrer Platine */
    card: { y: number; z: number; height: number }
  }
) => {
  const g = new THREE.Group()
  const band = new THREE.MeshStandardMaterial({
    color: "#262c2f",
    roughness: 0.55,
    metalness: 0.25,
  })
  const [from, to] = [x + FINGERS.from + 0.1, x + FINGERS.to - 0.1]
  const mid = (from + to) / 2
  const g1 = new THREE.Mesh(ribbon(path, from, to), band)
  g1.castShadow = true
  g.add(g1)
  // Zwei dünne Streifen auf dem Band, wie die Abschirmung echter Riser
  for (const k of [0.25, 0.75])
    g.add(
      new THREE.Mesh(
        ribbon(
          path,
          from + (to - from) * k - 0.08,
          from + (to - from) * k + 0.08,
          0.14
        ),
        m.steel
      )
    )
  // Stecker im Slot des Boards
  const [sy, sz] = path[0]
  add(g, box(to - from + 0.6, 0.42, 1.7, 0.08), m.slot, mid, sy, sz - 0.8)
  // Sockel unter der Karte, sie steckt von oben darin
  const [ey, ez] = path[3]
  add(
    g,
    box(to - from + 0.9, 1.5, 1.4, 0.1),
    m.slot,
    mid,
    card.y - 0.75,
    card.z
  )
  add(
    g,
    box(to - from + 0.3, 0.12, 0.3, 0),
    m.black,
    mid,
    card.y - 0.02,
    card.z
  )
  add(
    g,
    box(to - from + 0.6, 0.5, Math.max(0.3, card.z - 0.7 - ez + 0.2), 0.05),
    m.slot,
    mid,
    ey,
    (ez + card.z - 0.7) / 2
  )
  // Halterung: Schiene unter dem Sockel und senkrechte Stütze am Heck
  const rail = to + 1.2 - (x + 0.6)
  add(
    g,
    box(rail, 0.3, 2.6, 0.06),
    m.steel,
    x + 0.6 + rail / 2,
    card.y - 1.65,
    card.z
  )
  add(
    g,
    box(0.25, card.height + 2.2, 2.6, 0.06),
    m.steel,
    x + 0.75,
    card.y + card.height / 2 - 0.5,
    card.z
  )
  compact(g)
  return g
}

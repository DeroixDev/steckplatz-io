import * as THREE from "three"

import { BOARD_AT, HOLES, IO_PORTS, TO_REAR } from "./board"
import { fan, type Rotor } from "./fans"
import {
  add,
  box,
  compact,
  decal,
  hole,
  label,
  type Materials,
  perforated,
  plate,
  repeat,
  roundRect,
  screwHeads,
  shapeOf,
  wordmark,
} from "./kit"
import { cutout, port } from "./ports"

type P2 = [number, number]
type P3 = [number, number, number]
const UP: P3 = [Math.PI / 2, 0, 0]
const path = (x: number, y: number, w: number, h: number, r = 0.1) =>
  roundRect(x, y, w, h, r, new THREE.Path()) as THREE.Path
const ring = (r: number, inner: number) => {
  const shape = new THREE.Shape().absarc(0, 0, r, 0, Math.PI * 2, false)
  ;(shape as THREE.Shape).holes.push(hole(0, 0, inner))
  return shape as THREE.Shape
}
/** Abstand der Kartenplätze nach ATX */
export const SLOT_PITCH = 2.032

export const CASE = { x: 45, y: 46, z: 22 } as const
/** Board-Ursprung im Koordinatensystem des Gehäuses */
export const MOUNT: P3 = [
  -CASE.x / 2 + BOARD_AT[0],
  CASE.y / 2 + BOARD_AT[1],
  -CASE.z / 2 + BOARD_AT[2],
]
/** Mitte des obersten genutzten Kartenplatzes, gleiche Höhe wie der Slot */
export const SLOT_TOP = MOUNT[1] - 18 - 1.33

/** Richtung, in die ein Lüfter die Luft bewegt */
export type Way = "-x" | "+y" | "-y" | "+z"
export type FanSpot = {
  role: "front" | "rear" | "side" | "bottom" | "top"
  at: P3
  way: Way
  /** Rahmenmaß in cm */
  size: number
}
/**
 * Maßblatt eines Gehäuses. Alles Weitere leitet `tower` daraus ab: Öffnungen,
 * Schrauben, Durchführungen, Scheiben und Lüfterplätze.
 */
export type CaseSpec = {
  size: { x: number; y: number; z: number }
  /** Platz hinter dem Träger. Ab etwa 9 cm sitzt dort das Netzteil. */
  behind: number
  front: "mesh" | "solid" | "glass"
  top: "mesh" | "solid"
  fans: FanSpot[]
  /** Kartenplätze an der Rückwand */
  slots: number
  holes: P2[]
  /** Linke Kante der senkrechten Durchführungen, gemessen vom Board */
  pass: number
  /** Platz für die Wasserkühlung */
  radiator: { place: "top" | "front"; length: 24 | 36 }
}

/** Mitte des Netzteils: unten in der Kammer oder hochkant hinter dem Träger */
export const psuAt = ({ size, behind }: CaseSpec): P3 =>
  behind > 8
    ? [-size.x / 2 + 7.8, -size.y / 2 + 9.2, -size.z / 2 + 5.35]
    : [-size.x / 2 + 7.8, -size.y / 2 + 5.3, -0.9]

/** Ursprung des Boards in einem Gehäuse */
export const mountOf = ({ size, behind }: CaseSpec): P3 => [
  -size.x / 2 + BOARD_AT[0],
  size.y / 2 + BOARD_AT[1],
  -size.z / 2 + behind + 0.6,
]
/** Das ATX-Gehäuse der Bauanleitung */
export const MIDI: CaseSpec = {
  size: CASE,
  behind: 2.8,
  front: "mesh",
  top: "mesh",
  fans: [
    ...[13.6, 0.8, -12].map((y): FanSpot => ({
      role: "front",
      at: [CASE.x / 2 - 1.9, y, -0.2],
      way: "-x",
      size: 12.4,
    })),
    {
      role: "rear",
      at: [-CASE.x / 2 + 1.4, CASE.y / 2 - 11.4, 3.9],
      way: "-x",
      size: 12,
    },
  ],
  slots: 7,
  holes: HOLES,
  pass: 25.9,
  radiator: { place: "top", length: 36 },
}
const TURNS: Record<Way, P3> = {
  "-x": [0, Math.PI / 2, 0],
  "+z": [0, Math.PI, 0],
  "+y": [Math.PI / 2, 0, 0],
  "-y": [-Math.PI / 2, 0, 0],
}

/** Gehäuse, Mitte im Ursprung, Rückwand bei -x, Glasseite bei +z */
export const tower = (
  m: Materials,
  spec: CaseSpec = MIDI,
  {
    blow = fan,
    without,
  }: {
    blow?: (m: Materials, size: number) => { group: THREE.Group; rotor: Rotor }
    /** Diese Plätze bleiben für den Radiator frei */
    without?: FanSpot["role"]
  } = {}
) => {
  const g = new THREE.Group()
  const glass = new THREE.Group()
  const cover = new THREE.Group()
  const rotors: Rotor[] = []
  const { x: X, y: Y, z: Z } = spec.size
  const [hx, hy, hz] = [X / 2, Y / 2, Z / 2]
  const [bx, by, bz] = mountOf(spec)
  /** Ebene des Trägers und, ob das Netzteil dahinter statt darunter sitzt */
  const back = bz - 0.6
  const split = spec.behind > 8
  const spots = spec.fans.filter(({ role }) => role !== without)

  const lid = new THREE.Group()
  const shelf = new THREE.Group()
  g.add(lid, shelf)
  // Deckel und Boden als Rahmen mit Wabenblech
  for (const s of [1, -1]) {
    const frame = roundRect(
      -hx - 0.4,
      -hz - 0.4,
      X + 1.8,
      Z + 0.8,
      1.1
    ) as THREE.Shape
    const open = s < 0 || spec.top === "mesh"
    if (open) frame.holes.push(path(-hx + 2.4, -hz + 2, X - 7, Z - 4, 0.6))
    const part = s > 0 ? lid : g
    add(
      part,
      plate(frame, 0.7, 0.14),
      m.shell,
      0,
      s * hy + (s > 0 ? 0.7 : 0),
      0,
      UP
    )
    if (!open) continue
    add(
      part,
      perforated(X - 6.8, Z - 3.8),
      m.mesh,
      -1.1,
      s * hy + s * 0.25,
      0,
      UP
    )
    // Innerer Rahmen, an dem der Filter einrastet
    const rim = roundRect(
      -hx + 2.2,
      -hz + 1.8,
      X - 6.6,
      Z - 3.6,
      0.7
    ) as THREE.Shape
    rim.holes.push(path(-hx + 2.6, -hz + 2.2, X - 7.4, Z - 4.4, 0.5))
    add(
      part,
      plate(rim, 0.2, 0.04),
      m.rubber,
      0,
      s * hy + (s > 0 ? 0.12 : 0.1),
      0,
      UP
    )
  }
  // Schienen für Lüfter oder Radiator im Deckel
  for (const z of [-5.2, 5.2]) {
    const bar = roundRect(-hx + 3, -0.6, X - 8.4, 1.2, 0.2) as THREE.Shape
    for (let i = 0; i < Math.floor((X - 9) / 4); i++)
      bar.holes.push(path(-hx + 3.8 + i * 4, -0.2, 3, 0.4, 0.19))
    add(lid, plate(bar, 0.12, 0.02), m.inner, 0, hy - 0.2, z, UP)
  }
  // Front: Säulen und je nach Modell Wabenblech, Platte oder Glas
  for (const z of spec.front === "glass"
    ? [-hz + 0.6, back - 0.5]
    : [-hz + 0.6, hz - 0.6])
    add(g, box(1.6, Y, 1.9, 0.5), m.shell, hx + 0.4, 0, z)
  for (const y of [-hy + 1, hy - 1])
    add(g, box(1.5, 2, Z - 1, 0.3), m.shell, hx + 0.4, y, 0)
  if (spec.front === "mesh")
    add(g, perforated(Z - 2.6, Y - 3.6), m.mesh, hx + 0.95, 0, 0, [
      0,
      Math.PI / 2,
      0,
    ])
  if (spec.front === "solid") {
    // Geschlossene Platte, Luft kommt nur durch die Schlitze an den Seiten
    add(g, box(0.7, Y - 2.4, Z - 2.2, 0.25), m.shell, hx + 1.15, 0, 0)
    add(g, box(0.06, Y - 2.4, 0.12, 0), m.rubber, hx + 1.5, 0, hz - 5.2)
    for (const s of [-1, 1])
      for (let k = 0; k < Math.floor((Y - 8) / 1.1); k++)
        add(
          g,
          box(1, 0.55, 0.08, 0),
          m.rubber,
          hx + 0.45,
          -hy + 4.4 + k * 1.1,
          s * (hz + 0.33)
        )
  }
  if (spec.front === "glass") {
    // Schmale Blende vor der Netzteilkammer, daneben Glas bis zur Ecke
    add(
      g,
      box(0.6, Y - 2.4, back + hz - 0.6, 0.2),
      m.shell,
      hx + 0.95,
      0,
      (back - hz) / 2
    )
    const wide = hz - back - 0.1
    const sheet = (shape: THREE.Shape, d: number) =>
      plate(shape, d, 0).applyMatrix4(
        new THREE.Matrix4().makeBasis(
          new THREE.Vector3(0, 0, 1),
          new THREE.Vector3(0, 1, 0),
          new THREE.Vector3(-1, 0, 0)
        )
      )
    const u = back + 0.35
    add(
      glass,
      sheet(roundRect(u, -hy + 1.1, wide, Y - 2.2, 0.3) as THREE.Shape, 0.4),
      m.glass,
      hx + 1.2,
      0,
      0
    ).castShadow = false
    const trim = roundRect(u, -hy + 1.1, wide, Y - 2.2, 0.3) as THREE.Shape
    trim.holes.push(path(u + 0.7, -hy + 1.8, wide - 1, Y - 3.6, 0.3))
    add(glass, sheet(trim, 0.03), m.rubber, hx + 0.8, 0, 0)
  }
  decal(
    g,
    split ? 5.4 : 7,
    split ? 0.7 : 0.9,
    wordmark("#8ea0a2"),
    split
      ? [hx + 1.27, -hy + 5, (back - hz) / 2]
      : [
          hx + (spec.front === "solid" ? 1.52 : 1.16),
          -hy + 1 + (spec.front === "solid" ? 2 : 0),
          0,
        ],
    [0, Math.PI / 2, 0]
  )
  const front = spec.fans.filter(({ role }) => role === "front")
  if (front.length) {
    const holder = roundRect(
      -hz + 0.5,
      -hy + 0.6,
      Z - 1,
      Y - 1.2,
      0.3
    ) as THREE.Shape
    for (const {
      at: [, y, z],
      size,
    } of front) {
      const a = size * 0.4371
      holder.holes.push(hole(-z, y, size * 0.4718))
      for (const p of [-a, a])
        for (const q of [-a, a])
          holder.holes.push(path(-z + p - 0.2, y + q - 0.45, 0.4, 0.9, 0.18))
    }
    // Form: u = -z, v = y
    add(g, plate(holder, 0.15, 0.02, 40), m.inner, hx - 0.55, 0, 0, [
      0,
      Math.PI / 2,
      0,
    ])
  }
  // Lüfter: Die offene Seite zeigt dorthin, wo die Luft herkommt
  for (const { role, at, way, size } of spots) {
    const f = blow(m, size)
    f.group.rotation.set(...TURNS[way])
    f.group.position.set(...at)
    g.add(f.group)
    rotors.push(f.rotor)
    const a = size * (role === "rear" ? 0.4375 : 0.4371)
    const heads = [-a, a].flatMap((p) => [-a, a].map((q): P2 => [p, q]))
    if (way === "-x")
      screwHeads(
        g,
        m,
        heads.map(([p, q]): P3 => [
          role === "rear" ? -hx - 0.3 : hx - 0.36,
          at[1] + q,
          at[2] + p,
        ]),
        [0, role === "rear" ? -Math.PI / 2 : Math.PI / 2, 0],
        role === "rear" ? 0.34 : 0.3
      )
    if (way === "+z")
      screwHeads(
        g,
        m,
        heads.map(([p, q]): P3 => [at[0] + p, at[1] + q, at[2] + 1.36]),
        [0, 0, 0],
        0.3
      )
    if (way === "+y")
      screwHeads(
        g,
        m,
        heads.map(([p, q]): P3 => [
          at[0] + p,
          at[1] + (role === "top" ? -1.36 : 1.36),
          at[2] + q,
        ]),
        [role === "top" ? Math.PI / 2 : -Math.PI / 2, 0, 0],
        0.3
      )
  }

  // ---------- Rückwand: alle Öffnungen aus den Maßen der Teile
  const rear = roundRect(-hz, -hy, Z, Y, 0.3) as THREE.Shape
  // Form: u = z, v = y
  rear.holes.push(path(bz - 0.1, by - 17.8, 4.5, 16, 0.12))
  const tail = spec.fans.find(({ role }) => role === "rear")!
  const [, fy, fz] = tail.at
  const fr = tail.size / 12
  // Lüftergitter: Sechsecke innerhalb des Kreises, dazu vier Langlöcher
  for (let i = -11; i <= 11; i++)
    for (let j = -Math.floor(8 * fr); j <= 8 * fr; j++) {
      const [z, y] = [fz + i * 0.66 + (j % 2 ? 0.33 : 0), fy + j * 0.57]
      if (Math.hypot(z - fz, y - fy) > 5.35 * fr) continue
      rear.holes.push(
        shapeOf(
          Array.from({ length: 6 }, (_, k): P2 => [
            z + Math.cos((k / 6) * Math.PI * 2 + Math.PI / 6) * 0.31,
            y + Math.sin((k / 6) * Math.PI * 2 + Math.PI / 6) * 0.31,
          ])
        ) as unknown as THREE.Path
      )
    }
  for (const a of [-5.25 * fr, 5.25 * fr])
    for (const b of [-5.25 * fr, 5.25 * fr])
      rear.holes.push(path(fz + a - 0.2, fy + b - 0.55, 0.4, 1.1, 0.19))
  // Netzteil: Ausschnitt lässt einen Rand mit den vier Schraublöchern stehen
  const [, py, pz] = psuAt(spec)
  rear.holes.push(
    shapeOf(
      (
        [
          [-6.3, -3.1],
          [-3.9, -3.1],
          [-3.9, -3.75],
          [6.2, -3.75],
          [6.2, 3.75],
          [-6.3, 3.75],
        ] as P2[]
      ).map(([u, v]): P2 => (split ? [pz + v, py - u] : [pz + u, py + v]))
    ) as unknown as THREE.Path
  )
  const slotY = (i: number) => by - 18 - 1.33 - i * SLOT_PITCH
  for (let i = 0; i < spec.slots; i++)
    rear.holes.push(path(bz + 0.1, slotY(i) - 0.62, 11.5, 1.24, 0.1))
  const rearWall = plate(rear, 0.25, 0.03, 20).applyMatrix4(
    new THREE.Matrix4().makeRotationY(-Math.PI / 2)
  )
  add(g, rearWall, m.shell, -hx, 0, 0)
  // Umgebogene Lasche, auf der die Slotblenden verschraubt werden
  const tabs = shapeOf([
    [slotY(spec.slots - 1) - 1.1, 0],
    [slotY(0) + 1.1, 0],
    [slotY(0) + 1.1, 1.3],
    [slotY(spec.slots - 1) - 1.1, 1.3],
  ])
  for (let i = 0; i < spec.slots; i++)
    tabs.holes.push(hole(slotY(i), 0.72, 0.18))
  add(
    g,
    plate(tabs, 0.15, 0.02, 14).applyMatrix4(
      new THREE.Matrix4().makeBasis(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(0, 0, -1)
      )
    ),
    m.shell,
    -hx,
    0,
    bz + 11.8
  )
  // Slotblenden mit Luftschlitzen, jede sitzt mit einer Schraube auf der Lasche
  const coverShape = roundRect(bz - 0.4, -0.92, 12.3, 1.84, 0.08) as THREE.Shape
  for (let i = 0; i < 12; i++)
    coverShape.holes.push(path(bz + 0.7 + i * 0.86, -0.42, 0.5, 0.84, 0.12))
  const coverSheet = plate(coverShape, 0.1, 0.015).applyMatrix4(
    new THREE.Matrix4().makeRotationY(-Math.PI / 2)
  )
  const slotCover = (
    parent: THREE.Object3D,
    x: number,
    y: number,
    withScrew: boolean
  ) => {
    add(parent, coverSheet.clone(), m.steel, x + 0.14, y, 0)
    add(parent, box(1.1, 1.8, 0.1, 0.02), m.steel, x + 0.6, y, bz + 11.87)
    if (withScrew) thumb(parent, m, [x + 0.72, y, bz + 11.94])
  }
  for (let i = 2; i < spec.slots; i++) slotCover(g, -hx, slotY(i), true)
  // Die beiden oberen weichen der Grafikkarte
  const covers = [0, 1].map((i) => {
    const item = new THREE.Group()
    slotCover(item, 0, 0, false)
    compact(item)
    item.position.set(-hx, slotY(i), 0)
    item.visible = false
    g.add(item)
    return item
  })

  // ---------- Anschlussblende: Wanne mit Rastnasen, Aussparungen aus IO_PORTS
  const shield = new THREE.Group()
  const inner = new THREE.Group()
  // u nach rechts (Board abwärts), v nach oben (weg vom Träger), Gesicht nach -x
  inner.applyMatrix4(
    new THREE.Matrix4().makeTranslation(-hx, by, bz).multiply(TO_REAR)
  )
  shield.add(inner)
  g.add(shield)
  const [u0, u1, v0, v1] = [1.88, 17.72, -0.02, 4.32]
  const panel = roundRect(u0, v0, u1 - u0, v1 - v0, 0.12) as THREE.Shape
  for (const { kind, u, v } of IO_PORTS)
    panel.holes.push(cutout(kind, u, v + 0.16, 0.07))
  add(inner, plate(panel, 0.07, 0.012, 20), m.tin, 0, 0, 0.16)
  // Seitenwände stecken im Ausschnitt, der Kragen liegt innen an
  const wall = (x: number, y: number, w: number, h: number) =>
    add(inner, box(w, h, 0.5, 0.01), m.tin, x, y, -0.06)
  wall((u0 + u1) / 2, v0 + 0.03, u1 - u0 - 0.1, 0.05)
  wall((u0 + u1) / 2, v1 - 0.03, u1 - u0 - 0.1, 0.05)
  wall(u0 + 0.03, (v0 + v1) / 2, 0.05, v1 - v0 - 0.1)
  wall(u1 - 0.03, (v0 + v1) / 2, 0.05, v1 - v0 - 0.1)
  const collar = roundRect(
    u0 - 0.38,
    v0 - 0.3,
    u1 - u0 + 0.76,
    v1 - v0 + 0.62,
    0.15
  ) as THREE.Shape
  collar.holes.push(
    path(u0 + 0.06, v0 + 0.06, u1 - u0 - 0.12, v1 - v0 - 0.12, 0.1)
  )
  add(inner, plate(collar, 0.05, 0.01), m.tin, 0, 0, -0.33)
  // Rastnasen schnappen hinter die Außenkante des Blechs
  const bumps: P3[] = []
  for (let i = 0; i < 9; i++)
    for (const v of [v0 - 0.015, v1 + 0.015])
      bumps.push([u0 + 1 + i * 1.73, v, 0.3 - 0.05])
  for (const u of [u0 - 0.015, u1 + 0.015])
    for (const v of [1, 2.15, 3.3]) bumps.push([u, v, 0.3 - 0.05])
  repeat(
    inner,
    new THREE.SphereGeometry(0.1, 14, 10).scale(1.6, 1, 0.8),
    m.tin,
    bumps
  )
  // Massefedern drücken innen auf die Buchsen
  for (const { kind, u, v } of IO_PORTS)
    if (
      kind.startsWith("usb") ||
      kind === "lan" ||
      kind === "hdmi" ||
      kind === "dp"
    )
      for (const s of [-1, 1])
        add(
          inner,
          box(0.22, 0.02, 0.42, 0),
          m.tin,
          u + s * 0.35,
          v + 0.16 + (kind === "lan" ? 0.78 : 0.4),
          -0.04,
          [0.35, 0, 0]
        )
  // Beschriftung eingeprägt, neben den Buchsen
  for (const { kind, u, v, label: text } of IO_PORTS)
    if (text)
      decal(
        inner,
        Math.max(0.5, text.length * 0.17),
        0.24,
        label(text, "#20282b", 0.82),
        [
          u,
          v + 0.16 + (kind === "lan" ? 0.86 : kind === "antenna" ? 0.66 : 0.53),
          0.236,
        ],
        [0, 0, 0],
        { density: 330 }
      )
  decal(inner, 2.6, 0.32, wordmark("#39464a"), [3.95, 3.75, 0.236], [0, 0, 0], {
    density: 300,
  })

  // ---------- Träger hinter dem Mainboard
  const floor = split ? -hy + 0.9 : -hy + 10.6
  const tray = roundRect(
    -hx + 0.3,
    floor,
    split ? X - 0.7 : X - 4.5,
    hy - 0.3 - floor,
    0.2
  ) as THREE.Shape
  const low = Math.max(by - 25.8, floor + 0.7)
  const grommets: [number, number, number, number][] = [
    [bx + spec.pass, by - 15.4, 2, 12.6],
    [bx + spec.pass, low, 2, by - 17 - low],
    [bx + 3.1, by + 0.5, 6.6, 1.7],
  ]
  for (const [x, y, w, h] of grommets) tray.holes.push(path(x, y, w, h, 0.8))
  // Seitliche Lüfter saugen durch den Träger aus der hinteren Kammer an
  for (const {
    role,
    at: [x, y],
    size,
  } of spec.fans)
    if (role === "side") tray.holes.push(hole(x, y, size * 0.4718))
  // Ausschnitt hinter dem Sockel, damit die Rückplatte erreichbar bleibt
  tray.holes.push(path(bx + 5, by - 14, 11.2, 11.8, 1))
  // Ösen für Kabelbinder
  for (const [x, y] of [
    [spec.pass + 0.3, -16.65],
    [spec.pass + 0.3, -28],
    [11, -30.6],
    [19, -30.6],
    [2, -30.6],
  ]) {
    if (by + y < floor + 0.6) continue
    tray.holes.push(path(bx + x, by + y, 0.35, 0.9, 0.1))
    tray.holes.push(path(bx + x + 0.8, by + y, 0.35, 0.9, 0.1))
  }
  add(g, plate(tray, 0.15, 0.03), m.inner, 0, 0, back)
  for (const [x, y, w, h] of grommets) {
    const s = roundRect(
      x - 0.25,
      y - 0.25,
      w + 0.5,
      h + 0.5,
      0.95
    ) as THREE.Shape
    s.holes.push(path(x + 0.15, y + 0.15, w - 0.3, h - 0.3, 0.65))
    add(g, plate(s, 0.4, 0.08), m.rubber, 0, 0, back - 0.15)
    // Geschlitzte Gummilippe
    const n = Math.floor(Math.max(w, h) / 1.1)
    for (let i = 0; i < n; i++)
      for (const k of [-1, 1])
        add(
          g,
          h > w
            ? box(w / 2 - 0.12, h / n - 0.06, 0.06, 0.02)
            : box(w / n - 0.06, h / 2 - 0.12, 0.06, 0.02),
          m.rubber,
          h > w ? x + w / 2 + (k * w) / 4 : x + (i + 0.5) * (w / n),
          h > w ? y + (i + 0.5) * (h / n) : y + h / 2 + (k * h) / 4,
          back + 0.06
        )
  }
  // Abstandshalter genau unter den Löchern des Boards: Sechskant mit Gewinde
  const post = ring(0.36, 0.15)
  const [trayTop, boardBack] = [back + 0.15, bz]
  repeat(
    g,
    new THREE.CylinderGeometry(0.36, 0.36, boardBack - trayTop - 0.04, 6),
    m.gold,
    spec.holes.map(([x, y]): P3 => [
      bx + x,
      by + y,
      (trayTop + boardBack) / 2 - 0.02,
    ]),
    UP
  )
  repeat(
    g,
    plate(post, 0.03, 0, 24),
    m.gold,
    spec.holes.map(([x, y]): P3 => [bx + x, by + y, boardBack - 0.035])
  )
  repeat(
    g,
    new THREE.CircleGeometry(0.15, 18),
    m.rubber,
    spec.holes.map(([x, y]): P3 => [bx + x, by + y, boardBack - 0.03])
  )
  // Prägung am Träger: welcher Punkt zu welchem Format gehört
  spec.holes.forEach(([x, y], i) =>
    decal(
      g,
      1,
      0.34,
      label(i % 3 === 2 ? "ATX" : i > 5 ? "ATX" : "A  M", "#8ea0a2", 0.8),
      [bx + x + 0.95, by + y + 0.5, trayTop + 0.012],
      [0, 0, 0],
      { density: 150 }
    )
  )
  const backPanel = new THREE.Group()
  const vents: [x: number, y: number, w: number, h: number][] = split
    ? [
        ...spec.fans
          .filter(({ role }) => role === "side")
          .map(({ at: [x, y], size }): [number, number, number, number] => [
            x,
            y,
            size,
            size,
          ]),
        [psuAt(spec)[0], psuAt(spec)[1], 13.6, 13.6],
      ]
    : []
  if (vents.length) {
    const sheet = roundRect(
      -hx + 0.3,
      -hy + 0.3,
      X - 0.6,
      Y - 0.6,
      0.3
    ) as THREE.Shape
    for (const [x, y, w, h] of vents) {
      sheet.holes.push(path(x - w / 2, y - h / 2, w, h, 0.8))
      add(backPanel, perforated(w + 0.4, h + 0.4), m.mesh, x, y, -hz)
    }
    add(backPanel, plate(sheet, 0.15, 0.03), m.shell, 0, 0, -hz - 0.12)
  } else
    add(backPanel, box(X - 0.6, Y - 0.6, 0.15, 0.05), m.shell, 0, 0, -hz - 0.05)
  for (const y of [-hy + 2.2, hy - 2.2])
    thumb(backPanel, m, [-hx + 0.9, y, -hz - 0.16], [Math.PI, 0, 0])
  g.add(backPanel)

  // Netzteilkammer: Ablage oben, Vorderseite abnehmbar
  if (!split) {
    const top = roundRect(
      -hx + 0.3,
      back + 0.25,
      X - 4.6,
      hz - back - 1.4,
      0.2
    ) as THREE.Shape
    for (let i = 0; i < 12; i++)
      top.holes.push(path(-hx + 5.6 + i * 1.1, back + 6.2, 0.55, 8, 0.26))
    add(shelf, plate(top, 0.15, 0.03), m.inner, 0, -hy + 10.72, 0, UP)
    const face = roundRect(
      -hx + 0.4,
      -hy + 0.4,
      X - 4.8,
      10.2,
      0.2
    ) as THREE.Shape
    face.holes.push(path(-hx + 4, -hy + 2.4, 12.6, 6.2, 0.6))
    add(cover, plate(face, 0.18, 0.04), m.inner, 0, 0, hz - 1.1)
    decal(cover, 12, 1.5, wordmark("#93a4a6"), [hx - 14.9, -hy + 5.6, hz - 0.9])
    add(
      cover,
      box(20, 0.12, 0.16, 0.04),
      m.glow,
      hx - 15.3,
      -hy + 10.1,
      hz - 0.95
    )
  }

  // Glasscheibe mit schwarzem Rand und vier Rändelschrauben
  const pane = roundRect(-hx + 0.2, -hy + 0.2, X - 0.4, Y - 0.4, 0.8)
  add(
    glass,
    plate(pane as THREE.Shape, 0.4, 0.06),
    m.glass,
    0,
    0,
    hz + 0.1
  ).castShadow = false
  const border = roundRect(
    -hx + 0.2,
    -hy + 0.2,
    X - 0.4,
    Y - 0.4,
    0.8
  ) as THREE.Shape
  border.holes.push(path(-hx + 1.1, -hy + 1.1, X - 2.2, Y - 2.2, 0.5))
  add(glass, plate(border, 0.03, 0), m.rubber, 0, 0, hz + 0.08)
  for (const x of spec.front === "glass" ? [-1] : [-1, 1])
    for (const y of [-1, 1]) {
      // Gewindebolzen am Gehäuse, Schraube an der Scheibe
      add(
        g,
        new THREE.CylinderGeometry(0.4, 0.4, 0.5, 6),
        m.steel,
        x * (hx - 1.6),
        y * (hy - 1.6),
        hz - 0.2,
        UP
      )
      thumb(
        glass,
        m,
        [x * (hx - 1.6), y * (hy - 1.6), hz + 0.5],
        [0, 0, 0],
        0.55
      )
    }

  // Oben vorn: Einschalter mit Lichtring, echte USB-Buchsen und Klinke
  add(
    lid,
    new THREE.CylinderGeometry(0.75, 0.75, 0.25, 48),
    m.steel,
    hx - 1.2,
    hy + 0.78,
    hz - 2.4
  )
  add(
    lid,
    new THREE.TorusGeometry(0.82, 0.07, 10, 56),
    m.glow,
    hx - 1.2,
    hy + 0.74,
    hz - 2.4,
    UP
  )
  for (const [kind, z] of [
    ["usb5", hz - 5],
    ["usb5", hz - 7],
    ["usbc", hz - 8.8],
    ["line", hz - 10.4],
  ] as const) {
    const item = port(m, kind, 1.2)
    item.rotation.set(-Math.PI / 2, 0, Math.PI / 2)
    item.position.set(hx - 1.2, hy + 0.725, z)
    lid.add(item)
  }

  // Füße mit Gummisohle
  for (const x of [-hx + 4, hx - 4]) {
    add(g, box(5, 1.6, Z - 1.4, 0.4), m.shell, x, -hy - 1.5, 0)
    add(g, box(4.6, 0.25, Z - 1.8, 0.1), m.rubber, x, -hy - 2.35, 0)
  }
  compact(shield)
  for (const part of [lid, shelf, cover, backPanel, glass]) compact(part)
  compact(g, [
    lid,
    shelf,
    shield,
    backPanel,
    ...covers,
    ...rotors.map(({ item }) => item),
  ])
  return {
    group: g,
    glass,
    cover,
    rotors,
    covers,
    shield,
    backPanel,
    lid,
    shelf,
  }
}

/** Rändelschraube, Auflage bei z = 0 */
const thumb = (
  parent: THREE.Object3D,
  m: Materials,
  at: P3,
  rotation: P3 = [0, 0, 0],
  r = 0.42
) => {
  const g = new THREE.Group()
  add(g, new THREE.CylinderGeometry(r, r, 0.36, 28), m.steel, 0, 0, 0.2, UP)
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2
    add(
      g,
      box(0.05, 0.05, 0.34, 0),
      m.anthracite,
      Math.cos(a) * r,
      Math.sin(a) * r,
      0.2,
      [0, 0, a]
    )
  }
  add(g, box(r * 1.1, 0.1, 0.04, 0), m.rubber, 0, 0, 0.38)
  add(g, box(0.1, r * 1.1, 0.04, 0), m.rubber, 0, 0, 0.38)
  g.position.set(...at)
  g.rotation.set(...rotation)
  parent.add(g)
  return g
}

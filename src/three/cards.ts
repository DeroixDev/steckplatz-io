import * as THREE from "three"

import { type Rotor, rotor } from "./fans"
import {
  add,
  ALONG_X,
  box,
  compact,
  decal,
  hole,
  label,
  type Materials,
  plate,
  random,
  repeat,
  roundRect,
  screwHeads,
  shapeOf,
  tube,
  wordmark,
} from "./kit"
import { cardBoard, cardBracket, gpu } from "./parts"

import { type CardId, type CardSpec, depthOf, presetOf } from "@/lib/sandbox"

export type { CardSpec } from "@/lib/sandbox"

type P3 = [number, number, number]
const path = (x: number, y: number, w: number, h: number, r = 0.1) =>
  roundRect(x, y, w, h, r, new THREE.Path()) as THREE.Path

/** Stromanschluss: Mitte auf der Oberkante und Zahl der Pins je Reihe */
export type CardPlug = { x: number; y: number; z: number; cols: number }
export type Card = {
  group: THREE.Group
  rotors: Rotor[]
  /** Länge, Höhe und Dicke ab Platine */
  size: P3
  plug: CardPlug
}

/** Klassische 8-Pin-Buchsen nebeneinander */
const eightPin = (
  g: THREE.Object3D,
  m: Materials,
  [x, y, z]: P3,
  count: number
) => {
  for (let k = 0; k < count; k++) {
    const cx = x + (k - (count - 1) / 2) * 1.95
    const shape = roundRect(-0.92, -0.55, 1.84, 1.1, 0.05) as THREE.Shape
    const gold: P3[] = []
    for (let i = 0; i < 8; i++) {
      const [u, v] = [-0.79 + (i % 4) * 0.42, i < 4 ? 0.06 : -0.36]
      shape.holes.push(path(u, v, 0.3, 0.3, i % 2 ? 0.02 : 0.08))
      gold.push([cx + u + 0.15, y - 0.4, z - v - 0.15])
    }
    add(g, plate(shape, 1.2, 0.02, 4), m.slot, cx, y - 1.1, z, [
      -Math.PI / 2,
      0,
      0,
    ])
    add(g, box(1.8, 0.1, 1.05, 0), m.rubber, cx, y - 1.05, z)
    repeat(g, box(0.08, 0.7, 0.08, 0), m.gold, gold)
  }
}

/** Zwölf große und vier kleine Kontakte */
const highPower = (g: THREE.Object3D, m: Materials, [x, y, z]: P3) => {
  const shape = roundRect(-1.12, -0.62, 2.24, 1.24, 0.06) as THREE.Shape
  const gold: P3[] = []
  for (let i = 0; i < 12; i++) {
    const [u, v] = [-0.75 + (i % 6) * 0.3, i < 6 ? -0.32 : 0]
    shape.holes.push(
      path(u - 0.115, v - 0.125, 0.23, 0.25, i % 2 ? 0.02 : 0.08)
    )
    gold.push([x + u, y - 0.5, z - v])
  }
  for (let i = 0; i < 4; i++)
    shape.holes.push(path(-0.4 + i * 0.2, 0.3, 0.13, 0.13, 0.02))
  add(g, plate(shape, 1.2, 0.02, 4), m.slot, x, y - 1.15, z, [
    -Math.PI / 2,
    0,
    0,
  ])
  add(g, box(2.2, 0.1, 1.2, 0), m.rubber, x, y - 1.1, z)
  repeat(g, box(0.08, 0.7, 0.08, 0), m.gold, gold)
}

type Blueprint = {
  length: number
  height: number
  /** Oberkante der Verkleidung über der Platine */
  depth: number
  fans: number
  radius: number
  /** Länge der Platine, danach ist der Kühler frei durchströmbar */
  board: number
}

/** Lamellen, Bodenplatte und Heatpipes */
const core = (g: THREE.Object3D, m: Materials, b: Blueprint, pipes: number) => {
  const n = Math.floor((b.length - 1.8) / 0.24)
  repeat(
    g,
    box(0.04, b.height - 1.3, b.depth - 2, 0),
    m.fin,
    Array.from({ length: n }, (_, i): P3 => [
      1 + i * 0.24,
      b.height / 2 + 0.1,
      b.depth / 2 - 0.45,
    ])
  )
  add(g, box(5.6, 5.4, 0.4, 0.05), m.nickel, 10.2, b.height / 2 - 0.4, 0.32)
  for (let i = 0; i < pipes; i++) {
    const y = 2 + (i * (b.height - 4)) / (pipes - 1)
    add(
      g,
      tube(
        [
          [1.5, y, b.depth - 1.8],
          [b.length / 2, y, b.depth - 1.75],
          [b.length - 1.1, y, b.depth - 1.8],
        ],
        0.24,
        30
      ),
      m.nickel
    )
  }
}

const spinners = (
  g: THREE.Object3D,
  m: Materials,
  b: Blueprint,
  blades: number,
  ringed: boolean
) => {
  const pitch = (b.length - 0.9) / b.fans
  return Array.from({ length: b.fans }, (_, i) => {
    const x = 0.55 + pitch * (i + 0.5)
    const r = rotor(m, b.radius - 0.1, {
      blades,
      depth: 1.15,
      hub: ringed ? 0.33 : 0.4,
      ring: ringed,
      grey: !ringed,
      speed: ringed && i % 2 ? -7 : 7,
    })
    r.item.position.set(x, b.height / 2, b.depth - 0.72)
    g.add(r.item)
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + 0.5
      add(
        g,
        box(b.radius * 0.95, 0.3, 0.16, 0.04),
        m.black,
        x + Math.cos(a) * b.radius * 0.52,
        b.height / 2 + Math.sin(a) * b.radius * 0.52,
        b.depth - 1.55,
        [0, 0, a]
      )
    }
    return { r, x }
  })
}

/** Einfache Karte: Kunststoffhaube, sichtbare Platine, kein Licht */
const budget = (m: Materials, b: Blueprint): Card => {
  const { fans } = b
  const g = new THREE.Group()
  cardBoard(g, m, b.board)
  core(g, m, b, 3)
  const { length: L, height: H, depth: D } = b
  // Haube aus einem Stück, mit gefrästen Kanten statt Metall
  const face = shapeOf([
    [0.5, 0.4],
    [1.2, 0],
    [L - 2, 0],
    [L, 1.6],
    [L, H],
    [0.5, H],
  ])
  const spin = spinners(g, m, b, 9, false)
  for (const { x } of spin) face.holes.push(hole(x, H / 2, b.radius))
  add(g, plate(face, 0.45, 0.12, 48), m.black, 0, 0, D - 0.45)
  for (const y of [0.25, H - 0.15])
    add(
      g,
      box(L - 2.4, 0.26, D - 1.5, 0.06),
      m.black,
      L / 2 - 0.4,
      y,
      D / 2 + 0.35
    )
  add(
    g,
    box(0.26, H - 2, D - 1.5, 0.06),
    m.black,
    L - 0.15,
    H / 2 + 0.7,
    D / 2 + 0.35
  )
  for (const { x } of spin) {
    add(
      g,
      new THREE.TorusGeometry(b.radius + 0.06, 0.06, 8, 72),
      m.rubber,
      x,
      H / 2,
      D
    )
    // Schräge Rippen in den Ecken, das einzige Zierelement
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++)
        add(
          g,
          box(1.1 - i * 0.22, 0.1, 0.06, 0),
          m.rubber,
          x + s * (b.radius * 0.86 + i * 0.1),
          H / 2 + s * (b.radius * 0.86 + 0.2 - i * 0.24),
          D + 0.02,
          [0, 0, -0.75]
        )
  }
  decal(
    g,
    4.6,
    0.6,
    wordmark("#9aa7a9", "#9aa7a9"),
    [5.6, H - 0.005, D / 2 + 0.4],
    [-Math.PI / 2, 0, 0],
    { density: 190 }
  )
  // Rückseite ohne Platte: Bauteile, Lötpunkte und das Kreuz hinter dem Chip
  const rnd = random(fans * 13 + Math.round(L))
  const parts: P3[] = []
  for (let i = 0; i < 170; i++)
    parts.push([1.4 + rnd() * (b.board - 3), 0.8 + rnd() * 9.4, -0.12])
  repeat(g, box(0.16, 0.09, 0.08, 0), m.ceramic, parts.slice(0, 110))
  repeat(g, box(0.1, 0.14, 0.08, 0), m.chip, parts.slice(110))
  for (let i = 0; i < 6; i++)
    add(
      g,
      box(1.1, 1.4, 0.1, 0.02),
      m.chip,
      6.1 + (i % 3) * 4.1,
      i < 3 ? 2 : 8.8,
      -0.13
    )
  for (const a of [0.78, -0.78])
    add(g, box(6.4, 0.7, 0.14, 0.05), m.steel, 10.2, H / 2 - 0.4, -0.2, [
      0,
      0,
      a,
    ])
  screwHeads(
    g,
    m,
    [-2, 2].flatMap((x) =>
      [-2, 2].map((y): P3 => [10.2 + x, H / 2 - 0.4 + y, -0.28])
    ),
    [Math.PI, 0, 0],
    0.24
  )
  decal(
    g,
    5,
    0.55,
    label(b.length < 24 ? "8 GB GDDR6" : "16 GB GDDR6", "#c4cfd1", 0.8),
    [b.board - 3.6, 1.6, -0.1],
    [0, Math.PI, Math.PI],
    { density: 200 }
  )
  // Zwei Buchsen ab etwa 24 cm, dann braucht die Karte mehr Strom
  const two = b.length >= 24
  const plug: CardPlug = {
    x: b.board - (two ? 2.6 : 1.6),
    y: H - 0.5,
    z: 0.9,
    cols: two ? 8 : 4,
  }
  eightPin(g, m, [plug.x, plug.y, plug.z], two ? 2 : 1)
  cardBracket(g, m)
  compact(
    g,
    spin.map(({ r }) => r.item)
  )
  return {
    group: g,
    rotors: spin.map(({ r }) => r),
    size: [L, H, D],
    plug,
  }
}

/** Karte aus Metall: große Lüfter, Rückplatte, Lichtkante */
const compactCard = (m: Materials, b: Blueprint): Card => {
  const g = new THREE.Group()
  const { length: L, height: H, depth: D } = b
  cardBoard(g, m, b.board)
  core(g, m, b, 6)
  const spin = spinners(g, m, b, 11, true)
  // Außenrahmen aus gebürstetem Aluminium, innen dunkle Blende
  const outer = shapeOf([
    [0.5, 1.2],
    [1.7, 0],
    [L - 2.2, 0],
    [L, 2.2],
    [L, H - 1.2],
    [L - 1.2, H],
    [2.7, H],
    [0.5, H - 2.2],
  ])
  const inner = shapeOf([
    [1, 1.4],
    [1.9, 0.5],
    [L - 2.4, 0.5],
    [L - 0.5, 2.4],
    [L - 0.5, H - 1.4],
    [L - 1.4, H - 0.5],
    [2.9, H - 0.5],
    [1, H - 2.4],
  ])
  outer.holes.push(
    shapeOf([
      [1.05, 1.42],
      [1.92, 0.55],
      [L - 2.42, 0.55],
      [L - 0.55, 2.42],
      [L - 0.55, H - 1.42],
      [L - 1.42, H - 0.55],
      [2.92, H - 0.55],
      [1.05, H - 2.42],
    ]) as unknown as THREE.Path
  )
  for (const { x } of spin) inner.holes.push(hole(x, H / 2, b.radius))
  add(g, plate(outer, 0.8, 0.14), m.alu, 0, 0, D - 0.8)
  add(g, plate(inner, 0.5, 0.06, 56), m.shroud, 0, 0, D - 0.62)
  const side = shapeOf([
    [0, 0],
    [0, D - 2.3],
    [0.45, D - 1.7],
    [0.95, D - 1.7],
    [0.95, D - 2],
    [0.4, D - 2.5],
    [0.4, 0],
  ])
  const rail = plate(side, L - 3, 0.05).applyMatrix4(ALONG_X)
  add(g, rail.clone(), m.alu, 1.6, 0, 0.9)
  add(g, rail, m.alu, L - 1.4, H, 0.9, [0, 0, Math.PI])
  for (const { x } of spin)
    add(
      g,
      new THREE.TorusGeometry(b.radius + 0.05, 0.08, 10, 90),
      m.copper,
      x,
      H / 2,
      D - 0.1
    )
  screwHeads(
    g,
    m,
    [
      [L / 2, 1.1],
      [L / 2, H - 1.1],
    ].map(([x, y]): P3 => [x, y, D - 0.1]),
    [0, 0, 0],
    0.22
  )
  // Rückplatte, hinter dem freien Ende offen
  const back = shapeOf([
    [0.2, 0.15],
    [L - 2, 0.15],
    [L - 0.2, 2],
    [L - 0.2, H - 1.2],
    [L - 1.2, H - 0.1],
    [0.2, H - 0.1],
  ])
  // Durchlass für die Abluft hinter dem Ende der Platine
  const vent = Math.min(8.6, H - 4.4)
  for (let x = b.board + 0.3; x + 0.48 < L - 1.2; x += 0.82)
    back.holes.push(path(x, 2.2, 0.48, vent, 0.22))
  back.holes.push(path(8.8, 4.3, 3, 3, 0.2))
  add(g, plate(back, 0.22, 0.05), m.alu, 0, 0, -0.64)
  add(g, box(5, 0.12, 0.05, 0), m.copper, 5, 10.6, -0.66)
  decal(
    g,
    7.6,
    1,
    wordmark("#20272a"),
    [6, 9.2, -0.66],
    [0, Math.PI, Math.PI],
    { density: 170 }
  )
  decal(
    g,
    4.2,
    0.45,
    label("16 GB GDDR7", "#20272a", 0.8),
    [4.3, 8.2, -0.66],
    [0, Math.PI, Math.PI],
    { density: 220 }
  )
  // Licht auf der sichtbaren Kante
  add(g, box(L * 0.48, 0.12, 0.2, 0.05), m.glow, L * 0.37, H + 0.03, D - 1.15)
  decal(
    g,
    6,
    0.85,
    wordmark("#ffffff"),
    [L - 4.8, H + 0.06, 2.3],
    [-Math.PI / 2, 0, 0],
    { glow: true, density: 170 }
  )
  const plug: CardPlug = { x: b.board - 3, y: H - 0.1, z: 0.95, cols: 6 }
  highPower(g, m, [plug.x, plug.y, plug.z])
  cardBracket(g, m)
  compact(
    g,
    spin.map(({ r }) => r.item)
  )
  return { group: g, rotors: spin.map(({ r }) => r), size: [L, H, D], plug }
}

/** Die vier fertigen Modelle, so wie sie die Bauanleitung zeigt */
const BUILT: Record<CardId, (m: Materials) => Card> = {
  "budget-2": (m) =>
    budget(m, {
      length: 20.4,
      height: 11.6,
      depth: 3.75,
      fans: 2,
      radius: 4.5,
      board: 18.4,
    }),
  "premium-2": (m) =>
    compactCard(m, {
      length: 25.2,
      height: 13,
      depth: 5,
      fans: 2,
      radius: 5.35,
      board: 17.6,
    }),
  "budget-3": (m) =>
    budget(m, {
      length: 28.2,
      height: 11.8,
      depth: 3.85,
      fans: 3,
      radius: 4.35,
      board: 21,
    }),
  "premium-3": (m) => ({
    ...gpu(m),
    size: [30.5, 12.6, 4.4],
    plug: { x: 17.4, y: 12.6, z: 0.95, cols: 6 },
  }),
}

/** Kelvin je Watt vom Chip zur Luft, aus Größe und Machart des Kühlers geschätzt */
export const resistanceOf = (spec: CardSpec) => {
  const preset = presetOf(spec)
  if (preset)
    return {
      "budget-2": 0.29,
      "premium-2": 0.175,
      "budget-3": 0.165,
      "premium-3": 0.12,
    }[preset]
  const fins =
    spec.length * Math.max(1, depthOf(spec.slots) - 1.3) * spec.height
  const r = (spec.style === "premium" ? 140 : 165) / fins
  return THREE.MathUtils.clamp(r, 0.09, 0.42)
}

/** Baut eine Karte mit genau diesen Maßen */
export const cardOf = (m: Materials, spec: CardSpec): Card => {
  const preset = presetOf(spec)
  if (preset) return BUILT[preset](m)
  const { length: L, height: H, fans } = spec
  const depth = depthOf(spec.slots)
  // Lüfter so groß, wie Länge und Höhe es zulassen
  const radius = Math.max(
    3.2,
    Math.min(H / 2 - 1.15, (L - 1.6) / fans / 2 - 0.3, 5.6)
  )
  const board = THREE.MathUtils.clamp(L * 0.72, 16.5, L - 2)
  return (spec.style === "budget" ? budget : compactCard)(m, {
    length: L,
    height: H,
    depth,
    fans,
    radius,
    board,
  })
}

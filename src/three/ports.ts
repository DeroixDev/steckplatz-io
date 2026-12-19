import * as THREE from "three"

import {
  add,
  box,
  hole,
  type Materials,
  plate,
  repeat,
  roundRect,
  shapeOf,
} from "./kit"

type P3 = [number, number, number]
const UP: P3 = [Math.PI / 2, 0, 0]

/**
 * Anschlussbuchsen in echten Maßen. Jede blickt nach +z, ihr Gesicht liegt bei
 * z = 0, der Körper reicht nach hinten. `cutout` ist die passende Aussparung.
 */
export type PortKind =
  | "usb2"
  | "usb5"
  | "usb10"
  | "usbc"
  | "hdmi"
  | "dp"
  | "lan"
  | "antenna"
  | "mic"
  | "line"
  | "speaker"
  | "button"

/** Umriss der Öffnung, um `gap` größer als die Buchse */
export const cutout = (
  kind: PortKind,
  x: number,
  y: number,
  gap = 0.05
): THREE.Path => {
  const rect = (w: number, h: number, r: number) =>
    roundRect(
      x - w / 2 - gap,
      y - h / 2 - gap,
      w + gap * 2,
      h + gap * 2,
      r,
      new THREE.Path()
    ) as THREE.Path
  if (kind === "usbc") return rect(0.92, 0.34, 0.2)
  if (kind === "hdmi") return rect(1.52, 0.58, 0.08)
  if (kind === "dp") return rect(1.64, 0.52, 0.06)
  if (kind === "lan") return rect(1.6, 1.34, 0.05)
  if (kind === "antenna") return hole(x, y, 0.34 + gap)
  if (kind === "button") return hole(x, y, 0.3 + gap)
  if (kind === "mic" || kind === "line" || kind === "speaker")
    return hole(x, y, 0.4 + gap)
  return rect(1.4, 0.64, 0.05)
}

const ringOf = (outer: THREE.Shape, inner: THREE.Path) => {
  outer.holes.push(inner)
  return outer
}

export const port = (m: Materials, kind: PortKind, depth = 1.5) => {
  const g = new THREE.Group()
  const shell = (
    outer: THREE.Shape,
    inner: THREE.Path,
    material: THREE.Material = m.nickel
  ) =>
    add(
      g,
      plate(ringOf(outer, inner), depth, 0.012, 10),
      material,
      0,
      0,
      -depth
    )
  const dark = (w: number, h: number, z = -0.85) =>
    add(g, box(w, h, 0.1, 0), m.rubber, 0, 0, z)

  if (kind === "usb2" || kind === "usb5" || kind === "usb10") {
    shell(
      roundRect(-0.7, -0.32, 1.4, 0.64, 0.05) as THREE.Shape,
      roundRect(-0.64, -0.26, 1.28, 0.52, 0.03, new THREE.Path()) as THREE.Path
    )
    dark(1.28, 0.52)
    const tongue = kind === "usb2" ? m.black : kind === "usb5" ? m.blue : m.red
    add(g, box(1.12, 0.2, 0.78, 0.02), tongue, 0, 0.09, -0.5)
    repeat(
      g,
      box(0.1, 0.02, 0.62, 0),
      m.gold,
      [-0.35, -0.11, 0.11, 0.35].map((x): P3 => [x, -0.02, -0.46])
    )
    // Federzungen im Blech
    for (const s of [-1, 1])
      add(g, box(0.26, 0.03, 0.5, 0), m.steel, s * 0.34, -0.245, -0.4)
  }

  if (kind === "usbc") {
    shell(
      roundRect(-0.46, -0.17, 0.92, 0.34, 0.168) as THREE.Shape,
      roundRect(-0.42, -0.13, 0.84, 0.26, 0.128, new THREE.Path()) as THREE.Path
    )
    dark(0.84, 0.26, -0.7)
    add(g, box(0.67, 0.07, 0.6, 0.02), m.black, 0, 0, -0.38)
    for (const s of [-1, 1])
      repeat(
        g,
        box(0.025, 0.01, 0.4, 0),
        m.gold,
        Array.from({ length: 12 }, (_, i): P3 => [
          -0.275 + i * 0.05,
          s * 0.037,
          -0.34,
        ])
      )
  }

  if (kind === "hdmi") {
    const trap = (k: number): [number, number][] => [
      [-0.76 + k, 0.29 - k],
      [-0.76 + k, -0.06],
      [-0.6 + k * 0.6, -0.29 + k],
      [0.6 - k * 0.6, -0.29 + k],
      [0.76 - k, -0.06],
      [0.76 - k, 0.29 - k],
    ]
    shell(shapeOf(trap(0)), shapeOf(trap(0.055)) as unknown as THREE.Path)
    dark(1.36, 0.44)
    add(g, box(1.06, 0.13, 0.72, 0.02), m.black, 0, 0.03, -0.46)
    repeat(
      g,
      box(0.03, 0.015, 0.55, 0),
      m.gold,
      Array.from({ length: 19 }, (_, i): P3 => [
        -0.45 + i * 0.05,
        i % 2 ? 0.1 : -0.04,
        -0.4,
      ])
    )
  }

  if (kind === "dp") {
    const body = (k: number): [number, number][] => [
      [-0.82 + k, 0.26 - k],
      [-0.82 + k, -0.04],
      [-0.6 + k * 0.6, -0.26 + k],
      [0.82 - k, -0.26 + k],
      [0.82 - k, 0.26 - k],
    ]
    shell(shapeOf(body(0)), shapeOf(body(0.055)) as unknown as THREE.Path)
    dark(1.5, 0.4)
    add(g, box(1.2, 0.12, 0.72, 0.02), m.black, 0.05, 0.02, -0.46)
    repeat(
      g,
      box(0.035, 0.015, 0.55, 0),
      m.gold,
      Array.from({ length: 20 }, (_, i): P3 => [
        -0.46 + i * 0.053,
        i % 2 ? 0.085 : -0.045,
        -0.4,
      ])
    )
  }

  if (kind === "lan") {
    // Öffnung mit Aussparung für die Rastnase
    const inside = shapeOf([
      [-0.59, 0.36],
      [-0.59, -0.34],
      [-0.32, -0.34],
      [-0.32, -0.46],
      [-0.17, -0.46],
      [-0.17, -0.56],
      [0.17, -0.56],
      [0.17, -0.46],
      [0.32, -0.46],
      [0.32, -0.34],
      [0.59, -0.34],
      [0.59, 0.36],
    ])
    shell(
      roundRect(-0.8, -0.67, 1.6, 1.34, 0.04) as THREE.Shape,
      inside as unknown as THREE.Path
    )
    dark(1.2, 0.95, -1.1)
    repeat(
      g,
      box(0.045, 0.03, 0.75, 0),
      m.gold,
      Array.from({ length: 8 }, (_, i): P3 => [
        -0.357 + i * 0.102,
        0.27,
        -0.55,
      ]),
      [0.35, 0, 0]
    )
    // Status-LEDs in den oberen Ecken
    add(g, box(0.3, 0.15, 0.05, 0.02), m.green, -0.56, 0.52, 0)
    add(g, box(0.3, 0.15, 0.05, 0.02), m.cableAccent, 0.56, 0.52, 0)
  }

  if (kind === "antenna") {
    // Schraubanschluss steht über die Blende hinaus
    add(
      g,
      new THREE.CylinderGeometry(0.46, 0.46, 0.14, 6),
      m.gold,
      0,
      0,
      0.07,
      UP
    )
    const tubeShape = new THREE.Shape().absarc(
      0,
      0,
      0.31,
      0,
      Math.PI * 2,
      false
    )
    ;(tubeShape as THREE.Shape).holes.push(hole(0, 0, 0.23))
    add(g, plate(tubeShape as THREE.Shape, 0.95, 0.01, 24), m.gold, 0, 0, 0)
    repeat(
      g,
      new THREE.TorusGeometry(0.315, 0.022, 6, 28),
      m.gold,
      Array.from({ length: 9 }, (_, i): P3 => [0, 0, 0.2 + i * 0.085])
    )
    add(
      g,
      new THREE.CylinderGeometry(0.23, 0.23, 0.5, 24),
      m.white,
      0,
      0,
      0.3,
      UP
    )
    add(
      g,
      new THREE.CylinderGeometry(0.05, 0.05, 0.36, 12),
      m.gold,
      0,
      0,
      0.6,
      UP
    )
    add(g, box(0.8, 0.8, depth, 0.03), m.steel, 0, 0, -depth / 2)
  }

  if (kind === "mic" || kind === "line" || kind === "speaker") {
    const color = { mic: m.pink, line: m.blue, speaker: m.green }[kind]
    const ring = new THREE.Shape().absarc(0, 0, 0.4, 0, Math.PI * 2, false)
    ;(ring as THREE.Shape).holes.push(hole(0, 0, 0.18))
    add(g, plate(ring as THREE.Shape, 0.35, 0.03, 24), color, 0, 0, -0.33)
    const lip = new THREE.Shape().absarc(0, 0, 0.225, 0, Math.PI * 2, false)
    ;(lip as THREE.Shape).holes.push(hole(0, 0, 0.175))
    add(g, plate(lip as THREE.Shape, 0.3, 0.01, 24), m.gold, 0, 0, -0.26)
    add(
      g,
      new THREE.CylinderGeometry(0.19, 0.19, 0.05, 20),
      m.rubber,
      0,
      0,
      -0.9,
      UP
    )
    add(g, box(1.1, 1.06, depth - 0.3, 0.03), m.black, 0, 0, -depth / 2 - 0.18)
  }

  if (kind === "button") {
    add(
      g,
      new THREE.CylinderGeometry(0.29, 0.29, 0.3, 24),
      m.black,
      0,
      0,
      -0.16,
      UP
    )
    add(
      g,
      new THREE.CylinderGeometry(0.19, 0.22, 0.12, 24),
      m.anthracite,
      0,
      0,
      0.03,
      UP
    )
    add(g, box(0.75, 0.75, depth - 0.2, 0.03), m.black, 0, 0, -depth / 2 - 0.2)
  }
  return g
}

import * as THREE from "three"

import { film } from "./film"
import {
  add,
  ALONG_X,
  box,
  compact,
  createPrint,
  decal,
  hole,
  label,
  type Line,
  type Materials,
  paint,
  plate,
  random,
  repeat,
  ribbons,
  roundRect,
  screw,
  screwHeads,
  shapeOf,
  sign,
  tube,
  wordmark,
} from "./kit"
import { port, type PortKind } from "./ports"

type P2 = [number, number]
type P3 = [number, number, number]
const UP: P3 = [Math.PI / 2, 0, 0]
const path = (x: number, y: number, w: number, h: number, r = 0.1) =>
  roundRect(x, y, w, h, r, new THREE.Path()) as THREE.Path

/**
 * Mainboard im ATX-Maß. Ursprung ist die Ecke oben an der Rückwand, x zeigt
 * zur Gehäusefront, y nach unten negativ, z aus dem Board heraus.
 */
export const W = 24.4
export const H = 30.5
const T = 0.16
/** Lage der Board-Ecke im Gehäuse, gemessen von der Ecke oben hinten */
export const BOARD_AT: P3 = [0.5, -3.6, 3.4]
export const SOCKET: P2 = [10.6, -8]
/** Abstand des Sockelhebels von der Sockelmitte, Haltefuß vom Drehpunkt */
const LEVER_X = 3.72
export const CATCH = 4.5
export const RAM_X = [17.3, 18.25, 19.2, 20.15]
export const SLOT_Y = -18
/** Befestigungspunkte nach ATX-Norm, dieselben nutzt der Träger im Gehäuse */
export const HOLES: P2[] = [0.65, 16.1, 23.35].flatMap((x) =>
  [-1, -16.75, -29.2].map((y): P2 => [x, y])
)
/** Gewinde für den Kühlerhalter, rund um den Sockel */
export const COOLER_NUTS: P2[] = [-2.9, 2.9].flatMap((x) =>
  [-4.2, 4.2].map((y): P2 => [SOCKET[0] + x, SOCKET[1] + y])
)

/**
 * Anschlüsse nach außen: `u` läuft an der Boardkante abwärts, `v` ist die Höhe
 * über der Platine. Blende und Board lesen dieselbe Liste, deshalb passen die
 * Aussparungen immer.
 */
export const IO_PORTS: {
  kind: PortKind
  u: number
  v: number
  label?: string
}[] = [
  { kind: "button", u: 3, v: 0.75, label: "FLASH" },
  { kind: "button", u: 3, v: 2.25, label: "CLR" },
  { kind: "hdmi", u: 4.9, v: 0.75, label: "HDMI" },
  { kind: "dp", u: 4.9, v: 2.25, label: "DP" },
  { kind: "usb2", u: 6.9, v: 0.62 },
  { kind: "usb2", u: 6.9, v: 1.48, label: "USB 2.0" },
  { kind: "usb5", u: 8.6, v: 0.62 },
  { kind: "usb5", u: 8.6, v: 1.48, label: "5G" },
  { kind: "usb10", u: 10.5, v: 0.62 },
  { kind: "usb10", u: 10.5, v: 1.48 },
  { kind: "lan", u: 10.5, v: 2.85, label: "2.5G LAN" },
  { kind: "usbc", u: 12.25, v: 0.5 },
  { kind: "usb10", u: 12.25, v: 1.48, label: "10G" },
  { kind: "antenna", u: 13.9, v: 0.9 },
  { kind: "antenna", u: 13.9, v: 2.4, label: "WLAN" },
  { kind: "mic", u: 15.6, v: 0.65 },
  { kind: "speaker", u: 15.6, v: 1.8 },
  { kind: "line", u: 15.6, v: 2.95, label: "AUDIO" },
]
/** Boardebene auf die Rückwand drehen: u nach rechts, v nach oben */
export const TO_REAR = new THREE.Matrix4().makeBasis(
  new THREE.Vector3(0, -1, 0),
  new THREE.Vector3(0, 0, 1),
  new THREE.Vector3(-1, 0, 0)
)

// ---------- Platine
const TRACE = "#26383a"
const TRACE_DIM = "#1c2a2c"
const SILK = "#c4cfd1"

/** Parallele Leiterbahnen entlang einer Linie, an Knicken sauber versetzt */
const bundle = (
  points: P2[],
  count: number,
  pitch = 0.085,
  width = 0.036,
  color = TRACE
): Line[] =>
  Array.from({ length: count }, (_, i) => {
    const off = (i - (count - 1) / 2) * pitch
    return {
      width,
      color,
      points: points.map(([x, y], k): P2 => {
        const [a, b] = [points[k - 1] ?? points[k], points[k + 1] ?? points[k]]
        const dirs = [
          [x - a[0], y - a[1]],
          [b[0] - x, b[1] - y],
        ].filter(([p, q]) => p || q)
        const [p, q] = dirs
          .map(([p, q]) => [p / Math.hypot(p, q), q / Math.hypot(p, q)])
          .reduce(([p, q], [r, s]) => [p + r, q + s], [0, 0])
        const len = Math.hypot(p, q)
        const [n0, n1] = [-q / len, p / len]
        const [p0, q0] = dirs[0]
        const l0 = Math.hypot(p0, q0)
        const cos = (-q0 / l0) * n0 + (p0 / l0) * n1
        return [x + (n0 * off) / cos, y + (n1 * off) / cos]
      }),
    }
  })

const BUNDLES: [points: P2[], count: number, color?: string][] = [
  // Sockel zu den RAM-Steckplätzen
  ...[-4.9, -5.9, -6.9, -7.9, -8.9, -9.9, -10.9].map((y, i): [P2[], number] => [
    [
      [13.9, y],
      [14.7, y],
      [15.2, y - 0.5 + (i % 2) * 0.2],
      [17, y - 0.5 + (i % 2) * 0.2],
    ],
    8,
  ]),
  ...[-5.2, -7.4, -9.6, -11.8].map((y): [P2[], number, string] => [
    [
      [17.6, y],
      [21.6, y],
    ],
    12,
    TRACE_DIM,
  ]),
  // Sockel zum M.2-Platz und zum Grafiksteckplatz
  [
    [
      [8.2, -11.4],
      [8.2, -12],
      [6.6, -13.6],
      [6.2, -13.6],
    ],
    8,
  ],
  [
    [
      [9.6, -11.4],
      [9.6, -12.6],
      [9, -13.2],
      [9, -17.4],
    ],
    16,
  ],
  [
    [
      [11.8, -11.4],
      [11.8, -12.4],
      [12.4, -13],
      [12.4, -17.4],
    ],
    16,
  ],
  // Sockel zum Chipsatz
  [
    [
      [13.5, -11.3],
      [14.9, -12.7],
      [14.9, -17],
      [16.9, -19],
      [16.9, -20.3],
    ],
    10,
  ],
  // Chipsatz nach außen
  [
    [
      [15.9, -19.5],
      [5, -19.5],
      [3.6, -18.1],
      [3.6, -17],
    ],
    9,
  ],
  [
    [
      [21.4, -21.4],
      [22.4, -20.8],
      [22.7, -20.8],
    ],
    6,
  ],
  [
    [
      [21.4, -23],
      [22.7, -23],
    ],
    8,
  ],
  [
    [
      [15.9, -24.4],
      [14.4, -24.4],
      [13.9, -24.9],
      [13.9, -25.2],
    ],
    8,
  ],
  [
    [
      [17.4, -27],
      [17.4, -27.6],
      [15.6, -28.2],
      [14.8, -28.9],
    ],
    6,
  ],
  [
    [
      [20.2, -27],
      [20.2, -28.8],
    ],
    6,
  ],
  // Ton: vom Codec zu den Buchsen, getrennt vom Rest
  [
    [
      [2.4, -22.6],
      [2.4, -21],
      [1.6, -20.2],
      [1.6, -17.4],
    ],
    7,
    TRACE_DIM,
  ],
  [
    [
      [2.2, -24.6],
      [2.2, -28.8],
    ],
    5,
    TRACE_DIM,
  ],
  // Versorgung vom 24-Pin-Stecker
  [
    [
      [22.4, -3],
      [21.4, -2],
      [17.2, -2],
    ],
    5,
    TRACE_DIM,
  ],
  [
    [
      [21.8, -14.8],
      [21.8, -19.6],
    ],
    9,
    TRACE_DIM,
  ],
  [
    [
      [5.8, -22.9],
      [4.6, -22.9],
      [4, -23.5],
      [4, -27.6],
    ],
    7,
    TRACE_DIM,
  ],
  [
    [
      [8.8, -26.6],
      [10.4, -26.6],
    ],
    5,
    TRACE_DIM,
  ],
]

const rectLine = (
  x: number,
  y: number,
  w: number,
  h: number,
  width = 0.03
): Line => ({
  width,
  color: SILK,
  points: [
    [x, y],
    [x + w, y],
    [x + w, y - h],
    [x, y - h],
    [x, y],
  ],
})

const face = (g: THREE.Object3D, m: Materials) => {
  const lines: Line[] = []
  const vias: P3[] = []
  const ends: P3[] = []
  // Kupferflächen unter der Versorgung, nur einen Hauch heller
  const pour = (x: number, y: number, w: number, h: number) =>
    lines.push({
      width: h,
      color: "#0f1c1e",
      points: [
        [x, y - h / 2],
        [x + w, y - h / 2],
      ],
      z: -0.002,
    })
  pour(4.3, -1.6, 12, 2.3)
  pour(6.2, -3.9, 1.5, 9.6)
  pour(21.4, -2.2, 2.4, 13)
  pour(0.5, -21, 3, 7.4)
  for (const [points, count, color] of BUNDLES) {
    const set = bundle(points, count, 0.085, 0.036, color)
    lines.push(...set)
    for (const { points: p } of set) {
      ends.push([...p[0], T + 0.006], [...p[p.length - 1], T + 0.006])
    }
  }
  // Durchkontaktierungen in Reihen, wo auf echten Boards die Lagen wechseln
  const grid = (x: number, y: number, nx: number, ny: number, p = 0.17) => {
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < ny; j++)
        vias.push([x + i * p, y - j * p + (i % 2) * p * 0.5, T + 0.006])
  }
  grid(6.5, -2.15, 8, 3)
  grid(15.5, -12.6, 4, 7)
  grid(4.6, -16.9, 6, 3)
  grid(14.9, -20.6, 4, 9)
  grid(5, -24, 20, 2)
  grid(21.7, -24.8, 5, 6)
  grid(9.4, -28.7, 4, 4)
  grid(17.7, -28.3, 8, 3)
  grid(1, -19.4, 5, 5)

  // Bestückungsdruck: Umrisse
  lines.push(
    rectLine(6.95, -4.35, 7.5, 7.5),
    rectLine(5.05, -14.1, 9.2, 2.6, 0.022),
    rectLine(10.75, -26.2, 2.5, 2.4, 0.022),
    rectLine(19.72, -28.9, 1.55, 0.86, 0.022),
    rectLine(14.05, -0.72, 1.06, 0.56, 0.022),
    rectLine(12.45, -0.72, 1.06, 0.56, 0.022)
  )
  for (const x of [6.9 + 2.5, 11.3])
    lines.push({
      width: 0.022,
      color: SILK,
      points: [
        [x, -14.1],
        [x, -14.35],
      ],
    })
  for (const [x, y] of HOLES)
    lines.push({
      width: 0.022,
      color: SILK,
      points: Array.from({ length: 33 }, (_, i): P2 => [
        x + Math.cos((i / 32) * Math.PI * 2) * 0.56,
        y + Math.sin((i / 32) * Math.PI * 2) * 0.56,
      ]),
    })
  const etched = add(g, ribbons(lines), m.trace, 0, 0, T + 0.004)
  etched.castShadow = false
  const ring = new THREE.RingGeometry(0.022, 0.05, 12)
  repeat(g, ring, m.tin, vias).castShadow = false
  repeat(g, new THREE.CircleGeometry(0.03, 10), m.tin, ends).castShadow = false

  const print = createPrint()
  const put = print.text
  put("CPU_FAN", 14.1, -1.5, 0.2)
  for (const [i, text] of POST_LEDS.entries())
    put(text, 22.95, -2.36 - i * 0.42, 0.2, { align: "right" })
  put("CPU_OPT", 12.5, -1.5, 0.2)
  put("EPS12V_1", 3.9, -1.82, 0.2)
  put("EPS12V_2", 6.1, -1.82, 0.2)
  for (const [i, t] of ["A1", "A2", "B1", "B2"].entries())
    put(t, RAM_X[i], -1.05, 0.22, { align: "center" })
  put("DDR5", 18.72, -16.9, 0.34, { align: "center" })
  put("A2 + B2 ZUERST", 18.72, -17.35, 0.2, { align: "center", weight: 600 })
  put("ATX_PWR", 21.75, -9, 0.22, { align: "center", turn: Math.PI / 2 })
  put("PCIE_1  x16  5.0", 9, -18.75, 0.22)
  put("PCIE_2  x4  4.0", 9, -26.35, 0.2)
  put("PCIE_3  x1", 8.8, -28, 0.2)
  put("M2_1  CPU  5.0 x4", 5.2, -16.95, 0.2)
  put("2260", 11.35, -13.9, 0.16, { weight: 600 })
  put("2280", 13.3, -13.9, 0.16, { weight: 600 })
  put("F_PANEL", 20.5, -28.62, 0.22, { align: "center" })
  put("+PLED-  +PWR-", 20.5, -30.02, 0.15, { align: "center", weight: 600 })
  put("HD_AUDIO", 1.7, -28.6, 0.2)
  put("F_USB2_1", 12.45, -28.6, 0.2)
  put("F_USB2_2", 14.25, -28.6, 0.2)
  put("SYS_FAN1", 9.75, -29.85, 0.18)
  put("F_USB5", 22.45, -15.9, 0.2, { align: "center", turn: Math.PI / 2 })
  put("SATA6G", 22.5, -22.4, 0.2, { align: "center", turn: Math.PI / 2 })
  put("BIOS", 14.2, -23.2, 0.18)
  put("2.5G", 4.6, -20.3, 0.18)
  put("AUDIO", 3.4, -21.9, 0.18)
  put("SP-ATX B850   REV 1.0", 4.75, -24.35, 0.22, { weight: 600 })
  put("CR2032", 12, -28.75, 0.16, { align: "center", weight: 600 })
  put("SOCKEL AM5", 10.7, -12.12, 0.2, { align: "center" })
  print.draw(wordmark("#dfe7e7"), 7.1, -23.75, 4.7, 0.6)
  for (const [i, n] of ["1", "2", "3", "4", "5", "6"].entries())
    put(`C${40 + i * 7}${n}`, 8.6 + i * 0.95, -13.2, 0.11, { weight: 500 })
  print.build(g, T + 0.009)
}

// ---------- Kleinteile
const connector = (
  g: THREE.Object3D,
  m: Materials,
  [x, y]: P2,
  [cols, rows]: P2,
  clip: "left" | "down",
  pitch = 0.42,
  depth = 1.15
) => {
  const [w, h] = [cols * pitch + 0.25, rows * pitch + 0.25]
  const shape = roundRect(-w / 2, -h / 2, w, h, 0.06) as THREE.Shape
  const spots: P3[] = []
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) {
      const [cx, cy] = [
        (i - (cols - 1) / 2) * pitch,
        (j - (rows - 1) / 2) * pitch,
      ]
      const r = pitch * 0.37
      // Jede zweite Kammer ist angeschrägt, so passt der Stecker nur richtig
      const cut = (i + j) % 2 ? 0.1 : 0.02
      shape.holes.push(
        shapeOf([
          [cx - r + cut, cy - r],
          [cx + r - cut, cy - r],
          [cx + r, cy - r + cut],
          [cx + r, cy + r],
          [cx - r, cy + r],
          [cx - r, cy - r + cut],
        ]) as unknown as THREE.Path
      )
      spots.push([x + cx, y + cy, T + 0.45])
    }
  add(g, plate(shape, depth, 0.02, 2), m.slot, x, y, T)
  add(g, box(w - 0.04, h - 0.04, 0.12, 0), m.rubber, x, y, T + 0.06)
  repeat(g, box(0.09, 0.09, 0.9, 0.02), m.gold, spots)
  // Rastnase für den Clip am Kabel
  if (clip === "left")
    add(g, box(0.16, 0.9, 0.2, 0.03), m.slot, x - w / 2 - 0.07, y, T + 0.82)
  else add(g, box(0.7, 0.16, 0.2, 0.03), m.slot, x, y - h / 2 - 0.07, T + 0.82)
}

const pins = (
  g: THREE.Object3D,
  m: Materials,
  x: number,
  y: number,
  cols: number,
  rows: number,
  { skip = [] as number[], shroud = false, wall = false } = {}
) => {
  const p = 0.254
  const spots: P3[] = []
  for (let i = 0; i < cols * rows; i++)
    if (!skip.includes(i))
      spots.push([x + (i % cols) * p, y - Math.floor(i / cols) * p, T + 0.42])
  const [cx, cy] = [x + ((cols - 1) * p) / 2, y - ((rows - 1) * p) / 2]
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++)
      add(
        g,
        box(p - 0.015, p - 0.015, 0.24, 0.045),
        m.slot,
        x + i * p,
        y - j * p,
        T + 0.12
      )
  repeat(g, box(0.064, 0.064, 0.84, 0.015), m.gold, spots)
  if (wall)
    add(g, box(cols * p * 0.5, 0.1, 0.8, 0.03), m.slot, cx, cy + 0.22, T + 0.4)
  if (shroud) {
    const s = roundRect(
      cx - cols * 0.127 - 0.2,
      cy - rows * 0.127 - 0.15,
      cols * p + 0.4,
      rows * p + 0.3,
      0.04
    ) as THREE.Shape
    s.holes.push(
      roundRect(
        cx - cols * 0.127 - 0.1,
        cy - rows * 0.127 - 0.06,
        cols * p + 0.2,
        rows * p + 0.12,
        0.02,
        new THREE.Path()
      ) as THREE.Path
    )
    add(g, plate(s, 0.8, 0.02), m.slot, 0, 0, T)
  }
}

/** Kühlkörper mit gefrästen Rillen, Profil entlang der kurzen Seite */
const grooved = (w: number, l: number, h: number, grooves: number) => {
  const pts: [number, number][] = [[0, 0]]
  const step = w / grooves
  pts.push([0, h * 0.72], [step * 0.35, h])
  for (let i = 0; i < grooves; i++) {
    const x = i * step
    if (i)
      pts.push(
        [x - step * 0.17, h],
        [x - step * 0.17, h * 0.5],
        [x + step * 0.17, h * 0.5],
        [x + step * 0.17, h]
      )
  }
  pts.push([w - step * 0.35, h], [w, h * 0.72], [w, 0])
  return plate(shapeOf(pts), l, 0.03)
}

/** Steckplatz mit Nut, entlang x, Mitte der Nut bei y */
const slot = (
  g: THREE.Object3D,
  m: Materials,
  x: number,
  y: number,
  length: number,
  { armored = false, key = 1.35, latch = true } = {}
) => {
  const body = shapeOf([
    [-0.36, 0],
    [0.36, 0],
    [0.36, 1],
    [0.12, 1.04],
    [0.085, 0.94],
    [0.085, 0.3],
    [-0.085, 0.3],
    [-0.085, 0.94],
    [-0.12, 1.04],
    [-0.36, 1],
  ])
  add(g, plate(body, length, 0.012, 2).applyMatrix4(ALONG_X), m.slot, x, y, T)
  // Steg in der Nut, er verhindert falsches Einstecken
  add(g, box(0.16, 0.2, 0.7, 0), m.slot, x + key, y, T + 0.62)
  for (const end of [0.06, length - 0.06])
    add(g, box(0.12, 0.2, 0.72, 0), m.slot, x + end, y, T + 0.62)
  const count = Math.floor((length - 0.4) / 0.1)
  repeat(
    g,
    box(0.045, 0.03, 0.5, 0),
    m.gold,
    Array.from({ length: count * 2 }, (_, i): P3 => [
      x + 0.22 + Math.floor(i / 2) * 0.1,
      y + (i % 2 ? 0.078 : -0.078),
      T + 0.66,
    ]).filter(([px]) => Math.abs(px - x - key) > 0.12)
  )
  if (armored) {
    for (const s of [-1, 1]) {
      const sheet = roundRect(0, 0, length, 0.98, 0.05) as THREE.Shape
      for (let i = 0; i < 6; i++)
        sheet.holes.push(
          roundRect(
            0.5 + i * ((length - 0.8) / 6),
            0.3,
            (length - 0.8) / 6 - 0.35,
            0.34,
            0.1,
            new THREE.Path()
          ) as THREE.Path
        )
      add(g, plate(sheet, 0.04, 0), m.nickel, x, y + s * 0.38 + 0.02, T, UP)
      for (let i = 0; i < 5; i++)
        add(
          g,
          box(0.3, 0.16, 0.04, 0.01),
          m.tin,
          x + 0.8 + i * ((length - 1.6) / 4),
          y + s * 0.45,
          T + 0.02
        )
    }
    for (const end of [0, length])
      add(g, box(0.04, 0.78, 0.98, 0), m.nickel, x + end, y, T + 0.49)
  }
  if (latch) {
    // Hebel, der die Karte am Ende festhält
    const hook = shapeOf([
      [0, 0],
      [0.85, 0],
      [0.95, 0.5],
      [0.8, 1.05],
      [0.45, 1.32],
      [0.3, 1.2],
      [0.42, 0.95],
      [0, 0.9],
    ])
    add(g, plate(hook, 0.62, 0.04, 6), m.slot, x + length, y + 0.31, T, UP)
    for (let i = 0; i < 3; i++)
      add(
        g,
        box(0.05, 0.5, 0.06, 0.01),
        m.rubber,
        x + length + 0.88 - i * 0.07,
        y,
        T + 0.72 + i * 0.13
      )
  }
}

/** Chip mit Beinchen an allen Seiten und Punkt an Pin 1 */
const chip = (
  g: THREE.Object3D,
  m: Materials,
  x: number,
  y: number,
  w: number,
  h: number,
  legs: [number, number]
) => {
  add(g, box(w, h, 0.13, 0.025), m.resin, x, y, T + 0.085)
  add(
    g,
    new THREE.CylinderGeometry(0.045, 0.045, 0.01, 14),
    m.rubber,
    x - w / 2 + 0.13,
    y + h / 2 - 0.13,
    T + 0.152,
    UP
  )
  const spots: [P3[], P3[]] = [[], []]
  for (const s of [-1, 1]) {
    for (let i = 0; i < legs[0]; i++)
      spots[0].push([
        x - w / 2 + ((i + 0.5) * w) / legs[0],
        y + s * (h / 2 + 0.03),
        T + 0.03,
      ])
    for (let i = 0; i < legs[1]; i++)
      spots[1].push([
        x + s * (w / 2 + 0.03),
        y - h / 2 + ((i + 0.5) * h) / legs[1],
        T + 0.03,
      ])
  }
  if (legs[0]) repeat(g, box(0.04, 0.12, 0.04, 0), m.tin, spots[0])
  if (legs[1]) repeat(g, box(0.12, 0.04, 0.04, 0), m.tin, spots[1])
}

/** Winzige Bauteile in geordneten Reihen, wie der Bestücker sie setzt */
const smd = (g: THREE.Object3D, m: Materials) => {
  const body: [P3[], P3[]] = [[], []]
  const caps: [P3[], P3[]] = [[], []]
  const ends: [P3[], P3[]] = [[], []]
  const row = (
    kind: "r" | "c",
    x: number,
    y: number,
    dx: number,
    dy: number,
    n: number,
    upright = false
  ) => {
    const o = upright ? 1 : 0
    for (let i = 0; i < n; i++) {
      const at: P3 = [x + dx * i, y + dy * i, T + 0.035]
      ;(kind === "r" ? body : caps)[o].push(at)
      for (const s of [-1, 1])
        ends[o].push([
          at[0] + (o ? 0 : s * 0.07),
          at[1] + (o ? s * 0.07 : 0),
          T + 0.036,
        ])
    }
  }
  const { SX, SY } = { SX: SOCKET[0], SY: SOCKET[1] }
  for (const s of [-1, 1]) {
    row("c", SX - 2.6, SY + s * 4 - 0.02, 0.3, 0, 18)
    if (s < 0) row("c", SX - 3.72, SY - 2, 0, 0.3, 12, true)
  }
  row("r", 14.2, -2.6, 0, -0.22, 6)
  row("c", 14.75, -2.6, 0, -0.22, 6)
  row("c", 16.65, -3, 0, -0.45, 26, true)
  for (const x of [17.78, 18.73, 19.68]) row("c", x, -2.6, 0, -0.95, 14, true)
  row("r", 20.95, -3.2, 0, -0.5, 24)
  row("c", 21.35, -4.4, 0, -0.8, 12)
  row("r", 5.4, -13.75, 0.28, 0, 10, true)
  row("c", 8.6, -13.65, 0.3, 0, 8, true)
  row("r", 6.2, -17.25, 0.32, 0, 26, true)
  row("c", 6.2, -18.75, 0.3, 0, 8, true)
  row("r", 15.55, -19.1, 0, -0.24, 5)
  row("c", 21.75, -20.2, 0, -0.3, 14)
  row("r", 22.1, -25.2, 0, -0.26, 7)
  row("c", 5.2, -22.9, 0.34, 0, 10, true)
  row("r", 5.2, -24.75, 0.3, 0, 26, true)
  row("c", 3.2, -22.6, 0, -0.28, 12)
  row("r", 3.55, -24.2, 0, -0.26, 14)
  row("c", 0.6, -19, 0.3, 0, 8, true)
  row("r", 0.6, -20.9, 0.28, 0, 6, true)
  row("r", 13.6, -26.5, 0.26, 0, 6, true)
  row("c", 13.6, -27.9, 0.26, 0, 5, true)
  row("r", 17.9, -27.4, 0.26, 0, 14, true)
  row("c", 4.8, -27.2, 0, -0.26, 8)
  row("r", 9.3, -27.4, 0, -0.24, 5)
  row("c", 21.9, -13.6, 0.26, 0, 7, true)
  for (const [o, [w, h]] of (
    [
      [0.1, 0.085],
      [0.085, 0.1],
    ] as const
  ).entries()) {
    repeat(g, box(w, h, 0.06, 0), m.chip, body[o])
    repeat(g, box(w, h, 0.07, 0), m.ceramic, caps[o])
    repeat(g, box(o ? h * 0.9 : 0.045, o ? 0.045 : h, 0.072, 0), m.tin, ends[o])
  }
}

/** Anzeigen für den Selbsttest, in der Reihenfolge, in der das Board prüft */
export const POST_LEDS = ["CPU", "DRAM", "VGA", "BOOT"]
const POST_COLORS = ["#ff3b30", "#ffc233", "#f4f8ff", "#3ddc84"]
const POST_CODES = ["", "15", "49", "d6", "A2"]

/**
 * Vier Debug-LEDs und eine zweistellige Anzeige am Boardrand. Beim Start
 * leuchten sie nacheinander, danach zeigt die Anzeige die CPU-Temperatur.
 */
const postPanel = (g: THREE.Object3D, m: Materials) => {
  const lamps = POST_COLORS.map((color, i) => {
    const y = -2.36 - i * 0.42
    const lamp = new THREE.MeshStandardMaterial({
      color: "#8b9394",
      emissive: color,
      emissiveIntensity: 0,
      roughness: 0.35,
    })
    add(g, box(0.36, 0.2, 0.07, 0.02), m.slot, 23.35, y, T + 0.035)
    add(g, box(0.2, 0.15, 0.09, 0.03), lamp, 23.35, y, T + 0.06)
    const shine = new THREE.Mesh(
      new THREE.CircleGeometry(0.55, 32),
      new THREE.MeshBasicMaterial({
        color,
        map: spark(),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      })
    )
    shine.position.set(23.35, y, T + 0.14)
    shine.visible = false
    g.add(shine)
    return { lamp, shine }
  })
  add(g, box(1.5, 1, 0.34, 0.04), m.slot, 22.6, -5.05, T + 0.17)
  const canvas = document.createElement("canvas")
  canvas.width = 264
  canvas.height = 176
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.32, 0.88),
    new THREE.MeshBasicMaterial({ map, toneMapped: false })
  )
  screen.position.set(22.6, -5.05, T + 0.352)
  g.add(screen)
  // Segmente a bis g als Bits, dazu die Zeichen, die hier vorkommen
  const SEGMENTS: Record<string, number> = {
    "1": 6,
    "2": 91,
    "3": 79,
    "4": 102,
    "5": 109,
    "6": 125,
    "8": 127,
    "9": 111,
    A: 119,
    d: 94,
  }
  const BARS = [
    [22, 10, 56, 14],
    [76, 20, 14, 62],
    [76, 92, 14, 62],
    [22, 150, 56, 14],
    [10, 92, 14, 62],
    [10, 20, 14, 62],
    [22, 80, 56, 14],
  ]
  let shown = "?"
  const write = (text: string) => {
    if (text === shown) return
    shown = text
    const ctx = canvas.getContext("2d")!
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.fillStyle = "#0a0606"
    ctx.fillRect(0, 0, 264, 176)
    for (const slot of [0, 1]) {
      ctx.setTransform(1, 0, -0.08, 1, 34 + slot * 110, 0)
      const bits = SEGMENTS[text[slot]] ?? 0
      BARS.forEach(([x, y, w, h], i) => {
        ctx.fillStyle = bits & (1 << i) ? "#ff5a36" : "#1d100e"
        ctx.fillRect(x, y, w, h)
      })
    }
    map.needsUpdate = true
  }
  write("")
  /** 0 aus, 1 bis 4 prüft die jeweilige Stufe, 5 läuft */
  return (stage: number) => {
    lamps.forEach(({ lamp, shine }, i) => {
      const on = stage === i + 1
      lamp.emissiveIntensity = on ? 2.4 : 0
      shine.visible = on
      shine.material.opacity = on ? 0.8 : 0
    })
    write(stage === 5 ? "38" : (POST_CODES[stage] ?? ""))
  }
}

/** Runder Lichtfleck */
let spot: THREE.Texture | null = null
const spark = () =>
  (spot ??= paint(64, 64, (ctx, w) => {
    const fade = ctx.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2)
    fade.addColorStop(0, "#fff")
    fade.addColorStop(0.25, "#777")
    fade.addColorStop(1, "#000")
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, w, w)
  }))

export const mainboard = (m: Materials) => {
  const g = new THREE.Group()
  const outline = roundRect(0, -H, W, H, 0.15) as THREE.Shape
  for (const [x, y] of HOLES) outline.holes.push(hole(x, y, 0.2))
  for (const [x, y] of COOLER_NUTS) outline.holes.push(hole(x, y, 0.16))
  add(g, plate(outline, T, 0, 24), m.pcb)
  face(g, m)
  smd(g, m)
  // Verzinnte Ringe mit Lötpunkten an den Schraublöchern
  repeat(
    g,
    new THREE.RingGeometry(0.2, 0.44, 32),
    m.tin,
    HOLES.map(([x, y]): P3 => [x, y, T + 0.007])
  )
  repeat(
    g,
    new THREE.SphereGeometry(0.045, 10, 6).scale(1, 1, 0.5),
    m.tin,
    HOLES.flatMap(([x, y]) =>
      Array.from({ length: 8 }, (_, i): P3 => [
        x + Math.cos((i / 8) * Math.PI * 2) * 0.36,
        y + Math.sin((i / 8) * Math.PI * 2) * 0.36,
        T + 0.01,
      ])
    )
  )
  const screws = HOLES.map(([x, y]) => {
    const item = screw(m)
    item.position.set(x, y, T + 0.02)
    g.add(item)
    return item
  })
  // Gewindebuchsen des Kühlerhalters
  for (const [x, y] of COOLER_NUTS) {
    const nut = new THREE.Shape().absarc(0, 0, 0.3, 0, Math.PI * 2, false)
    ;(nut as THREE.Shape).holes.push(hole(0, 0, 0.16))
    add(g, plate(nut as THREE.Shape, 0.12, 0.02, 24), m.nickel, x, y, T)
  }

  const lit = new THREE.Group()
  const post = postPanel(lit, m)

  // ---------- Anschlüsse nach außen
  for (const { kind, u, v } of IO_PORTS) {
    const item = port(m, kind, 2.3)
    item.applyMatrix4(
      new THREE.Matrix4().makeTranslation(-0.58, -u, T + v).multiply(TO_REAR)
    )
    g.add(item)
  }
  // Abdeckung darüber, hinten offen für die Buchsen
  const cover = plate(
    shapeOf([
      [0.2, 0],
      [0.2, 3.7],
      [0.45, 3.95],
      [2.5, 4.15],
      [4.1, 2.9],
      [4.1, 0],
    ]),
    14.2,
    0.07
  )
  add(g, cover, m.anthracite, 0, -1.75, T, UP)
  const slope = -Math.atan2(0.2, 2.05)
  for (let i = 0; i < 7; i++)
    add(
      g,
      box(0.07, 3.2, 0.06, 0.02),
      i === 6 ? m.copper : m.rubber,
      0.85 + i * 0.2,
      -14.6,
      T + 4.08 + i * 0.0195,
      [0, slope, -0.5]
    )
  decal(
    g,
    8,
    1.05,
    wordmark("#dfe7e7"),
    [1.5, -7.2, T + 4.14],
    [0, slope, Math.PI / 2],
    { density: 150 }
  )
  add(g, box(0.1, 10, 0.1, 0.04), m.glow, 3.86, -8, T + 3.24)
  screwHeads(g, m, [[0.95, -2.4, T + 4.03]], [0, 0, 0], 0.2)

  // ---------- Spannungsversorgung
  add(g, grooved(2, 11.2, 2.7, 6), m.anthracite, 4.35, -2.3, T + 0.25, UP)
  add(g, grooved(1.7, 8.6, 2.1, 5), m.anthracite, 6.6, -3.62, T + 0.25, [
    Math.PI / 2,
    Math.PI / 2,
    0,
  ])
  add(
    g,
    tube(
      [
        [5.3, -4, 1.1],
        [5.4, -2.9, 1.1],
        [6.2, -2.85, 1.1],
        [7.4, -2.85, 1.1],
      ],
      0.3,
      40,
      0.3
    ),
    m.copper
  )
  // Spulen: Würfel mit umlaufender Fuge und Anschlussfahnen
  const coil = (spots: P3[], [w, h]: P2) => {
    repeat(
      g,
      box(w, h, 0.34, 0.05),
      m.ferrite,
      spots.map(([x, y]): P3 => [x, y, T + 0.19])
    )
    repeat(
      g,
      box(w - 0.05, h - 0.05, 0.36, 0.07),
      m.resin,
      spots.map(([x, y]): P3 => [x, y, T + 0.46])
    )
    const wide = w > h
    repeat(
      g,
      box(wide ? 0.08 : w * 0.5, wide ? h * 0.5 : 0.08, 0.1, 0.01),
      m.tin,
      spots.flatMap(([x, y]) =>
        [-1, 1].map((s): P3 => [
          x + (wide ? (s * w) / 2 : 0),
          y + (wide ? 0 : (s * h) / 2),
          T + 0.06,
        ])
      )
    )
  }
  coil(
    Array.from({ length: 8 }, (_, i): P3 => [6.82, -4.5 - i * 0.98, 0]),
    [0.68, 0.86]
  )
  coil(
    Array.from({ length: 6 }, (_, i): P3 => [8.1 + i * 1, -3.95 + 0.02, 0]),
    [0.86, 0.5]
  )
  const caps: P2[] = [
    ...Array.from({ length: 6 }, (_, i): P2 => [15.75, -3.2 - i * 0.85]),
    ...Array.from({ length: 5 }, (_, i): P2 => [8.6 + i * 1.02, -12.68]),
    ...Array.from({ length: 3 }, (_, i): P2 => [
      22,
      -12.4 - i * 0 + i * 0,
    ]).slice(0, 1),
    [22.9, -13.2],
    [21.9, -18.6],
    [4.7, -21.3],
  ]
  // Feststoffkondensatoren: Aluminiumbecher mit schwarzer Markierung
  repeat(
    g,
    box(0.72, 0.72, 0.1, 0.06),
    m.black,
    caps.map(([x, y]): P3 => [x, y, T + 0.05])
  )
  repeat(
    g,
    new THREE.CylinderGeometry(0.32, 0.32, 0.72, 32),
    m.alu,
    caps.map(([x, y]): P3 => [x, y, T + 0.45]),
    UP
  )
  repeat(
    g,
    new THREE.CircleGeometry(0.3, 24, 0, Math.PI * 0.62),
    m.resin,
    caps.map(([x, y]): P3 => [x, y, T + 0.814])
  ).castShadow = false
  // Audio-Kondensatoren in Gold
  const audio: P2[] = [
    [1, -23.2],
    [1, -24.1],
    [1, -25],
    [1.8, -25.5],
    [1, -25.9],
    [1.8, -26.4],
  ]
  repeat(
    g,
    new THREE.CylinderGeometry(0.28, 0.28, 0.6, 28),
    m.gold,
    audio.map(([x, y]): P3 => [x, y, T + 0.36]),
    UP
  )
  repeat(
    g,
    box(0.62, 0.62, 0.08, 0.05),
    m.black,
    audio.map(([x, y]): P3 => [x, y, T + 0.04])
  )

  // ---------- Sockel
  const [sx, sy] = SOCKET
  add(g, box(6.4, 6.6, 0.4, 0.08), m.slot, sx, sy, T + 0.2)
  add(g, box(4.1, 4.1, 0.02, 0), m.resin, sx, sy, T + 0.405)
  const contact: P3[] = []
  for (let i = 0; i < 37; i++)
    for (let j = 0; j < 37; j++)
      if (Math.abs(i - 18) > 4 || Math.abs(j - 18) > 4)
        contact.push([sx + (i - 18) * 0.104, sy + (j - 18) * 0.104, T + 0.435])
  repeat(
    g,
    box(0.034, 0.066, 0.05, 0),
    m.gold,
    contact,
    [0.5, 0, 0.5]
  ).castShadow = false
  // Rand, in den die CPU sinkt, mit Nasen für die Kerben und Dreieck
  const rim = roundRect(-2.35, -2.35, 4.7, 4.7, 0.2) as THREE.Shape
  rim.holes.push(
    shapeOf([
      [-2.03, -2.03],
      [-0.86, -2.03],
      [-0.86, -1.85],
      [-0.54, -1.85],
      [-0.54, -2.03],
      [2.03, -2.03],
      [2.03, 2.03],
      [-0.54, 2.03],
      [-0.54, 1.85],
      [-0.86, 1.85],
      [-0.86, 2.03],
      [-2.03, 2.03],
    ]) as unknown as THREE.Path
  )
  add(g, plate(rim, 0.14, 0.02), m.slot, sx, sy, T + 0.39)
  add(
    g,
    plate(
      shapeOf([
        [-2.32, -2.32],
        [-2, -2.32],
        [-2.32, -2],
      ]),
      0.02,
      0
    ),
    m.gold,
    sx,
    sy,
    T + 0.53
  )

  // Halterahmen, klappt um seine obere Kante auf
  const frame = new THREE.Group()
  frame.position.set(sx, sy + 3, T + 0.56)
  const ring = roundRect(-3, -6.1, 6, 6.2, 0.25) as THREE.Shape
  ring.holes.push(
    roundRect(-1.72, -4.72, 3.44, 3.44, 0.15, new THREE.Path()) as THREE.Path
  )
  add(frame, plate(ring, 0.16, 0.03), m.steel, 0, 0, 0)
  add(frame, box(1.3, 0.7, 0.12, 0.04), m.steel, 1.9, -6.3, 0.06)
  for (const x of [-2.1, 2.1])
    add(
      frame,
      new THREE.CylinderGeometry(0.16, 0.16, 1.2, 16),
      m.steel,
      x,
      0.06,
      0.06,
      [0, 0, Math.PI / 2]
    )
  decal(frame, 2.6, 0.34, wordmark("#4b5459"), [0, -0.62, 0.175])
  g.add(frame)
  // Schwarze Schutzkappe, sitzt ab Werk im Rahmen
  const cap = new THREE.Group()
  cap.position.set(0, -3, 0.12)
  add(cap, box(3.9, 3.9, 0.22, 0.08), m.black, 0, 0, 0.05)
  for (let i = 0; i < 5; i++)
    add(cap, box(2.4, 0.1, 0.06, 0.02), m.rubber, 0, -0.5 + i * 0.25, 0.18)
  add(cap, box(1.2, 0.5, 0.16, 0.05), m.black, 0, -2.05, 0.1)
  cap.visible = false
  frame.add(cap)

  // Grundblech des Halters: trägt Scharnier, Lager und Haltefuß
  const base = roundRect(-3.5, -3.75, 7.9, 7.55, 0.3) as THREE.Shape
  base.holes.push(path(-3.22, -3.32, 6.44, 6.64, 0.1))
  add(g, plate(base, 0.06, 0.015), m.steel, sx, sy, T)
  // Lageraugen: hier drehen Rahmen und Hebel
  const loop = new THREE.Shape().absarc(0, 0, 0.2, 0, Math.PI * 2, false)
  ;(loop as THREE.Shape).holes.push(hole(0, 0, 0.1))
  const eye = plate(loop as THREE.Shape, 0.12, 0.02, 24).applyMatrix4(
    new THREE.Matrix4().makeRotationY(Math.PI / 2)
  )
  for (const x of [-2.85, -1.35, 1.35, 2.75, 3.12]) {
    const y = x > 2.5 ? 2.9 : 3.06
    const z = 0.62
    add(g, eye.clone(), m.steel, sx + x - 0.06, sy + y, z)
    add(
      g,
      box(0.12, 0.3, z - T - 0.12, 0.02),
      m.steel,
      sx + x,
      sy + y,
      (z + T) / 2 - 0.06
    )
  }

  // Hebel, dreht um seine Achse neben dem Rahmen
  const lever = new THREE.Group()
  lever.position.set(sx + LEVER_X, sy + 2.9, 0.62)
  add(
    lever,
    tube(
      [
        [-0.75, 0, 0],
        [-0.12, 0, 0],
        [0, -0.14, 0],
        [0, -5.5, 0],
        [0.1, -5.95, 0.08],
        [0.5, -6.25, 0.12],
        [0.95, -6.25, 0.12],
      ],
      0.085,
      70,
      0.15
    ),
    m.nickel
  )
  // Griff mit Kunststoffkappe
  add(
    lever,
    new THREE.CapsuleGeometry(0.15, 0.55, 8, 18),
    m.black,
    0.85,
    -6.25,
    0.12,
    [0, 0, Math.PI / 2]
  )
  g.add(lever)

  // Haltefuß: steht innen neben dem Hebel, die Nase greift von oben über ihn
  // und ist außen nach unten gebogen. Der Hebel muss also unter ihr hindurch.
  const catcher = new THREE.Group()
  catcher.position.set(sx + LEVER_X, sy + 2.9 - CATCH, 0)
  const hook = shapeOf([
    [-0.34, T],
    [-0.34, 0.8],
    [-0.28, 0.86],
    [0.2, 0.86],
    [0.3, 0.8],
    [0.36, 0.66],
    [0.29, 0.63],
    [0.22, 0.745],
    [0.16, 0.775],
    [-0.2, 0.775],
    [-0.24, 0.73],
    [-0.24, T],
  ])
  add(catcher, plate(hook, 0.7, 0.02), m.steel, 0, 0.35, 0, UP)
  add(catcher, box(0.5, 1.1, 0.07, 0.02), m.steel, -0.2, 0, T + 0.045)
  g.add(catcher)
  screwHeads(
    g,
    m,
    [
      [-3.5, 2.7],
      [-3.5, -2.7],
    ].map(([x, y]): P3 => [sx + x, sy + y, T + 0.08]),
    [0, 0, 0],
    0.24
  )

  // ---------- RAM-Steckplätze
  /** Je Slot die obere und untere Klammer, gedreht um die x-Achse */
  const latches: [THREE.Group, THREE.Group][] = []
  const trough = shapeOf([
    [-0.31, 0],
    [0.31, 0],
    [0.31, 0.6],
    [0.12, 0.64],
    [0.09, 0.56],
    [0.09, 0.14],
    [-0.09, 0.14],
    [-0.09, 0.56],
    [-0.12, 0.64],
    [-0.31, 0.6],
  ])
  const clip = (s: 1 | -1) => {
    const pts: P2[] = [
      [-0.22, 0],
      [0.22, 0],
      [0.26, 0.78],
      [0.52, 1.14],
      [0.46, 1.3],
      [0.2, 1.3],
      [0.02, 1.1],
      [-0.32, 1.12],
      [-0.34, 0.94],
      [-0.12, 0.84],
      [-0.22, 0.5],
    ]
    return plate(
      shapeOf(s > 0 ? pts : pts.map(([y, z]): P2 => [-y, z]).reverse()),
      0.46,
      0.035,
      4
    )
      .applyMatrix4(ALONG_X)
      .translate(-0.23, 0, 0)
  }
  const gold: P3[] = []
  for (const [i, x] of RAM_X.entries()) {
    add(
      g,
      plate(trough, 13.5, 0.012, 2),
      i % 2 ? m.slot : m.black,
      x,
      -2.15,
      T,
      UP
    )
    // Steg an der Kerbe des Riegels
    add(g, box(0.2, 0.2, 0.42, 0), i % 2 ? m.slot : m.black, x, -8.45, T + 0.36)
    for (let k = 0; k < 76; k++)
      for (const s of [-1, 1])
        gold.push([x + s * 0.082, -2.5 - k * 0.17, T + 0.36])
    latches.push(
      [-1.85, -15.95].map((y, end) => {
        const latch = new THREE.Group()
        latch.position.set(x, y, T + 0.1)
        const s = end ? -1 : 1
        add(latch, clip(s), m.black)
        for (let k = 0; k < 3; k++)
          add(
            latch,
            box(0.4, 0.04, 0.05, 0.01),
            m.steel,
            0,
            s * (0.43 - k * 0.1),
            1.3
          )
        // Lagerbock der Klammer
        for (const side of [-1, 1])
          add(
            g,
            box(0.08, 0.6, 0.66, 0.03),
            i % 2 ? m.slot : m.black,
            x + side * 0.27,
            y,
            T + 0.33
          )
        g.add(latch)
        return latch
      }) as [THREE.Group, THREE.Group]
    )
  }
  repeat(g, box(0.02, 0.06, 0.4, 0), m.gold, gold).castShadow = false

  // ---------- M.2-Steckplatz mit Gewinde am anderen Ende
  const nose = shapeOf([
    [-1.2, 0],
    [1.2, 0],
    [1.2, 0.52],
    [-1.2, 0.52],
  ])
  nose.holes.push(
    shapeOf([
      [-1.03, 0.3],
      [1.03, 0.3],
      [1.03, 0.44],
      [-1.03, 0.44],
    ]) as unknown as THREE.Path
  )
  add(g, plate(nose, 0.75, 0.015, 2).applyMatrix4(ALONG_X), m.slot, 5, -15.4, T)
  add(g, box(0.1, 2, 0.1, 0), m.rubber, 5.08, -15.4, T + 0.37)
  for (const s of [-1, 1])
    repeat(
      g,
      box(0.3, 0.025, 0.02, 0),
      m.gold,
      Array.from({ length: 33 }, (_, i): P3 => [
        5.62,
        -16.35 + i * 0.05 + (i > 27 ? 0.25 : 0),
        T + 0.37 + s * 0.055,
      ])
    )
  for (const x of [13.8, 11.8]) {
    const post = new THREE.Shape().absarc(0, 0, 0.29, 0, Math.PI * 2, false)
    ;(post as THREE.Shape).holes.push(hole(0, 0, 0.13))
    if (x > 13)
      add(g, plate(post as THREE.Shape, 0.36, 0.03, 6), m.gold, x, -15.4, T)
    else
      repeat(g, new THREE.RingGeometry(0.12, 0.26, 24), m.gold, [
        [x, -15.4, T + 0.007],
      ])
  }

  // ---------- Steckplätze für Karten
  slot(g, m, 5.85, SLOT_Y, 8.9, { armored: true })
  slot(g, m, 5.85, -25.6, 8.9)
  slot(g, m, 5.85, -28, 2.6, { latch: false })

  // ---------- Kühlplatten über Chipsatz und zweitem M.2-Platz
  const sinkShape = shapeOf([
    [15.9, -20.1],
    [21.3, -20.1],
    [21.3, -25.4],
    [19.7, -27],
    [15.9, -27],
  ])
  add(g, plate(sinkShape, 0.95, 0.09), m.anthracite, 0, 0, T)
  for (let i = 0; i < 8; i++)
    add(
      g,
      box(3.6 - i * 0.1, 0.06, 0.05, 0.01),
      i === 7 ? m.copper : m.rubber,
      19 - i * 0.12,
      -21 - i * 0.42,
      T + 0.945,
      [0, 0, -0.6]
    )
  decal(
    g,
    1.9,
    1.9,
    sign(null, "#d4793f", "#dfe7e7"),
    [17.1, -25.6, T + 0.965],
    [0, 0, 0],
    { density: 220 }
  )
  add(
    g,
    grooved(2.5, 9, 0.85, 9).applyMatrix4(ALONG_X),
    m.anthracite,
    5.1,
    -22.45,
    T + 0.1
  )
  screwHeads(
    g,
    m,
    [
      [16.4, -20.6, T + 0.97],
      [20.8, -20.6, T + 0.97],
      [19.4, -26.5, T + 0.97],
      [13.6, -21.2, T + 0.95],
    ],
    [0, 0, 0],
    0.2
  )

  // ---------- Strom und Stiftleisten
  connector(g, m, [23, -9], [2, 12], "left")
  connector(g, m, [4.9, -0.95], [4, 2], "down")
  connector(g, m, [7.1, -0.95], [4, 2], "down")
  pins(g, m, 20, -29.2, 5, 2, { skip: [4] })
  pins(g, m, 1.8, -29.2, 5, 2, { skip: [8] })
  pins(g, m, 12.5, -29.2, 5, 2, { skip: [9] })
  pins(g, m, 14.3, -29.2, 5, 2, { skip: [9] })
  pins(g, m, 14.2, -1, 4, 1, { wall: true })
  pins(g, m, 12.6, -1, 4, 1, { wall: true })
  pins(g, m, 9.8, -29.2, 4, 1, { wall: true })
  pins(g, m, 5.6, -29.4, 4, 1, { skip: [2] })
  pins(g, m, 21.6, -14.9, 2, 10, { shroud: true })

  // SATA, liegend am Rand, mit L-förmiger Nut
  for (const y of [-20.4, -22, -23.6, -25.2].slice(0, 4)) {
    add(g, box(1.7, 1.35, 1.1, 0.05), m.slot, 23.4, y, T + 0.55)
    add(g, box(0.06, 1.12, 0.36, 0), m.rubber, 24.24, y, T + 0.5)
    add(g, box(0.3, 0.86, 0.1, 0), m.black, 24.14, y - 0.04, T + 0.5)
    add(g, box(0.3, 0.1, 0.24, 0), m.black, 24.14, y + 0.42, T + 0.56)
    repeat(
      g,
      box(0.2, 0.05, 0.02, 0),
      m.gold,
      Array.from({ length: 7 }, (_, i): P3 => [
        24.18,
        y - 0.4 + i * 0.115,
        T + 0.56,
      ])
    )
  }

  // Batterie mit Halterung
  add(
    g,
    new THREE.CylinderGeometry(1.14, 1.14, 0.22, 48),
    m.slot,
    12,
    -27.4,
    T + 0.11,
    UP
  )
  add(
    g,
    new THREE.CylinderGeometry(0.98, 1, 0.16, 56),
    m.nickel,
    12,
    -27.4,
    T + 0.28,
    UP
  )
  add(
    g,
    new THREE.TorusGeometry(0.82, 0.02, 8, 56),
    m.steel,
    12,
    -27.4,
    T + 0.36
  )
  add(g, box(0.5, 0.3, 0.1, 0.03), m.steel, 12.95, -27.4, T + 0.37)
  decal(
    g,
    1.3,
    0.8,
    (ctx, w, h) => {
      ctx.fillStyle = "#6d777b"
      ctx.textAlign = "center"
      ctx.font = `700 ${h * 0.34}px Inter, Helvetica, Arial, sans-serif`
      ctx.fillText("CR2032", w / 2, h * 0.42)
      ctx.font = `600 ${h * 0.26}px Inter, Helvetica, Arial, sans-serif`
      ctx.fillText("3 V  +", w / 2, h * 0.78)
    },
    [12, -27.4, T + 0.366],
    [0, 0, 0],
    { density: 260 }
  )

  chip(g, m, 2.4, -22.4, 0.9, 0.9, [12, 12])
  chip(g, m, 4.1, -20.1, 0.7, 0.7, [9, 9])
  chip(g, m, 14.6, -22.4, 0.5, 0.62, [0, 4])
  chip(g, m, 21.8, -27.2, 0.8, 0.8, [11, 11])
  chip(g, m, 3, -26.8, 0.45, 0.5, [0, 4])
  chip(g, m, 16, -12.2, 0.5, 0.5, [0, 5])
  chip(g, m, 14.7, -13.4, 0.42, 0.42, [5, 0])
  // Quarze
  for (const [x, y] of [
    [3.3, -19.4],
    [15.2, -24],
  ])
    add(g, box(0.34, 0.2, 0.1, 0.05), m.nickel, x, y, T + 0.06)

  // Rückseite: Lötstellen und Halteplatte des Sockels
  const rnd = random(17)
  repeat(
    g,
    new THREE.SphereGeometry(0.05, 8, 5).scale(1, 1, 0.6),
    m.tin,
    Array.from({ length: 220 }, (): P3 => [
      0.8 + rnd() * 22.8,
      -1.4 - rnd() * 27.6,
      0,
    ])
  ).castShadow = false
  add(g, box(6.8, 9.6, 0.16, 0.05), m.black, sx, sy, -0.09)
  for (const [x, y] of COOLER_NUTS)
    add(
      g,
      new THREE.CylinderGeometry(0.34, 0.34, 0.2, 6),
      m.nickel,
      x,
      y,
      -0.16,
      UP
    )

  compact(frame, [cap])
  compact(cap)
  compact(lever)
  latches.flat().forEach((item) => compact(item))
  screws.forEach((item) => compact(item))
  compact(catcher)
  compact(g, [frame, lever, catcher, ...latches.flat(), ...screws])
  g.add(lit)
  return { group: g, frame, cap, lever, catcher, latches, screws, post }
}

/** Prozessor: Platine mit Kerben, Metalldeckel mit acht Füßen */
export const cpu = (m: Materials) => {
  const g = new THREE.Group()
  const base = new THREE.MeshStandardMaterial({
    color: "#1b4a41",
    roughness: 0.45,
    metalness: 0.15,
  })
  const n = 0.2
  add(
    g,
    plate(
      shapeOf([
        [-2, -2],
        [-0.84, -2],
        [-0.84, -2 + n],
        [-0.56, -2 + n],
        [-0.56, -2],
        [2, -2],
        [2, 2],
        [-0.56, 2],
        [-0.56, 2 - n],
        [-0.84, 2 - n],
        [-0.84, 2],
        [-2, 2],
      ]),
      0.12,
      0.008
    ),
    base
  )
  // Deckel: Fuß mit Aussparungen, darüber die erhabene Platte
  const foot: P2[] = []
  const side: P2[] = [
    [-1.72, -1.72],
    [-1.12, -1.72],
    [-1.12, -1.36],
    [-0.62, -1.36],
    [-0.62, -1.72],
    [0.62, -1.72],
    [0.62, -1.36],
    [1.12, -1.36],
    [1.12, -1.72],
  ]
  for (let q = 0; q < 4; q++)
    for (const [x, y] of side) {
      const a = (q * Math.PI) / 2
      foot.push([
        Math.round((x * Math.cos(a) - y * Math.sin(a)) * 1000) / 1000,
        Math.round((x * Math.sin(a) + y * Math.cos(a)) * 1000) / 1000,
      ])
    }
  add(g, plate(shapeOf(foot), 0.15, 0.025), m.nickel, 0, 0, 0.12)
  add(
    g,
    plate(roundRect(-1.5, -1.5, 3, 3, 0.18) as THREE.Shape, 0.17, 0.045),
    m.nickel,
    0,
    0,
    0.25
  )
  decal(
    g,
    2.5,
    2.3,
    (ctx, w, h) => {
      ctx.fillStyle = "#4a5458"
      ctx.textAlign = "center"
      ctx.save()
      ctx.translate(0, h * 0.06)
      wordmark("#465054")(ctx, w, h * 0.24)
      ctx.restore()
      ctx.font = `600 ${h * 0.1}px Inter, Helvetica, Arial, sans-serif`
      ctx.fillText("SP 8 KERNE  4,7 GHz", w / 2, h * 0.45)
      ctx.font = `500 ${h * 0.085}px Inter, Helvetica, Arial, sans-serif`
      ctx.fillText("SP-0800  2650PGT", w / 2, h * 0.58)
      ctx.fillText("SOCKEL AM5", w / 2, h * 0.69)
      const u = w * 0.013
      const rnd = random(3)
      for (let i = 0; i < 144; i++)
        if (rnd() > 0.48 || i % 12 === 0 || i > 131)
          ctx.fillRect(
            w / 2 - 6 * u + (i % 12) * u,
            h * 0.78 + Math.floor(i / 12) * u,
            u,
            u
          )
    },
    [0, 0, 0.424],
    [0, 0, 0],
    { density: 420 }
  )
  add(
    g,
    plate(
      shapeOf([
        [-1.95, -1.95],
        [-1.66, -1.95],
        [-1.95, -1.66],
      ]),
      0.012,
      0
    ),
    m.gold,
    0,
    0,
    0.12
  )
  // Kondensatoren in den Aussparungen des Deckels
  const tiny: P3[] = []
  for (let q = 0; q < 4; q++)
    for (const s of [-1, 1])
      for (const k of [-0.13, 0.05, 0.2]) {
        const [x, y] = [s * 0.87 + k * 0.9, -1.56]
        const a = (q * Math.PI) / 2
        tiny.push([
          x * Math.cos(a) - y * Math.sin(a),
          x * Math.sin(a) + y * Math.cos(a),
          0.15,
        ])
      }
  repeat(g, box(0.11, 0.11, 0.06, 0.01), m.ceramic, tiny)
  // Kontaktflächen auf der Unterseite
  const pads: P3[] = []
  for (let i = 0; i < 37; i++)
    for (let j = 0; j < 37; j++)
      if (Math.abs(i - 18) > 4 || Math.abs(j - 18) > 4)
        pads.push([(i - 18) * 0.104, (j - 18) * 0.104, -0.003])
  repeat(g, box(0.074, 0.074, 0.012, 0), m.gold, pads)
  return compact(g)
}

export const ram = (m: Materials) => {
  const g = new THREE.Group()
  const board = new THREE.MeshStandardMaterial({
    color: "#10191a",
    roughness: 0.5,
  })
  // Platine in der y-z-Ebene, mit Kerbe knapp neben der Mitte
  const pcbShape = shapeOf([
    [-6.67, 0.1],
    [0.3, 0.1],
    [0.3, 0.55],
    [0.55, 0.55],
    [0.55, 0.1],
    [6.67, 0.1],
    [6.67, 1.1],
    [6.5, 1.1],
    [6.5, 1.4],
    [6.67, 1.4],
    [6.67, 3.2],
    [-6.67, 3.2],
    [-6.67, 1.4],
    [-6.5, 1.4],
    [-6.5, 1.1],
    [-6.67, 1.1],
  ])
  add(g, plate(pcbShape, 0.12, 0).applyMatrix4(ALONG_X), board, -0.06, 0, 0)
  repeat(
    g,
    box(0.135, 0.058, 0.3, 0),
    m.gold,
    Array.from({ length: 144 }, (_, i): P3 => [
      0,
      -6.45 + i * 0.0875 + (i > 75 ? 0.32 : 0),
      0.28,
    ])
  )
  // Spannungsregler und Kleinteile unter der Blechkante
  for (const s of [-1, 1]) {
    repeat(
      g,
      box(0.05, 0.1, 0.06, 0),
      m.ceramic,
      Array.from({ length: 40 }, (_, i): P3 => [
        s * 0.075,
        -6.1 + i * 0.31,
        0.66,
      ])
    )
  }
  // Kühlbleche mit Kante, Rippen und Schrauben
  const sheetShape = shapeOf([
    [-6.55, 0.78],
    [6.55, 0.78],
    [6.55, 3.1],
    [5.6, 4.05],
    [2.4, 4.05],
    [1.9, 3.7],
    [-1.9, 3.7],
    [-2.4, 4.05],
    [-5.6, 4.05],
    [-6.55, 3.1],
  ])
  const sheet = plate(sheetShape, 0.22, 0.05).applyMatrix4(ALONG_X)
  add(g, sheet, m.anthracite, 0.08, 0, 0)
  add(g, sheet.clone(), m.anthracite, -0.3, 0, 0)
  const bar = plate(
    shapeOf([
      [-5.6, 3.5],
      [5.6, 3.5],
      [5.6, 4.25],
      [5.2, 4.5],
      [-5.2, 4.5],
      [-5.6, 4.25],
    ]),
    0.34,
    0.06
  ).applyMatrix4(ALONG_X)
  add(g, bar, m.glow, -0.17, 0, 0)
  for (const s of [-1, 1]) {
    const x = s * 0.305
    const r: P3 =
      s > 0 ? [Math.PI / 2, Math.PI / 2, 0] : [Math.PI / 2, -Math.PI / 2, 0]
    decal(g, 5.2, 0.62, wordmark("#e9efef"), [s * 0.306, s * 1.9, 2.35], r, {
      density: 240,
    })
    decal(
      g,
      4.4,
      0.34,
      label("DDR5-6000  CL30  32 GB", "#e08a52", 0.8),
      [s * 0.306, s * 1.9, 1.62],
      r,
      { density: 280 }
    )
    for (let i = 0; i < 9; i++)
      add(
        g,
        box(0.05, 0.09, 2 - i * 0.07, 0.015),
        i ? m.shroud : m.copper,
        x,
        s * (-2 - i * 0.42),
        1.95,
        [0.5 * s, 0, 0]
      )
    screwHeads(
      g,
      m,
      [-5.9, 5.9].map((y): P3 => [s * 0.29, y, 1.2]),
      [0, (s * Math.PI) / 2, 0],
      0.15
    )
  }
  return compact(g)
}

/** M.2-SSD samt eigenem Kühlkörper, liegt entlang x */
export const ssd = (m: Materials) => {
  const g = new THREE.Group()
  const stick = new THREE.Group()
  const board = new THREE.MeshStandardMaterial({
    color: "#12302f",
    roughness: 0.45,
  })
  // Platine mit M-Kerbe an den Kontakten und halbrunder Nut für die Schraube
  const outline = new THREE.Shape()
  outline.moveTo(-4, -1.1)
  outline.lineTo(4, -1.1)
  outline.lineTo(4, -0.175)
  outline.absarc(4, 0, 0.175, -Math.PI / 2, Math.PI / 2, true)
  outline.lineTo(4, 1.1)
  outline.lineTo(-4, 1.1)
  outline.lineTo(-4, 0.6)
  outline.lineTo(-3.66, 0.6)
  outline.lineTo(-3.66, 0.46)
  outline.lineTo(-4, 0.46)
  outline.closePath()
  add(stick, plate(outline, 0.08, 0, 16), board, 0, 0, -0.04)
  const half = new THREE.RingGeometry(0.175, 0.3, 24, 1, Math.PI / 2, Math.PI)
  add(stick, half, m.gold, 4, 0, 0.042)
  for (const s of [-1, 1])
    repeat(
      stick,
      box(0.3, 0.033, 0.006, 0),
      m.gold,
      Array.from({ length: 33 }, (_, i): P3 => [
        -3.83,
        -0.98 + i * 0.05 + (i > 27 ? 0.22 : 0),
        s * 0.042,
      ])
    )
  add(stick, box(1.2, 1.2, 0.11, 0.02), m.nickel, -2.45, 0, 0.1)
  add(stick, box(0.95, 1.35, 0.11, 0.02), m.resin, -1.1, 0, 0.1)
  for (const x of [0.5, 2.55])
    add(stick, box(1.75, 1.9, 0.12, 0.02), m.resin, x, 0, 0.1)
  const parts: P3[] = []
  for (let i = 0; i < 9; i++)
    parts.push([-3.35, -0.9 + i * 0.2, 0.07], [-1.72, -0.9 + i * 0.2, 0.07])
  for (let i = 0; i < 8; i++)
    parts.push([3.65, -0.95 + i * 0.1 - (i > 3 ? -1.1 : 0), 0.07])
  repeat(stick, box(0.1, 0.07, 0.06, 0), m.ceramic, parts)
  decal(
    stick,
    1,
    0.5,
    label("SP-C5", "#4b5459", 0.5),
    [-2.45, 0, 0.158],
    [0, 0, 0],
    { density: 260 }
  )
  decal(
    stick,
    4.5,
    1.6,
    (ctx, w, h) => {
      ctx.fillStyle = "#0f5f59"
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = "#e0702b"
      ctx.fillRect(0, h * 0.94, w, h * 0.06)
      ctx.fillStyle = "#fff"
      ctx.save()
      ctx.translate(w * 0.05, h * 0.12)
      wordmark("#ffffff")(ctx, w * 0.62, h * 0.3)
      ctx.restore()
      ctx.font = `800 ${h * 0.24}px Inter, Helvetica, Arial, sans-serif`
      ctx.fillText("2 TB", w * 0.05, h * 0.68)
      ctx.font = `500 ${h * 0.13}px Inter, Helvetica, Arial, sans-serif`
      ctx.fillText("NVMe  M.2 2280  PCIe 5.0 x4", w * 0.05, h * 0.87)
      const rnd = random(9)
      for (let i = 0; i < 100; i++)
        if (rnd() > 0.45)
          ctx.fillRect(
            w * 0.82 + (i % 10) * w * 0.013,
            h * 0.18 + Math.floor(i / 10) * w * 0.013,
            w * 0.013,
            w * 0.013
          )
    },
    [1.5, 0, 0.165],
    [0, 0, 0],
    { density: 260 }
  )
  compact(stick)
  g.add(stick)

  const sink = new THREE.Group()
  add(
    sink,
    grooved(2.4, 8.6, 0.8, 8).applyMatrix4(ALONG_X),
    m.anthracite,
    -4.1,
    -1.2,
    0
  )
  add(sink, box(1.3, 2.58, 0.62, 0.06), m.copper, 3.7, 0, 0.58)
  decal(
    sink,
    1.1,
    0.5,
    label("M.2", "#1a1208", 0.95),
    [3.7, 0.15, 0.9],
    [0, 0, 0],
    { density: 260 }
  )
  screwHeads(sink, m, [[3.7, -0.75, 0.9]], [0, 0, 0], 0.2)
  // Wärmeleitpad und Schutzfolie an der Unterseite
  add(sink, box(6.9, 2.05, 0.1, 0.02), m.pad, -0.6, 0, -0.04)
  const foil = film(6.9, 2.05, 1.1)
  const holder = new THREE.Group()
  holder.rotation.x = Math.PI
  holder.position.set(-0.6, 0, -0.1)
  holder.add(foil.group)
  holder.visible = false
  compact(sink, [holder])
  sink.add(holder)
  g.add(sink)
  return { group: g, stick, sink, foil: holder, peel: foil.peel }
}

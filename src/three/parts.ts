import * as THREE from "three"

import { BOARD_AT, HOLES, IO_PORTS, TO_REAR } from "./board"
import { blendStops, bundle, type Stop } from "./cable"
import { fan, fanTag, type Rotor, rotor } from "./fans"
import { film } from "./film"
import {
  add,
  ALONG_X,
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
  tube,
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

/**
 * Turmkühler mit zwei Lüftern, steht auf z = 0 über der CPU-Mitte. Die Luft
 * läuft von +x nach -x: Der vordere Lüfter schiebt sie in die Lamellen, der
 * hintere zieht sie heraus. Beide haben dieselbe Blasrichtung.
 */
export const cooler = (m: Materials) => {
  const g = new THREE.Group()
  const rotors: Rotor[] = []
  // Bodenplatte: vernickeltes Kupfer mit fein gefräster Kontaktfläche
  add(g, box(4.4, 4.2, 0.6, 0.06), m.nickel, 0, 0, 0.3)
  repeat(
    g,
    box(4.1, 0.012, 0.012, 0),
    m.steel,
    Array.from({ length: 34 }, (_, i): P3 => [0, -1.98 + i * 0.12, 0])
  )
  const block = shapeOf([
    [-2.3, 0],
    [2.3, 0],
    [2.3, 0.6],
    [2.05, 0.9],
    [-2.05, 0.9],
    [-2.3, 0.6],
  ])
  add(g, plate(block, 3.9, 0.04), m.alu, 0, 1.95, 0.6, UP)
  for (let i = 0; i < 6; i++)
    add(g, box(0.1, 3.2, 0.1, 0.02), m.rubber, -1.5 + i * 0.6, 0, 1.49)
  // Montagebrücke mit Schlitzen
  const bridge = roundRect(-0.7, -4.8, 1.4, 9.6, 0.3) as THREE.Shape
  for (const y of [-4.2, 4.2]) bridge.holes.push(hole(0, y, 0.2))
  for (const y of [-2.9, 2.9])
    bridge.holes.push(path(-0.25, y - 0.45, 0.5, 0.9, 0.2))
  add(g, plate(bridge, 0.3, 0.06, 20), m.steel, 0, 0, 1.55)
  // Federschrauben, durch Bohrungen in den Lamellen erreichbar
  const screws = [-4.2, 4.2].map((y) => {
    const item = new THREE.Group()
    item.position.set(0, y, 1.92)
    add(
      item,
      new THREE.CylinderGeometry(0.36, 0.36, 0.3, 32),
      m.nickel,
      0,
      0,
      0.86,
      UP
    )
    add(
      item,
      ((): THREE.BufferGeometry => plate(ring(0.36, 0.24), 0.1, 0.02, 24))(),
      m.nickel,
      0,
      0,
      0.98
    )
    add(item, box(0.42, 0.1, 0.05, 0), m.rubber, 0, 0, 1.02)
    add(item, box(0.1, 0.42, 0.05, 0), m.rubber, 0, 0, 1.02)
    add(
      item,
      new THREE.CylinderGeometry(0.16, 0.16, 1.9, 20),
      m.steel,
      0,
      0,
      0,
      UP
    )
    const turns: P3[] = Array.from({ length: 80 }, (_, i): P3 => {
      const a = (i / 80) * Math.PI * 2 * 5
      return [Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0.02 + (i / 80) * 0.66]
    })
    add(item, tube(turns, 0.038, 160), m.steel)
    compact(item)
    g.add(item)
    return item
  })
  const [low, high, count] = [3.1, 14.4, 52]
  const outline = shapeOf([
    [-2.5, -5.8],
    [-2.14, -5.92],
    [-2.06, -5.64],
    [-1.8, -5.64],
    [-1.72, -6.06],
    [-1.6, -6.1],
    [1.6, -6.1],
    [1.72, -6.06],
    [1.8, -5.64],
    [2.06, -5.64],
    [2.14, -5.92],
    [2.5, -5.8],
    [2.5, -3.4],
    [2.15, -2.6],
    [2.5, -1.8],
    [2.5, 1.8],
    [2.15, 2.6],
    [2.5, 3.4],
    [2.5, 5.8],
    [2.14, 5.92],
    [2.06, 5.64],
    [1.8, 5.64],
    [1.72, 6.06],
    [1.6, 6.1],
    [-1.6, 6.1],
    [-1.72, 6.06],
    [-1.8, 5.64],
    [-2.06, 5.64],
    [-2.14, 5.92],
    [-2.5, 5.8],
    [-2.5, 3.4],
    [-2.15, 2.6],
    [-2.5, 1.8],
    [-2.5, -1.8],
    [-2.15, -2.6],
    [-2.5, -3.4],
  ])
  for (const y of [-4.2, 4.2]) outline.holes.push(hole(0, y, 0.44))
  repeat(
    g,
    plate(outline, 0.045, 0),
    m.fin,
    Array.from({ length: count }, (_, i): P3 => [
      0,
      0,
      low + (i * (high - low)) / (count - 1),
    ])
  )
  // Umgebogene Laschen, sie halten die Lamellen auf Abstand
  repeat(
    g,
    box(0.5, 0.04, (high - low) / (count - 1), 0),
    m.fin,
    Array.from({ length: (count - 1) * 4 }, (_, i): P3 => {
      const [k, j] = [Math.floor(i / 4), i % 4]
      return [
        j % 2 ? 1.1 : -1.1,
        j < 2 ? -6.1 : 6.1,
        low + ((k + 0.5) * (high - low)) / (count - 1),
      ]
    })
  )
  add(g, plate(outline, 0.35, 0.08), m.anthracite, 0, 0, high + 0.08)
  decal(
    g,
    6.4,
    0.9,
    wordmark("#dfe7e7"),
    [0, 0, high + 0.45],
    [0, 0, Math.PI / 2],
    { density: 190 }
  )
  for (const x of [-1.15, 1.15])
    add(g, box(0.07, 8.8, 0.06, 0), m.copper, x, 0, high + 0.43)
  // Heatpipes: durch den Boden, außen hoch, oben mit gequetschter Spitze
  for (let i = 0; i < 5; i++) {
    const x = -1.6 + i * 0.8
    const reach = i % 2 ? 4.9 : 3.5
    add(
      g,
      tube(
        [
          [x, -reach, high + 0.7],
          [x, -reach, 4],
          [x, -reach * 0.84, 1.8],
          [x, -1.9, 0.62],
          [x, 0, 0.6],
          [x, 1.9, 0.62],
          [x, reach * 0.84, 1.8],
          [x, reach, 4],
          [x, reach, high + 0.7],
        ],
        0.3,
        110,
        0.32
      ),
      m.nickel
    )
    for (const y of [-reach, reach]) {
      add(
        g,
        new THREE.ConeGeometry(0.3, 0.42, 24),
        m.nickel,
        x,
        y,
        high + 0.9,
        UP
      )
      add(
        g,
        new THREE.CylinderGeometry(0.07, 0.12, 0.2, 14),
        m.nickel,
        x,
        y,
        high + 1.08,
        UP
      )
    }
  }
  const front = new THREE.Group()
  for (const [x, parent, text] of [
    [3.82, front, "PUSH"],
    [-3.82, g, "PULL"],
  ] as const) {
    const f = fan(m, 12, 6)
    f.group.rotation.y = Math.PI / 2
    f.group.position.set(x, 0, 9.1)
    parent.add(f.group)
    rotors.push(f.rotor)
    // Oben auf dem Rahmen: schiebt oder zieht, mit Pfeil in Luftrichtung
    fanTag(parent, `${text}  ‹`, [x, 4.2, 15.06], [0, 0, 0])
  }
  // Drahtbügel: Die Enden stecken drehbar in den Schraublöchern des Rahmens,
  // das gerade Mittelstück rastet in die Rille der Lamellen ein.
  const clip = (parent: THREE.Object3D, s: 1 | -1) =>
    [-1, 1].map((y) => {
      const item = new THREE.Group()
      const [px, py] = [s * 5.2, y * 5.25]
      item.position.set(px, py, 9.1)
      const half: P3[] = [
        [s * 4.3, 5.25, 5.25],
        [s * 5.1, 5.25, 5.25],
        [s * 5.22, 5.4, 5.2],
        [s * 5.2, 6.05, 5],
        [s * 4.9, 6.28, 4.6],
        [s * 4.1, 6.34, 3.9],
        [s * 2.9, 6.26, 3.3],
        [s * 2.2, 6, 2.9],
        [s * 1.93, 5.75, 2.5],
      ]
      const local = ([x, v, z]: P3, side: number): P3 => [
        x - px,
        y * v - py,
        side * z,
      ]
      add(
        item,
        tube(
          [
            ...half.map((q) => local(q, -1)),
            ...half.map((q) => local(q, 1)).reverse(),
          ],
          0.065,
          120,
          0.3
        ),
        m.nickel
      )
      compact(item)
      parent.add(item)
      return item
    })
  const clips = clip(front, 1)
  clip(g, -1)
  g.add(front)
  // Schutzfolie auf der Kontaktfläche
  const foil = film(4.4, 4.2)
  const holder = new THREE.Group()
  holder.rotation.x = Math.PI
  holder.position.z = -0.01
  holder.add(foil.group)
  holder.visible = false
  g.add(holder)
  const spin = rotors.map(({ item }) => item)
  compact(front, [...spin, ...clips])
  compact(g, [front, holder, ...screws, ...spin])
  return {
    group: g,
    rotors,
    front,
    /** Drehen um ihre z-Achse: 0 eingerastet, nach außen geschwenkt offen */
    clips,
    screws,
    foil: holder,
    peel: foil.peel,
  }
}

/** Abstand der Kartenplätze nach ATX */
export const SLOT_PITCH = 2.032

/**
 * Grafikkarte mit drei Lüftern. x läuft von der Slotblende nach vorn, y von
 * der Kontaktleiste nach außen, z zeigt zu den Lüftern.
 */
export const gpu = (m: Materials) => {
  const g = new THREE.Group()
  const rotors: Rotor[] = []
  const [L, B] = [30.5, 12.6]
  const board = new THREE.MeshStandardMaterial({
    color: "#0d1617",
    roughness: 0.5,
  })
  // Platine samt Kontaktleiste und Haltenase am Ende
  const pcb = shapeOf([
    [0.5, 0],
    [6.05, 0],
    [6.05, -0.7],
    [6.15, -0.8],
    [7.2, -0.8],
    [7.2, -0.05],
    [7.4, -0.05],
    [7.4, -0.8],
    [14.5, -0.8],
    [14.6, -0.7],
    [14.6, -0.1],
    [14.75, -0.1],
    [14.75, -0.75],
    [15.05, -0.75],
    [15.2, -0.5],
    [15.2, 0],
    [22.4, 0],
    [22.4, 10.6],
    [0.5, 10.6],
  ])
  add(g, plate(pcb, 0.16, 0), board, 0, 0, -0.08)
  for (const s of [-1, 1])
    repeat(
      g,
      box(0.068, 0.56, 0.008, 0),
      m.gold,
      Array.from({ length: 82 }, (_, i): P3 => [
        6.22 + i * 0.1 + (i > 9 ? 0.24 : 0),
        -0.46,
        s * 0.083,
      ]).filter(([x]) => x < 14.55)
    )

  // Lamellenpaket, am freien Ende durchlässig, Bodenplatte über dem Chip
  repeat(
    g,
    box(0.04, B - 1.3, 2.45, 0),
    m.fin,
    Array.from({ length: 132 }, (_, i): P3 => [1 + i * 0.22, B / 2 + 0.1, 1.5])
  )
  add(g, box(7.4, 7, 0.4, 0.05), m.nickel, 10.5, 5.6, 0.32)
  for (const y of [1.7, 3.3, 5.1, 7.3, 9.1, 10.7])
    add(
      g,
      tube(
        [
          [1.6, y, 2.55],
          [10, y, 2.6],
          [20, y, 2.6],
          [29.6, y, 2.55],
        ],
        0.24,
        40
      ),
      m.nickel
    )

  // Rückplatte mit Durchbruch, Prägungen und Schrauben
  const back = shapeOf([
    [0.2, 0.15],
    [L - 1.4, 0.15],
    [L - 0.2, 1.4],
    [L - 0.2, B - 1.4],
    [L - 1.4, B - 0.05],
    [0.2, B - 0.05],
  ])
  for (let i = 0; i < 9; i++)
    back.holes.push(
      shapeOf([
        [21.6 + i * 0.8, 2],
        [22.05 + i * 0.8, 2],
        [22.95 + i * 0.8, 10.8],
        [22.5 + i * 0.8, 10.8],
      ]) as unknown as THREE.Path
    )
  back.holes.push(path(9.1, 4.2, 3.2, 3.2, 0.2))
  add(g, plate(back, 0.2, 0.05), m.anthracite, 0, 0, -0.62)
  const bracketX = roundRect(8.7, 3.8, 4, 4, 0.35) as THREE.Shape
  bracketX.holes.push(path(9.5, 4.6, 2.4, 2.4, 0.2))
  add(g, plate(bracketX, 0.08, 0.02), m.steel, 0, 0, -0.7)
  decal(
    g,
    8.6,
    1.15,
    wordmark("#dfe7e7"),
    [16.6, 8.9, -0.63],
    [0, Math.PI, Math.PI],
    { density: 170 }
  )
  decal(
    g,
    4.6,
    0.5,
    label("16 GB GDDR7", "#e08a52", 0.8),
    [18.4, 7.9, -0.63],
    [0, Math.PI, Math.PI],
    { density: 220 }
  )
  for (let i = 0; i < 12; i++)
    add(
      g,
      box(0.07, 4.4 - i * 0.18, 0.04, 0),
      i === 11 ? m.copper : m.rubber,
      2 + i * 0.42,
      6.4,
      -0.62,
      [0, 0, 0.2]
    )
  screwHeads(
    g,
    m,
    (
      [
        [1.2, 1.2],
        [1.2, 11.4],
        [8.95, 4.05],
        [12.45, 4.05],
        [8.95, 7.55],
        [12.45, 7.55],
        [20.4, 1.2],
        [20.4, 11.4],
        [29.3, 2.4],
        [29.3, 10.2],
      ] as P2[]
    ).map(([x, y]): P3 => [x, y, -0.7]),
    [Math.PI, 0, 0],
    0.2
  )

  // Verkleidung: Frontplatte mit drei Öffnungen, gefaste Seitenleisten
  const face = shapeOf([
    [0.6, 0.5],
    [1.4, 0],
    [9.4, 0],
    [10, 0.5],
    [20.5, 0.5],
    [21.1, 0],
    [L - 1.4, 0],
    [L, 1.4],
    [L, B - 1.4],
    [L - 1.4, B],
    [21.1, B],
    [20.5, B - 0.5],
    [10, B - 0.5],
    [9.4, B],
    [1.4, B],
    [0.6, B - 0.5],
  ])
  const centers = [5.4, 15.25, 25.1]
  for (const x of centers) face.holes.push(hole(x, B / 2, 4.66))
  add(g, plate(face, 0.7, 0.14, 56), m.shroud, 0, 0, 3.7)
  // Kanalringe führen die Luft bis an die Lamellen
  for (const x of centers)
    add(
      g,
      new THREE.LatheGeometry(
        [
          [4.66, 0.75],
          [4.62, 0.3],
          [4.62, -0.75],
          [4.78, -0.75],
          [4.78, 0.3],
        ].map(([a, b]) => new THREE.Vector2(a, b)),
        84
      ),
      m.black,
      x,
      B / 2,
      3.6,
      UP
    )
  const railShape = shapeOf([
    [0, 0],
    [0, 2.6],
    [0.5, 3.2],
    [1.1, 3.2],
    [1.1, 2.9],
    [0.5, 2.4],
    [0.5, 0],
  ])
  const rail = plate(railShape, L - 0.9, 0.05).applyMatrix4(ALONG_X)
  add(g, rail.clone(), m.shroud, 0.5, 0, 0.9)
  add(g, rail, m.shroud, L - 0.4, B, 0.9, [0, 0, Math.PI])
  for (const x of [10.3, 20.15])
    for (const s of [-1, 1]) {
      add(
        g,
        box(0.22, 2.2, 0.1, 0.03),
        m.copper,
        x - 0.18,
        B / 2 + s * 4.5,
        4.42,
        [0, 0, s * -0.3]
      )
      add(
        g,
        box(0.08, 2.2, 0.1, 0.03),
        m.steel,
        x + 0.16,
        B / 2 + s * 4.5,
        4.42,
        [0, 0, s * -0.3]
      )
    }
  for (const x of [10.3, 20.15])
    for (let i = 0; i < 5; i++)
      add(
        g,
        box(0.9 - Math.abs(i - 2) * 0.18, 0.08, 0.08, 0.02),
        m.rubber,
        x,
        B / 2 - 0.5 + i * 0.25,
        4.4
      )
  screwHeads(
    g,
    m,
    [
      [1.5, 0.9],
      [1.5, B - 0.9],
      [L - 1.5, 1.6],
      [L - 1.5, B - 1.6],
    ].map(([x, y]): P3 => [x, y, 4.42]),
    [0, 0, 0],
    0.2
  )
  for (const [i, x] of centers.entries()) {
    const r = rotor(m, 4.56, {
      blades: 11,
      depth: 1.25,
      hub: 0.33,
      ring: true,
      speed: i === 1 ? -7 : 7,
    })
    r.item.position.set(x, B / 2, 3.72)
    g.add(r.item)
    rotors.push(r)
    add(g, new THREE.TorusGeometry(4.7, 0.07, 10, 96), m.steel, x, B / 2, 4.38)
    // Motorträger hinter dem Läufer
    for (let k = 0; k < 3; k++)
      add(
        g,
        box(4.4, 0.3, 0.16, 0.04),
        m.black,
        x + Math.cos((k / 3) * Math.PI * 2 + 0.5) * 2.4,
        B / 2 + Math.sin((k / 3) * Math.PI * 2 + 0.5) * 2.4,
        2.85,
        [0, 0, (k / 3) * Math.PI * 2 + 0.5]
      )
  }

  // Lichtleiste und Schriftzug auf der sichtbaren Kante
  add(g, box(11, 0.12, 0.28, 0.05), m.glow, 23.6, B + 0.04, 2.2)
  decal(
    g,
    7.4,
    1,
    wordmark("#ffffff"),
    [7, B + 0.06, 2.2],
    [-Math.PI / 2, 0, 0],
    { glow: true, density: 170 }
  )

  // 12V-2x6: zwölf große Kontakte, darüber vier kleine für die Erkennung
  const socket = roundRect(-1.12, -0.62, 2.24, 1.24, 0.06) as THREE.Shape
  const gold: P3[] = []
  for (let i = 0; i < 12; i++) {
    const [x, y] = [-0.75 + (i % 6) * 0.3, i < 6 ? -0.32 : 0]
    socket.holes.push(
      path(x - 0.115, y - 0.125, 0.23, 0.25, i % 2 ? 0.02 : 0.08)
    )
    gold.push([17.4 + x, B - 0.5, 0.95 - y])
  }
  for (let i = 0; i < 4; i++) {
    socket.holes.push(path(-0.4 + i * 0.2, 0.3, 0.13, 0.13, 0.02))
    gold.push([17.4 - 0.335 + i * 0.2, B - 0.5, 0.95 - 0.365])
  }
  add(g, plate(socket, 1.2, 0.02, 4), m.slot, 17.4, B - 1.15, 0.95, [
    -Math.PI / 2,
    0,
    0,
  ])
  add(g, box(2.2, 0.1, 1.2, 0), m.rubber, 17.4, B - 1.1, 0.95)
  repeat(g, box(0.08, 0.7, 0.08, 0), m.gold, gold)
  add(g, box(0.9, 0.5, 0.14, 0.03), m.slot, 17.4, B - 0.3, 0.27)

  // Slotblende: Anschlüsse in Aussparungen, Luftschlitze, Schraublasche
  const bracket = roundRect(
    -1.15,
    -0.62,
    12.75,
    3.9 + 0.02,
    0.08
  ) as THREE.Shape
  const outs = [
    ["dp", 2.1],
    ["dp", 4.4],
    ["dp", 6.7],
    ["hdmi", 9],
  ] as const
  for (const [kind, x] of outs) bracket.holes.push(cutout(kind, x, 0.55))
  for (let i = 0; i < 11; i++)
    bracket.holes.push(path(0.7 + i * 0.9, 1.55, 0.55, 1.2, 0.12))
  add(
    g,
    plate(bracket, 0.1, 0.015).applyMatrix4(ALONG_X),
    m.steel,
    -0.2,
    0.4,
    0
  )
  for (const [kind, x] of outs) {
    const item = port(m, kind, 1.7)
    // Gesicht nach -x, Breite entlang y
    item.applyMatrix4(
      new THREE.Matrix4()
        .makeTranslation(-0.22, x + 0.4, 0.55)
        .multiply(
          new THREE.Matrix4().makeBasis(
            new THREE.Vector3(0, -1, 0),
            new THREE.Vector3(0, 0, 1),
            new THREE.Vector3(-1, 0, 0)
          )
        )
    )
    g.add(item)
  }
  compact(
    g,
    rotors.map(({ item }) => item)
  )
  return { group: g, rotors }
}

/** Schraublöcher des Netzteils nach ATX, gemessen ab Mitte der Rückseite */
export const PSU_HOLES: P2[] = [
  [6.9, 3.7],
  [-6.9, 3.7],
  [6.9, -2.7],
  [-4.5, -3.7],
]

/** Netzteil, Lüfter nach unten, Kabelseite nach vorn (+x) */
export const psu = (m: Materials) => {
  const g = new THREE.Group()
  const [w, h, d] = [15, 8.6, 15]
  // Mantel aus zwei Blechen mit umlaufender Fuge
  add(g, box(w, h - 0.06, d, 0.18), m.psu)
  add(g, box(w + 0.04, 0.05, d + 0.04, 0), m.rubber, 0, h / 2 - 2, 0)
  // Ansaugseite unten: versenkter Lüfter unter einem Drahtgitter
  add(
    g,
    new THREE.CylinderGeometry(6.5, 6.5, 0.1, 72),
    m.rubber,
    0,
    -h / 2 + 0.02,
    0
  )
  add(
    g,
    new THREE.TorusGeometry(6.55, 0.1, 10, 96),
    m.black,
    0,
    -h / 2 - 0.04,
    0,
    UP
  )
  const r = rotor(m, 6.3, { blades: 9, depth: 0.62, speed: 3 })
  r.item.rotation.x = Math.PI / 2
  r.item.position.y = -h / 2 - 0.38
  g.add(r.item)
  for (let i = 1; i <= 7; i++)
    add(
      g,
      new THREE.TorusGeometry(i * 0.93, 0.065, 8, 80),
      m.steel,
      0,
      -h / 2 - 0.78,
      0,
      UP
    )
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4
    add(
      g,
      box(6.6, 0.1, 0.13, 0.03),
      m.steel,
      Math.cos(a) * 3.4,
      -h / 2 - 0.82,
      Math.sin(a) * 3.4,
      [0, -a, 0]
    )
    add(
      g,
      plate(ring(0.36, 0.17), 0.1, 0.02, 20),
      m.steel,
      Math.cos(a) * 6.95,
      -h / 2 - 0.76,
      Math.sin(a) * 6.95,
      UP
    )
    add(
      g,
      new THREE.CylinderGeometry(0.22, 0.26, 0.7, 20),
      m.steel,
      Math.cos(a) * 6.95,
      -h / 2 - 0.4,
      Math.sin(a) * 6.95
    )
  }
  // Seiten: Aufdruck und geprägte Rippen
  for (const s of [1, -1])
    decal(
      g,
      11,
      5,
      (ctx, cw, ch) => {
        ctx.fillStyle = "#dfe7e7"
        ctx.font = `900 ${ch * 0.46}px Inter, Helvetica, Arial, sans-serif`
        ctx.textBaseline = "middle"
        ctx.fillText("750", 0, ch * 0.34)
        ctx.fillStyle = "#e08a52"
        ctx.fillText("W", ctx.measureText("750").width + cw * 0.02, ch * 0.34)
        ctx.fillStyle = "#9fb0b2"
        ctx.font = `600 ${ch * 0.105}px Inter, Helvetica, Arial, sans-serif`
        ctx.fillText("VOLLMODULAR  ATX 3.1", cw * 0.45, ch * 0.77, cw * 0.53)
        ctx.save()
        ctx.translate(0, ch * 0.68)
        wordmark("#dfe7e7")(ctx, cw * 0.4, ch * 0.18)
        ctx.restore()
        ctx.fillStyle = "#e08a52"
        ctx.fillRect(0, ch * 0.9, cw * 0.4, ch * 0.025)
      },
      [s * 1.7, -0.5, s * (d / 2 + 0.03)],
      s > 0 ? [0, 0, 0] : [0, Math.PI, 0]
    )
  for (const s of [1, -1])
    for (let i = 0; i < 7; i++)
      add(
        g,
        box(0.16, h - 3.6, 0.1, 0.04),
        i === 6 ? m.copper : m.rubber,
        s * (-w / 2 + 0.9 + i * 0.36),
        -0.9,
        s * (d / 2)
      )
  // Oberseite: Typenschild mit Leistungstabelle, wie es jedes Netzteil trägt
  decal(
    g,
    11,
    6.6,
    (ctx, cw, ch) => {
      const u = ch / 100
      ctx.fillStyle = "#e6ebea"
      ctx.fillRect(0, 0, cw, ch)
      ctx.fillStyle = "#0f5f59"
      ctx.fillRect(0, 0, cw, 22 * u)
      ctx.save()
      ctx.translate(6 * u, 5 * u)
      wordmark("#ffffff")(ctx, 62 * u, 12 * u)
      ctx.restore()
      const put = (
        t: string,
        x: number,
        y: number,
        size: number,
        weight = 600,
        color = "#17302f"
      ) => {
        ctx.fillStyle = color
        ctx.font = `${weight} ${size * u}px Inter, Helvetica, Arial, sans-serif`
        ctx.fillText(t, x * u, y * u)
      }
      put("SP-750M  ATX 3.1", 92, 14, 7.4, 700, "#ffffff")
      put("Eingang  230 V~  4,5 A  50 Hz", 6, 33, 6.4)
      const cols = [6, 42, 68, 94, 120]
      const rows = [
        ["Ausgang", "+12 V", "+5 V", "+3,3 V", "+5 Vsb"],
        ["Strom", "62 A", "20 A", "20 A", "3 A"],
        ["Leistung", "744 W", "100 W", "66 W", "15 W"],
      ]
      ctx.strokeStyle = "#17302f"
      ctx.lineWidth = 0.5 * u
      rows.forEach((row, i) => {
        const y = 40 + i * 11
        ctx.strokeRect(4 * u, y * u, cw - 8 * u, 11 * u)
        row.forEach((t, k) => put(t, cols[k], y + 8, 6.2, i && k ? 700 : 600))
      })
      put("Gesamt 750 W bei 40 °C", 6, 82, 6.4, 700)
      put("80 PLUS Gold   Nicht öffnen: Restspannung", 6, 92, 5.6, 500)
      ctx.fillStyle = "#d8a431"
      ctx.beginPath()
      ctx.arc(cw - 13 * u, 85 * u, 9 * u, 0, 7)
      ctx.fill()
      put("GOLD", cw / u - 20, 87, 5, 800)
    },
    [0.6, h / 2 + 0.005, 0],
    [-Math.PI / 2, 0, 0]
  )
  screwHeads(
    g,
    m,
    [
      [-w / 2 + 0.7, h / 2 + 0.02, -d / 2 + 0.7],
      [w / 2 - 0.7, h / 2 + 0.02, -d / 2 + 0.7],
      [-w / 2 + 0.7, h / 2 + 0.02, d / 2 - 0.7],
      [w / 2 - 0.7, h / 2 + 0.02, d / 2 - 0.7],
    ],
    [-Math.PI / 2, 0, 0],
    0.26
  )
  // Rückseite: Wabengitter, Buchse, Schalter und vier Gewinde
  const rear = roundRect(
    -d / 2 + 0.05,
    -h / 2 + 0.05,
    d - 0.1,
    h - 0.1,
    0.15
  ) as THREE.Shape
  rear.holes.push(path(-6.2, -1.4, 12.4, 4.6, 0.2))
  for (const [z, y] of PSU_HOLES) rear.holes.push(hole(z, y, 0.17))
  add(
    g,
    plate(rear, 0.08, 0.01, 16).applyMatrix4(
      new THREE.Matrix4().makeRotationY(-Math.PI / 2)
    ),
    m.psu,
    -w / 2,
    0,
    0
  )
  add(g, box(0.02, 4.6, 12.4, 0), m.rubber, -w / 2 - 0.01, 0.9, 0)
  add(g, perforated(12.4, 4.6, 0.5), m.mesh, -w / 2 - 0.05, 0.9, 0, [
    0,
    -Math.PI / 2,
    0,
  ])
  for (const [z, y] of PSU_HOLES)
    add(
      g,
      plate(ring(0.34, 0.17), 0.06, 0.01, 20),
      m.steel,
      -w / 2 - 0.08,
      y,
      z,
      [0, -Math.PI / 2, 0]
    )
  const inlet = shapeOf([
    [-1.35, -0.95],
    [-0.75, -0.95 - 0.02],
    [0.75, -0.95 - 0.02],
    [1.35, -0.95],
    [1.35, 0.5],
    [0.9, 0.95],
    [-0.9, 0.95],
    [-1.35, 0.5],
  ])
  const plug = new THREE.Group()
  const body = roundRect(-1.6, -1.15, 3.2, 2.3, 0.15) as THREE.Shape
  body.holes.push(inlet as unknown as THREE.Path)
  add(plug, plate(body, 0.35, 0.03), m.slot, 0, 0, 0)
  add(plug, plate(inlet, 0.05, 0), m.rubber, 0, 0, 0)
  repeat(plug, box(0.2, 0.42, 0.5, 0.02), m.nickel, [
    [-0.7, -0.15, 0.2],
    [0, 0.25, 0.2],
    [0.7, -0.15, 0.2],
  ])
  plug.rotation.y = -Math.PI / 2
  plug.position.set(-w / 2 - 0.02, -2.75, 4.3 - 0.2)
  g.add(plug)
  const rocker = new THREE.Group()
  const frame = roundRect(-0.75, -1.1, 1.5, 2.2, 0.1) as THREE.Shape
  frame.holes.push(path(-0.55, -0.9, 1.1, 1.8, 0.05))
  add(rocker, plate(frame, 0.2, 0.03), m.slot)
  add(rocker, box(1.05, 0.95, 0.3, 0.04), m.black, 0, 0.45, 0.06, [0.16, 0, 0])
  add(rocker, box(1.05, 0.95, 0.3, 0.04), m.black, 0, -0.42, 0.02, [-0.2, 0, 0])
  decal(
    rocker,
    0.8,
    1.6,
    (ctx, cw, ch) => {
      ctx.strokeStyle = ctx.fillStyle = "#e9efef"
      ctx.lineWidth = cw * 0.09
      ctx.fillRect(cw * 0.45, ch * 0.12, cw * 0.1, ch * 0.22)
      ctx.beginPath()
      ctx.arc(cw / 2, ch * 0.76, cw * 0.17, 0, 7)
      ctx.stroke()
    },
    [0, 0, 0.25],
    [0, 0, 0],
    { density: 220 }
  )
  rocker.rotation.y = -Math.PI / 2
  rocker.position.set(-w / 2 - 0.02, -2.75, 1.2)
  g.add(rocker)

  // Steckfeld der modularen Kabel, beschriftet
  const socket = (z: number, y: number, cols: number) => {
    const s = roundRect(
      -cols * 0.21 - 0.14,
      -0.58,
      cols * 0.42 + 0.28,
      1.16,
      0.06
    ) as THREE.Shape
    const pins: P3[] = []
    for (let i = 0; i < cols * 2; i++) {
      const [x, v] = [
        (i % cols) * 0.42 - cols * 0.21 + 0.06,
        i < cols ? 0.06 : -0.36,
      ]
      s.holes.push(path(x, v, 0.3, 0.3, i % 2 ? 0.02 : 0.09))
      pins.push([w / 2 + 0.2, y + v + 0.15, z - x - 0.15])
    }
    add(g, plate(s, 0.5, 0.025, 4), m.slot, w / 2 - 0.05, y, z, [
      0,
      Math.PI / 2,
      0,
    ])
    add(g, box(0.05, 1, cols * 0.42 + 0.1, 0), m.rubber, w / 2 + 0.02, y, z)
    repeat(g, box(0.4, 0.08, 0.08, 0), m.gold, pins)
    add(g, box(0.2, 0.1, 0.8, 0.02), m.slot, w / 2 + 0.3, y + 0.62, z)
  }
  const field: [number, number, number][] = [
    [-4.7, 2.5, 9],
    [-4.7, 0.6, 9],
    [0.4, 2.5, 4],
    [0.4, 0.6, 4],
    [3.4, 2.5, 6],
    [3.4, 0.6, 6],
    [-5.2, -1.5, 5],
    [-2.2, -1.5, 5],
    [1, -1.5, 6],
  ]
  field.forEach(([z, y, cols]) => socket(z, y, cols))
  decal(
    g,
    13,
    0.5,
    (ctx, cw, ch) => {
      ctx.fillStyle = "#c4cfd1"
      ctx.font = `700 ${ch * 0.72}px Inter, Helvetica, Arial, sans-serif`
      ctx.textBaseline = "middle"
      ctx.textAlign = "center"
      // Blick auf +x: rechts liegt -z
      ;(
        [
          ["MAINBOARD 24-PIN", 4.7],
          ["CPU", -0.4],
          ["12V-2x6", -3.4],
        ] as const
      ).forEach(([t, u]) => ctx.fillText(t, ((u + 6.5) / 13) * cw, ch * 0.5))
    },
    [w / 2 + 0.005, 3.6, 0],
    [0, Math.PI / 2, 0],
    { density: 150 }
  )
  compact(g, [r.item])
  return { group: g, rotors: [r] }
}

export const CASE = { x: 45, y: 46, z: 22 } as const
/** Board-Ursprung im Koordinatensystem des Gehäuses */
export const MOUNT: P3 = [
  -CASE.x / 2 + BOARD_AT[0],
  CASE.y / 2 + BOARD_AT[1],
  -CASE.z / 2 + BOARD_AT[2],
]
/** Mitte des obersten genutzten Kartenplatzes, gleiche Höhe wie der Slot */
export const SLOT_TOP = MOUNT[1] - 18 - 1.33

/** Gehäuse, Mitte im Ursprung, Rückwand bei -x, Glasseite bei +z */
export const tower = (m: Materials) => {
  const g = new THREE.Group()
  const glass = new THREE.Group()
  const cover = new THREE.Group()
  const rotors: Rotor[] = []
  const [X, Y, Z] = [CASE.x, CASE.y, CASE.z]
  const [hx, hy, hz] = [X / 2, Y / 2, Z / 2]
  const [bx, by, bz] = MOUNT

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
    frame.holes.push(path(-hx + 2.4, -hz + 2, X - 7, Z - 4, 0.6))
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
    for (let i = 0; i < 9; i++)
      bar.holes.push(path(-hx + 3.8 + i * 4, -0.2, 3, 0.4, 0.19))
    add(lid, plate(bar, 0.12, 0.02), m.inner, 0, hy - 0.2, z, UP)
  }
  // Front: Säulen, Wabenblech, darunter drei Lüfter auf einem Träger
  for (const z of [-hz + 0.6, hz - 0.6])
    add(g, box(1.6, Y, 1.9, 0.5), m.shell, hx + 0.4, 0, z)
  for (const y of [-hy + 1, hy - 1])
    add(g, box(1.5, 2, Z - 1, 0.3), m.shell, hx + 0.4, y, 0)
  add(g, perforated(Z - 2.6, Y - 3.6), m.mesh, hx + 0.95, 0, 0, [
    0,
    Math.PI / 2,
    0,
  ])
  decal(
    g,
    7,
    0.9,
    wordmark("#8ea0a2"),
    [hx + 1.16, -hy + 1, 0],
    [0, Math.PI / 2, 0]
  )
  const fans = [13.6, 0.8, -12]
  const holder = roundRect(
    -hz + 0.5,
    -hy + 0.6,
    Z - 1,
    Y - 1.2,
    0.3
  ) as THREE.Shape
  for (const y of fans) {
    holder.holes.push(hole(0.2, y, 5.85))
    for (const a of [-5.42, 5.42])
      for (const b of [-5.42, 5.42])
        holder.holes.push(path(0.2 + a - 0.2, y + b - 0.45, 0.4, 0.9, 0.18))
  }
  // Form: u = -z, v = y
  add(g, plate(holder, 0.15, 0.02, 40), m.inner, hx - 0.55, 0, 0, [
    0,
    Math.PI / 2,
    0,
  ])
  for (const y of fans) {
    // Offene Seite nach vorn: diese Lüfter saugen kühle Luft herein
    const f = fan(m, 12.4)
    f.group.rotation.y = Math.PI / 2
    f.group.position.set(hx - 1.9, y, -0.2)
    g.add(f.group)
    rotors.push(f.rotor)
    screwHeads(
      g,
      m,
      [-5.42, 5.42].flatMap((a) =>
        [-5.42, 5.42].map((b): P3 => [hx - 0.36, y + b, -0.2 + a])
      ),
      [0, Math.PI / 2, 0],
      0.3
    )
  }

  // ---------- Rückwand: alle Öffnungen aus den Maßen der Teile
  const rear = roundRect(-hz, -hy, Z, Y, 0.3) as THREE.Shape
  // Form: u = z, v = y
  rear.holes.push(path(bz - 0.1, by - 17.8, 4.5, 16, 0.12))
  const [fy, fz] = [hy - 11.4, 3.9]
  // Lüftergitter: Sechsecke innerhalb des Kreises, dazu vier Langlöcher
  for (let i = -9; i <= 9; i++)
    for (let j = -8; j <= 8; j++) {
      const [z, y] = [fz + i * 0.66 + (j % 2 ? 0.33 : 0), fy + j * 0.57]
      if (Math.hypot(z - fz, y - fy) > 5.35) continue
      rear.holes.push(
        shapeOf(
          Array.from({ length: 6 }, (_, k): P2 => [
            z + Math.cos((k / 6) * Math.PI * 2 + Math.PI / 6) * 0.31,
            y + Math.sin((k / 6) * Math.PI * 2 + Math.PI / 6) * 0.31,
          ])
        ) as unknown as THREE.Path
      )
    }
  for (const a of [-5.25, 5.25])
    for (const b of [-5.25, 5.25])
      rear.holes.push(path(fz + a - 0.2, fy + b - 0.55, 0.4, 1.1, 0.19))
  // Netzteil: Ausschnitt lässt einen Rand mit den vier Schraublöchern stehen
  const [py, pz] = [-hy + 5.3, -0.9]
  rear.holes.push(
    shapeOf([
      [pz - 6.3, py - 3.1],
      [pz - 3.9, py - 3.1],
      [pz - 3.9, py - 3.75],
      [pz + 6.2, py - 3.75],
      [pz + 6.2, py + 3.75],
      [pz - 6.3, py + 3.75],
    ]) as unknown as THREE.Path
  )
  const slotY = (i: number) => SLOT_TOP - i * SLOT_PITCH
  for (let i = 0; i < 7; i++)
    rear.holes.push(path(-hz + 3.5, slotY(i) - 0.62, 11.5, 1.24, 0.1))
  const rearWall = plate(rear, 0.25, 0.03, 20).applyMatrix4(
    new THREE.Matrix4().makeRotationY(-Math.PI / 2)
  )
  add(g, rearWall, m.shell, -hx, 0, 0)
  // Umgebogene Lasche, auf der die Slotblenden verschraubt werden
  const tabs = shapeOf([
    [slotY(6) - 1.1, 0],
    [slotY(0) + 1.1, 0],
    [slotY(0) + 1.1, 1.3],
    [slotY(6) - 1.1, 1.3],
  ])
  for (let i = 0; i < 7; i++) tabs.holes.push(hole(slotY(i), 0.72, 0.18))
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
    -hz + 15.2
  )
  // Abluft: offene Seite nach innen, Streben nach außen
  const back = fan(m, 12)
  back.group.rotation.y = Math.PI / 2
  back.group.position.set(-hx + 1.4, fy, fz)
  g.add(back.group)
  rotors.push(back.rotor)
  screwHeads(
    g,
    m,
    [-5.25, 5.25].flatMap((a) =>
      [-5.25, 5.25].map((b): P3 => [-hx - 0.3, fy + b, fz + a])
    ),
    [0, -Math.PI / 2, 0],
    0.34
  )
  // Slotblenden mit Luftschlitzen, jede sitzt mit einer Schraube auf der Lasche
  const coverShape = roundRect(-hz + 3, -0.92, 12.3, 1.84, 0.08) as THREE.Shape
  for (let i = 0; i < 12; i++)
    coverShape.holes.push(path(-hz + 4.1 + i * 0.86, -0.42, 0.5, 0.84, 0.12))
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
    add(parent, box(1.1, 1.8, 0.1, 0.02), m.steel, x + 0.6, y, -hz + 15.27)
    if (withScrew) thumb(parent, m, [x + 0.72, y, -hz + 15.34])
  }
  for (let i = 2; i < 7; i++) slotCover(g, -hx, slotY(i), true)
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
  const tray = roundRect(
    -hx + 0.3,
    -hy + 10.6,
    X - 4.5,
    Y - 10.9,
    0.2
  ) as THREE.Shape
  const grommets: [number, number, number, number][] = [
    [bx + 25.9, by - 15.4, 2, 12.6],
    [bx + 25.9, by - 25.8, 2, 8.8],
    [bx + 3.1, by + 0.5, 6.6, 1.7],
  ]
  for (const [x, y, w, h] of grommets) tray.holes.push(path(x, y, w, h, 0.8))
  // Ausschnitt hinter dem Sockel, damit die Rückplatte erreichbar bleibt
  tray.holes.push(path(bx + 5, by - 14, 11.2, 11.8, 1))
  // Ösen für Kabelbinder
  for (const [x, y] of [
    [26.2, -16.65],
    [26.2, -28],
    [11, -30.6],
    [19, -30.6],
    [2, -30.6],
  ]) {
    tray.holes.push(path(bx + x, by + y, 0.35, 0.9, 0.1))
    tray.holes.push(path(bx + x + 0.8, by + y, 0.35, 0.9, 0.1))
  }
  add(g, plate(tray, 0.15, 0.03), m.inner, 0, 0, -hz + 2.8)
  for (const [x, y, w, h] of grommets) {
    const s = roundRect(
      x - 0.25,
      y - 0.25,
      w + 0.5,
      h + 0.5,
      0.95
    ) as THREE.Shape
    s.holes.push(path(x + 0.15, y + 0.15, w - 0.3, h - 0.3, 0.65))
    add(g, plate(s, 0.4, 0.08), m.rubber, 0, 0, -hz + 2.65)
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
          -hz + 2.86
        )
  }
  // Abstandshalter genau unter den Löchern des Boards: Sechskant mit Gewinde
  const post = ring(0.36, 0.15)
  const [trayTop, boardBack] = [-hz + 2.95, bz]
  repeat(
    g,
    new THREE.CylinderGeometry(0.36, 0.36, boardBack - trayTop - 0.04, 6),
    m.gold,
    HOLES.map(([x, y]): P3 => [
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
    HOLES.map(([x, y]): P3 => [bx + x, by + y, boardBack - 0.035])
  )
  repeat(
    g,
    new THREE.CircleGeometry(0.15, 18),
    m.rubber,
    HOLES.map(([x, y]): P3 => [bx + x, by + y, boardBack - 0.03])
  )
  // Prägung am Träger: welcher Punkt zu welchem Format gehört
  HOLES.forEach(([x, y], i) =>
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
  add(backPanel, box(X - 0.6, Y - 0.6, 0.15, 0.05), m.shell, 0, 0, -hz - 0.05)
  for (const y of [-hy + 2.2, hy - 2.2])
    thumb(backPanel, m, [-hx + 0.9, y, -hz - 0.16], [Math.PI, 0, 0])
  g.add(backPanel)

  // Netzteilkammer: Ablage oben, Vorderseite abnehmbar
  const top = roundRect(
    -hx + 0.3,
    -hz + 3.05,
    X - 4.6,
    Z - 4.2,
    0.2
  ) as THREE.Shape
  for (let i = 0; i < 12; i++)
    top.holes.push(path(-hx + 5.6 + i * 1.1, -hz + 9, 0.55, 8, 0.26))
  add(shelf, plate(top, 0.15, 0.03), m.inner, 0, -hy + 10.72, 0, UP)
  const front = roundRect(
    -hx + 0.4,
    -hy + 0.4,
    X - 4.8,
    10.2,
    0.2
  ) as THREE.Shape
  front.holes.push(path(-hx + 4, -hy + 2.4, 12.6, 6.2, 0.6))
  add(cover, plate(front, 0.18, 0.04), m.inner, 0, 0, hz - 1.1)
  decal(cover, 12, 1.5, wordmark("#93a4a6"), [7.6, -hy + 5.6, hz - 0.9])
  add(cover, box(20, 0.12, 0.16, 0.04), m.glow, 7.2, -hy + 10.1, hz - 0.95)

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
  for (const x of [-1, 1])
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

// ---------- Stromkabel

/** Wie weit ein Kabel verlegt ist */
export type CableState = {
  /** Hinterer Strang, 0 noch nicht da, 1 bis zur Durchführung gelegt */
  grow: number
  /** Vorderes Ende, 0 steckt in der Durchführung, 1 schwebt über der Buchse */
  feed: number
  /** 0 schwebt über der Buchse, 1 sitzt */
  plug: number
}
type Plan = {
  cols: number
  /** Vom Netzteil hinter dem Träger entlang bis in die Durchführung */
  rear: Stop[]
  /** Aus der Durchführung zur Buchse, der letzte Punkt liegt am Stecker */
  front: Stop[]
  /** Bogen, den der Stecker auf dem Weg zur Buchse nimmt */
  arc: P3
  /** Gehäuse des Steckers: Breite, Tiefe, Höhe */
  plug: P3
  combs: number[]
}

/** Alle Maße im Koordinatensystem des Boards, wie `BOARD_AT` sie setzt */
const PLANS: Record<"atx" | "eps" | "gpu", Plan> = {
  // 24 Adern, rechts neben dem Board nach vorn
  atx: {
    cols: 12,
    rear: [
      { at: [15.2, -35.55, 2], side: [0, 0, 1], wide: 0.95, deep: 5 },
      { at: [16.6, -35.5, 2], side: [0, 0, 1], wide: 0.9, deep: 2.4 },
      { at: [19, -35, 1.1], side: [0.4, 0, 0.9], wide: 0.85 },
      { at: [21.4, -32.4, -1.5], side: [0.95, -0.1, 0.3], wide: 0.85 },
      { at: [22.1, -27, -1.95], side: [1, 0, 0], wide: 0.85 },
      { at: [22.1, -17, -1.95], side: [1, 0, 0], wide: 0.85 },
      { at: [23, -11.6, -1.95], side: [0.8, -0.6, 0], wide: 0.85 },
      { at: [25.2, -9.3, -1.85], side: [0.15, -1, 0], wide: 0.85 },
      { at: [26.85, -9, -0.7], side: [0, -1, 0], wide: 0.85 },
    ],
    front: [
      { at: [26.9, -9, 0.9], side: [0, -1, 0], wide: 0.85 },
      { at: [26.2, -9, 2.9], side: [0, -1, 0], wide: 0.9 },
      { at: [24.5, -9, 3.9], side: [0, -1, 0], wide: 0.95 },
      { at: [23.15, -9, 3.5], side: [0, -1, 0] },
      { at: [23, -9, 2.2], side: [0, -1, 0] },
    ],
    arc: [1.2, 0, 2],
    plug: [5.36, 1.15, 1.1],
    combs: [0.8],
  },
  // 8 Adern: hinter dem Netzteil nach links, oben über die Kante
  eps: {
    cols: 4,
    rear: [
      { at: [15.2, -34.6, 7.1], side: [0, 0, 1] },
      { at: [16.6, -34.6, 6.9], side: [0, 0.3, 0.95] },
      { at: [17.9, -34, 3.2], side: [0, 1, 0.1] },
      { at: [16, -33.3, -1.6], side: [0, 1, 0] },
      { at: [10.5, -32.2, -2.05], side: [0.15, 1, 0] },
      { at: [4.8, -29, -2.05], side: [0.75, 0.65, 0] },
      { at: [2.9, -23, -1.95], side: [1, 0, 0] },
      { at: [2.9, -8, -1.95], side: [1, 0, 0] },
      { at: [4.3, -1.4, -1.95], side: [1, 0, 0] },
      { at: [4.9, 1.2, -0.9], side: [1, 0, 0] },
    ],
    front: [
      { at: [4.9, 1.45, 0.9], side: [1, 0, 0] },
      { at: [4.9, 1.05, 2.7], side: [1, 0, 0] },
      { at: [4.9, 0, 3.5], side: [1, 0, 0] },
      { at: [4.9, -0.82, 3.1], side: [1, 0, 0] },
      { at: [4.9, -0.95, 2.1], side: [1, 0, 0] },
    ],
    arc: [0, 0.8, 1.6],
    plug: [1.95, 1.1, 1],
    combs: [],
  },
  // 12 Adern: durch die Wand neben dem Board und über die Kartenkante
  gpu: {
    cols: 6,
    rear: [
      { at: [15.2, -34.6, 10.1], side: [0, 0, 1] },
      { at: [17.2, -34.7, 10], side: [0, 0, 1], wide: 0.9 },
      { at: [23, -35.2, 6.6], side: [0.45, 0, 0.9], wide: 0.85 },
      { at: [28.2, -34.2, 0.4], side: [0.85, 0, 0.5], wide: 0.85 },
      { at: [30.2, -29.5, -1.9], side: [1, 0, 0], wide: 0.85 },
      { at: [30.3, -19.5, -1.95], side: [1, 0, 0], wide: 0.85 },
      { at: [29.7, -15.4, -1.95], side: [0.75, 0.65, 0], wide: 0.85 },
      { at: [28.2, -13.8, -1.85], side: [0.15, 1, 0], wide: 0.85 },
      { at: [26.9, -13.7, -0.7], side: [0, 1, 0], wide: 0.85 },
    ],
    front: [
      { at: [26.85, -13.7, 1.2], side: [0, 1, 0], wide: 0.85 },
      { at: [26.3, -13.7, 6.5], side: [-0.12, 1, 0], wide: 0.9 },
      { at: [24.4, -14.1, 12.4], side: [-0.4, 0.9, 0.1], wide: 0.9 },
      { at: [21, -15.9, 16.3], side: [-0.75, 0.66, 0], wide: 0.95 },
      { at: [18.2, -18.1, 16.9], side: [-0.98, 0.2, 0] },
      { at: [17.3, -18.95, 14.6], side: [-1, 0, 0] },
    ],
    arc: [1.5, 2.6, 2.4],
    plug: [2.3, 1.2, 1.2],
    combs: [0.72, 0.86],
  },
}
export type CableId = keyof typeof PLANS

/** Hebt den Stecker zum Einstecken an */
const HOVER = 2.6

/**
 * Gesleevte Stromkabel, vom Anschluss am Netzteil bis zum Stecker ein Strang.
 * `set` legt sie in jede Zwischenlage, `tidy` zieht die Schlaufen hinter dem
 * Träger glatt.
 */
export const cables = (m: Materials) => {
  const g = new THREE.Group()
  g.position.set(...MOUNT)
  const build = (id: CableId) => {
    const { cols, rear, front, arc, plug: size, combs } = PLANS[id]
    const group = new THREE.Group()
    const steps = (rear.length + front.length) * 7
    const wires = bundle({
      cols,
      rows: 2,
      gap: 0.4,
      radius: 0.165,
      steps,
      accent: (c) => c % 4 === 1,
      materials: [m.cable, m.cableAccent],
    })
    group.add(wires.group)
    // Stecker am Netzteil
    const [first] = rear
    for (const y of id === "atx" ? [0.95, -0.95] : [0]) {
      const w = id === "atx" ? 3.9 : cols * 0.42 + 0.2
      add(
        group,
        box(1, 1.06, w, 0.05),
        m.slot,
        15.2,
        first.at[1] + y,
        first.at[2]
      )
      add(
        group,
        box(0.7, 0.12, 0.7, 0.03),
        m.slot,
        15.1,
        first.at[1] + y + 0.6,
        first.at[2]
      )
    }
    // Stecker am Bauteil: x entlang der Pins, z zeigt von der Buchse weg
    const plug = new THREE.Group()
    const [w, d, h] = size
    add(plug, box(w, d, h, 0.06), m.slot)
    for (let i = 1; i < cols; i++)
      add(
        plug,
        box(0.03, d + 0.02, h - 0.2, 0),
        m.rubber,
        (i - cols / 2) * 0.42,
        0,
        0
      )
    // Rastclip: Wippe mit Griff oben und Haken unten
    const c = Math.min(1.2, w * 0.45)
    add(plug, box(c, 0.13, h + 0.25, 0.04), m.slot, 0, -d / 2 - 0.17, 0.05)
    add(plug, box(c, 0.2, 0.2, 0.03), m.slot, 0, -d / 2 - 0.06, 0.08)
    add(plug, box(c, 0.26, 0.15, 0.04), m.slot, 0, -d / 2 - 0.1, -h / 2 - 0.02)
    if (id !== "atx")
      decal(
        plug,
        w * 0.78,
        0.3,
        label(id === "eps" ? "CPU" : "12V-2x6  600 W", "#c4cfd1", 0.8),
        [0, d / 2 + 0.012, 0.05],
        [-Math.PI / 2, 0, Math.PI],
        { density: 260 }
      )
    compact(plug)
    group.add(plug)
    const holders = combs.map((t) => {
      const item = new THREE.Group()
      const n = cols * 0.38 + 0.15
      add(item, box(n, 1.02, 0.28, 0.08), m.black)
      compact(item)
      group.add(item)
      return { item, t }
    })
    g.add(group)

    // Schlaufen, die vor dem Bündeln hinter dem Träger hängen
    const slack = rear.map((stop, i): Stop => {
      const k = Math.sin((i / (rear.length - 1)) * Math.PI)
      const wave = Math.sin(i * 2.1 + cols) * 2.6 * k
      const behind = stop.at[2] < -1
      return {
        ...stop,
        at: [
          stop.at[0] + (behind ? wave : 0),
          stop.at[1] + (behind ? Math.cos(i * 1.7) * 1.2 * k : 0),
          stop.at[2] - (behind ? 0.25 * k : 0),
        ],
        wide: (stop.wide ?? 1) * (1 + 0.5 * k),
      }
    })
    const hole = rear[rear.length - 1]
    const tucked = front.map((_, i): Stop => ({
      ...hole,
      at: [hole.at[0], hole.at[1], hole.at[2] + 0.12 * (i + 1)],
    }))
    const share = (rear.length - 1) / (rear.length + front.length - 1)
    let key = ""
    const set = ({ grow, feed, plug: seated }: CableState, tidy: number) => {
      const next = [grow, feed, seated, tidy].map((v) => v.toFixed(4)).join()
      if (next === key) return
      key = next
      const raised = front.map((stop, i): Stop => {
        const k = Math.min(1, (i + 1) / (front.length - 1))
        const lift = HOVER * (1 - seated) * k * k
        const bow = Math.sin(feed * Math.PI) * (i / (front.length - 1))
        return {
          ...stop,
          at: [
            stop.at[0] + arc[0] * bow,
            stop.at[1] + arc[1] * bow,
            stop.at[2] + lift + arc[2] * bow,
          ],
        }
      })
      wires.lay([
        ...blendStops(slack, rear, tidy),
        ...blendStops(tucked, raised, feed),
      ])
      // Solange das Ende in der Durchführung steckt, ist vorn nichts zu sehen
      wires.grow(feed > 0.001 ? 1 : share * grow)
      wires.seat(plug, 1, -h / 2 + 0.05)
      plug.visible = feed > 0.02
      for (const { item, t } of holders) {
        wires.seat(item, t)
        item.visible = feed > 0.6
        item.scale.setScalar(Math.min(1, Math.max(0.01, (feed - 0.6) * 4)))
      }
    }
    set({ grow: 1, feed: 1, plug: 1 }, 1)
    return { group, plug, set }
  }
  return { group: g, atx: build("atx"), eps: build("eps"), gpu: build("gpu") }
}

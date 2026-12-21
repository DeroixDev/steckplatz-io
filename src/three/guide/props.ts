import * as THREE from "three"

import {
  add,
  box,
  decal,
  label,
  type Materials,
  plate,
  repeat,
  roundRect,
  shapeOf,
  sign,
  tube,
  wordmark,
} from "../kit"

type P3 = [number, number, number]
const UP: P3 = [Math.PI / 2, 0, 0]

/** Zusätzliche Oberflächen, die nur in der Werkstatt vorkommen */
export const createWorkshopMaterials = () => {
  const std = (o: THREE.MeshStandardMaterialParameters) =>
    new THREE.MeshStandardMaterial(o)
  return {
    card: std({ color: "#b07f4c", roughness: 0.9 }),
    cardDark: std({ color: "#a97c50", roughness: 0.9 }),
    print: std({ color: "#0b524c", roughness: 0.75 }),
    grip: std({ color: "#e0702b", roughness: 0.45 }),
    plastic: std({ color: "#f1f4f4", roughness: 0.35 }),
    /** Markiert die richtigen Steckplätze */
    hint: new THREE.MeshBasicMaterial({
      color: "#ff7a2e",
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    }),
    /** Kühle Luft vor, warme Luft hinter dem Kühler */
    cool: new THREE.MeshBasicMaterial({
      color: "#7fd4ee",
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    }),
    warm: new THREE.MeshBasicMaterial({
      color: "#ff9a52",
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    }),
    wrong: std({ color: "#c8201f", roughness: 0.5 }),
    right: std({ color: "#12806f", roughness: 0.5 }),
  }
}
export type Workshop = ReturnType<typeof createWorkshopMaterials>

type Radius = (angle: number) => number
/** Körper aus Querschnitten entlang z, jeder mit eigener Form */
const loft = (
  rows: [z: number, r: Radius][],
  segments = 72,
  from = 0,
  sweep = Math.PI * 2
) => {
  const position: number[] = []
  const index: number[] = []
  const n = segments + 1
  rows.forEach(([z, r], i) => {
    for (let k = 0; k < n; k++) {
      const a = from + (k / segments) * sweep
      position.push(Math.cos(a) * r(a), Math.sin(a) * r(a), z)
      if (!i || !k) continue
      const p = i * n + k
      index.push(p - n - 1, p - n, p, p - n - 1, p, p - 1)
    }
  })
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(position, 3)
  )
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  // Naht schließen: erste und letzte Spalte teilen sich die Richtung
  if (sweep > 6.28) {
    const { normal } = geometry.attributes
    for (let i = 0; i < rows.length; i++) {
      const [p, q] = [i * n, i * n + segments]
      const sum = new THREE.Vector3(
        normal.getX(p) + normal.getX(q),
        normal.getY(p) + normal.getY(q),
        normal.getZ(p) + normal.getZ(q)
      ).normalize()
      normal.setXYZ(p, sum.x, sum.y, sum.z)
      normal.setXYZ(q, sum.x, sum.y, sum.z)
    }
  }
  return geometry
}
const round =
  (r: number): Radius =>
  () =>
    r

/** Griffkörper: Halbmesser und Ausprägung der sechs Griffmulden je Höhe */
const GRIP: [z: number, r: number, lobes: number][] = [
  [15.35, 0.84, 0],
  [15.9, 0.83, 0.01],
  [16.6, 0.95, 0.035],
  [17.6, 1.2, 0.06],
  [18.8, 1.41, 0.075],
  [20, 1.49, 0.08],
  [21.2, 1.47, 0.08],
  [22.2, 1.37, 0.07],
  [22.9, 1.22, 0.04],
  [23.3, 1.06, 0.015],
]
const gripAt = (z: number): [r: number, lobes: number] => {
  let i = 0
  while (i < GRIP.length - 2 && z > GRIP[i + 1][0]) i++
  const [p, q] = [GRIP[i], GRIP[i + 1]]
  const k = THREE.MathUtils.smoothstep(z, p[0], q[0])
  return [p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k]
}
const grip = (z: number, extra = 0): Radius => {
  const [r, lobes] = gripAt(z)
  return (a) => r * (1 + lobes * Math.cos(a * 6)) + extra
}
const steps = (from: number, to: number, n: number) =>
  Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n)

/**
 * Kreuzschlitz-Schraubendreher PH2 mit 125er Klinge. Spitze im Ursprung, Griff
 * nach +z. Griff aus hartem Kern und weichen Griffflächen auf den Kanten.
 */
export const driver = (m: Materials, s: Workshop) => {
  const g = new THREE.Group()
  const core = new THREE.MeshPhysicalMaterial({
    color: "#e0702b",
    roughness: 0.3,
    clearcoat: 0.6,
    clearcoatRoughness: 0.25,
  })
  const soft = new THREE.MeshStandardMaterial({
    color: "#20272a",
    roughness: 0.88,
  })
  const tip = new THREE.MeshStandardMaterial({
    color: "#4b5256",
    roughness: 0.42,
    metalness: 0.9,
  })
  // Spitze: vier Flügel, die zum stumpfen Ende hin zusammenlaufen
  const flute =
    (r: number, deep: number): Radius =>
    (a) =>
      r * (1 - deep * Math.pow(Math.abs(Math.sin(a * 2)), 0.8))
  add(
    g,
    loft(
      [
        [0, round(0.005)],
        [0, flute(0.1, 0.42)],
        [0.06, flute(0.125, 0.46)],
        [0.3, flute(0.235, 0.52)],
        [0.46, flute(0.29, 0.42)],
        [0.62, flute(0.3, 0.2)],
        [0.8, round(0.3)],
        [2.05, round(0.3)],
      ],
      64
    ),
    tip
  )
  // Blanke Klinge mit Magnetring und Sechskant kurz vor dem Griff
  add(
    g,
    new THREE.CylinderGeometry(0.296, 0.296, 11.1, 36),
    m.nickel,
    0,
    0,
    7.6,
    UP
  )
  add(
    g,
    new THREE.CylinderGeometry(0.315, 0.315, 0.22, 36),
    m.copper,
    0,
    0,
    2.2,
    UP
  )
  add(
    g,
    new THREE.CylinderGeometry(0.46, 0.46, 0.95, 6),
    m.nickel,
    0,
    0,
    12.9,
    UP
  )
  decal(
    g,
    2.6,
    0.34,
    label("PH2 x 125", "#5b666a", 0.82),
    [0, -0.304, 9.4],
    [Math.PI / 2, Math.PI / 2, 0],
    { density: 260 }
  )

  const turn = new THREE.Group()
  // Kragen und Daumenmulde
  add(
    turn,
    loft(
      (
        [
          [13.3, 0.01],
          [13.3, 0.55],
          [13.36, 0.62],
          [13.9, 0.74],
          [14.3, 0.96],
          [14.5, 1.03],
          [14.72, 1.03],
          [14.9, 0.96],
          [15.1, 0.86],
          [15.36, 0.84],
        ] as const
      ).map(([z, r]): [number, Radius] => [z, round(r)]),
      60
    ),
    s.print
  )
  add(
    turn,
    loft(
      steps(15.35, 23.3, 48).map((z): [number, Radius] => [z, grip(z)]),
      108
    ),
    core
  )
  // Weiche Flächen auf den sechs Kanten, quer geriffelt, an den Enden versenkt
  const half = 0.235
  for (let i = 0; i < 6; i++) {
    const middle = (i / 6) * Math.PI * 2
    add(
      turn,
      loft(
        steps(16.3, 22.5, 124).map((z): [number, Radius] => {
          const ends = Math.min(1, (z - 16.3) * 3, (22.5 - z) * 3)
          const rib = 0.02 * Math.sin((z - 16.3) * 20)
          return [
            z,
            (a) => {
              const side = Math.min(1, (1 - Math.abs(a - middle) / half) * 5)
              return grip(
                z,
                -0.03 +
                  0.085 * Math.min(ends, side) +
                  rib * Math.min(ends, side)
              )(a)
            },
          ]
        }),
        18,
        middle - half,
        half * 2
      ),
      soft
    )
  }
  // Kappe am Ende mit Kupferring und Zeichen
  add(
    turn,
    loft(
      (
        [
          [23.28, 1.06],
          [23.5, 1.02],
          [23.78, 0.86],
          [23.9, 0.64],
          [23.92, 0.01],
        ] as const
      ).map(([z, r]): [number, Radius] => [z, round(r)]),
      60
    ),
    s.print
  )
  add(
    turn,
    new THREE.TorusGeometry(1.065, 0.045, 10, 60),
    m.copper,
    0,
    0,
    23.29
  )
  decal(
    turn,
    0.85,
    0.85,
    sign(null, "#e0702b", "#f1f4f4"),
    [0, 0, 23.932],
    [0, 0, 0],
    { density: 260 }
  )
  // Schriftzug in zwei gegenüberliegenden Mulden
  for (const a of [Math.PI / 6, (Math.PI * 7) / 6]) {
    const holder = new THREE.Group()
    holder.rotation.z = a
    const [r, lobes] = gripAt(20.1)
    decal(
      holder,
      3.3,
      0.4,
      wordmark("#ffffff", "#0b3f3b"),
      [r * (1 - lobes) + 0.045, 0, 20.1],
      [0, Math.PI / 2, 0],
      { density: 240 }
    )
    turn.add(holder)
  }
  g.add(turn)
  return { group: g, turn }
}

export const carton = (s: Workshop) => {
  const g = new THREE.Group()
  const [w, d, h] = [33, 27, 5.2]
  add(g, box(w, d, h, 0.15), s.card, 0, 0, h / 2)
  add(g, box(w - 0.4, d - 0.4, 0.06, 0), s.card, 0, 0, 0.05)
  // Vorderseite: was drin ist
  decal(
    g,
    15,
    1.8,
    wordmark("#0b3f3b", "#8a3a0c"),
    [-6.6, -d / 2 - 0.02, 3.2],
    [Math.PI / 2, 0, 0]
  )
  decal(
    g,
    12,
    0.8,
    label("B850 ATX MAINBOARD", "#3d2a18", 0.8, "left", 600),
    [-8.1, -d / 2 - 0.02, 1.5],
    [Math.PI / 2, 0, 0]
  )
  decal(
    g,
    3.4,
    3.4,
    sign("#0b4a44", "#e76e23"),
    [13.4, -d / 2 - 0.02, 2.6],
    [Math.PI / 2, 0, 0]
  )
  return g
}

export const syringe = (m: Materials, s: Workshop) => {
  const g = new THREE.Group()
  add(
    g,
    new THREE.CylinderGeometry(0.16, 0.07, 1.1, 20),
    s.plastic,
    0,
    0,
    0.55,
    UP
  )
  add(
    g,
    new THREE.CylinderGeometry(0.55, 0.55, 5.4, 32),
    s.plastic,
    0,
    0,
    3.8,
    UP
  )
  add(
    g,
    new THREE.CylinderGeometry(0.56, 0.56, 2.6, 32, 1, true),
    s.print,
    0,
    0,
    3.6,
    UP
  )
  decal(
    g,
    2.2,
    0.42,
    wordmark("#ffffff"),
    [0, -0.575, 3.6],
    [Math.PI / 2, 0, Math.PI / 2]
  )
  add(g, box(2.3, 1.1, 0.16, 0.07), s.plastic, 0, 0, 6.5)
  const plunger = new THREE.Group()
  add(
    plunger,
    new THREE.CylinderGeometry(0.16, 0.16, 3.4, 12),
    m.black,
    0,
    0,
    8.2,
    UP
  )
  add(
    plunger,
    new THREE.CylinderGeometry(0.62, 0.62, 0.2, 28),
    m.black,
    0,
    0,
    9.9,
    UP
  )
  g.add(plunger)
  return { group: g, plunger }
}

/** Haltebügel oben und unten am Sockel, mit Bolzen für die Federschrauben */
export const bracket = (m: Materials) => {
  const g = new THREE.Group()
  add(g, box(7.6, 1, 0.24, 0.08), m.anthracite, 0, 0, 1.28)
  for (const x of [-2.9, 2.9])
    add(
      g,
      new THREE.CylinderGeometry(0.32, 0.32, 1, 20),
      m.black,
      x,
      0,
      0.66,
      UP
    )
  add(
    g,
    new THREE.CylinderGeometry(0.24, 0.24, 0.8, 20),
    m.nickel,
    0,
    0,
    1.8,
    UP
  )
  repeat(
    g,
    new THREE.TorusGeometry(0.24, 0.025, 6, 20),
    m.steel,
    Array.from({ length: 6 }, (_, i): P3 => [0, 0, 1.6 + i * 0.1])
  )
  return g
}

/** Lüfterkabel: Stecker im Ursprung, von dort flach zum Rahmen des Lüfters */
export const fanLead = (m: Materials, way: P3[]) => {
  const g = new THREE.Group()
  add(g, box(1.15, 0.5, 0.9, 0.06), m.black, 0, 0, 0.62)
  add(g, box(0.5, 0.12, 0.7, 0.03), m.black, 0, -0.3, 0.6)
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.17
    add(
      g,
      tube(
        [
          [x * 1.3, 0, 0.95],
          [x * 1.3, 0, 1.7],
          ...way.map(([a, b, c]): P3 => [a + x, b, c]),
        ],
        0.075,
        44
      ),
      i === 1 ? m.cableAccent : m.cable
    )
  }
  return g
}
/** Vorderer Lüfter an CPU_FAN, hinterer an CPU_OPT, Lage im Boardmaß */
export const LEADS: { at: P3; way: P3[] }[] = [
  {
    at: [14.58, -1, 0.3],
    way: [
      [-0.2, -0.5, 2.7],
      [-0.5, -1.3, 3.6],
      [-0.5, -1.7, 4.6],
    ],
  },
  {
    at: [12.98, -1, 0.3],
    way: [
      [-1.2, -0.2, 2.9],
      [-3.6, -0.3, 3.3],
      [-5.4, -0.9, 3.7],
      [-5.9, -1.6, 4.6],
    ],
  },
]

/** Einzelstecker vom Gehäuse für die Frontpanel-Leiste */
export const panelPlug = (
  m: Materials,
  text: string,
  color: string,
  side: number
) => {
  const g = new THREE.Group()
  add(g, box(0.5, 0.25, 1.35, 0.03), m.black, 0, 0, 0.75)
  for (const s of [1, -1])
    decal(
      g,
      1.25,
      0.2,
      label(text, "#ffffff", 0.82),
      [0, s * -0.128, 0.78],
      [Math.PI / 2, 0, s > 0 ? Math.PI / 2 : -Math.PI / 2],
      { density: 260 }
    )
  const wire = new THREE.MeshStandardMaterial({ color, roughness: 0.8 })
  for (const [i, x] of [-0.13, 0.13].entries())
    add(
      g,
      tube(
        [
          [x, 0, 1.4],
          [x, side * 0.08, 2.1],
          [x + 0.5, side * 0.2 + 0.7, 2.9],
          [x + 3.2, side * 0.3 + 3.6, 2.8],
          // Durch die untere Durchführung auf die Rückseite
          [x * 2 + 6.1, side * 0.3 + 6.6, 1.2],
          [x * 2 + 6.4, side * 0.3 + 7.2, -3.4],
        ],
        0.055,
        44
      ),
      i ? m.white : wire
    )
  return g
}

/**
 * Stecker für die USB-Buchsen vorn am Gehäuse, 2 × 10 Pins. Ursprung über der
 * Mitte der Stiftleiste, das dicke Kabel läuft nach rechts in die Durchführung.
 */
export const frontUsbPlug = (m: Materials) => {
  const g = new THREE.Group()
  add(g, box(0.95, 2.95, 1.05, 0.06), m.black, 0, 0, 0.6)
  // Nase an der Längsseite, sie passt nur in einer Richtung in den Kragen
  add(g, box(0.16, 0.9, 0.7, 0.03), m.black, -0.55, 0, 0.45)
  decal(
    g,
    2.4,
    0.5,
    label("USB 3", "#ffffff", 0.8),
    [0, 0, 1.135],
    [0, 0, Math.PI / 2],
    { density: 260 }
  )
  add(
    g,
    tube(
      [
        [0, 0, 1.1],
        [0.1, 0, 1.6],
        [0.9, -0.2, 2],
        [2.6, -0.4, 1.9],
        [4, -0.8, 1],
        [4.4, -1.4, -0.6],
        [4.5, -2, -2.2],
      ],
      0.24,
      90
    ),
    m.cable
  )
  return g
}

/**
 * Stecker für die Audiobuchsen vorn, 2 × 5 Pins mit einer Lücke. Die Litzen
 * laufen unter der Boardkante zur Front.
 */
export const frontAudioPlug = (m: Materials) => {
  const g = new THREE.Group()
  add(g, box(1.37, 0.62, 1.25, 0.05), m.black, 0, 0, 0.66)
  decal(
    g,
    1.25,
    0.24,
    label("HD AUDIO", "#ffffff", 0.82),
    [0, -0.316, 0.75],
    [Math.PI / 2, 0, 0],
    { density: 260 }
  )
  const colors = ["#c8201f", "#e9efef", "#2a2f31", "#2563c9"].map(
    (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.8 })
  )
  for (const [i, color] of colors.entries()) {
    const x = (i - 1.5) * 0.26
    add(
      g,
      tube(
        [
          [x, 0, 1.25],
          [x, -0.1, 1.9],
          [x + 0.3, -0.9, 2.3],
          [x + 2, -1.6, 1.9],
          [x + 8, -1.7, 1.4],
          [x + 14, -1.6, 1.2],
          [x + 15.5, -1.7, -0.4],
          [x + 15.8, -1.8, -2.6],
        ],
        0.06,
        60
      ),
      color
    )
  }
  return g
}

/**
 * Kabel vor dem vorderen Kühlerlüfter, Ursprung in der Mitte des Kühlers.
 * `loose` hängt als Schlaufe vor den Blättern, `neat` liegt oben am Rahmen.
 */
export const strayLead = (m: Materials) => {
  const lead = (points: P3[]) => {
    const g = new THREE.Group()
    for (const [i, dy] of [-0.09, 0.09].entries())
      add(
        g,
        tube(
          points.map(([x, y, z]): P3 => [x, y + dy, z]),
          0.075,
          120
        ),
        i ? m.cableAccent : m.cable
      )
    return g
  }
  const x = 5.3
  const loose = lead([
    [x, 6.6, 15.4],
    [x, 5.4, 13],
    [x + 0.1, 3.2, 9.8],
    [x + 0.15, 0.4, 7.6],
    [x + 0.1, -2.8, 9.4],
    [x, -5.2, 13],
    [x, -6.6, 15.4],
  ])
  const neat = lead([
    [x, 6.6, 15.4],
    [x, 3.2, 15.55],
    [x, 0, 15.6],
    [x, -3.2, 15.55],
    [x, -6.6, 15.4],
  ])
  return { loose, neat }
}

/** Pfeil für den Luftstrom, zeigt nach -x */
export const airArrow = (s: Workshop, warm: boolean) => {
  const shape = shapeOf([
    [0, 0.16],
    [-2.1, 0.16],
    [-2.1, 0.6],
    [-3.2, 0],
    [-2.1, -0.6],
    [-2.1, -0.16],
    [0, -0.16],
  ])
  const item = new THREE.Mesh(plate(shape, 0.12, 0.02), warm ? s.warm : s.cool)
  item.rotation.x = Math.PI / 2
  const g = new THREE.Group()
  g.add(item)
  return g
}

/** Flache Plakette mit Haken oder Kreuz */
export const badge = (s: Workshop, ok: boolean) => {
  const g = new THREE.Group()
  add(
    g,
    new THREE.CylinderGeometry(1.25, 1.25, 0.25, 48),
    ok ? s.right : s.wrong,
    0,
    0,
    0,
    UP
  )
  const bar = (w: number, x: number, y: number, a: number) =>
    add(g, box(w, 0.3, 0.1, 0.04), s.plastic, x, y, 0.15, [0, 0, a])
  if (ok) {
    bar(0.75, -0.4, -0.2, -0.8)
    bar(1.35, 0.25, 0.05, 0.85)
  } else {
    bar(1.5, 0, 0, Math.PI / 4)
    bar(1.5, 0, 0, -Math.PI / 4)
  }
  return g
}

/** Bildstecker (DisplayPort), Kontaktseite zeigt nach +x */
export const videoPlug = (m: Materials, s: Workshop) => {
  const g = new THREE.Group()
  add(g, box(1, 0.48, 1.5, 0.04), m.nickel, 0.4, 0, 0)
  add(g, box(3, 1.05, 2, 0.22), m.black, -1.6, 0, 0)
  decal(
    g,
    1.6,
    0.34,
    wordmark("#cfdada"),
    [-1.6, 0.54, 0],
    [-Math.PI / 2, 0, 0],
    { density: 120 }
  )
  add(
    g,
    tube(
      [
        [-3, 0, 0],
        [-6, -0.3, 0],
        [-11, -4, 1],
        [-14, -12, 3],
        [-15, -24, 6],
      ],
      0.34,
      50
    ),
    m.cable
  )
  add(g, new THREE.CylinderGeometry(0.42, 0.36, 1, 20), s.grip, -3.4, 0, 0, [
    0,
    0,
    Math.PI / 2,
  ])
  return g
}

/** Kaltgerätestecker, Kontaktseite zeigt nach +x */
export const powerCord = (m: Materials) => {
  const g = new THREE.Group()
  add(g, box(1.7, 1.55, 2.1, 0.12), m.black, 0.2, 0, 0)
  add(g, box(2.6, 2.3, 2.9, 0.4), m.black, -1.6, 0, 0)
  add(
    g,
    tube(
      [
        [-2.8, 0, 0],
        [-6, -0.2, 0],
        [-11, -2.2, -1],
        [-18, -3.6, -4],
        [-30, -4, -9],
      ],
      0.46,
      50
    ),
    m.cable
  )
  return g
}

export type Screen = {
  texture: THREE.CanvasTexture
  show: (state: string) => void
}

/** BIOS-Ansicht mit den Werten, die man beim ersten Start wirklich prüft */
const drawBios = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
  const font = (size: number, weight = 500) =>
    (ctx.font = `${weight} ${size}px Inter, Helvetica, Arial, sans-serif`)
  const put = (
    t: string,
    x: number,
    y: number,
    size: number,
    color = "#dbe7e7",
    weight = 500
  ) => {
    font(size, weight)
    ctx.fillStyle = color
    ctx.fillText(t, x, y)
  }
  ctx.fillStyle = "#0b2226"
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = "#0f6c64"
  ctx.fillRect(0, 0, w, 92)
  ctx.save()
  ctx.translate(36, 26)
  wordmark("#ffffff")(ctx, 330, 44)
  ctx.restore()
  put("UEFI BIOS   Easy Mode", 400, 58, 28, "#cfeae5", 600)
  put("19.12.2026   14:32", w - 290, 58, 26, "#cfeae5", 600)
  const card = (
    x: number,
    y: number,
    cw: number,
    ch: number,
    title: string
  ) => {
    ctx.fillStyle = "#12343a"
    ctx.fillRect(x, y, cw, ch)
    put(title, x + 24, y + 42, 24, "#7fd0c4", 700)
  }
  card(36, 124, 600, 260, "Prozessor")
  put("SP-0800  8 Kerne", 60, 214, 34, "#fff", 700)
  put("Temperatur", 60, 276, 24)
  put("38 °C", 60, 340, 56, "#fff", 800)
  put("Takt", 330, 276, 24)
  put("4,70 GHz", 330, 336, 42, "#fff", 700)
  card(664, 124, w - 700, 260, "Arbeitsspeicher")
  put("2 x 16 GB  DDR5", 688, 214, 34, "#fff", 700)
  put("A2  16 GB     B2  16 GB", 688, 264, 24)
  put("Takt 4800 MT/s", 688, 318, 24)
  ctx.fillStyle = "#e76e23"
  ctx.fillRect(688, 338, 190, 34)
  put("EXPO  Aus", 704, 363, 23, "#fff", 700)
  card(36, 412, 600, 236, "Laufwerke")
  put("M.2_1   STECKPLATZ NVMe 2 TB", 60, 502, 28, "#fff", 600)
  put("SATA 1 bis 4   leer", 60, 552, 24)
  card(664, 412, w - 700, 236, "Lüfter")
  ;[
    ["CPU_FAN", "840 U/min", 0.42],
    ["Front 1 bis 3", "620 U/min", 0.31],
    ["Hinten", "600 U/min", 0.3],
  ].forEach(([n, v, k], i) => {
    put(n as string, 688, 496 + i * 48, 24)
    ctx.fillStyle = "#1d4a50"
    ctx.fillRect(870, 478 + i * 48, 220, 20)
    ctx.fillStyle = "#35c3ae"
    ctx.fillRect(870, 478 + i * 48, 220 * (k as number), 20)
    put(v as string, 1106, 496 + i * 48, 22, "#fff", 600)
  })
  put(
    "F10 Speichern und beenden      F7 Erweiterter Modus",
    36,
    h - 22,
    22,
    "#8fb3b3"
  )
}

export const monitor = (m: Materials) => {
  const g = new THREE.Group()
  const canvas = document.createElement("canvas")
  canvas.width = 1280
  canvas.height = 720
  const ctx = canvas.getContext("2d")!
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  let state = ""
  const show = (next: string) => {
    if (next === state) return
    state = next
    ctx.fillStyle = "#040707"
    ctx.fillRect(0, 0, 1280, 720)
    if (next === "logo") {
      ctx.save()
      ctx.translate(340, 290)
      wordmark("#ffffff", "#35c3ae")(ctx, 600, 90)
      ctx.restore()
      ctx.fillStyle = "#8fa5a5"
      ctx.font = "500 24px Inter, Helvetica, Arial, sans-serif"
      ctx.textAlign = "center"
      ctx.fillText("Entf oder F2 öffnet das BIOS", 640, 640)
      ctx.textAlign = "left"
    }
    if (next === "bios") drawBios(ctx, 1280, 720)
    texture.needsUpdate = true
  }
  show("aus")
  // Bildschirm zeigt nach +z, Standfuß auf y = 0
  add(g, box(61, 35.6, 1.4, 0.5), m.black, 0, 30, 0)
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(59.6, 33.5),
    new THREE.MeshBasicMaterial({ map: texture, toneMapped: false })
  )
  screen.position.set(0, 30.4, 0.73)
  g.add(screen)
  decal(g, 5, 0.6, wordmark("#8ea0a2"), [0, 12.95, 0.72])
  add(g, box(22, 18, 3, 1), m.black, 0, 30, -2)
  add(g, box(5, 28, 1.8, 0.6), m.anthracite, 0, 15, -4)
  add(g, box(26, 0.9, 20, 0.4), m.anthracite, 0, 0.45, -2)
  return { group: g, show }
}

export const keyboard = (m: Materials) => {
  const g = new THREE.Group()
  add(g, box(36, 1.6, 13.4, 0.5), m.anthracite, 0, 0.9, 0)
  const keys: P3[] = []
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 17; c++)
      if (!(r === 4 && c > 3 && c < 9) && (r || c))
        keys.push([-16.2 + c * 2.02, 2, -4.9 + r * 2.35])
  repeat(g, box(1.7, 0.9, 1.95, 0.22), m.black, keys)
  add(g, box(9.8, 0.9, 1.95, 0.22), m.black, -4.1, 2, 4.5)
  add(g, box(1.7, 0.92, 1.95, 0.22), m.cableAccent, -16.2, 2.01, -4.9)
  return g
}

export const mouse = (m: Materials) => {
  const g = new THREE.Group()
  const body = new THREE.SphereGeometry(
    3.1,
    40,
    24,
    0,
    Math.PI * 2,
    0,
    Math.PI / 2
  ).scale(1, 1.15, 1.85)
  add(g, body, m.black, 0, 0.1, 0)
  add(
    g,
    new THREE.CylinderGeometry(0.55, 0.55, 0.5, 24),
    m.cableAccent,
    0,
    3.2,
    -2.6,
    [0, 0, Math.PI / 2]
  )
  add(g, box(0.08, 0.4, 3.6, 0), m.rubber, 0, 3.05, -3)
  return g
}

/** Klettbänder um die Stränge hinter dem Träger, in Boardmaßen */
export const strapSet = (m: Materials, s: Workshop) => {
  const g = new THREE.Group()
  const ties = (
    [
      [22.1, -26, 4.4],
      [22.1, -17.5, 4.4],
      [2.9, -21, 2],
      [2.9, -9, 2],
      [30.25, -27, 2.7],
      [30.25, -20.5, 2.7],
    ] as const
  ).map(([x, y, w]) => {
    const item = new THREE.Group()
    item.position.set(x, y, -1.95)
    const loop = roundRect(-w / 2, -0.52, w, 1.04, 0.4) as THREE.Shape
    loop.holes.push(
      roundRect(
        -w / 2 + 0.09,
        -0.43,
        w - 0.18,
        0.86,
        0.34,
        new THREE.Path()
      ) as THREE.Path
    )
    // Geschlossenes Band, das freie Ende liegt obenauf
    add(item, plate(loop, 1.1, 0.02), s.grip, 0, 0.55, 0, [Math.PI / 2, 0, 0])
    add(item, box(w * 0.5, 1.12, 0.07, 0.03), s.grip, w * 0.2, 0, -0.57)
    add(item, box(0.28, 1.12, 0.08, 0.03), m.rubber, w * 0.45, 0, -0.58)
    g.add(item)
    return item
  })
  return { group: g, ties }
}

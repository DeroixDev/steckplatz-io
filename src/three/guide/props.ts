import * as THREE from "three"

import {
  add,
  box,
  decal,
  label,
  type Materials,
  paint,
  plate,
  repeat,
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
    card: std({ color: "#c99a6a", roughness: 0.9 }),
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
    air: new THREE.MeshBasicMaterial({
      color: "#1a9c8c",
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    }),
    wrong: std({ color: "#c8201f", roughness: 0.5 }),
    right: std({ color: "#12806f", roughness: 0.5 }),
  }
}
export type Workshop = ReturnType<typeof createWorkshopMaterials>

/** Arbeitsmatte mit Zentimeterraster, liegt auf y = 0 */
export const table = () => {
  const [w, h] = [190, 130]
  const map = paint(2280, 1560, (ctx, cw, ch) => {
    const u = cw / w
    ctx.fillStyle = "#c4ddd7"
    ctx.fillRect(0, 0, cw, ch)
    for (let i = 0; i <= w; i += 2) {
      ctx.fillStyle = i % 10 ? "rgba(15,108,100,.10)" : "rgba(15,108,100,.28)"
      ctx.fillRect(i * u - 1, 0, 2, ch)
      if (i <= h) ctx.fillRect(0, i * u - 1, cw, 2)
    }
    // Zum Rand hin ausblenden, damit die Matte im Hintergrund aufgeht
    ctx.globalCompositeOperation = "destination-in"
    const fade = ctx.createRadialGradient(
      cw / 2,
      ch / 2,
      ch * 0.28,
      cw / 2,
      ch / 2,
      cw * 0.5
    )
    fade.addColorStop(0, "#000")
    fade.addColorStop(0.55, "#000")
    fade.addColorStop(1, "transparent")
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, cw, ch)
  })
  const item = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshStandardMaterial({
      map,
      transparent: true,
      roughness: 0.95,
      envMapIntensity: 0.55,
    })
  )
  item.rotation.x = -Math.PI / 2
  item.receiveShadow = true
  return item
}

/** Schraubendreher, Spitze im Ursprung, Griff nach +z */
export const driver = (m: Materials, s: Workshop) => {
  const g = new THREE.Group()
  add(g, new THREE.CylinderGeometry(0.09, 0.2, 0.5, 4), m.steel, 0, 0, 0.25, [
    -Math.PI / 2,
    0,
    0,
  ])
  add(
    g,
    new THREE.CylinderGeometry(0.24, 0.24, 13.6, 24),
    m.nickel,
    0,
    0,
    7.2,
    UP
  )
  const turn = new THREE.Group()
  const profile = [
    [0.01, 13.6],
    [0.62, 13.6],
    [0.85, 14],
    [0.85, 14.6],
    [0.68, 15.1],
    [0.95, 15.9],
    [1.35, 17],
    [1.42, 20],
    [1.3, 22.6],
    [0.95, 23.6],
    [0.01, 23.9],
  ].map(([x, y]) => new THREE.Vector2(x, y))
  add(turn, new THREE.LatheGeometry(profile, 40), s.grip, 0, 0, 0, UP)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    add(
      turn,
      box(0.5, 0.16, 5, 0.07),
      m.rubber,
      Math.cos(a) * 1.36,
      Math.sin(a) * 1.36,
      19.4,
      [0, 0, a + Math.PI / 2]
    )
  }
  g.add(turn)
  return { group: g, turn }
}

export const carton = (s: Workshop) => {
  const g = new THREE.Group()
  const [w, d, h] = [33, 27, 5.2]
  add(g, box(w, d, h, 0.15), s.print, 0, 0, h / 2)
  add(g, box(w - 0.4, d - 0.4, 0.06, 0), s.card, 0, 0, 0.05)
  // Vorderseite: was drin ist
  decal(
    g,
    15,
    1.8,
    wordmark("#ffffff"),
    [-6.6, -d / 2 - 0.02, 3.2],
    [Math.PI / 2, 0, 0]
  )
  decal(
    g,
    12,
    0.8,
    label("B850 ATX MAINBOARD", "#bfe3dc", 0.8, "left", 600),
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

/** Lüfterkabel mit vierpoligem Stecker, Stecker sitzt bei [0, 0, 0] */
export const fanLead = (m: Materials) => {
  const g = new THREE.Group()
  add(g, box(1.15, 0.5, 0.9, 0.06), m.black, 0, 0, 0.62)
  add(g, box(0.5, 0.12, 0.7, 0.03), m.black, 0, -0.3, 0.6)
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.22
    add(
      g,
      tube(
        [
          [x, 0, 1],
          [x, 0, 1.9],
          [x - 0.3, -0.7, 2.9],
          [x * 0.5 - 0.6, -1.6, 3.8],
          [x * 0.5 - 0.6, -2.1, 5],
        ],
        0.075,
        26
      ),
      i === 1 ? m.cableAccent : m.cable
    )
  }
  return g
}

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
          [x, side * 0.1, 2],
          [x + 0.2, side * 0.9, 2.7],
          [x + 0.9, side * 2.2, 2.6],
          [x + 2.6, side * 3.4, 2],
        ],
        0.055,
        30
      ),
      i ? m.white : wire
    )
  return g
}

/** Pfeil für den Luftstrom, zeigt nach -x */
export const airArrow = (s: Workshop) => {
  const shape = shapeOf([
    [0, 0.28],
    [-3.2, 0.28],
    [-3.2, 0.85],
    [-4.8, 0],
    [-3.2, -0.85],
    [-3.2, -0.28],
    [0, -0.28],
  ])
  const item = new THREE.Mesh(plate(shape, 0.12, 0.02), s.air)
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
      if (!(r === 4 && c > 3 && c < 9))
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

/** Kabel hinter dem Mainboard-Träger samt Klettbändern, im Gehäusemaß */
export const rearLoom = (m: Materials, s: Workshop, [hx, hy, hz]: P3) => {
  const g = new THREE.Group()
  const z = -hz + 1.5
  const runs: THREE.Mesh[] = []
  const run = (
    points: [number, number][],
    count: number,
    r: number,
    gap: number,
    accent = -1
  ) => {
    for (let i = 0; i < count; i++) {
      const o = (i - (count - 1) / 2) * gap
      runs.push(
        add(
          g,
          tube(
            points.map(([x, y]): P3 => [
              x + o,
              y + o * 0.35,
              z + (i % 2) * 0.35,
            ]),
            r,
            90,
            0.35
          ),
          i === accent ? m.cableAccent : m.cable
        )
      )
    }
  }
  const gx = -hx + 28.4
  run(
    [
      [-hx + 14, -hy + 5],
      [-hx + 20, -hy + 9],
      [gx, -hy + 14],
      [gx, 2],
      [gx, hy - 11],
    ],
    9,
    0.24,
    0.42,
    4
  )
  run(
    [
      [-hx + 14, -hy + 6.5],
      [-hx + 17, -hy + 12],
      [-hx + 18.6, 0],
      [-hx + 15, hy - 8],
      [-hx + 7.7, hy - 2.4],
    ],
    6,
    0.22,
    0.4,
    2
  )
  run(
    [
      [-hx + 14, -hy + 4],
      [gx - 1, -hy + 8],
      [gx + 2, -hy + 12],
      [gx + 2.6, -hy + 19],
    ],
    5,
    0.22,
    0.4,
    2
  )
  run(
    [
      [hx - 5, hy - 3],
      [hx - 6, 4],
      [hx - 8, -8],
      [gx + 3, -hy + 12.4],
    ],
    4,
    0.12,
    0.28,
    1
  )
  const ties: THREE.Object3D[] = []
  const tie = (x: number, y: number, w: number, a = 0) => {
    const item = new THREE.Group()
    item.position.set(x, y, z - 0.1)
    item.rotation.z = a
    add(item, box(w, 1.3, 1.1, 0.12), s.grip)
    add(item, box(1.2, 1.3, 0.16, 0.05), m.rubber, w / 2 - 0.5, 0, -0.6)
    g.add(item)
    ties.push(item)
  }
  tie(gx, 4, 4.6)
  tie(gx, -7, 4.6)
  tie(-hx + 18.2, -3, 3.4, -0.1)
  tie(-hx + 16.4, 10, 3.4, 0.5)
  return { group: g, runs, ties }
}

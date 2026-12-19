import * as THREE from "three"

import {
  add,
  box,
  decal,
  hole,
  label,
  type Materials,
  paint,
  plate,
  random,
  repeat,
  roundRect,
  screw,
  screwHeads,
  shapeOf,
  sign,
  tube,
  wordmark,
} from "./kit"

type P3 = [number, number, number]

/**
 * Mainboard im ATX-Maß. Ursprung ist die Ecke oben an der Rückwand, x zeigt
 * zur Gehäusefront, y nach unten negativ, z aus dem Board heraus.
 */
export const W = 24.4
export const H = 30.5
const T = 0.16
export const SOCKET: [number, number] = [10.6, -8]
export const RAM_X = [17.3, 18.25, 19.2, 20.15]
export const SLOT_Y = -18
export const HOLES: [number, number][] = [0.95, 15.6, 23.4].flatMap((x) =>
  [-0.95, -16.4, -29.5].map((y): [number, number] => [x, y])
)

const pcb = () =>
  paint(1220, 1525, (ctx, w, h) => {
    const u = w / W
    const rnd = random(21)
    ctx.fillStyle = "#15191b"
    ctx.fillRect(0, 0, w, h)
    // Leiterbahnen in Bündeln, nur einen Hauch heller als das Board
    ctx.lineJoin = "round"
    for (let b = 0; b < 46; b++) {
      let [x, y] = [rnd() * w, rnd() * h]
      const lanes = 3 + Math.floor(rnd() * 7)
      const path = [[x, y]]
      let dir = Math.floor(rnd() * 8)
      for (let i = 0; i < 4; i++) {
        const len = 60 + rnd() * 240
        x += Math.cos((dir * Math.PI) / 4) * len
        y += Math.sin((dir * Math.PI) / 4) * len
        path.push([x, y])
        dir += rnd() > 0.5 ? 1 : -1
      }
      ctx.strokeStyle = rnd() > 0.85 ? "#2b3a3a" : "#20272a"
      ctx.lineWidth = 2.4
      for (let l = 0; l < lanes; l++) {
        ctx.beginPath()
        path.forEach(([px, py], i) =>
          i
            ? ctx.lineTo(px + l * 6, py + l * 4)
            : ctx.moveTo(px + l * 6, py + l * 4)
        )
        ctx.stroke()
      }
    }
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = rnd() > 0.8 ? "#5b4a2c" : "#2a3236"
      ctx.beginPath()
      ctx.arc(rnd() * w, rnd() * h, 1.6 + rnd() * 1.4, 0, 7)
      ctx.fill()
    }
    // Bestückungsdruck
    ctx.fillStyle = "#aeb9bb"
    ctx.textBaseline = "middle"
    const print = (t: string, x: number, y: number, size = 0.34, turn = 0) => {
      ctx.save()
      ctx.translate(x * u, y * u)
      ctx.rotate(turn)
      ctx.font = `600 ${size * u}px Inter, Helvetica, Arial, sans-serif`
      ctx.fillText(t, 0, 0)
      ctx.restore()
    }
    print("CPU_FAN", 14.1, 1.75)
    print("EPS12V", 3.4, 1.95)
    print("DDR5", 18.1, 16.6, 0.46)
    print("A1", 17.1, 1.35, 0.28)
    print("A2", 18.05, 1.35, 0.28)
    print("B1", 19, 1.35, 0.28)
    print("B2", 19.95, 1.35, 0.28)
    print("ATX_24P", 22.1, 5.1, 0.28)
    print("PCIE x16", 14.3, 18.9)
    print("F_PANEL", 19.8, 28.5)
    print("HD_AUDIO", 1.6, 28.6, 0.28)
    print("F_USB", 12.4, 28.6, 0.28)
    print("CLR_CMOS", 14.2, 24.9, 0.26)
    ctx.save()
    ctx.translate(4.8 * u, 22.95 * u)
    wordmark("#aeb9bb")(ctx, 5 * u, 0.7 * u)
    ctx.restore()
    print("SP-ATX REV 1.0", 4.8, 23.95, 0.28)
    ctx.strokeStyle = "#6f7c7f"
    ctx.lineWidth = 2
    ctx.strokeRect(6.9 * u, 4.3 * u, 7.4 * u, 7.4 * u)
  })

const connector = (
  group: THREE.Object3D,
  m: Materials,
  [x, y]: [number, number],
  [cols, rows]: [number, number],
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
      const path = roundRect(
        cx - pitch * 0.37,
        cy - pitch * 0.37,
        pitch * 0.74,
        pitch * 0.74,
        0.03,
        new THREE.Path()
      )
      shape.holes.push(path as THREE.Path)
      spots.push([x + cx, y + cy, T + 0.45])
    }
  add(group, plate(shape, depth, 0.02, 2), m.slot, x, y, T)
  repeat(group, box(0.09, 0.09, 0.9, 0), m.gold, spots)
}

const pins = (
  group: THREE.Object3D,
  m: Materials,
  x: number,
  y: number,
  cols: number,
  rows: number,
  skip: number[] = [],
  shroud = false
) => {
  const spots: P3[] = []
  for (let i = 0; i < cols * rows; i++)
    if (!skip.includes(i))
      spots.push([
        x + (i % cols) * 0.254,
        y - Math.floor(i / cols) * 0.254,
        T + 0.42,
      ])
  const [cx, cy] = [x + ((cols - 1) * 0.254) / 2, y - ((rows - 1) * 0.254) / 2]
  add(
    group,
    box(cols * 0.254, rows * 0.254, 0.22, 0.02),
    m.slot,
    cx,
    cy,
    T + 0.11
  )
  repeat(group, box(0.065, 0.065, 0.84, 0), m.gold, spots)
  if (shroud) {
    const s = roundRect(
      cx - cols * 0.127 - 0.2,
      cy - rows * 0.127 - 0.15,
      cols * 0.254 + 0.4,
      rows * 0.254 + 0.3,
      0.04
    ) as THREE.Shape
    s.holes.push(
      roundRect(
        cx - cols * 0.127 - 0.1,
        cy - rows * 0.127 - 0.06,
        cols * 0.254 + 0.2,
        rows * 0.254 + 0.12,
        0.02,
        new THREE.Path()
      ) as THREE.Path
    )
    add(group, plate(s, 0.8, 0.02), m.slot, 0, 0, T)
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

export const mainboard = (m: Materials) => {
  const g = new THREE.Group()
  const outline = roundRect(0, -H, W, H, 0.15) as THREE.Shape
  for (const [x, y] of HOLES) outline.holes.push(hole(x, y, 0.2))
  const face = new THREE.MeshStandardMaterial({
    map: pcb(),
    roughness: 0.5,
    metalness: 0.15,
  })
  const geometry = plate(outline, T, 0)
  const uv = geometry.attributes.uv
  const pos = geometry.attributes.position
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, pos.getX(i) / W, 1 + pos.getY(i) / H)
  add(g, geometry, [face, m.black])
  repeat(
    g,
    new THREE.RingGeometry(0.2, 0.42, 24),
    m.steel,
    HOLES.map(([x, y]): P3 => [x, y, T + 0.01])
  )
  const screws = HOLES.map(([x, y]) => {
    const item = screw(m)
    item.position.set(x, y, T + 0.02)
    g.add(item)
    return item
  })

  // Anschlussblock an der Rückwand mit Abdeckung
  const io: P3[] = []
  ;[-2.6, -4.6, -6.6, -8.6, -10.6, -12.8].forEach((y, i) => {
    add(
      g,
      box(2.4, 1.7, i === 2 ? 2.9 : 1.7, 0.05),
      m.steel,
      1.15,
      y,
      T + (i === 2 ? 1.45 : 0.85)
    )
    io.push([-0.07, y, T + 0.55])
  })
  repeat(g, box(0.05, 1.25, 0.5, 0.01), m.blue, io)
  repeat(
    g,
    new THREE.CylinderGeometry(0.28, 0.28, 0.4, 20),
    m.gold,
    [0.8, 1.9].map((z): P3 => [-0.05, -15.9, T + z]),
    [0, 0, Math.PI / 2]
  )
  const cover = plate(
    shapeOf([
      [0.3, 0],
      [0.3, 3.1],
      [2.5, 3.5],
      [4.1, 2.4],
      [4.1, 0],
    ]),
    14.6,
    0.08
  )
  add(g, cover, m.anthracite, 0, -1.4, T, [Math.PI / 2, 0, 0])
  // Zierrillen und Schriftzug auf der Abdeckung
  for (let i = 0; i < 5; i++)
    add(
      g,
      box(0.06, 4.6 - i * 0.5, 0.04, 0),
      i === 4 ? m.copper : m.rubber,
      1.5 + i * 0.2,
      -13 + i * 0.25,
      T + 3.36 + i * 0.033,
      [0, 0.18 * -1, 0]
    )
  decal(
    g,
    7.6,
    1,
    wordmark("#dfe7e7"),
    [1.45, -6.2, T + 3.4],
    [0, -0.18, Math.PI / 2]
  )
  add(g, box(0.12, 9, 0.12, 0.04), m.glow, 3.95, -7.2, T + 2.62)

  // Spannungswandler: Kühlkörper, Spulen, Kondensatoren
  add(g, grooved(2.1, 10.6, 2.6, 5), m.anthracite, 4.4, -2.9, T + 0.25, [
    Math.PI / 2,
    0,
    0,
  ])
  add(g, grooved(1.8, 8.8, 2, 4), m.anthracite, 6.4, -2.85, T + 0.25, [
    Math.PI / 2,
    Math.PI / 2,
    0,
  ])
  add(
    g,
    tube(
      [
        [5.4, -3.4, 1.2],
        [5.6, -2.5, 1.2],
        [7, -2, 1.2],
      ],
      0.3,
      20
    ),
    m.copper
  )
  repeat(
    g,
    box(0.66, 0.9, 0.6, 0.06),
    m.ferrite,
    Array.from({ length: 9 }, (_, i): P3 => [6.98, -3.9 - i * 1.02, T + 0.3])
  )
  repeat(
    g,
    box(0.9, 0.66, 0.6, 0.06),
    m.ferrite,
    Array.from({ length: 6 }, (_, i): P3 => [8.1 + i * 1.02, -3.35, T + 0.3])
  )
  const caps: P3[] = [
    ...Array.from({ length: 5 }, (_, i): P3 => [
      15.6,
      -4.2 - i * 0.95,
      T + 0.45,
    ]),
    ...Array.from({ length: 4 }, (_, i): P3 => [
      8.3 + i * 1.1,
      -12.7,
      T + 0.45,
    ]),
    [16.4, -2.4, T + 0.45],
    [22.9, -14, T + 0.45],
    [22.9, -15, T + 0.45],
  ]
  repeat(g, new THREE.CylinderGeometry(0.34, 0.34, 0.9, 24), m.black, caps, [
    Math.PI / 2,
    0,
    0,
  ])
  repeat(
    g,
    new THREE.CylinderGeometry(0.29, 0.29, 0.04, 24),
    m.alu,
    caps.map(([x, y, z]): P3 => [x, y, z + 0.46]),
    [Math.PI / 2, 0, 0]
  )

  // Sockel mit Rahmen und Hebel
  const [sx, sy] = SOCKET
  add(g, box(6.4, 6.6, 0.4, 0.08), m.slot, sx, sy, T + 0.2)
  const pinSpots: P3[] = []
  for (let i = 0; i < 30; i++)
    for (let j = 0; j < 30; j++)
      if (Math.abs(i - 14.5) > 5 || Math.abs(j - 14.5) > 5)
        pinSpots.push([
          sx + (i - 14.5) * 0.125,
          sy + (j - 14.5) * 0.125,
          T + 0.43,
        ])
  repeat(g, box(0.05, 0.075, 0.06, 0), m.gold, pinSpots)
  // Rand, in den die CPU sinkt, mit Dreieck an der Einbauecke
  const rim = roundRect(-2.35, -2.35, 4.7, 4.7, 0.2) as THREE.Shape
  rim.holes.push(
    roundRect(-2.02, -2.02, 4.04, 4.04, 0.1, new THREE.Path()) as THREE.Path
  )
  add(g, plate(rim, 0.14, 0.02), m.slot, sx, sy, T + 0.39)
  add(
    g,
    plate(
      shapeOf([
        [-2.32, -2.32],
        [-2.0, -2.32],
        [-2.32, -2.0],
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

  // Hebel, dreht um seine Achse neben dem Rahmen
  const lever = new THREE.Group()
  lever.position.set(sx + 3.35, sy + 2.9, 0.62)
  add(
    lever,
    tube(
      [
        [-0.9, 0, 0],
        [-0.1, 0, 0],
        [0, -0.12, 0],
        [0, -5.5, 0.02],
        [0.1, -6, 0.1],
        [0.5, -6.3, 0.12],
        [0.9, -6.3, 0.12],
      ],
      0.085,
      60,
      0.15
    ),
    m.nickel
  )
  g.add(lever)
  add(g, box(0.3, 0.5, 0.5, 0.06), m.steel, sx + 3.6, sy - 1.9, T + 0.3)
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

  // RAM-Steckplätze mit Klammern
  /** Je Slot die obere und untere Klammer, gedreht um die x-Achse */
  const latches: [THREE.Group, THREE.Group][] = []
  for (const [i, x] of RAM_X.entries()) {
    add(
      g,
      box(0.62, 13.6, 0.62, 0.05),
      i % 2 ? m.slot : m.black,
      x,
      -8.9,
      T + 0.31
    )
    add(g, box(0.16, 12.9, 0.04, 0), m.rubber, x, -8.9, T + 0.63)
    latches.push(
      [-1.85, -15.95].map((y, end) => {
        const latch = new THREE.Group()
        latch.position.set(x, y, T + 0.1)
        add(latch, box(0.5, 0.55, 1.25, 0.08), m.white, 0, 0, 0.55)
        add(
          latch,
          box(0.5, 0.34, 0.22, 0.06),
          m.white,
          0,
          end ? 0.3 : -0.3,
          1.2
        )
        g.add(latch)
        return latch
      }) as [THREE.Group, THREE.Group]
    )
  }

  // Oberer M.2-Steckplatz mit Abstandshalter am anderen Ende
  add(g, box(0.75, 2.4, 0.55, 0.05), m.slot, 5.35, -15.4, T + 0.28)
  add(
    g,
    new THREE.CylinderGeometry(0.3, 0.3, 0.36, 6),
    m.gold,
    13.8,
    -15.4,
    T + 0.18,
    [Math.PI / 2, 0, 0]
  )
  // Grafikslot mit Metallmantel, darunter zweiter Slot
  for (const [y, armored] of [
    [SLOT_Y, true],
    [-25.6, false],
  ] as const) {
    add(
      g,
      box(9, 0.75, 0.95, 0.05),
      armored ? m.steel : m.slot,
      9.2,
      y,
      T + 0.48
    )
    add(g, box(8.6, 0.2, 0.03, 0), m.rubber, 9.2, y, T + 0.965)
    add(g, box(0.7, 0.9, 1.05, 0.08), m.slot, 14, y, T + 0.53)
  }
  add(g, box(2.5, 0.75, 0.95, 0.05), m.slot, 6, -28, T + 0.48)

  // Chipsatz- und zweiter M.2-Kühler als zusammenhängende Platte
  const plateShape = shapeOf([
    [14.6, -20.2],
    [21.2, -20.2],
    [21.2, -25.4],
    [19.6, -27],
    [14.6, -27],
  ])
  add(g, plate(plateShape, 0.95, 0.08), m.anthracite, 0, 0, T)
  for (let i = 0; i < 6; i++)
    add(
      g,
      box(3.4, 0.07, 0.03, 0),
      i === 5 ? m.copper : m.rubber,
      18.2 - i * 0.16,
      -21.4 - i * 0.55,
      T + 0.95,
      [0, 0, -0.6]
    )
  decal(g, 2, 2, sign(null, "#d4793f", "#dfe7e7"), [15.9, -25.5, T + 0.97])
  add(g, box(8.8, 2.5, 0.8, 0.12), m.anthracite, 9.4, -21.2, T + 0.5)
  for (let i = 0; i < 9; i++)
    add(
      g,
      box(0.07, 1.9, 0.03, 0),
      m.rubber,
      6 + i * 0.42,
      -21.2,
      T + 0.9,
      [0, 0, 0.35]
    )

  // Stromanschlüsse
  connector(g, m, [23, -9], [2, 12])
  connector(g, m, [4.9, -0.95], [4, 2])
  connector(g, m, [7.1, -0.95], [4, 2])

  // Stiftleisten am unteren Rand
  pins(g, m, 20, -29.2, 5, 2, [4])
  pins(g, m, 1.8, -29.2, 5, 2, [8])
  pins(g, m, 12.5, -29.2, 5, 2, [9])
  pins(g, m, 15, -29.2, 5, 2, [9])
  pins(g, m, 14.2, -1, 4, 1)
  pins(g, m, 15.6, -1, 4, 1)
  pins(g, m, 10, -29.2, 4, 1)
  pins(g, m, 22.6, -17.6, 2, 10, [], true)

  // SATA, Batterie, Chips
  for (const y of [-20.6, -22.3, -24]) {
    add(g, box(1.5, 1.35, 1.1, 0.06), m.slot, 23.5, y, T + 0.55)
    add(g, box(0.05, 1, 0.16, 0), m.rubber, 24.27, y, T + 0.55)
  }
  add(
    g,
    new THREE.CylinderGeometry(1.05, 1.05, 0.2, 40),
    m.slot,
    12,
    -27.4,
    T + 0.1,
    [Math.PI / 2, 0, 0]
  )
  add(
    g,
    new THREE.CylinderGeometry(0.95, 0.95, 0.22, 40),
    m.nickel,
    12,
    -27.4,
    T + 0.22,
    [Math.PI / 2, 0, 0]
  )
  decal(g, 1.2, 0.5, label("CR2032", "#59636a", 0.6), [12, -27.4, T + 0.34])
  repeat(
    g,
    box(0.9, 0.9, 0.14, 0.02),
    m.chip,
    (
      [
        [2.6, -18.4],
        [2.4, -22],
        [16.4, -18.6],
        [22, -27],
      ] as const
    ).map(([x, y]): P3 => [x, y, T + 0.07])
  )
  repeat(
    g,
    new THREE.CylinderGeometry(0.3, 0.3, 0.6, 20),
    m.gold,
    Array.from({ length: 5 }, (_, i): P3 => [
      1.1 + (i % 2) * 0.8,
      -23.6 - i * 0.75,
      T + 0.3,
    ]),
    [Math.PI / 2, 0, 0]
  )
  const rnd = random(5)
  repeat(
    g,
    box(0.16, 0.09, 0.07, 0),
    m.ferrite,
    Array.from({ length: 260 }, (): P3 => [
      0.8 + rnd() * 22.6,
      -1.4 - rnd() * 27.6,
      T + 0.035,
    ])
  )
  repeat(
    g,
    box(0.1, 0.18, 0.07, 0),
    m.copper,
    Array.from({ length: 160 }, (): P3 => [
      0.8 + rnd() * 22.6,
      -1.4 - rnd() * 27.6,
      T + 0.035,
    ])
  )
  return { group: g, frame, cap, lever, latches, screws }
}

export const cpu = (m: Materials) => {
  const g = new THREE.Group()
  const base = new THREE.MeshStandardMaterial({
    color: "#1d4a42",
    roughness: 0.5,
    metalness: 0.2,
  })
  const notch = 0.22
  const outline = shapeOf([
    [-2, -2],
    [-0.9, -2],
    [-0.9, -2 + notch],
    [-0.5, -2 + notch],
    [-0.5, -2],
    [2, -2],
    [2, 2],
    [-0.5, 2],
    [-0.5, 2 - notch],
    [-0.9, 2 - notch],
    [-0.9, 2],
    [-2, 2],
  ])
  add(g, plate(outline, 0.12, 0.01), base)
  // Heatspreader: breiter Fuß, erhabene Platte
  add(g, box(3.5, 3.5, 0.1, 0.04), m.nickel, 0, 0, 0.17)
  const lid = shapeOf([
    [-1.55, -1.25],
    [-1.25, -1.55],
    [1.25, -1.55],
    [1.55, -1.25],
    [1.55, 1.25],
    [1.25, 1.55],
    [-1.25, 1.55],
    [-1.55, 1.25],
  ])
  add(g, plate(lid, 0.22, 0.05), m.nickel, 0, 0, 0.2)
  decal(
    g,
    2.6,
    2.2,
    (ctx, w, h) => {
      ctx.fillStyle = "#4b5459"
      ctx.textAlign = "center"
      ctx.save()
      ctx.translate(0, h * 0.1)
      wordmark("#4b5459")(ctx, w, h * 0.24)
      ctx.restore()
      ctx.font = `500 ${h * 0.105}px Inter, Helvetica, Arial, sans-serif`
      ctx.fillText("8 KERNE  16 THREADS", w / 2, h * 0.5)
      ctx.fillText("SP-0800  2650", w / 2, h * 0.64)
      for (let i = 0; i < 64; i++)
        if ((i * 37) % 5 < 3)
          ctx.fillRect(
            w * 0.43 + (i % 8) * 4,
            h * 0.74 + Math.floor(i / 8) * 4,
            4,
            4
          )
    },
    [0, 0, 0.425],
    [0, 0, 0],
    { density: 160 }
  )
  const mark = shapeOf([
    [-1.93, -1.93],
    [-1.6, -1.93],
    [-1.93, -1.6],
  ])
  add(g, plate(mark, 0.02, 0), m.gold, 0, 0, 0.12)
  const tiny: P3[] = []
  for (const s of [-1, 1])
    for (let i = 0; i < 7; i++) tiny.push([s * 1.87, -1.3 + i * 0.43, 0.15])
  repeat(g, box(0.1, 0.2, 0.07, 0), m.ferrite, tiny)
  // Kontaktflächen auf der Unterseite
  const pads: P3[] = []
  for (let i = 0; i < 26; i++)
    for (let j = 0; j < 26; j++)
      if (Math.abs(i - 12.5) > 4 || Math.abs(j - 12.5) > 4)
        pads.push([(i - 12.5) * 0.145, (j - 12.5) * 0.145, -0.005])
  repeat(g, box(0.095, 0.095, 0.02, 0), m.gold, pads)
  return g
}

export const ram = (m: Materials) => {
  const g = new THREE.Group()
  const board = new THREE.MeshStandardMaterial({
    color: "#12191a",
    roughness: 0.5,
  })
  // Platine in der y-z-Ebene
  add(g, box(0.12, 13.3, 3.1, 0), board, 0, 0, 1.65)
  repeat(
    g,
    box(0.15, 0.06, 0.3, 0),
    m.gold,
    Array.from({ length: 144 }, (_, i): P3 => [
      0,
      -6.45 + i * 0.0885 + (i > 74 ? 0.35 : 0),
      0.28,
    ])
  )
  // Profil der Kühlbleche, oben abgeschrägt
  const side = shapeOf([
    [-6.55, 0.75],
    [6.55, 0.75],
    [6.55, 3.2],
    [5.7, 4],
    [2.2, 4],
    [1.7, 3.65],
    [-1.7, 3.65],
    [-2.2, 4],
    [-5.7, 4],
    [-6.55, 3.2],
  ])
  const sheet = plate(side, 0.22, 0.05)
  // Form liegt in x-y, aufgestellt in y-z
  const turn = new THREE.Matrix4().makeBasis(
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(0, 0, 1),
    new THREE.Vector3(1, 0, 0)
  )
  sheet.applyMatrix4(turn)
  add(g, sheet, m.anthracite, 0.08, 0, 0)
  add(g, sheet, m.anthracite, -0.3, 0, 0)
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
  ).applyMatrix4(turn)
  add(g, bar, m.glow, -0.17, 0, 0)
  for (const x of [-0.31, 0.31]) {
    const r: P3 =
      x > 0 ? [Math.PI / 2, Math.PI / 2, 0] : [Math.PI / 2, -Math.PI / 2, 0]
    decal(g, 5.2, 0.62, wordmark("#e9efef"), [x, 2.2, 2.15], r)
    decal(
      g,
      3.6,
      0.34,
      label("DDR5-6000  32 GB", "#e08a52", 0.86),
      [x, 2.2, 1.4],
      r
    )
    for (let i = 0; i < 5; i++)
      add(
        g,
        box(0.02, 0.1, 1.9, 0),
        i ? m.rubber : m.copper,
        x * 0.99,
        -2.4 - i * 0.45,
        1.95,
        [0.5, 0, 0]
      )
  }
  return g
}

/** M.2-SSD samt eigenem Kühlkörper, liegt entlang x */
export const ssd = (m: Materials) => {
  const g = new THREE.Group()
  const stick = new THREE.Group()
  const board = new THREE.MeshStandardMaterial({
    color: "#13292a",
    roughness: 0.5,
  })
  add(stick, box(8, 2.2, 0.08, 0), board)
  repeat(
    stick,
    box(0.3, 0.035, 0.09, 0),
    m.gold,
    Array.from({ length: 33 }, (_, i): P3 => [
      -3.86,
      -0.95 + i * 0.05 + (i > 27 ? 0.25 : 0),
      0,
    ])
  )
  add(stick, box(1.2, 1.2, 0.12, 0.02), m.chip, -2.5, 0, 0.1)
  add(stick, box(1.1, 1.5, 0.12, 0.02), m.chip, -0.95, 0, 0.1)
  for (const x of [0.75, 2.6])
    add(stick, box(1.6, 1.8, 0.12, 0.02), m.chip, x, 0, 0.1)
  decal(
    stick,
    4.4,
    1.5,
    (ctx, w, h) => {
      ctx.fillStyle = "#0f5f59"
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = "#fff"
      ctx.save()
      ctx.translate(w * 0.05, h * 0.12)
      wordmark("#ffffff")(ctx, w * 0.62, h * 0.3)
      ctx.restore()
      ctx.font = `800 ${h * 0.24}px Inter, Helvetica, Arial, sans-serif`
      ctx.fillText("2 TB", w * 0.05, h * 0.7)
      ctx.font = `500 ${h * 0.14}px Inter, Helvetica, Arial, sans-serif`
      ctx.fillText("NVMe  M.2 2280  PCIe 5.0 x4", w * 0.05, h * 0.9)
    },
    [1.3, 0, 0.17],
    [0, 0, 0],
    { density: 120 }
  )
  g.add(stick)
  const sink = new THREE.Group()
  const body = grooved(2.4, 8.6, 0.8, 7)
  body.applyMatrix4(
    new THREE.Matrix4().makeBasis(
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(0, 0, 1),
      new THREE.Vector3(1, 0, 0)
    )
  )
  add(sink, body, m.anthracite, -4.1, -1.2, 0)
  add(sink, box(1.3, 2.4, 0.5, 0.06), m.copper, 3.7, 0, 0.36)
  decal(sink, 1.1, 0.5, label("M.2", "#1a1208", 0.95), [3.7, 0, 0.62])
  screwHeads(sink, m, [[3.7, -0.8, 0.66]], [0, 0, 0], 0.2)
  // Wärmeleitpad und Schutzfolie an der Unterseite
  add(sink, box(6.6, 2, 0.1, 0.02), m.pad, -0.6, 0, -0.04)
  const foil = new THREE.Group()
  add(foil, box(7.4, 2.2, 0.02, 0), m.foil, -0.3, 0, -0.1)
  foil.visible = false
  sink.add(foil)
  g.add(sink)
  return { group: g, stick, sink, foil }
}

import * as THREE from "three"

import {
  add,
  box,
  decal,
  fan,
  hole,
  label,
  type Materials,
  perforated,
  plate,
  repeat,
  type Rotor,
  rotor,
  roundRect,
  screwHeads,
  shapeOf,
  sign,
  tube,
  wordmark,
} from "./kit"

type P3 = [number, number, number]

/** Turmkühler mit zwei Lüftern, steht auf z = 0 über der CPU-Mitte */
export const cooler = (m: Materials) => {
  const g = new THREE.Group()
  const rotors: Rotor[] = []
  add(g, box(4.4, 4.2, 0.9, 0.12), m.copper, 0, 0, 0.45)
  add(g, box(4.6, 4, 0.8, 0.15), m.alu, 0, 0, 1.25)
  add(g, box(1.4, 9.6, 0.35, 0.1), m.steel, 0, 0, 1.75)
  // Federschrauben, durch Bohrungen in den Lamellen erreichbar
  const screws = [-4.2, 4.2].map((y) => {
    const item = new THREE.Group()
    item.position.set(0, y, 1.92)
    const up: P3 = [Math.PI / 2, 0, 0]
    add(
      item,
      new THREE.CylinderGeometry(0.36, 0.36, 0.34, 24),
      m.nickel,
      0,
      0,
      0.86,
      up
    )
    add(item, box(0.46, 0.11, 0.05, 0), m.rubber, 0, 0, 1.03)
    add(item, box(0.11, 0.46, 0.05, 0), m.rubber, 0, 0, 1.03)
    add(
      item,
      new THREE.CylinderGeometry(0.16, 0.16, 1.9, 16),
      m.steel,
      0,
      0,
      0,
      up
    )
    for (let i = 0; i < 5; i++)
      add(
        item,
        new THREE.TorusGeometry(0.27, 0.045, 8, 24),
        m.steel,
        0,
        0,
        0.08 + i * 0.14,
        [0.14, 0, 0]
      )
    g.add(item)
    return item
  })
  const [low, high, count] = [3.1, 14.4, 48]
  // Lamelle mit eingezogenen Kanten, wie sie Türme für den Luftstrom haben
  const outline = shapeOf([
    [-2.5, -5.8],
    [-1.6, -6.1],
    [1.6, -6.1],
    [2.5, -5.8],
    [2.5, -3.4],
    [2.15, -2.6],
    [2.5, -1.8],
    [2.5, 1.8],
    [2.15, 2.6],
    [2.5, 3.4],
    [2.5, 5.8],
    [1.6, 6.1],
    [-1.6, 6.1],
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
    plate(outline, 0.05, 0),
    m.fin,
    Array.from({ length: count }, (_, i): P3 => [
      0,
      0,
      low + (i * (high - low)) / (count - 1),
    ])
  )
  add(g, plate(outline, 0.35, 0.08), m.anthracite, 0, 0, high + 0.08)
  decal(
    g,
    5.7,
    1.2,
    wordmark("#dfe7e7"),
    [0, 0, high + 0.45],
    [0, 0, Math.PI / 2]
  )
  add(g, box(0.08, 9.6, 0.06, 0), m.copper, 1.35, 0, high + 0.43)
  add(g, box(0.08, 9.6, 0.06, 0), m.copper, -1.35, 0, high + 0.43)
  // Heatpipes: unten quer durch den Boden, außen hoch in die Lamellen
  for (let i = 0; i < 5; i++) {
    const x = -1.6 + i * 0.8
    const reach = i % 2 ? 4.7 : 3.4
    add(
      g,
      tube(
        [
          [x, -reach, high + 0.75],
          [x, -reach, 4],
          [x, -reach * 0.8, 1.6],
          [x, -1.6, 0.75],
          [x, 0, 0.72],
          [x, 1.6, 0.75],
          [x, reach * 0.8, 1.6],
          [x, reach, 4],
          [x, reach, high + 0.75],
        ],
        0.3,
        90,
        0.35
      ),
      m.nickel
    )
    for (const y of [-reach, reach])
      add(g, new THREE.SphereGeometry(0.3, 20, 12), m.nickel, x, y, high + 0.75)
  }
  // Vorderer Lüfter saugt von der Gehäusefront, hinterer zieht nach hinten
  const front = new THREE.Group()
  for (const [x, parent] of [
    [3.9, front],
    [-3.9, g],
  ] as const) {
    const f = fan(m, 12, 6)
    f.group.rotation.y = Math.PI / 2
    f.group.position.set(x, 0, 9.1)
    parent.add(f.group)
    rotors.push(f.rotor)
  }
  for (const y of [-5.9, 5.9])
    add(
      front,
      tube(
        [
          [5.1, y, 5],
          [2.4, y * 1.04, 5.2],
          [2.4, y * 1.04, 13],
          [5.1, y, 13.2],
        ],
        0.06,
        30,
        0.1
      ),
      m.nickel
    )
  g.add(front)
  // Schutzfolie auf der Bodenplatte
  const foil = new THREE.Group()
  add(foil, box(4.5, 4.4, 0.02, 0), m.foil, 0, 0, -0.02)
  add(foil, box(1.2, 0.9, 0.02, 0), m.foil, 1.5, -2.6, -0.02)
  foil.visible = false
  g.add(foil)
  return { group: g, rotors, front, screws, foil }
}

/**
 * Grafikkarte mit drei Lüftern. x läuft von der Slotblende nach vorn, y von
 * der Kontaktleiste nach außen, z zeigt zu den Lüftern.
 */
export const gpu = (m: Materials) => {
  const g = new THREE.Group()
  const rotors: Rotor[] = []
  const [L, B] = [30.5, 12.6]
  const board = new THREE.MeshStandardMaterial({
    color: "#141a1b",
    roughness: 0.5,
  })
  add(g, box(22, 10.6, 0.16, 0), board, 11.5, 5.3, 0)
  add(g, box(8.6, 0.8, 0.14, 0), board, 10.4, -0.35, 0)
  repeat(
    g,
    box(0.07, 0.6, 0.17, 0),
    m.gold,
    Array.from({ length: 80 }, (_, i): P3 => [
      6.2 + i * 0.1 + (i > 10 ? 0.25 : 0),
      -0.38,
      0,
    ])
  )

  // Lamellenpaket, am freien Ende durchlässig
  repeat(
    g,
    box(0.045, B - 1.2, 2.45, 0),
    m.fin,
    Array.from({ length: 108 }, (_, i): P3 => [1 + i * 0.268, B / 2 + 0.1, 1.5])
  )
  for (const y of [2.4, 4.6, 7.4, 9.8])
    add(
      g,
      tube(
        [
          [2, y, 2.6],
          [10, y, 2.65],
          [20, y, 2.65],
          [29, y, 2.6],
        ],
        0.24,
        30
      ),
      m.nickel
    )

  // Rückplatte mit Durchbruch und Streben
  const back = roundRect(0.2, 0.15, L - 0.4, B - 0.2, 0.5) as THREE.Shape
  for (let i = 0; i < 9; i++)
    back.holes.push(
      shapeOf([
        [21.6 + i * 0.86, 2],
        [22.05 + i * 0.86, 2],
        [22.95 + i * 0.86, 10.8],
        [22.5 + i * 0.86, 10.8],
      ]) as THREE.Path
    )
  add(g, plate(back, 0.22, 0.05), m.anthracite, 0, 0, -0.55)
  decal(
    g,
    10,
    1.5,
    wordmark("#dfe7e7"),
    [9.5, 7.2, -0.57],
    [0, Math.PI, Math.PI]
  )
  decal(
    g,
    5,
    0.6,
    label("16 GB  GRAFIK", "#e08a52", 0.8),
    [12, 5.7, -0.57],
    [0, Math.PI, Math.PI]
  )
  screwHeads(
    g,
    m,
    [
      [3, 2.2],
      [3, 10.4],
      [18.6, 2.2],
      [18.6, 10.4],
      [11, 1.6],
      [11, 11],
    ].map(([x, y]): P3 => [x, y, -0.6]),
    [Math.PI, 0, 0],
    0.24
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
  for (const x of centers) face.holes.push(hole(x, B / 2, 4.62))
  add(g, plate(face, 0.7, 0.14, 40), m.shroud, 0, 0, 3.7)
  const rail = plate(
    shapeOf([
      [0, 0],
      [0, 2.6],
      [0.5, 3.2],
      [1.1, 3.2],
      [1.1, 2.9],
      [0.5, 2.4],
      [0.5, 0],
    ]),
    L - 0.9,
    0.05
  )
  const along = new THREE.Matrix4().makeBasis(
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(0, 0, 1),
    new THREE.Vector3(1, 0, 0)
  )
  add(g, rail.clone().applyMatrix4(along), m.shroud, 0.5, 0, 0.9)
  add(g, rail.applyMatrix4(along), m.shroud, L - 0.4, B, 0.9, [0, 0, Math.PI])
  // Schräge Akzente zwischen den Lüftern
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
  for (const [i, x] of centers.entries()) {
    const r = rotor(m, 4.55, {
      blades: 11,
      depth: 1.25,
      hub: 0.34,
      ring: true,
      speed: i === 1 ? -7 : 7,
    })
    r.item.position.set(x, B / 2, 3.72)
    g.add(r.item)
    rotors.push(r)
    add(g, new THREE.TorusGeometry(4.66, 0.08, 10, 90), m.steel, x, B / 2, 4.38)
  }

  // Lichtleiste und Schriftzug auf der sichtbaren Kante
  add(g, box(13, 0.12, 0.28, 0.05), m.glow, 20.5, B + 0.04, 2.2)
  decal(
    g,
    7.4,
    1,
    wordmark("#ffffff"),
    [8, B + 0.06, 2.2],
    [-Math.PI / 2, 0, 0],
    { glow: true }
  )

  // Stromanschluss mit zwölf Kontakten
  add(g, box(2.2, 1, 0.9, 0.06), m.slot, 17.4, B - 0.6, 0.15)
  repeat(
    g,
    box(0.2, 0.06, 0.2, 0),
    m.gold,
    Array.from({ length: 12 }, (_, i): P3 => [
      16.6 + (i % 6) * 0.32,
      B - 0.1,
      i < 6 ? 0 : 0.34,
    ])
  )

  // Slotblende mit Anschlüssen
  const bracket = roundRect(-1.2, -0.7, 12.9, 5.4, 0.1) as THREE.Shape
  for (const x of [1.2, 3.6, 6])
    bracket.holes.push(
      roundRect(x, 0.85, 1.65, 0.55, 0.06, new THREE.Path()) as THREE.Path
    )
  bracket.holes.push(
    roundRect(8.4, 0.85, 1.5, 0.55, 0.1, new THREE.Path()) as THREE.Path
  )
  for (let i = 0; i < 11; i++)
    bracket.holes.push(
      roundRect(
        0.8 + i * 0.88,
        2.6,
        0.5,
        1.1,
        0.1,
        new THREE.Path()
      ) as THREE.Path
    )
  const b = plate(bracket, 0.12, 0.02)
  b.applyMatrix4(
    new THREE.Matrix4().makeBasis(
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(0, 0, 1),
      new THREE.Vector3(1, 0, 0)
    )
  )
  add(g, b, m.steel, -0.15, 0.4, 0)
  repeat(
    g,
    box(1.2, 1.75, 0.65, 0.04),
    m.slot,
    [2.45, 4.85, 7.25, 9.6].map((y): P3 => [0.55, y, 1.13])
  )
  return { group: g, rotors }
}

/** Netzteil, Lüfter nach unten, Kabelseite nach vorn (+x) */
export const psu = (m: Materials) => {
  const g = new THREE.Group()
  const [w, h, d] = [15, 8.6, 15]
  add(g, box(w, h, d, 0.25), m.psu)
  // Lüftergitter unten
  add(
    g,
    new THREE.CylinderGeometry(6.4, 6.4, 0.1, 64),
    m.rubber,
    0,
    -h / 2 - 0.01,
    0
  )
  const r = rotor(m, 6.2, { blades: 9, depth: 0.5, speed: 3 })
  r.item.rotation.x = Math.PI / 2
  r.item.position.y = -h / 2 - 0.1
  g.add(r.item)
  for (let i = 1; i <= 6; i++)
    add(
      g,
      new THREE.TorusGeometry(i * 1.06, 0.07, 8, 72),
      m.steel,
      0,
      -h / 2 - 0.42,
      0,
      [Math.PI / 2, 0, 0]
    )
  for (let i = 0; i < 4; i++)
    add(g, box(12.9, 0.1, 0.14, 0.03), m.steel, 0, -h / 2 - 0.4, 0, [
      0,
      (i * Math.PI) / 4,
      0,
    ])
  // Seitenaufkleber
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
      [s * 1.7, 0.1, s * (d / 2 + 0.03)],
      s > 0 ? [0, 0, 0] : [0, Math.PI, 0]
    )
  // Eingeprägte Rippen und Schrauben nehmen dem Blech das Kastige
  for (const s of [1, -1])
    for (let i = 0; i < 7; i++)
      add(
        g,
        box(0.16, h - 2.2, 0.1, 0.04),
        i === 6 ? m.copper : m.rubber,
        s * (-w / 2 + 0.9 + i * 0.36),
        0,
        s * (d / 2),
        [0, 0, 0]
      )
  for (let i = 0; i < 15; i++)
    add(
      g,
      box(0.18, 0.08, d - 4 - Math.abs(i - 7) * 0.9, 0.03),
      m.rubber,
      -w / 2 + 2 + i * 0.6,
      h / 2,
      0
    )
  decal(
    g,
    3.4,
    8,
    sign(null, "#2b3336", "#2b3336"),
    [4.6, h / 2 + 0.03, 0],
    [-Math.PI / 2, 0, 0]
  )
  screwHeads(
    g,
    m,
    [
      [-w / 2 + 0.7, h / 2 + 0.05, -d / 2 + 0.7],
      [w / 2 - 0.7, h / 2 + 0.05, -d / 2 + 0.7],
      [-w / 2 + 0.7, h / 2 + 0.05, d / 2 - 0.7],
      [w / 2 - 0.7, h / 2 + 0.05, d / 2 - 0.7],
    ],
    [-Math.PI / 2, 0, 0],
    0.26
  )
  // Rückseite: Waben, Kaltgerätebuchse, Schalter
  add(g, perforated(d - 1.2, h - 1), m.mesh, -w / 2 - 0.03, 0, 0, [
    0,
    -Math.PI / 2,
    0,
  ])
  add(g, box(0.5, 2.6, 3, 0.1), m.slot, -w / 2 - 0.1, -2.2, 4.4)
  add(g, box(0.1, 1.7, 2.2, 0.05), m.rubber, -w / 2 - 0.36, -2.2, 4.4)
  repeat(
    g,
    box(0.3, 0.6, 0.2, 0),
    m.nickel,
    [3.8, 4.4, 5].map((z): P3 => [-w / 2 - 0.36, -2.2, z])
  )
  add(g, box(0.5, 2.4, 1.5, 0.1), m.slot, -w / 2 - 0.1, -2.2, 1.6)
  decal(
    g,
    1,
    1.6,
    (ctx, cw, ch) => {
      ctx.strokeStyle = ctx.fillStyle = "#e9efef"
      ctx.lineWidth = cw * 0.1
      ctx.fillRect(cw * 0.45, ch * 0.12, cw * 0.1, ch * 0.24)
      ctx.beginPath()
      ctx.arc(cw / 2, ch * 0.74, cw * 0.16, 0, 7)
      ctx.stroke()
    },
    [-w / 2 - 0.37, -2.2, 1.6],
    [0, -Math.PI / 2, 0]
  )
  // Steckfeld der modularen Kabel
  const socket = (z: number, y: number, cols: number) => {
    const s = roundRect(
      -cols * 0.21 - 0.12,
      -0.55,
      cols * 0.42 + 0.24,
      1.1,
      0.08
    ) as THREE.Shape
    for (let i = 0; i < cols * 2; i++)
      s.holes.push(
        roundRect(
          (i % cols) * 0.42 - cols * 0.21 + 0.06,
          i < cols ? 0.06 : -0.36,
          0.3,
          0.3,
          0.03,
          new THREE.Path()
        ) as THREE.Path
      )
    add(g, plate(s, 0.5, 0.03, 2), m.slot, w / 2 - 0.05, y, z, [
      0,
      Math.PI / 2,
      0,
    ])
  }
  ;[-4.6, 0.2, 4.2].forEach((z, i) => {
    socket(z, 2.4, i ? 4 : 9)
    socket(z, 0.4, i ? 4 : 9)
    socket(z, -1.6, 4)
  })
  return { group: g, rotors: [r] }
}

export const CASE = { x: 45, y: 46, z: 22 } as const

/** Gehäuse, Mitte im Ursprung, Rückwand bei -x, Glasseite bei +z */
export const tower = (m: Materials) => {
  const g = new THREE.Group()
  const glass = new THREE.Group()
  const cover = new THREE.Group()
  const rotors: Rotor[] = []
  const [X, Y, Z] = [CASE.x, CASE.y, CASE.z]
  const [hx, hy, hz] = [X / 2, Y / 2, Z / 2]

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
    frame.holes.push(
      roundRect(
        -hx + 2.4,
        -hz + 2,
        X - 7,
        Z - 4,
        0.6,
        new THREE.Path()
      ) as THREE.Path
    )
    add(
      s > 0 ? lid : g,
      plate(frame, 0.7, 0.14),
      m.shell,
      0,
      s * hy + (s > 0 ? 0.7 : 0),
      0,
      [Math.PI / 2, 0, 0]
    )
    add(
      s > 0 ? lid : g,
      perforated(X - 6.8, Z - 3.8),
      m.mesh,
      -1.1,
      s * hy + s * 0.25,
      0,
      [Math.PI / 2, 0, 0]
    )
  }
  // Front: Säulen, Wabenblech, darunter drei Lüfter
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
  for (const y of [13.6, 0.8, -12]) {
    const f = fan(m, 12.4)
    f.group.rotation.y = Math.PI / 2
    f.group.position.set(hx - 1.9, y, -0.2)
    g.add(f.group)
    rotors.push(f.rotor)
  }

  // Rückwand mit Öffnungen
  const rear = roundRect(-hz, -hy, Z, Y, 0.3) as THREE.Shape
  // Form: u = z, v = y
  rear.holes.push(
    roundRect(
      -hz + 3.2,
      hy - 21.4,
      4.5,
      16,
      0.2,
      new THREE.Path()
    ) as THREE.Path
  )
  rear.holes.push(hole(3.6, hy - 11.4, 5.7))
  rear.holes.push(
    roundRect(-7.4, -hy + 1.7, 13, 7.2, 0.2, new THREE.Path()) as THREE.Path
  )
  for (let i = 0; i < 7; i++)
    rear.holes.push(
      roundRect(
        -hz + 3.6,
        hy - 23.4 - i * 2.05,
        11.4,
        1.45,
        0.1,
        new THREE.Path()
      ) as THREE.Path
    )
  add(g, plate(rear, 0.25, 0.04, 24), m.shell, -hx, 0, 0, [0, -Math.PI / 2, 0])
  add(g, perforated(11.6, 11.6), m.mesh, -hx - 0.12, hy - 11.4, 3.6, [
    0,
    -Math.PI / 2,
    0,
  ])
  const back = fan(m, 12)
  back.group.rotation.y = Math.PI / 2
  back.group.position.set(-hx + 1.6, hy - 11.4, 3.6)
  g.add(back.group)
  rotors.push(back.rotor)
  repeat(
    g,
    box(0.12, 1.5, 11.8, 0.03),
    m.steel,
    [2, 3, 4, 5, 6].map((i): P3 => [-hx, hy - 22.7 - i * 2.05, -hz + 9.3])
  )
  // Die beiden Slotblenden, die der Grafikkarte weichen
  const covers = [0, 1].map((i) => {
    const item = new THREE.Group()
    item.position.set(-hx, hy - 22.7 - i * 2.05, -hz + 9.3)
    add(item, box(0.12, 1.5, 11.8, 0.03), m.steel)
    add(item, box(1.1, 1.5, 0.12, 0.03), m.steel, 0.5, 0, 5.9)
    item.visible = false
    g.add(item)
    return item
  })
  // Anschlussblende des Boards
  const shield = new THREE.Group()
  g.add(shield)
  add(
    shield,
    box(0.1, 15.9, 4.4, 0.04),
    m.steel,
    -hx + 0.2,
    hy - 13.4,
    -hz + 5.4
  )
  repeat(
    shield,
    box(0.2, 1.3, 0.55, 0.02),
    m.blue,
    [0, 1, 3, 4].flatMap((i) =>
      [0, 0.9].map((z): P3 => [-hx + 0.05, hy - 7 - i * 2, -hz + 4.2 + z])
    )
  )
  repeat(
    shield,
    box(0.2, 1.3, 1.3, 0.02),
    m.rubber,
    [2, 5].map((i): P3 => [-hx + 0.05, hy - 7 - i * 2, -hz + 4.6])
  )
  repeat(
    shield,
    new THREE.CylinderGeometry(0.3, 0.3, 0.2, 20),
    m.gold,
    [0, 1].map((i): P3 => [-hx + 0.05, hy - 19.6, -hz + 4.2 + i * 1.2]),
    [0, 0, Math.PI / 2]
  )

  // Träger hinter dem Mainboard mit Kabeldurchführungen
  const tray = roundRect(
    -hx + 0.3,
    -hy + 10.6,
    X - 4.5,
    Y - 10.9,
    0.2
  ) as THREE.Shape
  const grommets: [number, number, number, number][] = [
    [-hx + 27.4, hy - 16, 2, 9.6],
    [-hx + 27.4, hy - 29.4, 2, 9.6],
    [-hx + 4.2, hy - 2.9, 7, 1.7],
  ]
  for (const [x, y, w, h] of grommets)
    tray.holes.push(roundRect(x, y, w, h, 0.8, new THREE.Path()) as THREE.Path)
  tray.holes.push(
    roundRect(
      -hx + 6.5,
      hy - 17.8,
      11.4,
      11.4,
      1,
      new THREE.Path()
    ) as THREE.Path
  )
  add(g, plate(tray, 0.15, 0.03), m.inner, 0, 0, -hz + 2.8)
  for (const [x, y, w, h] of grommets) {
    const s = roundRect(
      x - 0.25,
      y - 0.25,
      w + 0.5,
      h + 0.5,
      0.95
    ) as THREE.Shape
    s.holes.push(
      roundRect(
        x + 0.15,
        y + 0.15,
        w - 0.3,
        h - 0.3,
        0.65,
        new THREE.Path()
      ) as THREE.Path
    )
    add(g, plate(s, 0.4, 0.08), m.rubber, 0, 0, -hz + 2.65)
  }
  repeat(
    g,
    new THREE.CylinderGeometry(0.32, 0.32, 0.55, 6),
    m.gold,
    [0.95, 15.6, 23.4].flatMap((x) =>
      [-0.95, -16.4, -29.5].map((y): P3 => [
        -hx + 1.6 + x,
        hy - 3.6 + y,
        -hz + 3.15,
      ])
    ),
    [Math.PI / 2, 0, 0]
  )
  const backPanel = new THREE.Group()
  add(backPanel, box(X - 0.6, Y - 0.6, 0.15, 0.05), m.shell, 0, 0, -hz - 0.05)
  g.add(backPanel)

  // Netzteilabdeckung, Vorderseite abnehmbar
  add(shelf, box(X - 4.6, 0.2, Z - 3.1, 0.05), m.inner, -2, -hy + 10.6, 1.4)
  for (let i = 0; i < 12; i++)
    add(
      shelf,
      box(0.5, 0.04, 8, 0.02),
      m.rubber,
      -hx + 6 + i * 1.1,
      -hy + 10.72,
      2.6
    )
  const front = roundRect(
    -hx + 0.4,
    -hy + 0.4,
    X - 4.8,
    10.2,
    0.2
  ) as THREE.Shape
  front.holes.push(
    roundRect(
      -hx + 4,
      -hy + 2.4,
      12.6,
      6.2,
      0.6,
      new THREE.Path()
    ) as THREE.Path
  )
  add(cover, plate(front, 0.18, 0.04), m.inner, 0, 0, hz - 1.1)
  decal(cover, 12, 1.5, wordmark("#93a4a6"), [7.6, -hy + 5.6, hz - 0.9])
  add(cover, box(20, 0.12, 0.16, 0.04), m.glow, 7.2, -hy + 10.1, hz - 0.95)

  // Glasscheibe mit schwarzem Rand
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
  border.holes.push(
    roundRect(
      -hx + 1.1,
      -hy + 1.1,
      X - 2.2,
      Y - 2.2,
      0.5,
      new THREE.Path()
    ) as THREE.Path
  )
  add(glass, plate(border, 0.03, 0), m.rubber, 0, 0, hz + 0.08)
  for (const x of [-1, 1])
    for (const y of [-1, 1])
      add(
        glass,
        new THREE.CylinderGeometry(0.5, 0.55, 0.35, 28),
        m.steel,
        x * (hx - 1.6),
        y * (hy - 1.6),
        hz + 0.65,
        [Math.PI / 2, 0, 0]
      )

  // Oben vorn: Einschalter mit Lichtring und Anschlüsse
  add(
    lid,
    new THREE.CylinderGeometry(0.75, 0.75, 0.25, 40),
    m.steel,
    hx - 1.2,
    hy + 0.78,
    hz - 2.4
  )
  add(
    lid,
    new THREE.TorusGeometry(0.82, 0.07, 10, 48),
    m.glow,
    hx - 1.2,
    hy + 0.74,
    hz - 2.4,
    [Math.PI / 2, 0, 0]
  )
  for (const z of [hz - 5, hz - 7])
    add(lid, box(0.55, 0.06, 1.35, 0.02), m.rubber, hx - 1.2, hy + 0.71, z)
  add(lid, box(0.36, 0.06, 0.95, 0.02), m.rubber, hx - 1.2, hy + 0.71, hz - 8.8)
  add(
    lid,
    new THREE.CylinderGeometry(0.2, 0.2, 0.06, 20),
    m.rubber,
    hx - 1.2,
    hy + 0.71,
    hz - 10.2
  )

  // Füße
  for (const x of [-hx + 4, hx - 4]) {
    add(g, box(5, 1.6, Z - 1.4, 0.4), m.shell, x, -hy - 1.5, 0)
    add(g, box(4.6, 0.25, Z - 1.8, 0.1), m.rubber, x, -hy - 2.35, 0)
  }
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

/** Gesleevte Stromkabel mit Kämmen, im Koordinatensystem des Gehäuses */
export const cables = (m: Materials) => {
  const g = new THREE.Group()
  const [atx, eps, gpu] = [0, 1, 2].map(() => {
    const part = new THREE.Group()
    g.add(part)
    return part
  })
  const [hx, hy, hz] = [CASE.x / 2, CASE.y / 2, CASE.z / 2]
  const at = (x: number, y: number, z: number): P3 => [
    -hx + 1.6 + x,
    hy - 3.6 + y,
    -hz + 3.4 + z,
  ]
  const sleeve = (i: number) => (i % 4 === 1 ? m.cableAccent : m.cable)
  // 24 Pins nach rechts in die Durchführung
  for (let i = 0; i < 12; i++)
    for (const row of [0, 1]) {
      const y = -9 + (i - 5.5) * 0.42
      const lift = 2.4 + row * 0.5
      add(
        atx,
        tube(
          [
            at(22.8 + row * 0.42, y, 1.7),
            at(23 + row * 0.45, y, lift),
            at(25 + row * 0.2, y, lift + 0.2),
            at(26.5 + row * 0.35, y, 0.6),
            at(26.7 + row * 0.3, y, -1.4),
          ],
          0.17,
          26,
          0.5
        ),
        sleeve(i)
      )
    }
  add(atx, box(1.15, 5.4, 1.1, 0.06), m.slot, ...at(23, -9, 1.55))
  add(atx, box(0.3, 5.5, 0.9, 0.08), m.black, ...at(24.6, -9, 2.85))
  // CPU-Strom oben
  for (let i = 0; i < 8; i++) {
    const x = 4.9 + ((i % 4) - 1.5) * 0.42
    const row = Math.floor(i / 4)
    add(
      eps,
      tube(
        [
          at(x, -0.75 - row * 0.42, 1.7),
          at(x, -0.5 - row * 0.4, 2.4 + row * 0.4),
          at(x, 0.9, 2.2 + row * 0.45),
          at(x, 1.7 + row * 0.2, 0.6),
          at(x, 1.8, -1.4),
        ],
        0.17,
        24
      ),
      sleeve(i % 4)
    )
  }
  add(eps, box(1.95, 1.1, 1, 0.06), m.slot, ...at(4.9, -0.95, 1.5))
  // Grafikkarte: zwölf Adern in weitem Bogen nach unten
  for (let i = 0; i < 12; i++) {
    const x = 15.1 + (i % 6) * 0.36
    const row = Math.floor(i / 6)
    const d = row * 0.4
    add(
      gpu,
      tube(
        [
          at(x, -17.95 - d, 13.4),
          at(x, -17.9 - d, 15.2),
          at(x + 1.4, -19.4 - d * 1.6, 16.6 - d * 0.4),
          at(x + 3.4, -24, 16.6 - d),
          at(x + 4.2, -29.5, 15.8 - d),
          at(x + 4.2, -34.4, 14.6 - d),
          at(x + 2.6, -37.6, 12.4 - d),
          at(x - 0.6, -38.6, 11.4 - d),
        ],
        0.16,
        50
      ),
      sleeve(i % 6)
    )
  }
  add(gpu, box(2.4, 0.95, 1.3, 0.06), m.slot, ...at(16, -18.15, 13.6))
  add(gpu, box(2.5, 0.35, 1.1, 0.08), m.black, ...at(19.4, -24, 16.35))
  return { group: g, atx, eps, gpu }
}

import * as THREE from "three"

import { COOLER_NUTS, SOCKET } from "./board"
import { type CaseSpec, mountOf } from "./case"
import { fan, type Rotor } from "./fans"
import {
  add,
  box,
  compact,
  decal,
  hole,
  type Materials,
  paint,
  plate,
  repeat,
  roundRect,
  screwHeads,
  tube,
  wordmark,
} from "./kit"

type P2 = [number, number]
type P3 = [number, number, number]
const UP: P3 = [Math.PI / 2, 0, 0]

/** Schrauben und Halterarme, passend zu den Gewinden am Sockel */
const arms = (g: THREE.Object3D, m: Materials, z: number) => {
  for (const s of [-1, 1]) {
    const bar = roundRect(-3.4, -0.4, 6.8, 0.8, 0.38) as THREE.Shape
    for (const x of [-2.9, 2.9]) bar.holes.push(hole(x, 0, 0.2))
    add(g, plate(bar, 0.22, 0.04, 20), m.steel, 0, s * 4.2, z)
    add(g, box(2.4, 1.4, 0.22, 0.05), m.steel, 0, s * 3.2, z + 0.11)
  }
  for (const [x, y] of COOLER_NUTS) {
    const at: P2 = [x - SOCKET[0], y - SOCKET[1]]
    add(
      g,
      new THREE.CylinderGeometry(0.3, 0.3, 0.5, 28),
      m.nickel,
      ...at,
      z + 0.42,
      UP
    )
    screwHeads(g, m, [[...at, z + 0.66]], [0, 0, 0], 0.26)
  }
}

/**
 * Flacher Kühler: Der Lüfter liegt quer und bläst auf das Board. Das kühlt
 * auch die Spannungswandler, die warme Luft bleibt aber erst mal im Gehäuse.
 */
export const flatCooler = (m: Materials) => {
  const g = new THREE.Group()
  add(g, box(4, 4, 0.5, 0.06), m.nickel, 0, 0, 0.25)
  add(g, box(4, 3.6, 0.5, 0.1), m.alu, 0, 0, 0.7)
  arms(g, m, 0.5)
  // Vier Heatpipes biegen seitlich hoch in die Lamellen
  for (let i = 0; i < 4; i++) {
    const y = -1.35 + i * 0.9
    const s = i % 2 ? 1 : -1
    add(
      g,
      tube(
        [
          [-s * 1.9, y, 0.62],
          [s * 1.9, y, 0.62],
          [s * 3, y * 1.5, 1],
          [s * 3.4, y * 1.9, 2.3],
          [s * 2.6, y * 2.2, 4],
          [-s * 4.2, y * 2.2, 4.2],
        ],
        0.27,
        80,
        0.35
      ),
      m.nickel
    )
  }
  repeat(
    g,
    box(0.045, 9.4, 1.7, 0),
    m.fin,
    Array.from({ length: 48 }, (_, i): P3 => [-4.7 + i * 0.2, 0, 4.25])
  )
  for (const s of [-1, 1])
    add(g, box(9.6, 0.05, 0.5, 0), m.fin, 0, s * 4.7, 3.7)
  const f = fan(m, 9.2, 6.5, { plain: true })
  f.group.position.z = 6.45
  g.add(f.group)
  // Klammern halten den Lüfter an den Lamellen
  for (const s of [-1, 1])
    for (const y of [-2.6, 2.6])
      add(
        g,
        tube(
          [
            [s * 4.72, y, 3.8],
            [s * 5, y, 4.4],
            [s * 4.9, y, 7.4],
            [s * 4.5, y, 7.82],
            [s * 3.6, y * 1.5, 7.84],
          ],
          0.06,
          40,
          0.3
        ),
        m.nickel
      )
  compact(g, [f.rotor.item])
  return { group: g, rotors: [f.rotor] }
}

/** Gekrümmte Anzeige auf der Pumpe */
const dial = () =>
  paint(512, 512, (ctx, w) => {
    const c = w / 2
    ctx.fillStyle = "#05090a"
    ctx.fillRect(0, 0, w, w)
    ctx.lineWidth = w * 0.035
    ctx.lineCap = "round"
    ctx.strokeStyle = "#17302f"
    ctx.beginPath()
    ctx.arc(c, c, w * 0.39, 2.3, 7.12)
    ctx.stroke()
    ctx.strokeStyle = "#e0702b"
    ctx.beginPath()
    ctx.arc(c, c, w * 0.39, 2.3, 4.4)
    ctx.stroke()
    ctx.fillStyle = "#f1f6f5"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.font = `800 ${w * 0.27}px Inter, Helvetica, Arial, sans-serif`
    ctx.fillText("38°", c * 1.04, c * 0.98)
    ctx.fillStyle = "#8fb8b3"
    ctx.font = `600 ${w * 0.075}px Inter, Helvetica, Arial, sans-serif`
    ctx.fillText("CPU", c, c * 0.6)
    ctx.save()
    ctx.translate(c - w * 0.15, w * 0.68)
    wordmark("#dfe7e7", "#e0702b")(ctx, w * 0.3, w * 0.05)
    ctx.restore()
  })

/** Lage des Radiators im Gehäuse: Mitte und Maße, Luft läuft quer hindurch */
export const radiatorAt = (spec: CaseSpec) => {
  const { size, radiator } = spec
  const [hx, hy, hz] = [size.x / 2, size.y / 2, size.z / 2]
  const length = radiator.length + 3.6
  return radiator.place === "top"
    ? {
        length,
        place: "top" as const,
        at: [-hx + 0.9 + length / 2, hy - 1.65, hz - 7.1] as P3,
      }
    : {
        length,
        place: "front" as const,
        at: [hx - 4.75, hy - 2.2 - length / 2, 0] as P3,
      }
}

/**
 * Wasserkühlung: Pumpe auf der CPU, zwei Schläuche, Radiator mit Lüftern. Der
 * Ursprung liegt wie bei den anderen Kühlern über der CPU-Mitte.
 */
export const liquidCooler = (
  m: Materials,
  spec: CaseSpec,
  blow: (m: Materials, size: number) => { group: THREE.Group; rotor: Rotor }
) => {
  const g = new THREE.Group()
  const rotors: Rotor[] = []
  // Pumpe
  add(g, box(5.4, 5.4, 0.4, 0.06), m.nickel, 0, 0, 0.2)
  arms(g, m, 0.5)
  add(g, box(6.6, 6.6, 1.1, 0.5), m.black, 0, 0, 1.15)
  add(
    g,
    new THREE.CylinderGeometry(3.15, 3.25, 2.7, 72),
    m.anthracite,
    0,
    0,
    3,
    UP
  )
  add(g, new THREE.TorusGeometry(3.02, 0.14, 12, 90), m.glow, 0, 0, 4.36)
  add(
    g,
    new THREE.CylinderGeometry(2.92, 2.92, 0.1, 72),
    m.rubber,
    0,
    0,
    4.34,
    UP
  )
  const face = new THREE.Mesh(
    new THREE.CircleGeometry(2.8, 64),
    new THREE.MeshBasicMaterial({ map: dial(), toneMapped: false })
  )
  face.position.z = 4.41
  g.add(face)

  // Radiator in eigener Gruppe: x entlang, y in Richtung der Luft
  const { at, length, place } = radiatorAt(spec)
  const mount = mountOf(spec)
  const origin: P3 = [
    mount[0] + SOCKET[0],
    mount[1] + SOCKET[1],
    mount[2] + 0.93,
  ]
  const rad = new THREE.Group()
  const core = length - 5
  for (const s of [-1, 1]) {
    // Wasserkästen an den Enden, Blechrahmen an den Seiten
    add(rad, box(2.4, 2.7, 11.9, 0.35), m.black, s * (length / 2 - 1.2), 0, 0)
    add(rad, box(core + 0.6, 2.7, 0.22, 0.04), m.black, 0, 0, s * 5.95)
    decal(
      rad,
      9,
      1.15,
      wordmark("#dfe7e7"),
      [0, 0, s * 6.075],
      [0, s > 0 ? 0 : Math.PI, 0],
      { density: 150 }
    )
  }
  const rows = 12
  repeat(
    rad,
    box(core, 2.1, 0.18, 0),
    m.anthracite,
    Array.from({ length: rows }, (_, i): P3 => [
      0,
      0,
      -5.4 + (i * 10.8) / (rows - 1),
    ])
  )
  // Feine Lamellen zwischen den Wasserkanälen
  const fins: P3[] = []
  for (let i = 0; i < Math.floor(core / 0.22); i++)
    fins.push([-core / 2 + 0.1 + i * 0.22, 0, 0])
  repeat(rad, box(0.035, 1.9, 10.9, 0), m.coil, fins).castShadow = false
  add(rad, box(core, 0.1, 11, 0), m.rubber, 0, 0, 0)
  // Anschlussstutzen am vorderen Ende
  const ports: P3[] = [-1.7, 1.7].map((z) => [length / 2 - 1.2, -1.35, z])
  for (const [x, y, z] of ports) {
    add(
      rad,
      new THREE.CylinderGeometry(0.62, 0.62, 0.7, 28),
      m.nickel,
      x,
      y - 0.3,
      z
    )
    add(
      rad,
      new THREE.CylinderGeometry(0.78, 0.78, 0.35, 6),
      m.black,
      x,
      y - 0.1,
      z
    )
  }
  const n = spec.radiator.length / 12
  for (let i = 0; i < n; i++) {
    const f = blow(m, 12)
    // Im Deckel drücken die Lüfter von unten, vorn saugen sie von außen an
    f.group.rotation.x = place === "top" ? Math.PI / 2 : -Math.PI / 2
    f.group.position.set(
      (i - (n - 1) / 2) * 12.05,
      place === "top" ? -2.65 : 2.65,
      0
    )
    if (place === "front") f.group.rotation.x = -Math.PI / 2
    rad.add(f.group)
    rotors.push(f.rotor)
  }
  // Vorn steht der Radiator hochkant: Luft läuft von +x nach -x
  if (place === "front")
    rad.quaternion.setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(0, 0, -1)
      )
    )
  rad.position.set(at[0] - origin[0], at[1] - origin[1], at[2] - origin[2])
  g.add(rad)
  rad.updateMatrixWorld(true)

  // Schläuche: aus der Pumpe nach vorn, in weitem Bogen zum Radiator
  const out = new THREE.Vector3()
  ports.forEach(([x, y, z], i) => {
    const end = out
      .set(x, y - 0.6, z)
      .applyMatrix4(rad.matrix)
      .toArray() as P3
    const away = new THREE.Vector3(x, y - 4.2, z)
      .applyMatrix4(rad.matrix)
      .toArray() as P3
    const side = i ? 1 : -1
    const from: P3 = [3, -side * 0.95, 2.1]
    add(
      g,
      tube(
        [
          from,
          [4.4, -side * 0.95, 2.3],
          [6.4, -side * 0.9 + 0.2, 5],
          [
            (8.4 + away[0]) / 2,
            (away[1] + 0.4) / 2 - side * 0.4,
            Math.max(8.6, away[2]) + (side > 0 ? 0.4 : -0.4),
          ],
          away,
          end,
        ],
        0.56,
        110,
        0.5
      ),
      m.cable
    )
    for (const [px, py, pz] of [from])
      add(
        g,
        new THREE.CylinderGeometry(0.72, 0.72, 0.8, 28),
        m.black,
        px + 0.3,
        py,
        pz + 0.03,
        [0, 0, Math.PI / 2]
      )
  })
  compact(
    g,
    rotors.map(({ item }) => item)
  )
  return { group: g, rotors, radiator: rad }
}

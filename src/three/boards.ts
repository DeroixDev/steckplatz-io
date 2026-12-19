import * as THREE from "three"

import { mainboard, SOCKET } from "./board"
import { type BoardFormat, CASES, WIDER } from "./cases"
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
  repeat,
  roundRect,
  shapeOf,
  sign,
} from "./kit"

type P2 = [number, number]
type P3 = [number, number, number]
const T = 0.16
/** Um so viel rückt der untere Boardrand beim mATX-Board nach oben */
const SHORTER = 6.1

type Rule = (x: number, y: number, z: number, solid: boolean) => P2 | null

/**
 * Verschiebt oder entfernt Bestückung nach ihrer Lage. So entstehen aus dem
 * ATX-Board die beiden anderen Formate, ohne es dreimal zu zeichnen.
 */
const rearrange = (root: THREE.Object3D, rule: Rule) => {
  root.updateMatrixWorld(true)
  const inverse = root.matrixWorld.clone().invert()
  const local = new THREE.Matrix4()
  const spot = new THREE.Vector3()
  const gone: THREE.Object3D[] = []
  root.traverse((item) => {
    if (!(item instanceof THREE.Mesh)) return
    local.multiplyMatrices(inverse, item.matrixWorld)
    if (item instanceof THREE.InstancedMesh) {
      const one = new THREE.Matrix4()
      let n = 0
      for (let i = 0; i < item.count; i++) {
        item.getMatrixAt(i, one)
        spot.setFromMatrixPosition(one).applyMatrix4(local)
        const move = rule(spot.x, spot.y, spot.z, true)
        if (!move) continue
        one.elements[12] += move[0]
        one.elements[13] += move[1]
        item.setMatrixAt(n++, one)
      }
      item.count = n
      item.computeBoundingSphere()
      if (!n) gone.push(item)
      return
    }
    const free = item.material.transparent || !item.castShadow
    if (free) {
      // Aufkleber und Anzeigen wandern als Ganzes
      item.geometry.computeBoundingBox()
      item.geometry.boundingBox!.getCenter(spot).applyMatrix4(local)
      const wide = item.geometry.attributes.position.count > 12
      if (!wide) {
        const move = rule(spot.x, spot.y, spot.z, false)
        if (!move) gone.push(item)
        else {
          item.position.x += move[0]
          item.position.y += move[1]
        }
        return
      }
    }
    // Zusammengefasste Netze Dreieck für Dreieck durchgehen
    const source = item.geometry.index
      ? item.geometry.toNonIndexed()
      : item.geometry
    const { position } = source.attributes
    const kept: Record<string, number[]> = {}
    for (const name of Object.keys(source.attributes)) kept[name] = []
    const p = [0, 1, 2].map(() => new THREE.Vector3())
    for (let i = 0; i < position.count; i += 3) {
      p.forEach((v, k) => v.fromBufferAttribute(position, i + k))
      const [x, y, z] = (["x", "y", "z"] as const).map(
        (axis) => (p[0][axis] + p[1][axis] + p[2][axis]) / 3
      )
      const move = rule(x, y, z, !free)
      if (!move) continue
      for (const [name, target] of Object.entries(kept)) {
        const { array, itemSize } = source.attributes[
          name
        ] as THREE.BufferAttribute
        for (let k = 0; k < 3; k++)
          for (let c = 0; c < itemSize; c++)
            target.push(
              array[(i + k) * itemSize + c] +
                (name === "position" && c < 2 ? move[c] : 0)
            )
      }
    }
    const next = new THREE.BufferGeometry()
    for (const [name, values] of Object.entries(kept))
      next.setAttribute(
        name,
        new THREE.Float32BufferAttribute(
          values,
          source.attributes[name].itemSize
        )
      )
    item.geometry.dispose()
    item.geometry = next
  })
  gone.forEach((item) => item.removeFromParent())
}

/** Platine mit allen Bohrungen, ersetzt die des ATX-Boards */
const pcb = (m: Materials, w: number, h: number, holes: P2[]) => {
  const outline = roundRect(0, -h, w, h, 0.15) as THREE.Shape
  for (const [x, y] of holes) outline.holes.push(hole(x, y, 0.2))
  for (const x of [-2.9, 2.9])
    for (const y of [-4.2, 4.2])
      outline.holes.push(hole(SOCKET[0] + x, SOCKET[1] + y, 0.16))
  return new THREE.Mesh(plate(outline, T, 0, 24), m.pcb)
}
const dropPcb = (g: THREE.Object3D, m: Materials) =>
  g.children
    .filter((item) => item instanceof THREE.Mesh && item.material === m.pcb)
    .forEach((item) => item.removeFromParent())

/** Kühlkörper für eine M.2-SSD, mit Rillen quer zum Luftstrom */
const heatsink = (
  g: THREE.Object3D,
  m: Materials,
  [x, y]: P2,
  [w, h]: P2,
  text?: string
) => {
  const pts: P2[] = [[-h / 2, 0]]
  const n = Math.round(h / 0.36)
  pts.push([-h / 2, 0.6], [-h / 2 + 0.1, 0.8])
  for (let i = 1; i < n; i++) {
    const v = -h / 2 + (i * h) / n
    pts.push(
      [v - 0.06, 0.8],
      [v - 0.06, 0.42],
      [v + 0.06, 0.42],
      [v + 0.06, 0.8]
    )
  }
  pts.push([h / 2 - 0.1, 0.8], [h / 2, 0.6], [h / 2, 0])
  add(
    g,
    plate(shapeOf(pts), w, 0.03).applyMatrix4(ALONG_X),
    m.anthracite,
    x - w / 2,
    y,
    T + 0.12
  )
  if (!text) return
  add(g, box(1.3, h + 0.1, 0.6, 0.06), m.copper, x + w / 2 - 1.1, y, T + 0.66)
  decal(
    g,
    1.1,
    0.45,
    label(text, "#1a1208", 0.95),
    [x + w / 2 - 1.1, y + 0.25, T + 0.99],
    [0, 0, 0],
    { density: 260 }
  )
}

/** Kurzer Steckplatz für Zusatzkarten */
const shortSlot = (
  g: THREE.Object3D,
  m: Materials,
  x: number,
  y: number,
  l: number
) => {
  const body = roundRect(x, y - 0.36, l, 0.72, 0.05) as THREE.Shape
  body.holes.push(
    roundRect(x + 0.2, y - 0.12, l - 0.4, 0.24, 0.02, new THREE.Path())
  )
  add(g, plate(body, 1.05, 0.02), m.slot, 0, 0, T)
  add(g, box(l - 0.4, 0.24, 0.1, 0), m.rubber, x + l / 2, y, T + 0.1)
}

const micro = (m: Materials, model: ReturnType<typeof mainboard>) => {
  const { group: g } = model
  dropPcb(g, m)
  const low: Rule = (x, y) => {
    if (y > -19.3) return [0, 0]
    // Batterie ragt in die Reihe der Stiftleisten hinein
    const edge = x > 10.7 && x < 13.3 ? -28.9 : -28.36
    return y < edge ? [0, SHORTER] : null
  }
  model.screws.forEach((item) => item.removeFromParent())
  rearrange(g, low)
  g.add(...model.screws)
  // Schrauben der unteren Reihe rücken mit, die Reihenfolge bleibt
  const holes = CASES["matx-mesh"].spec.holes
  model.screws.forEach((item, i) => item.position.setY(holes[i][1]))
  const part = new THREE.Group()
  const mesh = pcb(m, 24.4, 24.4, holes)
  mesh.castShadow = mesh.receiveShadow = true
  part.add(mesh)
  // Chipsatz, Batterie, kurzer Steckplatz und zwei SATA-Buchsen
  const sink = shapeOf([
    [15.9, -19.75],
    [21.2, -19.75],
    [21.2, -21.4],
    [20.6, -22],
    [15.9, -22],
  ])
  add(part, plate(sink, 0.9, 0.09), m.anthracite, 0, 0, T)
  decal(
    part,
    1.5,
    1.5,
    sign(null, "#d4793f", "#dfe7e7"),
    [18.5, -20.85, T + 0.915],
    [0, 0, 0],
    { density: 220 }
  )
  add(
    part,
    new THREE.CylinderGeometry(1, 1, 0.2, 48),
    m.slot,
    13.9,
    -21,
    T + 0.1,
    [Math.PI / 2, 0, 0]
  )
  add(
    part,
    new THREE.CylinderGeometry(0.88, 0.9, 0.16, 48),
    m.nickel,
    13.9,
    -21,
    T + 0.27,
    [Math.PI / 2, 0, 0]
  )
  shortSlot(part, m, 5.9, -20.03, 2.5)
  shortSlot(part, m, 5.9, -21.95, 3.9)
  for (const y of [-19.9, -21.4]) {
    add(part, box(1.7, 1.35, 1.1, 0.05), m.slot, 23.4, y, T + 0.55)
    add(part, box(0.06, 1.12, 0.36, 0), m.rubber, 24.24, y, T + 0.5)
  }
  compact(part)
  g.add(part)
}

const extended = (m: Materials, model: ReturnType<typeof mainboard>) => {
  const { group: g } = model
  dropPcb(g, m)
  const right: Rule = (x, y) =>
    x > (y < -19.5 ? 21.45 : 20.75) ? [WIDER, 0] : [0, 0]
  model.screws.forEach((item) => item.removeFromParent())
  rearrange(g, right)
  g.add(...model.screws)
  const holes = CASES["eatx-mesh"].spec.holes
  model.screws.forEach((item, i) => item.position.setX(holes[i][0]))
  const part = new THREE.Group()
  const mesh = pcb(m, 24.4 + WIDER, 30.5, holes)
  mesh.castShadow = mesh.receiveShadow = true
  part.add(mesh)
  // Der gewonnene Platz: zwei weitere M.2-Plätze und mehr Versorgung
  for (const [i, y] of [-4.1, -7, -9.9].entries())
    heatsink(part, m, [25.25, y], [7.6, 2.3], `M.2_${i + 3}`)
  const spots: P3[] = []
  for (let i = 0; i < 9; i++) spots.push([21.9 + i * 0.82, -13.4, T + 0.36])
  repeat(part, new THREE.CylinderGeometry(0.29, 0.29, 0.6, 28), m.alu, spots, [
    Math.PI / 2,
    0,
    0,
  ])
  repeat(
    part,
    box(0.64, 0.64, 0.08, 0.05),
    m.black,
    spots.map(([x, y]): P3 => [x, y, T + 0.04])
  )
  heatsink(part, m, [25.8, -22.4], [6.9, 4.6])
  heatsink(part, m, [25.8, -26.3], [6.9, 1.8])
  const bits: P3[] = []
  for (let r = 0; r < 4; r++)
    for (let i = 0; i < 18; i++)
      bits.push([21.7 + i * 0.42, [-1.9, -15.6, -17.6, -28.6][r], T + 0.035])
  repeat(part, box(0.1, 0.16, 0.07, 0), m.ceramic, bits)
  decal(
    part,
    5,
    0.6,
    label("E-ATX WORKSTATION", "#c4cfd1", 0.8),
    [25.2, -16.6, T + 0.01],
    [0, 0, 0],
    { density: 150 }
  )
  compact(part)
  g.add(part)
}

/** Mainboard im passenden Format. Sockel, RAM und Steckplatz liegen gleich. */
export const board = (m: Materials, format: BoardFormat) => {
  const model = mainboard(m)
  if (format === "matx") micro(m, model)
  if (format === "eatx") extended(m, model)
  return model
}

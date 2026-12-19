import * as THREE from "three"

type P3 = [number, number, number]

/** Stützpunkt: Lage und Richtung, in der die Adern nebeneinander liegen */
export type Stop = {
  at: P3
  side: P3
  /** Abstand der Adern, 1 ist das Rastermaß des Bündels */
  wide?: number
  /** Abstand der Reihen */
  deep?: number
}
type Frame = {
  at: THREE.Vector3
  side: THREE.Vector3
  up: THREE.Vector3
  along: THREE.Vector3
}

type Options = {
  cols: number
  rows: number
  /** Rastermaß in cm */
  gap: number
  radius: number
  steps: number
  /** Einzelne Adern in der zweiten Farbe */
  accent: (col: number) => boolean
  materials: [THREE.Material, THREE.Material]
}

const RADIAL = 8
const mix = (a: P3, b: P3, k: number): P3 => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
  a[2] + (b[2] - a[2]) * k,
]
/** Mischt zwei Verläufe mit gleich vielen Stützpunkten */
export const blendStops = (a: Stop[], b: Stop[], k: number): Stop[] =>
  a.map((from, i) => ({
    at: mix(from.at, b[i].at, k),
    side: mix(from.side, b[i].side, k),
    wide: (from.wide ?? 1) + ((b[i].wide ?? 1) - (from.wide ?? 1)) * k,
    deep: (from.deep ?? 1) + ((b[i].deep ?? 1) - (from.deep ?? 1)) * k,
  }))

/**
 * Kabelbündel aus einzelnen Adern, die über die ganze Länge sauber
 * nebeneinander laufen, auch durch Kurven und Drehungen. Der Verlauf lässt
 * sich in jedem Bild neu legen, so kann sich ein Kabel wirklich biegen.
 */
export const bundle = ({
  cols,
  rows,
  gap,
  radius,
  steps,
  accent,
  materials,
}: Options) => {
  const group = new THREE.Group()
  const sets = [false, true].map((second) => {
    const wires: [number, number][] = []
    for (let c = 0; c < cols; c++)
      for (let r = 0; r < rows; r++)
        if (accent(c) === second) wires.push([c, r])
    const ring = RADIAL
    const count = wires.length * (steps + 1) * ring
    const position = new Float32Array(count * 3)
    const normal = new Float32Array(count * 3)
    const index: number[] = []
    // Längs sortiert: erst alle Adern eines Abschnitts, dann der nächste. So
    // lässt sich das Bündel von vorn nach hinten einblenden.
    for (let i = 0; i < steps; i++)
      for (let w = 0; w < wires.length; w++)
        for (let k = 0; k < ring; k++) {
          const a = (w * (steps + 1) + i) * ring + k
          const b = (w * (steps + 1) + i) * ring + ((k + 1) % ring)
          index.push(a, b, a + ring, b, b + ring, a + ring)
        }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute("position", new THREE.BufferAttribute(position, 3))
    geometry.setAttribute("normal", new THREE.BufferAttribute(normal, 3))
    geometry.setAttribute(
      "uv",
      new THREE.BufferAttribute(new Float32Array(count * 2), 2)
    )
    geometry.setIndex(index)
    const mesh = new THREE.Mesh(geometry, materials[second ? 1 : 0])
    mesh.castShadow = mesh.receiveShadow = true
    mesh.frustumCulled = false
    if (wires.length) group.add(mesh)
    return { wires, position, normal, geometry }
  })

  const frames: Frame[] = Array.from({ length: steps + 1 }, () => ({
    at: new THREE.Vector3(),
    side: new THREE.Vector3(),
    up: new THREE.Vector3(),
    along: new THREE.Vector3(),
  }))
  const widths = new Float32Array(steps + 1)
  const depths = new Float32Array(steps + 1)

  const lay = (stops: Stop[]) => {
    const curve = new THREE.CatmullRomCurve3(
      stops.map(({ at }) => new THREE.Vector3(...at)),
      false,
      "centripetal"
    )
    const last = stops.length - 1
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const frame = frames[i]
      curve.getPoint(t, frame.at)
      curve.getPoint(Math.min(1, t + 0.004), frame.along)
      frame.along.sub(curve.getPoint(Math.max(0, t - 0.004), frame.up))
      frame.along.normalize()
      const at = Math.min(last - 1, Math.floor(t * last))
      const f = t * last - at
      const k = f * f * (3 - 2 * f)
      const [a, b] = [stops[at], stops[at + 1]]
      frame.side.set(...mix(a.side, b.side, k))
      frame.side.addScaledVector(frame.along, -frame.side.dot(frame.along))
      if (frame.side.lengthSq() < 1e-5 && i) frame.side.copy(frames[i - 1].side)
      frame.side.normalize()
      frame.up.crossVectors(frame.side, frame.along)
      widths[i] = (a.wide ?? 1) + ((b.wide ?? 1) - (a.wide ?? 1)) * k
      depths[i] = (a.deep ?? 1) + ((b.deep ?? 1) - (a.deep ?? 1)) * k
    }
    for (const { wires, position, normal, geometry } of sets) {
      let o = 0
      for (const [c, r] of wires)
        for (let i = 0; i <= steps; i++) {
          const { at, side, up } = frames[i]
          const u = (c - (cols - 1) / 2) * gap * widths[i]
          const v = (r - (rows - 1) / 2) * gap * depths[i]
          const x = at.x + side.x * u + up.x * v
          const y = at.y + side.y * u + up.y * v
          const z = at.z + side.z * u + up.z * v
          for (let k = 0; k < RADIAL; k++, o += 3) {
            const a = (k / RADIAL) * Math.PI * 2
            const [p, q] = [Math.cos(a), Math.sin(a)]
            const nx = side.x * p + up.x * q
            const ny = side.y * p + up.y * q
            const nz = side.z * p + up.z * q
            normal[o] = nx
            normal[o + 1] = ny
            normal[o + 2] = nz
            position[o] = x + nx * radius
            position[o + 1] = y + ny * radius
            position[o + 2] = z + nz * radius
          }
        }
      geometry.attributes.position.needsUpdate = true
      geometry.attributes.normal.needsUpdate = true
    }
  }

  return {
    group,
    lay,
    /** Zeigt das Bündel vom Anfang bis zum Anteil `k` */
    grow: (k: number) => {
      for (const { wires, geometry } of sets)
        geometry.setDrawRange(
          0,
          Math.round(steps * k) * wires.length * RADIAL * 6
        )
    },
    /** Setzt ein Teil auf das Bündel: x quer, z entgegen der Laufrichtung */
    seat: (item: THREE.Object3D, t: number, shift = 0) => {
      const { at, side, along } = frames[Math.round(t * steps)]
      const back = along.clone().negate()
      const basis = new THREE.Matrix4().makeBasis(
        side,
        new THREE.Vector3().crossVectors(back, side),
        back
      )
      item.quaternion.setFromRotationMatrix(basis)
      item.position.copy(at).addScaledVector(back, shift)
    },
  }
}

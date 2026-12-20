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
  /** Kleinster Biegeradius in cm */
  bend?: number
}

const RADIAL = 8
const mix = (a: P3, b: P3, k: number): P3 => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
  a[2] + (b[2] - a[2]) * k,
]
const v3 = (p: P3) => new THREE.Vector3(...p)

/**
 * Legt den Weg durch die Stützpunkte wie ein echtes Kabel: gerade Stücke,
 * dazwischen Bögen mit festem Radius. Anders als eine Spline schwingt der Weg
 * nicht über und knickt nicht, und das letzte Stück bleibt gerade.
 * Liefert `count + 1` Punkte, in Bögen dichter als auf Geraden, dazu für jeden
 * Punkt die Lage zwischen den Stützpunkten (`u`) und den Weg in cm.
 */
const smooth = (stops: Stop[], radius: number, count = 0) => {
  const corners: THREE.Vector3[] = []
  for (const { at } of stops) {
    const p = v3(at)
    if (!corners.length || p.distanceTo(corners[corners.length - 1]) > 1e-3)
      corners.push(p)
  }
  // Zu jedem echten Punkt der Index des Stützpunkts, damit `u` stimmt
  const n = corners.length - 1
  const dirs: THREE.Vector3[] = []
  const lens: number[] = []
  for (let i = 0; i < n; i++) {
    const d = corners[i + 1].clone().sub(corners[i])
    lens.push(d.length())
    dirs.push(d.normalize())
  }
  const cut = corners.map((_, i) => {
    if (i === 0 || i === n) return 0
    const turn = dirs[i - 1].angleTo(dirs[i])
    if (turn < 1e-3) return 0
    const want = radius * Math.tan(Math.min(turn, 2.9) / 2)
    // Zwei Bögen dürfen sich in der Mitte eines Stücks treffen: so wird aus
    // zwei Ecken ein durchgehender Halbkreis. Das erste und letzte Stück
    // behalten etwas Gerade, damit Stecker und Durchführung gerade sitzen.
    const share = (k: number) => (k === 0 || k === n - 1 ? 0.45 : 0.5)
    return Math.min(want, lens[i - 1] * share(i - 1), lens[i] * share(i))
  })
  // Dichte Linie mit Gewicht: Länge plus Krümmung, so liegen in Bögen mehr Abschnitte
  const dense: { p: THREE.Vector3; u: number }[] = [{ p: corners[0], u: 0 }]
  const scale = (n ? stops.length - 1 : 1) / Math.max(1, n)
  for (let i = 0; i < n; i++) {
    const end =
      i + 1 === n
        ? corners[n]
        : corners[i + 1].clone().addScaledVector(dirs[i], -cut[i + 1])
    dense.push({ p: end, u: (i + 1 - cut[i + 1] / lens[i]) * scale })
    if (i + 1 < n && cut[i + 1] > 1e-4) {
      const out = corners[i + 1]
        .clone()
        .addScaledVector(dirs[i + 1], cut[i + 1])
      const [u0, u1] = [
        i + 1 - cut[i + 1] / lens[i],
        i + 1 + cut[i + 1] / lens[i + 1],
      ]
      const parts = 14
      for (let j = 1; j <= parts; j++) {
        const t = j / parts
        const p = end
          .clone()
          .multiplyScalar((1 - t) * (1 - t))
          .addScaledVector(corners[i + 1], 2 * (1 - t) * t)
          .addScaledVector(out, t * t)
        dense.push({ p, u: (u0 + (u1 - u0) * t) * scale })
      }
    }
  }
  const weight = [0]
  const length = [0]
  for (let i = 1; i < dense.length; i++) {
    const step = dense[i].p.distanceTo(dense[i - 1].p)
    let turn = 0
    if (i > 1) {
      const a = dense[i - 1].p.clone().sub(dense[i - 2].p)
      const b = dense[i].p.clone().sub(dense[i - 1].p)
      if (a.lengthSq() > 1e-8 && b.lengthSq() > 1e-8) turn = a.angleTo(b)
    }
    weight.push(weight[i - 1] + step + turn * 2.2)
    length.push(length[i - 1] + step)
  }
  const total = weight[weight.length - 1] || 1
  const points: THREE.Vector3[] = []
  const u: number[] = []
  const way: number[] = []
  let j = 1
  for (let i = 0; i <= count; i++) {
    const w = (i / count) * total
    while (j < dense.length - 1 && weight[j] < w) j++
    const span = weight[j] - weight[j - 1] || 1
    const k = Math.min(1, Math.max(0, (w - weight[j - 1]) / span))
    points.push(dense[j - 1].p.clone().lerp(dense[j].p, k))
    u.push(dense[j - 1].u + (dense[j].u - dense[j - 1].u) * k)
    way.push(length[j - 1] + (length[j] - length[j - 1]) * k)
  }
  return { points, u, length: way }
}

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
  bend = 1.6,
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
  /** Weg vom Anfang bis zu jedem Abschnitt in cm */
  const along = new Float32Array(steps + 1)
  const depths = new Float32Array(steps + 1)

  const lay = (stops: Stop[]) => {
    const { points, u, length } = smooth(stops, bend, steps)
    const last = stops.length - 1
    for (let i = 0; i <= steps; i++) {
      const frame = frames[i]
      frame.at.copy(points[i])
      // Richtung aus den Nachbarn, an den Enden einseitig: das letzte Stück
      // ist gerade, so steht der Stecker senkrecht auf der Buchse
      frame.along
        .copy(points[Math.min(steps, i + 1)])
        .sub(points[Math.max(0, i - 1)])
        .normalize()
      const at = Math.min(last - 1, Math.floor(u[i]))
      const f = Math.min(1, Math.max(0, u[i] - at))
      const k = f * f * (3 - 2 * f)
      const [a, b] = [stops[at], stops[at + 1]]
      frame.side.set(...mix(a.side, b.side, k))
      frame.side.addScaledVector(frame.along, -frame.side.dot(frame.along))
      if (frame.side.lengthSq() < 1e-5 && i) frame.side.copy(frames[i - 1].side)
      frame.side.normalize()
      frame.up.crossVectors(frame.side, frame.along)
      widths[i] = (a.wide ?? 1) + ((b.wide ?? 1) - (a.wide ?? 1)) * k
      depths[i] = (a.deep ?? 1) + ((b.deep ?? 1) - (a.deep ?? 1)) * k
      along[i] = length[i]
    }
    for (const { wires, position, normal, geometry } of sets) {
      let o = 0
      const uv = geometry.attributes.uv.array as Float32Array
      let q = 0
      for (const [c, r] of wires)
        for (let i = 0; i <= steps; i++) {
          for (let k = 0; k < RADIAL; k++, q += 2) {
            // Alle 24 cm wiederholt sich ein Lichtmuster, wie bei Leuchtkabeln
            uv[q] = along[i] / 24
            uv[q + 1] = (c + 0.5) / cols
          }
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
      geometry.attributes.uv.needsUpdate = true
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

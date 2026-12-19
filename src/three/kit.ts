import * as THREE from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"

import {
  MARK_BODY,
  MARK_CONTACTS,
  MARK_S,
  WORDMARK_PLATZ,
  WORDMARK_STECK,
  WORDMARK_WIDTH,
} from "@/components/Brand/paths"

/**
 * Baukasten für die 3D-Bauteile. Alle Maße in Zentimetern. Oberflächen kommen
 * aus kleinen, zur Laufzeit gezeichneten Texturen, es wird nichts nachgeladen.
 */
export type Theme = { light: boolean; glow: string | null }

type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void

export const paint = (w: number, h: number, draw: Draw, color = true) => {
  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext("2d")!, w, h)
  const texture = new THREE.CanvasTexture(canvas)
  if (color) texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

/** Wiederholbarer Zufall, damit der PC bei jedem Besuch gleich aussieht */
export const random = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647
  return (seed - 1) / 2147483646
}

const brushed = () =>
  paint(
    256,
    256,
    (ctx, w, h) => {
      const rnd = random(7)
      ctx.fillStyle = "#8a8a8a"
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < 900; i++) {
        const v = Math.round(90 + rnd() * 100)
        ctx.fillStyle = `rgba(${v},${v},${v},.35)`
        ctx.fillRect(rnd() * w - 60, rnd() * h, 60 + rnd() * 200, 1)
      }
    },
    false
  )

/** Wabenblech als Alphamaske */
const mesh = () =>
  paint(
    128,
    222,
    (ctx, w, h) => {
      ctx.fillStyle = "#fff"
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = "#000"
      const r = w * 0.42
      const spots = [
        [0, 0],
        [w, 0],
        [w / 2, h / 2],
        [0, h],
        [w, h],
      ]
      for (const [x, y] of spots) {
        ctx.beginPath()
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + Math.PI / 6
          ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
        }
        ctx.fill()
      }
    },
    false
  )

export const createMaterials = () => {
  const brush = brushed()
  brush.wrapS = brush.wrapT = THREE.RepeatWrapping
  brush.repeat.set(0.12, 0.12)
  const std = (o: THREE.MeshStandardMaterialParameters) =>
    new THREE.MeshStandardMaterial(o)

  return {
    /** Gehäuseblech, Farbe folgt der Auswahl */
    shell: std({ color: "#15191b", roughness: 0.52, metalness: 0.35 }),
    inner: std({ color: "#101416", roughness: 0.62, metalness: 0.3 }),
    black: std({ color: "#15191c", roughness: 0.6, metalness: 0.15 }),
    /** Verkleidung der Grafikkarte */
    shroud: std({ color: "#272e32", roughness: 0.4, metalness: 0.35 }),
    psu: std({ color: "#14181a", roughness: 0.75, metalness: 0.3 }),
    cable: std({ color: "#171b1d", roughness: 0.85 }),
    cableAccent: std({ color: "#c96a33", roughness: 0.8 }),
    pad: std({ color: "#9aa5b1", roughness: 0.9 }),
    /** Schutzfolie, bläulich durchscheinend */
    foil: new THREE.MeshPhysicalMaterial({
      color: "#4aa3ff",
      transparent: true,
      opacity: 0.55,
      roughness: 0.15,
      side: THREE.DoubleSide,
    }),
    paste: std({ color: "#5c666c", roughness: 0.4, metalness: 0.1 }),
    rubber: std({ color: "#090b0c", roughness: 0.95 }),
    /** Innenseite des Lüfterkanals */
    duct: std({ color: "#0b0e0f", roughness: 0.5, side: THREE.BackSide }),
    slot: std({ color: "#1a1e21", roughness: 0.45, metalness: 0.05 }),
    anthracite: std({
      color: "#434b50",
      roughness: 0.42,
      metalness: 0.6,
      roughnessMap: brush,
    }),
    alu: std({
      color: "#c9ced1",
      roughness: 0.5,
      metalness: 0.95,
      roughnessMap: brush,
    }),
    fin: std({ color: "#b4bbbf", roughness: 0.34, metalness: 0.95 }),
    nickel: std({ color: "#dfe3e4", roughness: 0.18, metalness: 1 }),
    steel: std({ color: "#9aa3a7", roughness: 0.35, metalness: 0.95 }),
    copper: std({ color: "#d4793f", roughness: 0.28, metalness: 0.95 }),
    gold: std({ color: "#e2b24d", roughness: 0.28, metalness: 1 }),
    chip: std({ color: "#141719", roughness: 0.38, metalness: 0.1 }),
    ferrite: std({ color: "#3d4347", roughness: 0.55, metalness: 0.45 }),
    blue: std({ color: "#2563c9", roughness: 0.5 }),
    white: std({ color: "#e9edee", roughness: 0.5, metalness: 0.05 }),
    /** Leuchtende Streifen und Ringe */
    glow: std({
      color: "#0b2b2b",
      emissive: "#35e0c8",
      emissiveIntensity: 1.15,
      roughness: 0.4,
    }),
    /** Milchige Lüfterblätter, die das Licht aufnehmen */
    blade: new THREE.MeshPhysicalMaterial({
      color: "#1b2023",
      emissive: "#35e0c8",
      emissiveIntensity: 0.12,
      roughness: 0.34,
      metalness: 0.05,
      clearcoat: 0.5,
      side: THREE.DoubleSide,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: "#9fb9bb",
      roughness: 0.04,
      metalness: 0,
      transparent: true,
      opacity: 0.045,
      envMapIntensity: 3,
      clearcoat: 1,
      depthWrite: false,
    }),
    mesh: std({
      color: "#15191b",
      roughness: 0.5,
      metalness: 0.4,
      alphaMap: mesh(),
      alphaTest: 0.5,
      side: THREE.DoubleSide,
    }),
  }
}

export type Materials = ReturnType<typeof createMaterials>

export const applyTheme = (m: Materials, { light, glow }: Theme) => {
  for (const key of ["shell", "mesh"] as const)
    m[key].color.set(light ? "#dde2e2" : "#15191b")
  m.inner.color.set(light ? "#aeb8b8" : "#101416")
  for (const key of ["shell", "inner", "mesh"] as const)
    m[key].metalness = light ? 0.05 : 0.35
  m.glow.emissive.set(glow ?? "#000000")
  m.glow.color.set(glow ? "#0b2b2b" : "#8f9a9c")
  m.blade.emissive.set(glow ?? "#000000")
}

// ---------- Formen
export const box = (w: number, h: number, d: number, r = 0.08) =>
  r > 0
    ? new RoundedBoxGeometry(
        w,
        h,
        d,
        2,
        Math.min(r, w / 2.01, h / 2.01, d / 2.01)
      )
    : new THREE.BoxGeometry(w, h, d)

export const add = (
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material | THREE.Material[],
  x = 0,
  y = 0,
  z = 0,
  rotation?: [number, number, number]
) => {
  const item = new THREE.Mesh(geometry, material)
  item.position.set(x, y, z)
  if (rotation) item.rotation.set(...rotation)
  item.castShadow = item.receiveShadow = true
  parent.add(item)
  return item
}

/** Viele gleiche Teile in einem Zeichenaufruf */
export const repeat = (
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  spots: [number, number, number][],
  rotation: [number, number, number] = [0, 0, 0]
) => {
  const item = new THREE.InstancedMesh(geometry, material, spots.length)
  const turn = new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation))
  const one = new THREE.Vector3(1, 1, 1)
  spots.forEach((at, i) =>
    item.setMatrixAt(
      i,
      new THREE.Matrix4().compose(new THREE.Vector3(...at), turn, one)
    )
  )
  item.castShadow = item.receiveShadow = true
  item.computeBoundingSphere()
  parent.add(item)
  return item
}

export const shapeOf = (points: [number, number][]) => {
  const shape = new THREE.Shape()
  points.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)))
  shape.closePath()
  return shape
}

export const roundRect = (
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  target: THREE.Shape | THREE.Path = new THREE.Shape()
) => {
  target.moveTo(x + r, y)
  target.lineTo(x + w - r, y)
  target.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false)
  target.lineTo(x + w, y + h - r)
  target.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false)
  target.lineTo(x + r, y + h)
  target.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false)
  target.lineTo(x, y + r)
  target.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false)
  return target
}

export const hole = (x: number, y: number, r: number) =>
  new THREE.Path().absarc(x, y, r, 0, Math.PI * 2, true)

export const plate = (
  shape: THREE.Shape,
  depth: number,
  bevel = 0.06,
  curveSegments = 12
) =>
  new THREE.ExtrudeGeometry(shape, {
    depth: depth - bevel * 2,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    curveSegments,
  }).translate(0, 0, bevel)

export const tube = (
  points: [number, number, number][],
  radius: number,
  steps = 40,
  tension = 0.5
) =>
  new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(
      points.map((p) => new THREE.Vector3(...p)),
      false,
      "catmullrom",
      tension
    ),
    steps,
    radius,
    10
  )

/** Aufdruck: Schrift oder Grafik auf einer dünnen, durchsichtigen Fläche */
export const decal = (
  parent: THREE.Object3D,
  w: number,
  h: number,
  draw: Draw,
  at: [number, number, number],
  rotation: [number, number, number] = [0, 0, 0],
  { glow = false, density = 60 } = {}
) => {
  const map = paint(Math.round(w * density), Math.round(h * density), draw)
  const material = glow
    ? new THREE.MeshBasicMaterial({ map, transparent: true, toneMapped: false })
    : new THREE.MeshStandardMaterial({
        map,
        transparent: true,
        roughness: 0.55,
        metalness: 0.1,
      })
  material.polygonOffset = true
  material.polygonOffsetFactor = -2
  const item = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material)
  item.position.set(...at)
  item.rotation.set(...rotation)
  item.receiveShadow = !glow
  parent.add(item)
  return item
}

export const label =
  (
    text: string,
    color = "#e9efef",
    size = 0.7,
    align: CanvasTextAlign = "center",
    weight = 800
  ): Draw =>
  (ctx, w, h) => {
    ctx.fillStyle = color
    ctx.font = `${weight} ${h * size}px Inter, Helvetica, Arial, sans-serif`
    ctx.textAlign = align
    ctx.textBaseline = "middle"
    ctx.fillText(text, align === "center" ? w / 2 : 0, h * 0.54, w)
  }

/** Wortmarke, füllt die Fläche bis zum Rand aus */
export const wordmark =
  (steck = "#e9efef", platz = steck): Draw =>
  (ctx, w, h) => {
    const k = Math.min(w / WORDMARK_WIDTH, (h * 0.8) / 100)
    ctx.save()
    ctx.translate((w - WORDMARK_WIDTH * k) / 2, (h - 100 * k) / 2)
    ctx.scale(k, k)
    ctx.fillStyle = steck
    ctx.fill(new Path2D(WORDMARK_STECK), "evenodd")
    ctx.fillStyle = platz
    ctx.fill(new Path2D(WORDMARK_PLATZ), "evenodd")
    ctx.restore()
  }

/** Das Zeichen mit S, Kontakten und Kerbe */
export const sign =
  (body: string | null, contacts: string, letter = "#e9efef"): Draw =>
  (ctx, w, h) => {
    const k = (Math.min(w, h) / 64) * 0.92
    ctx.save()
    ctx.translate((w - 64 * k) / 2, (h - 64 * k) / 2)
    ctx.scale(k, k)
    if (body) {
      ctx.fillStyle = body
      ctx.fill(new Path2D(MARK_BODY))
    } else {
      ctx.strokeStyle = letter
      ctx.lineWidth = 3
      ctx.stroke(new Path2D(MARK_BODY))
    }
    ctx.fillStyle = contacts
    ctx.fill(new Path2D(MARK_CONTACTS))
    ctx.fillStyle = letter
    ctx.fill(new Path2D(MARK_S))
    ctx.restore()
  }

/** Wabenblech in passender Maschenweite */
export const perforated = (w: number, h: number, cell = 0.42) => {
  const geometry = new THREE.PlaneGeometry(w, h)
  const uv = geometry.attributes.uv
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, (uv.getX(i) * w) / cell, (uv.getY(i) * h) / (cell * 1.732))
  return geometry
}

export const tileable = (m: Materials) => {
  const map = m.mesh.alphaMap!
  map.wrapS = map.wrapT = THREE.RepeatWrapping
}

// ---------- Lüfter
const bladeGeometry = (
  inner: number,
  outer: number,
  count: number,
  depth: number
) => {
  const [nr, nc] = [10, 7]
  const span = ((Math.PI * 2) / count) * 0.92
  const position: number[] = []
  const index: number[] = []
  for (let b = 0; b < count; b++) {
    const base = position.length / 3
    const start = (b / count) * Math.PI * 2
    for (let i = 0; i <= nr; i++) {
      const t = i / nr
      const r = inner + (outer - inner) * t
      const sweep = 0.5 * t * t + 0.1 * t
      const width = span * (0.82 + 0.18 * t)
      // Vorn steil, außen flacher, dazu eine leichte Wölbung
      const pitch = depth * (0.92 - 0.3 * t)
      for (let j = 0; j <= nc; j++) {
        const s = j / nc
        const a = start + sweep + width * (s - 0.5)
        position.push(
          Math.cos(a) * r,
          Math.sin(a) * r,
          pitch * (0.5 - s) + Math.sin(s * Math.PI) * depth * 0.12
        )
      }
    }
    for (let i = 0; i < nr; i++)
      for (let j = 0; j < nc; j++) {
        const p = base + i * (nc + 1) + j
        index.push(p, p + nc + 1, p + 1, p + 1, p + nc + 1, p + nc + 2)
      }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(position, 3)
  )
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return geometry
}

export type Rotor = { item: THREE.Object3D; speed: number }

/** Läufer ohne Rahmen, dreht um die eigene z-Achse */
export const rotor = (
  m: Materials,
  radius: number,
  { blades = 9, depth = 1.5, hub = 0.36, ring = false, speed = 5 } = {}
): Rotor => {
  const item = new THREE.Group()
  const r = radius * hub
  add(
    item,
    bladeGeometry(r * 0.96, radius * (ring ? 0.965 : 0.985), blades, depth),
    m.blade
  )
  add(
    item,
    new THREE.CylinderGeometry(r, r * 1.02, depth * 0.95, 48),
    m.black,
    0,
    0,
    0,
    [Math.PI / 2, 0, 0]
  )
  add(
    item,
    new THREE.TorusGeometry(r * 0.9, 0.05, 8, 48),
    m.steel,
    0,
    0,
    depth * 0.48
  )
  add(
    item,
    new THREE.CylinderGeometry(r * 0.82, r * 0.82, 0.04, 48),
    m.anthracite,
    0,
    0,
    depth * 0.49,
    [Math.PI / 2, 0, 0]
  )
  decal(item, r * 1.3, r * 1.3, sign(null, "#d4793f"), [
    0,
    0,
    depth * 0.49 + 0.03,
  ])
  if (ring)
    add(
      item,
      new THREE.CylinderGeometry(
        radius * 0.98,
        radius * 0.98,
        depth * 0.5,
        72,
        1,
        true
      ),
      m.blade,
      0,
      0,
      0,
      [Math.PI / 2, 0, 0]
    )
  return { item, speed }
}

/** Gehäuselüfter 120 mm, saugt auf der Seite +z an */
export const fan = (m: Materials, size = 12, speed = 4.5) => {
  const group = new THREE.Group()
  const [s, r, d] = [size / 2, size * 0.475, 2.5]
  const flange = roundRect(-s, -s, size, size, 0.7) as THREE.Shape
  flange.holes.push(hole(0, 0, r))
  for (const x of [-1, 1])
    for (const y of [-1, 1])
      flange.holes.push(
        hole(x * 5.25 * (size / 12), y * 5.25 * (size / 12), 0.22)
      )
  const geometry = plate(flange, 0.42, 0.06, 28)
  add(group, geometry, m.black, 0, 0, d / 2 - 0.42)
  add(group, geometry, m.black, 0, 0, -d / 2)
  add(
    group,
    new THREE.CylinderGeometry(r + 0.12, r + 0.12, d, 64, 1, true),
    m.black,
    0,
    0,
    0,
    [Math.PI / 2, 0, 0]
  )
  // Innenseite des Kanals
  add(
    group,
    new THREE.CylinderGeometry(r, r, d, 64, 1, true),
    m.duct,
    0,
    0,
    0,
    [Math.PI / 2, 0, 0]
  )
  add(
    group,
    new THREE.TorusGeometry(r + 0.02, 0.09, 10, 96),
    m.glow,
    0,
    0,
    d / 2 - 0.02
  )
  repeat(
    group,
    box(1.5, 1.5, 0.12, 0.05),
    m.rubber,
    [-1, 1].flatMap((x) =>
      [-1, 1].flatMap((y) =>
        [-1, 1].map((z): [number, number, number] => [
          x * (s - 0.85),
          y * (s - 0.85),
          z * (d / 2 + 0.02),
        ])
      )
    )
  )
  // Streben auf der Ausblasseite
  for (let i = 0; i < 4; i++)
    add(
      group,
      box(r, 0.32, 0.28, 0.06),
      m.black,
      (Math.cos((i * Math.PI) / 2 + 0.7) * r) / 2,
      (Math.sin((i * Math.PI) / 2 + 0.7) * r) / 2,
      -d / 2 + 0.2,
      [0, 0, (i * Math.PI) / 2 + 0.7]
    )
  add(
    group,
    new THREE.CylinderGeometry(r * 0.36, r * 0.36, 0.3, 40),
    m.black,
    0,
    0,
    -d / 2 + 0.2,
    [Math.PI / 2, 0, 0]
  )
  const blades = rotor(m, r - 0.12, { depth: 1.7, speed })
  blades.item.position.z = 0.1
  group.add(blades.item)
  return { group, rotor: blades }
}

/** Einzelne Linsenkopfschraube, Spitze zeigt nach -z, Kopfauflage bei z = 0 */
export const screw = (m: Materials, r = 0.34, length = 0.7) => {
  const g = new THREE.Group()
  const up: [number, number, number] = [Math.PI / 2, 0, 0]
  add(
    g,
    new THREE.CylinderGeometry(r * 0.82, r, 0.12, 28),
    m.steel,
    0,
    0,
    0.06,
    up
  )
  add(
    g,
    new THREE.SphereGeometry(
      r * 0.84,
      24,
      8,
      0,
      Math.PI * 2,
      0,
      Math.PI / 2
    ).scale(1, 0.28, 1),
    m.steel,
    0,
    0,
    0.12,
    up
  )
  add(
    g,
    new THREE.CylinderGeometry(r * 0.42, r * 0.42, length, 16),
    m.steel,
    0,
    0,
    -length / 2,
    up
  )
  repeat(
    g,
    new THREE.TorusGeometry(r * 0.44, r * 0.07, 6, 18),
    m.steel,
    Array.from(
      { length: Math.round(length / 0.09) },
      (_, i): [number, number, number] => [0, 0, -0.06 - i * 0.09]
    )
  )
  add(g, box(r * 1.05, r * 0.24, 0.06, 0), m.rubber, 0, 0, 0.12 + r * 0.2)
  add(g, box(r * 0.24, r * 1.05, 0.06, 0), m.rubber, 0, 0, 0.12 + r * 0.2)
  return g
}

export const screwHeads = (
  parent: THREE.Object3D,
  m: Materials,
  spots: [number, number, number][],
  rotation: [number, number, number] = [0, 0, 0],
  r = 0.32
) => {
  const turn = new THREE.Euler(...rotation)
  repeat(
    parent,
    new THREE.CylinderGeometry(r, r * 1.08, 0.16, 24).rotateX(Math.PI / 2),
    m.steel,
    spots,
    rotation
  )
  const up = new THREE.Vector3(0, 0, 0.075).applyEuler(turn)
  const cross = spots.map(([x, y, z]): [number, number, number] => [
    x + up.x,
    y + up.y,
    z + up.z,
  ])
  repeat(parent, box(r * 1.1, r * 0.24, 0.04, 0), m.rubber, cross, rotation)
  repeat(parent, box(r * 0.24, r * 1.1, 0.04, 0), m.rubber, cross, rotation)
}

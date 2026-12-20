import * as THREE from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"

import {
  MARK_BODY,
  MARK_CONTACTS,
  MARK_S,
  WORDMARK_PLATZ,
  WORDMARK_STECK,
  WORDMARK_WIDTH,
} from "@/components/Brand/paths"

import { haloMaterial } from "./rgb"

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

/** Verlauf über den Radius: u = 0 innen, u = 1 außen */
const radial = (stops: [at: number, light: number][]) => {
  const map = paint(
    128,
    4,
    (ctx, w, h) => {
      const fade = ctx.createLinearGradient(0, 0, w, 0)
      for (const [at, light] of stops) {
        const v = Math.round(light * 255)
        fade.addColorStop(at, `rgb(${v},${v},${v})`)
      }
      ctx.fillStyle = fade
      ctx.fillRect(0, 0, w, h)
    },
    false
  )
  return map
}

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
    paste: std({ color: "#5c666c", roughness: 0.4, metalness: 0.1 }),
    rubber: std({ color: "#090b0c", roughness: 0.95 }),
    /** Innenseite des Lüfterkanals */
    duct: std({ color: "#0b0e0f", roughness: 0.5, side: THREE.BackSide }),
    /** Schwarz lackierte Lamellen im Radiator */
    coil: std({ color: "#20272a", roughness: 0.6, metalness: 0.5 }),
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
    blue: std({ color: "#1f62c4", roughness: 0.45 }),
    red: std({ color: "#c4362b", roughness: 0.45 }),
    green: std({ color: "#63b84a", roughness: 0.45 }),
    pink: std({ color: "#e58fa6", roughness: 0.45 }),
    /** Lötzinn und blanke Pads */
    tin: std({ color: "#c3c9cb", roughness: 0.3, metalness: 0.9 }),
    /** Leiterplatte, Farbe der Bahnen steckt in den Formen selbst */
    pcb: std({ color: "#081416", roughness: 0.5, metalness: 0.05 }),
    trace: new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.42,
      metalness: 0.2,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    }),
    ceramic: std({ color: "#a88a63", roughness: 0.6 }),
    resin: std({ color: "#20262a", roughness: 0.32, metalness: 0.05 }),
    white: std({ color: "#e9edee", roughness: 0.5, metalness: 0.05 }),
    /** Leuchtende Streifen und Ringe */
    glow: std({
      color: "#0b2b2b",
      emissive: "#35e0c8",
      emissiveIntensity: 1.15,
      roughness: 0.4,
    }),
    /** Lichtsaum um den Ring: weicher Schein, der aus dem Ring tritt */
    halo: haloMaterial(null),
    /** Dunkle Lüfterblätter ohne Licht, etwa an Grafikkarte und Netzteil */
    vane: std({
      color: "#171c1f",
      roughness: 0.42,
      metalness: 0.1,
      side: THREE.DoubleSide,
    }),
    /**
     * Milchige Blätter beleuchteter Lüfter. Sie leuchten nicht selbst, sondern
     * fangen das Licht des Rings ein: außen hell, zur Nabe hin dunkel.
     */
    blade: new THREE.MeshPhysicalMaterial({
      color: "#20272a",
      emissive: "#35e0c8",
      emissiveIntensity: 0.42,
      emissiveMap: radial([
        [0, 0],
        [0.45, 0.04],
        [0.75, 0.2],
        [0.92, 0.55],
        [1, 1],
      ]),
      roughness: 0.34,
      metalness: 0.05,
      clearcoat: 0.5,
      side: THREE.DoubleSide,
    }),
    /** Blätter mit eigenem Licht: aus der Nabe heraus hell, außen schwächer */
    bladeGlow: new THREE.MeshPhysicalMaterial({
      color: "#3a4447",
      emissive: "#35e0c8",
      emissiveIntensity: 1.1,
      emissiveMap: radial([
        [0, 1],
        [0.3, 0.95],
        [0.6, 0.62],
        [0.85, 0.4],
        [1, 0.3],
      ]),
      roughness: 0.4,
      metalness: 0,
      transmission: 0,
      transparent: true,
      opacity: 0.94,
      side: THREE.DoubleSide,
    }),
    /** Dunkles Spiegelglas vor Unendlichkeitslüftern */
    mirror: std({ color: "#06090a", roughness: 0.06, metalness: 0.9 }),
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

/** Helligkeit der Beleuchtung: 0 aus, 1 an. `dark` verstärkt sie im Dunkeln */
export const setGlow = (m: Materials, power: number, dark = 0) => {
  m.glow.emissiveIntensity = (1.35 + dark * 0.75) * power
  m.blade.emissiveIntensity = (0.42 + dark * 0.5) * power
  m.bladeGlow.emissiveIntensity = (1.1 + dark * 0.6) * power
  m.halo.uniforms.haloPower.value = (0.32 + dark * 0.45) * power
  m.halo.visible = m.halo.uniforms.haloPower.value > 0.01
}

export const applyTheme = (m: Materials, { light, glow }: Theme) => {
  for (const key of ["shell", "mesh"] as const)
    m[key].color.set(light ? "#dde2e2" : "#15191b")
  m.inner.color.set(light ? "#aeb8b8" : "#101416")
  for (const key of ["shell", "inner", "mesh"] as const)
    m[key].metalness = light ? 0.05 : 0.35
  m.glow.emissive.set(glow ?? "#000000")
  m.glow.color.set(glow ? "#0b2b2b" : "#8f9a9c")
  m.blade.emissive.set(glow ?? "#000000")
  m.bladeGlow.emissive.set(glow ?? "#000000")
  m.halo.uniforms.rgbColor.value.set(glow ?? "#000000")
}

// ---------- Formen
export const box = (w: number, h: number, d: number, r = 0.08) =>
  r > 0
    ? new RoundedBoxGeometry(
        w,
        h,
        d,
        // Kleine Kanten brauchen nur eine Fase
        r > 0.1 ? 2 : 1,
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
    bevelSegments: bevel > 0.07 ? 2 : 1,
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

/**
 * Fasst ruhende Teile mit gleicher Oberfläche zu einem Netz zusammen. So darf
 * ein Bauteil aus Hunderten Einzelformen bestehen und bleibt schnell. Was in
 * `keep` steht, bewegt sich selbst und bleibt eigenständig.
 */
export const compact = <T extends THREE.Object3D>(
  root: T,
  keep: THREE.Object3D[] = []
): T => {
  root.updateMatrixWorld(true)
  const inverse = root.matrixWorld.clone().invert()
  const groups = new Map<THREE.Material, THREE.Mesh[]>()
  const visit = (item: THREE.Object3D) => {
    if (keep.includes(item)) return
    if (
      item instanceof THREE.Mesh &&
      !(item instanceof THREE.InstancedMesh) &&
      !Array.isArray(item.material) &&
      item.castShadow
    ) {
      const list = groups.get(item.material) ?? []
      list.push(item)
      groups.set(item.material, list)
    }
    item.children.forEach(visit)
  }
  visit(root)
  for (const [material, items] of groups) {
    if (items.length < 2) continue
    const parts = items.map((item) => {
      const flat = item.geometry.index
        ? item.geometry.toNonIndexed()
        : item.geometry.clone()
      for (const name of Object.keys(flat.attributes))
        if (!["position", "normal", "uv"].includes(name))
          flat.deleteAttribute(name)
      flat.clearGroups()
      if (!flat.attributes.uv)
        flat.setAttribute(
          "uv",
          new THREE.BufferAttribute(
            new Float32Array(flat.attributes.position.count * 2),
            2
          )
        )
      return flat.applyMatrix4(
        new THREE.Matrix4().multiplyMatrices(inverse, item.matrixWorld)
      )
    })
    const merged = mergeGeometries(parts)
    if (!merged) continue
    items.forEach((item) => {
      item.removeFromParent()
      // Kinder eines zusammengefassten Netzes gibt es in diesem Baukasten nicht
      item.geometry.dispose()
    })
    parts.forEach((part) => part.dispose())
    add(root, merged, material)
  }
  return root
}

/** Gestreckte Form aus x-y so kippen, dass ihre Tiefe entlang x läuft */
export const ALONG_X = new THREE.Matrix4().makeBasis(
  new THREE.Vector3(0, 1, 0),
  new THREE.Vector3(0, 0, 1),
  new THREE.Vector3(1, 0, 0)
)

export type Line = {
  points: [number, number][]
  width: number
  color: string
  z?: number
}

/** Flache Bänder als echte Formen: Leiterbahnen bleiben aus jeder Nähe scharf */
export const ribbons = (lines: Line[]) => {
  const position: number[] = []
  const colors: number[] = []
  const tint = new THREE.Color()
  for (const { points, width, color, z = 0 } of lines) {
    tint.set(color)
    for (let i = 1; i < points.length; i++) {
      const [[x0, y0], [x1, y1]] = [points[i - 1], points[i]]
      const len = Math.hypot(x1 - x0, y1 - y0) || 1
      const [dx, dy] = [(x1 - x0) / len, (y1 - y0) / len]
      const h = width / 2
      const over = Math.min(h * 0.42, 0.03)
      // Etwas überstehen lassen, damit Knicke geschlossen sind
      const [ax, ay] = [x0 - dx * over, y0 - dy * over]
      const [bx, by] = [x1 + dx * over, y1 + dy * over]
      const [nx, ny] = [-dy * h, dx * h]
      position.push(
        ax - nx,
        ay - ny,
        z,
        bx - nx,
        by - ny,
        z,
        bx + nx,
        by + ny,
        z
      )
      position.push(
        ax - nx,
        ay - ny,
        z,
        bx + nx,
        by + ny,
        z,
        ax + nx,
        ay + ny,
        z
      )
      for (let k = 0; k < 6; k++) colors.push(tint.r, tint.g, tint.b)
    }
  }
  const geometry = new THREE.BufferGeometry()
  const normal = position.map((_, i) => (i % 3 === 2 ? 1 : 0))
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(position, 3)
  )
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3))
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3))
  return geometry
}

type Print = {
  draw: Draw
  x: number
  y: number
  w: number
  h: number
  turn: number
}

/** Sammelt Beschriftungen und legt sie hoch aufgelöst in eine Textur */
export const createPrint = (density = 230, color = "#c4cfd1") => {
  const items: Print[] = []
  const measure = document.createElement("canvas").getContext("2d")!
  return {
    text: (
      text: string,
      x: number,
      y: number,
      h = 0.26,
      { align = "left", turn = 0, weight = 700, tint = color } = {}
    ) => {
      const font = (size: number) =>
        `${weight} ${size}px Inter, Helvetica, Arial, sans-serif`
      measure.font = font(100)
      const w = (measure.measureText(text).width / 100) * h * 0.92 + h * 0.2
      const shift = align === "left" ? w / 2 : 0
      items.push({
        draw: (ctx, cw, ch) => {
          ctx.fillStyle = tint
          ctx.font = font(ch * 0.736)
          ctx.textBaseline = "middle"
          ctx.textAlign = "center"
          ctx.fillText(text, cw / 2, ch * 0.54)
        },
        x: x + Math.cos(turn) * shift,
        y: y + Math.sin(turn) * shift,
        w,
        h: h * 1.25,
        turn,
      })
    },
    draw: (draw: Draw, x: number, y: number, w: number, h: number, turn = 0) =>
      items.push({ draw, x, y, w, h, turn }),
    build: (parent: THREE.Object3D, z: number) => {
      const width = 2048
      let [cx, cy, row] = [0, 0, 0]
      const cells = [...items]
        .sort((a, b) => b.h - a.h)
        .map((item) => {
          const [w, h] = [
            Math.min(width, Math.ceil(item.w * density)),
            Math.ceil(item.h * density),
          ]
          if (cx + w > width) [cx, cy, row] = [0, cy + row + 4, 0]
          const cell = { item, cx, cy, w, h }
          cx += w + 4
          row = Math.max(row, h)
          return cell
        })
      const height = cy + row
      const position: number[] = []
      const uv: number[] = []
      const map = paint(width, height, (ctx) => {
        for (const { item, cx: x, cy: y, w, h } of cells) {
          ctx.save()
          ctx.beginPath()
          ctx.rect(x, y, w, h)
          ctx.clip()
          ctx.translate(x, y)
          item.draw(ctx, w, h)
          ctx.restore()
          const [c, s] = [Math.cos(item.turn), Math.sin(item.turn)]
          const at = (u: number, v: number) => {
            position.push(
              item.x + c * u * item.w - s * v * item.h,
              item.y + s * u * item.w + c * v * item.h,
              z
            )
            uv.push(
              (x + (u + 0.5) * w) / width,
              1 - (y + (0.5 - v) * h) / height
            )
          }
          ;(at(-0.5, -0.5), at(0.5, -0.5), at(0.5, 0.5))
          ;(at(-0.5, -0.5), at(0.5, 0.5), at(-0.5, 0.5))
        }
      })
      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(position, 3)
      )
      geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
      geometry.computeVertexNormals()
      const item = new THREE.Mesh(
        geometry,
        new THREE.MeshStandardMaterial({
          map,
          transparent: true,
          roughness: 0.6,
          polygonOffset: true,
          polygonOffsetFactor: -3,
        })
      )
      item.receiveShadow = true
      parent.add(item)
      return item
    },
  }
}

/** Aufdruck: Schrift oder Grafik auf einer dünnen, durchsichtigen Fläche */
export const decal = (
  parent: THREE.Object3D,
  w: number,
  h: number,
  draw: Draw,
  at: [number, number, number],
  rotation: [number, number, number] = [0, 0, 0],
  { glow = false, density = 130 } = {}
) => {
  // Große Flächen begrenzen, kleine bleiben auch in Nahaufnahme scharf
  const px = Math.min(density, 2048 / Math.max(w, h))
  const map = paint(Math.round(w * px), Math.round(h * px), draw)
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

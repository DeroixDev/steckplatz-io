import * as THREE from "three"

import {
  add,
  box,
  compact,
  decal,
  hole,
  label,
  type Materials,
  plate,
  repeat,
  roundRect,
  sign,
  tube,
  wordmark,
} from "./kit"

type P3 = [number, number, number]
const UP: P3 = [Math.PI / 2, 0, 0]

export type Rotor = { item: THREE.Object3D; speed: number }

type BladeOptions = {
  count: number
  /** Axiale Tiefe der Blätter */
  depth: number
  /** Drehsinn von der Ansaugseite gesehen, 1 gegen den Uhrzeiger */
  hand: 1 | -1
}

/**
 * Lüfterblätter mit Profil. Die Luft kommt von +z und geht nach -z. Dafür
 * liegt die Vorderkante (in Drehrichtung vorn) auf der Ansaugseite, das Blatt
 * wird zur Hinterkante hin steiler und ist zur Ausblasseite hohl. Innen steht
 * es steiler als außen, weil die Spitze schneller durch die Luft läuft.
 */
const bladeGeometry = (
  inner: number,
  outer: number,
  { count, depth, hand }: BladeOptions
) => {
  const [nr, nc] = [11, 8]
  const position: number[] = []
  const uv: number[] = []
  const index: number[] = []
  const at = new THREE.Vector3()
  const [ru, sv, normal] = [0, 1, 2].map(() => new THREE.Vector3())

  const middle = (b: number, t: number, s: number, out: THREE.Vector3) => {
    const r = inner + (outer - inner) * t
    const step = (Math.PI * 2) / count
    const width = step * (0.9 + 0.12 * Math.sin(t * Math.PI * 0.9))
    const stagger = THREE.MathUtils.degToRad(50 - 25 * Math.sqrt(t))
    const tall = Math.min(depth, r * width * Math.tan(stagger))
    // Sichelform: erst leicht nach hinten, zur Spitze wieder nach vorn
    const sweep = -0.22 * Math.sin(t * Math.PI * 0.75) + 0.3 * t * t
    const a = b * step + hand * (width * (0.5 - s) + sweep)
    return out.set(
      Math.cos(a) * r,
      Math.sin(a) * r,
      tall * (0.5 - (0.62 * s + 0.38 * s * s))
    )
  }

  for (let b = 0; b < count; b++) {
    const base = position.length / 3
    for (const side of [1, -1])
      for (let i = 0; i <= nr; i++)
        for (let j = 0; j <= nc; j++) {
          const [t, s] = [i / nr, j / nc]
          middle(b, t, s, at)
          middle(b, Math.min(1, t + 0.02), s, ru).sub(
            middle(b, Math.max(0, t - 0.02), s, normal)
          )
          middle(b, t, Math.min(1, s + 0.02), sv).sub(
            middle(b, t, Math.max(0, s - 0.02), normal)
          )
          normal.crossVectors(ru, sv).normalize()
          if (normal.z < 0) normal.negate()
          const thick =
            (0.025 + 0.1 * Math.sin(Math.PI * Math.pow(s, 0.7))) *
            (1.25 - 0.5 * t)
          at.addScaledVector(normal, (side * thick) / 2)
          position.push(at.x, at.y, at.z)
          uv.push(t, s)
        }
    const size = (nr + 1) * (nc + 1)
    const quad = (
      a: number,
      b_: number,
      c: number,
      d: number,
      flip: boolean
    ) =>
      flip ? index.push(a, c, b_, b_, c, d) : index.push(a, b_, c, b_, d, c)
    for (const [k, side] of [1, -1].entries())
      for (let i = 0; i < nr; i++)
        for (let j = 0; j < nc; j++) {
          const p = base + k * size + i * (nc + 1) + j
          quad(p, p + nc + 1, p + 1, p + nc + 2, side * hand > 0)
        }
    // Kanten schließen: Spitze, Vorder- und Hinterkante
    for (let j = 0; j < nc; j++) {
      const p = base + nr * (nc + 1) + j
      quad(p, p + size, p + 1, p + size + 1, hand < 0)
    }
    for (let i = 0; i < nr; i++)
      for (const j of [0, nc]) {
        const p = base + i * (nc + 1) + j
        quad(p, p + size, p + nc + 1, p + size + nc + 1, j > 0 !== hand < 0)
      }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(position, 3)
  )
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return geometry
}

/** Läufer ohne Rahmen, dreht um die eigene z-Achse und saugt von +z an */
export const rotor = (
  m: Materials,
  radius: number,
  {
    blades = 9,
    depth = 1.6,
    hub = 0.35,
    ring = false,
    speed = 5,
    cap = true,
    /** Beleuchteter Lüfter: milchige Blätter statt schwarzer */
    lit = false,
    /** Blätter, die selbst leuchten: LEDs in der Nabe strahlen hinein */
    shine = false,
    /** Schlichte graue Nabe statt Kupferring */
    grey = false,
  } = {}
): Rotor => {
  const item = new THREE.Group()
  const r = radius * hub
  add(
    item,
    bladeGeometry(r * 0.97, radius * (ring ? 0.972 : 0.985), {
      count: blades,
      depth,
      hand: speed < 0 ? -1 : 1,
    }),
    shine ? m.bladeGlow : lit ? m.blade : m.vane
  )
  // Nabe mit gerundeter Kante zur Ansaugseite
  const d = depth * 0.5
  const profile = [
    [0.01, d],
    [r * 0.82, d],
    [r * 0.95, d - 0.06],
    [r, d - 0.2],
    [r, -d],
    [r * 0.93, -d],
    [r * 0.93, d - 0.3],
  ].map(([x, y]) => new THREE.Vector2(x, y))
  add(item, new THREE.LatheGeometry(profile, 56), m.black, 0, 0, 0, UP)
  if (cap) {
    add(
      item,
      new THREE.CylinderGeometry(r * 0.78, r * 0.78, 0.04, 56),
      m.anthracite,
      0,
      0,
      d + 0.015,
      UP
    )
    add(
      item,
      new THREE.TorusGeometry(r * 0.79, 0.025, 8, 56),
      grey ? m.black : m.copper,
      0,
      0,
      d + 0.02
    )
    decal(
      item,
      r * 1.2,
      r * 1.2,
      grey ? sign(null, "#5f6a6d", "#8b9597") : sign(null, "#d4793f"),
      [0, 0, d + 0.045],
      [0, 0, 0],
      {
        density: 220,
      }
    )
  }
  if (ring)
    add(
      item,
      new THREE.LatheGeometry(
        [
          [radius * 0.965, depth * 0.34],
          [radius * 0.995, depth * 0.3],
          [radius * 0.995, -depth * 0.3],
          [radius * 0.965, -depth * 0.34],
          [radius * 0.965, depth * 0.34],
        ].map(([x, y]) => new THREE.Vector2(x, y)),
        84
      ),
      m.vane,
      0,
      0,
      0,
      UP
    )
  compact(item)
  return { item, speed }
}

/** Pfeil für den Aufdruck am Rahmen */
const arrow = (
  ctx: CanvasRenderingContext2D,
  x0: number,
  x1: number,
  y: number,
  k: number
) => {
  ctx.fillRect(Math.min(x0, x1), y - k * 0.09, Math.abs(x1 - x0), k * 0.18)
  const d = Math.sign(x1 - x0)
  ctx.beginPath()
  ctx.moveTo(x1 + d * k * 0.5, y)
  ctx.lineTo(x1 - d * k * 0.05, y - k * 0.36)
  ctx.lineTo(x1 - d * k * 0.05, y + k * 0.36)
  ctx.fill()
}

/**
 * 120-mm-Lüfter, 25 mm tief. Er saugt auf der offenen Seite (+z) an und bläst
 * auf der Seite mit den Streben (-z) aus. Ob er schiebt oder zieht, hängt nur
 * davon ab, welche Seite zum Kühler zeigt.
 */
/**
 * Lüfterarten: schlicht ohne Licht, Leuchtring im Rahmen, leuchtende Blätter
 * mit Licht aus der Nabe, Unendlichkeitsspiegel mit Ringen, die in die Tiefe
 * zu laufen scheinen.
 */
export type FanKind = "schlicht" | "ring" | "blatt" | "spiegel"

export const fan = (
  m: Materials,
  size = 12,
  speed = 4.5,
  /** Einfacher Lüfter ohne Licht, mit weniger Blättern und ohne Gummiecken */
  {
    plain = false,
    kind = plain ? "schlicht" : "ring",
  }: {
    plain?: boolean
    kind?: FanKind
  } = {}
) => {
  plain = kind === "schlicht"
  const group = new THREE.Group()
  // Für die Lichtzonen: alles darin gehört zu einem Lüfter
  group.userData.fan = true
  const [s, d] = [size / 2, 2.5]
  const throat = size * 0.468
  const halos = new THREE.Group()
  const spots: [number, number][] = [-1, 1].flatMap((x) =>
    [-1, 1].map((y): [number, number] => [
      x * 5.25 * (size / 12),
      y * 5.25 * (size / 12),
    ])
  )
  const flange = (r: number) => {
    const shape = roundRect(-s, -s, size, size, 0.75) as THREE.Shape
    shape.holes.push(hole(0, 0, r))
    for (const [x, y] of spots) shape.holes.push(hole(x, y, 0.22))
    return plate(shape, 0.4, 0.05, 20)
  }
  add(group, flange(throat + 0.2), m.black, 0, 0, d / 2 - 0.4)
  add(group, flange(throat + 0.12), m.black, 0, 0, -d / 2)
  // Kanal: vorn weit geöffnet, in der Mitte eng, hinten leicht erweitert
  const duct = [
    [throat + 0.26, d / 2 - 0.02],
    [throat + 0.1, d / 2 - 0.2],
    [throat, d / 2 - 0.62],
    [throat, -d / 2 + 0.6],
    [throat + 0.14, -d / 2 + 0.02],
    [throat + 0.28, -d / 2 + 0.02],
    [throat + 0.16, -d / 2 + 0.7],
    [throat + 0.16, d / 2 - 0.7],
    [throat + 0.3, d / 2 - 0.02],
    [throat + 0.26, d / 2 - 0.02],
  ].map(([x, y]) => new THREE.Vector2(x, y))
  add(group, new THREE.LatheGeometry(duct, 72), m.black, 0, 0, 0, UP)
  // Das leuchtet: je ein milchiger Ring auf beiden Seiten, in den Rahmen
  // eingelassen. Sein Licht streift die Blattspitzen, die Nabe bleibt dunkel.
  const rings = [
    [1, throat + 0.08, 0.34],
    [-1, throat + 0.16, 0.22],
  ] as const
  const lit = kind === "ring" ? rings : kind === "spiegel" ? rings.slice(1) : []
  for (const [side, r, w] of lit) {
    const band = [
      [r, -0.1],
      [r, 0.03],
      [r + 0.05, 0.07],
      [r + w - 0.05, 0.07],
      [r + w, 0.03],
      [r + w, -0.1],
    ].map(([x, y]) => new THREE.Vector2(x, side * y))
    if (side < 0) band.reverse()
    add(
      group,
      new THREE.LatheGeometry(band, 96),
      m.glow,
      0,
      0,
      side * (d / 2),
      UP
    )
    // Lichtsaum: ein Schlauch um den Ring, hell wo er zur Kamera zeigt.
    // So scheint Licht aus dem Ring zu treten, ohne Scheibe davor.
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(r + w / 2, w * 0.5 + 0.32, 10, 96),
      m.halo
    )
    halo.position.z = side * (d / 2 + 0.02)
    halos.add(halo)
  }
  if (kind === "spiegel") {
    // Dunkler Spiegel vor dem Rahmen, darin Ringe, die nach innen dunkler
    // werden. `rgbFade` dämpft jeden Ring, die Farbe kommt aus der Zone.
    const outer = s - 0.45
    const inner = throat + 0.32
    const glass = new THREE.Shape()
    glass.absarc(0, 0, outer, 0, Math.PI * 2, false)
    glass.holes.push(hole(0, 0, inner))
    add(group, plate(glass, 0.06, 0, 72), m.mirror, 0, 0, d / 2 + 0.01)
    const count = 6
    for (let i = 0; i < count; i++) {
      const k = i / (count - 1)
      const r = outer - 0.25 - k * (outer - inner - 0.5)
      const ring = new THREE.TorusGeometry(r, 0.07, 6, 96)
      const fade = new Float32Array(ring.attributes.position.count).fill(
        Math.min(0.92, k * 0.95)
      )
      ring.setAttribute("rgbFade", new THREE.BufferAttribute(fade, 1))
      add(group, ring, m.glow, 0, 0, d / 2 + 0.08)
    }
  }
  // Schraubdome und Gummiecken gegen Vibration
  for (const [x, y] of spots) {
    const dome = new THREE.Shape().absarc(0, 0, 0.5, 0, Math.PI * 2, false)
    dome.holes.push(hole(0, 0, 0.22))
    add(
      group,
      plate(dome as THREE.Shape, d - 0.6, 0, 8),
      m.black,
      x,
      y,
      -d / 2 + 0.3
    )
    if (plain) continue
    const pad = roundRect(-0.68, -0.68, 1.36, 1.36, 0.3) as THREE.Shape
    pad.holes.push(hole(0, 0, 0.34))
    for (const z of [d / 2 - 0.02, -d / 2 - 0.1])
      add(group, plate(pad, 0.12, 0.03, 6), m.rubber, x, y, z)
  }
  // Motorträger auf der Ausblasseite, Streben gegen die Drehrichtung geneigt
  const hubR = throat * 0.36
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.62
    const tilt = -0.32
    const [x0, y0] = [Math.cos(a) * hubR * 0.9, Math.sin(a) * hubR * 0.9]
    const [x1, y1] = [
      Math.cos(a + tilt) * (throat + 0.1),
      Math.sin(a + tilt) * (throat + 0.1),
    ]
    const len = Math.hypot(x1 - x0, y1 - y0)
    const turn = Math.atan2(y1 - y0, x1 - x0)
    add(
      group,
      box(len, i ? 0.22 : 0.62, 0.42, 0.07),
      m.black,
      (x0 + x1) / 2,
      (y0 + y1) / 2,
      -d / 2 + 0.23,
      [0, 0, turn]
    )
    if (!i)
      for (let k = 0; k < 4; k++)
        add(
          group,
          new THREE.CylinderGeometry(0.06, 0.06, len, 10),
          k === 1 ? m.cableAccent : m.cable,
          (x0 + x1) / 2 - Math.sin(turn) * (k - 1.5) * 0.13,
          (y0 + y1) / 2 + Math.cos(turn) * (k - 1.5) * 0.13,
          -d / 2 - 0.01,
          [0, 0, turn + Math.PI / 2]
        )
  }
  add(
    group,
    new THREE.CylinderGeometry(hubR, hubR * 1.02, 0.42, 56),
    m.black,
    0,
    0,
    -d / 2 + 0.23,
    UP
  )
  // Typenschild sitzt wie beim Original auf der Ausblasseite
  decal(
    group,
    hubR * 1.7,
    hubR * 1.7,
    (ctx, w, h) => {
      ctx.fillStyle = "#e3e8e8"
      ctx.beginPath()
      ctx.arc(w / 2, h / 2, w / 2, 0, 7)
      ctx.fill()
      ctx.save()
      ctx.translate(w * 0.14, h * 0.3)
      wordmark("#14302f", "#0f6c64")(ctx, w * 0.72, h * 0.12)
      ctx.restore()
      ctx.fillStyle = "#26393a"
      ctx.textAlign = "center"
      ctx.font = `700 ${h * 0.085}px Inter, Helvetica, Arial, sans-serif`
      ctx.fillText("SP-F120 PWM", w / 2, h * 0.56)
      ctx.font = `500 ${h * 0.065}px Inter, Helvetica, Arial, sans-serif`
      ctx.fillText("12 V DC   0,18 A", w / 2, h * 0.67)
      ctx.fillText("500 bis 1800 U/min", w / 2, h * 0.77)
    },
    [0, 0, -d / 2 - 0.005],
    [0, Math.PI, 0],
    { density: 200 }
  )
  // Pfeile am Rahmen: Drehrichtung und Luftstrom
  for (const side of [1, -1]) {
    add(group, box(3.4, 0.14, d - 0.7, 0.04), m.black, 0, side * (s - 0.12), 0)
    decal(
      group,
      3.1,
      1.5,
      (ctx, w, h) => {
        ctx.fillStyle = "#9fb0b2"
        const k = h * 0.42
        ctx.font = `700 ${h * 0.19}px Inter, Helvetica, Arial, sans-serif`
        ctx.textBaseline = "middle"
        ctx.fillText("LUFT", w * 0.5, h * 0.5)
        ctx.save()
        ctx.translate(w * 0.28, h / 2)
        ctx.rotate(Math.PI / 2)
        arrow(ctx, -h * 0.3, h * 0.18, 0, k)
        ctx.restore()
      },
      [0, side * (s - 0.045), 0],
      [side > 0 ? -Math.PI / 2 : Math.PI / 2, 0, side > 0 ? Math.PI : 0],
      { density: 180 }
    )
  }
  if (kind === "blatt") {
    // Leuchtring um die Nabe auf der Ansaugseite
    add(
      group,
      new THREE.TorusGeometry(throat * 0.36, 0.09, 8, 72),
      m.glow,
      0,
      0,
      0.95
    )
  }
  const blades = rotor(m, throat - 0.07, {
    blades: plain ? 7 : 9,
    shine: kind === "blatt",
    depth: plain ? 1.55 : 1.75,
    hub: plain ? 0.4 : 0.35,
    speed,
    lit: !plain,
    grey: plain,
  })
  blades.item.position.z = 0.24
  group.add(blades.item)
  compact(group, [blades.item])
  group.add(halos)
  return { group, rotor: blades }
}

/** Beschriftung für Kühlerlüfter, damit schieben und ziehen erkennbar ist */
export const fanTag = (
  parent: THREE.Object3D,
  text: string,
  at: P3,
  rotation: P3
) =>
  decal(parent, 2.6, 0.55, label(text, "#e08a52", 0.8), at, rotation, {
    density: 200,
  })

/** Lüfterkabel vom Rahmen zum Stecker, für Nahaufnahmen */
export const leadOf = (m: Materials, points: P3[]) => {
  const g = new THREE.Group()
  for (let k = 0; k < 4; k++)
    add(
      g,
      tube(
        points.map(([x, y, z]): P3 => [x + (k - 1.5) * 0.14, y, z]),
        0.065,
        40
      ),
      k === 1 ? m.cableAccent : m.cable
    )
  return g
}

export { repeat }

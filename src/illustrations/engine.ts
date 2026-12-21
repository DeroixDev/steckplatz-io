/**
 * Kleine 3D-Engine für Linien-Illustrationen als SVG.
 *
 * Alles ist in Zentimetern modelliert. Achsen: x nach rechts, y zum Betrachter
 * (in der Draufsicht nach unten), z nach oben. Die Kamera ist orthografisch und
 * frei dreh- und neigbar, verdeckte Flächen löst eine exakte Sortierung über
 * Trennebenen auf. Dadurch lässt sich jedes Modell aus jedem Winkel zeigen.
 */
import {
  MARK_BODY,
  MARK_CONTACTS,
  MARK_S,
  WORDMARK_PLATZ,
  WORDMARK_STECK,
  WORDMARK_WIDTH,
} from "../components/Brand/paths"

export type V = [x: number, y: number, z: number]
export type V2 = [number, number]
export type Plane = "+x" | "-x" | "+y" | "-y" | "+z" | "-z"

export type Style = {
  stroke?: string
  sw?: number
  o?: number
  dash?: string
}

export type Decal = { n: V } & (
  | ({ t: "poly"; pts: V[]; fill: string; open?: boolean } & Style)
  | ({ t: "disc"; c: V; a: V; b: V; fill: string } & Style)
  | {
      t: "text"
      at: V
      u: V
      up: V
      size: number
      text: string
      fill: string
      /** Linksbündig statt mittig */
      start?: boolean
      /** Pfaddaten statt Schrift, 100 Einheiten hoch, `at` ist die Mitte */
      glyph?: { d: string[]; fills: string[]; w: number }
    }
)

export type Face = {
  pts: V[]
  n: V
  fill: string
  /** Farbe unverändert übernehmen statt nach Licht abzudunkeln */
  raw?: boolean
  decals: Decal[]
}

export type Solid = {
  faces: Face[]
  /** Runde Körper: nur Silhouette statt jeder Kante zeichnen */
  smooth?: boolean
  layer?: number
  style?: Style
  /** Kabel: Linie im Raum statt Körper */
  wire?: { pts: V[]; color: string; width: number }
}

export type Model = Solid[]

export const INK = "#0c3f3f"

// ---------- Farben
const channel = (hex: string, i: number) =>
  parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16)

export const mix = (hex: string, to: string, share: number) =>
  hex.startsWith("#")
    ? "#" +
      [0, 1, 2]
        .map((i) =>
          Math.round(channel(hex, i) * (1 - share) + channel(to, i) * share)
            .toString(16)
            .padStart(2, "0")
        )
        .join("")
    : hex

export const light = (hex: string, share = 0.35) => mix(hex, "#ffffff", share)
export const dark = (hex: string, share = 0.22) => mix(hex, "#0a3a44", share)

// ---------- Paletten
/**
 * Eine Palette übersetzt die Farben der Modelle beim Zeichnen. Die Modelle
 * kennen nur ihre hellen Farben, die dunkle Fassung entsteht hier, so bleibt
 * jedes Bild in beiden Designs aus derselben Szene gezeichnet.
 */
export type Palette = {
  /** Flächen, Schrift und farbige Linien */
  fill: (hex: string) => string
  /** Konturen, die im Modell in INK stehen, abhängig von der Fläche darin */
  ink: (fill?: string) => string
  /** Kranz um Hinweise, trennt sie vom Bild darunter */
  halo: string
  /** Farbe der Nummern und Pfeile */
  accent: string
  /** Flächen durchscheinender Körper wie Glas, nach `fill` angewandt */
  veil: (hex: string) => string
  /** Grundfläche und Raster hinter dem Modell */
  floor: (hex: string) => string
  grid: (hex: string) => string
}

const same = (hex: string) => hex

export const HELL: Palette = {
  fill: same,
  ink: () => INK,
  halo: "#fff",
  accent: "#e8753a",
  veil: same,
  floor: same,
  grid: same,
}

// OKLab, damit Helligkeit und Buntheit getrennt und gleichmäßig wirken
type Lab = [l: number, a: number, b: number]

const toLinear = (c: number) =>
  c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
const toGamma = (c: number) =>
  c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055

const toLab = (hex: string): Lab => {
  const [r, g, b] = [0, 1, 2].map((i) => toLinear(channel(hex, i) / 255))
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ]
}

const fromLab = ([L, A, B]: Lab) => {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
  return (
    "#" +
    rgb
      .map((c) =>
        Math.round(Math.min(1, Math.max(0, toGamma(c))) * 255)
          .toString(16)
          .padStart(2, "0")
      )
      .join("")
  )
}

/** Helligkeit und Buntheit neu setzen, der Farbton bleibt */
const relight = (
  hex: string,
  f: (l: number, chroma: number, hue: number) => [number, number]
) => {
  if (!hex.startsWith("#")) return hex
  const [l, a, b] = toLab(hex)
  const chroma = Math.hypot(a, b)
  const hue = (Math.atan2(b, a) * 180) / Math.PI
  const [l2, c2] = f(l, chroma, hue)
  const k = chroma ? c2 / chroma : 0
  return fromLab([l2, a * k, b * k])
}

const memo = (f: (hex: string) => string) => {
  const seen = new Map<string, string>()
  return (hex: string) => {
    let out = seen.get(hex)
    if (out === undefined) seen.set(hex, (out = f(hex)))
    return out
  }
}

/** Kupfer, Orange, Gold und Rot der Marke: dürfen im Dunkeln leuchten */
const warm = (chroma: number, hue: number) =>
  chroma > 0.07 && hue > 15 && hue < 100
    ? Math.min(1, (chroma - 0.07) / 0.06)
    : 0

/** Farbton des Bereichs in gegebener Helligkeit, kräftig genug zum Tönen */
const tint = (hex: string, l: number) =>
  relight(hex, (_, chroma) => [l, Math.min(0.05, chroma * 1.5)])

const darkInk = memo((fill) =>
  fill.startsWith("#") && toLab(fill)[0] > 0.6 ? "#33474c" : "#b0c5c8"
)

/**
 * Dunkles Design: die Reihenfolge der Helligkeiten bleibt, der Umfang wird
 * gestaucht. Das hellste Teil endet bei etwa 70 Prozent OKLab, das dunkelste
 * liegt noch über der Grundfläche. Konturen werden hell, damit die Teile vor
 * dem dunklen Grund ihre Form behalten. Nur auf hellen Flächen bleiben sie
 * dunkel, sonst verschwänden Kanten und Lüftungsschlitze darauf.
 */
export const DUNKEL: Palette = {
  fill: memo((hex) =>
    relight(hex, (l, chroma, hue) => {
      const glow = warm(chroma, hue)
      const t = Math.min(1, Math.max(0, (l - 0.3) / 0.7))
      return [
        0.3 + 0.42 * t ** 1.5 + 0.05 * glow,
        chroma * (0.78 + 0.17 * glow),
      ]
    })
  ),
  ink: (fill = "none") => darkInk(fill),
  halo: "#162125",
  accent: "#dd6a30",
  // Glas wie getöntes Rauchglas: dunkelt ab statt milchig aufzuhellen, sonst
  // liegt über dem Innenleben des Gehäuses ein heller Schleier
  veil: memo((hex) => mix(hex, "#1c272a", 0.55)),
  // Grundfläche im Blaugrau der dunklen Seite, nur leicht in der Farbe des
  // Bereichs getönt, damit Kaufen und Fehler nicht braun werden
  floor: memo((hex) => mix("#1c272a", tint(hex, 0.3), 0.24)),
  grid: memo((hex) => mix("#29373b", tint(hex, 0.36), 0.24)),
}

// ---------- Vektoren
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const sum = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V, s: number): V => [a[0] * s, a[1] * s, a[2] * s]

const NORMAL: Record<Plane, V> = {
  "+x": [1, 0, 0],
  "-x": [-1, 0, 0],
  "+y": [0, 1, 0],
  "-y": [0, -1, 0],
  "+z": [0, 0, 1],
  "-z": [0, 0, -1],
}

/** Punkt auf einer Ebene: z-Ebene nimmt (x, y), y-Ebene (x, z), x-Ebene (y, z) */
const on = (plane: Plane, c: number, [u, v]: V2): V =>
  plane[1] === "z" ? [u, v, c] : plane[1] === "y" ? [u, c, v] : [c, u, v]

// ---------- Details auf Flächen
export const poly = (
  plane: Plane,
  c: number,
  pts: V2[],
  fill: string,
  style: Style = {}
): Decal => ({
  t: "poly",
  n: NORMAL[plane],
  pts: pts.map((p) => on(plane, c, p)),
  fill,
  ...style,
})

export const rect = (
  plane: Plane,
  c: number,
  [u, v]: V2,
  [w, h]: V2,
  fill: string,
  style?: Style
) =>
  poly(
    plane,
    c,
    [
      [u, v],
      [u + w, v],
      [u + w, v + h],
      [u, v + h],
    ],
    fill,
    style
  )

/** Rechteck mit abgeschrägten Ecken */
export const pill = (
  plane: Plane,
  c: number,
  [u, v]: V2,
  [w, h]: V2,
  r: number,
  fill: string,
  style?: Style
) => poly(plane, c, chamfer([u, v], [w, h], r), fill, style)

export const chamfer = ([u, v]: V2, [w, h]: V2, r: number): V2[] => [
  [u + r, v],
  [u + w - r, v],
  [u + w, v + r],
  [u + w, v + h - r],
  [u + w - r, v + h],
  [u + r, v + h],
  [u, v + h - r],
  [u, v + r],
]

export const path = (
  plane: Plane,
  c: number,
  pts: V2[],
  style: Style = {}
): Decal => ({
  t: "poly",
  n: NORMAL[plane],
  pts: pts.map((p) => on(plane, c, p)),
  fill: "none",
  open: true,
  sw: 0.8,
  ...style,
})

export const disc = (
  plane: Plane,
  c: number,
  center: V2,
  r: number,
  fill: string,
  style: Style = {}
): Decal => ({
  t: "disc",
  n: NORMAL[plane],
  c: on(plane, c, center),
  a: on(plane, 0, [r, 0]),
  b: on(plane, 0, [0, r]),
  fill,
  ...style,
})

const TEXT_AXES: Record<Plane, [V, V]> = {
  "+z": [
    [1, 0, 0],
    [0, -1, 0],
  ],
  "-z": [
    [-1, 0, 0],
    [0, -1, 0],
  ],
  "+y": [
    [1, 0, 0],
    [0, 0, 1],
  ],
  "-y": [
    [-1, 0, 0],
    [0, 0, 1],
  ],
  "+x": [
    [0, -1, 0],
    [0, 0, 1],
  ],
  "-x": [
    [0, 1, 0],
    [0, 0, 1],
  ],
}

/** Schrift in der Fläche, `at` ist die Mitte, `turn` dreht um 90-Grad-Schritte */
export const text = (
  plane: Plane,
  c: number,
  at: V2,
  content: string,
  size: number,
  fill: string,
  turn = 0
): Decal => {
  let [u, up] = TEXT_AXES[plane]
  for (let i = 0; i < turn; i++) [u, up] = [up, mul(u, -1)]
  return {
    t: "text",
    n: NORMAL[plane],
    at: on(plane, c, at),
    u,
    up,
    size,
    text: content,
    fill,
  }
}

/** Wortmarke in der Fläche, `width` in cm */
export const wordmark = (
  plane: Plane,
  c: number,
  at: V2,
  width: number,
  steck: string,
  platz = steck,
  turn = 0
): Decal => ({
  ...(text(
    plane,
    c,
    at,
    "",
    (width / WORDMARK_WIDTH) * 100,
    steck,
    turn
  ) as Extract<Decal, { t: "text" }>),
  glyph: {
    d: [WORDMARK_STECK, WORDMARK_PLATZ],
    fills: [steck, platz],
    w: WORDMARK_WIDTH,
  },
})

/** Das Zeichen mit S, Kontakten und Kerbe */
export const brandMark = (
  plane: Plane,
  c: number,
  at: V2,
  size: number,
  [body, contacts, letter]: [string, string, string] = [
    "#0f6c64",
    "#e76e23",
    "#ffffff",
  ]
): Decal => ({
  ...(text(plane, c, at, "", (size / 64) * 100, body) as Extract<
    Decal,
    { t: "text" }
  >),
  glyph: {
    d: [MARK_BODY, MARK_CONTACTS, MARK_S],
    fills: [body, contacts, letter],
    w: 64,
  },
})

// ---------- Körper
type SolidOptions = {
  /** Farbe einzelner Seiten, unverändert übernommen */
  sides?: Partial<Record<Plane, string>>
  layer?: number
  style?: Style
}

const planeOf = (n: V) =>
  (Object.keys(NORMAL) as Plane[]).find((key) => dot(NORMAL[key], n) > 0.99)

const attach = (faces: Face[], decals: Decal[]) => {
  for (const decal of decals)
    faces.find(({ n }) => dot(n, decal.n) > 0.99)?.decals.push(decal)
  return faces
}

export const box = (
  [x, y, z]: V,
  [w, d, h]: V,
  color: string,
  decals: Decal[] = [],
  { sides = {}, layer, style }: SolidOptions = {}
): Solid => {
  const [X, Y, Z] = [x + w, y + d, z + h]
  const raw: [Plane, V[]][] = [
    [
      "-x",
      [
        [x, y, z],
        [x, Y, z],
        [x, Y, Z],
        [x, y, Z],
      ],
    ],
    [
      "+x",
      [
        [X, y, z],
        [X, Y, z],
        [X, Y, Z],
        [X, y, Z],
      ],
    ],
    [
      "-y",
      [
        [x, y, z],
        [X, y, z],
        [X, y, Z],
        [x, y, Z],
      ],
    ],
    [
      "+y",
      [
        [x, Y, z],
        [X, Y, z],
        [X, Y, Z],
        [x, Y, Z],
      ],
    ],
    [
      "-z",
      [
        [x, y, z],
        [X, y, z],
        [X, Y, z],
        [x, Y, z],
      ],
    ],
    [
      "+z",
      [
        [x, y, Z],
        [X, y, Z],
        [X, Y, Z],
        [x, Y, Z],
      ],
    ],
  ]
  return {
    faces: attach(
      raw.map(([plane, pts]) => ({
        pts,
        n: NORMAL[plane],
        fill: sides[plane] ?? color,
        raw: plane in sides,
        decals: [],
      })),
      decals
    ),
    layer,
    style,
  }
}

/** Umriss in einer Ebene, entlang der Achse der Ebene auf `h` aufgezogen */
export const extrude = (
  axis: "x" | "y" | "z",
  c: number,
  outline: V2[],
  h: number,
  color: string,
  decals: Decal[] = [],
  { sides = {}, layer, style, smooth }: SolidOptions & { smooth?: boolean } = {}
): Solid => {
  const [lo, hi] = [`-${axis}`, `+${axis}`] as Plane[]
  const bottom = outline.map((p) => on(lo, c, p))
  const top = outline.map((p) => on(hi, c + h, p))
  // Umlaufsinn bestimmt, welche Seite der Kante außen ist
  const area = outline.reduce((acc, [u, v], i) => {
    const [u2, v2] = outline[(i + 1) % outline.length]
    return acc + u * v2 - u2 * v
  }, 0)
  const cap = (plane: Plane, pts: V[]): Face => ({
    pts,
    n: NORMAL[plane],
    fill: sides[plane] ?? color,
    raw: plane in sides,
    decals: [],
  })
  const walls = outline.map(([u, v], i): Face => {
    const j = (i + 1) % outline.length
    const [du, dv] = [outline[j][0] - u, outline[j][1] - v]
    const len = Math.hypot(du, dv) || 1
    const s = area > 0 ? 1 : -1
    const n = on(hi, 0, [(dv / len) * s, (-du / len) * s])
    const plane = planeOf(n)
    return {
      pts: [bottom[i], bottom[j], top[j], top[i]],
      n,
      fill: (plane && sides[plane]) ?? color,
      raw: !!plane && plane in sides,
      decals: [],
    }
  })
  return {
    faces: attach([...walls, cap(lo, bottom), cap(hi, top)], decals),
    smooth,
    layer,
    style,
  }
}

export const ring = (center: V2, r: number, steps = 22): V2[] =>
  Array.from({ length: steps }, (_, i) => {
    const a = (i / steps) * Math.PI * 2
    return [center[0] + Math.cos(a) * r, center[1] + Math.sin(a) * r]
  })

export const cylinder = (
  axis: "x" | "y" | "z",
  c: number,
  center: V2,
  r: number,
  h: number,
  color: string,
  decals: Decal[] = [],
  options: SolidOptions = {}
) =>
  extrude(axis, c, ring(center, r), h, color, decals, {
    ...options,
    smooth: true,
  })

/** Kabel durch Raumpunkte, liegt ohne `layer` über allem in seiner Ebene */
export const wire = (
  pts: V[],
  color: string,
  width = 0.45,
  layer = 1
): Solid => ({ faces: [], wire: { pts, color, width }, layer })

// ---------- Platzieren
type Linear = (v: V) => V

const apply = (model: Model, f: Linear, at: V): Model => {
  const p = (v: V) => sum(f(v), at)
  return model.map((solid) => ({
    ...solid,
    wire: solid.wire && { ...solid.wire, pts: solid.wire.pts.map(p) },
    faces: solid.faces.map((face) => ({
      ...face,
      pts: face.pts.map(p),
      n: f(face.n),
      decals: face.decals.map((d): Decal => {
        const n = f(d.n)
        if (d.t === "poly") return { ...d, n, pts: d.pts.map(p) }
        if (d.t === "disc") return { ...d, n, c: p(d.c), a: f(d.a), b: f(d.b) }
        return { ...d, n, at: p(d.at), u: f(d.u), up: f(d.up) }
      }),
    })),
  }))
}

export const move = (model: Model, at: V) => apply(model, (v) => v, at)

/** Viertel-Drehung um die Hochachse, von oben gesehen im Uhrzeigersinn */
export const spin = (model: Model, at: V = [0, 0, 0]) =>
  apply(model, ([x, y, z]) => [-y, x, z], at)

/** Liegendes Modell aufstellen: was oben lag, zeigt zum Betrachter */
export const stand = (model: Model, at: V = [0, 0, 0]) =>
  apply(model, ([x, y, z]) => [x, z, -y], at)

/** Auf den Kopf drehen, um die Unterseite zu zeigen */
export const flip = (model: Model, at: V = [0, 0, 0]) =>
  apply(model, ([x, y, z]) => [x, -y, -z], at)

/** Maßstab ändern, etwa um Kleinteile groß zu zeigen */
export const scale = (model: Model, k: number): Model => {
  const p = (v: V) => mul(v, k)
  return model.map((solid) => ({
    ...solid,
    wire: solid.wire && {
      ...solid.wire,
      pts: solid.wire.pts.map(p),
      width: solid.wire.width * k,
    },
    faces: solid.faces.map((face) => ({
      ...face,
      pts: face.pts.map(p),
      decals: face.decals.map((d): Decal => {
        if (d.t === "poly") return { ...d, pts: d.pts.map(p) }
        if (d.t === "disc") return { ...d, c: p(d.c), a: p(d.a), b: p(d.b) }
        return { ...d, at: p(d.at), size: d.size * k }
      }),
    })),
  }))
}

/** Wortmarken an Ort und Stelle um 180 Grad drehen */
export const turnMarks = (model: Model): Model =>
  model.map((solid) => ({
    ...solid,
    faces: solid.faces.map((face) => ({
      ...face,
      decals: face.decals.map((d) =>
        d.t === "text" && d.glyph
          ? { ...d, u: mul(d.u, -1), up: mul(d.up, -1) }
          : d
      ),
    })),
  }))

/** Mitte der Grundfläche auf (x, y), Unterkante auf z */
export const center = (model: Model, [x, y, z]: V): Model => {
  const pts = model.flatMap(
    ({ faces, wire: w }) => w?.pts ?? faces.flatMap((f) => f.pts)
  )
  const lo = [0, 1, 2].map((i) => Math.min(...pts.map((p) => p[i])))
  const hi = [0, 1].map((i) => Math.max(...pts.map((p) => p[i])))
  return move(model, [
    x - (lo[0] + hi[0]) / 2,
    y - (lo[1] + hi[1]) / 2,
    z - lo[2],
  ])
}

export const layered = (model: Model, layer: number): Model =>
  model.map((solid) => ({ ...solid, layer }))

/** Durchscheinend, zum Beispiel für weggedachte Gehäusewände */
export const ghost = (model: Model, o = 0.22): Model =>
  model.map((solid) => ({ ...solid, style: { ...solid.style, o } }))

// ---------- Kamera
export type Camera = {
  /** 0 blickt frontal, 45 klassisch isometrisch, 180 von hinten */
  yaw: number
  /** 90 ist die Draufsicht, 0 ebenerdig */
  pitch: number
  target: V
  /** Sichtbare Breite in cm */
  width: number
}

export type Mark =
  | { t: "dot"; at: V; label: string; dx?: number; dy?: number }
  | { t: "arrow"; from: V; to: V; color?: string }
  | { t: "guide"; from: V; to: V }
  | { t: "ring"; at: V }

export type Scene = {
  camera: Camera
  size: [number, number]
  model: Model
  marks?: Mark[]
  backdrop?: { floor: string; grid: string }
}

const r1 = (n: number) => Math.round(n * 10) / 10

export const createView = ({
  camera,
  size,
}: Pick<Scene, "camera" | "size">) => {
  const a = (camera.yaw * Math.PI) / 180
  const p = (camera.pitch * Math.PI) / 180
  const scale = size[0] / camera.width
  const right: V = [Math.cos(a), -Math.sin(a), 0]
  const ahead: V = [Math.sin(a), Math.cos(a), 0]
  const down: V = [ahead[0] * Math.sin(p), ahead[1] * Math.sin(p), -Math.cos(p)]
  const toCamera: V = [
    ahead[0] * Math.cos(p),
    ahead[1] * Math.cos(p),
    Math.sin(p),
  ]
  const [ox, oy] = [dot(camera.target, right), dot(camera.target, down)]
  const dir = (v: V): V2 => [dot(v, right) * scale, dot(v, down) * scale]
  const project = (v: V): V2 => [
    (dot(v, right) - ox) * scale + size[0] / 2,
    (dot(v, down) - oy) * scale + size[1] / 2,
  ]
  return { right, toCamera, scale, dir, project }
}

type View = ReturnType<typeof createView> & { paint: Palette }

const shade = (fill: string, n: V, view: View) => {
  if (!fill.startsWith("#")) return fill
  const side = dot(n, view.right)
  if (n[2] > 0.5) return light(fill, 0.35 * n[2])
  if (n[2] < -0.5) return dark(fill, 0.35)
  return side > 0 ? dark(fill, 0.31 * side) : light(fill, -0.06 * side)
}

const attrs = (
  fill: string,
  { stroke = INK, sw = 1.3, o, dash }: Style,
  paint: Palette
) => {
  const color = fill === "none" ? fill : paint.fill(fill)
  return (
    `fill="${color}"` +
    (stroke === "none"
      ? ""
      : ` stroke="${stroke === INK ? paint.ink(color) : paint.fill(stroke)}" stroke-width="${sw}"`) +
    (o === undefined ? "" : ` opacity="${o}"`) +
    (dash ? ` stroke-dasharray="${dash}"` : "")
  )
}

const pathOf = (pts: V2[], open = false) =>
  pts.map(([x, y], i) => `${i ? "L" : "M"}${r1(x)} ${r1(y)}`).join("") +
  (open ? "" : "Z")

const ellipse = (c: V2, a: V2, b: V2) => {
  const t =
    0.5 *
    Math.atan2(
      2 * (a[0] * b[0] + a[1] * b[1]),
      a[0] ** 2 + a[1] ** 2 - b[0] ** 2 - b[1] ** 2
    )
  const [cos, sin] = [Math.cos(t), Math.sin(t)]
  const p: V2 = [a[0] * cos + b[0] * sin, a[1] * cos + b[1] * sin]
  const q: V2 = [b[0] * cos - a[0] * sin, b[1] * cos - a[1] * sin]
  const [rx, ry] = [r1(Math.hypot(...p)), r1(Math.hypot(...q))]
  const angle = r1((Math.atan2(p[1], p[0]) * 180) / Math.PI)
  const [x1, y1, x2, y2] = [
    c[0] + p[0],
    c[1] + p[1],
    c[0] - p[0],
    c[1] - p[1],
  ].map(r1)
  return `M${x1} ${y1}A${rx} ${ry} ${angle} 1 0 ${x2} ${y2}A${rx} ${ry} ${angle} 1 0 ${x1} ${y1}Z`
}

const hull = (points: V2[]): V2[] => {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const cross = (o: V2, a: V2, b: V2) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  const half = (list: V2[]) => {
    const out: V2[] = []
    for (const p of list) {
      while (
        out.length > 1 &&
        cross(out[out.length - 2], out[out.length - 1], p) <= 0
      )
        out.pop()
      out.push(p)
    }
    return out.slice(0, -1)
  }
  return [...half(pts), ...half([...pts].reverse())]
}

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

const drawDecal = (d: Decal, view: View): string => {
  if (d.t === "poly")
    return `<path d="${pathOf(d.pts.map(view.project), d.open)}" ${attrs(d.fill, { sw: 0.8, ...d }, view.paint)}/>`
  if (d.t === "disc")
    return `<path d="${ellipse(view.project(d.c), view.dir(d.a), view.dir(d.b))}" ${attrs(d.fill, { sw: 0.8, ...d }, view.paint)}/>`
  const [u, up, at] = [view.dir(d.u), view.dir(d.up), view.project(d.at)]
  if (d.glyph) {
    // Umrisse sind 100 hoch, das Zeichen 64
    const high = d.glyph.w === 64 ? 64 : 100
    const k = d.size / 100
    const g = [u[0] * k, u[1] * k, -up[0] * k, -up[1] * k]
    const [dx, dy] = [-d.glyph.w / 2, -high / 2]
    const m = [
      ...g,
      at[0] + g[0] * dx + g[2] * dy,
      at[1] + g[1] * dx + g[3] * dy,
    ].map((n) => Math.round(n * 1000) / 1000)
    return `<g transform="matrix(${m.join(" ")})">${d.glyph.d.map((data, i) => `<path d="${data}" fill="${view.paint.fill(d.glyph!.fills[i])}"/>`).join("")}</g>`
  }
  const m = [u[0], u[1], -up[0], -up[1], at[0], at[1]].map(
    (n) => Math.round(n * 100) / 100
  )
  return `<text transform="matrix(${m.join(" ")})" font-size="${d.size}" y="${Math.round(d.size * 36) / 100}" ${d.start ? "" : 'text-anchor="middle" '}fill="${view.paint.fill(d.fill)}">${escape(d.text)}</text>`
}

const drawSolid = (solid: Solid, view: View): string => {
  if (solid.wire) {
    const { pts, color, width } = solid.wire
    const p = pts.map(view.project)
    let d = `M${p[0].map(r1).join(" ")}`
    for (let i = 1; i < p.length - 1; i++) {
      const end =
        i === p.length - 2
          ? p[i + 1]
          : [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2]
      d += `Q${p[i].map(r1).join(" ")} ${end.map(r1).join(" ")}`
    }
    if (p.length === 2) d += `L${p[1].map(r1).join(" ")}`
    const w = r1(width * view.scale)
    return `<path d="${d}" fill="none" stroke="${view.paint.ink()}" stroke-width="${w + 2.4}"/><path d="${d}" fill="none" stroke="${view.paint.fill(color)}" stroke-width="${w}"/>`
  }
  const visible = solid.faces
    .filter(({ n }) => dot(n, view.toCamera) > 0.001)
    .map((face) => ({
      face,
      depth:
        face.pts.reduce((acc, p) => acc + dot(p, view.toCamera), 0) /
        face.pts.length,
      cap: face.pts.length > 4 ? 1 : 0,
    }))
    .sort((a, b) => a.cap - b.cap || a.depth - b.depth)
  const { o, ...style } = solid.style ?? {}
  // Durchscheinende Körper samt ihren Details bekommen die Schleierfarbe
  const paint: Palette =
    o === undefined
      ? view.paint
      : { ...view.paint, fill: (hex) => view.paint.veil(view.paint.fill(hex)) }
  const inner = { ...view, paint }
  let out = ""
  if (solid.smooth) {
    const body = hull(visible.flatMap(({ face }) => face.pts.map(view.project)))
    const wall = visible.find(({ cap }) => !cap)?.face ?? visible[0].face
    out += `<path d="${pathOf(body)}" ${attrs(dark(wall.fill, 0.12), style, paint)}/>`
  }
  for (const { face, cap } of visible) {
    if (!solid.smooth || cap)
      out += `<path d="${pathOf(face.pts.map(view.project))}" ${attrs(
        face.raw ? face.fill : shade(face.fill, face.n, view),
        style,
        paint
      )}/>`
    out += face.decals.map((d) => drawDecal(d, inner)).join("")
  }
  return o === undefined ? out : `<g opacity="${o}">${out}</g>`
}

// ---------- Reihenfolge
const EPS = 0.004

const sortSolids = (model: Model, view: View): Model => {
  const items = model.map((solid) => {
    const pts = solid.wire?.pts ?? solid.faces.flatMap(({ pts }) => pts)
    const min: V = [Infinity, Infinity, Infinity]
    const max: V = [-Infinity, -Infinity, -Infinity]
    const s = [Infinity, Infinity, -Infinity, -Infinity]
    for (const p of pts) {
      for (let i = 0; i < 3; i++) {
        min[i] = Math.min(min[i], p[i])
        max[i] = Math.max(max[i], p[i])
      }
      const [x, y] = view.project(p)
      s[0] = Math.min(s[0], x)
      s[1] = Math.min(s[1], y)
      s[2] = Math.max(s[2], x)
      s[3] = Math.max(s[3], y)
    }
    const center: V = [
      (min[0] + max[0]) / 2,
      (min[1] + max[1]) / 2,
      (min[2] + max[2]) / 2,
    ]
    return { solid, min, max, s, depth: dot(center, view.toCamera) }
  })

  const order = (layerItems: typeof items) => {
    const count = layerItems.length
    const after: number[][] = layerItems.map(() => [])
    const blocked = new Array<number>(count).fill(0)
    for (let i = 0; i < count; i++)
      for (let j = i + 1; j < count; j++) {
        const [a, b] = [layerItems[i], layerItems[j]]
        if (
          a.s[2] <= b.s[0] + 0.5 ||
          b.s[2] <= a.s[0] + 0.5 ||
          a.s[3] <= b.s[1] + 0.5 ||
          b.s[3] <= a.s[1] + 0.5
        )
          continue
        // Kann a vor b liegen und umgekehrt? Jede Trennebene schließt eins aus.
        let [aFront, bFront] = [true, true]
        for (let k = 0; k < 3; k++) {
          const v = view.toCamera[k]
          if (Math.abs(v) < 0.001) continue
          if (a.max[k] <= b.min[k] + EPS)
            v > 0 ? (aFront = false) : (bFront = false)
          if (b.max[k] <= a.min[k] + EPS)
            v > 0 ? (bFront = false) : (aFront = false)
        }
        if (!aFront && !bFront) continue
        const aFirst = aFront && bFront ? a.depth <= b.depth : bFront
        if (aFirst) {
          after[i].push(j)
          blocked[j]++
        } else {
          after[j].push(i)
          blocked[i]++
        }
      }
    const open = new Set(layerItems.map((_, i) => i))
    const result: Model = []
    while (open.size) {
      let next = -1
      for (const i of open)
        if (
          next < 0 ||
          blocked[i] < blocked[next] ||
          (blocked[i] === blocked[next] &&
            layerItems[i].depth < layerItems[next].depth)
        )
          next = i
      open.delete(next)
      result.push(layerItems[next].solid)
      for (const j of after[next]) blocked[j]--
    }
    return result
  }

  const layers = [...new Set(model.map(({ layer }) => layer ?? 0))].sort(
    (a, b) => a - b
  )
  return layers.flatMap((layer) =>
    order(items.filter(({ solid }) => (solid.layer ?? 0) === layer))
  )
}

// ---------- Hinweise im Bild
const drawMark = (
  mark: Mark,
  view: View,
  unit: number,
  [w, h]: [number, number]
): string => {
  const { halo, accent } = view.paint
  const ink = view.paint.ink()
  if (mark.t === "dot") {
    const [x, y] = view.project(mark.at)
    // Nummern nie über den Bildrand ragen lassen
    const edge = 27 * unit
    const cx = Math.min(Math.max(x + (mark.dx ?? 0) * unit, edge), w - edge)
    const cy = Math.min(Math.max(y + (mark.dy ?? 0) * unit, edge), h - edge)
    const leader =
      mark.dx || mark.dy
        ? `<path d="M${r1(x)} ${r1(y)}L${r1(cx)} ${r1(cy)}" fill="none" stroke="${halo}" stroke-width="${5 * unit}"/><path d="M${r1(x)} ${r1(y)}L${r1(cx)} ${r1(cy)}" fill="none" stroke="${ink}" stroke-width="${2 * unit}"/><circle cx="${r1(x)}" cy="${r1(y)}" r="${4.5 * unit}" fill="${accent}" stroke="${ink}" stroke-width="${1.6 * unit}"/>`
        : ""
    return `${leader}<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${19 * unit}" fill="${accent}" stroke="${halo}" stroke-width="${4 * unit}"/><text x="${r1(cx)}" y="${r1(cy + 7.4 * unit)}" font-size="${21 * unit}" text-anchor="middle" fill="#fff">${mark.label}</text>`
  }
  if (mark.t === "ring") {
    const [x, y] = view.project(mark.at).map(r1)
    return `<circle cx="${x}" cy="${y}" r="${17 * unit}" fill="none" stroke="${halo}" stroke-width="${8 * unit}"/><circle cx="${x}" cy="${y}" r="${17 * unit}" fill="none" stroke="${accent}" stroke-width="${4.5 * unit}"/>`
  }
  const [a, b] = [view.project(mark.from), view.project(mark.to)]
  if (mark.t === "guide")
    return `<path d="${pathOf([a, b], true)}" fill="none" stroke="${ink}" stroke-width="${1.6 * unit}" stroke-dasharray="${6 * unit} ${6 * unit}" opacity=".55"/>`
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]]
  const len = Math.hypot(dx, dy) || 1
  const [ux, uy] = [dx / len, dy / len]
  const [half, head, wide] = [7 * unit, 26 * unit, 19 * unit]
  const at = (l: number, s: number): V2 => [
    a[0] + ux * l - uy * s,
    a[1] + uy * l + ux * s,
  ]
  const shape = [
    at(0, half),
    at(len - head, half),
    at(len - head, wide),
    at(len, 0),
    at(len - head, -wide),
    at(len - head, -half),
    at(0, -half),
  ]
  const fill = mark.color ? view.paint.fill(mark.color) : accent
  return `<path d="${pathOf(shape)}" fill="${fill}" stroke="${halo}" stroke-width="${7 * unit}"/><path d="${pathOf(shape)}" fill="${fill}" stroke="${ink}" stroke-width="${1.8 * unit}"/>`
}

const drawGrid = (
  view: View,
  size: [number, number],
  color: string,
  target: V
) => {
  const reach = (size[0] + size[1]) / view.scale
  const step = reach > 160 ? 8 : reach > 70 ? 4 : 2
  const base = (v: number) => Math.round(v / step) * step
  const lines: string[] = []
  for (let i = -reach; i <= reach; i += step) {
    const [x, y] = [base(target[0] + i), base(target[1] + i)]
    const [a, b] = [target[1] - reach, target[1] + reach]
    const [c, d] = [target[0] - reach, target[0] + reach]
    lines.push(
      pathOf(
        [
          [x, a, 0],
          [x, b, 0],
        ].map((p) => view.project(p as V)),
        true
      )
    )
    lines.push(
      pathOf(
        [
          [c, y, 0],
          [d, y, 0],
        ].map((p) => view.project(p as V)),
        true
      )
    )
  }
  return `<path d="${lines.join("")}" fill="none" stroke="${color}" stroke-width="1"/>`
}

/** Zeichnet die Szene, ohne Palette in den hellen Farben der Modelle */
export const renderScene = (scene: Scene, paint: Palette = HELL): string => {
  const view = { ...createView(scene), paint }
  const [w, h] = scene.size
  // Hinweise skalieren mit dem Bild, damit sie auf dem Handy lesbar bleiben
  const unit = w / 780
  const body = sortSolids(scene.model, view)
    .map((solid) => drawSolid(solid, view))
    .join("")
  const marks = (scene.marks ?? [])
    .map((m) => drawMark(m, view, unit, scene.size))
    .join("")
  const backdrop = scene.backdrop
    ? `<rect width="${w}" height="${h}" fill="${paint.floor(scene.backdrop.floor)}"/>${drawGrid(view, scene.size, paint.grid(scene.backdrop.grid), scene.camera.target)}`
    : ""
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" stroke-linejoin="round" stroke-linecap="round" font-family="Inter,Helvetica,Arial,sans-serif" font-weight="800">${backdrop}${body}${marks}</svg>`
}

/** Kameraausschnitt so wählen, dass das Modell genau passt */
export const fit = (
  model: Model,
  { yaw, pitch }: Pick<Camera, "yaw" | "pitch">,
  pad = 1.06
): Pick<Scene, "camera" | "size"> => {
  const probe = createView({
    camera: { yaw, pitch, target: [0, 0, 0], width: 1 },
    size: [1, 1],
  })
  const pts = model
    .flatMap(({ faces, wire: w }) => w?.pts ?? faces.flatMap((f) => f.pts))
    .map(probe.project)
  const xs = pts.map(([x]) => x)
  const ys = pts.map(([, y]) => y)
  const [x0, x1] = [Math.min(...xs), Math.max(...xs)]
  const [y0, y1] = [Math.min(...ys), Math.max(...ys)]
  const [w, h] = [(x1 - x0) * pad, (y1 - y0) * pad]
  // Mitte zurück in den Raum rechnen: in der Bildebene verschieben
  const [mx, my] = [(x0 + x1) / 2 - 0.5, (y0 + y1) / 2 - 0.5]
  const a = (yaw * Math.PI) / 180
  const p = (pitch * Math.PI) / 180
  const target: V = [
    Math.cos(a) * mx + Math.sin(a) * Math.sin(p) * my,
    -Math.sin(a) * mx + Math.cos(a) * Math.sin(p) * my,
    -Math.cos(p) * my,
  ]
  const px = 640 / Math.max(w, h)
  return {
    camera: { yaw, pitch, target, width: w },
    size: [Math.round(w * px), Math.round(h * px)],
  }
}

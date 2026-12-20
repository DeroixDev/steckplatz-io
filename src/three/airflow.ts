import * as THREE from "three"

import { SOCKET } from "./board"
import type { Card } from "./cards"
import { type CaseSpec, mountOf, type Way } from "./case"
import { radiatorAt } from "./coolers"

type P3 = [number, number, number]
export type CoolerId = "turm" | "flach" | "aio"
/** Schlicht, Leuchtring, leuchtende Blätter, Unendlichkeitsspiegel */
export type FanTier = "budget" | "premium" | "blatt" | "spiegel"
export type Build = {
  spec: CaseSpec
  cooler: CoolerId
  fans: FanTier
  card: Card
  /** Leistung der Karte unter Last, angenommen */
  cardWatt: number
  /** Kelvin je Watt vom Chip zur Luft an ihrem Kühler */
  cardResistance: number
  /** Senkrecht eingebaut: Unterkante, Ebene der Platine, Abstand zur Scheibe */
  upright: { y: number; z: number; gap: number } | null
}

// ---------- Schätzung
/** Annahmen des Modells, alle Werte bei Volllast */
export const ROOM = 22
export const CPU_WATT = 125
const COOLER_RESISTANCE = { turm: 0.27, flach: 0.42 }
/** Luftmenge frei in m³/h bei üblicher Drehzahl */
const FREE: Record<FanTier, [small: number, large: number]> = {
  budget: [66, 86],
  premium: [96, 122],
  // Durchscheinende Blätter sind etwas dicker und bewegen etwas weniger Luft
  blatt: [88, 112],
  // Der Spiegel engt den Einlass am Rand etwas ein
  spiegel: [90, 114],
}
/** Was Gitter, Filter und Umlenkung übrig lassen */
const THROUGH = {
  mesh: 0.82,
  solid: 0.52,
  glass: 0.7,
  side: 0.68,
  bottom: 0.62,
  rear: 0.85,
  top: 0.85,
}
/** Anteil der Wärme, den die Luft trägt, der Rest geht über die Wände */
const CARRIED = 0.82
/** Wie gut fehlende Zu- oder Abluft durch offene Flächen nachströmt */
const LEAK = { mesh: 0.8, solid: 0.5, glass: 0.65 }

export type Climate = {
  /** m³/h */
  intake: number
  exhaust: number
  through: number
  /** Erwärmung der Gehäuseluft in Kelvin */
  rise: number
  cpu: number
  gpu: number
  watt: number
}

/** Einfache Wärmebilanz. Gut für den Vergleich, nicht als Messwert. */
export const climateOf = ({
  spec,
  cooler,
  fans,
  cardWatt,
  cardResistance,
  upright,
}: Build): Climate => {
  const { place, length } = spec.radiator
  const liquid = cooler === "aio"
  const flow = (size: number) => FREE[fans][size > 13 ? 1 : 0]
  let [intake, exhaust] = [0, 0]
  for (const { role, size } of spec.fans) {
    if (liquid && role === place) continue
    if (role === "rear" || role === "top") exhaust += flow(size) * THROUGH[role]
    else intake += flow(size) * THROUGH[role === "front" ? spec.front : role]
  }
  // Radiatorlüfter drücken zusätzlich durch enge Lamellen
  const rad = liquid
    ? (length / 12) *
      flow(12) *
      0.78 *
      THROUGH[place === "top" ? "top" : spec.front]
    : 0
  if (place === "top") exhaust += rad
  else intake += rad
  const [low, high] = [Math.min(intake, exhaust), Math.max(intake, exhaust)]
  const through = low + (high - low) * LEAK[spec.front]

  const card = cardWatt
  // 1 m³ Luft je Stunde nimmt je Kelvin rund 0,335 Watt auf
  const heat = (watt: number, air: number) => watt / (0.335 * Math.max(air, 1))
  // Im Deckel verlässt die Wärme der CPU das Gehäuse sofort
  const inside = card + (liquid && place === "top" ? 0 : CPU_WATT)
  const rise = heat(inside * CARRIED, through)
  let cpu: number
  if (liquid) {
    const inlet = place === "top" ? rise * 0.6 : 0
    const resistance = (length === 36 ? 0.15 : 0.2) * (70 / flow(12)) ** 0.4
    cpu = ROOM + inlet + heat(CPU_WATT, rad) * 0.5 + CPU_WATT * resistance + 12
  } else
    cpu =
      ROOM +
      rise * (cooler === "flach" ? 0.85 : 0.5) +
      CPU_WATT * COOLER_RESISTANCE[cooler] +
      9
  const fromBelow = spec.fans.some(({ role }) => role === "bottom")
  // Senkrecht saugen die Lüfter am Glas: je enger, desto wärmer
  const starved = upright ? Math.max(0, 3.2 - upright.gap) * 3.4 + 2 : 0
  const gpu =
    ROOM +
    rise * (fromBelow && !upright ? 0.3 : 0.5) +
    card * cardResistance +
    4 +
    starved
  return { intake, exhaust, through, rise, cpu, gpu, watt: card + CPU_WATT }
}

// ---------- Strömungslinien
const AXIS: Record<Way, P3> = {
  "-x": [-1, 0, 0],
  "+y": [0, 1, 0],
  "-y": [0, -1, 0],
  "+z": [0, 0, 1],
}
type Point = [x: number, y: number, z: number, heat: number]
type Lane = { points: Point[]; speed: number }

/** Wege der Luft von jedem Lüfter über die warmen Teile bis nach draußen */
const lanesOf = (build: Build, climate: Climate): Lane[] => {
  const { spec, cooler, card } = build
  const [hx, hy, hz] = [spec.size.x / 2, spec.size.y / 2, spec.size.z / 2]
  const [mx, my, mz] = mountOf(spec)
  const liquid = cooler === "aio"
  const { place } = spec.radiator
  const [cx, cy] = [mx + SOCKET[0], my + SOCKET[1]]
  const split = spec.behind > 8
  const floor = split ? -hy + 3.4 : -hy + 12
  const warm = THREE.MathUtils.clamp(0.45 + climate.rise / 24, 0.5, 1)

  // Grafikkarte: Lage im Gehäuse
  const [L, H, D] = card.size
  const n = card.rotors.length
  const gx = (i: number) => -hx + 0.4 + (L * (i + 0.5)) / n
  const { upright } = build
  const [gTop, gLow] = upright
    ? [upright.y + H, upright.y]
    : [my - 17.2, my - 18 - D]
  const gz = mz + 1.1 + H / 2
  const gEdge = Math.min(mz + 1.1 + H + 1.6, hz - 1)

  const tail = spec.fans.find(({ role }) => role === "rear")!
  const rad = radiatorAt(spec)
  const tops: P3[] =
    liquid && place === "top"
      ? Array.from({ length: spec.radiator.length / 12 }, (_, i): P3 => [
          rad.at[0] + (i - (spec.radiator.length / 12 - 1) / 2) * 12,
          rad.at[1] - 2.7,
          rad.at[2],
        ])
      : spec.fans.filter(({ role }) => role === "top").map(({ at }) => at)

  const out = (dy: number, dz: number, heat: number): Point[] => [
    [-hx + 6, tail.at[1] + dy * 1.1, tail.at[2] + dz * 1.1, heat],
    [-hx + 1.4, tail.at[1] + dy, tail.at[2] + dz, heat],
    [-hx - 4, tail.at[1] + dy * 1.1, tail.at[2] + dz * 1.1, heat],
    [-hx - 12, tail.at[1] + dy * 1.7 + 1.5, tail.at[2] + dz * 1.6, heat * 0.85],
  ]
  const up = ([x, y, z]: P3, dx: number, dz: number, heat: number): Point[] => {
    const after = liquid ? Math.max(heat, 0.72 * warm) : heat
    return [
      [x + dx, y - 3.5, z + dz, heat],
      [x + dx, y, z + dz, heat],
      [x + dx, hy + 0.6, z + dz, after],
      [x + dx * 1.2, hy + 10, z + dz * 1.2, after * 0.85],
    ]
  }

  const intakes = spec.fans.filter(
    ({ role }) =>
      (role === "front" || role === "side" || role === "bottom") &&
      !(liquid && role === place)
  )
  type Source = { at: P3; way: Way; size: number; heat: number; role: string }
  const sources: Source[] = intakes.map(({ at, way, size, role }) => ({
    at,
    way,
    size,
    role,
    heat: 0,
  }))
  if (liquid && place === "front")
    for (let i = 0; i < spec.radiator.length / 12; i++)
      sources.push({
        at: [
          rad.at[0] + 2.65,
          rad.at[1] + (i - (spec.radiator.length / 12 - 1) / 2) * 12,
          rad.at[2],
        ],
        way: "-x",
        size: 12,
        role: "front",
        // Hinter dem Radiator ist die Zuluft schon angewärmt
        heat: 0.4,
      })

  const lanes: Lane[] = []
  let [toCard, toTop] = [0, 0]
  for (const [s, { at, way, size, heat, role }] of sources.entries()) {
    const dir = AXIS[way]
    const share =
      climate.intake / Math.max(1, sources.length * (size > 13 ? 110 : 85))
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + 0.55 + s * 0.4
      const r = size * 0.3
      const [u, v] = [Math.cos(a) * r, Math.sin(a) * r]
      // Versatz liegt quer zur Richtung des Lüfters
      const off: P3 = dir[0] ? [0, u, v] : dir[1] ? [u, 0, v] : [u, v, 0]
      const along = (d: number, spread = 1): P3 => [
        at[0] + dir[0] * d + off[0] * spread,
        at[1] + dir[1] * d + off[1] * spread,
        at[2] + dir[2] * d + off[2] * spread,
      ]
      const inner = (p: P3): P3 => [p[0], Math.max(p[1], floor), p[2]]
      const path: Point[] = [
        [...along(role === "side" ? -6 : -13, 1.5), 0],
        [...along(-3, 1.1), 0],
        [...along(0), 0],
        [...inner(along(role === "bottom" ? 2.6 : 7)), heat * warm],
      ]
      const high = at[1] + off[1] > gTop + 2 && role !== "bottom"
      if (high) {
        const [dy, dz] = [off[1] * 0.75, (off[2] || off[0]) * 0.75]
        if (cooler === "turm") {
          const z = mz + 10.2
          path.push(
            [cx + 10, cy + dy, z + dz * 0.9, 0.03],
            [cx + 5, cy + dy, z + dz * 0.9, 0.06],
            [cx, cy + dy, z + dz * 0.9, 0.34 * warm],
            [cx - 5.4, cy + dy, z + dz * 0.9, 0.62 * warm],
            ...out(dy, dz, 0.62 * warm)
          )
        } else if (cooler === "flach") {
          // Von oben in den Kühler, unten flach über das Board heraus
          const side = k % 2 ? 1 : -1
          path.push(
            [cx + 5 + u * 0.3, cy + 2 + v * 0.3, mz + 13.5, 0.08],
            [cx + u * 0.75, cy + v * 0.75, mz + 10, 0.12],
            [cx + u * 0.75, cy + v * 0.75, mz + 5, 0.45 * warm],
            [cx + u * 1.1, cy + side * 5.5, mz + 2.6, 0.85 * warm],
            [cx - 4 + u * 0.4, cy + side * 7.2, mz + 5.6, 0.8 * warm],
            ...out(dy, dz, 0.75 * warm)
          )
        } else if (tops.length && k !== 1) {
          const goal = tops[toTop++ % tops.length]
          path.push([
            (at[0] + goal[0]) / 2,
            Math.min(cy + 2 + dy, goal[1] - 5),
            mz + 9 + dz,
            0.1,
          ])
          path.push(...up(goal, u * 0.9, v * 0.9, 0.2 * warm))
        } else
          path.push(
            [cx + 7, cy + dy, mz + 10 + dz, Math.max(heat, 0.1) * warm],
            [cx - 4, cy + dy, mz + 9.5 + dz, Math.max(heat, 0.16) * warm],
            ...out(dy, dz, Math.max(heat, 0.2) * warm)
          )
      } else if (upright) {
        // Senkrecht: aus dem Spalt vor der Scheibe durch die Lüfter, hinter der Karte hoch
        const i = n - 1 - (toCard++ % n)
        const x = gx(i) + u * 0.5
        const mid = upright.y + H / 2
        const face = upright.z + D
        const hot = 0.95 * warm
        path.push(
          [
            x + 3,
            mid + v * 0.6,
            Math.min(face + 1.4, hz - 0.5),
            0.05 + heat * 0.6,
          ],
          [x + 0.6, mid + v * 0.4, face + 0.4, 0.12 + heat * 0.6],
          [x, mid + v * 0.35, upright.z + D * 0.4, 0.7 * warm],
          [x - 1, mid + H * 0.3, upright.z - 1.4, hot],
          [x - 3, upright.y + H + 2, (upright.z + mz) / 2, hot]
        )
        if (tops.length && k % 2 === 0) {
          const goal = [...tops].sort(
            (p, q) => Math.abs(p[0] - x) - Math.abs(q[0] - x)
          )[0]
          path.push(...up(goal, u * 0.8, v * 0.6, hot * 0.92))
        } else
          path.push(
            [-hx + 11, tail.at[1] - 5, (upright.z + mz) / 2, hot * 0.9],
            ...out(u * 0.7, v * 0.7, hot * 0.88)
          )
      } else {
        // Unter die Karte, durch ihre Lüfter und an der Kante wieder heraus
        const order =
          role === "bottom"
            ? Math.round(((at[0] + hx) / L) * n - 0.5)
            : toCard++
        const i = THREE.MathUtils.clamp(
          role === "bottom" ? order : n - 1 - (order % n),
          0,
          n - 1
        )
        const x = gx(i) + u * 0.5
        const low = Math.max(gLow - 3.6, floor + 0.4)
        const hot = 0.95 * warm
        path.push(
          [x + 2.5, low, gz + v * 0.5, 0.05 + heat * 0.6],
          [x, gLow - 0.6, gz + v * 0.4, 0.12 + heat * 0.6],
          [x - 0.4, gLow + D * 0.45, gz + v * 0.5, 0.7 * warm],
          [x - 1, gLow + D * 0.7, gEdge, hot],
          [x - 2, gTop + 3, gEdge - 0.6, hot]
        )
        if (tops.length && k % 2 === 0) {
          const goal = [...tops].sort(
            (p, q) => Math.abs(p[0] - x) - Math.abs(q[0] - x)
          )[0]
          path.push(...up(goal, u * 0.8, v * 0.6, hot * 0.92))
        } else if (k === 3 && spec.slots > 4)
          path.splice(
            -1,
            1,
            [-hx + 5, gLow - 2, gEdge - 2, hot * 0.95],
            [-hx - 1, gLow - 3.4, mz + 7, hot * 0.9],
            [-hx - 9, gLow - 4, mz + 7.6, hot * 0.8]
          )
        else
          path.push(
            [-hx + 11, tail.at[1] - 5, gEdge - 1.6, hot * 0.9],
            ...out(u * 0.7, v * 0.7, hot * 0.88)
          )
      }
      lanes.push({ points: path, speed: 0.55 + share * 0.75 })
    }
  }
  return lanes
}

/** Alle Strömungslinien als ein Netz mit laufenden Lichtschweifen */
export const createFlow = () => {
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      time: { value: 0 },
      power: { value: 0 },
    },
    vertexShader: `
      attribute float along;
      attribute float heat;
      attribute float part;
      attribute vec2 pace;
      uniform float time;
      varying float vHeat;
      varying float vPulse;
      varying float vFade;
      void main() {
        float run = fract(along / 30.0 - time * pace.x + pace.y);
        vPulse = pow(run, 2.2) * (1.0 - smoothstep(0.93, 1.0, run));
        vHeat = heat;
        vFade = smoothstep(0.0, 0.1, part) * (1.0 - smoothstep(0.9, 1.0, part));
        vec3 at = position + normal * (0.07 + vPulse * 0.27);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
      }`,
    fragmentShader: `
      uniform float power;
      varying float vHeat;
      varying float vPulse;
      varying float vFade;
      void main() {
        vec3 cold = vec3(0.36, 0.78, 1.0);
        vec3 mild = vec3(0.98, 0.86, 0.45);
        vec3 hot = vec3(1.0, 0.31, 0.13);
        vec3 color = vHeat < 0.45
          ? mix(cold, mild, smoothstep(0.08, 0.45, vHeat))
          : mix(mild, hot, smoothstep(0.45, 0.85, vHeat));
        float alpha = (0.1 + vPulse * 0.85) * vFade * power;
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(color, alpha);
      }`,
  })
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), material)
  mesh.frustumCulled = false
  mesh.renderOrder = 5
  mesh.visible = false

  const lay = (build: Build, climate: Climate) => {
    const RADIAL = 6
    const data = {
      position: [] as number[],
      normal: [] as number[],
      along: [] as number[],
      heat: [] as number[],
      part: [] as number[],
      pace: [] as number[],
    }
    const index: number[] = []
    const [p, t, side, up] = [0, 1, 2, 3].map(() => new THREE.Vector3())
    lanesOf(build, climate).forEach(({ points, speed }, lane) => {
      const curve = new THREE.CatmullRomCurve3(
        points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
        false,
        "centripetal"
      )
      const total = curve.getLength()
      const steps = Math.ceil(total / 1.1)
      const last = points.length - 1
      let length = 0
      const before = curve.getPoint(0)
      for (let i = 0; i <= steps; i++) {
        const k = i / steps
        curve.getPoint(k, p)
        curve.getTangent(k, t)
        length += p.distanceTo(before)
        before.copy(p)
        side.set(t.z, 0.01, -t.x).normalize()
        up.crossVectors(t, side).normalize()
        side.crossVectors(up, t)
        const at = Math.min(last - 1, Math.floor(k * last))
        const warmth =
          points[at][3] + (points[at + 1][3] - points[at][3]) * (k * last - at)
        for (let r = 0; r < RADIAL; r++) {
          const a = (r / RADIAL) * Math.PI * 2
          data.position.push(p.x, p.y, p.z)
          data.normal.push(
            side.x * Math.cos(a) + up.x * Math.sin(a),
            side.y * Math.cos(a) + up.y * Math.sin(a),
            side.z * Math.cos(a) + up.z * Math.sin(a)
          )
          data.along.push(length)
          data.heat.push(warmth)
          data.part.push(k)
          data.pace.push(speed, (lane * 0.618) % 1)
          if (!i) continue
          const q = data.along.length - 1
          const o = r ? q - 1 : q + RADIAL - 1
          index.push(q, o, q - RADIAL, o, o - RADIAL, q - RADIAL)
        }
      }
    })
    const geometry = new THREE.BufferGeometry()
    for (const [name, values] of Object.entries(data))
      geometry.setAttribute(
        name,
        new THREE.Float32BufferAttribute(
          values,
          name === "pace" ? 2 : name === "position" || name === "normal" ? 3 : 1
        )
      )
    geometry.setIndex(index)
    mesh.geometry.dispose()
    mesh.geometry = geometry
  }

  return {
    mesh,
    lay,
    /**
     * `power` ist das Ziel. Die Ströme blenden in etwa einer Drittelsekunde
     * dorthin über, statt beim Zerlegen schlagartig zu verschwinden.
     */
    tick: (seconds: number, power: number) => {
      material.uniforms.time.value += seconds
      const now = material.uniforms.power.value as number
      const step = seconds > 0 ? Math.min(1, seconds * 6) : 0
      material.uniforms.power.value = now + (power - now) * step
      mesh.visible = material.uniforms.power.value > 0.01
      return Math.abs(power - material.uniforms.power.value) > 0.01
    },
  }
}

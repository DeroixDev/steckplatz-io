import * as THREE from "three"

import { applyTheme, createMaterials, tileable } from "../kit"
import { createStage } from "../stage"

import { createHighlight, type Glow } from "./highlight"
import { type CameraKey, FANS_FROM, MOTIONS } from "./steps"
import { createWorld, type Snapshot } from "./world"

export type MarkView = {
  label: number
  x: number
  y: number
  shift: [number, number]
  on: boolean
}

type View = {
  target: THREE.Vector3
  yaw: number
  pitch: number
  distance: number
}
type Path = { item: THREE.Object3D; points: THREE.Vector3[] }
/** Gegriffenes Teil: seine Bahn auf dem Bildschirm, gleichmäßig über die Zeit */
export type Grip = { x: number; y: number }[]

const { clamp, lerp, degToRad: rad } = THREE.MathUtils
const ease = (k: number) => k * k * k * (k * (k * 6 - 15) + 10)
/** Für dieses Seitenverhältnis sind die Blickwinkel eingestellt */
const ASPECT = 4 / 3
/** So lange braucht die Kamera für einen Wechsel */
const TURN = 1.7
/** Stützstellen je Schritt, aus denen die Bahnen der Teile entstehen */
const SAMPLES = 48

/**
 * Zeigt die Bauschritte in einer durchgehenden Werkstatt. Es gibt nur eine
 * Bühne für die ganze Seite, weil Browser nur wenige WebGL-Flächen gleichzeitig
 * erlauben. Beim Wechsel des Schritts gibt es keinen Schnitt: Teile und Kamera
 * wandern von da, wo sie gerade sind, an den Anfang des nächsten Schritts.
 */
export const createPlayer = (canvas: HTMLCanvasElement) => {
  const { renderer, scene, camera, key, rim } = createStage(canvas)
  scene.environmentIntensity = 1.05
  renderer.toneMappingExposure = 1
  rim.color.set("#cfe9ff")
  rim.intensity = 1
  key.color.set("#fff3e2")
  const m = createMaterials()
  tileable(m)
  // Helles Gehäuse: darin sind dunkle Teile viel besser zu erkennen
  applyTheme(m, { light: true, glow: "#35e0c8" })
  m.shell.color.set("#d3dada")
  m.mesh.color.set("#d3dada")
  m.inner.color.set("#a3aeae")
  const world = createWorld(m)
  scene.add(world.space)
  scene.add(key.target)
  const highlight = createHighlight(renderer)

  let id = Object.keys(MOTIONS)[0]
  const eye = new THREE.Spherical()
  const point = new THREE.Vector3()
  const other = new THREE.Vector3()
  const view: View = {
    target: new THREE.Vector3(),
    yaw: 0,
    pitch: 40,
    distance: 100,
  }
  /** Eigene Drehung und eigener Zoom des Betrachters */
  const orbit = { yaw: 0, pitch: 0, zoom: 1 }
  let before: { snapshot: Snapshot; view: View } | null = null
  let spin = 0
  let current = 0
  const paths = new Map<string, Path[]>()

  const aim = ([, , , , space, at]: CameraKey, out: THREE.Vector3) => {
    out.set(...at)
    if (space !== "welt")
      (space === "rig" ? world.rig : world.pc).localToWorld(out)
    return out
  }

  /** Stellt alle Teile des Schritts auf Sekunde `t` */
  const pose = (t: number) => {
    const motion = MOTIONS[id]
    world.reset()
    motion.run(
      world,
      (from, to) => ease(clamp((t - from) / (to - from), 0, 1)),
      t
    )
    world.settle()
  }

  /** `blend` läuft beim Schrittwechsel von 0 bis 1 */
  const render = (t: number, dt = 0, blend = 1, shadows = true) => {
    world.clock += dt
    current = t
    pose(t)
    world.space.updateMatrixWorld(true)

    const keys = MOTIONS[id].camera
    let i = 0
    while (i < keys.length - 1 && t >= keys[i + 1][0] - TURN) i++
    const now = keys[i]
    const was = keys[Math.max(0, i - 1)]
    const k = i ? ease(clamp((t - now[0] + TURN) / TURN, 0, 1)) : 1
    aim(was, view.target).lerp(aim(now, other), k)
    view.yaw = lerp(was[1], now[1], k) + orbit.yaw
    view.pitch = lerp(was[2], now[2], k) + orbit.pitch
    view.distance = lerp(was[3], now[3], k) * orbit.zoom

    if (before && blend < 1) {
      const q = ease(blend)
      world.mix(before.snapshot, q)
      view.target.lerpVectors(before.view.target, view.target, q)
      view.yaw = lerp(before.view.yaw, view.yaw, q)
      view.pitch = lerp(before.view.pitch, view.pitch, q)
      view.distance = lerp(before.view.distance, view.distance, q)
    } else before = null
    world.apply()
    world.space.updateMatrixWorld(true)

    spin = lerp(
      spin,
      t > (FANS_FROM[id] ?? Infinity) ? 1 : 0,
      Math.min(1, dt * 1.6)
    )
    if (spin > 0.01)
      for (const { item, speed } of world.rotors)
        item.rotation.z += speed * 1.6 * spin * dt

    // Schmaler als 4:3 weicht die Kamera zurück, damit nichts abgeschnitten wird
    const distance = view.distance * Math.max(1, ASPECT / camera.aspect)
    view.pitch = clamp(view.pitch, 4, 88)
    eye.set(distance, rad(90 - view.pitch), rad(view.yaw))
    camera.position.setFromSpherical(eye).add(view.target)
    camera.near = distance * 0.08
    camera.far = Math.max(distance * 5, 700)
    camera.updateProjectionMatrix()
    camera.lookAt(view.target)
    camera.updateMatrixWorld()

    // Licht und Schatten rücken mit, damit Nahaufnahmen scharfe Schatten haben
    const reach = clamp(distance * 0.5, 14, 130)
    key.target.position.copy(view.target)
    key.position
      .copy(view.target)
      .add(point.set(0.42, 1, 0.5).multiplyScalar(130))
    const box = key.shadow.camera
    if (Math.abs(box.right - reach) > reach * 0.04) {
      Object.assign(box, {
        left: -reach,
        right: reach,
        top: reach,
        bottom: -reach,
        far: 400,
      })
      box.updateProjectionMatrix()
    }
    renderer.shadowMap.needsUpdate = shadows
    renderer.render(scene, camera)
    const fade = before ? Math.max(0, blend * 3 - 2) : 1
    highlight.draw(
      scene,
      camera,
      [
        ...world.glows.map((glow) => ({ ...glow, power: glow.power * fade })),
        // Am Anfang zeigt ein zarter Umriss, welches Teil sich bewegen lässt
        ...(!before && t < 0.02
          ? [{ item: first()?.item, power: 0.6, skip: world.parked }]
          : []),
      ].filter((glow): glow is Glow => !!glow.item)
    )
  }

  const marks = (t: number): MarkView[] =>
    MOTIONS[id].marks.map(([label, at, from, to, on, shift = [0, -34]]) => {
      point.set(...at)
      ;(on?.(world) ?? (id === "teile" ? world.space : world.rig)).localToWorld(
        point
      )
      point.project(camera)
      return {
        label,
        x: (point.x + 1) / 2,
        y: (1 - point.y) / 2,
        shift,
        on:
          !before &&
          t >= from &&
          t <= to &&
          Math.abs(point.x) < 0.98 &&
          Math.abs(point.y) < 0.98,
      }
    })

  // ---------- Teile greifen
  const still = new Set<THREE.Object3D>([
    ...world.arrows.flat(),
    ...world.hints,
    world.blob,
    world.good,
    world.bad,
    world.packing,
  ])
  /** Weg jedes beweglichen Teils durch den Raum, einmal je Schritt berechnet */
  const trace = () => {
    const known = paths.get(id)
    if (known) return known
    const items = [
      ...world.actors.filter((item) => !still.has(item)),
      ...Object.values(world.cablePlugs),
    ]
    const middle = new Map<THREE.Object3D, THREE.Vector3>()
    const list: Path[] = items.map((item) => ({ item, points: [] }))
    for (let i = 0; i <= SAMPLES; i++) {
      pose((i / SAMPLES) * MOTIONS[id].duration)
      world.apply()
      for (const { item, points } of list) {
        item.updateWorldMatrix(true, false)
        let local = middle.get(item)
        if (!local) {
          const bounds = new THREE.Box3().setFromObject(item)
          local = item.worldToLocal(bounds.getCenter(new THREE.Vector3()))
          if (bounds.isEmpty()) local.set(0, 0, 0)
          middle.set(item, local)
        }
        points.push(item.localToWorld(local.clone()))
      }
    }
    const moving = list.filter(({ points }) =>
      points.some((entry) => entry.distanceTo(points[0]) > 0.6)
    )
    paths.set(id, moving)
    // Zurück zu der Stelle, die gerade zu sehen ist
    pose(current)
    world.apply()
    world.space.updateMatrixWorld(true)
    return moving
  }
  const project = ({ points }: Path) =>
    points.map((entry) => {
      point.copy(entry).project(camera)
      return { x: (point.x + 1) / 2, y: (1 - point.y) / 2 }
    })
  const length = (line: Grip) =>
    line.reduce(
      (sum, { x, y }, i) =>
        i
          ? sum +
            Math.hypot((x - line[i - 1].x) * camera.aspect, y - line[i - 1].y)
          : 0,
      0
    )
  const ray = new THREE.Raycaster()
  const bounds = new THREE.Box3()

  /** Welches bewegliche Teil liegt unter dem Finger? Koordinaten 0 bis 1 */
  const grip = (x: number, y: number): Grip | null => {
    const list = trace()
    ray.setFromCamera(new THREE.Vector2(x * 2 - 1, 1 - y * 2), camera)
    let best: Grip | null = null
    let least = Infinity
    for (const path of list) {
      if (!path.item.visible) continue
      bounds.setFromObject(path.item).expandByScalar(view.distance * 0.012)
      if (!ray.ray.intersectBox(bounds, point)) continue
      const line = project(path)
      if (length(line) < 0.06) continue
      // Kleine Teile gewinnen gegen das große, auf dem sie sitzen
      const size = bounds.getSize(point).length()
      if (size < least) {
        least = size
        best = line
      }
    }
    return best
  }

  /** Wo man am Anfang anfassen kann: das Teil, das sich zuerst bewegt */
  const first = () => {
    let best: { item: THREE.Object3D; line: Grip } | null = null as {
      item: THREE.Object3D
      line: Grip
    } | null
    let soonest = Infinity
    let most = 0
    for (const path of trace()) {
      if (!path.item.visible || path.item === world.tool) continue
      const line = project(path)
      const way = length(line)
      const [{ x, y }] = line
      if (way < 0.06 || Math.abs(x - 0.5) > 0.47 || Math.abs(y - 0.5) > 0.47)
        continue
      const from = line.findIndex(
        (entry) => Math.hypot(entry.x - x, entry.y - y) > 0.015
      )
      if (from < soonest - 2 || (from <= soonest + 2 && way > most * 1.02)) {
        soonest = Math.min(from, soonest)
        most = way
        best = { item: path.item, line }
      }
    }
    // Hängt das Teil an etwas, das sich mitbewegt, ist das Ganze gemeint
    for (let up = best?.item.parent; best && up; up = up.parent) {
      const path = trace().find(({ item }) => item === up)
      if (!path) continue
      const line = project(path)
      if (length(line.slice(0, soonest + 6)) > 0.03)
        best = { item: path.item, line }
    }
    return best
  }
  const handle = (): { x: number; y: number } | null => {
    const best = first()
    return best && best.line[0]
  }

  return {
    canvas,
    orbit,
    render,
    marks,
    grip,
    handle,
    /** Lüfter laufen und Luft strömt, auch wenn die Zeit steht */
    alive: (t: number) => t > (FANS_FROM[id] ?? Infinity) || spin > 0.02,
    /** `flow`: vom jetzigen Bild aus weiterbewegen statt umzuschalten */
    show: (next: string, flow = false) => {
      before = flow
        ? {
            snapshot: world.snapshot(),
            view: { ...view, target: view.target.clone() },
          }
        : null
      id = next
      Object.assign(orbit, { yaw: 0, pitch: 0, zoom: 1 })
    },
    resize: (w: number, h: number, ratio: number) => {
      renderer.setPixelRatio(ratio)
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    },
  }
}

export type Player = ReturnType<typeof createPlayer>

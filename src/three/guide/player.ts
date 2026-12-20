import * as THREE from "three"

import { applyTheme, createMaterials, tileable } from "../kit"
import { createStage } from "../stage"

import { createHighlight, type Glow } from "./highlight"
import {
  type CameraKey,
  FANS_FROM,
  FOUND,
  MOTIONS,
  SEARCH_FAULTS,
  SEARCH_ROUNDS,
} from "./steps"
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

const { clamp, lerp, degToRad: rad } = THREE.MathUtils
const ease = (k: number) => k * k * k * (k * (k * 6 - 15) + 10)
/** Für dieses Seitenverhältnis sind die Blickwinkel eingestellt */
const ASPECT = 4 / 3
/** So lange braucht die Kamera für einen Wechsel */
const TURN = 1.7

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
  let before: { snapshot: Snapshot; view: View } | null = null
  let spin = 0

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
  /**
   * Eigener Blick nach dem Ende eines Schritts: Abweichung von der geplanten
   * Kamera. Ist sie nicht frei, gleitet sie zurück auf den gewollten Winkel.
   */
  const look = { yaw: 0, pitch: 0, zoom: 1 }
  let free = false
  const render = (t: number, dt = 0, blend = 1, shadows = true) => {
    world.clock += dt
    pose(t)
    world.space.updateMatrixWorld(true)

    const keys = MOTIONS[id].camera
    let i = 0
    while (i < keys.length - 1 && t >= keys[i + 1][0] - TURN) i++
    const now = keys[i]
    const was = keys[Math.max(0, i - 1)]
    const k = i ? ease(clamp((t - now[0] + TURN) / TURN, 0, 1)) : 1
    aim(was, view.target).lerp(aim(now, other), k)
    view.yaw = lerp(was[1], now[1], k)
    view.pitch = lerp(was[2], now[2], k)
    view.distance = lerp(was[3], now[3], k)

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

    if (!free && dt > 0) {
      const back = 1 - Math.exp(-dt * 3.2)
      look.yaw -= look.yaw * back
      look.pitch -= look.pitch * back
      look.zoom += (1 - look.zoom) * back
      if (
        Math.abs(look.yaw) + Math.abs(look.pitch) + Math.abs(look.zoom - 1) <
        0.01
      )
        Object.assign(look, { yaw: 0, pitch: 0, zoom: 1 })
    }
    // Schmaler als 4:3 weicht die Kamera zurück, damit nichts abgeschnitten wird
    const distance =
      view.distance * Math.max(1, ASPECT / camera.aspect) * look.zoom
    view.pitch = clamp(view.pitch, 4, 88)
    const pitch = clamp(view.pitch + look.pitch, 4, 88)
    eye.set(distance, rad(90 - pitch), rad(view.yaw + look.yaw))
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
      world.glows
        .map((glow) => ({ ...glow, power: glow.power * fade }))
        .filter((glow): glow is Glow => !!glow.item)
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

  /**
   * Weg des Teils, das sich in diesem Schritt am weitesten bewegt, so wie die
   * Kamera es gerade sieht. Für die Trockenübung: wer das Teil zieht, folgt
   * diesem Weg. Liefert Bildpunkte von 0 bis 1 und die Zeit dazu.
   */
  const track = (from: number, samples = 32) => {
    const { duration } = MOTIONS[id]
    type Spot = { t: number; p: [number, number] }
    const paths = new Map<THREE.Object3D, Spot[]>()
    const bounds = new THREE.Box3()
    const note = (item: THREE.Object3D, t: number, center: boolean) => {
      if (center) bounds.setFromObject(item).getCenter(point)
      else item.getWorldPosition(point)
      point.project(camera)
      if (!paths.has(item)) paths.set(item, [])
      paths.get(item)!.push({ t, p: [(point.x + 1) / 2, (1 - point.y) / 2] })
    }
    for (let i = 0; i <= samples; i++) {
      const t = from + ((duration - from) * i) / samples
      pose(t)
      world.apply()
      world.space.updateMatrixWorld(true)
      for (const item of world.actors) if (item.visible) note(item, t, false)
      // Hervorgehobene Teile drehen sich oft nur, etwa ein Hebel: dafür zählt
      // die Mitte ihrer Hülle statt ihres Drehpunkts
      for (const { item } of world.glows)
        if (item && !world.actors.includes(item)) note(item, t, true)
    }
    let best: Spot[] = []
    let most = 0
    for (const path of paths.values()) {
      if (path.length < 3) continue
      let length = 0
      for (let i = 1; i < path.length; i++)
        length += Math.hypot(
          path[i].p[0] - path[i - 1].p[0],
          (path[i].p[1] - path[i - 1].p[1]) / camera.aspect
        )
      if (length > most) [most, best] = [length, path]
    }
    return {
      points: best.map(({ p }) => p),
      times: best.map(({ t }) => t),
      length: most,
    }
  }

  // ---------- Suchbild
  const ray = new THREE.Raycaster()
  const ndc = new THREE.Vector2()
  const hull = new THREE.Box3()
  const ball = new THREE.Sphere()
  const round = () => SEARCH_ROUNDS[Number(id.split("-")[1]) - 1] ?? []

  /**
   * Welcher Fehler liegt unter dem Punkt (0 bis 1 im Bild)? Jeder Fehler ist
   * eine Kugel um seine Teile, dazu etwas Spielraum für Finger.
   */
  const pick = (x: number, y: number) => {
    ray.setFromCamera(ndc.set(x * 2 - 1, 1 - y * 2), camera)
    const height =
      2 *
      camera.position.distanceTo(view.target) *
      Math.tan(rad(camera.fov / 2))
    // Rund 5 % der Bildhöhe, so trifft auch ein Finger kleine Teile
    const slack = height * 0.05
    // Noch offene Fehler gehen vor: liegen zwei übereinander, ist der
    // gefundene sonst im Weg
    let best: string | null = null
    let closest = 1
    let done: string | null = null
    let near = 1
    for (const fault of round()) {
      hull.makeEmpty()
      for (const item of SEARCH_FAULTS[fault].items(world))
        hull.expandByObject(item)
      if (hull.isEmpty()) continue
      hull.getBoundingSphere(ball)
      const score =
        ray.ray.distanceToPoint(ball.center) /
        (Math.min(ball.radius, 9) + slack)
      if (FOUND.has(fault)) {
        if (score < near) [near, done] = [score, fault]
      } else if (score < closest) [closest, best] = [score, fault]
    }
    return best ?? done
  }

  /** Gefundene Fehler: neue beginnen jetzt, sich zu beheben */
  const setFound = (ids: string[]) => {
    for (const fault of [...FOUND.keys()])
      if (!ids.includes(fault)) FOUND.delete(fault)
    for (const fault of ids)
      if (!FOUND.has(fault)) FOUND.set(fault, world.clock)
  }

  return {
    canvas,
    render,
    pick,
    setFound,
    /** Umschauen erlauben (Ende des Schritts) oder zurückgleiten lassen */
    setFree: (on: boolean) => {
      free = on
    },
    /** Blick drehen in Grad und zoomen als Faktor */
    look: (yaw: number, pitch: number, zoom = 1) => {
      look.yaw += yaw
      look.pitch = clamp(look.pitch + pitch, -70, 70)
      look.zoom = clamp(look.zoom * zoom, 0.45, 2.2)
    },
    /** Gleitet der Blick noch zurück? */
    returning: () =>
      !free &&
      Math.abs(look.yaw) + Math.abs(look.pitch) + Math.abs(look.zoom - 1) > 0,
    marks,
    track,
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

import * as THREE from "three"

import { applyTheme, createMaterials, tileable } from "../kit"
import { createStage } from "../stage"

import { type CameraKey, FANS_FROM, MOTIONS } from "./steps"
import { createWorld } from "./world"

export type MarkView = {
  label: number
  x: number
  y: number
  shift: [number, number]
  on: boolean
}

const ease = (k: number) => k * k * k * (k * (k * 6 - 15) + 10)
const rad = THREE.MathUtils.degToRad
/** Für dieses Seitenverhältnis sind die Kamerafahrten eingestellt */
const ASPECT = 4 / 3

/**
 * Spielt die Bauschritte ab. Es gibt nur eine Bühne für die ganze Seite, weil
 * Browser nur wenige WebGL-Flächen gleichzeitig erlauben. Sie wandert in den
 * Schritt, der gerade zu sehen ist.
 */
export const createPlayer = (canvas: HTMLCanvasElement) => {
  const { renderer, scene, camera, key, rim } = createStage(canvas)
  scene.environmentIntensity = 1.15
  renderer.toneMappingExposure = 1.02
  rim.color.set("#e6f1ef")
  rim.intensity = 1.1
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

  let id = Object.keys(MOTIONS)[0]
  const eye = new THREE.Spherical()
  const target = new THREE.Vector3()
  const other = new THREE.Vector3()
  const point = new THREE.Vector3()
  const orbit = { yaw: 0, pitch: 0 }

  const aim = ([, , , , space, at]: CameraKey, out: THREE.Vector3) => {
    out.set(...at)
    if (space !== "welt")
      (space === "rig" ? world.rig : world.pc).localToWorld(out)
    return out
  }

  /** Stellt Szene und Kamera auf Sekunde `t` ein und zeichnet */
  const render = (t: number, dt = 0, shadows = true) => {
    const motion = MOTIONS[id]
    world.reset()
    m.glow.emissiveIntensity = 0
    m.blade.emissiveIntensity = 0
    motion.run(
      world,
      (from, to) => ease(THREE.MathUtils.clamp((t - from) / (to - from), 0, 1)),
      t
    )
    world.space.updateMatrixWorld(true)
    if (t > (FANS_FROM[id] ?? Infinity))
      for (const { item, speed } of world.rotors)
        item.rotation.z += speed * 1.6 * dt

    const keys = motion.camera
    let i = 0
    while (i < keys.length - 2 && t > keys[i + 1][0]) i++
    const [a, b] = [keys[i], keys[Math.min(i + 1, keys.length - 1)]]
    const span = b[0] - a[0] || 1
    const raw = THREE.MathUtils.clamp((t - a[0]) / span, 0, 1)
    const k = raw * raw * (3 - 2 * raw)
    aim(a, target).lerp(aim(b, other), k)
    const mix = (n: 1 | 2 | 3) => THREE.MathUtils.lerp(a[n], b[n], k)
    // Schmaler als 4:3 weicht die Kamera zurück, damit nichts abgeschnitten wird
    const distance = mix(3) * Math.max(1, ASPECT / camera.aspect)
    const pitch = THREE.MathUtils.clamp(mix(2) + orbit.pitch, 3, 88)
    eye.set(distance, rad(90 - pitch), rad(mix(1) + orbit.yaw))
    camera.position.setFromSpherical(eye).add(target)
    camera.near = distance * 0.08
    camera.far = distance * 5
    camera.updateProjectionMatrix()
    camera.lookAt(target)
    camera.updateMatrixWorld()

    // Licht und Schatten rücken mit, damit Nahaufnahmen scharfe Schatten haben
    const reach = THREE.MathUtils.clamp(distance * 0.42, 14, 90)
    key.target.position.copy(target)
    key.position.copy(target).add(point.set(0.36, 1, 0.5).multiplyScalar(90))
    const box = key.shadow.camera
    if (Math.abs(box.right - reach) > reach * 0.04) {
      Object.assign(box, {
        left: -reach,
        right: reach,
        top: reach,
        bottom: -reach,
      })
      box.updateProjectionMatrix()
    }
    renderer.shadowMap.needsUpdate = shadows
    renderer.render(scene, camera)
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
          t >= from &&
          t <= to &&
          Math.abs(point.x) < 0.98 &&
          Math.abs(point.y) < 0.98,
      }
    })

  return {
    canvas,
    orbit,
    render,
    marks,
    show: (next: string) => {
      id = next
      orbit.yaw = orbit.pitch = 0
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

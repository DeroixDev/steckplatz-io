import * as THREE from "three"

/**
 * Lässt ein Objekt weich auftauchen oder verschwinden, statt es hart
 * ein- und auszuschalten. Materialien teilen sich viele Teile, deshalb bekommt
 * jedes Mesh beim Überblenden eine eigene durchsichtige Kopie, die es danach
 * wieder abgibt.
 *
 * Die Deckkraft folgt einer Gammakurve: das Auge nimmt Helligkeit nicht
 * linear wahr, mit `f^2.2` wirkt das Ein- und Ausblenden gleichmäßig.
 */
type Entry = {
  base: THREE.Material | THREE.Material[]
  fade: THREE.Material | THREE.Material[]
  /** Ursprüngliche Deckkraft je Material */
  alpha: number[]
}
const cache = new WeakMap<THREE.Mesh, Entry>()

const list = (m: THREE.Material | THREE.Material[]) =>
  Array.isArray(m) ? m : [m]

const curve = (f: number) => {
  const s = f * f * (3 - 2 * f)
  return Math.pow(s, 2.2)
}

export const setFade = (root: THREE.Object3D, amount: number) => {
  const f = Math.min(1, Math.max(0, amount))
  root.visible = f > 0.003
  if (!root.visible) return
  const alpha = curve(f)
  root.traverse((child) => {
    const mesh = child as THREE.Mesh
    if (!mesh.isMesh) return
    let entry = cache.get(mesh)
    if (f >= 0.997) {
      if (entry && mesh.material === entry.fade) mesh.material = entry.base
      return
    }
    // Neu anlegen, wenn das Mesh inzwischen ein anderes Material trägt
    if (
      !entry ||
      (mesh.material !== entry.fade && mesh.material !== entry.base)
    ) {
      const base = mesh.material
      const copies = list(base).map((material) => {
        const copy = material.clone()
        copy.transparent = true
        return copy
      })
      entry = {
        base,
        fade: Array.isArray(base) ? copies : copies[0],
        alpha: list(base).map((material) => material.opacity),
      }
      cache.set(mesh, entry)
    }
    list(entry.fade).forEach((material, i) => {
      if (material instanceof THREE.ShaderMaterial) {
        // Lichtsäume und Luftströme rechnen selbst, sie verschwinden zuerst
        material.visible = f > 0.5
        return
      }
      material.opacity = entry.alpha[i] * alpha
      // Fast unsichtbare Flächen sollen nichts dahinter verdecken
      material.depthWrite = alpha > 0.6
    })
    mesh.material = entry.fade
  })
}

/** Weicher Übergang von 0 nach 1 zwischen zwei Werten */
export const ramp = (value: number, from: number, to: number) => {
  const k = Math.min(1, Math.max(0, (value - from) / (to - from)))
  return k * k * (3 - 2 * k)
}

/** Gibt allen Meshes darunter ihr eigenes Material zurück, ohne die Sichtbarkeit anzufassen */
export const clearFade = (root: THREE.Object3D) =>
  root.traverse((child) => {
    const mesh = child as THREE.Mesh
    const entry = mesh.isMesh ? cache.get(mesh) : undefined
    if (entry && mesh.material === entry.fade) mesh.material = entry.base
  })

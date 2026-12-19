import * as THREE from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"

/** Licht und Spiegelungen wie im Fotostudio, ohne Bilddateien */
export const createStage = (canvas: HTMLCanvasElement) => {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  })
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture
  scene.environmentIntensity = 0.75
  pmrem.dispose()

  const key = new THREE.DirectionalLight("#fff4e8", 2.6)
  key.position.set(38, 62, 70)
  key.castShadow = true
  key.shadow.mapSize.set(2048, 2048)
  Object.assign(key.shadow.camera, {
    left: -55,
    right: 55,
    top: 55,
    bottom: -55,
    near: 10,
    far: 200,
  })
  key.shadow.bias = -0.0006
  key.shadow.normalBias = 0.06
  const rim = new THREE.DirectionalLight("#7fd6cc", 1.6)
  rim.position.set(-60, 30, -40)
  const fill = new THREE.DirectionalLight("#ffc79a", 0.7)
  fill.position.set(-40, 5, 60)
  scene.add(key, rim, fill)

  const camera = new THREE.PerspectiveCamera(26, 1, 5, 600)
  // Schatten ändern sich nur, wenn Teile wandern, nicht bei jedem Bild
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true
  return { renderer, scene, camera }
}

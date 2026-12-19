import * as THREE from "three"

/** Dunkles Studio mit großen Softboxen: gibt Metall klare Glanzkanten */
const studio = () => {
  const room = new THREE.Scene()
  room.background = new THREE.Color("#59686b")
  const panel = (
    [w, h]: [number, number],
    at: [number, number, number],
    color: string,
    power: number
  ) => {
    const item = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(power),
        side: THREE.DoubleSide,
      })
    )
    item.position.set(...at)
    item.lookAt(0, 0, 0)
    room.add(item)
  }
  panel([9, 5], [0, 9, 3], "#ffffff", 5)
  panel([3, 9], [-9, 2, 4], "#dff5f1", 4)
  panel([2.2, 8], [8, 3, 6], "#fff0e0", 5)
  panel([10, 3], [-2, 1, 11], "#ffffff", 2.4)
  panel([8, 3], [3, 3, -10], "#8fdcd2", 2.4)
  panel([14, 14], [0, -9, 0], "#3a4a4c", 1)
  return room
}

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
  scene.environment = pmrem.fromScene(studio(), 0.02).texture
  scene.environmentIntensity = 1.15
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
  return { renderer, scene, camera, key, rim, fill }
}

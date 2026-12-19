import * as THREE from "three"

export type Glow = {
  item: THREE.Object3D
  power: number
  /** Was darunter hängt, aber nicht dazugehört */
  skip?: Set<THREE.Object3D>
}

/** Ebene, auf der nur das steht, was gerade leuchten soll */
const LAYER = 3

/**
 * Hebt Teile mit einer weichen Kontur hervor. Die Teile werden einmal als helle
 * Fläche in ein kleines Bild gezeichnet, daraus entstehen Kante und Schein.
 * Das kostet für ein Gehäuse genauso wenig wie für eine Schraube.
 */
export const createHighlight = (renderer: THREE.WebGLRenderer) => {
  const target = new THREE.WebGLRenderTarget(2, 2, {
    samples: 4,
    type: THREE.UnsignedByteType,
  })
  const flat = new THREE.MeshBasicMaterial({
    side: THREE.DoubleSide,
    toneMapped: false,
  })
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      mask: { value: target.texture },
      pixel: { value: new THREE.Vector2() },
    },
    vertexShader: `
      varying vec2 at;
      void main() {
        at = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: `
      uniform sampler2D mask;
      uniform vec2 pixel;
      varying vec2 at;
      void main() {
        float inside = texture2D(mask, at).r;
        float edge = 0.0;
        float shine = 0.0;
        for (int i = 0; i < 16; i++) {
          float a = float(i) * 0.392699;
          vec2 d = vec2(cos(a), sin(a)) * pixel;
          edge = max(edge, texture2D(mask, at + d * 2.6).r);
          shine += texture2D(mask, at + d * 6.0).r * 0.45;
          shine += texture2D(mask, at + d * 11.0).r * 0.33;
          shine += texture2D(mask, at + d * 17.0).r * 0.22;
        }
        shine /= 16.0;
        float line = clamp(edge - inside, 0.0, 1.0);
        float halo = shine * (1.0 - inside) * 0.8;
        float alpha = max(max(line, halo), inside * 0.07);
        if (alpha < 0.004) discard;
        vec3 color = mix(vec3(1.0, 0.5, 0.16), vec3(1.0, 0.86, 0.66), line);
        gl_FragColor = vec4(color, alpha);
      }`,
  })
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
  quad.frustumCulled = false
  const overlay = new THREE.Scene()
  overlay.add(quad)
  const still = new THREE.Camera()
  const size = new THREE.Vector2()
  const before = new THREE.Color()

  return {
    /** Nach dem eigentlichen Bild aufrufen */
    draw: (scene: THREE.Scene, camera: THREE.Camera, glows: Glow[]) => {
      const list = glows.filter(({ power }) => power > 0.01)
      if (!list.length) return
      renderer.getDrawingBufferSize(size)
      const ratio = renderer.getPixelRatio()
      const [w, h] = [Math.ceil(size.x / 2), Math.ceil(size.y / 2)]
      if (target.width !== w || target.height !== h) target.setSize(w, h)
      material.uniforms.pixel.value.set(ratio / size.x, ratio / size.y)

      const { autoClear } = renderer
      const alpha = renderer.getClearAlpha()
      renderer.getClearColor(before)
      renderer.setClearColor(0x000000, 0)
      renderer.setRenderTarget(target)
      renderer.clear()
      renderer.autoClear = false
      scene.overrideMaterial = flat
      camera.layers.set(LAYER)
      for (const { item, power, skip } of list) {
        flat.color.setScalar(1).multiplyScalar(Math.min(1, power))
        const lit: THREE.Object3D[] = []
        const mark = (child: THREE.Object3D) => {
          if (!child.visible || (child !== item && skip?.has(child))) return
          child.layers.enable(LAYER)
          lit.push(child)
          child.children.forEach(mark)
        }
        mark(item)
        renderer.render(scene, camera)
        lit.forEach((child) => child.layers.disable(LAYER))
      }
      camera.layers.set(0)
      scene.overrideMaterial = null
      renderer.setRenderTarget(null)
      renderer.setClearColor(before, alpha)
      renderer.render(overlay, still)
      renderer.autoClear = autoClear
    },
  }
}

/** Unsichtbarer Körper, der nur als Umriss aufleuchtet */
export const ghost = (geometry: THREE.BufferGeometry) => {
  const item = new THREE.Mesh(geometry)
  item.layers.disableAll()
  return item
}

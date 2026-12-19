import * as THREE from "three"

import { paint, random, wordmark } from "./kit"

export type Film = {
  group: THREE.Group
  /** 0 klebt, 1 ist ganz abgezogen und aus dem Weg */
  peel: (k: number) => void
}

const filmTexture = (w: number, l: number) =>
  paint(Math.round(l * 110), Math.round(w * 110), (ctx, cw, ch) => {
    ctx.fillStyle = "rgba(150,205,245,.2)"
    ctx.fillRect(0, 0, cw, ch)
    // Feine Knicke und Luftblasen
    const rnd = random(11)
    for (let i = 0; i < 46; i++) {
      const [x, y] = [rnd() * cw, rnd() * ch]
      ctx.strokeStyle = `rgba(255,255,255,${0.05 + rnd() * 0.14})`
      ctx.lineWidth = 1 + rnd() * 2
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(
        x + rnd() * 90 - 45,
        y + rnd() * 60 - 30,
        x + rnd() * 190 - 95,
        y + rnd() * 110 - 55
      )
      ctx.stroke()
    }
    // Aufdruck in Wiederholung
    ctx.translate(cw / 2, ch / 2)
    ctx.rotate(-0.32)
    const [sw, sh] = [190, 22]
    for (let i = -9; i <= 9; i++)
      for (let j = -5; j <= 5; j++) {
        ctx.save()
        ctx.translate(j * 250 + (i % 2) * 125 - sw / 2, i * 64)
        ctx.globalAlpha = 0.62
        if (i % 2) wordmark("#ffffff")(ctx, sw, sh)
        else {
          ctx.fillStyle = "#ffffff"
          ctx.font = "700 20px Inter, Helvetica, Arial, sans-serif"
          ctx.fillText("VOR DEM EINBAU ABZIEHEN", -20, 16)
        }
        ctx.restore()
      }
  })

/**
 * Dünne Schutzfolie, liegt in der x-y-Ebene und zeigt nach +z. Beim Abziehen
 * rollt sie sich von der Lasche (-x) her auf, statt als Platte wegzuklappen.
 */
export const film = (length: number, width: number, tab = 1.3): Film => {
  const group = new THREE.Group()
  const skin = new THREE.MeshPhysicalMaterial({
    map: filmTexture(width, length),
    transparent: true,
    roughness: 0.16,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    side: THREE.DoubleSide,
    depthWrite: false,
  })
  const grip = new THREE.MeshPhysicalMaterial({
    color: "#f07a32",
    transparent: true,
    opacity: 0.86,
    roughness: 0.3,
    clearcoat: 0.6,
    side: THREE.DoubleSide,
  })
  const make = (
    from: number,
    to: number,
    w: number,
    steps: number,
    material: THREE.Material
  ) => {
    const geometry = new THREE.PlaneGeometry(to - from, w, steps, 8)
    const flat = geometry.attributes.position.clone()
    for (let i = 0; i < flat.count; i++)
      flat.setX(i, flat.getX(i) + (from + to) / 2)
    const mesh = new THREE.Mesh(geometry, material)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.frustumCulled = false
    group.add(mesh)
    return { geometry, flat }
  }
  // Längs gemessen ab der Laschenspitze
  const total = length + tab
  const sheets = [
    make(tab, total, width, 72, skin),
    make(0, tab + 0.15, width * 0.42, 14, grip),
  ]
  const R = Math.min(0.85, length * 0.16)
  const bend = 2.35
  const arc = R * bend

  const peel = (k: number) => {
    const pull = THREE.MathUtils.clamp(k / 0.82, 0, 1)
    const front = pull * (total + 0.01)
    // Frei: in Zugrichtung wegfliegen
    const free = THREE.MathUtils.smoothstep(k, 0.8, 1) * 16
    for (const { geometry, flat } of sheets) {
      const pos = geometry.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const u = flat.getX(i)
        const v = flat.getY(i)
        const s = front - u
        let [x, z] = [u, 0.012]
        if (s > 0) {
          const a = Math.min(s / R, bend)
          const rest = Math.max(0, s - arc)
          // Die freie Bahn hängt leicht durch
          const sag = Math.sin(Math.min(rest / 7, 1) * Math.PI) * 0.35
          x = front - R * Math.sin(a) - rest * Math.cos(bend) - sag * 0.4
          z = 0.012 + R * (1 - Math.cos(a)) + rest * Math.sin(bend) - sag
          z += Math.sin(v * 1.6 + s * 0.8) * 0.04 * Math.min(s, 1)
        }
        pos.setXYZ(i, x - tab - length / 2 + free * 0.7, v, z + free)
      }
      pos.needsUpdate = true
      geometry.computeVertexNormals()
    }
    group.visible = k < 0.995
  }
  peel(0)
  return { group, peel }
}

import * as THREE from "three"

import {
  add,
  box,
  decal,
  type Line,
  paint,
  plate,
  random,
  ribbons,
  roundRect,
  sign,
  wordmark,
} from "../kit"

/** Kantenlänge der quadratischen Platte in cm */
export const TABLE = 260
const THICK = 4.2

/** Helles Eichenholz aus verleimten Stäben */
const wood = () =>
  paint(2048, 2048, (ctx, w, h) => {
    const rnd = random(41)
    const staves = 13
    const sh = h / staves
    for (let s = 0; s < staves; s++) {
      // Jeder Stab besteht aus zwei bis drei Stücken mit eigener Färbung
      let x = -rnd() * w * 0.4
      while (x < w) {
        const len = w * (0.35 + rnd() * 0.45)
        const base = 30 + rnd() * 5
        const lum = 40 + rnd() * 6
        ctx.fillStyle = `hsl(${base} 46% ${lum}%)`
        ctx.fillRect(x, s * sh, len, sh)
        ctx.save()
        ctx.beginPath()
        ctx.rect(x, s * sh, len, sh)
        ctx.clip()
        for (let i = 0; i < 70; i++) {
          const y = s * sh + rnd() * sh
          ctx.strokeStyle = `hsla(${24 + rnd() * 8} 48% ${20 + rnd() * 14}% / ${0.05 + rnd() * 0.16})`
          ctx.lineWidth = 0.6 + rnd() * 2.4
          const bow = (rnd() - 0.5) * 26
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.bezierCurveTo(
            x + len * 0.3,
            y + bow,
            x + len * 0.7,
            y - bow,
            x + len,
            y + (rnd() - 0.5) * 12
          )
          ctx.stroke()
        }
        // Kurze Poren
        ctx.fillStyle = "rgba(92,58,28,.2)"
        for (let i = 0; i < 260; i++)
          ctx.fillRect(x + rnd() * len, s * sh + rnd() * sh, 5 + rnd() * 18, 1)
        ctx.restore()
        ctx.fillStyle = "rgba(84,52,24,.38)"
        ctx.fillRect(x + len - 1, s * sh, 1.6, sh)
        x += len
      }
      ctx.fillStyle = "rgba(84,52,24,.34)"
      ctx.fillRect(0, s * sh - 1, w, 1.6)
    }
  })

/**
 * Große quadratische Arbeitsplatte mit petrolfarbener Werkmatte. Oberfläche
 * der Matte liegt auf y = 0.
 */
export const table = () => {
  const g = new THREE.Group()
  const half = TABLE / 2
  const map = wood()
  const top = new THREE.MeshStandardMaterial({
    map,
    roughness: 0.6,
    envMapIntensity: 0.5,
  })
  const edge = new THREE.MeshStandardMaterial({
    color: "#8f6032",
    roughness: 0.7,
    envMapIntensity: 0.5,
  })
  const slab = plate(
    roundRect(-half, -half, TABLE, TABLE, 5) as THREE.Shape,
    THICK,
    0.35,
    12
  )
  const { uv, position } = slab.attributes
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, position.getX(i) / TABLE + 0.5, position.getY(i) / TABLE + 0.5)
  const board = new THREE.Mesh(slab, [top, edge])
  board.rotation.x = -Math.PI / 2
  board.position.y = -THICK - 0.3
  board.receiveShadow = true
  g.add(board)
  // Multiplex-Kante
  const ply = new THREE.MeshStandardMaterial({
    color: "#5f3d1e",
    roughness: 0.8,
  })
  for (let i = 0; i < 4; i++)
    for (let side = 0; side < 4; side++) {
      const a = (side * Math.PI) / 2
      add(
        g,
        box(TABLE - 10, 0.22, 0.1, 0),
        ply,
        Math.sin(a) * (half + 0.34),
        -1.2 - i * 0.82,
        Math.cos(a) * (half + 0.34),
        [0, a, 0]
      ).castShadow = false
    }

  // Werkmatte, so groß wie der Arbeitsbereich
  const [mw, mh] = [196, 124]
  const mat = new THREE.Group()
  mat.rotation.x = -Math.PI / 2
  mat.position.set(-6, 0, 4)
  const felt = new THREE.MeshStandardMaterial({
    color: "#0a3a3a",
    roughness: 0.92,
    envMapIntensity: 0.45,
  })
  const sheet = new THREE.Mesh(
    plate(
      roundRect(-mw / 2, -mh / 2, mw, mh, 3.5) as THREE.Shape,
      0.3,
      0.08,
      10
    ),
    felt
  )
  sheet.position.z = -0.3
  sheet.receiveShadow = true
  mat.add(sheet)
  const lines: Line[] = []
  const [x0, y0] = [-mw / 2 + 6, -mh / 2 + 6]
  const [x1, y1] = [-x0, -y0]
  for (let x = x0; x <= x1 + 0.1; x += 8)
    lines.push({
      width: 0.09,
      color: "#11504f",
      points: [
        [x, y0],
        [x, y1],
      ],
    })
  for (let y = y0; y <= y1 + 0.1; y += 8)
    lines.push({
      width: 0.09,
      color: "#11504f",
      points: [
        [x0, y],
        [x1, y],
      ],
    })
  lines.push({
    width: 0.28,
    color: "#2c8079",
    points: [
      [x0, y0],
      [x1, y0],
      [x1, y1],
      [x0, y1],
      [x0, y0],
    ],
  })
  // Zentimetermaß an der Vorderkante
  for (let x = x0; x <= x1 + 0.01; x += 1) {
    const n = Math.round(x - x0)
    lines.push({
      width: 0.07,
      color: "#2c8079",
      points: [
        [x, y0],
        [x, y0 - (n % 10 ? (n % 5 ? 0.7 : 1.1) : 1.7)],
      ],
    })
  }
  const grid = new THREE.Mesh(
    ribbons(lines),
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.95,
      envMapIntensity: 0.4,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    })
  )
  grid.position.z = 0.012
  grid.receiveShadow = true
  mat.add(grid)
  decal(mat, 34, 4, wordmark("#2c8079", "#f0a26a"), [x1 - 21, y0 + 6, 0.03])
  decal(mat, 9, 9, sign(null, "#f0a26a", "#2c8079"), [x0 + 8, y0 + 8.4, 0.03])
  g.add(mat)
  return g
}

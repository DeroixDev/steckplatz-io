import * as THREE from "three"

import type { Pc } from "./pc"

/**
 * B-Roll: 15 Sekunden automatische Kamerafahrt wie für Social Media.
 *
 * Die Kamera wird nicht frei bewegt, sondern über Posen geführt: ein Zielpunkt,
 * Blickwinkel, sichtbare Breite am Ziel, Brennweite, Rollwinkel und Stärke der
 * Fischaugen-Verzerrung. Jeder Shot geht von einer Pose in eine andere, mit
 * Easing, zwischen den Shots gibt es harte Schnitte. Alle Maße hängen am
 * Gehäuse, so passt dieselbe Fahrt zu kleinen und großen Türmen.
 */

export const BROLL_SECONDS = 15
/** Rückkehr in die Ansicht von vorher */
const RETURN_SECONDS = 1.1

const rad = (deg: number) => (deg * Math.PI) / 180
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const ease = {
  /** Weich hinein, weich heraus */
  io: (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * k),
  /** Schnell los, sanft auslaufend */
  out: (k: number) => 1 - (1 - k) ** 3,
  /** Fast gleichmäßig, nur die Enden gerundet, für Slider */
  glide: (k: number) => k * k * k * (k * (k * 6 - 15) + 10),
}

type Pose = {
  at: THREE.Vector3
  yaw: number
  pitch: number
  /** Sichtbare Breite am Ziel in Welteinheiten */
  wide: number
  fov: number
  roll: number
  bulge: number
}
type Shot = {
  name: string
  len: number
  from: Pose
  to: Pose
  ease: (k: number) => number
}

const pose = (
  at: THREE.Vector3 | [number, number, number],
  yaw: number,
  pitch: number,
  wide: number,
  fov: number,
  roll = 0,
  bulge = 0
): Pose => ({
  at: Array.isArray(at) ? new THREE.Vector3(...at) : at.clone(),
  yaw,
  pitch,
  wide,
  fov,
  roll,
  bulge,
})

export type Spots = {
  center: THREE.Vector3
  half: THREE.Vector3
  /** Mitte der Grafikkarte und ihre längste Kante */
  card: THREE.Vector3
  cardLength: number
  /** Ein Lüfter an der Front und einer auf der Karte */
  frontFan: THREE.Vector3
  cardFan: THREE.Vector3
  /** Faustmaß für kleine und große Gehäuse, 1 bei einem Mini-Tower */
  scale: number
}

/** Misst Gehäuse, Karte und Lüfter. Vorher Teile zusammenschieben. */
export const measure = (pc: Pc): Spots => {
  pc.root.updateWorldMatrix(true, true)
  const shell = new THREE.Box3().setFromObject(pc.parts.gehaeuse.group)
  const gpu = new THREE.Box3().setFromObject(pc.parts.grafikkarte.group)
  const center = shell.getCenter(new THREE.Vector3())
  const half = shell.getSize(new THREE.Vector3()).multiplyScalar(0.5)
  const card = gpu.getCenter(new THREE.Vector3())
  const cardSize = gpu.getSize(new THREE.Vector3())
  const fans = pc.fans()
  const nearMid = (a: { at: THREE.Vector3 }, b: { at: THREE.Vector3 }) =>
    Math.abs(a.at.y - center.y) - Math.abs(b.at.y - center.y)
  const front = fans
    .filter(({ normal, at }) => Math.abs(normal.x) > 0.7 && at.x > center.x)
    .sort(nearMid)[0]
  const onCard = fans
    .filter(({ at }) => gpu.clone().expandByScalar(2).containsPoint(at))
    .sort((a, b) => b.at.z - a.at.z)[0]
  return {
    center,
    half,
    card,
    cardLength: Math.max(cardSize.x, cardSize.y, cardSize.z),
    frontFan:
      front?.at.clone() ??
      new THREE.Vector3(center.x + half.x * 0.9, center.y, center.z),
    cardFan: onCard?.at.clone() ?? card.clone(),
    scale: half.x / 21,
  }
}

/** Die Shot-Liste, 15 Sekunden in Summe */
const shotsFor = (s: Spots, calm: boolean): Shot[] => {
  const { center: c, half, scale: k } = s
  const L = half.x * 2
  const R = Math.hypot(half.x, half.y, half.z) * 0.92
  const mid = (x: number, y = 0.05) =>
    pose([c.x + half.x * x, c.y + half.y * y, c.z], 20, 5, L * 1.3, 34)

  if (calm) {
    // Wenig Bewegung, wenige Schnitte: drei lange, ruhige Einstellungen
    return [
      {
        name: "Slider",
        len: 5,
        from: mid(-0.3),
        to: { ...mid(0.3), pitch: 3 },
        ease: ease.io,
      },
      {
        name: "Langsamer Orbit",
        len: 5,
        from: pose(c, 10, 10, R * 2.5, 30),
        to: pose(c, 46, 14, R * 2.5, 30),
        ease: ease.io,
      },
      {
        name: "Heranfahren",
        len: 5,
        from: pose(s.card, -18, 6, s.cardLength * 2.2, 30),
        to: pose(s.card, -10, 4, s.cardLength * 1.5, 30),
        ease: ease.io,
      },
    ]
  }

  return [
    {
      name: "Fischauge an der Front",
      len: 2.4,
      from: pose(s.frontFan, 62, 5, 56 * k, 100, 8, 0.55),
      to: pose(s.frontFan, 44, 9, 36 * k, 104, 4, 0.6),
      ease: ease.out,
    },
    {
      name: "Slider an der Glasseite",
      len: 2.7,
      from: mid(-0.5, 0.1),
      to: { ...mid(0.5, 0.1), pitch: 2 },
      ease: ease.glide,
    },
    {
      name: "Schräg auf die Karte",
      len: 2.6,
      from: pose(s.card, -30, -9, s.cardLength * 1.8, 44, -13),
      to: pose(s.card, -12, -3, s.cardLength * 1.3, 44, -9),
      ease: ease.out,
    },
    {
      name: "Fischauge an der Karte",
      len: 2.4,
      from: pose(s.cardFan, 30, 14, 32 * k, 108, 8, 0.6),
      to: pose(s.cardFan, -8, 8, 21 * k, 108, 14, 0.65),
      ease: ease.io,
    },
    {
      name: "Reveal von hinten",
      len: 2.8,
      from: pose([c.x, c.y + half.y * 0.05, c.z], -100, 24, L * 1.2, 30, -4),
      to: pose([c.x, c.y + half.y * 0.05, c.z], 30, 9, R * 2.5, 30, 0),
      ease: ease.io,
    },
    {
      name: "Orbit",
      len: 2.1,
      from: pose(c, 30, 12, R * 2.1, 28, 4),
      to: pose(c, 78, 16, R * 2.3, 28, 0),
      ease: ease.out,
    },
  ]
}

// ---------- Nachbearbeitung: Fischauge, Hintergrund, Tonwerte

const quadVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }`

/**
 * Das Bild kommt erst in ein eigenes Ziel und wird dann verzerrt auf die
 * Leinwand gezeichnet. Tonwerte und Farbraum macht dieser Schritt, weil
 * three.js sie beim Zeichnen in ein Ziel auslässt. Den Hintergrund malt er
 * ebenfalls, damit auch ein aufgenommenes Video nicht durchsichtig ist.
 */
const quadFragment = /* glsl */ `
  uniform sampler2D tScene;
  uniform float bulge;
  uniform float aspect;
  uniform float plain;
  uniform vec3 bgNear;
  uniform vec3 bgMid;
  uniform vec3 bgFar;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    p.x *= aspect;
    float r2 = dot(p, p);
    float corner = aspect * aspect + 1.0;
    // Tonnenverzeichnung, die Ecken bleiben stehen, die Mitte wird größer
    vec2 q = p * (1.0 + bulge * r2) / (1.0 + bulge * corner);
    q.x /= aspect;
    vec2 uv = q * 0.5 + 0.5;
    vec4 scene = texture2D(tScene, uv);

    // Hintergrund wie der Verlauf hinter der Leinwand
    vec2 at = (vUv - vec2(0.5, 0.58)) * vec2(aspect, 1.0);
    float far = length(vec2(0.5 * aspect, 0.58));
    float d = clamp(length(at) / far, 0.0, 1.0);
    vec3 bg = d < 0.55 ? mix(bgNear, bgMid, d / 0.55) : mix(bgMid, bgFar, (d - 0.55) / 0.45);
    bg = mix(bg, bgFar * 0.5, plain);

    vec3 color = scene.rgb + bg * (1.0 - scene.a);
    float edge = smoothstep(0.55, 1.5, sqrt(r2 / corner) * 1.6);
    gl_FragColor = vec4(color * (1.0 - 0.32 * edge), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`

type Deps = {
  renderer: THREE.WebGLRenderer
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  /** Brennweite der normalen Ansicht */
  baseFov: number
  calm: boolean
}

export const createBroll = ({
  renderer,
  scene,
  camera,
  baseFov,
  calm,
}: Deps) => {
  const coarse = window.matchMedia("(pointer: coarse)").matches
  const target = new THREE.WebGLRenderTarget(2, 2, {
    type: THREE.HalfFloatType,
    samples: coarse ? 2 : 4,
  })
  const uniforms = {
    tScene: { value: target.texture },
    bulge: { value: 0 },
    aspect: { value: 1 },
    plain: { value: 0 },
    bgNear: { value: new THREE.Color("#2b5557") },
    bgMid: { value: new THREE.Color("#12282b") },
    bgFar: { value: new THREE.Color("#0a1618") },
  }
  const quad = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: quadVertex,
      fragmentShader: quadFragment,
      depthTest: false,
      depthWrite: false,
    })
  )
  quad.frustumCulled = false
  const post = new THREE.Scene()
  post.add(quad)
  const flat = new THREE.Camera()
  const size = new THREE.Vector2()

  let shots: Shot[] = []
  let shell = new THREE.Box3()
  let t0 = 0
  /** Feste Zeit für Prüfbilder, sonst läuft die Uhr */
  let fixed: number | null = null
  let phase: "aus" | "spielt" | "zurueck" = "aus"
  let back = {
    from: 0,
    pos: new THREE.Vector3(),
    quat: new THREE.Quaternion(),
    fov: 0,
    bulge: 0,
  }

  const cur = {
    at: new THREE.Vector3(),
    spot: new THREE.Vector3(),
    dir: new THREE.Vector3(),
  }
  const margin = 7
  const keepOut = (pos: THREE.Vector3) => {
    const box = shell.clone().expandByScalar(margin)
    if (!box.containsPoint(pos)) return pos
    // Auf dem kürzesten Weg aus dem Blech heraus
    const pushes: [number, "x" | "y" | "z", number][] = [
      [pos.x - box.min.x, "x", box.min.x],
      [box.max.x - pos.x, "x", box.max.x],
      [pos.y - box.min.y, "y", box.min.y],
      [box.max.y - pos.y, "y", box.max.y],
      [pos.z - box.min.z, "z", box.min.z],
      [box.max.z - pos.z, "z", box.max.z],
    ]
    const [, axis, value] = pushes.sort((a, b) => a[0] - b[0])[0]
    pos[axis] = value
    return pos
  }

  const place = (p: Pose) => {
    const tan = Math.tan(rad(p.fov / 2)) * Math.min(1, camera.aspect)
    const dist = p.wide / 2 / tan
    const phi = rad(90 - p.pitch)
    const theta = rad(p.yaw)
    cur.dir.set(
      Math.sin(phi) * Math.sin(theta),
      Math.cos(phi),
      Math.sin(phi) * Math.cos(theta)
    )
    camera.position.copy(p.at).addScaledVector(cur.dir, dist)
    keepOut(camera.position)
    camera.up.set(0, 1, 0)
    camera.lookAt(p.at)
    camera.rotateZ(rad(p.roll))
    if (camera.fov !== p.fov) {
      camera.fov = p.fov
      camera.updateProjectionMatrix()
    }
    uniforms.bulge.value = p.bulge
  }

  const blend = (a: Pose, b: Pose, k: number): Pose => ({
    at: a.at.clone().lerp(b.at, k),
    yaw: lerp(a.yaw, b.yaw, k),
    pitch: lerp(a.pitch, b.pitch, k),
    wide: lerp(a.wide, b.wide, k),
    fov: lerp(a.fov, b.fov, k),
    roll: lerp(a.roll, b.roll, k),
    bulge: lerp(a.bulge, b.bulge, k),
  })

  const shotAt = (t: number) => {
    let start = 0
    for (const shot of shots) {
      if (t < start + shot.len || shot === shots[shots.length - 1]) {
        const k = Math.min(1, Math.max(0, (t - start) / shot.len))
        return blend(shot.from, shot.to, shot.ease(k))
      }
      start += shot.len
    }
    return shots[0].from
  }

  const sync = () => {
    renderer.getDrawingBufferSize(size)
    if (target.width !== size.x || target.height !== size.y)
      target.setSize(size.x, size.y)
    uniforms.aspect.value = size.x / Math.max(1, size.y)
  }

  return {
    get phase() {
      return phase
    },
    /** 0 bis 1 über die ganze Fahrt, -1 wenn nichts läuft */
    progress: () =>
      phase === "spielt" ? Math.min(1, elapsed() / BROLL_SECONDS) : -1,
    start: (spots: Spots, studio: boolean, bounds: THREE.Box3) => {
      shots = shotsFor(spots, calm)
      shell = bounds.clone()
      uniforms.plain.value = studio ? 0 : 1
      t0 = performance.now()
      phase = "spielt"
    },
    /** Zeit der Fahrt festhalten, nur für Prüfbilder */
    freeze: (seconds: number | null) => {
      fixed = seconds
    },
    /** Beendet die Fahrt und blendet in die normale Ansicht zurück */
    stop: (now: number) => {
      if (phase !== "spielt") return
      back = {
        ...back,
        from: now,
        pos: camera.position.clone(),
        quat: camera.quaternion.clone(),
        fov: camera.fov,
        bulge: uniforms.bulge.value,
      }
      phase = "zurueck"
    },
    /**
     * Setzt die Kamera für dieses Bild. Die normale Ansicht steht dann schon in
     * `camera`, beim Zurückblenden dient sie als Ziel. Liefert `false`, sobald
     * alles vorbei ist.
     */
    frame: (now: number) => {
      if (phase === "spielt") {
        const t = fixed ?? (now - t0) / 1000
        place(shotAt(Math.min(t, BROLL_SECONDS)))
        return t >= BROLL_SECONDS ? ("ende" as const) : ("spielt" as const)
      }
      if (phase === "zurueck") {
        const k = Math.min(1, (now - back.from) / 1000 / RETURN_SECONDS)
        const e = ease.io(k)
        const goal = {
          pos: camera.position.clone(),
          quat: camera.quaternion.clone(),
        }
        camera.position.lerpVectors(back.pos, goal.pos, e)
        camera.quaternion.copy(back.quat).slerp(goal.quat, e)
        const fov = lerp(back.fov, baseFov, e)
        if (camera.fov !== fov) {
          camera.fov = fov
          camera.updateProjectionMatrix()
        }
        uniforms.bulge.value = lerp(back.bulge, 0, e)
        if (k >= 1) {
          phase = "aus"
          camera.fov = baseFov
          camera.updateProjectionMatrix()
          return "aus" as const
        }
        return "zurueck" as const
      }
      return "aus" as const
    },
    /** Zeichnet über das Zwischenbild auf die Leinwand */
    render: () => {
      sync()
      renderer.setRenderTarget(target)
      renderer.render(scene, camera)
      renderer.setRenderTarget(null)
      renderer.render(post, flat)
    },
    dispose: () => {
      target.dispose()
      quad.geometry.dispose()
      quad.material.dispose()
    },
  }

  function elapsed() {
    return fixed ?? (performance.now() - t0) / 1000
  }
}

export type Broll = ReturnType<typeof createBroll>

// ---------- Aufnahme als Video

/** Bevorzugt mp4, wo der Browser es aufnehmen kann, sonst webm */
const pickType = () => {
  if (typeof MediaRecorder === "undefined") return null
  return (
    [
      "video/mp4;codecs=avc1",
      "video/mp4",
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm",
    ].find((type) => MediaRecorder.isTypeSupported(type)) ?? null
  )
}

export const canRecord = () =>
  typeof HTMLCanvasElement !== "undefined" &&
  "captureStream" in HTMLCanvasElement.prototype &&
  pickType() !== null

export type Clip = {
  url: string
  type: string
  ext: "mp4" | "webm"
  bytes: number
}

/** Nimmt die Leinwand auf. `finish(false)` verwirft die Aufnahme. */
export const recordCanvas = (
  canvas: HTMLCanvasElement,
  done: (clip: Clip | null) => void
) => {
  const type = pickType()
  if (!type) return null
  const parts: Blob[] = []
  let keep = true
  const recorder = new MediaRecorder(canvas.captureStream(), {
    mimeType: type,
    videoBitsPerSecond: 8_000_000,
  })
  recorder.ondataavailable = (e) => e.data.size && parts.push(e.data)
  recorder.onstop = () => {
    if (!keep || !parts.length) return done(null)
    const blob = new Blob(parts, { type: type.split(";")[0] })
    done({
      url: URL.createObjectURL(blob),
      type: blob.type,
      ext: blob.type.includes("mp4") ? "mp4" : "webm",
      bytes: blob.size,
    })
  }
  recorder.start()
  return {
    finish: (save: boolean) => {
      keep = save
      if (recorder.state !== "inactive") recorder.stop()
    },
  }
}

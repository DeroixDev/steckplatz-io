import * as THREE from "three"

import type { Pc } from "./pc"

/**
 * B-Roll: 15 Sekunden automatische Kamerafahrt wie ein Social-Media-Edit.
 *
 * Etwa 15 kurze Clips mit harten Schnitten. Jeder Clip führt die Kamera von
 * einer Einstellung zur nächsten: Kameraposition, Blickpunkt, Brennweite,
 * Rollwinkel und Stärke der Fischaugen-Verzerrung, dazu eine Beschleunigungs-
 * kurve (Speed-Ramp). Die Fahrten folgen den Linien der Bauteile, Maße und
 * Orte kommen aus dem Modell. So passen sie zu kleinen und großen Gehäusen.
 */

export const BROLL_SECONDS = 15
/** Rückkehr in die Ansicht von vorher */
const RETURN_SECONDS = 1.1
/** Abstand der Kamera zum Gehäuse. Die Near-Plane sinkt dafür auf 1. */
const MARGIN = 2.6
const NEAR = 1

const rad = (deg: number) => (deg * Math.PI) / 180
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const ease = {
  /** Weich hinein, weich heraus */
  io: (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * k),
  /** Schnell los, lange auslaufend */
  out: (k: number) => 1 - (1 - k) ** 3,
  /** Sehr schnell los, fast stehend am Ende */
  hard: (k: number) => 1 - (1 - k) ** 5,
  /** Langsam an, dann beschleunigt in den Schnitt */
  in: (k: number) => k ** 2.4,
  /** Kräftig in der Mitte, Enden gerundet */
  snap: (k: number) => k * k * k * (k * (k * 6 - 15) + 10),
}

type Key = {
  pos: THREE.Vector3
  look: THREE.Vector3
  fov: number
  roll: number
  bulge: number
}
type Shot = {
  name: string
  len: number
  from: Key
  to: Key
  ease: (k: number) => number
  /** Wischunschärfe in den Schnitt: Stärke und Richtung in Grad */
  whip?: { amount: number; angle: number }
}

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)

export type Spots = {
  shell: THREE.Box3
  card: THREE.Box3
  cooler: THREE.Box3
  ram: THREE.Box3
  psu: THREE.Box3
  cpu: THREE.Box3
  cable: THREE.Box3
  center: THREE.Vector3
  half: THREE.Vector3
  frontFan: THREE.Vector3
  cardFan: THREE.Vector3
  rearFan: THREE.Vector3
  /** Faustmaß für kleine und große Gehäuse, 1 bei einem Mini-Tower */
  scale: number
}

/** Misst Gehäuse, Teile und Lüfter. Vorher alles zusammenschieben. */
export const measure = (pc: Pc): Spots => {
  pc.root.updateWorldMatrix(true, true)
  const box = (object: THREE.Object3D | undefined) =>
    new THREE.Box3().setFromObject(object ?? pc.root)
  const shell = box(pc.parts.gehaeuse.group)
  const center = shell.getCenter(new THREE.Vector3())
  const half = shell.getSize(new THREE.Vector3()).multiplyScalar(0.5)
  // Fehlt ein Teil oder ist seine Hülle leer, dient ein Bereich im Gehäuse
  const region = (
    found: THREE.Box3,
    fx: [number, number],
    fy: [number, number]
  ) => {
    if (!found.isEmpty()) return found
    const at = (f: number, axis: "x" | "y") =>
      lerp(shell.min[axis], shell.max[axis], f)
    return new THREE.Box3(
      V(at(fx[0], "x"), at(fy[0], "y"), center.z - 2),
      V(at(fx[1], "x"), at(fy[1], "y"), center.z + 2)
    )
  }
  const card = region(box(pc.parts.grafikkarte.group), [0.2, 0.8], [0.35, 0.5])
  const cooler = region(box(pc.parts.kuehler.group), [0.3, 0.55], [0.5, 0.9])
  const ram = region(box(pc.parts.ram.group), [0.55, 0.62], [0.6, 0.9])
  const psu = region(box(pc.parts.netzteil.group), [0.1, 0.9], [0.02, 0.2])
  const cpu = region(box(pc.parts.cpu.group), [0.4, 0.5], [0.6, 0.7])
  const wires = pc.root.children.find((item) => item.userData.zone === "kabel")
  const cable = region(box(wires), [0.2, 0.8], [0.2, 0.8])

  const fans = pc.fans()
  const nearMid = (a: { at: THREE.Vector3 }, b: { at: THREE.Vector3 }) =>
    Math.abs(a.at.y - center.y) - Math.abs(b.at.y - center.y)
  const front = fans
    .filter(({ normal, at }) => Math.abs(normal.x) > 0.7 && at.x > center.x)
    .sort(nearMid)[0]
  const rear = fans
    .filter(({ normal, at }) => Math.abs(normal.x) > 0.7 && at.x < center.x)
    .sort((a, b) => b.at.y - a.at.y)[0]
  const onCard = fans
    .filter(({ at }) => card.clone().expandByScalar(2).containsPoint(at))
    .sort((a, b) => b.at.z - a.at.z)[0]
  return {
    shell,
    card,
    cooler,
    ram,
    psu,
    cpu,
    cable,
    center,
    half,
    frontFan:
      front?.at.clone() ?? V(center.x + half.x * 0.9, center.y, center.z),
    cardFan: onCard?.at.clone() ?? card.getCenter(new THREE.Vector3()),
    rearFan:
      rear?.at.clone() ??
      V(center.x - half.x * 0.9, center.y + half.y * 0.5, center.z),
    scale: half.x / 21,
  }
}

/** Die Clip-Liste, 15 Sekunden in Summe */
const shotsFor = (s: Spots, calm: boolean, aspect: number): Shot[] => {
  const { center: c, half, shell, scale: k } = s
  const R = Math.hypot(half.x, half.y, half.z) * 0.92
  /** Die Kamera fährt knapp vor dem Glas, dort ist sie dem Innenleben am nächsten */
  const glass = shell.max.z + MARGIN
  const point = (b: THREE.Box3, fx: number, fy: number, fz = 0.5) =>
    V(
      lerp(b.min.x, b.max.x, fx),
      lerp(b.min.y, b.max.y, fy),
      lerp(b.min.z, b.max.z, fz)
    )
  const key = (
    pos: THREE.Vector3,
    look: THREE.Vector3,
    fov: number,
    roll = 0,
    bulge = 0
  ): Key => ({ pos, look, fov, roll, bulge })
  /** Auf der Glasebene, um `x` und `y` versetzt zum Blickpunkt */
  const glassAt = (look: THREE.Vector3, x: number, y: number) =>
    V(look.x + x, look.y + y, glass)
  /** Kugelkoordinaten um einen Punkt, `wide` ist die sichtbare Breite */
  const orbit = (
    at: THREE.Vector3,
    yaw: number,
    pitch: number,
    wide: number,
    fov: number
  ) => {
    const dist = wide / 2 / (Math.tan(rad(fov / 2)) * Math.min(1, aspect))
    const phi = rad(90 - pitch)
    const theta = rad(yaw)
    return at
      .clone()
      .add(
        V(
          Math.sin(phi) * Math.sin(theta),
          Math.cos(phi),
          Math.sin(phi) * Math.cos(theta)
        ).multiplyScalar(dist)
      )
  }
  /**
   * Linie durch ein Teil entlang der längeren Kante in der Ansicht. Liefert
   * Anfang, Ende und die Richtung quer dazu, damit die Kamera schräg steht.
   */
  const line = (b: THREE.Box3, from = 0.08, to = 0.92, reverse = false) => {
    const size = b.getSize(V())
    const flat = size.x >= size.y
    const a = flat ? point(b, from, 0.5) : point(b, 0.5, from)
    const z = flat ? point(b, to, 0.5) : point(b, 0.5, to)
    const side = flat ? V(0, 1) : V(1, 0)
    return reverse ? { a: z, b: a, side } : { a, b: z, side }
  }
  /** Fahrt entlang einer Linie, die Kamera mitten im Schrägblick */
  const follow = (
    name: string,
    len: number,
    b: THREE.Box3,
    o: {
      reverse?: boolean
      lean: number
      fov: [number, number]
      roll: [number, number]
      ease: Shot["ease"]
    }
  ): Shot => {
    const { a, b: z, side } = line(b, 0.08, 0.92, o.reverse)
    const lean = side.clone().multiplyScalar(o.lean)
    return {
      name,
      len,
      from: key(glassAt(a, lean.x, lean.y), a, o.fov[0], o.roll[0]),
      to: key(glassAt(z, lean.x * 0.6, lean.y * 0.6), z, o.fov[1], o.roll[1]),
      ease: o.ease,
    }
  }

  const heroFrom = orbit(c, 70, 10, R * 1.5, 28)
  const hero = (): Shot => ({
    name: "Hero",
    len: 2.25,
    from: key(heroFrom, c, 28, 5),
    to: key(orbit(c, 28, 13, R * 2.15, 28), c, 28, 0),
    ease: ease.out,
  })

  if (calm) {
    // Wenig Bewegung, wenige Schnitte: drei lange, ruhige Einstellungen
    const gc = point(s.card, 0.5, 0.5)
    return [
      {
        name: "Orbit",
        len: 5,
        from: key(orbit(c, 10, 10, R * 2.5, 30), c, 30),
        to: key(orbit(c, 46, 14, R * 2.5, 30), c, 30),
        ease: ease.io,
      },
      {
        name: "Heranfahren",
        len: 5,
        from: key(orbit(gc, -18, 6, s.card.getSize(V()).x * 2.2, 30), gc, 30),
        to: key(orbit(gc, -10, 4, s.card.getSize(V()).x * 1.5, 30), gc, 30),
        ease: ease.io,
      },
      {
        name: "Hero",
        len: 5,
        from: key(orbit(c, 60, 10, R * 2.3, 28), c, 28),
        to: key(orbit(c, 30, 13, R * 2.3, 28), c, 28),
        ease: ease.io,
      },
    ]
  }

  const f = s.frontFan
  const fc = s.cardFan
  const rr = s.rearFan
  const cooler = s.cooler
  const coolerA = point(cooler, 0.5, 0.1)
  const coolerB = point(cooler, 0.5, 0.92)
  const edgeTop = V(shell.max.x - 1, shell.max.y - 4, shell.max.z - 1)
  const edgeBottom = V(shell.max.x - 1, shell.min.y + 4, shell.max.z - 1)
  const wire = s.cable
  const wa = point(wire, 0.1, 0.9)
  const wb = point(wire, 0.9, 0.1)
  const psuA = point(s.psu, 0.1, 0.85)
  const psuB = point(s.psu, 0.9, 0.2)
  const cpu = point(s.cpu, 0.5, 0.5)
  const gcard = point(s.card, 0.5, 0.5)
  const topEdgeA = V(shell.min.x + 3, shell.max.y, shell.max.z)
  const topEdgeB = V(shell.max.x - 3, shell.max.y, shell.max.z)

  return [
    // 1 Fischauge an der Front, schnell herein
    {
      name: "Fischauge Front",
      len: 0.9,
      from: key(f.clone().add(V(16 * k, 5 * k, 10 * k)), f, 105, 14, 0.6),
      to: key(f.clone().add(V(7 * k, -2 * k, 4 * k)), f, 108, 4, 0.65),
      ease: ease.hard,
    },
    // 2 Kartenlänge entlang, von unten, beschleunigend
    follow("Karte entlang", 0.8, s.card, {
      lean: -7,
      fov: [62, 56],
      roll: [-8, -18],
      ease: ease.in,
    }),
    // 3 Speicherriegel hinauf
    follow("RAM hinauf", 0.7, s.ram, {
      lean: 6,
      fov: [50, 46],
      roll: [10, 18],
      ease: ease.snap,
    }),
    // 4 Kühlerlamellen nach oben, länger und weicher
    {
      name: "Kühlerlamellen",
      len: 1.1,
      from: key(glassAt(coolerA, 8, 2), coolerA, 56, -14),
      to: key(glassAt(coolerB, 4, -1), coolerB, 50, 8),
      ease: ease.io,
    },
    // 5 Wischer von der Karte zum Kühler
    {
      name: "Wischer",
      len: 0.45,
      from: key(
        V(c.x + half.x * 0.3, c.y - half.y * 0.2, glass + 4),
        gcard,
        60,
        -4
      ),
      to: key(
        V(c.x + half.x * 0.3, c.y - half.y * 0.2, glass + 4),
        coolerB,
        60,
        6
      ),
      ease: ease.snap,
      whip: { amount: 0.05, angle: 55 },
    },
    // 6 Gehäusekante hinunter
    {
      name: "Kante hinunter",
      len: 1,
      from: key(edgeTop.clone().add(V(5, 3, 5)), edgeTop, 72, 20),
      to: key(edgeBottom.clone().add(V(5, 3, 5)), edgeBottom, 72, 26),
      ease: ease.in,
    },
    // 7 Kabelstrang folgen, diagonal durchs Bild
    {
      name: "Kabelstrang",
      len: 1.2,
      from: key(glassAt(wa, -4, 4), wa, 58, 10),
      to: key(glassAt(wb, -3, 3), wb, 52, -12),
      ease: ease.io,
    },
    // 8 Kartenhaube zurück, enger und steiler
    follow("Kartenhaube", 1, s.card, {
      reverse: true,
      lean: 6,
      fov: [46, 38],
      roll: [18, 10],
      ease: ease.out,
    }),
    // 9 Netzteilabdeckung diagonal
    {
      name: "Netzteil",
      len: 0.8,
      from: key(glassAt(psuA, -6, 5), psuA, 54, -12),
      to: key(glassAt(psuB, -4, 4), psuB, 48, -20),
      ease: ease.hard,
    },
    // 10 Fischauge am Kartenlüfter
    {
      name: "Fischauge Karte",
      len: 0.9,
      from: key(V(fc.x - 9 * k, fc.y + 7 * k, glass), fc, 108, 8, 0.6),
      to: key(V(fc.x + 5 * k, fc.y - 3 * k, glass), fc, 110, 18, 0.7),
      ease: ease.io,
    },
    // 11 Heranfahren an den Prozessor, Roll läuft aus
    {
      name: "Prozessor",
      len: 0.9,
      from: key(glassAt(cpu, -12, 9), cpu, 62, 16),
      to: key(glassAt(cpu, -3, 2), cpu, 36, 0),
      ease: ease.hard,
    },
    // 12 Glaskante entlang, Fischauge
    {
      name: "Glaskante",
      len: 1,
      from: key(
        topEdgeA.clone().add(V(0, 2, 3)),
        topEdgeA.clone().add(V(7, -13, -2)),
        100,
        -20,
        0.5
      ),
      to: key(
        topEdgeB.clone().add(V(0, 2, 3)),
        topEdgeB.clone().add(V(-7, -13, -2)),
        100,
        -8,
        0.55
      ),
      ease: ease.snap,
    },
    // 13 Wischer am Heck
    {
      name: "Heck",
      len: 0.7,
      from: key(V(shell.min.x - MARGIN - 4, rr.y + 3, rr.z + 8), rr, 66, 12),
      to: key(
        V(shell.min.x - MARGIN - 4, rr.y + 3, rr.z + 8),
        V(shell.min.x, rr.y - half.y * 0.6, rr.z - 4),
        66,
        -6
      ),
      ease: ease.snap,
      whip: { amount: 0.05, angle: 80 },
    },
    // 14 Bogen um die Karte, Vordergrund schiebt sich vorbei
    {
      name: "Bogen",
      len: 1.3,
      from: key(
        orbit(gcard, -42, -6, s.card.getSize(V()).x * 1.1, 52),
        gcard,
        52,
        -8
      ),
      to: key(
        orbit(gcard, 2, 9, s.card.getSize(V()).x * 0.9, 52),
        gcard,
        52,
        8
      ),
      ease: ease.io,
    },
    hero(),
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
  uniform vec2 blur;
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
    if (dot(blur, blur) > 0.0) {
      // Wischunschärfe: zwölf Proben entlang der Bewegung, sonst Geisterbilder
      scene = vec4(0.0);
      for (int i = 0; i < 12; i++)
        scene += texture2D(tScene, uv + blur * (float(i) / 11.0 - 0.5));
      scene /= 12.0;
    }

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
    blur: { value: new THREE.Vector2() },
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

  const baseNear = camera.near
  const keepOut = (pos: THREE.Vector3) => {
    const box = shell.clone().expandByScalar(MARGIN)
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

  const place = (p: Key, whip: Shot["whip"], k: number) => {
    camera.position.copy(p.pos)
    keepOut(camera.position)
    camera.up.set(0, 1, 0)
    camera.lookAt(p.look)
    camera.rotateZ(rad(p.roll))
    if (camera.fov !== p.fov || camera.near !== NEAR) {
      camera.fov = p.fov
      camera.near = NEAR
      camera.updateProjectionMatrix()
    }
    uniforms.bulge.value = p.bulge
    // Wischer: Unschärfe wächst zur Mitte des Clips und fällt wieder ab
    if (whip) {
      const power = whip.amount * Math.sin(Math.PI * k) ** 1.5
      const a = rad(whip.angle + p.roll)
      uniforms.blur.value.set(
        Math.cos(a) * power,
        Math.sin(a) * power * uniforms.aspect.value
      )
    } else uniforms.blur.value.set(0, 0)
  }

  const blend = (a: Key, b: Key, k: number): Key => ({
    pos: a.pos.clone().lerp(b.pos, k),
    look: a.look.clone().lerp(b.look, k),
    fov: lerp(a.fov, b.fov, k),
    roll: lerp(a.roll, b.roll, k),
    bulge: lerp(a.bulge, b.bulge, k),
  })

  /** Setzt die Kamera auf den Stand der Fahrt zur Zeit `t` */
  const shotAt = (t: number) => {
    let start = 0
    for (const shot of shots) {
      if (t < start + shot.len || shot === shots[shots.length - 1]) {
        const k = Math.min(1, Math.max(0, (t - start) / shot.len))
        return place(blend(shot.from, shot.to, shot.ease(k)), shot.whip, k)
      }
      start += shot.len
    }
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
      shots = shotsFor(spots, calm, camera.aspect)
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
        shotAt(Math.min(t, BROLL_SECONDS))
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
        uniforms.blur.value.set(0, 0)
        if (k >= 1) {
          phase = "aus"
          camera.near = baseNear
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

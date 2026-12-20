import { type RefObject, useEffect, useRef, useState } from "react"

import { describe } from "@/data/builds-3d"
import { PARTS_3D } from "@/data/parts-3d"

import { type Lighting, LIGHTING_DEFAULT, lightingMoves } from "@/lib/sandbox"
import type { Climate } from "@/three/airflow"
import type { Clip } from "@/three/broll"
import type { Check } from "@/three/fit"
import type { PartId, Rig } from "@/three/pc"

export type PcSettings = {
  selected: PartId | null
  /** 0 zusammengebaut, 1 ganz auseinandergezogen */
  explode: number
  light: boolean
  glow: string | null
  /** PC läuft: Lüfter drehen hoch, Luft strömt */
  spinning: boolean
  /** Licht im Raum, aus bleibt nur die Beleuchtung des PCs */
  studio: boolean
  /** Strömungslinien zeigen, solange der PC läuft */
  airy: boolean
  build: Rig
  /** Farben und Effekte je Zone, ohne Angabe leuchtet alles in `glow` */
  lighting?: Lighting
}

export type SceneValues = {
  now: Climate
  before: Climate | null
  checks: Check[]
}

export type BrollOptions = {
  record: boolean
  /** Die Fahrt ist vorbei und die Kamera wieder in der alten Ansicht */
  onEnd: () => void
  /** Die Aufnahme liegt als Datei vor */
  onClip: (clip: Clip) => void
}

type Api = {
  apply: (settings: PcSettings) => { climate: Climate; checks: Check[] }
  look: (yaw: number, pitch: number) => void
  zoom: (factor: number) => void
  /** Im Vollbild gehören Mausrad und zwei Finger dem Modell statt der Seite */
  setFree: (free: boolean) => void
  /** B-Roll starten oder beenden, Fortschritt von 0 bis 1 oder -1 im Ruhezustand */
  broll: {
    start: (options: BrollOptions) => boolean
    stop: () => void
    running: () => boolean
    progress: () => number
  }
  dispose: () => void
}

const rad = (deg: number) => (deg * Math.PI) / 180

/** Lädt three.js erst hier nach, damit andere Seiten leicht bleiben */
const start = async (
  canvas: HTMLCanvasElement,
  initial: PcSettings,
  onPick: (id: PartId) => void
): Promise<Api> => {
  const [
    THREE,
    { OrbitControls },
    { createPc },
    { createStage },
    { createBroll, measure, recordCanvas },
  ] = await Promise.all([
    import("three"),
    import("three/examples/jsm/controls/OrbitControls.js"),
    import("@/three/pc"),
    import("@/three/stage"),
    import("@/three/broll"),
  ])

  const { renderer, scene, camera, key, rim, fill } = createStage(canvas)
  const baseFov = camera.fov
  const room = [key, rim, fill].map((lamp) => ({ lamp, full: lamp.intensity }))
  const pc = createPc(initial, initial.build)
  scene.add(pc.root)

  const controls = new OrbitControls(camera, canvas)
  Object.assign(controls, {
    enablePan: false,
    // Mausrad und Fingerwisch nach oben sollen die Seite scrollen
    enableZoom: false,
    enableDamping: true,
    dampingFactor: 0.08,
    minPolarAngle: 0.25,
    maxPolarAngle: Math.PI - 0.25,
    rotateSpeed: 0.8,
  })
  canvas.style.touchAction = "pan-y"

  let settings = initial
  let fresh = true
  let explode = initial.explode
  let zoom = 1
  /** Laufende Kamerafahrt, endet sobald jemand selbst dreht */
  let flight: { yaw: number; pitch: number } | null = null
  const focus = new THREE.Vector3()
  const goal = { focus: new THREE.Vector3(), distance: 140 }
  let distance = 170
  const offset = new THREE.Spherical(1, rad(78), rad(32))
  camera.position.setFromSpherical(offset)
  const bounds = new THREE.Box3()
  const size = new THREE.Vector3()

  const aim = () => {
    const tan = Math.tan(rad(baseFov / 2))
    if (settings.selected) {
      pc.setExplode(0)
      bounds.setFromObject(pc.parts[settings.selected].group)
      pc.setExplode(explode)
      bounds.getCenter(goal.focus)
      const radius = bounds.getSize(size).length() / 2
      goal.distance = (radius * 1.06) / (tan * Math.min(1, camera.aspect))
    } else {
      goal.focus.set(0, 0, settings.explode * 17)
      const radius = pc.reach() + settings.explode * 15
      goal.distance =
        (radius * 1.04) / (tan * Math.min(1, camera.aspect * 1.12))
    }
  }

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    aim()
    wake()
  }

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  let frame = 0
  let visible = true
  let last = 0
  let awake = 0
  const broll = createBroll({ renderer, scene, camera, baseFov, calm })
  /** Läuft B-Roll (auch beim Zurückblenden), gilt eigene Beleuchtung und Dunkelheit */
  let cine = false
  let recorder: ReturnType<typeof recordCanvas> = null
  let onEnd: (() => void) | null = null
  /** Der Fingerdruck, der B-Roll beendet hat, soll kein Teil auswählen */
  let swallow = false
  const lightingFor = (next: PcSettings): Lighting =>
    next.lighting ??
    (next.glow
      ? {
          ...LIGHTING_DEFAULT,
          all: { color: next.glow, effect: "statisch" },
        }
      : { ...LIGHTING_DEFAULT, on: false })
  /** Eigenes Licht für B-Roll: läuft bei dir schon ein Effekt, bleibt er */
  const cineLighting = (next: PcSettings): Lighting => {
    const own = lightingFor(next)
    return own.on && lightingMoves(own)
      ? own
      : {
          ...LIGHTING_DEFAULT,
          all: { color: "#35e0c8", effect: "regenbogen" },
          level: 1,
        }
  }
  const endCine = () => {
    if (!cine) return
    cine = false
    pc.setLighting(lightingFor(settings))
    pc.setSolo(settings.selected)
    pc.showChecks(true)
    renderer.shadowMap.needsUpdate = true
    const done = onEnd
    onEnd = null
    done?.()
  }

  /** Drehzahl der Lüfter, 0 bis 1. Anlaufen geht schneller als Auslaufen. */
  let rate = 0
  let started = 0
  let dark = initial.studio ? 0 : 1
  const dim = (value: number) => {
    dark = value
    pc.setDark(dark)
    for (const { lamp, full } of room) lamp.intensity = full * (1 - dark) ** 2
    scene.environmentIntensity = 1.15 * (1 - dark) ** 2 + 0.035 * dark
  }
  dim(dark)

  const tick = (now: number) => {
    frame = 0
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    const ease = calm ? 1 : 1 - Math.exp(-dt * 6)

    const target = cine || settings.selected ? 0 : settings.explode
    const moving = Math.abs(target - explode) > 0.0008
    if (moving) {
      explode += (target - explode) * ease
      if (Math.abs(target - explode) < 0.001) explode = target
      pc.setExplode(explode)
      renderer.shadowMap.needsUpdate = true
    }

    // Getauschte Teile gleiten herein
    const arriving = pc.settle(calm ? 9 : dt)
    if (arriving) renderer.shadowMap.needsUpdate = true

    focus.lerp(goal.focus, ease)
    distance += (goal.distance * zoom - distance) * ease
    if (flight) {
      let turn = rad(flight.yaw) - offset.theta
      turn = Math.atan2(Math.sin(turn), Math.cos(turn))
      const tilt = rad(90 - flight.pitch) - offset.phi
      offset.theta += turn * ease
      offset.phi += tilt * ease
      if (Math.abs(turn) + Math.abs(tilt) < 0.004) flight = null
    } else {
      const before = controls.getAzimuthalAngle() + controls.getPolarAngle()
      controls.update()
      offset.theta = controls.getAzimuthalAngle()
      offset.phi = controls.getPolarAngle()
      if (Math.abs(offset.theta + offset.phi - before) > 0.0001) awake = now
    }
    offset.radius = distance
    controls.target.copy(focus)
    camera.position.setFromSpherical(offset).add(focus)
    camera.lookAt(focus)

    // Kamerafahrt: die normale Ansicht steht schon in der Kamera und dient
    // beim Zurückblenden als Ziel
    let filming = false
    if (cine) {
      const state = broll.frame(now)
      if (state === "ende") {
        // Aufnahme genau hier schließen, danach nur noch Rückblende
        recorder?.finish(true)
        recorder = null
        broll.stop(now)
      } else if (state === "aus") {
        endCine()
      }
      filming = cine
    }
    const settling =
      filming ||
      moving ||
      arriving ||
      !!flight ||
      Math.abs(goal.distance * zoom - distance) > 0.05 ||
      focus.distanceTo(goal.focus) > 0.02
    if (settling) awake = now
    // Trägheit: volle Drehzahl nach gut zwei Sekunden, Auslauf etwa doppelt so lang
    const aimed = settings.spinning || cine ? 1 : 0
    rate += (aimed - rate) * (1 - Math.exp(-dt / (aimed ? 0.8 : 1.7)))
    if (!aimed && rate < 0.006) rate = 0
    // Ohne Luftstrom-Linien wirkt der B-Roll ruhiger, danach wieder wie eingestellt
    pc.setAir(!cine && settings.airy)
    pc.run(rate, dt)
    if (settings.spinning) started += dt
    else started = 0
    pc.setPost(started ? Math.min(5, 1 + Math.floor(started / 0.75)) : 0)
    // B-Roll läuft im abgedunkelten Raum, so kommt das Licht des PCs zur Geltung
    const night = cine ? 0.7 : settings.studio ? 0 : 1
    const fading = Math.abs(night - dark) > 0.002
    if (fading) dim(dark + (night - dark) * (calm ? 1 : 1 - Math.exp(-dt * 4)))
    else if (dark !== night) dim(night)
    if (cine) broll.render()
    else renderer.render(scene, camera)
    if (
      visible &&
      (cine ||
        rate > 0 ||
        aimed ||
        fading ||
        pc.animated() ||
        now - awake < 400)
    )
      request()
  }
  const request = () => {
    if (!frame) frame = requestAnimationFrame(tick)
  }
  function wake() {
    awake = performance.now()
    if (!frame) last = awake
    if (visible) request()
  }

  controls.addEventListener("start", () => {
    flight = null
    wake()
  })
  controls.addEventListener("change", () => {
    if (!frame) wake()
  })

  const zoomBy = (factor: number) => {
    zoom = Math.min(1.5, Math.max(0.3, zoom * factor))
    wake()
  }

  let free = false
  const onWheel = (e: WheelEvent) => {
    if (!free) return
    e.preventDefault()
    zoomBy(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.003))
  }
  const fingers = new Map<number, PointerEvent>()
  let spread = 0
  let pinched = false
  const onFinger = (e: PointerEvent) => {
    if (e.type === "pointerdown") {
      if (!fingers.size) pinched = false
      fingers.set(e.pointerId, e)
      spread = 0
      return
    }
    if (e.type !== "pointermove") {
      fingers.delete(e.pointerId)
      spread = 0
      return
    }
    if (!fingers.has(e.pointerId)) return
    fingers.set(e.pointerId, e)
    if (!free || fingers.size !== 2) return
    const [a, b] = [...fingers.values()]
    const gap = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
    if (spread && gap) zoomBy(spread / gap)
    spread = gap
    pinched = true
  }

  // Antippen wählt ein Teil, Ziehen dreht nur
  const ray = new THREE.Raycaster()
  const down = { x: 0, y: 0 }
  const onDown = (e: PointerEvent) =>
    Object.assign(down, { x: e.clientX, y: e.clientY })
  const onUp = (e: PointerEvent) => {
    if (swallow) {
      swallow = false
      return
    }
    if (
      cine ||
      settings.selected ||
      pinched ||
      Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6
    )
      return
    const box = canvas.getBoundingClientRect()
    ray.setFromCamera(
      new THREE.Vector2(
        ((e.clientX - box.left) / box.width) * 2 - 1,
        1 - ((e.clientY - box.top) / box.height) * 2
      ),
      camera
    )
    const ids: PartId[] = []
    for (const { object } of ray.intersectObject(pc.root, true)) {
      let item: typeof object | null = object
      let shown = true
      let id: PartId | undefined
      while (item) {
        shown &&= item.visible
        id ??= item.userData.part
        item = item.parent
      }
      if (shown && id) ids.push(id)
    }
    // Durch Glas und Wabenblech hindurch das Teil dahinter treffen
    const hit = ids.find((id) => id !== "gehaeuse") ?? ids[0]
    if (hit) onPick(hit)
  }
  const stopBroll = () => {
    if (!cine || broll.phase !== "spielt") return false
    recorder?.finish(false)
    recorder = null
    broll.stop(performance.now())
    wake()
    return true
  }
  const onPress = (e: PointerEvent) => {
    onDown(e)
    if (stopBroll()) swallow = true
  }
  const onEsc = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || !stopBroll()) return
    // Esc beendet erst die Fahrt, nicht gleich das Vollbild
    e.stopImmediatePropagation()
    e.preventDefault()
  }
  window.addEventListener("keydown", onEsc, true)
  canvas.addEventListener("pointerdown", onPress)
  canvas.addEventListener("pointerup", onUp)
  canvas.addEventListener("wheel", onWheel, { passive: false })
  const touches = ["pointerdown", "pointermove", "pointerup", "pointercancel"]
  const onTouch = onFinger as EventListener
  touches.forEach((type) => canvas.addEventListener(type, onTouch))

  const sizes = new ResizeObserver(resize)
  sizes.observe(canvas)
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) wake()
  })
  sight.observe(canvas)

  const api: Api = {
    apply: (next) => {
      // Beim ersten Mal gilt auch eine Auswahl, die von Anfang an feststeht
      const changed =
        next.selected !== settings.selected || (fresh && !!next.selected)
      if (fresh && !next.selected) pc.setExplode(explode)
      fresh = false
      const rebuilt = next.build !== settings.build
      settings = next
      pc.setTheme(next)
      // Wer währenddessen etwas umstellt, beendet die Fahrt
      stopBroll()
      if (!cine) pc.setLighting(lightingFor(next))
      pc.setAir(next.airy)
      if (rebuilt) {
        pc.setBuild(next.build)
        renderer.shadowMap.needsUpdate = true
      }
      if (changed) {
        explode = next.selected ? 0 : next.explode
        pc.setExplode(explode)
        pc.setSolo(next.selected)
        zoom = 1
        aim()
        focus.copy(goal.focus)
        distance = goal.distance * (calm ? 1 : 1.35)
        const part = PARTS_3D.find(({ id }) => id === next.selected)
        const [yaw, pitch] = part ? describe(part, next.build).view : [32, 12]
        if (part) {
          // Von der Seite hereindrehen statt einfach umzuschalten
          offset.theta = rad(yaw - (calm ? 0 : 70))
          offset.phi = rad(90 - pitch)
        }
        flight = { yaw, pitch }
        renderer.shadowMap.needsUpdate = true
      } else aim()
      wake()
      return { climate: pc.climate(), checks: pc.checks() }
    },
    look: (yaw, pitch) => {
      flight = { yaw, pitch }
      wake()
    },
    zoom: zoomBy,
    broll: {
      start: ({ record, onEnd: end, onClip }) => {
        if (cine) return false
        // Alles zusammenstecken und messen, danach läuft der Rest über `tick`
        pc.setSolo(null)
        explode = 0
        pc.setExplode(0)
        const spots = measure(pc)
        const shell = new THREE.Box3().setFromObject(pc.parts.gehaeuse.group)
        broll.start(spots, settings.studio, shell)
        pc.setLighting(cineLighting(settings))
        pc.showChecks(false)
        renderer.shadowMap.needsUpdate = true
        cine = true
        onEnd = end
        recorder = record
          ? recordCanvas(canvas, (clip) => clip && onClip(clip))
          : null
        flight = null
        wake()
        return true
      },
      stop: () => {
        stopBroll()
      },
      running: () => cine,
      progress: () => broll.progress(),
    },
    setFree: (next) => {
      free = next
      zoom = 1
      canvas.style.touchAction = next ? "none" : "pan-y"
      wake()
    },
    dispose: () => {
      cancelAnimationFrame(frame)
      visible = false
      sizes.disconnect()
      sight.disconnect()
      recorder?.finish(false)
      broll.dispose()
      window.removeEventListener("keydown", onEsc, true)
      canvas.removeEventListener("pointerdown", onPress)
      canvas.removeEventListener("pointerup", onUp)
      canvas.removeEventListener("wheel", onWheel)
      touches.forEach((type) => canvas.removeEventListener(type, onTouch))
      controls.dispose()
      pc.dispose()
      renderer.dispose()
    },
  }

  // Prüfhilfe: mit ?brolltest in der Adresse lässt sich die Fahrt an eine Sekunde stellen
  if (location.search.includes("brolltest"))
    Object.assign(window, {
      __broll: (seconds: number | null) => {
        if (!cine)
          api.broll.start({ record: false, onEnd: () => {}, onClip: () => {} })
        broll.freeze(seconds)
        wake()
      },
    })
  return api
}

export const usePcScene = (
  ref: RefObject<HTMLCanvasElement | null>,
  settings: PcSettings,
  onPick: (id: PartId) => void
) => {
  const [state, setState] = useState<"laden" | "bereit" | "fehler">("laden")
  const [values, setValues] = useState<SceneValues | null>(null)
  const api = useRef<Api | null>(null)
  const latest = useRef({ settings, onPick })
  latest.current = { settings, onPick }

  useEffect(() => {
    let stopped = false
    if (!ref.current) return
    start(ref.current, latest.current.settings, (id) =>
      latest.current.onPick(id)
    )
      .then((created) => {
        if (stopped) return created.dispose()
        api.current = created
        const { climate, checks } = created.apply(latest.current.settings)
        setValues({ now: climate, before: null, checks })
        setState("bereit")
      })
      .catch(() => {
        if (!stopped) setState("fehler")
      })
    return () => {
      stopped = true
      api.current?.dispose()
      api.current = null
    }
  }, [ref])

  const {
    selected,
    explode,
    light,
    glow,
    spinning,
    studio,
    airy,
    build,
    lighting,
  } = settings
  useEffect(() => {
    const result = api.current?.apply({
      selected,
      explode,
      light,
      glow,
      spinning,
      studio,
      airy,
      build,
      lighting,
    })
    if (result)
      setValues((old) =>
        old?.now === result.climate
          ? old
          : {
              now: result.climate,
              before: old?.now ?? null,
              checks: result.checks,
            }
      )
  }, [selected, explode, light, glow, spinning, studio, airy, build, lighting])

  return { state, api, values }
}

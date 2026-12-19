import type { Grip, MarkView, Player } from "@/three/guide/player"

/**
 * Verwaltet die eine 3D-Bühne für alle Bauschritte der Seite. Nichts läuft von
 * selbst an und nichts wiederholt sich: Die Zeit bewegt sich nur, wenn jemand
 * abspielt, spult oder ein Teil im Bild zieht.
 */
export type StageSlot = {
  id: string
  el: HTMLElement
  /** Läuft bei jedem gezeichneten Bild, deshalb ohne React-State */
  onFrame: (view: {
    time: number
    duration: number
    marks: MarkView[]
    /** Hier lässt sich das erste Teil anfassen, Anteile von 0 bis 1 */
    handle: { x: number; y: number } | null
    turned: boolean
  }) => void
  onState: (state: StageState) => void
  /** Vollbild: bekommt die Bühne, solange es offen ist */
  solo?: boolean
  /** Lädt die Bühne, sobald der Rahmen zu sehen ist, sonst erst beim Antippen */
  eager?: boolean
}

export type StageState =
  "standbild" | "laden" | "bereit" | "spielt" | "pause" | "ende" | "fehler"

/** Dauer der Bewegung von einem Schritt in den nächsten */
const FLOW = 2.1

let player: Promise<Player> | null = null
let ready: Player | null = null
let durations: Record<string, number> = {}
const markTimes: Record<string, [label: number, from: number][]> = {}
let active: StageSlot | null = null
/** Bekommt die Bühne zurück, wenn das Vollbild schließt */
let origin: StageSlot | null = null
let shown = ""
let time = 0
let goal: number | null = null
let blend = 1
let playing = false
let frame = 0
let last = 0
let failed = false
const look = { yaw: 0, pitch: 0, zoom: 1 }
let held: { line: Grip; x: number; y: number; at: number } | null = null
const slots = new Map<StageSlot, number>()

// ---------- Bildqualität passt sich dem Gerät an
let ratio = 2
let slow = 0
let count = 0
const ratios = [2, 1.5, 1.15, 0.85]

const fitSize = () => {
  if (!ready || !active) return
  const { clientWidth: w, clientHeight: h } = active.el
  if (w && h) ready.resize(w, h, Math.min(window.devicePixelRatio, ratio))
}

const watchSpeed = (ms: number) => {
  // Nach dem Laden oder einem Tabwechsel sagen einzelne Bilder nichts aus
  slow = ms > 40 && ms < 400 ? slow + 1 : Math.max(0, slow - 0.5)
  if (slow < 14) return
  slow = 0
  const next = ratios.find((value) => value < ratio)
  if (!next) return
  ratio = next
  fitSize()
}

const load = () => {
  player ??= Promise.all([
    import("@/three/guide/player"),
    import("@/three/guide/steps"),
  ]).then(([{ createPlayer }, { MOTIONS }]) => {
    durations = Object.fromEntries(
      Object.entries(MOTIONS).map(([id, { duration }]) => [id, duration])
    )
    for (const [id, { marks }] of Object.entries(MOTIONS))
      markTimes[id] = marks.map(([label, , from]) => [label, from])
    const canvas = document.createElement("canvas")
    canvas.className = "absolute inset-0 size-full"
    canvas.setAttribute("aria-hidden", "true")
    ready = createPlayer(canvas)
    return ready
  })
  return player
}

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
const near = (a: number, b: number, gap: number) => Math.abs(a - b) < gap

const draw = (dt = 0) => {
  if (!ready || !active) return
  const duration = durations[active.id]
  count++
  ready.render(
    time,
    dt,
    blend,
    ratio > 1.2 || count % 3 === 0 || (!playing && goal === null)
  )
  const idle = !playing && goal === null && blend >= 1 && time < 0.02
  active.onFrame({
    time,
    duration,
    marks: ready.marks(time),
    handle: idle && !held ? ready.handle() : null,
    turned: !near(look.yaw, 0, 1) || !near(look.pitch, 0, 1) || look.zoom !== 1,
  })
}

const tell = () => {
  if (!active) return
  const end = durations[active.id]
  active.onState(
    playing
      ? "spielt"
      : time >= end - 0.01
        ? "ende"
        : time < 0.02
          ? "bereit"
          : "pause"
  )
}

const tick = (now: number) => {
  frame = 0
  if (!ready || !active) return
  const ms = now - last
  const dt = Math.min(ms / 1000, 0.08)
  last = now
  const end = durations[active.id]
  if (blend < 1) blend = Math.min(1, blend + dt / FLOW)
  if (playing) {
    time += dt
    if (time >= end) {
      time = end
      playing = false
      tell()
    }
  } else if (goal !== null) {
    // Spulen und Ziehen laufen weich nach, lange Wege im Zeitraffer
    const step = (goal - time) * (1 - Math.exp(-dt * 11))
    const most = dt * 7
    time += Math.max(-most, Math.min(most, step))
    if (near(time, goal, 0.004)) {
      time = goal
      if (!held) goal = null
      tell()
    }
  }
  const { orbit } = ready
  const k = 1 - Math.exp(-dt * 14)
  orbit.yaw += (look.yaw - orbit.yaw) * k
  orbit.pitch += (look.pitch - orbit.pitch) * k
  orbit.zoom += (look.zoom - orbit.zoom) * k
  const turning =
    !near(look.yaw, orbit.yaw, 0.03) ||
    !near(look.pitch, orbit.pitch, 0.03) ||
    !near(look.zoom, orbit.zoom, 0.001)
  const running = ready.alive(time) && !calm() && (slots.get(active) ?? 1) > 0
  const more = playing || goal !== null || blend < 1 || turning || running
  if (more) watchSpeed(ms)
  draw(dt)
  if (more) request()
}

const request = () => {
  if (frame) return
  // Nach einer Pause nicht die ganze Pause als Zeitschritt nehmen
  const now = performance.now()
  if (now - last > 100) last = now - 16
  frame = requestAnimationFrame(tick)
}

const straight = () => Object.assign(look, { yaw: 0, pitch: 0, zoom: 1 })

const start = () => {
  goal = null
  playing = true
  tell()
  request()
}

const activate = async (slot: StageSlot) => {
  if (active === slot || failed) return
  if (slot.solo) origin = active
  active?.onState("standbild")
  playing = false
  held = null
  active = slot
  if (!ready) slot.onState("laden")
  try {
    const stage = await load()
    if (active !== slot) return
    slot.el.prepend(stage.canvas)
    // Derselbe Schritt läuft im Vollbild an derselben Stelle weiter
    if (shown !== slot.id) {
      shown = slot.id
      time = 0
      goal = null
      blend = 1
      straight()
      stage.show(slot.id)
    }
    fitSize()
    draw()
    tell()
    request()
  } catch {
    failed = true
    slots.forEach((_, entry) => entry.onState("fehler"))
  }
}

/** Wechselt den Schritt ohne Schnitt: Teile und Kamera wandern hinüber */
export const setStep = (slot: StageSlot, id: string) => {
  if (slot.id === id) return
  slot.id = id
  if (active !== slot || !ready) return
  shown = id
  playing = false
  held = null
  goal = null
  time = 0
  blend = calm() ? 1 : 0
  ready.show(id, !calm())
  straight()
  tell()
  request()
}

const pick = () => {
  const solo = [...slots.keys()].find((slot) => slot.solo)
  if (solo) return void activate(solo)
  if (!active && origin && slots.has(origin)) return void activate(origin)
  if (active && slots.has(active)) {
    if ((slots.get(active) ?? 0) < 0.05 && playing) {
      playing = false
      tell()
    } else if ((slots.get(active) ?? 0) > 0) request()
  }
  let best: StageSlot | null = null
  for (const [slot, share] of slots) if (slot.eager && share > 0.35) best = slot
  if (best && best !== active) activate(best)
}

let timer = 0
const later = () => {
  window.clearTimeout(timer)
  timer = window.setTimeout(pick, 120)
}

let sight: IntersectionObserver | null = null
let sizes: ResizeObserver | null = null

export const register = (slot: StageSlot) => {
  sight ??= new IntersectionObserver(
    (entries) => {
      for (const { target, intersectionRatio } of entries)
        for (const entry of slots.keys())
          if (entry.el === target) slots.set(entry, intersectionRatio)
      later()
    },
    { threshold: [0, 0.05, 0.35, 0.7, 1] }
  )
  sizes ??= new ResizeObserver(() => {
    fitSize()
    if (!playing) draw()
  })
  slots.set(slot, 0)
  sight.observe(slot.el)
  sizes.observe(slot.el)
  if (failed) slot.onState("fehler")
  if (slot.solo) later()
  return () => {
    slots.delete(slot)
    sight?.unobserve(slot.el)
    sizes?.unobserve(slot.el)
    if (active === slot) {
      playing = false
      active = null
    }
    if (origin === slot) origin = null
    later()
  }
}

// ---------- Bedienung
export const toggle = async (slot: StageSlot) => {
  if (active !== slot) {
    await activate(slot)
    if (active === slot && ready) start()
    return
  }
  if (!ready) return
  if (playing) {
    playing = false
    tell()
    return
  }
  // Von vorn: die Teile gleiten zurück, statt zu springen
  if (time >= durations[slot.id] - 0.01) {
    ready.show(slot.id, !calm())
    blend = calm() ? 1 : 0
    time = 0
  }
  start()
}

export const seek = (slot: StageSlot, share: number) => {
  if (active !== slot || !ready) return
  playing = false
  goal = share * durations[slot.id]
  if (calm()) time = goal
  tell()
  request()
}

/** Spielt ab kurz vor der Stelle, an der die Nummer erscheint */
export const seekMark = async (slot: StageSlot, label: number) => {
  if (active !== slot) await activate(slot)
  const from = markTimes[slot.id]?.find(([n]) => n === label)?.[1]
  if (from === undefined || active !== slot || !ready) return
  playing = false
  goal = Math.min(durations[slot.id], from + 0.4)
  if (calm()) time = goal
  tell()
  request()
}

// ---------- Anfassen: Teile ziehen, sonst den Blick drehen
/** Greift das Teil unter dem Finger. Ohne Teil dreht das Ziehen den Blick. */
export const hold = (slot: StageSlot, x: number, y: number) => {
  if (active !== slot || !ready || blend < 1) return false
  const line = ready.grip(x, y)
  if (!line) return false
  playing = false
  goal = time
  const at = (time / durations[slot.id]) * (line.length - 1)
  const i = Math.min(line.length - 2, Math.floor(at))
  const k = at - i
  held = {
    line,
    at,
    x: line[i].x + (line[i + 1].x - line[i].x) * k - x,
    y: line[i].y + (line[i + 1].y - line[i].y) * k - y,
  }
  tell()
  request()
  return true
}

/** Das Teil folgt dem Finger entlang seiner Bahn, die Zeit folgt dem Teil */
export const drag = (slot: StageSlot, x: number, y: number) => {
  if (active !== slot || !held) return
  const { line } = held
  const wide = slot.el.clientWidth / slot.el.clientHeight
  const [px, py] = [(x + held.x) * wide, y + held.y]
  let best = held.at
  let least = Infinity
  for (let i = 0; i < line.length - 1; i++) {
    const [ax, ay] = [line[i].x * wide, line[i].y]
    const [bx, by] = [line[i + 1].x * wide - ax, line[i + 1].y - ay]
    const size = bx * bx + by * by
    // Wo das Teil ruht, zählt die Stelle, die zeitlich näher liegt
    const k = size
      ? Math.max(0, Math.min(1, ((px - ax) * bx + (py - ay) * by) / size))
      : held.at > i
        ? 1
        : 0
    const far = (i + k - held.at) / line.length
    const cost =
      (ax + bx * k - px) ** 2 + (ay + by * k - py) ** 2 + far * far * 0.004
    if (cost < least) {
      least = cost
      best = i + k
    }
  }
  held.at = best
  goal = (best / (line.length - 1)) * durations[slot.id]
  request()
}

export const release = () => {
  held = null
  request()
}

export const turn = (slot: StageSlot, dx: number, dy: number) => {
  if (active !== slot || !ready) return
  look.yaw -= dx * 0.35
  look.pitch = Math.max(-45, Math.min(55, look.pitch + dy * 0.25))
  request()
}

export const zoom = (slot: StageSlot, factor: number) => {
  if (active !== slot || !ready) return
  look.zoom = Math.max(0.4, Math.min(1.8, look.zoom * factor))
  request()
}

export const resetView = (slot: StageSlot) => {
  if (active !== slot || !ready) return
  straight()
  request()
}

import type { MarkView, Player } from "@/three/guide/player"

/**
 * Verwaltet die eine 3D-Bühne für alle Bauschritte der Seite. Wer zum nächsten
 * Schritt geht, sieht ihn einmal bis zum Ende ablaufen. Nichts wiederholt sich.
 * Zurück geht es nur über den Regler, der Blickwinkel ist je Schritt festgelegt.
 */
export type StageSlot = {
  id: string
  el: HTMLElement
  /** Läuft bei jedem gezeichneten Bild, deshalb ohne React-State */
  onFrame: (view: { time: number; duration: number; marks: MarkView[] }) => void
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
/** Spielt los, sobald die Teile im neuen Schritt angekommen sind */
let queued = false
let frame = 0
let last = 0
let failed = false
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
  active.onFrame({ time, duration, marks: ready.marks(time) })
}

const tell = () => {
  if (!active) return
  const end = durations[active.id]
  active.onState(
    playing || queued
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
  if (queued && blend >= 1) {
    queued = false
    playing = true
  }
  if (playing) {
    time += dt
    if (time >= end) {
      time = end
      playing = false
      tell()
    }
  } else if (goal !== null) {
    // Spulen läuft weich nach, lange Wege im Zeitraffer
    const step = (goal - time) * (1 - Math.exp(-dt * 11))
    const most = dt * 7
    time += Math.max(-most, Math.min(most, step))
    if (near(time, goal, 0.004)) {
      time = goal
      goal = null
      tell()
    }
  }
  const running = ready.alive(time) && !calm() && (slots.get(active) ?? 1) > 0
  const more = playing || queued || goal !== null || blend < 1 || running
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
  queued = false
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

/**
 * Wechselt den Schritt ohne Schnitt: Teile und Kamera wandern hinüber, danach
 * läuft der neue Schritt von selbst bis zu seinem Ende.
 */
export const setStep = (slot: StageSlot, id: string) => {
  if (slot.id === id) return
  slot.id = id
  if (active !== slot) {
    // Im Vollbild gehört die Bühne dem Vollbild, die Seite dahinter merkt sich nur den Schritt
    const taken = [...slots.keys()].some(
      (entry) => entry.solo && entry !== slot
    )
    if (taken || failed) return
    activate(slot).then(() => {
      if (active === slot && ready && slot.id === id && !calm()) start()
    })
    return
  }
  if (!ready) return
  shown = id
  playing = false
  goal = null
  time = 0
  blend = calm() ? 1 : 0
  // Wer weniger Bewegung wünscht, startet selbst
  queued = !calm()
  ready.show(id, !calm())
  tell()
  request()
}

const pick = () => {
  const solo = [...slots.keys()].find((slot) => slot.solo)
  if (solo) return void activate(solo)
  if (!active && origin && slots.has(origin)) return void activate(origin)
  if (active && slots.has(active)) {
    if ((slots.get(active) ?? 0) < 0.05 && (playing || queued)) {
      playing = false
      queued = false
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
  if (playing || queued) {
    playing = false
    queued = false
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

/** Regler: hält an und spult zur Stelle, vor allem zurück */
export const seek = (slot: StageSlot, share: number) => {
  if (active !== slot || !ready) return
  playing = false
  queued = false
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
  queued = false
  goal = Math.min(durations[slot.id], from + 0.4)
  if (calm()) time = goal
  tell()
  request()
}

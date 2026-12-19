import type { MarkView, Player } from "@/three/guide/player"

/**
 * Verwaltet die eine 3D-Bühne für alle Bauschritte der Seite. Jeder Schritt
 * meldet seinen Rahmen an, der am besten sichtbare bekommt die Bühne.
 */
export type StageSlot = {
  id: string
  el: HTMLElement
  /** Läuft bei jedem gezeichneten Bild, deshalb ohne React-State */
  onFrame: (time: number, duration: number, marks: MarkView[]) => void
  onState: (state: StageState) => void
  /** Vollbild: bekommt die Bühne, solange es offen ist */
  solo?: boolean
}

export type StageState = "standbild" | "laden" | "spielt" | "pause" | "fehler"

/** Pause am Ende, bevor die Animation von vorn beginnt */
const HOLD = 2.2

let player: Promise<Player> | null = null
let ready: Player | null = null
let durations: Record<string, number> = {}
const markTimes: Record<string, [label: number, from: number][]> = {}
let active: StageSlot | null = null
let time = 0
let playing = false
let frame = 0
let last = 0
let grabbed = false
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

const draw = (dt = 0) => {
  if (!ready || !active) return
  const end = durations[active.id]
  const t = Math.min(time, end)
  count++
  ready.render(t, dt, ratio > 1.2 || count % 3 === 0 || !playing)
  active.onFrame(t, end, ready.marks(t))
}

const tick = (now: number) => {
  frame = 0
  if (!ready || !active) return
  const ms = now - last
  const dt = Math.min(ms / 1000, 0.1)
  last = now
  const { orbit } = ready
  if (playing) {
    time += dt
    if (time > durations[active.id] + HOLD) time = 0
    watchSpeed(ms)
  }
  // Losgelassen kehrt der Blick langsam in die geführte Fahrt zurück
  if (!grabbed && playing) {
    orbit.yaw *= 1 - Math.min(1, dt * 1.4)
    orbit.pitch *= 1 - Math.min(1, dt * 1.4)
  }
  draw(dt)
  if (playing) request()
}

const request = () => {
  if (!frame) frame = requestAnimationFrame(tick)
}

const start = () => {
  last = performance.now()
  playing = true
  active?.onState("spielt")
  request()
}

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches

const activate = async (slot: StageSlot, autoplay: boolean) => {
  if (active === slot || failed) return
  active?.onState("standbild")
  playing = false
  active = slot
  time = 0
  if (!ready) slot.onState("laden")
  try {
    const stage = await load()
    if (active !== slot) return
    slot.el.prepend(stage.canvas)
    stage.show(slot.id)
    fitSize()
    draw()
    if (autoplay) start()
    else slot.onState("pause")
  } catch {
    failed = true
    slots.forEach((_, entry) => entry.onState("fehler"))
  }
}

const pick = () => {
  const solo = [...slots.keys()].find((slot) => slot.solo)
  if (solo) return void activate(solo, !calm())
  let best: StageSlot | null = null
  let top = 0.45
  for (const [slot, share] of slots) {
    // Bei Gleichstand gewinnt der Schritt, der näher an der Mitte liegt
    const { top: y, height } = slot.el.getBoundingClientRect()
    const off = Math.abs(y + height / 2 - window.innerHeight / 2)
    const score = share - (off / window.innerHeight) * 0.35
    if (share > 0.45 && score > top - 0.45) {
      best = slot
      top = score + 0.45
    }
  }
  if (best && best !== active) activate(best, !calm())
  if (!best && active && (slots.get(active) ?? 0) < 0.1 && playing) {
    playing = false
    active.onState("pause")
  }
}

let timer = 0
const later = () => {
  window.clearTimeout(timer)
  timer = window.setTimeout(pick, 140)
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
    { threshold: [0, 0.1, 0.3, 0.5, 0.7, 0.9, 1] }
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
    later()
  }
}

// ---------- Bedienung
export const toggle = async (slot: StageSlot) => {
  if (active !== slot) return activate(slot, true)
  if (playing) {
    playing = false
    slot.onState("pause")
  } else {
    if (time >= durations[slot.id]) time = 0
    start()
  }
}

export const seek = (slot: StageSlot, share: number) => {
  if (active !== slot || !ready) return
  playing = false
  time = share * durations[slot.id]
  slot.onState("pause")
  request()
}

/** Springt kurz vor die Stelle, an der die Nummer erscheint */
export const seekMark = async (slot: StageSlot, label: number) => {
  if (active !== slot) await activate(slot, false)
  const from = markTimes[slot.id]?.find(([n]) => n === label)?.[1]
  if (from === undefined || active !== slot) return
  time = Math.max(0, from - 0.3)
  if (calm()) {
    time = from + 0.4
    request()
  } else start()
}

export const grab = (slot: StageSlot, on: boolean) => {
  if (active === slot) grabbed = on
}

export const turn = (slot: StageSlot, dx: number, dy: number) => {
  if (active !== slot || !ready) return
  ready.orbit.yaw -= dx * 0.35
  ready.orbit.pitch = Math.max(-40, Math.min(50, ready.orbit.pitch + dy * 0.25))
  if (!playing) request()
}

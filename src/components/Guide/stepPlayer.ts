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
  /** Trockenübung: der Schritt wartet, bis man das Teil selbst zieht */
  practice?: boolean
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
/** Bis hierhin weiterzeichnen, etwa während ein Fehler behoben wird */
let busy = 0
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
  // Umschauen nur, wenn der Schritt zu Ende gespielt ist und niemand zieht
  ready.setFree(
    time >= duration - 0.01 && blend >= 1 && !playing && !queued && !grip
  )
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
  const running =
    (ready.alive(time) && !calm() && (slots.get(active) ?? 1) > 0) || now < busy
  const more =
    playing ||
    queued ||
    goal !== null ||
    blend < 1 ||
    running ||
    ready.returning()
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
      if (
        active === slot &&
        ready &&
        slot.id === id &&
        !calm() &&
        !slot.practice
      )
        start()
    })
    return
  }
  if (!ready) return
  shown = id
  playing = false
  goal = null
  time = 0
  blend = calm() ? 1 : 0
  // Wer weniger Bewegung wünscht, startet selbst. Beim Üben zieht man selbst.
  queued = !calm() && !slot.practice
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

// ---------- Trockenübung: das Teil selbst an seinen Platz ziehen
type Grip = {
  points: [number, number][]
  times: number[]
  /** Fingerposition beim Zugreifen und Lage des Teils zu dem Zeitpunkt */
  x: number
  y: number
  hx: number
  hy: number
  from: number
  /** Kein Teil bewegt sich sichtbar: dann zählt nur, wie weit man zieht */
  loose: boolean
  /** Wie weit man das Teil gezogen hat, Anteil am Weg */
  reach: number
}
let grip: Grip | null = null

/**
 * Punkt des Wegs, der dem Finger am nächsten liegt: als Zeit und als Anteil
 * am ganzen Weg auf dem Bildschirm
 */
const nearest = (g: Grip, x: number, y: number) => {
  let best = Infinity
  let at = g.from
  let share = 0
  let walked = 0
  let total = 0
  for (let i = 1; i < g.points.length; i++)
    total += Math.hypot(
      g.points[i][0] - g.points[i - 1][0],
      g.points[i][1] - g.points[i - 1][1]
    )
  for (let i = 1; i < g.points.length; i++) {
    const [ax, ay] = g.points[i - 1]
    const [bx, by] = g.points[i]
    const [dx, dy] = [bx - ax, by - ay]
    const span = dx * dx + dy * dy
    const k = span
      ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / span))
      : 0
    const d = Math.hypot(ax + dx * k - x, ay + dy * k - y)
    if (d < best) {
      best = d
      at = g.times[i - 1] + (g.times[i] - g.times[i - 1]) * k
      share = (walked + Math.sqrt(span) * k) / (total || 1)
    }
    walked += Math.sqrt(span)
  }
  return { at, share }
}

/** Fingerposition in Pixeln relativ zur Bühne. Liefert, ob gegriffen wurde. */
export const grab = (slot: StageSlot, x: number, y: number) => {
  if (active !== slot || !ready || blend < 1) return false
  const end = durations[slot.id]
  if (time >= end - 0.01) return false
  playing = false
  queued = false
  goal = null
  const { clientWidth: w, clientHeight: h } = slot.el
  const { points, times, length } = ready.track(time)
  const px = points.map(([u, v]): [number, number] => [u * w, v * h])
  grip = {
    points: px,
    times,
    x,
    y,
    hx: px[0]?.[0] ?? x,
    hy: px[0]?.[1] ?? y,
    from: time,
    loose: length < 0.03 || px.length < 2,
    reach: 0,
  }
  draw()
  tell()
  return true
}

export const pull = (slot: StageSlot, x: number, y: number) => {
  if (!grip || active !== slot) return
  const end = durations[slot.id]
  if (grip.loose) {
    const { clientWidth: w, clientHeight: h } = slot.el
    const k = Math.hypot(x - grip.x, y - grip.y) / (Math.min(w, h) * 0.45)
    time = Math.min(end, grip.from + (end - grip.from) * Math.min(1, k))
    grip.reach = Math.max(grip.reach, k)
  } else {
    const { at, share } = nearest(
      grip,
      grip.hx + x - grip.x,
      grip.hy + y - grip.y
    )
    time = at
    grip.reach = Math.max(grip.reach, share)
  }
  request()
}

/**
 * Loslassen. Wer das Teil ein Stück in die richtige Richtung gezogen hat,
 * muss nicht bis zum Ende ziehen: der Rest läuft allein. Sonst gleitet es zurück.
 */
export const release = (slot: StageSlot) => {
  if (!grip || active !== slot) return
  const end = durations[slot.id]
  const { from, reach } = grip
  grip = null
  // Ein kurzer Zug in die richtige Richtung genügt
  if (reach > 0.12 || time - from > Math.max(0.2, (end - from) * 0.06)) start()
  else {
    goal = from
    if (calm()) time = from
    tell()
    request()
  }
}

/** Spielt einen Schritt von vorn als Animation ab */
export const replay = (slot: StageSlot) => {
  if (active !== slot || !ready) return
  ready.show(slot.id, !calm())
  blend = calm() ? 1 : 0
  time = 0
  goal = null
  playing = false
  queued = !calm()
  if (calm()) start()
  tell()
  request()
}

/** Setzt den Schritt auf den Anfang zurück, ohne abzuspielen */
export const rewind = (slot: StageSlot) => {
  if (active !== slot || !ready) return
  playing = false
  queued = false
  goal = 0
  if (calm()) time = 0
  tell()
  request()
}

/**
 * Hinweispfeil: wo das Teil gerade ist und wohin es zuerst geht, in Anteilen
 * der Bühne. `null`, wenn es nichts zu zeigen gibt.
 */
export const hint = (slot: StageSlot) => {
  if (active !== slot || !ready || blend < 1) return null
  const { points, length } = ready.track(time, 16)
  draw()
  if (length < 0.03 || points.length < 2) return null
  // Liegt das Teil am Rand oder knapp außerhalb, beginnt der Pfeil am ersten
  // sichtbaren Punkt seines Wegs
  const inside = ([u, v]: [number, number]) =>
    u > 0.06 && u < 0.94 && v > 0.08 && v < 0.92
  const first = points.find(inside) ?? points[0]
  const [x, y] = first
  const [ex, ey] = points[points.length - 1]
  return { x, y, ex, ey }
}

// ---------- Umschauen nach dem Ende eines Schritts
/** Ziehen in Pixeln dreht den Blick */
export const orbit = (slot: StageSlot, dx: number, dy: number) => {
  if (active !== slot || !ready) return
  if (time < durations[slot.id] - 0.01 || playing || blend < 1) return
  ready.look(-dx * 0.35, dy * 0.25)
  request()
}
/** Faktor größer als 1 zoomt heraus */
export const zoom = (slot: StageSlot, factor: number) => {
  if (active !== slot || !ready) return
  if (time < durations[slot.id] - 0.01 || playing || blend < 1) return
  ready.look(0, 0, factor)
  request()
}

// ---------- Suchbild
/** Fehler unter dem Punkt in Pixeln, nur wenn das Bild steht */
export const probe = (slot: StageSlot, x: number, y: number) => {
  if (active !== slot || !ready || blend < 1 || playing || queued) return null
  const { clientWidth: w, clientHeight: h } = slot.el
  return ready.pick(x / w, y / h)
}
/** Diese Fehler sind gefunden und beheben sich sichtbar */
export const markFound = (slot: StageSlot, ids: string[]) => {
  if (!ready) return
  ready.setFound(ids)
  busy = performance.now() + 3400
  if (active === slot) request()
}

"use client"

import {
  lazy,
  type ReactNode,
  type RefObject,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react"
import {
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from "lucide-react"

import { asset } from "@/lib/utils/asset"
import { cn } from "@/lib/utils/cn"

import {
  grab,
  hint,
  markFound,
  orbit,
  probe,
  pull,
  register,
  release,
  replay,
  seek,
  seekMark,
  setStep,
  type StageSlot,
  type StageState,
  toggle,
  zoom,
} from "./stepPlayer"

const StepFullView = lazy(() => import("./StepFullView"))

type StepStageProps = {
  id: string
  title: string
  legend: string[]
  className?: string
  priority?: boolean
  /** Lädt die 3D-Bühne, sobald der Rahmen zu sehen ist. Der erste Schritt wartet auf den Start. */
  eager?: boolean
  /** Nur im Vollbild gesetzt */
  onClose?: () => void
  /** Tasten für den Schritt davor und danach */
  onStep?: (by: 1 | -1) => void
  /** Welche Nummern gerade im Bild stehen */
  onMarks?: (current: number[]) => void
  /** Springt von außen zu einer Nummer */
  jumpRef?: RefObject<((label: number) => void) | null>
  /** Legende und Text neben oder unter dem Bild, Nummern springen zur Stelle */
  children?: (jump: (label: number) => void, current: number[]) => ReactNode
  /**
   * Trockenübung: nichts läuft von selbst. Man zieht im Bild das Teil an
   * seinen Platz, ein Zug in die richtige Richtung reicht.
   */
  practice?: boolean
  /** Beim Üben: den Schritt als Animation vorführen. Jede neue Zahl spielt ihn von vorn. */
  demo?: number
  /** Beim Üben: der Schritt ist geschafft */
  onDone?: () => void
  /**
   * Suchbild: Antippen statt Ziehen meldet, welcher Fehler dort liegt
   * (oder null) und wo getippt wurde, in Pixeln.
   */
  onTap?: (hit: string | null, x: number, y: number) => void
  /** Suchbild: diese Fehler sind gefunden und werden behoben gezeigt */
  found?: string[]
  /** Ohne Leiste mit Abspielen, Regler und Vollbild */
  bare?: boolean
  /**
   * Geschrumpfte Ansicht am Handy: In der Leiste stehen nur Abspielen und die
   * Schrittzahl. Ein Tipp auf die Zahl oder das Bild vergrößert wieder.
   */
  compact?: { label: string; onExpand: () => void }
}

const round =
  "grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors hover:border-primary hover:text-primary focus-visible:outline-4 focus-visible:outline-primary-hover"

/**
 * Fenster zur Werkstatt. Bis die 3D-Bühne da ist, steht hier ein Standbild.
 * Wechselt `id`, wandern Teile und Kamera ohne Schnitt in den neuen Schritt.
 */
const StepStage = ({
  id,
  title,
  legend,
  className,
  priority,
  eager,
  onClose,
  onStep,
  onMarks,
  jumpRef,
  children,
  practice = false,
  demo = 0,
  onDone,
  onTap,
  found,
  bare = false,
  compact,
}: StepStageProps) => {
  const box = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLInputElement>(null)
  const dots = useRef<(HTMLDivElement | null)[]>([])
  const slot = useRef<StageSlot | null>(null)
  const held = useRef(false)
  const [state, setState] = useState<StageState>("standbild")
  const [current, setCurrent] = useState<number[]>([])
  const [full, setFull] = useState(false)
  const solo = !!onClose
  const first = useRef(id)
  const report = useRef(onMarks)
  report.current = onMarks
  const finish = useRef(onDone)
  finish.current = onDone
  const showing = useRef(demo)
  showing.current = demo
  const [arrow, setArrow] = useState<{
    x: number
    y: number
    ex: number
    ey: number
  } | null>(null)
  const holding = useRef(false)
  /** Finger, die gerade den Blick drehen */
  const looking = useRef(new Map<number, [number, number]>())
  /** Wo ein Antippen begann; weiter als ein paar Pixel ist es Umschauen */
  const tap = useRef<{ id: number; x: number; y: number } | null>(null)
  const tapped = useRef(onTap)
  tapped.current = onTap
  const foundKey = found?.join() ?? ""

  useEffect(() => {
    if (!box.current) return
    let shown = ""
    const entry: StageSlot = {
      id: first.current,
      el: box.current,
      solo,
      eager,
      practice,
      onState: (next) => {
        setState(next)
        // Geschafft zählt nur, wenn man selbst gezogen hat, nicht nach einer Vorführung
        if (practice && next === "ende" && !showing.current) finish.current?.()
      },
      onFrame: ({ time, duration, marks: views }) => {
        // Unter dem Finger bleibt der Regler, wo der Finger ist. Das Bild zieht nach.
        if (bar.current && !held.current) {
          bar.current.value = String((time / duration) * 1000)
          bar.current.style.setProperty("--k", `${(time / duration) * 100}%`)
        }
        const on = views.filter((view) => view.on).map(({ label }) => label)
        dots.current.forEach((dot, i) => {
          const view = views.find(({ label }) => label === i + 1)
          if (!dot) return
          dot.style.opacity = view?.on ? "1" : "0"
          if (!view) return
          dot.style.left = `${view.x * 100}%`
          dot.style.top = `${view.y * 100}%`
          const key = view.shift.join()
          if (dot.dataset.shift === key) return
          dot.dataset.shift = key
          const [dx, dy] = view.shift
          dot.querySelectorAll("line").forEach((line) => {
            line.setAttribute("x2", String(dx))
            line.setAttribute("y2", String(dy))
          })
          const badge = dot.querySelector("span")!
          badge.style.left = `${dx}px`
          badge.style.top = `${dy}px`
        })
        if (shown !== on.join()) {
          shown = on.join()
          setCurrent(on)
          report.current?.(on)
        }
      },
    }
    slot.current = entry
    const leave = register(entry)
    return () => {
      leave()
      slot.current = null
    }
  }, [solo, eager, practice])

  useEffect(() => {
    if (!slot.current) return
    setStep(slot.current, id)
    if (practice && demo) replay(slot.current)
  }, [id, practice, demo])

  // Gefundene Fehler an die Bühne geben, auch sobald sie geladen ist
  useEffect(() => {
    if (slot.current && found) markFound(slot.current, found)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [foundKey, state === "ende"])

  // Pfeil zeigt, welches Teil wohin will, sobald der Schritt bereitsteht
  useEffect(() => {
    if (!practice || demo || state !== "bereit" || !slot.current) {
      setArrow(null)
      return
    }
    const entry = slot.current
    // Während Teile und Kamera noch in den Schritt wandern, gibt es keinen Pfeil
    let tries = 0
    const timer = window.setInterval(() => {
      const next = hint(entry)
      if (next || ++tries > 50) {
        setArrow(next)
        window.clearInterval(timer)
      }
    }, 300)
    return () => window.clearInterval(timer)
  }, [practice, demo, state, id])

  // Über dem 3D-Fenster scrollt das Mausrad nie die Seite. Nach dem Ende zoomt es.
  const ended = state === "ende"
  const active =
    state === "bereit" ||
    state === "spielt" ||
    state === "pause" ||
    state === "ende"
  useEffect(() => {
    const el = box.current
    if (!el || !active) return
    const wheel = (e: WheelEvent) => {
      e.preventDefault()
      if (ended && slot.current) zoom(slot.current, Math.exp(e.deltaY * 0.0015))
    }
    el.addEventListener("wheel", wheel, { passive: false })
    return () => el.removeEventListener("wheel", wheel)
  }, [active, ended])

  const spot = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    return [e.clientX - rect.left, e.clientY - rect.top] as const
  }

  const jump = (label: number) => {
    if (slot.current) seekMark(slot.current, label)
  }
  useEffect(() => {
    if (jumpRef) jumpRef.current = jump
  })

  const live =
    state === "bereit" ||
    state === "spielt" ||
    state === "pause" ||
    state === "ende"

  const play =
    state === "spielt"
      ? "Anhalten"
      : state === "ende"
        ? "Schritt noch einmal abspielen"
        : "Schritt abspielen"
  const PlayIcon =
    state === "spielt" ? Pause : state === "ende" ? RotateCcw : Play

  return (
    <>
      <div
        className={cn(
          "relative aspect-4/3 w-full overflow-hidden bg-[radial-gradient(circle_at_50%_20%,#3d8a82,#123f3b)] select-none md:aspect-16/10",
          className
        )}
        // Geschrumpft vergrößert schon das Antippen des Bildes
        onPointerDownCapture={compact?.onExpand}
      >
        <div
          ref={box}
          title={
            live && state === "ende"
              ? onTap
                ? "Antippen, was falsch ist. Ziehen zum Umschauen, Mausrad oder zwei Finger zum Zoomen"
                : "Ziehen zum Umschauen, Mausrad oder zwei Finger zum Zoomen"
              : undefined
          }
          className={cn(
            "absolute inset-0",
            practice &&
              !demo &&
              live &&
              state !== "ende" &&
              "cursor-grab touch-none active:cursor-grabbing",
            // Im 3D-Fenster scrollt die Seite nicht. Fertig gespielt dreht
            // Wischen den Blick, zwei Finger zoomen.
            live && "touch-none",
            live &&
              state === "ende" &&
              (onTap
                ? "cursor-crosshair"
                : "cursor-grab active:cursor-grabbing")
          )}
          onPointerDown={(e) => {
            if (!slot.current || e.button > 0) return
            const [x, y] = spot(e)
            if (state === "ende") {
              tap.current =
                looking.current.size === 0 ? { id: e.pointerId, x, y } : null
              looking.current.set(e.pointerId, [x, y])
              e.currentTarget.setPointerCapture(e.pointerId)
              return
            }
            if (!practice || demo) return
            if (!grab(slot.current, x, y)) return
            e.currentTarget.setPointerCapture(e.pointerId)
            holding.current = true
            setArrow(null)
          }}
          onPointerMove={(e) => {
            if (!slot.current) return
            const [x, y] = spot(e)
            const seen = looking.current
            const was = seen.get(e.pointerId)
            if (was) {
              const start = tap.current
              if (start && Math.hypot(x - start.x, y - start.y) > 6)
                tap.current = null
              if (seen.size === 2) {
                // Zwei Finger: Abstand ändern zoomt
                const [other] = [...seen].filter(([id]) => id !== e.pointerId)
                const [ox, oy] = other[1]
                const before = Math.hypot(was[0] - ox, was[1] - oy)
                const after = Math.hypot(x - ox, y - oy)
                if (before > 10 && after > 10)
                  zoom(slot.current, before / after)
              } else orbit(slot.current, x - was[0], y - was[1])
              seen.set(e.pointerId, [x, y])
              return
            }
            if (!holding.current) return
            pull(slot.current, x, y)
          }}
          onPointerUp={(e) => {
            looking.current.delete(e.pointerId)
            const start = tap.current
            tap.current = null
            if (start?.id === e.pointerId && tapped.current && slot.current) {
              const [x, y] = spot(e)
              tapped.current(probe(slot.current, x, y), x, y)
            }
            if (!holding.current || !slot.current) return
            holding.current = false
            release(slot.current)
          }}
          onPointerCancel={(e) => {
            looking.current.delete(e.pointerId)
            tap.current = null
            if (!holding.current || !slot.current) return
            holding.current = false
            release(slot.current)
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(`/anleitung/${id}.webp`)}
            alt={
              legend.length
                ? `${title}. Markiert sind: ${legend.join("; ")}`
                : title
            }
            width={1200}
            height={900}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            className={cn(
              "pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-500",
              live && "opacity-0"
            )}
          />
          {legend.map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                dots.current[i] = el
              }}
              aria-hidden
              className={cn(
                "pointer-events-none absolute size-0 opacity-0 transition-opacity duration-300",
                // Im Standbild sind die Nummern schon enthalten
                !live && "hidden"
              )}
            >
              <svg className="absolute overflow-visible" width="1" height="1">
                <line stroke="#fff" strokeWidth="5" strokeLinecap="round" />
                <line stroke="#0c3f3f" strokeWidth="2" />
                <circle
                  r="4.5"
                  className="fill-copper-600"
                  stroke="#fff"
                  strokeWidth="2"
                />
              </svg>
              <span className="absolute grid size-7 -translate-1/2 place-items-center rounded-full bg-copper-600 text-sm font-black text-white ring-2 ring-white">
                {i + 1}
              </span>
            </div>
          ))}
        </div>

        {arrow && (
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 size-full overflow-visible"
          >
            <defs>
              <marker
                id="zug-spitze"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M0 0L10 5L0 10z" fill="#fff" />
              </marker>
            </defs>
            <line
              x1={`${arrow.x * 100}%`}
              y1={`${arrow.y * 100}%`}
              x2={`${(arrow.x + (arrow.ex - arrow.x) * 0.7) * 100}%`}
              y2={`${(arrow.y + (arrow.ey - arrow.y) * 0.7) * 100}%`}
              stroke="#fff"
              strokeWidth="4"
              strokeDasharray="2 10"
              strokeLinecap="round"
              markerEnd="url(#zug-spitze)"
              className="animate-pulse"
            />
            <circle
              cx={`${arrow.x * 100}%`}
              cy={`${arrow.y * 100}%`}
              r="16"
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              className="origin-center animate-ping [transform-box:fill-box]"
            />
          </svg>
        )}
        {state === "laden" && (
          <p className="absolute start-4 top-4 m-0 rounded-full bg-black/55 px-3 py-1.5 text-xs font-bold text-white">
            3D lädt
          </p>
        )}
        {state === "standbild" && !eager && !solo && (
          <button
            type="button"
            aria-label="Schritt in 3D abspielen"
            onClick={() => slot.current && toggle(slot.current)}
            className="absolute inset-0 grid size-full cursor-pointer place-items-center focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-primary-hover"
          >
            <span className="grid size-16 place-items-center rounded-full bg-white text-brand-700 shadow-xl transition-transform hover:scale-105 md:size-20">
              <Play className="ms-1 size-7 fill-current md:size-9" />
            </span>
          </button>
        )}
      </div>
      {state !== "fehler" && !practice && !bare && (
        <div
          className={cn(
            "flex items-center gap-2 border-b px-3 md:gap-3 md:px-5",
            compact ? "py-1" : "py-2"
          )}
        >
          <button
            type="button"
            aria-label={play}
            title={play}
            disabled={state === "laden"}
            onClick={() => slot.current && toggle(slot.current)}
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-primary-action text-white transition-transform hover:scale-105 focus-visible:outline-4 focus-visible:outline-primary-hover disabled:opacity-60"
          >
            <PlayIcon
              className={cn(
                "size-5",
                PlayIcon !== RotateCcw && "fill-current",
                PlayIcon === Play && "ms-0.5"
              )}
            />
          </button>
          <input
            ref={bar}
            type="range"
            min={0}
            max={1000}
            defaultValue={0}
            disabled={!live}
            aria-label="Im Schritt zurück- und vorspulen"
            onChange={(e) => {
              const share = Number(e.target.value) / 1000
              e.target.style.setProperty("--k", `${share * 100}%`)
              if (slot.current) seek(slot.current, share)
            }}
            onPointerDown={() => (held.current = true)}
            onPointerUp={() => (held.current = false)}
            onPointerCancel={() => (held.current = false)}
            onBlur={() => (held.current = false)}
            className={cn("step-bar", compact && "hidden")}
          />
          {compact && (
            <button
              type="button"
              onClick={compact.onExpand}
              aria-label={`${compact.label}, Ansicht vergrößern`}
              className="flex min-h-10 flex-1 cursor-pointer items-center rounded-full px-2 text-sm font-bold text-body-medium tabular-nums hover:text-primary focus-visible:outline-4 focus-visible:outline-primary-hover"
            >
              {compact.label}
            </button>
          )}
          {onStep && !compact && (
            <>
              <button
                type="button"
                aria-label="Einen Schritt zurück"
                title="Einen Schritt zurück"
                onClick={() => onStep(-1)}
                className={round}
              >
                <SkipBack className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Nächster Schritt"
                title="Nächster Schritt"
                onClick={() => onStep(1)}
                className={cn(
                  round,
                  state === "ende" && "border-copper-600 text-copper-600"
                )}
              >
                <SkipForward className="size-5" />
              </button>
            </>
          )}
          <button
            type="button"
            aria-label={onClose ? "Vollbild schließen" : "Vollbild öffnen"}
            title={onClose ? "Vollbild schließen" : "Vollbild öffnen"}
            onClick={onClose ?? (() => setFull(true))}
            className={cn(round, compact && "hidden")}
          >
            {onClose ? (
              <Minimize className="size-5" />
            ) : (
              <Maximize className="size-5" />
            )}
          </button>
        </div>
      )}
      {children?.(jump, live ? current : [])}
      {full && (
        <Suspense>
          <StepFullView id={id} onClose={() => setFull(false)} />
        </Suspense>
      )}
    </>
  )
}

export default StepStage

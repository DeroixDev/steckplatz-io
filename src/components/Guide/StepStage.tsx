"use client"

import {
  lazy,
  type PointerEvent,
  type ReactNode,
  type RefObject,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react"
import {
  Hand,
  LocateFixed,
  Maximize,
  Minimize,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from "lucide-react"

import { cn } from "@/lib/utils/cn"

import {
  drag,
  hold,
  register,
  release,
  resetView,
  seek,
  seekMark,
  setStep,
  type StageSlot,
  type StageState,
  toggle,
  turn,
  zoom,
} from "./stepPlayer"

const StepFullView = lazy(() => import("./StepFullView"))

type StepStageProps = {
  id: string
  title: string
  legend: string[]
  className?: string
  priority?: boolean
  /** Lädt die 3D-Bühne, sobald der Rahmen zu sehen ist. Läuft trotzdem nicht los. */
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
}: StepStageProps) => {
  const box = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLInputElement>(null)
  const grip = useRef<HTMLDivElement>(null)
  const dots = useRef<(HTMLDivElement | null)[]>([])
  const slot = useRef<StageSlot | null>(null)
  const [state, setState] = useState<StageState>("standbild")
  const [current, setCurrent] = useState<number[]>([])
  const [turned, setTurned] = useState(false)
  const [full, setFull] = useState(false)
  const solo = !!onClose
  const first = useRef(id)
  const report = useRef(onMarks)
  report.current = onMarks

  useEffect(() => {
    if (!box.current) return
    let shown = ""
    const entry: StageSlot = {
      id: first.current,
      el: box.current,
      solo,
      eager,
      onState: setState,
      onFrame: ({ time, duration, marks: views, handle, turned: away }) => {
        if (bar.current) {
          bar.current.value = String((time / duration) * 1000)
          bar.current.style.setProperty("--k", `${(time / duration) * 100}%`)
        }
        if (grip.current) {
          grip.current.style.opacity = handle ? "1" : "0"
          if (handle) {
            grip.current.style.left = `${handle.x * 100}%`
            grip.current.style.top = `${handle.y * 100}%`
          }
        }
        setTurned(away)
        const on = views.filter((view) => view.on).map(({ label }) => label)
        dots.current.forEach((dot, i) => {
          const view = views.find(({ label }) => label === i + 1)
          if (!dot) return
          // Unter dem Griff wäre die Nummer ohnehin nicht zu lesen
          const { clientWidth: w, clientHeight: h } = entry.el
          const hidden =
            view &&
            handle &&
            Math.hypot(
              (view.x - handle.x) * w + view.shift[0],
              (view.y - handle.y) * h + view.shift[1]
            ) < 48
          dot.style.opacity = view?.on && !hidden ? "1" : "0"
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
  }, [solo, eager])

  useEffect(() => {
    if (slot.current) setStep(slot.current, id)
  }, [id])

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

  // Ein Finger auf einem Teil zieht das Teil, daneben dreht er den Blick, zwei
  // Finger zoomen. Senkrechtes Wischen neben den Teilen scrollt die Seite.
  const fingers = useRef(new Map<number, { x: number; y: number }>())
  const pulling = useRef(false)
  const share = (x: number, y: number): [number, number] => {
    const { left, top, width, height } = box.current!.getBoundingClientRect()
    return [(x - left) / width, (y - top) / height]
  }
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!live || !slot.current || e.button) return
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    e.currentTarget.setPointerCapture(e.pointerId)
    if (fingers.current.size > 1) {
      if (pulling.current) release()
      pulling.current = false
    } else pulling.current = hold(slot.current, ...share(e.clientX, e.clientY))
  }
  const onMove = (e: PointerEvent) => {
    const was = fingers.current.get(e.pointerId)
    if (!was || !slot.current) return
    const now = { x: e.clientX, y: e.clientY }
    if (pulling.current) drag(slot.current, ...share(now.x, now.y))
    else if (fingers.current.size === 1)
      turn(slot.current, now.x - was.x, now.y - was.y)
    else {
      const other = [...fingers.current].find(
        ([key]) => key !== e.pointerId
      )![1]
      const [a, b] = [was, now].map(({ x, y }) =>
        Math.hypot(x - other.x, y - other.y)
      )
      if (a && b) zoom(slot.current, a / b)
    }
    fingers.current.set(e.pointerId, now)
  }
  const onUp = (e: PointerEvent) => {
    fingers.current.delete(e.pointerId)
    if (pulling.current) release()
    pulling.current = false
  }
  useEffect(() => {
    const el = box.current
    if (!el) return
    // Wer ein Teil hält, will nicht scrollen
    const onTouch = (e: TouchEvent) => {
      if (pulling.current || e.touches.length > 1) e.preventDefault()
    }
    const onWheel = (e: WheelEvent) => {
      if (!solo && !e.ctrlKey) return
      e.preventDefault()
      if (slot.current) zoom(slot.current, Math.exp(e.deltaY * 0.0012))
    }
    el.addEventListener("touchstart", onTouch, { passive: false })
    el.addEventListener("touchmove", onTouch, { passive: false })
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => {
      el.removeEventListener("touchstart", onTouch)
      el.removeEventListener("touchmove", onTouch)
      el.removeEventListener("wheel", onWheel)
    }
  }, [solo])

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
      >
        <div
          ref={box}
          className={cn(
            "absolute inset-0",
            solo ? "touch-none" : "touch-pan-y",
            live && "cursor-grab active:cursor-grabbing"
          )}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/anleitung/${id}.webp`}
            alt={`${title}. Markiert sind: ${legend.join("; ")}`}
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
          <div
            ref={grip}
            aria-hidden
            className={cn(
              "pointer-events-none absolute size-0 opacity-0 transition-opacity duration-300",
              !live && "hidden"
            )}
          >
            <span className="absolute size-12 -translate-1/2 rounded-full bg-white/30 ring-2 ring-white motion-safe:animate-ping motion-safe:[animation-duration:2.2s]" />
            <span className="absolute grid size-10 -translate-1/2 place-items-center rounded-full bg-white text-brand-700 shadow-lg">
              <Hand className="size-5" />
            </span>
          </div>
        </div>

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
      {state !== "fehler" && (
        <div className="flex items-center gap-2 border-b px-3 py-2 md:gap-3 md:px-5">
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
            aria-label="Stelle im Schritt"
            onChange={(e) =>
              slot.current && seek(slot.current, Number(e.target.value) / 1000)
            }
            className="h-8 w-full min-w-0 cursor-pointer accent-copper-500 disabled:cursor-default"
          />
          {turned && live && (
            <button
              type="button"
              aria-label="Blick zurücksetzen"
              title="Blick zurücksetzen"
              onClick={() => slot.current && resetView(slot.current)}
              className={round}
            >
              <LocateFixed className="size-5" />
            </button>
          )}
          {onStep && (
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
            className={round}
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

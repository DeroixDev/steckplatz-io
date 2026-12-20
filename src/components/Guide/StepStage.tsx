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
  register,
  seek,
  seekMark,
  setStep,
  type StageSlot,
  type StageState,
  toggle,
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

  useEffect(() => {
    if (!box.current) return
    let shown = ""
    const entry: StageSlot = {
      id: first.current,
      el: box.current,
      solo,
      eager,
      onState: setState,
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
        <div ref={box} className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(`/anleitung/${id}.webp`)}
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
            className="step-bar"
          />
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

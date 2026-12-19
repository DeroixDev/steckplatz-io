"use client"

import {
  lazy,
  type PointerEvent,
  type ReactNode,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react"
import { Maximize, Minimize, Pause, Play, Rotate3d } from "lucide-react"

import { cn } from "@/lib/utils/cn"

import {
  grab,
  register,
  seek,
  seekMark,
  type StageSlot,
  type StageState,
  toggle,
  turn,
} from "./stepPlayer"

import posters from "@/three/guide/posters.json"

const StepFullView = lazy(() => import("./StepFullView"))

type StepStageProps = {
  id: string
  title: string
  legend: string[]
  className?: string
  priority?: boolean
  /** Nur im Vollbild gesetzt */
  onClose?: () => void
  /** Legende und Text neben oder unter dem Bild, Nummern springen zur Stelle */
  children?: (jump: (label: number) => void, current: number[]) => ReactNode
}

type Poster = { label: number; x: number; y: number; shift: number[] }

/**
 * Fenster eines Bauschritts. Solange er nicht an der Reihe ist, steht hier ein
 * Standbild der Szene. Sobald er ins Bild scrollt, übernimmt die 3D-Bühne.
 */
const StepStage = ({
  id,
  title,
  legend,
  className,
  priority,
  onClose,
  children,
}: StepStageProps) => {
  const box = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLInputElement>(null)
  const dots = useRef<(HTMLDivElement | null)[]>([])
  const slot = useRef<StageSlot | null>(null)
  const [state, setState] = useState<StageState>("standbild")
  const [current, setCurrent] = useState<number[]>([])
  const [full, setFull] = useState(false)
  const solo = !!onClose
  const marks = (posters as Record<string, Poster[]>)[id] ?? []

  useEffect(() => {
    if (!box.current) return
    let shown = ""
    const entry: StageSlot = {
      id,
      el: box.current,
      solo,
      onState: setState,
      onFrame: (time, duration, views) => {
        if (bar.current) {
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
        })
        if (shown !== on.join()) {
          shown = on.join()
          setCurrent(on)
        }
      },
    }
    slot.current = entry
    const leave = register(entry)
    return () => {
      leave()
      slot.current = null
    }
  }, [id, solo])

  const live = state === "spielt" || state === "pause"

  // Ziehen dreht den Blick, senkrechtes Wischen scrollt weiter die Seite
  const drag = useRef<{ x: number; y: number } | null>(null)
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!live || (e.target as HTMLElement).closest("button,input")) return
    drag.current = { x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
    if (slot.current) grab(slot.current, true)
  }
  const onMove = (e: PointerEvent) => {
    if (!drag.current || !slot.current) return
    turn(slot.current, e.clientX - drag.current.x, e.clientY - drag.current.y)
    drag.current = { x: e.clientX, y: e.clientY }
  }
  const onUp = () => {
    drag.current = null
    if (slot.current) grab(slot.current, false)
  }

  return (
    <>
      <div
        className={cn(
          "relative aspect-4/3 w-full overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#f2f8f6,#cfe5e0)] select-none md:aspect-16/10",
          className
        )}
      >
        <div
          ref={box}
          className={cn(
            "absolute inset-0 touch-pan-y",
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
              "pointer-events-none absolute inset-0 size-full object-contain",
              live && "invisible"
            )}
          />
          {legend.map((item, i) => {
            const mark = marks.find(({ label }) => label === i + 1)
            const [dx, dy] = mark?.shift ?? [0, -34]
            return (
              <div
                key={item}
                ref={(el) => {
                  dots.current[i] = el
                }}
                aria-hidden
                className="pointer-events-none absolute size-0 transition-opacity duration-300"
                style={{
                  left: `${(mark?.x ?? 0) * 100}%`,
                  top: `${(mark?.y ?? 0) * 100}%`,
                  opacity: mark ? 1 : 0,
                }}
              >
                <svg className="absolute overflow-visible" width="1" height="1">
                  <line
                    x2={dx}
                    y2={dy}
                    stroke="#fff"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <line x2={dx} y2={dy} stroke="#0c3f3f" strokeWidth="2" />
                  <circle
                    r="4.5"
                    className="fill-copper-600"
                    stroke="#fff"
                    strokeWidth="2"
                  />
                </svg>
                <span
                  className="absolute grid size-7 -translate-1/2 place-items-center rounded-full bg-copper-600 text-sm font-black text-white ring-2 ring-white"
                  style={{ left: dx, top: dy }}
                >
                  {i + 1}
                </span>
              </div>
            )
          })}
        </div>

        {state === "laden" && (
          <p className="absolute start-4 top-4 m-0 rounded-full bg-black/55 px-3 py-1.5 text-xs font-bold text-white">
            3D lädt
          </p>
        )}
      </div>
      {state !== "fehler" && (
        <div className="flex items-center gap-3 border-b px-3 py-2 md:px-6">
          <button
            type="button"
            aria-label={
              state === "spielt" ? "Animation anhalten" : "Animation abspielen"
            }
            onClick={() => slot.current && toggle(slot.current)}
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-primary-action text-white transition-transform hover:scale-105 focus-visible:outline-4 focus-visible:outline-primary-hover"
          >
            {state === "spielt" ? (
              <Pause className="size-5 fill-current" />
            ) : (
              <Play className="ms-0.5 size-5 fill-current" />
            )}
          </button>
          <input
            ref={bar}
            type="range"
            min={0}
            max={1000}
            defaultValue={0}
            disabled={!live}
            aria-label="Stelle in der Animation"
            onChange={(e) =>
              slot.current && seek(slot.current, Number(e.target.value) / 1000)
            }
            className="h-8 w-full min-w-0 cursor-pointer accent-copper-500 disabled:cursor-default"
          />
          <span className="flex shrink-0 items-center gap-1.5 text-xs whitespace-nowrap text-body-medium max-sm:hidden">
            <Rotate3d className="size-4" aria-hidden /> Ziehen dreht
          </span>
          <button
            type="button"
            aria-label={onClose ? "Vollbild schließen" : "Vollbild öffnen"}
            title={onClose ? "Vollbild schließen" : "Vollbild öffnen"}
            onClick={onClose ?? (() => setFull(true))}
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors hover:border-primary hover:text-primary focus-visible:outline-4 focus-visible:outline-primary-hover"
          >
            {onClose ? (
              <Minimize className="size-5" />
            ) : (
              <Maximize className="size-5" />
            )}
          </button>
        </div>
      )}
      {children?.(
        (label) => slot.current && seekMark(slot.current, label),
        live ? current : []
      )}
      {full && (
        <Suspense>
          <StepFullView id={id} onClose={() => setFull(false)} />
        </Suspense>
      )}
    </>
  )
}

export default StepStage

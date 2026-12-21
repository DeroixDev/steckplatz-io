"use client"

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"
import { Check, ListOrdered, X } from "lucide-react"

import { cn } from "@/lib/utils/cn"

import { BUILD_PHASES, BUILD_STEPS } from "@/data/build-steps"

import StepLegend from "./StepLegend"
import StepStage from "./StepStage"

import { useBuildDone } from "@/hooks/useBuildDone"
import { zaehle } from "@/lib/statistik"

const IDS = BUILD_STEPS.map(({ id }) => id)

type Guide = {
  id: string
  marks: number[]
  jump: (id: string, label: number) => void
}
const GuideContext = createContext<Guide | null>(null)

/** Legende im Text: Ein Tipp zeigt die Stelle in der Werkstatt nebenan */
export const GuideLegend = ({
  id,
  legend,
}: {
  id: string
  legend: string[]
}) => {
  const guide = useContext(GuideContext)
  return (
    <StepLegend
      legend={legend}
      current={guide?.id === id ? guide.marks : []}
      onJump={(label) => guide?.jump(id, label)}
      className="-mx-2"
    />
  )
}

type StepListProps = { current: string; onPick: (id: string) => void }

const StepList = ({ current, onPick }: StepListProps) => {
  const { done } = useBuildDone()
  return (
    <ol className="m-0 list-none gap-x-8 xl:columns-2">
      {BUILD_PHASES.map(({ id, title, steps }) => (
        <li key={id} className="m-0 mb-6 break-inside-avoid">
          <p className="m-0 text-sm font-bold">{title}</p>
          <ol className="m-0 mt-2 list-none border-s-2 text-sm">
            {steps.map((entry) => (
              <li key={entry.id} className="m-0">
                <button
                  type="button"
                  aria-current={entry.id === current ? "step" : undefined}
                  onClick={() => onPick(entry.id)}
                  className={cn(
                    "-ms-0.5 block w-full cursor-pointer border-s-2 py-1 ps-4 text-start hover:text-primary focus-visible:outline-3 focus-visible:outline-primary-hover",
                    entry.id === current
                      ? "border-primary font-bold text-primary"
                      : done.includes(entry.id)
                        ? "border-primary text-body"
                        : "border-transparent text-body-medium"
                  )}
                >
                  {entry.title}
                  {done.includes(entry.id) && (
                    <Check
                      className="ms-1.5 inline size-4 text-primary"
                      aria-label="erledigt"
                    />
                  )}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  )
}

/**
 * Bauanleitung mit einer Werkstatt, die beim Scrollen stehen bleibt. Der Text
 * daneben, auf dem Handy darunter, bestimmt den Schritt. Beim Wechsel wandern
 * die Teile weiter, statt dass ein neues Bild beginnt.
 */
const GuideView = ({ children }: { children: ReactNode }) => {
  const stage = useRef<HTMLDivElement>(null)
  const jumpRef = useRef<((label: number) => void) | null>(null)
  const [id, setId] = useState(IDS[0])
  const [marks, setMarks] = useState<number[]>([])
  const [list, setList] = useState(false)
  /** Während des Sprungs zu einem Schritt zählen die Schritte dazwischen nicht */
  const locked = useRef(0)
  const index = IDS.indexOf(id)
  // Jeder neu erreichte Schritt zählt einmal, so zeigt das Dashboard, wo
  // Leser aussteigen
  const weitester = useRef(0)
  useEffect(() => {
    if (index < weitester.current) return
    weitester.current = index + 1
    zaehle("anleitung-schritt", index + 1)
  }, [index])

  useEffect(() => {
    let timer = 0
    const update = () => {
      timer = 0
      if (locked.current > Date.now()) {
        timer = window.setTimeout(update, 200)
        return
      }
      const { bottom, right } = stage.current!.getBoundingClientRect()
      // Steht die Werkstatt oben, beginnt der Text erst darunter
      const top = right > window.innerWidth * 0.8 ? bottom : 0
      const line = top + (window.innerHeight - top) * 0.45
      const passed = IDS.filter((entry) => {
        const el = document.getElementById(entry)
        return el && el.getBoundingClientRect().top <= line
      })
      setId(passed[passed.length - 1] ?? IDS[0])
    }
    const onScroll = () => {
      timer ||= window.setTimeout(update, 260)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.clearTimeout(timer)
    }
  }, [])

  const go = useCallback((next: string) => {
    const card = document.getElementById(next)
    if (!card) return
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    locked.current = Date.now() + 1400
    setId(next)
    setList(false)
    card.scrollIntoView({ behavior: calm ? "instant" : "smooth" })
  }, [])

  const jump = useCallback((next: string, label: number) => {
    locked.current = Date.now() + 600
    setId(next)
    // Erst wenn die Bühne den Schritt kennt
    window.setTimeout(() => jumpRef.current?.(label), 60)
  }, [])

  // Am Handy schrumpft die Werkstatt, sobald im Text gescrollt wird, damit
  // mehr Platz zum Lesen bleibt. Antippen vergrößert sie bis zum nächsten
  // Scrollen wieder.
  const [compact, setCompactState] = useState(false)
  const expandedAt = useRef(0)
  // Ändert sich die Höhe, verschiebt der Browser die Seite mit (Scroll
  // Anchoring). Diese Bewegung zählt nicht als Scrollen im Text.
  const calmUntil = useRef(0)
  const setCompact = useCallback((next: boolean) => {
    setCompactState((was) => {
      if (was !== next) calmUntil.current = Date.now() + 450
      return next
    })
  }, [])
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 639.98px)")
    let frame = 0
    const check = () => {
      frame = 0
      const el = stage.current
      if (!el || !narrow.matches) return setCompact(false)
      if (Date.now() < calmUntil.current) {
        expandedAt.current = window.scrollY
        return
      }
      // Erst wenn die Werkstatt oben klebt, nicht beim Seitenkopf
      const stuck =
        el.getBoundingClientRect().top <=
        parseFloat(getComputedStyle(el).top) + 1
      if (!stuck) {
        expandedAt.current = window.scrollY
        return setCompact(false)
      }
      if (Math.abs(window.scrollY - expandedAt.current) > 48) setCompact(true)
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(check)
    }
    check()
    window.addEventListener("scroll", onScroll, { passive: true })
    narrow.addEventListener("change", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      narrow.removeEventListener("change", onScroll)
    }
  }, [setCompact])
  const expand = useCallback(() => {
    expandedAt.current = window.scrollY
    setCompact(false)
  }, [setCompact])

  const step = BUILD_STEPS[index]
  return (
    <GuideContext.Provider value={{ id, marks, jump }}>
      <div
        data-compact={compact || undefined}
        className="guide-flow [--stage:min(36svh,75vw)] data-compact:[--stage:min(21svh,50vw)] lg:grid-cols-[minmax(0,1fr)_minmax(19rem,30rem)]! lg:px-page! lg:py-page! xl:gap-12 split:grid split:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] split:items-start split:gap-8 split:px-4 split:py-6"
      >
        <div
          ref={stage}
          className="sticky top-19 z-10 bg-background lg:top-24! lg:h-[calc(100dvh-7.5rem)]! split:top-21 split:flex split:h-[calc(100dvh-6rem)] split:flex-col split:overflow-hidden split:rounded-3xl split:border max-split:shadow-md"
        >
          <div className="flex items-center justify-between gap-4 border-b px-5 py-2.5 max-lg:hidden">
            <p className="m-0 truncate font-bold">
              <span className="me-2 text-body-medium tabular-nums">
                {index + 1}/{IDS.length}
              </span>
              {step.title}
            </p>
            <button
              type="button"
              aria-expanded={list}
              onClick={() => setList(!list)}
              className="flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-bold transition-colors hover:border-primary hover:text-primary focus-visible:outline-4 focus-visible:outline-primary-hover"
            >
              {list ? (
                <X className="size-4" />
              ) : (
                <ListOrdered className="size-4" />
              )}
              Alle Schritte
            </button>
          </div>
          <div className="relative split:flex split:min-h-0 split:flex-1 split:flex-col">
            <StepStage
              id={id}
              title={step.title}
              legend={step.legend}
              priority
              eager
              className="aspect-auto! h-(--stage) transition-[height] duration-300 motion-reduce:transition-none split:h-auto split:min-h-0 split:flex-1"
              onMarks={setMarks}
              jumpRef={jumpRef}
              onStep={(by) => IDS[index + by] && go(IDS[index + by])}
              compact={
                compact
                  ? {
                      label: `Schritt ${index + 1} von ${IDS.length}`,
                      onExpand: expand,
                    }
                  : undefined
              }
            />
            <div className="h-1 shrink-0 bg-background-medium">
              <div
                className="h-full bg-primary-action transition-[width] duration-500 motion-reduce:transition-none"
                style={{ width: `${((index + 1) / IDS.length) * 100}%` }}
              />
            </div>
            {list && (
              <nav
                aria-label="Schritte der Bauanleitung"
                className="absolute inset-0 overflow-y-auto bg-background p-6 xl:p-8"
              >
                <StepList current={id} onPick={go} />
              </nav>
            )}
          </div>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </GuideContext.Provider>
  )
}

export default GuideView

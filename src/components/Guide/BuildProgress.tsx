"use client"

import { useEffect, useState } from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils/cn"

import { BUILD_PHASES } from "@/data/build-steps"

import { useBuildDone } from "@/hooks/useBuildDone"

const IDS = BUILD_PHASES.flatMap(({ steps }) => steps.map(({ id }) => id))

/** Schritt, der gerade das obere Drittel des Fensters füllt */
const useCurrentStep = () => {
  const [current, setCurrent] = useState(IDS[0])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      const passed = IDS.filter((id) => {
        const el = document.getElementById(id)
        return el && el.getBoundingClientRect().top <= line
      })
      setCurrent(passed[passed.length - 1] ?? IDS[0])
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return current
}

const BuildProgress = () => {
  const current = useCurrentStep()
  const { done } = useBuildDone()
  const index = IDS.indexOf(current)
  const step = BUILD_PHASES.flatMap(({ steps }) => steps)[index]

  return (
    <>
      {/* Mobil: schmale Leiste unter dem Menü */}
      <div className="sticky top-19 z-10 border-b bg-background lg:hidden">
        <div className="flex items-baseline justify-between gap-4 px-4 py-3 text-sm">
          <span className="truncate font-bold">{step.title}</span>
          <span className="shrink-0 text-body-medium tabular-nums">
            {index + 1} / {IDS.length}
          </span>
        </div>
        <div className="h-1 bg-background-medium">
          <div
            className="h-full bg-primary-action transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${((index + 1) / IDS.length) * 100}%` }}
          />
        </div>
      </div>

      <nav
        aria-label="Schritte der Bauanleitung"
        className="sticky top-24 h-fit max-h-[calc(100vh-7rem)] w-72 shrink-0 overflow-y-auto pe-4 pb-8 max-lg:hidden"
      >
        <ol className="m-0 flex list-none flex-col gap-5">
          {BUILD_PHASES.map(({ id, title, steps }) => {
            const isActive = steps.some((entry) => entry.id === current)
            return (
              <li key={id} className="m-0">
                <a
                  href={`#${id}`}
                  className={cn(
                    "text-sm font-bold no-underline hover:text-primary",
                    isActive ? "text-primary" : "text-body"
                  )}
                >
                  {title}
                </a>
                <ol className="m-0 mt-2 list-none border-s-2 text-sm">
                  {steps.map((entry) => {
                    const isCurrent = entry.id === current
                    const isDone = done.includes(entry.id)
                    return (
                      <li key={entry.id} className="m-0">
                        <a
                          href={`#${entry.id}`}
                          aria-current={isCurrent ? "step" : undefined}
                          className={cn(
                            "-ms-0.5 block border-s-2 py-1 ps-4 no-underline hover:text-primary",
                            isCurrent
                              ? "border-primary font-bold text-primary"
                              : isDone
                                ? "border-primary text-body"
                                : "border-transparent text-body-medium"
                          )}
                        >
                          {entry.title}
                          {isDone && (
                            <Check
                              className="ms-1.5 inline size-4 text-primary"
                              aria-label="erledigt"
                            />
                          )}
                        </a>
                      </li>
                    )
                  })}
                </ol>
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}

export default BuildProgress

"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft, Check, Link2, RotateCcw } from "lucide-react"

import Illustration from "@/components/Illustration"
import { Button, ButtonLink } from "@/components/ui/buttons/Button"

import { cn } from "@/lib/utils/cn"

import { FAULT_TREE, parseFaultPath } from "@/data/fault-finder"

import { zaehle } from "@/lib/statistik"

/** Längster Weg ab einem Knoten, für einen ehrlichen Fortschrittsbalken */
const depthFrom = (id: string): number => {
  const node = FAULT_TREE[id]
  return node.type === "result"
    ? 0
    : 1 + Math.max(...node.options.map(({ next }) => depthFrom(next)))
}

const hashOf = (path: string[]) =>
  path.length > 1 ? `#weg=${path.slice(1).join(".")}` : " "

const FaultFinder = () => {
  const [path, setPathState] = useState<string[]>(["start"])
  const [copied, setCopied] = useState(false)

  // Der Weg steht in der Adresse: Neuladen und Teilen zeigen dieselbe Frage,
  // die Zurück-Taste des Browsers geht eine Antwort zurück
  const setPath = (next: string[]) => {
    setPathState(next)
    setCopied(false)
    const hash = hashOf(next)
    if (hash.trim() !== location.hash)
      history.pushState(null, "", hash.trim() ? hash : location.pathname)
  }
  useEffect(() => {
    const lesen = () => setPathState(parseFaultPath(location.hash))
    lesen()
    window.addEventListener("popstate", lesen)
    window.addEventListener("hashchange", lesen)
    return () => {
      window.removeEventListener("popstate", lesen)
      window.removeEventListener("hashchange", lesen)
    }
  }, [])
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(location.href)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  const headingRef = useRef<HTMLHeadingElement>(null)
  const isFirstRender = useRef(true)
  const id = path[path.length - 1]
  const node = FAULT_TREE[id]
  const answered = path.length - 1
  const progress = answered / (answered + depthFrom(id))

  // Nach jedem Schritt zur neuen Frage springen, auch für Screenreader
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    if (path.length === 2) zaehle("fehlerfinder-start", path[1])
    if (node.type === "result") zaehle("fehlerfinder-ergebnis", id)
    headingRef.current?.focus({ preventScroll: true })
    headingRef.current?.scrollIntoView({ block: "center" })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  return (
    <div className="overflow-hidden rounded-3xl border bg-background shadow-lg">
      <div
        className="h-2 bg-background-medium"
        role="progressbar"
        aria-label="Fortschritt"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <div
          className="h-full rounded-e-full bg-primary-action transition-[width] duration-500 motion-reduce:transition-none"
          style={{ width: `${Math.max(progress * 100, 4)}%` }}
        />
      </div>

      <div className="grid lg:grid-cols-[1fr_22rem]">
        <div className="flex min-h-128 flex-col p-5 md:p-10">
          <div className="mb-6 flex min-h-10 items-center justify-between">
            {answered > 0 ? (
              <Button
                variant="ghost"
                className="-ms-4"
                onClick={() => setPath(path.slice(0, -1))}
              >
                <ArrowLeft /> Zurück
              </Button>
            ) : (
              <span className="text-sm font-semibold tracking-wider text-primary-high-contrast uppercase">
                Fehlerfinder
              </span>
            )}
            {answered > 1 && (
              <Button
                variant="ghost"
                isSecondary
                className="-me-4"
                onClick={() => setPath(["start"])}
              >
                <RotateCcw /> Neu starten
              </Button>
            )}
          </div>

          {node.type === "question" ? (
            <>
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="text-3xl font-black outline-hidden md:text-4xl"
              >
                {node.question}
              </h2>
              {node.hint && (
                <p className="mt-3 text-body-medium">{node.hint}</p>
              )}
              <ul className="m-0 mt-8 flex list-none flex-col gap-3">
                {node.options.map(({ label, next }) => (
                  <li key={next} className="m-0">
                    <button
                      type="button"
                      onClick={() => setPath([...path, next])}
                      className={cn(
                        "w-full cursor-pointer rounded-xl border bg-background px-5 py-4 text-start text-lg font-bold transition-colors",
                        "hover:border-primary hover:bg-primary-low-contrast hover:text-primary-high-contrast",
                        "focus-visible:outline-4 focus-visible:-outline-offset-1 focus-visible:outline-primary-hover"
                      )}
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold tracking-wider text-copper-700 uppercase dark:text-copper-300">
                Darauf deutet es hin
              </p>
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="mt-1 text-3xl font-black outline-hidden md:text-4xl"
              >
                {node.title}
              </h2>
              <p className="mt-3 text-lg text-body-medium">{node.text}</p>
              <h3 className="mt-8 mb-4 text-xl">
                In dieser Reihenfolge prüfen
              </h3>
              <ol className="m-0 flex list-none flex-col gap-3">
                {node.checks.map((check, i) => (
                  <li key={check} className="m-0 flex gap-3">
                    <span
                      aria-hidden
                      className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-low-contrast text-sm font-black text-primary-high-contrast"
                    >
                      {i + 1}
                    </span>
                    <span className="leading-7">{check}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-auto flex flex-wrap gap-4 pt-8">
                <ButtonLink href={node.href}>{node.linkLabel}</ButtonLink>
                {node.codes && node.codes !== node.href && (
                  <ButtonLink href={node.codes} variant="outline">
                    Code nachschlagen
                  </ButtonLink>
                )}
                <Button variant="outline" isSecondary onClick={copyLink}>
                  <Link2 /> {copied ? "Link kopiert" : "Link kopieren"}
                </Button>
                <Button
                  variant="outline"
                  isSecondary
                  onClick={() => setPath(["start"])}
                >
                  Anderes Problem
                </Button>
              </div>
            </>
          )}
        </div>

        <aside className="flex flex-col justify-between gap-8 bg-tint-primary p-8 max-lg:hidden">
          <Illustration
            scene={node.type === "question" ? node.scene : "werkzeug"}
            className="h-64 w-full"
          />
          {answered > 0 && (
            <div>
              <p className="mb-2 text-sm font-bold">Deine Antworten</p>
              <ul className="m-0 flex list-none flex-col gap-2 text-sm text-body-medium">
                {path.slice(1).map((step, i) => {
                  const from = FAULT_TREE[path[i]]
                  if (from.type !== "question") return null
                  return (
                    <li key={step} className="m-0 flex gap-2">
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-primary"
                        aria-hidden
                      />
                      {from.options.find(({ next }) => next === step)?.label}
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}

export default FaultFinder

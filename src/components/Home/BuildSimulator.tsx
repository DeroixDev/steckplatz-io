"use client"

import { useState } from "react"
import { Check, Play, RotateCcw } from "lucide-react"

import { ChevronNext } from "@/components/Chevron"
import StepStage from "@/components/Guide/StepStage"
import { Button, ButtonLink } from "@/components/ui/buttons/Button"
import { Section, SectionHeader, SectionTag } from "@/components/ui/section"

import { cn } from "@/lib/utils/cn"

import { BUILD_STEPS } from "@/data/build-steps"

/** Alle Handgriffe der Bauanleitung, ohne das Auslegen der Teile */
const STEPS = BUILD_STEPS.filter(({ id }) => id !== "teile")

/**
 * Trockenübung: dieselbe Werkstatt wie in der Anleitung, aber nichts läuft
 * von selbst. Man zieht das Teil im Bild an seinen Platz. Ein Zug in die
 * richtige Richtung reicht, den Rest macht der Schritt allein. Geschaffte
 * Schritte lassen sich als Animation noch einmal ansehen.
 */
const BuildSimulator = () => {
  const [index, setIndex] = useState(0)
  /** So viele Schritte sind geschafft */
  const [done, setDone] = useState(0)
  /** Ein geschaffter Schritt, der gerade vorgeführt wird */
  const [watching, setWatching] = useState<number | null>(null)
  /** Zählt Vorführungen, damit derselbe Schritt auch zweimal läuft */
  const [run, setRun] = useState(0)
  const watch = (i: number) => {
    setWatching(i)
    setRun((n) => n + 1)
  }

  const shown = watching ?? index
  const step = STEPS[shown]
  const finished = done > index
  const last = index === STEPS.length - 1

  return (
    <Section
      id="trockenuebung"
      className="flex scroll-mt-24 flex-col items-center gap-10 py-12"
      aria-label={`PC in ${STEPS.length} Handgriffen bauen`}
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <SectionTag variant="plain">Trockenübung</SectionTag>
        <SectionHeader className="mt-0 mb-0">
          Bau ihn erst mal hier
        </SectionHeader>
        <p className="max-w-2xl text-lg text-body-medium md:text-xl">
          Zieh im Bild jedes Teil selbst an seinen Platz. Ein Zug in die
          richtige Richtung reicht, den Rest erledigt die Übung allein. Das
          Bereitlegen aus Schritt 1 der Anleitung entfällt hier, darum sind es
          {` ${STEPS.length} `}Übungen.
        </p>
      </div>

      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border bg-background shadow-lg lg:grid-cols-[3fr_2fr]">
        <div className="flex flex-col">
          <StepStage
            eager
            practice
            demo={watching !== null ? run : 0}
            id={step.id}
            title={step.title}
            legend={step.legend}
            className="lg:aspect-auto lg:min-h-128 lg:flex-1"
            onDone={() => setDone((n) => Math.max(n, index + 1))}
          />
        </div>

        <div className="flex min-h-0 flex-col p-6 md:p-8">
          <div
            className="mb-6 flex gap-0.5"
            role="img"
            aria-label={`${done} von ${STEPS.length} Schritten geschafft`}
          >
            {STEPS.map(({ id }, i) => (
              <span
                key={id}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors",
                  i < done
                    ? "bg-primary-action"
                    : i === index
                      ? "bg-copper-500"
                      : "bg-background-medium"
                )}
              />
            ))}
          </div>

          <div aria-live="polite">
            <p className="m-0 font-mono text-xs font-bold text-copper-700 dark:text-copper-300">
              {watching !== null
                ? "Vorführung"
                : `Übung ${index + 1} von ${STEPS.length}`}
            </p>
            <h3 className="mt-1 text-2xl font-black md:text-3xl">
              {step.title}
            </h3>
            <p className="mt-3 text-body-medium">
              {watching !== null
                ? "So sieht der Handgriff im Ganzen aus."
                : finished
                  ? "Geschafft."
                  : "Greif das Teil, auf das der Pfeil zeigt, und zieh es in Pfeilrichtung. Ohne Pfeil zieh einfach irgendwo im Bild. Lässt du los, bevor es sitzt, macht es den Rest allein."}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {watching !== null ? (
              <Button className="flex-1" onClick={() => setWatching(null)}>
                Zurück zu Übung {index + 1} <ChevronNext />
              </Button>
            ) : finished && !last ? (
              <Button className="flex-1" onClick={() => setIndex(index + 1)}>
                Weiter: {STEPS[index + 1].title} <ChevronNext />
              </Button>
            ) : finished ? (
              <ButtonLink href="/bauanleitung/" className="flex-1">
                Fertig gebaut. Zur ausführlichen Anleitung
              </ButtonLink>
            ) : null}
          </div>

          {done > 0 && (
            <div className="mt-8 flex min-h-0 flex-col">
              <p className="m-0 text-sm font-bold">Schon geschafft</p>
              <p className="m-0 text-sm text-body-medium">
                Tipp einen Schritt an, um ihn noch einmal ablaufen zu sehen.
              </p>
              <ol className="m-0 mt-3 flex max-h-64 list-none flex-col gap-1 overflow-y-auto p-0 lg:max-h-80">
                {STEPS.slice(0, done).map(({ id, title }, i) => (
                  <li key={id} className="m-0">
                    <button
                      type="button"
                      onClick={() => watch(i)}
                      aria-pressed={watching === i}
                      className={cn(
                        "flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg border px-3 text-start text-sm transition-colors hover:border-primary focus-visible:outline-4 focus-visible:outline-primary-hover",
                        watching === i &&
                          "border-primary bg-background-highlight"
                      )}
                    >
                      <Check
                        aria-hidden
                        className="size-4 shrink-0 text-primary"
                      />
                      <span className="flex-1">{title}</span>
                      {watching === i ? (
                        <RotateCcw aria-hidden className="size-4 shrink-0" />
                      ) : (
                        <Play aria-hidden className="size-4 shrink-0" />
                      )}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}

export default BuildSimulator

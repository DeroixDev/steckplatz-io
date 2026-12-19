"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowLeft, Lightbulb, TriangleAlert } from "lucide-react"
import { createPortal } from "react-dom"

import { ChevronNext } from "@/components/Chevron"
import { Alert, AlertContent } from "@/components/ui/alert"
import { Button } from "@/components/ui/buttons/Button"

import { cn } from "@/lib/utils/cn"

import { BUILD_STEPS } from "@/data/build-steps"

import StepLegend from "./StepLegend"
import StepStage from "./StepStage"

import { useFullView } from "@/hooks/useFullView"

type StepFullViewProps = {
  id: string
  onClose: () => void
}

/**
 * Bauschritt im Vollbild: Animation ohne Bedienelemente im Bild, die Erklärung
 * steht darunter, im Querformat und auf breiten Bildschirmen daneben.
 */
const StepFullView = ({ id, onClose }: StepFullViewProps) => {
  const root = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(() =>
    BUILD_STEPS.findIndex((step) => step.id === id)
  )
  const step = BUILD_STEPS[index]
  const next = BUILD_STEPS[index + 1]

  const close = () => {
    onClose()
    // In der Anleitung bei dem Schritt weitermachen, der zuletzt offen war
    if (step.id === id) return
    const card = document.getElementById(step.id)
    window.setTimeout(() => card?.scrollIntoView({ behavior: "instant" }), 350)
  }
  useFullView(root, true, close)

  const go = (to: number) => {
    if (BUILD_STEPS[to]) setIndex(to)
  }
  const latest = useRef(go)
  latest.current = go
  const at = useRef(index)
  at.current = index
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.("input")) return
      if (e.key === "ArrowRight") latest.current(at.current + 1)
      if (e.key === "ArrowLeft") latest.current(at.current - 1)
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])
  useEffect(() => {
    text.current?.scrollTo(0, 0)
  }, [index])

  return createPortal(
    <div
      ref={root}
      role="dialog"
      aria-modal
      aria-label="Bauschritt im Vollbild"
      tabIndex={-1}
      className={cn(
        "fixed inset-0 z-[9999] grid h-dvh grid-cols-1 grid-rows-[minmax(0,1fr)_auto_auto] bg-background text-body outline-none",
        "lg:grid-cols-[minmax(0,1fr)_26rem] lg:grid-rows-[minmax(0,1fr)_auto]",
        "[@media(max-height:500px)]:grid-cols-[minmax(0,1fr)_19rem] [@media(max-height:500px)]:grid-rows-[minmax(0,1fr)_auto]"
      )}
    >
      <StepStage
        key={step.id}
        id={step.id}
        title={step.title}
        legend={step.legend}
        className="aspect-auto! h-full"
        onClose={close}
      >
        {(jump, current) => (
          <div className="flex min-h-0 flex-col max-lg:max-h-[42dvh] lg:row-span-2 lg:border-s lg:[grid-area:1/2/3/3] [@media(max-height:500px)]:row-span-2 [@media(max-height:500px)]:max-h-none! [@media(max-height:500px)]:border-s [@media(max-height:500px)]:[grid-area:1/2/3/3]">
            <div
              ref={text}
              aria-live="polite"
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 lg:px-8 lg:py-8"
            >
              <p className="m-0 text-xs font-semibold tracking-wider text-primary-high-contrast uppercase lg:text-sm">
                Schritt {index + 1} von {BUILD_STEPS.length}
              </p>
              <h2 className="m-0 mt-1 text-xl font-black lg:text-3xl">
                {step.title}
              </h2>
              <p className="m-0 mt-2 text-body-medium lg:mt-4 lg:text-lg">
                {step.text}
              </p>
              {step.warning && (
                <Alert variant="warning" className="mt-4">
                  <TriangleAlert
                    className="size-6 shrink-0 self-start"
                    aria-hidden
                  />
                  <AlertContent className="text-sm">
                    {step.warning}
                  </AlertContent>
                </Alert>
              )}
              <StepLegend
                legend={step.legend}
                current={current}
                onJump={jump}
                className="-mx-2 mt-3 lg:mt-6"
              />
              {step.tip && (
                <Alert variant="update" className="mt-4">
                  <Lightbulb
                    className="size-6 shrink-0 self-start"
                    aria-hidden
                  />
                  <AlertContent className="text-sm">{step.tip}</AlertContent>
                </Alert>
              )}
            </div>
            <div className="flex shrink-0 gap-3 border-t px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              <Button
                variant="outline"
                isSecondary
                aria-label="Einen Schritt zurück"
                disabled={index === 0}
                onClick={() => go(index - 1)}
              >
                <ArrowLeft />
              </Button>
              {next ? (
                <Button
                  className="min-w-0 flex-1"
                  onClick={() => go(index + 1)}
                >
                  <span className="truncate">{next.title}</span> <ChevronNext />
                </Button>
              ) : (
                <Button className="flex-1" onClick={close}>
                  Fertig
                </Button>
              )}
            </div>
          </div>
        )}
      </StepStage>
    </div>,
    document.body
  )
}

export default StepFullView

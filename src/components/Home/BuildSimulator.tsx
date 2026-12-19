"use client"

import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { ChevronNext } from "@/components/Chevron"
import Illustration from "@/components/Illustration"
import { Button, ButtonLink } from "@/components/ui/buttons/Button"
import { Section, SectionHeader, SectionTag } from "@/components/ui/section"

import { cn } from "@/lib/utils/cn"

import { BUILD_STEPS } from "@/data/build-steps"

/** Kurzfassung der Bauanleitung, je Schritt mit dem passenden Handgriff */
const STEPS: [id: string, action: string][] = [
  ["sockel-oeffnen", "Sockel öffnen"],
  ["cpu-einsetzen", "CPU einlegen"],
  ["ram-einbauen", "RAM einrasten"],
  ["ssd-einbauen", "SSD einstecken"],
  ["waermeleitpaste", "Paste auftragen"],
  ["kuehler-aufsetzen", "Kühler aufsetzen"],
  ["mainboard-einsetzen", "Board einsetzen"],
  ["grafikkarte-einbauen", "Karte einstecken"],
  ["einschalten", "Einschalten"],
]

const BuildSimulator = () => {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const [id] = STEPS[index]
  const step = BUILD_STEPS.find((entry) => entry.id === id)!
  const next = STEPS[index + 1]

  return (
    <Section
      id="simulator"
      className="flex flex-col items-center gap-10 py-12"
      aria-label="PC in neun Schritten bauen"
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <SectionTag variant="plain">Trockenübung</SectionTag>
        <SectionHeader className="mt-0 mb-0">
          Bau ihn erst mal hier
        </SectionHeader>
        <p className="text-lg text-body-medium md:text-xl">
          Neun Handgriffe, ganz ohne Risiko für echte Teile.
        </p>
      </div>

      <div className="grid w-full max-w-6xl overflow-hidden rounded-3xl border bg-background shadow-lg lg:grid-cols-[3fr_2fr]">
        <div className="relative aspect-3/2 overflow-hidden bg-background-highlight lg:aspect-auto lg:min-h-128">
          <AnimatePresence initial={false}>
            <motion.div
              key={id}
              className="absolute inset-0"
              initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.35 }}
            >
              <Illustration
                scene={step.scene}
                alt={step.title}
                cover
                className="size-full"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col p-6 md:p-8">
          <div
            className="mb-6 flex gap-1"
            role="img"
            aria-label={`Schritt ${index + 1} von ${STEPS.length}`}
          >
            {STEPS.map(([key], i) => (
              <span
                key={key}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors",
                  i <= index ? "bg-primary-action" : "bg-background-medium"
                )}
              />
            ))}
          </div>
          <div aria-live="polite" className="flex-1">
            <h3 className="text-2xl font-black md:text-3xl">{step.title}</h3>
            <p className="mt-3 text-body-medium">{step.text}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              variant="outline"
              isSecondary
              aria-label="Einen Schritt zurück"
              disabled={index === 0}
              onClick={() => setIndex(index - 1)}
            >
              <ArrowLeft />
            </Button>
            {next ? (
              <Button className="flex-1" onClick={() => setIndex(index + 1)}>
                {next[1]} <ChevronNext />
              </Button>
            ) : (
              <ButtonLink href="/bauanleitung/" className="flex-1">
                Alle {BUILD_STEPS.length} Schritte ansehen
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </Section>
  )
}

export default BuildSimulator

"use client"

import { useEffect, useState } from "react"
import { Check, Eye, Lightbulb, RotateCcw } from "lucide-react"

import StepStage from "@/components/Guide/StepStage"
import { Button, ButtonLink } from "@/components/ui/buttons/Button"

import { cn } from "@/lib/utils/cn"

import { SEARCH_ROUNDS_TEXT } from "@/data/suchbild"

import { zaehle } from "@/lib/statistik"

type Miss = { x: number; y: number; key: number }

const TOTAL = SEARCH_ROUNDS_TEXT.reduce((sum, r) => sum + r.faults.length, 0)

/**
 * Finde den Fehler: ein fertig gebauter PC in 3D, in dem drei Einbaufehler
 * stecken. Antippen findet sie, Ziehen dreht den Blick. Jeder Fund behebt sich
 * sichtbar und erklärt, was er angerichtet hätte.
 */
const SearchPicture = () => {
  const [round, setRound] = useState(0)
  const [found, setFound] = useState<string[]>([])
  /** Vom Spieler selbst gefunden, nicht aufgelöst */
  const [own, setOwn] = useState(0)
  const [misses, setMisses] = useState(0)
  const [hints, setHints] = useState<string[]>([])
  const [miss, setMiss] = useState<Miss | null>(null)
  const [last, setLast] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const current = SEARCH_ROUNDS_TEXT[round]
  const ids = current.faults.map(({ id }) => id)
  const here = found.filter((id) => ids.includes(id))
  const complete = here.length === ids.length
  const open = current.faults.filter(({ id }) => !found.includes(id))
  const hint = [...hints]
    .reverse()
    .find((id) => !found.includes(id) && ids.includes(id))

  useEffect(() => {
    if (!miss) return
    const timer = window.setTimeout(() => setMiss(null), 900)
    return () => window.clearTimeout(timer)
  }, [miss])

  useEffect(() => {
    if (done) zaehle("suchbild-fertig", own)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done])

  const tap = (hit: string | null, x: number, y: number) => {
    if (complete) return
    if (!found.length && !misses && round === 0) zaehle("suchbild-start")
    if (hit && !found.includes(hit)) {
      setFound((list) => [...list, hit])
      setOwn((n) => n + 1)
      setLast(hit)
      return
    }
    if (hit) return
    setMisses((n) => n + 1)
    setMiss({ x, y, key: Date.now() })
  }

  const showHint = () => {
    const next = open.find(({ id }) => !hints.includes(id)) ?? open[0]
    if (next && !hints.includes(next.id)) setHints((list) => [...list, next.id])
  }

  const solve = () => {
    setFound((list) => [...new Set([...list, ...ids])])
    setLast(null)
  }

  const next = () => {
    if (round + 1 < SEARCH_ROUNDS_TEXT.length) {
      setRound(round + 1)
      setLast(null)
    } else setDone(true)
  }

  const restart = () => {
    setRound(0)
    setFound([])
    setOwn(0)
    setMisses(0)
    setHints([])
    setLast(null)
    setDone(false)
  }

  // Der letzte Fund steht kurz im Bild, ohne dass die Seite springt
  const [toast, setToast] = useState<string | null>(null)
  useEffect(() => {
    if (!last) return
    setToast(last)
    const timer = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(timer)
  }, [last])
  const toastTitle = current.faults.find(({ id }) => id === toast)?.title

  return (
    <div className="overflow-hidden rounded-3xl border bg-background shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b px-5 py-4 md:px-8">
        <div>
          <p className="m-0 text-xs font-bold tracking-wider text-primary uppercase">
            Runde {round + 1} von {SEARCH_ROUNDS_TEXT.length}
          </p>
          <h2 className="m-0 text-2xl font-black">{current.title}</h2>
        </div>
        <div
          className="flex items-center gap-2"
          role="status"
          aria-live="polite"
        >
          {ids.map((id) => (
            <span
              key={id}
              aria-hidden
              className={cn(
                "grid size-9 place-items-center rounded-full border-2 transition-colors",
                found.includes(id)
                  ? "border-primary bg-primary text-white"
                  : "border-dashed border-body-light"
              )}
            >
              {found.includes(id) && <Check className="size-5" />}
            </span>
          ))}
          <span className="ms-2 text-sm font-bold text-body-medium">
            {here.length} von {ids.length} gefunden
          </span>
        </div>
      </div>

      <div className="relative">
        <StepStage
          id={`suchbild-${round + 1}`}
          title={`Suchbild Runde ${round + 1}: ${current.title}`}
          legend={[]}
          eager
          bare
          priority
          found={found}
          onTap={tap}
          className="md:aspect-video"
        />
        {toastTitle && (
          <p className="pointer-events-none absolute inset-x-0 bottom-4 m-0 flex justify-center px-4">
            <span className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-bold text-white shadow-lg">
              <Check className="size-5" aria-hidden />
              {toastTitle}
            </span>
          </p>
        )}
        {miss && (
          <span
            key={miss.key}
            aria-hidden
            style={{ left: miss.x, top: miss.y }}
            className="pointer-events-none absolute grid -translate-1/2 animate-[miss_0.9s_ease-out_forwards] place-items-center"
          >
            <span className="size-12 rounded-full border-4 border-white/90" />
            <span className="absolute top-full mt-1 rounded-full bg-black/60 px-2 py-0.5 text-xs font-bold whitespace-nowrap text-white">
              Hier stimmt alles
            </span>
          </span>
        )}
      </div>

      <div className="grid gap-6 p-5 md:p-8 lg:grid-cols-[1fr_auto]">
        <div className="space-y-4">
          {done ? (
            <div className="space-y-3">
              <h3 className="m-0 text-2xl font-black">
                {own === TOTAL
                  ? "Alle Fehler selbst gefunden"
                  : `${own} von ${TOTAL} Fehlern selbst gefunden`}
              </h3>
              <p className="m-0 text-body-medium">
                {misses === 0
                  ? "Kein einziger Fehlgriff."
                  : misses === 1
                    ? "Ein Fehlgriff."
                    : `${misses} Fehlgriffe.`}{" "}
                {hints.length
                  ? `${hints.length} ${hints.length === 1 ? "Tipp" : "Tipps"} genutzt.`
                  : "Ganz ohne Tipps."}{" "}
                Genau diese Fehler passieren beim ersten Bau am häufigsten.
              </p>
            </div>
          ) : (
            <p className="m-0 text-lg text-body-medium">
              {current.intro}{" "}
              <span className="text-body">
                Tippe an, was falsch ist. Ziehen dreht den Blick, zwei Finger
                oder das Mausrad zoomen.
              </span>
            </p>
          )}

          {hint && !done && (
            <p className="m-0 flex gap-3 rounded-2xl bg-primary-low-contrast p-4 text-primary-high-contrast">
              <Lightbulb className="mt-0.5 size-5 shrink-0" aria-hidden />
              <span>{current.faults.find(({ id }) => id === hint)!.hint}</span>
            </p>
          )}

          <ol className="m-0 flex list-none flex-col gap-3 p-0">
            {current.faults
              .filter(({ id }) => found.includes(id))
              .map(({ id, title, text, href }) => (
                <li
                  key={id}
                  className={cn(
                    "m-0 rounded-2xl border p-4 transition-colors",
                    last === id && "border-primary"
                  )}
                >
                  <h3 className="m-0 flex items-center gap-2 text-lg">
                    <Check className="size-5 text-primary" aria-hidden />
                    {title}
                  </h3>
                  <p className="mt-2 mb-0 text-body-medium">{text}</p>
                  <ButtonLink href={href} variant="link" className="mt-1 px-0">
                    Mehr dazu
                  </ButtonLink>
                </li>
              ))}
          </ol>
        </div>

        <div className="flex flex-wrap content-start gap-3 lg:w-56 lg:flex-col">
          {done ? (
            <Button onClick={restart}>
              <RotateCcw className="size-4" aria-hidden />
              Noch einmal
            </Button>
          ) : complete ? (
            <Button onClick={next}>
              {round + 1 < SEARCH_ROUNDS_TEXT.length
                ? `Weiter zu Runde ${round + 2}`
                : "Auswertung"}
            </Button>
          ) : (
            <>
              <Button
                variant="outline"
                isSecondary
                onClick={showHint}
                disabled={open.every(({ id }) => hints.includes(id))}
              >
                <Lightbulb className="size-4" aria-hidden />
                Tipp
              </Button>
              <Button variant="outline" isSecondary onClick={solve}>
                <Eye className="size-4" aria-hidden />
                Auflösen
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default SearchPicture

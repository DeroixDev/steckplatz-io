"use client"

import { type ReactNode, useState } from "react"
import {
  Check,
  ChevronDown,
  ChevronRight,
  Minus,
  NotebookPen,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils/cn"

import Panel, { Pick } from "./Panel"

type Tone = "good" | "ok" | "warn" | "bad"

const TONE_BG: Record<Tone, string> = {
  good: "bg-success",
  ok: "bg-(--chart-3)",
  warn: "bg-warning",
  bad: "bg-error",
}

type FactsProps = {
  /** [Beschriftung, Wert, Zusatz] */
  items: [label: string, value: string, extra?: string][]
}

/** Steckbrief: die Eckdaten eines Artikels auf einen Blick */
export const Facts = ({ items }: FactsProps) => (
  <dl
    data-flow="skip"
    className={cn(
      "my-8 grid grid-cols-2 gap-3",
      // Vier Kacheln nie im Dreierraster, sonst steht eine allein
      items.length === 4
        ? "lg:grid-cols-4"
        : "md:grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))]"
    )}
  >
    {items.map(([label, value, extra]) => (
      <div
        key={label}
        className="min-w-0 rounded-xl border border-s-4 border-s-primary bg-background p-3.5"
      >
        <dt className="text-xs font-bold tracking-wide text-body-medium uppercase">
          {label}
        </dt>
        <dd className="m-0 mt-1 leading-snug font-black hyphens-auto">
          {value}
        </dd>
        {extra && (
          <dd className="m-0 mt-1 text-xs text-body-medium">{extra}</dd>
        )}
      </div>
    ))}
  </dl>
)

const VERDICT = {
  stimmt: ["Stimmt", "bg-success text-white", Check],
  teils: ["Teilweise", "bg-warning text-black", Minus],
  falsch: ["Stimmt nicht", "bg-error text-white", X],
} as const

type MythsProps = {
  title?: string
  /** [Behauptung, Urteil, Erklärung] */
  items: [claim: string, verdict: keyof typeof VERDICT, text: string][]
}

/** Behauptungen zum Aufdecken: erst raten, dann die Auflösung lesen */
export const Myths = ({ title = "Stimmt das?", items }: MythsProps) => {
  const [open, setOpen] = useState<number[]>([])
  return (
    <Panel title={title} note="Tipp auf eine Behauptung für die Auflösung.">
      <ul className="m-0 flex list-none flex-col gap-3">
        {items.map(([claim, verdict, text], i) => {
          const shown = open.includes(i)
          const [word, tone, Icon] = VERDICT[verdict]
          return (
            <li key={claim} className="m-0">
              <button
                type="button"
                aria-expanded={shown}
                onClick={() =>
                  setOpen(shown ? open.filter((n) => n !== i) : [...open, i])
                }
                className={cn(
                  "flex w-full cursor-pointer items-start gap-3 rounded-xl border p-4 text-start transition-colors focus-visible:outline-4 focus-visible:outline-primary-hover",
                  shown ? "bg-background-highlight" : "hover:border-primary"
                )}
              >
                <span className="min-w-0 flex-1">
                  <span className="block leading-snug font-bold">
                    „{claim}“
                  </span>
                  {shown && (
                    <span className="mt-2 block text-sm">
                      <span
                        className={cn(
                          "me-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 align-middle text-xs font-bold",
                          tone
                        )}
                      >
                        <Icon className="size-3.5" aria-hidden />
                        {word}
                      </span>
                      {text}
                    </span>
                  )}
                </span>
                <ChevronDown
                  aria-hidden
                  className={cn(
                    "mt-0.5 size-5 shrink-0 text-body-medium transition-transform",
                    shown && "rotate-180"
                  )}
                />
              </button>
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}

type FaqProps = {
  /** [Frage, Antwort] */
  items: [question: string, answer: string][]
}

/** Kurze Fragen und Antworten zum Aufklappen */
export const Faq = ({ items }: FaqProps) => (
  <div data-flow="skip" className="my-8 divide-y rounded-2xl border">
    {items.map(([question, answer]) => (
      <details key={question} className="group px-5">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-bold [&::-webkit-details-marker]:hidden">
          {question}
          <ChevronDown
            aria-hidden
            className="size-5 shrink-0 text-body-medium transition-transform group-open:rotate-180"
          />
        </summary>
        <p className="m-0 pb-4 text-body-medium">{answer}</p>
      </details>
    ))}
  </div>
)

type ScaleProps = {
  title?: string
  note?: string
  unit?: string
  min?: number
  max: number
  /** [bis Wert, Name, Farbe] */
  zones: [to: number, label: string, tone: Tone][]
  /** [Wert, Name] */
  marks?: [value: number, label: string][]
}

/** Skala mit Bereichen und markierten Werten, etwa für Temperatur oder Lautstärke */
export const Scale = ({
  title,
  note,
  unit = "",
  min = 0,
  max,
  zones,
  marks = [],
}: ScaleProps) => {
  const pos = (value: number) =>
    Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
  const show = (value: number) => `${value.toLocaleString("de-DE")}${unit}`
  return (
    <Panel title={title} note={note}>
      <div className={cn("relative", marks.length > 0 && "pt-8")}>
        {marks.map(([value], i) => (
          <span
            key={value}
            aria-hidden
            style={{ insetInlineStart: `${pos(value)}%` }}
            className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
          >
            <span className="grid size-6 place-items-center rounded-full bg-body text-xs font-bold text-background">
              {i + 1}
            </span>
            <span className="h-2 w-0.5 bg-body" />
          </span>
        ))}
        <div className="flex h-4 overflow-hidden rounded-full">
          {zones.map(([to, label, tone], i) => (
            <span
              key={label}
              className={cn(TONE_BG[tone], "border-e-2 border-background")}
              style={{
                width: `${pos(to) - pos(i ? zones[i - 1][0] : min)}%`,
              }}
            />
          ))}
        </div>
        <div className="mt-1 flex justify-between text-xs text-body-medium tabular-nums">
          <span>{show(min)}</span>
          <span>{show(max)}</span>
        </div>
      </div>
      <ul className="m-0 mt-4 grid list-none gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
        {zones.map(([to, label, tone], i) => (
          <li key={label} className="m-0 flex items-baseline gap-2">
            <span
              aria-hidden
              className={cn("size-3 shrink-0 rounded-sm", TONE_BG[tone])}
            />
            <span>
              <span className="font-bold tabular-nums">
                {i === zones.length - 1
                  ? `ab ${show(zones[i - 1]?.[0] ?? min)}`
                  : `bis ${show(to)}`}
              </span>{" "}
              {label}
            </span>
          </li>
        ))}
      </ul>
      {marks.length > 0 && (
        <ol className="m-0 mt-4 flex list-none flex-col gap-1.5 border-t pt-4 text-sm">
          {marks.map(([value, label], i) => (
            <li key={label} className="m-0 flex items-baseline gap-2">
              <span className="grid size-5 shrink-0 place-items-center self-center rounded-full bg-body text-xs font-bold text-background">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">{label}</span>
              <span className="shrink-0 font-bold tabular-nums">
                {show(value)}
              </span>
            </li>
          ))}
        </ol>
      )}
    </Panel>
  )
}

type TabsProps = {
  title?: string
  note?: string
  /** [Reiter, Zeilen] */
  tabs: [name: string, lines: string[]][]
}

/** Derselbe Abschnitt für verschiedene Fälle, etwa je Hersteller */
export const Tabs = ({ title, note, tabs }: TabsProps) => {
  const [active, setActive] = useState(tabs[0][0])
  const lines = tabs.find(([name]) => name === active)?.[1] ?? []
  return (
    <Panel title={title} note={note}>
      <Pick
        label={title ?? "Auswahl"}
        options={tabs.map(([name]) => [name, name] as const)}
        value={active}
        onChange={setActive}
      />
      <ul className="m-0 mt-4 flex list-none flex-col gap-2">
        {lines.map((line) => (
          <li key={line} className="m-0 flex gap-2.5">
            <ChevronRight
              aria-hidden
              className="mt-1 size-4 shrink-0 text-primary"
            />
            <span className="min-w-0">{line}</span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

type TimelineProps = {
  title?: string
  note?: string
  /** [Zeitpunkt, Überschrift, Text] */
  items: [when: string, name: string, text: string][]
}

/** Zeitleiste: was wann passiert oder fällig ist */
export const Timeline = ({ title, note, items }: TimelineProps) => (
  <Panel title={title} note={note}>
    <ol className="m-0 list-none border-s-2 border-primary/35 ps-5">
      {items.map(([when, name, text]) => (
        <li key={when + name} className="relative m-0 pb-5 last:pb-0">
          <span
            aria-hidden
            className="absolute -start-[1.7rem] top-1.5 size-3 rounded-full border-2 border-background bg-primary-action"
          />
          <span className="inline-block rounded-full bg-tint-primary px-2.5 py-0.5 text-xs font-bold text-primary">
            {when}
          </span>
          <span className="mt-1 block leading-snug font-bold">{name}</span>
          <span className="mt-0.5 block text-sm text-body-medium">{text}</span>
        </li>
      ))}
    </ol>
  </Panel>
)

type PathProps = {
  title?: string
  note?: string
  /** Stationen im Menü, die letzte ist das Ziel */
  steps: string[]
  /** Wert, der dort eingestellt wird */
  value?: string
}

/** Menüpfad im Stil eines Einstellungsbildschirms */
export const Path = ({ title, note, steps, value }: PathProps) => (
  <figure data-flow="skip" className="my-8">
    {title && <p className="m-0 mb-2 text-sm font-bold">{title}</p>}
    <div className="rounded-xl border border-[#2a3340] bg-[#12161c] p-4 font-mono text-sm text-[#e8edf2]">
      <ol className="m-0 flex list-none flex-wrap items-center gap-x-1.5 gap-y-2">
        {steps.map((step, i) => (
          <li key={step} className="m-0 flex items-center gap-1.5">
            {i > 0 && (
              <ChevronRight aria-hidden className="size-4 text-[#7d8a99]" />
            )}
            <span
              className={cn(
                "rounded px-2 py-1",
                i === steps.length - 1
                  ? "bg-[#e8edf2] font-bold text-[#12161c]"
                  : "bg-[#1f2630]"
              )}
            >
              {step}
            </span>
          </li>
        ))}
      </ol>
      {value && (
        <p className="m-0 mt-3 border-t border-[#2a3340] pt-3 text-[#9fe0b4]">
          <span className="text-[#7d8a99]">Einstellen auf: </span>
          {value}
        </p>
      )}
    </div>
    {note && (
      <figcaption className="mt-2 text-sm text-body-medium">{note}</figcaption>
    )}
  </figure>
)

const CELL = {
  ja: [Check, "text-success", "passt"],
  nein: [X, "text-error", "passt nicht"],
  teils: [Minus, "text-warning-dark", "mit Einschränkung"],
} as const

type MatrixProps = {
  title?: string
  note?: string
  /** Beschriftung der ersten Spalte */
  corner?: string
  cols: string[]
  /** [Zeilenname, je Spalte ja, nein, teils oder freier Text] */
  rows: string[][]
}

/** Raster: was passt zu was */
export const Matrix = ({ title, note, corner, cols, rows }: MatrixProps) => (
  <Panel title={title} note={note}>
    <div className="-mx-2 overflow-x-auto">
      <table className="m-0 w-full border-collapse text-sm">
        <thead>
          <tr>
            <th className="p-2 text-start text-xs font-bold text-body-medium">
              {corner}
            </th>
            {cols.map((col) => (
              <th
                key={col}
                scope="col"
                className="p-2 text-center text-xs leading-tight font-bold hyphens-auto"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells]) => (
            <tr key={name} className="border-t">
              <th scope="row" className="p-2 text-start font-bold">
                {name}
              </th>
              {cells.map((cell, i) => {
                const known = CELL[cell as keyof typeof CELL]
                if (!known)
                  return (
                    <td key={i} className="p-2 text-center tabular-nums">
                      {cell}
                    </td>
                  )
                const [Icon, tone, label] = known
                return (
                  <td key={i} className="p-2 text-center">
                    <Icon
                      aria-label={label}
                      className={cn("inline size-5", tone)}
                    />
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </Panel>
)

/** Merksatz in großer Schrift */
export const Rule = ({
  text,
  by = "Merksatz",
}: {
  text: string
  by?: string
}) => (
  <figure
    data-flow="skip"
    className="my-10 border-s-4 border-primary ps-5 md:ps-6"
  >
    <figcaption className="text-xs font-bold tracking-wide text-primary uppercase">
      {by}
    </figcaption>
    <blockquote className="m-0 mt-1 border-0 p-0 text-xl leading-snug font-black text-balance md:text-2xl">
      {text}
    </blockquote>
  </figure>
)

/** Fall aus der Praxis: ein konkretes Beispiel mit Auflösung */
export const Example = ({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) => (
  <aside
    data-flow="skip"
    className="my-8 rounded-2xl border-2 border-dashed border-primary/45 bg-tint-primary p-5 md:p-6 [&>p]:mt-3 [&>p]:mb-0"
  >
    <span className="flex items-center gap-2 text-xs font-bold tracking-wide text-primary uppercase">
      <NotebookPen className="size-4" aria-hidden />
      Aus der Praxis
    </span>
    <span className="mt-1 block text-lg leading-snug font-bold">{title}</span>
    {children}
  </aside>
)

type TiersProps = {
  /** Name der Stufe, die für die meisten passt */
  pick?: string
  /** [Stufe, für wen, Punkte] */
  items: [name: string, who: string, points: string[]][]
}

/** Klassen nebeneinander, ohne Preise: was du in welcher Stufe bekommst */
export const Tiers = ({ pick, items }: TiersProps) => (
  <div
    data-flow="skip"
    className="my-8 grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]"
  >
    {items.map(([name, who, points]) => (
      <section
        key={name}
        className={cn(
          "relative rounded-2xl border bg-background p-5",
          name === pick && "border-2 border-primary"
        )}
      >
        {name === pick && (
          <span className="absolute start-4 -top-3 rounded-full bg-primary-action px-3 py-0.5 text-xs font-bold text-white">
            Passt für die meisten
          </span>
        )}
        <p className="m-0 text-lg leading-snug font-black">{name}</p>
        <p className="m-0 mt-1 text-sm text-body-medium">{who}</p>
        <ul className="m-0 mt-3 flex list-none flex-col gap-1.5 text-sm">
          {points.map((point) => (
            <li key={point} className="m-0 flex gap-2">
              <Check
                aria-hidden
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              {point}
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
)

const OFTEN = {
  oft: ["Häufig", "bg-error text-white"],
  manchmal: ["Gelegentlich", "bg-warning text-black"],
  selten: ["Selten", "bg-background-highlight text-body"],
} as const

type CausesProps = {
  title?: string
  /** [Ursache, Häufigkeit, Erkennungszeichen, Abhilfe] */
  items: [cause: string, often: keyof typeof OFTEN, sign: string, fix: string][]
}

/** Ursachen nach Häufigkeit sortiert, mit Erkennungszeichen und Abhilfe */
export const Causes = ({
  title = "Ursachen, die häufigste zuerst",
  items,
}: CausesProps) => (
  <Panel title={title}>
    <ol className="m-0 flex list-none flex-col gap-3">
      {items.map(([cause, often, sign, fix]) => {
        const [word, tone] = OFTEN[often]
        return (
          <li key={cause} className="m-0 rounded-xl border p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="leading-snug font-bold">{cause}</span>
              <span
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-xs font-bold",
                  tone
                )}
              >
                {word}
              </span>
            </div>
            <dl className="m-0 mt-2 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[auto_1fr]">
              <dt className="text-body-medium">Daran erkennst du es</dt>
              <dd className="m-0">{sign}</dd>
              <dt className="text-body-medium">Das hilft</dt>
              <dd className="m-0">{fix}</dd>
            </dl>
          </li>
        )
      })}
    </ol>
  </Panel>
)

import { Check, X } from "lucide-react"

import Illustration from "@/components/Illustration"
import InlineLink, { BaseLink } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"

import { ARTICLES } from "@/data/guide"

import Panel from "./Panel"

type FlowProps = {
  title?: string
  note?: string
  /** [Station, was dort passiert] */
  steps: [title: string, text: string][]
}

/** Ablauf oder Signalweg: nummerierte Stationen an einer Leitung */
export const Flow = ({ title, note, steps }: FlowProps) => (
  <Panel title={title} note={note}>
    <ol className="m-0 list-none">
      {steps.map(([name, text], i) => (
        <li key={name} className="relative m-0 flex gap-4 pb-5 last:pb-0">
          {i < steps.length - 1 && (
            <span
              aria-hidden
              className="absolute start-4 top-8 bottom-0 w-0.5 -translate-x-1/2 bg-primary/35"
            />
          )}
          <span
            aria-hidden
            className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-action text-sm font-bold text-white tabular-nums"
          >
            {i + 1}
          </span>
          <span className="min-w-0 pt-1">
            <span className="block leading-snug font-bold">{name}</span>
            <span className="mt-0.5 block text-sm text-body-medium">
              {text}
            </span>
          </span>
        </li>
      ))}
    </ol>
  </Panel>
)

type BarsProps = {
  title?: string
  note?: string
  unit?: string
  /** [Name, Wert, Zusatz] */
  rows: [name: string, value: number, extra?: string][]
  max?: number
  /** Hebt eine Zeile hervor */
  focus?: string
}

/** Waagerechte Balken mit Wert daneben */
export const Bars = ({
  title,
  note,
  unit = "",
  rows,
  max,
  focus,
}: BarsProps) => {
  const top = max ?? Math.max(...rows.map(([, value]) => value))
  return (
    <Panel title={title} note={note}>
      <ul className="m-0 flex list-none flex-col gap-4">
        {rows.map(([name, value, extra]) => (
          <li key={name} className="m-0">
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span className={cn(name === focus && "font-bold")}>{name}</span>
              <span className="shrink-0 font-bold tabular-nums">
                {value.toLocaleString("de-DE")}
                {unit}
              </span>
            </div>
            <div className="mt-1.5 h-3 rounded-e-sm bg-background-highlight">
              <div
                className={cn(
                  "h-full rounded-e-sm",
                  !focus || name === focus ? "bg-(--chart-1)" : "bg-body-light"
                )}
                style={{ width: `${Math.max(0.6, (value / top) * 100)}%` }}
              />
            </div>
            {extra && (
              <p className="m-0 mt-1 text-xs text-body-medium">{extra}</p>
            )}
          </li>
        ))}
      </ul>
    </Panel>
  )
}

type CompareProps = {
  /** [Überschrift, dafür, dagegen] */
  sides: [title: string, good: string[], bad: string[]][]
}

/** Zwei oder drei Möglichkeiten nebeneinander, mit Stärken und Schwächen */
export const Compare = ({ sides }: CompareProps) => (
  <div
    data-flow="skip"
    className={cn(
      "my-8 grid overflow-hidden rounded-2xl border bg-background max-md:divide-y md:divide-x",
      sides.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"
    )}
  >
    {sides.map(([title, good, bad]) => (
      <div key={title} className="p-5 md:p-6">
        <p className="m-0 mb-4 text-lg leading-snug font-bold">{title}</p>
        <ul className="m-0 flex list-none flex-col gap-2.5 text-sm">
          {[
            ...good.map((text) => [text, true] as const),
            ...bad.map((text) => [text, false] as const),
          ].map(([text, plus]) => (
            <li key={text} className="m-0 flex gap-2.5">
              {plus ? (
                <Check className="mt-0.5 size-4 shrink-0 text-success" />
              ) : (
                <X className="mt-0.5 size-4 shrink-0 text-error" />
              )}
              <span>
                <span className="sr-only">
                  {plus ? "Vorteil: " : "Nachteil: "}
                </span>
                {text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
)

type PartsProps = {
  /** [Teil, Auswahl, Begründung, Preis in Euro], null ohne belegten Preis */
  rows: [part: string, pick: string, why: string, price: number | null][]
  note: string
}

/** Teileliste eines Beispiel-Builds mit Anteil am Budget */
export const PartsList = ({ rows, note }: PartsProps) => {
  const total = rows.reduce((sum, [, , , price]) => sum + (price ?? 0), 0)
  const top = Math.max(...rows.map(([, , , price]) => price ?? 0))
  const open = rows.some(([, , , price]) => price === null)
  const euro = (value: number) => `${value.toLocaleString("de-DE")} €`
  return (
    <Panel note={note}>
      <ul className="m-0 list-none divide-y">
        {rows.map(([part, pick, why, price]) => (
          <li key={part} className="m-0 py-4 first:pt-0">
            <div className="flex items-baseline justify-between gap-4">
              <p className="m-0 min-w-0 leading-snug">
                <span className="block text-sm text-body-medium">{part}</span>
                <span className="font-bold">{pick}</span>
              </p>
              <span className="shrink-0 font-bold tabular-nums">
                {price === null ? "Preis prüfen" : euro(price)}
              </span>
            </div>
            <div
              aria-hidden
              className="mt-2 h-1.5 rounded-e-sm bg-background-highlight"
            >
              <div
                className="h-full rounded-e-sm bg-(--chart-1)"
                style={{ width: `${((price ?? 0) / top) * 100}%` }}
              />
            </div>
            <p className="m-0 mt-2 text-sm text-body-medium">{why}</p>
          </li>
        ))}
      </ul>
      <p className="m-0 flex items-baseline justify-between gap-4 border-t pt-4 text-lg font-black">
        <span>{open ? "Summe ohne offene Preise" : "Summe"}</span>
        <span className="tabular-nums">{euro(total)}</span>
      </p>
    </Panel>
  )
}

/** Passende Artikel als Karten mit Banner, steht am Ende jedes Artikels */
export const Related = ({ links }: { links: string[] }) => (
  <section data-flow="skip" className="mt-16 border-t pt-10">
    <h2 id="passt-dazu" className="m-0 scroll-mt-28 text-2xl! font-black">
      Passt dazu
    </h2>
    <ul className="m-0 mt-6 grid list-none gap-4 sm:grid-cols-3">
      {links.map((href) => {
        const article = ARTICLES.find((entry) => entry.href === href)
        if (!article) throw new Error(`Unbekannter Artikel: ${href}`)
        return (
          <li key={href} className="m-0">
            <BaseLink
              href={href}
              className="group flex h-full gap-4 overflow-hidden rounded-2xl border bg-background text-body no-underline transition-colors hover:border-primary hover:text-body sm:flex-col sm:gap-0"
            >
              <Illustration
                scene={article.scene}
                cover
                className="w-28 shrink-0 sm:aspect-5/3 sm:w-full"
              />
              <span className="block min-w-0 py-4 pe-4 sm:px-4">
                <span className="block text-xs text-body-medium">
                  {article.category.title}
                </span>
                <span className="mt-0.5 block leading-snug font-bold group-hover:text-primary">
                  {article.title}
                </span>
              </span>
            </BaseLink>
          </li>
        )
      })}
    </ul>
  </section>
)

export const Sources = ({
  sources,
}: {
  sources: { title: string; url: string }[]
}) => (
  <section data-flow="skip" className="mt-12 text-sm">
    <h2 id="quellen" className="m-0 scroll-mt-28 text-lg! font-bold">
      Quellen und Weiterlesen
    </h2>
    <ul className="m-0 mt-3 flex list-none flex-col gap-2">
      {sources.map(({ title, url }) => (
        <li key={url} className="m-0">
          <InlineLink href={url}>{title}</InlineLink>
        </li>
      ))}
    </ul>
  </section>
)

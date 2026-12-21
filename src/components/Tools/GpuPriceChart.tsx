"use client"

import { useState } from "react"

import InlineLink from "@/components/ui/Link"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { TagButton } from "@/components/ui/tag"

import { cn } from "@/lib/utils/cn"
import { formatDate } from "@/lib/utils/date"
import { formatEuro, numberToPercent } from "@/lib/utils/numbers"

import {
  GPU_MEASUREMENTS,
  GPU_PRICES,
  highest,
  lowest,
  type PricePoint,
} from "@/data/prices"

/**
 * Reihenfarben: die beiden geprüften Statistikfarben, danach die übrigen
 * Diagrammfarben, weil es keine dritte und vierte --viz-Variable gibt.
 * Die Farbe hängt an der Reihe, nicht an ihrer Position unter den sichtbaren.
 */
const COLORS = [
  "var(--viz-1)",
  "var(--viz-2)",
  "var(--chart-3)",
  "var(--chart-4)",
]
/** Fläche der Spanne: dieselbe Farbe, nur heller */
const tint = (color: string) => `color-mix(in srgb, ${color} 30%, transparent)`
const RING = "0 0 0 2px hsl(var(--background))"

const times = GPU_MEASUREMENTS.map(({ date }) => Date.parse(date))
const [start, end] = [times[0], times[times.length - 1]]
const xOf = (date: string) => ((Date.parse(date) - start) / (end - start)) * 100

/** Achsenbeschriftung, die auf dem Handy zu nah an der vorigen läge, entfällt dort */
const MIN_DAYS_SMALL = 40
const crowded = times.map(() => false)
times.reduce((last, time, i) => {
  if (i === 0 || (time - last) / 864e5 >= MIN_DAYS_SMALL) return time
  crowded[i] = true
  return last
}, start)

/** Runde Schrittweite für die Preisachse, höchstens fünf Abschnitte */
const niceScale = (max: number) => {
  const step =
    [100, 200, 250, 500, 1000, 2000].find((s) => max / s <= 5) ?? 5000
  const top = Math.ceil(max / step) * step
  return {
    top,
    ticks: Array.from({ length: top / step + 1 }, (_, i) => i * step),
  }
}

const shortName = (title: string) => title.split(":")[0]
const dayMonth = (date: string) =>
  formatDate(date, { month: "short", year: undefined })

const range = (point: PricePoint) => {
  const [low, high] = [lowest(point), highest(point)]
  return low === high
    ? formatEuro(low)
    : `${formatEuro(low)} bis ${formatEuro(high)}`
}

const singleSource = GPU_MEASUREMENTS.filter(
  ({ sources }) => sources.length < 2
).length

/**
 * Preisverlauf der Grafikkarten. Die Linie folgt dem niedrigsten belegten
 * Preis, wo mehrere Quellen vorliegen, zeigt eine helle Markierung die Spanne
 * bis zum höchsten. Gezeichnet ohne Diagrammbibliothek, damit die Seite schon
 * auf dem Server fertig ist und kein zusätzliches Skript lädt.
 */
const GpuPriceChart = ({ tableOpen = false }: { tableOpen?: boolean }) => {
  const [hidden, setHidden] = useState<string[]>([])
  const [active, setActive] = useState<number | null>(null)
  const toggle = (name: string) =>
    setHidden((current) =>
      current.includes(name)
        ? current.filter((entry) => entry !== name)
        : // Mindestens eine Reihe bleibt sichtbar
          current.length < GPU_PRICES.series.length - 1
          ? [...current, name]
          : current
    )

  const visible = GPU_PRICES.series
    .map((series, i) => ({ ...series, color: COLORS[i] }))
    .filter(({ name }) => !hidden.includes(name))
  const { top, ticks } = niceScale(
    Math.max(...visible.flatMap(({ points }) => points.map(highest)))
  )
  const yOf = (value: number) => 100 - (value / top) * 100

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {GPU_PRICES.series.map(({ name, points }, i) => {
          const [first, last] = [points[0], points[points.length - 1]]
          const change = lowest(last) / lowest(first) - 1
          const isActive = !hidden.includes(name)
          return (
            <TagButton
              key={name}
              type="button"
              variant="outline"
              aria-pressed={isActive}
              onClick={() => toggle(name)}
              className={isActive ? "text-body" : "opacity-50"}
            >
              <span
                aria-hidden
                className="me-2 size-3 rounded-full"
                style={{ background: COLORS[i] }}
              />
              {name}
              <span className="ms-2 text-body-medium">
                {numberToPercent(change, { signDisplay: "always" })} seit{" "}
                {formatDate(first.date, { day: undefined, year: undefined })}
              </span>
            </TagButton>
          )
        })}
      </div>

      <div
        className="relative h-80 w-full md:h-96"
        role="img"
        aria-label="Liniendiagramm der Grafikkartenpreise mit der Spanne zwischen den Quellen, alle Werte stehen in der Tabelle darunter"
      >
        <div
          className="absolute top-2 right-3 bottom-8 left-16"
          onPointerLeave={() => setActive(null)}
        >
          <svg
            className="absolute inset-0 size-full overflow-visible"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            {ticks.map((tick) => (
              <line
                key={tick}
                x1={0}
                x2={100}
                y1={yOf(tick)}
                y2={yOf(tick)}
                stroke="hsl(var(--border))"
                strokeOpacity={0.6}
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {active !== null && (
              <line
                x1={xOf(GPU_MEASUREMENTS[active].date)}
                x2={xOf(GPU_MEASUREMENTS[active].date)}
                y1={0}
                y2={100}
                stroke="hsl(var(--body-medium))"
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
            )}
            {visible.map(({ name, points, color }) => (
              <polyline
                key={name}
                points={points
                  .map((point) => `${xOf(point.date)},${yOf(lowest(point))}`)
                  .join(" ")}
                fill="none"
                stroke={color}
                strokeWidth={2}
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {ticks.map((tick) => (
            <span
              key={tick}
              aria-hidden
              className="absolute right-full me-2 -translate-y-1/2 text-xs whitespace-nowrap text-body-medium tabular-nums"
              style={{ top: `${yOf(tick)}%` }}
            >
              {formatEuro(tick)}
            </span>
          ))}
          {GPU_MEASUREMENTS.map(({ date }, i) => (
            <span
              key={date}
              aria-hidden
              className={cn(
                "absolute top-full mt-2 text-xs whitespace-nowrap text-body-medium",
                i === 0
                  ? ""
                  : i === times.length - 1
                    ? "-translate-x-full"
                    : "-translate-x-1/2",
                crowded[i] && "max-sm:hidden"
              )}
              style={{ left: `${xOf(date)}%` }}
            >
              {formatDate(date, {
                day: undefined,
                month: "short",
                year: undefined,
              })}
            </span>
          ))}

          {visible.map(({ name, points, color }) =>
            points.map((point) => {
              const [low, high] = [lowest(point), highest(point)]
              const left = `${xOf(point.date)}%`
              return (
                <span key={name + point.date} aria-hidden>
                  {high > low && (
                    <>
                      <span
                        className="absolute w-3 -translate-x-1/2 rounded-full"
                        style={{
                          left,
                          top: `${yOf(high)}%`,
                          bottom: `${100 - yOf(low)}%`,
                          background: tint(color),
                        }}
                      />
                      <span
                        className="absolute size-2 -translate-1/2 rounded-full border-2 bg-background"
                        style={{
                          left,
                          top: `${yOf(high)}%`,
                          borderColor: color,
                        }}
                      />
                    </>
                  )}
                  <span
                    className="absolute size-2 -translate-1/2 rounded-full"
                    style={{
                      left,
                      top: `${yOf(low)}%`,
                      background: color,
                      boxShadow: RING,
                    }}
                  />
                </span>
              )
            })
          )}

          {/* Trefferflächen für den Hinweis beim Darüberfahren */}
          {GPU_MEASUREMENTS.map(({ date }, i) => {
            const prev = i > 0 ? xOf(GPU_MEASUREMENTS[i - 1].date) : 0
            const next =
              i < times.length - 1 ? xOf(GPU_MEASUREMENTS[i + 1].date) : 100
            const x = xOf(date)
            return (
              <span
                key={date}
                aria-hidden
                className="absolute inset-y-0"
                style={{
                  left: `${i === 0 ? 0 : (prev + x) / 2}%`,
                  right: `${100 - (i === times.length - 1 ? 100 : (x + next) / 2)}%`,
                }}
                onPointerEnter={() => setActive(i)}
                onPointerDown={() => setActive(i)}
              />
            )
          })}

          {active !== null && (
            <div
              aria-hidden
              className={cn(
                "pointer-events-none absolute top-0 z-10 min-w-44 space-y-1 rounded-xl border bg-background p-3 text-sm shadow-lg",
                xOf(GPU_MEASUREMENTS[active].date) > 50
                  ? "-ms-3 -translate-x-full"
                  : "ms-3"
              )}
              style={{ left: `${xOf(GPU_MEASUREMENTS[active].date)}%` }}
            >
              <p className="m-0 font-bold">
                {formatDate(GPU_MEASUREMENTS[active].date)}
              </p>
              {visible.map(({ name, points, color }) => (
                <p key={name} className="m-0 flex items-center gap-2">
                  <span
                    className="size-2 shrink-0 rounded-full"
                    style={{ background: color }}
                  />
                  <span className="whitespace-nowrap">{name}</span>
                  <span className="ms-auto ps-3 whitespace-nowrap tabular-nums">
                    {range(points[active])}
                  </span>
                </p>
              ))}
              <p className="m-0 text-xs text-body-medium">
                {GPU_MEASUREMENTS[active].sources.length < 2
                  ? "eine Quelle"
                  : `${GPU_MEASUREMENTS[active].sources.length} Quellen`}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-body-medium">
        <span className="flex items-center gap-2">
          <span aria-hidden className="size-2 rounded-full bg-body-medium" />
          niedrigster belegter Preis
        </span>
        <span className="flex items-center gap-2">
          <span
            aria-hidden
            className="relative h-4 w-3 rounded-full"
            style={{ background: tint("hsl(var(--body-medium))") }}
          >
            <span className="absolute top-0 left-1/2 size-2 -translate-x-1/2 rounded-full border-2 border-body-medium bg-background" />
          </span>
          Spanne bis zum höchsten Wert, wenn zwei Quellen vorliegen
        </span>
      </div>
      {singleSource > 0 && (
        <p className="text-sm text-body-medium">
          {singleSource} von {GPU_MEASUREMENTS.length} Messpunkten haben bisher
          nur eine Quelle, dort gibt es keine Spanne.
        </p>
      )}

      <details className="group" open={tableOpen}>
        <summary className="cursor-pointer font-semibold text-primary-high-contrast">
          Alle Werte als Tabelle
        </summary>
        <div className="mt-4 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Datum</TableHead>
                {GPU_PRICES.series.map(({ name }) => (
                  <TableHead key={name}>{name}</TableHead>
                ))}
                <TableHead>Quellen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {GPU_MEASUREMENTS.map(({ date, sources }, i) => (
                <TableRow key={date}>
                  <TableCell className="whitespace-nowrap">
                    {formatDate(date, { month: "short" })}
                  </TableCell>
                  {GPU_PRICES.series.map(({ name, points }) => (
                    <TableCell key={name} className="tabular-nums">
                      {range(points[i])}
                    </TableCell>
                  ))}
                  <TableCell>
                    {sources
                      .map(({ title, date: own }) =>
                        own === date
                          ? shortName(title)
                          : `${shortName(title)} vom ${dayMonth(own)}`
                      )
                      .join(", ")}
                    {sources.length < 2 && (
                      <span className="text-body-medium"> (eine Quelle)</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </details>

      <div className="text-sm text-body-medium">
        <p className="mb-1">Quellen:</p>
        <ul className="m-0 list-none space-y-1 p-0">
          {GPU_PRICES.sources.map(({ title, url, dates }) => (
            <li key={url} className="m-0">
              <InlineLink href={url}>{title}</InlineLink>,{" "}
              {dates.length > 1
                ? `Werte vom ${dayMonth(dates[0])} bis ${formatDate(dates[dates.length - 1])}`
                : `Werte vom ${formatDate(dates[0])}`}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default GpuPriceChart

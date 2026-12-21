"use client"

import { useState } from "react"
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { TagButton } from "@/components/ui/tag"

import { formatDate } from "@/lib/utils/date"
import { formatEuro, numberToPercent } from "@/lib/utils/numbers"

import { GPU_PRICES } from "@/data/prices"

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
]

const rows = GPU_PRICES.series[0].points.map(({ date }, i) => ({
  time: new Date(date).getTime(),
  ...Object.fromEntries(
    GPU_PRICES.series.map(({ name, points }) => [name, points[i].value])
  ),
}))

const toIso = (time: number) => new Date(time).toISOString()

/** Preisverlauf der Grafikkarten, Reihen lassen sich einzeln ausblenden */
const GpuPriceChart = () => {
  const [hidden, setHidden] = useState<string[]>([])
  const toggle = (name: string) =>
    setHidden((current) =>
      current.includes(name)
        ? current.filter((entry) => entry !== name)
        : // Mindestens eine Reihe bleibt sichtbar
          current.length < GPU_PRICES.series.length - 1
          ? [...current, name]
          : current
    )

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {GPU_PRICES.series.map(({ name, points }, i) => {
          const change = points[points.length - 1].value / points[0].value - 1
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
                {formatDate(points[0].date, {
                  day: undefined,
                  year: undefined,
                })}
              </span>
            </TagButton>
          )
        })}
      </div>

      <div
        className="h-80 w-full md:h-96"
        role="img"
        aria-label="Liniendiagramm der Grafikkartenpreise, alle Werte stehen in der Tabelle darunter"
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={rows}
            margin={{ top: 8, right: 12, bottom: 4, left: 0 }}
          >
            <CartesianGrid
              vertical={false}
              stroke="hsl(var(--border))"
              strokeOpacity={0.6}
            />
            <XAxis
              dataKey="time"
              type="number"
              scale="time"
              domain={["dataMin", "dataMax"]}
              ticks={rows.map(({ time }) => time)}
              tickFormatter={(time) =>
                formatDate(toIso(time), {
                  day: undefined,
                  month: "short",
                  year: undefined,
                })
              }
              tick={{ fontSize: 12, fill: "hsl(var(--body-medium))" }}
              tickLine={false}
              axisLine={false}
              minTickGap={16}
            />
            <YAxis
              width={64}
              domain={[0, "auto"]}
              tickFormatter={(value) => formatEuro(value)}
              tick={{ fontSize: 12, fill: "hsl(var(--body-medium))" }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              labelFormatter={(time) => formatDate(toIso(Number(time)))}
              formatter={(value, name) => [formatEuro(Number(value)), name]}
              contentStyle={{
                background: "hsl(var(--background))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 12,
              }}
              labelStyle={{ fontWeight: 700 }}
            />
            {GPU_PRICES.series.map(
              ({ name }, i) =>
                !hidden.includes(name) && (
                  <Line
                    key={name}
                    dataKey={name}
                    stroke={COLORS[i]}
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: COLORS[i], strokeWidth: 0 }}
                    activeDot={{ r: 6 }}
                    isAnimationActive={false}
                  />
                )
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default GpuPriceChart

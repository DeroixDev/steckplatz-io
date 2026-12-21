"use client"

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { formatDate } from "@/lib/utils/date"
import { formatEuro } from "@/lib/utils/numbers"

import { GPU_PRICES } from "@/data/prices"

import { COLORS, rows, toIso } from "./gpu-price-rows"

/**
 * Die Linien selbst. Liegt in einer eigenen Datei, damit recharts nur geladen
 * wird, wenn das Diagramm wirklich auf der Seite steht.
 */
const GpuPriceLines = ({ hidden }: { hidden: string[] }) => (
  <ResponsiveContainer width="100%" height="100%">
    <LineChart data={rows} margin={{ top: 8, right: 12, bottom: 4, left: 0 }}>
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
)

export default GpuPriceLines

import { GPU_PRICES } from "@/data/prices"

/** Farben und Datenzeilen des Preisdiagramms, ohne recharts */
export const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
]

export const rows = GPU_PRICES.series[0].points.map(({ date }, i) => ({
  time: new Date(date).getTime(),
  ...Object.fromEntries(
    GPU_PRICES.series.map(({ name, points }) => [name, points[i].value])
  ),
}))

export const toIso = (time: number) => new Date(time).toISOString()

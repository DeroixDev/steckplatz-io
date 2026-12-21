"use client"

import { useState } from "react"
import dynamic from "next/dynamic"

import { TagButton } from "@/components/ui/tag"

import { formatDate } from "@/lib/utils/date"
import { numberToPercent } from "@/lib/utils/numbers"

import { GPU_PRICES } from "@/data/prices"

import { COLORS } from "./gpu-price-rows"

// recharts misst die Breite erst im Browser, auf dem Server entsteht ohnehin
// nur die leere Fläche. Deshalb kommt der Code erst, wenn das Diagramm steht.
const GpuPriceLines = dynamic(() => import("./GpuPriceLines"), { ssr: false })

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
        <GpuPriceLines hidden={hidden} />
      </div>
    </div>
  )
}

export default GpuPriceChart

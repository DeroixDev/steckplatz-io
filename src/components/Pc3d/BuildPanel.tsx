import { useState } from "react"
import { Wind } from "lucide-react"

import { cn } from "@/lib/utils/cn"

import { BUILD_GROUPS, optionOf } from "@/data/builds-3d"

import type { Climate } from "@/three/airflow"
import type { PcBuild } from "@/three/pc"

type Values = { now: Climate; before: Climate | null }

const pressure = ({ intake, exhaust }: Climate) => {
  const part = (intake - exhaust) / Math.max(intake, exhaust)
  return part > 0.12 ? "Überdruck" : part < -0.12 ? "Unterdruck" : "Ausgewogen"
}

/** Schätzwerte der Zusammenstellung und was die letzte Änderung bewirkt hat */
export const ClimateBar = ({
  values,
  dark,
}: {
  values: Values | null
  dark: boolean
}) => {
  const now = values?.now
  const before = values?.before
  const cells: [
    label: string,
    value: string,
    change: number,
    unit: string,
    /** Ist mehr davon gut? */
    good: boolean,
  ][] = [
    [
      "CPU",
      now ? `${Math.round(now.cpu)} °C` : "–",
      now && before ? Math.round(now.cpu) - Math.round(before.cpu) : 0,
      "°",
      false,
    ],
    [
      "Grafikkarte",
      now ? `${Math.round(now.gpu)} °C` : "–",
      now && before ? Math.round(now.gpu) - Math.round(before.gpu) : 0,
      "°",
      false,
    ],
    [
      "Luft pro Stunde",
      now ? `${Math.round(now.through / 5) * 5} m³` : "–",
      now && before
        ? Math.round(now.through / 5) * 5 - Math.round(before.through / 5) * 5
        : 0,
      "",
      true,
    ],
    ["Druck", now ? pressure(now) : "–", 0, "", true],
  ]
  return (
    <dl
      aria-live="polite"
      aria-label="Geschätzte Werte bei Volllast"
      className={cn(
        "m-0 grid grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-4",
        dark && "[@media(max-height:500px)]:grid-cols-2"
      )}
    >
      {cells.map(([label, value, change, unit, good]) => (
        <div key={label} className="min-w-0">
          <dt
            className={cn(
              "text-xs",
              dark ? "text-white/70" : "text-body-medium"
            )}
          >
            {label}
          </dt>
          <dd className="m-0 flex items-baseline gap-2 whitespace-nowrap">
            <span className="text-base font-bold tabular-nums">{value}</span>
            {!!change && (
              <span
                className={cn(
                  "text-xs font-bold tabular-nums",
                  change > 0 === good
                    ? dark
                      ? "text-[#6ee0c9]"
                      : "text-success"
                    : dark
                      ? "text-[#ffab85]"
                      : "text-copper-700 dark:text-copper-400"
                )}
              >
                {change > 0 ? "+" : "−"}
                {Math.abs(change)}
                {unit}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** Gehäuse, Kühler, Karte und Lüfter tauschen */
const BuildPanel = ({
  build,
  onBuild,
  values,
  airy,
  onAir,
  dark,
}: {
  build: PcBuild
  onBuild: (build: PcBuild) => void
  values: Values | null
  airy: boolean
  onAir: () => void
  /** Vollbild, immer auf dunklem Grund */
  dark: boolean
}) => {
  const [key, setKey] = useState<keyof PcBuild>("case")
  const group = BUILD_GROUPS.find((item) => item.key === key)!
  const row = "flex [scrollbar-width:none] gap-2 overflow-x-auto"
  const bleed = dark ? "-mx-4 px-4" : "-mx-5 px-5 md:-mx-8 md:px-8"
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div
          role="group"
          aria-label="Was möchtest du tauschen?"
          className="flex min-w-0 [scrollbar-width:none] gap-5 overflow-x-auto"
        >
          {BUILD_GROUPS.map(({ key: id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={key === id}
              onClick={(e) => {
                setKey(id)
                e.currentTarget.scrollIntoView({
                  behavior: "smooth",
                  inline: "center",
                  block: "nearest",
                })
              }}
              className={cn(
                "min-h-11 shrink-0 cursor-pointer border-b-2 text-sm font-bold transition-colors focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-primary-hover",
                key === id
                  ? dark
                    ? "border-white"
                    : "border-primary text-primary"
                  : dark
                    ? "border-transparent text-white/70 hover:text-white"
                    : "border-transparent text-body-medium hover:text-primary"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-pressed={airy}
          aria-label="Luftstrom zeigen"
          title="Luftstrom zeigen"
          onClick={onAir}
          className={cn(
            "ms-auto inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm font-bold transition-colors focus-visible:outline-4 focus-visible:outline-primary-hover sm:px-4",
            airy
              ? "border-transparent bg-primary-action text-white"
              : dark
                ? "border-white/25 hover:bg-white/15"
                : "hover:border-primary hover:text-primary"
          )}
        >
          <Wind className="size-5" aria-hidden />
          <span
            className={cn(
              "max-sm:hidden",
              dark && "[@media(max-height:500px)]:hidden"
            )}
          >
            Luftstrom
          </span>
        </button>
      </div>
      <div role="group" aria-label={group.label} className={cn(row, bleed)}>
        {group.options.map(({ id, label }) => {
          const on = build[key] === id
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={(e) => {
                e.currentTarget.scrollIntoView({
                  behavior: "smooth",
                  inline: "center",
                  block: "nearest",
                })
                if (!on) onBuild({ ...build, [key]: id })
              }}
              className={cn(
                "min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-bold transition-colors focus-visible:outline-4 focus-visible:outline-primary-hover",
                on
                  ? dark
                    ? "border-transparent bg-white text-[#12282b]"
                    : "border-transparent bg-primary-action text-white"
                  : dark
                    ? "border-white/25 hover:bg-white/15"
                    : "bg-background hover:border-primary hover:text-primary"
              )}
            >
              {label}
            </button>
          )
        })}
      </div>
      <p
        className={cn(
          "m-0 min-h-10 text-sm leading-snug",
          dark ? "text-white/80" : "text-body-medium"
        )}
      >
        {optionOf(key, build).note}
      </p>
      <ClimateBar values={values} dark={dark} />
      {dark && (
        <p className="m-0 text-xs text-white/70">
          Grob geschätzt bei Volllast, keine Messung
        </p>
      )}
    </div>
  )
}

export default BuildPanel

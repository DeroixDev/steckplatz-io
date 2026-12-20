import { cn } from "@/lib/utils/cn"

import type { Climate } from "@/three/airflow"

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

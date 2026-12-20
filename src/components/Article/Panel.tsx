import type { ReactNode } from "react"

import { cn } from "@/lib/utils/cn"

type PanelProps = {
  title?: string
  /** Kleine Zeile darunter, zum Beispiel Quelle oder Annahme */
  note?: ReactNode
  children: ReactNode
  className?: string
}

/** Rahmen für alle Schaubilder und Rechner in Artikeln */
const Panel = ({ title, note, children, className }: PanelProps) => (
  <figure
    data-flow="skip"
    className={cn(
      "my-8 rounded-2xl border bg-background p-5 md:p-6",
      className
    )}
  >
    {title && (
      <p className="m-0 mb-4 text-lg leading-snug font-bold">{title}</p>
    )}
    {children}
    {note && (
      <figcaption className="mt-4 text-sm text-body-medium">{note}</figcaption>
    )}
  </figure>
)

export const pill = (active: boolean) =>
  cn(
    "min-h-11 cursor-pointer rounded-full border px-4 text-sm font-bold transition-colors focus-visible:outline-4 focus-visible:outline-primary-hover",
    active
      ? "border-transparent bg-primary-action text-white"
      : "bg-background hover:border-primary hover:text-primary"
  )

type PickProps<T extends string> = {
  label: string
  options: readonly (readonly [id: T, label: string])[]
  value: T
  onChange: (value: T) => void
}

/** Auswahlknöpfe nebeneinander */
export const Pick = <T extends string>({
  label,
  options,
  value,
  onChange,
}: PickProps<T>) => (
  <div role="group" aria-label={label} className="flex flex-wrap gap-2">
    {options.map(([id, text]) => (
      <button
        key={id}
        type="button"
        aria-pressed={value === id}
        onClick={() => onChange(id)}
        className={pill(value === id)}
      >
        {text}
      </button>
    ))}
  </div>
)

type RangeProps = {
  label: string
  value: number
  min: number
  max: number
  step?: number
  show: string
  onChange: (value: number) => void
}

/** Schieberegler mit Beschriftung und aktuellem Wert */
export const Range = ({ label, show, onChange, ...rest }: RangeProps) => (
  <label className="flex flex-col gap-1 text-sm">
    <span className="flex justify-between gap-4">
      <span>{label}</span>
      <span className="font-bold tabular-nums">{show}</span>
    </span>
    <input
      type="range"
      {...rest}
      aria-valuetext={show}
      onChange={(e) => onChange(Number(e.target.value))}
      className="h-8 w-full cursor-pointer accent-brand-500"
    />
  </label>
)

/** Ergebniswert mit Beschriftung */
export const Value = ({
  label,
  children,
  strong,
}: {
  label: string
  children: ReactNode
  strong?: boolean
}) => (
  <div className="min-w-0">
    <dt className="text-sm text-body-medium">{label}</dt>
    <dd
      className={cn(
        "m-0 font-black tabular-nums",
        strong ? "text-3xl text-primary" : "text-xl"
      )}
    >
      {children}
    </dd>
  </div>
)

export default Panel

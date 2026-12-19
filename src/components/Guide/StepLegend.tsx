import { cn } from "@/lib/utils/cn"

type StepLegendProps = {
  legend: string[]
  /** Nummern, die gerade im Bild stehen */
  current: number[]
  onJump: (label: number) => void
  className?: string
}

/** Erklärt die Nummern im Bild. Ein Tipp springt an die passende Stelle. */
const StepLegend = ({
  legend,
  current,
  onJump,
  className,
}: StepLegendProps) => (
  <ol className={cn("m-0 grid list-none gap-1", className)}>
    {legend.map((item, i) => (
      <li key={item} className="m-0">
        <button
          type="button"
          onClick={() => onJump(i + 1)}
          className={cn(
            "flex min-h-11 w-full cursor-pointer items-start gap-3 rounded-xl px-2 py-2.5 text-start transition-colors hover:bg-background-highlight focus-visible:outline-3 focus-visible:outline-primary-hover",
            current.includes(i + 1) && "bg-background-highlight"
          )}
        >
          <span
            aria-hidden
            className="mt-px grid size-6 shrink-0 place-items-center rounded-full bg-copper-600 text-xs font-black text-white"
          >
            {i + 1}
          </span>
          <span className="text-sm leading-6">{item}</span>
        </button>
      </li>
    ))}
  </ol>
)

export default StepLegend

"use client"

import { Check } from "lucide-react"

import { cn } from "@/lib/utils/cn"

import { useBuildDone } from "@/hooks/useBuildDone"

/** Großer Haken am Ende eines Schritts, auch mit staubigen Fingern zu treffen */
const StepCheck = ({ id }: { id: string }) => {
  const { done, toggle } = useBuildDone()
  const checked = done.includes(id)
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => toggle(id)}
      className={cn(
        "flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl border-2 px-4 text-start font-bold transition-colors focus-visible:outline-4 focus-visible:outline-primary-hover",
        checked
          ? "border-primary bg-primary-low-contrast text-primary-high-contrast"
          : "hover:border-primary"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "grid size-7 shrink-0 place-items-center rounded-md border-2",
          checked
            ? "border-primary-action bg-primary-action text-white"
            : "border-body-medium"
        )}
      >
        {checked && <Check className="size-5" strokeWidth={3} />}
      </span>
      {checked ? "Erledigt" : "Als erledigt abhaken"}
    </button>
  )
}

export default StepCheck

"use client"

import { cn } from "@/lib/utils/cn"

import StepStage from "./StepStage"

type StepSceneProps = {
  id: string
  title: string
  legend: string[]
  priority?: boolean
}

/** Animation mit Legende. Ein Tipp auf eine Nummer springt an die Stelle. */
const StepScene = (props: StepSceneProps) => (
  <StepStage {...props}>
    {(jump, current) => (
      <ol className="m-0 grid list-none gap-1 p-3 sm:grid-cols-2 md:px-6 md:pt-5">
        {props.legend.map((item, i) => (
          <li key={item} className="m-0">
            <button
              type="button"
              onClick={() => jump(i + 1)}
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
    )}
  </StepStage>
)

export default StepScene

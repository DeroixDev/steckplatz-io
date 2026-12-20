"use client"

import { Check, RotateCcw } from "lucide-react"

import { cn } from "@/lib/utils/cn"

import Panel from "./Panel"

import { useStored } from "@/hooks/useStored"

const NONE: number[] = []

type ChecklistProps = {
  /** Eindeutig auf der ganzen Seite, der Stand bleibt im Browser gespeichert */
  id: string
  title?: string
  items: string[]
}

/** Liste zum Abhaken, merkt sich den Stand */
const Checklist = ({ id, title = "Zum Abhaken", items }: ChecklistProps) => {
  const [done, setDone] = useStored<number[]>(`liste-${id}`, NONE)
  const count = items.filter((_, i) => done.includes(i)).length
  return (
    <Panel>
      <div className="mb-3 flex items-center justify-between gap-4">
        <p className="m-0 text-lg leading-snug font-bold">{title}</p>
        <p
          aria-live="polite"
          className="m-0 shrink-0 text-sm text-body-medium tabular-nums"
        >
          {count} von {items.length}
        </p>
      </div>
      <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-background-medium">
        <div
          className="h-full bg-primary-action transition-[width] motion-reduce:transition-none"
          style={{ width: `${(count / items.length) * 100}%` }}
        />
      </div>
      <ul className="m-0 list-none">
        {items.map((item, i) => {
          const on = done.includes(i)
          return (
            <li key={item} className="m-0">
              <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg py-2.5 hover:text-primary">
                <input
                  type="checkbox"
                  checked={on}
                  onChange={() =>
                    setDone(on ? done.filter((n) => n !== i) : [...done, i])
                  }
                  className="peer sr-only"
                />
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 grid size-5 shrink-0 place-items-center rounded-sm border-2 peer-focus-visible:outline-4 peer-focus-visible:outline-primary-hover",
                    on
                      ? "border-transparent bg-primary-action text-white"
                      : "border-body-medium"
                  )}
                >
                  {on && <Check className="size-4" strokeWidth={3} />}
                </span>
                <span className={cn(on && "text-body-medium line-through")}>
                  {item}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
      {count > 0 && (
        <button
          type="button"
          onClick={() => setDone(NONE)}
          className="mt-2 inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-bold text-primary hover:text-primary-hover"
        >
          <RotateCcw className="size-4" aria-hidden /> Zurücksetzen
        </button>
      )}
    </Panel>
  )
}

export default Checklist

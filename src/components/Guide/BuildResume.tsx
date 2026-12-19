"use client"

import { Button, ButtonLink } from "@/components/ui/buttons/Button"

import { BUILD_STEPS } from "@/data/build-steps"

import { useBuildDone } from "@/hooks/useBuildDone"

/** Erscheint erst, wenn schon etwas abgehakt ist */
const BuildResume = () => {
  const { done, reset } = useBuildDone()
  const count = BUILD_STEPS.filter(({ id }) => done.includes(id)).length
  if (!count) return null
  const index = BUILD_STEPS.findIndex(({ id }) => !done.includes(id))
  const next = BUILD_STEPS[index]

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-3xl bg-linear-to-b from-brand-700 to-brand-500 p-6 text-white md:p-8">
      <div className="min-w-0 flex-1 basis-64">
        <p className="m-0 text-2xl font-black">
          {next
            ? `${count} von ${BUILD_STEPS.length} Schritten geschafft`
            : "Alle Schritte geschafft"}
        </p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/25">
          <div
            className="h-full rounded-full bg-white"
            style={{ width: `${(count / BUILD_STEPS.length) * 100}%` }}
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {next && (
          <ButtonLink
            href={`#${next.id}`}
            variant="outline"
            className="border-white bg-white text-brand-700 hover-link:text-brand-700!"
          >
            Weiter: {next.title}
          </ButtonLink>
        )}
        <Button
          variant="outline"
          className="border-white text-white hover-link:text-white!"
          onClick={reset}
        >
          Zurücksetzen
        </Button>
      </div>
    </div>
  )
}

export default BuildResume

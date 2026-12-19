import Illustration, { type SceneName } from "@/components/Illustration"

import { cn } from "@/lib/utils/cn"

import { BUILD_STEPS } from "@/data/build-steps"

import StepScene from "./StepScene"

type FigureProps = {
  alt?: string
  caption?: string
  className?: string
} & ({ scene: SceneName; step?: never } | { step: string; scene?: never })

/**
 * Bild im Artikel: `<Figure scene="cpu" alt="..." />` zeigt eine Illustration,
 * `<Figure step="frontpanel" />` die Animation eines Bauschritts.
 */
const Figure = ({ scene, step, alt, caption, className }: FigureProps) => {
  const entry = BUILD_STEPS.find(({ id }) => id === step)
  if (step && !entry) throw new Error(`Unbekannter Bauschritt: ${step}`)
  return (
    <figure className={cn("my-8", className)} data-flow="skip">
      {entry ? (
        <div className="overflow-hidden rounded-2xl border bg-background">
          <StepScene id={entry.id} title={entry.title} legend={entry.legend} />
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-tint-primary">
          <Illustration
            scene={scene!}
            alt={alt}
            className="mx-auto max-h-96 w-full p-8"
          />
        </div>
      )}
      {caption && (
        <figcaption className="mt-3 text-sm text-body-medium">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

export default Figure

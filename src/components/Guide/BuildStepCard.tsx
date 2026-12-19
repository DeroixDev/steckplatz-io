import { Lightbulb, TriangleAlert, Video } from "lucide-react"

import StepCheck from "@/components/Guide/StepCheck"
import StepScene from "@/components/Guide/StepScene"
import { Alert, AlertContent } from "@/components/ui/alert"
import { LinkWithArrow } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"

import { BUILD_STEPS } from "@/data/build-steps"

type BuildStepCardProps = {
  id: string
  /** Im Artikel ohne Link auf sich selbst */
  withLink?: boolean
  className?: string
  priority?: boolean
}

/**
 * Ein Schritt der Bauanleitung: 3D-Animation mit nummerierten Stellen, Legende
 * und Text. In Artikeln als `<BuildStep id="cpu-einsetzen" />`.
 */
const BuildStepCard = ({
  id,
  withLink,
  className,
  priority,
}: BuildStepCardProps) => {
  const index = BUILD_STEPS.findIndex((step) => step.id === id)
  if (index < 0) throw new Error(`Unbekannter Bauschritt: ${id}`)
  const { title, view, text, legend, tip, warning, href } = BUILD_STEPS[index]

  return (
    <section
      id={id}
      data-flow="skip"
      className={cn(
        "scroll-mt-40! overflow-hidden rounded-3xl border bg-background",
        className
      )}
    >
      <StepScene id={id} title={title} legend={legend} priority={priority} />

      <div className="flex flex-col gap-6 p-5 pt-3 md:p-8 md:pt-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
            <p className="m-0 font-semibold tracking-wider text-primary-high-contrast uppercase">
              Schritt {index + 1} von {BUILD_STEPS.length}
            </p>
            <p className="m-0 flex items-center gap-1.5 text-body-medium">
              <Video className="size-4" aria-hidden />
              <span className="sr-only">Blickwinkel: </span>
              {view}
            </p>
          </div>
          <h3 className="m-0 text-2xl font-black md:text-3xl">{title}</h3>
          <p className="m-0 text-body-medium md:text-lg">{text}</p>
        </div>

        {warning && (
          <Alert variant="warning">
            <TriangleAlert className="size-6 shrink-0 self-start" aria-hidden />
            <AlertContent className="text-sm">{warning}</AlertContent>
          </Alert>
        )}
        {tip && (
          <Alert variant="update">
            <Lightbulb className="size-6 shrink-0 self-start" aria-hidden />
            <AlertContent className="text-sm">{tip}</AlertContent>
          </Alert>
        )}
        {withLink && href && (
          <LinkWithArrow href={href}>Im Detail nachlesen</LinkWithArrow>
        )}
        {withLink && <StepCheck id={id} />}
      </div>
    </section>
  )
}

export default BuildStepCard

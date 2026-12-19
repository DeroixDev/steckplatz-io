import { Lightbulb, TriangleAlert } from "lucide-react"

import { GuideLegend } from "@/components/Guide/GuideView"
import StepCheck from "@/components/Guide/StepCheck"
import StepScene from "@/components/Guide/StepScene"
import { Alert, AlertContent } from "@/components/ui/alert"
import { LinkWithArrow } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"

import { BUILD_STEPS } from "@/data/build-steps"

type BuildStepCardProps = {
  id: string
  /** In der Anleitung steht die Werkstatt fest daneben, hier nur der Text */
  inGuide?: boolean
  className?: string
}

/**
 * Ein Schritt der Bauanleitung: 3D-Werkstatt mit nummerierten Stellen, Legende
 * und Text. In Artikeln als `<BuildStep id="cpu-einsetzen" />`.
 */
const BuildStepCard = ({ id, inGuide, className }: BuildStepCardProps) => {
  const index = BUILD_STEPS.findIndex((step) => step.id === id)
  if (index < 0) throw new Error(`Unbekannter Bauschritt: ${id}`)
  const { title, text, legend, tip, warning, href } = BUILD_STEPS[index]

  return (
    <section
      id={id}
      data-flow="skip"
      className={cn(
        "scroll-mt-40! overflow-hidden rounded-3xl border bg-background",
        inGuide &&
          "split:scroll-mt-24! max-split:scroll-mt-[calc(9.5rem+var(--stage))]!",
        className
      )}
    >
      {!inGuide && <StepScene id={id} title={title} legend={legend} />}

      <div
        className={cn(
          "flex flex-col gap-6 p-5 md:p-8",
          !inGuide && "pt-3 md:pt-4"
        )}
      >
        <div className="flex flex-col gap-2">
          <p className="m-0 text-sm font-semibold tracking-wider text-primary-high-contrast uppercase">
            Schritt {index + 1} von {BUILD_STEPS.length}
          </p>
          <h3 className="m-0 text-2xl font-black md:text-3xl">{title}</h3>
          <p className="m-0 text-body-medium md:text-lg">{text}</p>
        </div>

        {inGuide && <GuideLegend id={id} legend={legend} />}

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
        {inGuide && href && (
          <LinkWithArrow href={href}>Im Detail nachlesen</LinkWithArrow>
        )}
        {inGuide && <StepCheck id={id} />}
      </div>
    </section>
  )
}

export default BuildStepCard

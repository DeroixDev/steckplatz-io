import { Lightbulb, TriangleAlert, Video } from "lucide-react"

import StepCheck from "@/components/Guide/StepCheck"
import Illustration from "@/components/Illustration"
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
 * Ein Schritt der Bauanleitung: Bild mit nummerierten Markierungen, Text und
 * passende Legende. In Artikeln als `<BuildStep id="cpu-einsetzen" />`.
 */
const BuildStepCard = ({
  id,
  withLink,
  className,
  priority,
}: BuildStepCardProps) => {
  const index = BUILD_STEPS.findIndex((step) => step.id === id)
  if (index < 0) throw new Error(`Unbekannter Bauschritt: ${id}`)
  const { scene, title, view, text, legend, tip, warning, href } =
    BUILD_STEPS[index]

  return (
    <section
      id={id}
      data-flow="skip"
      className={cn(
        "scroll-mt-28 overflow-hidden rounded-3xl border bg-background",
        className
      )}
    >
      <Illustration
        scene={scene}
        alt={`${title}. Im Bild markiert: ${legend.join("; ")}`}
        className="h-auto w-full"
        priority={priority}
      />

      <div className="flex flex-col gap-6 p-5 md:p-8">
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

        <ol className="m-0 grid list-none gap-3 sm:grid-cols-2">
          {legend.map((item, i) => (
            <li key={item} className="m-0 flex items-start gap-3">
              <span
                aria-hidden
                className="mt-px grid size-6 shrink-0 place-items-center rounded-full bg-copper-600 text-xs font-black text-white"
              >
                {i + 1}
              </span>
              <span className="text-sm leading-6">{item}</span>
            </li>
          ))}
        </ol>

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

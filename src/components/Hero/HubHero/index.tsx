import { ReactElement } from "react"

import type { CommonHeroProps } from "@/lib/types"

import Breadcrumbs, { type BreadcrumbsProps } from "@/components/Breadcrumbs"
import { CallToAction } from "@/components/Hero/CallToAction"
import Illustration, { type SceneName } from "@/components/Illustration"
import { Stack } from "@/components/ui/flex"

import { cn } from "@/lib/utils/cn"

export type HubHeroProps = Omit<CommonHeroProps, "scene"> & {
  scene: SceneName
  breadcrumbs?: BreadcrumbsProps
}
const HubHero = ({
  breadcrumbs,
  scene,
  title,
  description,
  buttons,
  className,
}: HubHeroProps) => {
  if (buttons && buttons.length > 2) {
    throw new Error(
      "Can not have more than two call-to-action buttons in this hero component."
    )
  }

  return (
    <div className={cn("relative", className)}>
      <Illustration
        scene={scene}
        cover
        priority
        className="h-[192px] w-full md:h-[256px] lg:h-[320px] xl:h-[500px] 2xl:h-[560px]"
      />
      <Stack
        data-label="hero-content"
        className={cn(
          "gap-4 p-4 lg:p-8",
          "text-center xl:text-start",
          "xl:rounded-se-3xl xl:border-t-4 xl:border-copper-500",
          "xl:bg-background xl:dark:bg-background-highlight",
          "xl:absolute xl:bottom-0 xl:max-w-md xl:pe-10",
          "break-words",
          "xl:start-0"
        )}
      >
        {breadcrumbs && (
          <Breadcrumbs
            {...breadcrumbs}
            className="[&_ol]:justify-center xl:[&_ol]:justify-start"
          />
        )}
        <Stack className="max-w-screen-md gap-2 self-center md:gap-1">
          <h1 className="text-4xl lg:text-5xl">{title}</h1>

          <p className="text-lg text-pretty">{description}</p>
        </Stack>
        {buttons && (
          <Stack
            className={cn(
              "flex-col gap-4 md:flex-row",
              "md:justify-center xl:justify-start"
            )}
          >
            {buttons?.map((button, idx) => {
              if (!button) return

              // If it's a React element, render it directly
              if (typeof button === "object" && "type" in button) {
                return <div key={idx}>{button as ReactElement<unknown>}</div>
              }

              // Otherwise, render as button props
              return <CallToAction key={idx} index={idx} {...button} />
            })}
          </Stack>
        )}
      </Stack>
    </div>
  )
}

export default HubHero

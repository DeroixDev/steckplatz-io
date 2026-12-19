import { cva, type VariantProps } from "class-variance-authority"
import type { ReactElement, ReactNode } from "react"

import type { CommonHeroProps } from "@/lib/types"

import Breadcrumbs, { type BreadcrumbsProps } from "@/components/Breadcrumbs"
import Illustration from "@/components/Illustration"

import { cn } from "@/lib/utils/cn"

import { CallToAction } from "../CallToAction"

const variants = cva("flex border-b", {
  variants: {
    variant: {
      "no-divider": "border-none",
    },
  },
})

/**
 * Kopfbereich mit Text links und Illustration oder Komponente rechts. Die
 * Illustration rückt mobil über den Text, eine Komponente darunter.
 */
export type PageHeroProps = CommonHeroProps &
  VariantProps<typeof variants> & {
    breadcrumbs: BreadcrumbsProps
    /** Zwischen Brotkrumen und Titel, z. B. ein Tag */
    eyebrow?: ReactNode
    heroComponent?: ReactNode
  }

const PageHero = ({
  breadcrumbs,
  eyebrow,
  scene,
  heroComponent,
  title,
  description,
  buttons,
  variant,
  className,
}: PageHeroProps) => {
  const isBanner = scene?.startsWith("thema-")
  return (
    <div
      className={cn(
        variants({ variant }),
        // Both the image and the component render _after_ the text, landing at
        // the end (right) on desktop. On mobile the column stacks the aside
        // _below_ the text, except an image is lifted _above_ it via reverse.
        scene ? "max-lg:flex-col-reverse" : "max-lg:flex-col",
        className
      )}
    >
      <div
        className={cn(
          "max-w-3xl flex-1 px-page py-hero lg:pt-hero-2x",
          description && "lg:mb-hero-2x"
        )}
      >
        <div className="mb-space-2x">
          <Breadcrumbs {...breadcrumbs} />
        </div>

        {eyebrow && <div className="mb-space-2x">{eyebrow}</div>}

        <h1 className="text-4xl font-black not-last:mb-space lg:text-6xl">
          {title}
        </h1>

        {description && (
          <div className="space-y-[0.5lh] text-lg not-last:mb-space-3x">
            {typeof description === "string" ? (
              <p>{description}</p>
            ) : (
              description
            )}
          </div>
        )}

        {buttons && (
          <div className="flex flex-col gap-4 md:flex-row">
            {buttons.map((button, idx) => {
              if (!button) return
              // If it's a React element, render it directly
              if (typeof button === "object" && "type" in button) {
                return <div key={idx}>{button as ReactElement<unknown>}</div>
              }
              // Otherwise, render as button props
              return <CallToAction key={idx} index={idx} {...button} />
            })}
          </div>
        )}
      </div>

      {scene && (
        <div className="grid flex-1 place-items-center p-page max-lg:pb-0 lg:ps-0">
          <Illustration
            scene={scene}
            cover={isBanner}
            className={
              isBanner
                ? "aspect-5/2 w-full rounded-2xl border"
                : "h-44 max-w-full md:h-56 lg:h-72 xl:h-80"
            }
          />
        </div>
      )}

      {heroComponent && (
        <div className="flex-1 px-page pb-hero lg:pt-hero-2x">
          {heroComponent}
        </div>
      )}
    </div>
  )
}

export default PageHero

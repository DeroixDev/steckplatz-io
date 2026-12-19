import type { HeroButton } from "@/lib/types"

import { ButtonLink } from "@/components/ui/buttons/Button"

import { cn } from "@/lib/utils/cn"

/** Der erste Knopf ist gefüllt, weitere sind umrandet */
export const CallToAction = ({
  content,
  index,
  className,
  ...props
}: HeroButton & { index: number }) => (
  <ButtonLink
    variant={index === 0 ? "solid" : "outline"}
    isSecondary={index !== 0}
    className={cn("flex-1 md:flex-initial", className)}
    {...props}
  >
    {content}
  </ButtonLink>
)

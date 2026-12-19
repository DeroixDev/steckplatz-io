import Illustration, { type SceneName } from "@/components/Illustration"

import { cn } from "@/lib/utils/cn"

type FigureProps = {
  scene: SceneName
  alt: string
  caption?: string
  className?: string
}

/** Illustration im Artikel, `<Figure scene="cpu" alt="..." caption="..." />` */
const Figure = ({ scene, alt, caption, className }: FigureProps) => (
  <figure className={cn("my-8", className)}>
    <div className="overflow-hidden rounded-2xl bg-tint-primary">
      <Illustration
        scene={scene}
        alt={alt}
        className={cn(
          "mx-auto w-full",
          !scene.startsWith("bau-") && "max-h-96 p-8"
        )}
      />
    </div>
    {caption && (
      <figcaption className="mt-3 text-sm text-body-medium">
        {caption}
      </figcaption>
    )}
  </figure>
)

export default Figure

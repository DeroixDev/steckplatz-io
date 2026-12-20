import { asset } from "@/lib/utils/asset"
import { cn } from "@/lib/utils/cn"

import manifest from "@/illustrations/manifest.json"

export type SceneName = keyof typeof manifest

type IllustrationProps = {
  scene: SceneName
  /** Beschreibung, wenn das Bild Inhalt trägt. Ohne gilt es als Dekoration. */
  alt?: string
  className?: string
  /** Füllt den Rahmen randlos, statt sich einzupassen */
  cover?: boolean
  priority?: boolean
}

/**
 * Vektor-Illustration aus `public/illustrationen`. Gezeichnet wird sie von der
 * 3D-Engine in `src/illustrations`, neu erzeugen mit `pnpm illustrationen`.
 */
const Illustration = ({
  scene,
  alt = "",
  className,
  cover,
  priority,
}: IllustrationProps) => {
  const [width, height] = manifest[scene]
  return (
    // SVG braucht keine Bildoptimierung, next/image brächte hier nichts
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(`/illustrationen/${scene}.svg`)}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={cn(cover ? "object-cover" : "object-contain", className)}
    />
  )
}

export default Illustration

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
      // Kein fetchPriority="high": React macht daraus einen Vorladehinweis in
      // den Seitendaten, und die werden beim Vorabladen eines Links auf jeder
      // anderen Seite mit ausgeführt. eager reicht für das Bild oben.
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn(
        cover ? "object-cover" : "object-contain",
        // Übergangslösung aus dem Gutachten (B09): Im dunklen Design wird das
        // helle Bild gedämpft, statt eine zweite Fassung zu zeichnen
        "dark:brightness-50 dark:contrast-115 dark:saturate-90",
        className
      )}
    />
  )
}

export default Illustration

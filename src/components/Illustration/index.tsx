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

const DUNKEL = "(prefers-color-scheme: dark)"

/**
 * Vektor-Illustration aus `public/illustrationen`. Gezeichnet wird sie von der
 * 3D-Engine in `src/illustrations`, neu erzeugen mit `pnpm illustrationen`.
 * Zu jedem Bild gibt es `<name>-dunkel.svg` für das dunkle Design.
 *
 * Das Design folgt der Klasse `dark` am `<html>`. Meist entspricht sie der
 * Einstellung des Systems, sie lässt sich aber von Hand umstellen. Darum:
 *
 * 1. Das übliche Bild wählt per `<picture>` nach der Systemeinstellung. Es
 *    ist sichtbar, solange Klasse und System übereinstimmen, und wird als
 *    Kopfbild sofort geladen, schon vom Vorlader des Browsers.
 * 2. Zwei Ersatzbilder, hell und dunkel, für den Fall, dass jemand das Design
 *    gegen das System umgestellt hat. Sonst sind sie ausgeblendet.
 *
 * Ausgeblendet heißt `display: none` am umgebenden `<picture>`, und ein Bild
 * mit `loading="lazy"` ohne Box lädt der Browser nicht. Die Ersatzbilder
 * tragen bewusst kein `<source>`: Chrome lädt sonst beim Vorausscannen das
 * Bild aus dem `<source>` mit, obwohl es nie sichtbar wird. Nur das sofort
 * geladene Kopfbild kommt bei umgestelltem Design zusätzlich.
 *
 * Sichtbare `<picture>` haben `display: contents`, so wirkt `className` am
 * Bild wie bisher, auch eigene Klassen wie `hidden lg:block`.
 */
const Illustration = ({
  scene,
  alt = "",
  className,
  cover,
  priority,
}: IllustrationProps) => {
  const [width, height] = manifest[scene]
  const hell = asset(`/illustrationen/${scene}.svg`)
  const dunkel = asset(`/illustrationen/${scene}-dunkel.svg`)
  const bild = {
    width,
    height,
    decoding: "async",
    className: cn(cover ? "object-cover" : "object-contain", className),
  } as const

  return (
    <>
      <picture className="contents [@media(prefers-color-scheme:dark)]:not-dark:hidden [@media(prefers-color-scheme:light)]:dark:hidden">
        <source media={DUNKEL} srcSet={dunkel} />
        {/* SVG braucht keine Bildoptimierung, next/image brächte hier nichts */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          // Kein fetchPriority="high": React macht daraus einen Vorladehinweis
          // in den Seitendaten, und die werden beim Vorabladen eines Links auf
          // jeder anderen Seite mit ausgeführt. eager reicht für das Bild oben.
          loading={priority ? "eager" : "lazy"}
          src={hell}
          alt={alt}
          {...bild}
        />
      </picture>
      {/* Hell gewählt, System dunkel */}
      <picture className="hidden [@media(prefers-color-scheme:dark)]:not-dark:contents">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" src={hell} alt={alt} {...bild} />
      </picture>
      {/* Dunkel gewählt, System hell */}
      <picture className="hidden [@media(prefers-color-scheme:light)]:dark:contents">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" src={dunkel} alt={alt} {...bild} />
      </picture>
    </>
  )
}

export default Illustration

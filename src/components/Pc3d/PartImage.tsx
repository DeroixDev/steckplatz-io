import { cn } from "@/lib/utils/cn"

/** Breite und Höhe der Dateien in public/modelle */
const SIZES = {
  cpu: [796, 887],
  explosion: [960, 858],
  gehaeuse: [876, 960],
  grafikkarte: [960, 553],
  kuehler: [901, 889],
  mainboard: [697, 960],
  netzteil: [960, 687],
  pc: [900, 960],
  ram: [331, 960],
  ssd: [768, 531],
} as const

export type PartImageName = keyof typeof SIZES

type PartImageProps = {
  name: PartImageName
  /** Leer lassen, wenn der Text daneben schon alles sagt */
  alt?: string
  className?: string
}

/** Standbild eines 3D-Modells aus `src/three`, freigestellt */
const PartImage = ({ name, alt = "", className }: PartImageProps) => {
  const [width, height] = SIZES[name]
  return (
    // Schon als WebP in passender Größe, next/image brächte hier nichts
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/modelle/${name}.webp`}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className={cn("object-contain", className)}
    />
  )
}

export default PartImage

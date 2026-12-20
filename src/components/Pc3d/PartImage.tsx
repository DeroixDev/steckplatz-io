import { asset } from "@/lib/utils/asset"
import { cn } from "@/lib/utils/cn"

/** Breite und Höhe der Dateien in public/modelle */
const SIZES = {
  "build-4k": [909, 960],
  "build-full-hd": [920, 960],
  "build-kreativ": [934, 960],
  "build-office": [920, 960],
  "build-wqhd": [905, 960],
  cpu: [795, 887],
  explosion: [960, 857],
  gehaeuse: [876, 960],
  grafikkarte: [960, 523],
  kuehler: [929, 896],
  mainboard: [722, 960],
  netzteil: [960, 681],
  pc: [900, 960],
  ram: [329, 960],
  ssd: [765, 530],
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
      src={asset(`/modelle/${name}.webp`)}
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

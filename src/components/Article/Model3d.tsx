"use client"

import { useDeferredValue, useMemo, useRef, useState } from "react"
import { Box, Fan } from "lucide-react"

import { ClimateBar } from "@/components/Pc3d/ClimateBar"
import PartImage, { type PartImageName } from "@/components/Pc3d/PartImage"
import { usePcScene } from "@/components/Pc3d/usePcScene"
import { LinkWithArrow } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"

import { BUILD_GROUPS, FIRST_BUILD, optionOf } from "@/data/builds-3d"

import { pill } from "./Panel"

import { rigOf } from "@/lib/sandbox"
import type { PartId, PcBuild } from "@/three/pc"

type Model3dProps = {
  /** Ein einzelnes Teil, sonst der ganze PC */
  part?: PartId
  /** Auswahl, die im Artikel getauscht werden kann */
  swap?: keyof PcBuild
  /** Startet mit laufenden Lüftern und Luftstrom */
  air?: boolean
  /** 0 zusammengebaut bis 1 auseinandergezogen */
  explode?: number
  build?: Partial<PcBuild>
  /** Vorschaubild, wenn der PC vom Standard abweicht */
  poster?: PartImageName
  caption: string
}

const image = ({ poster, part, explode }: Model3dProps): PartImageName =>
  poster ?? part ?? (explode ? "explosion" : "pc")

const Live = ({
  part,
  swap,
  air,
  explode = 0,
  build: preset,
}: Model3dProps) => {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [build, setBuild] = useState<PcBuild>({ ...FIRST_BUILD, ...preset })
  const [spinning, setSpinning] = useState(!!air)
  const built = useDeferredValue(build)
  // Artikel kennen nur die Kurzform, das Modell braucht alle Maße
  const rig = useMemo(() => rigOf(built), [built])
  const { state, values } = usePcScene(
    canvas,
    {
      selected: part ?? null,
      explode,
      light: false,
      glow: "#35e0c8",
      spinning,
      studio: true,
      airy: !!air,
      build: rig,
    },
    () => {}
  )
  const group = BUILD_GROUPS.find(({ key }) => key === swap)
  return (
    <>
      <div className="relative bg-[radial-gradient(circle_at_50%_45%,#20494c,#0a1618)]">
        <canvas
          ref={canvas}
          role="img"
          aria-label="Drehbares 3D-Modell"
          className={cn(
            "block h-80 w-full cursor-grab transition-opacity active:cursor-grabbing md:h-110",
            state === "bereit" ? "opacity-100" : "opacity-0"
          )}
        />
        {state !== "bereit" && (
          <p className="absolute inset-0 m-0 grid place-items-center p-6 text-center text-white/80">
            {state === "fehler"
              ? "Dein Browser zeigt hier kein 3D an."
              : "Modell wird geladen"}
          </p>
        )}
      </div>
      {(group || air) && (
        <div className="flex flex-col gap-4 p-5">
          <div className="flex flex-wrap gap-2">
            {group?.options.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={build[group.key] === id}
                onClick={() => setBuild({ ...build, [group.key]: id })}
                className={pill(build[group.key] === id)}
              >
                {label}
              </button>
            ))}
            {air && (
              <button
                type="button"
                aria-pressed={spinning}
                onClick={() => setSpinning(!spinning)}
                className={cn(pill(spinning), "inline-flex items-center gap-2")}
              >
                <Fan className="size-4" aria-hidden /> Lüfter
              </button>
            )}
          </div>
          {group && (
            <p className="m-0 text-sm text-body-medium">
              {optionOf(group.key, build).note}
            </p>
          )}
          {air && (
            <>
              <ClimateBar values={values} dark={false} />
              <p className="m-0 text-xs text-body-medium">
                Grobe Schätzung bei Volllast, taugt zum Vergleichen, nicht als
                Messwert.
              </p>
            </>
          )}
        </div>
      )}
    </>
  )
}

/** 3D-Modell im Artikel. Lädt erst, wenn es jemand startet. */
const Model3d = (props: Model3dProps) => {
  const [live, setLive] = useState(false)
  return (
    <figure data-flow="skip" className="my-8">
      <div className="overflow-hidden rounded-2xl border bg-background">
        {live ? (
          <Live {...props} />
        ) : (
          <button
            type="button"
            onClick={() => setLive(true)}
            className="group relative block w-full cursor-pointer bg-[radial-gradient(circle_at_50%_45%,#20494c,#0a1618)] focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-primary-hover"
          >
            <PartImage
              name={image(props)}
              className="mx-auto h-64 w-full p-6 md:h-80"
            />
            <span className="flex min-h-14 items-center justify-center gap-2 border-t border-white/15 px-5 font-bold text-white group-hover:bg-white/10">
              <Box className="size-5" aria-hidden />
              {props.swap
                ? "In 3D starten und umbauen"
                : "In 3D starten und drehen"}
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm text-body-medium">
        {props.caption}
        <LinkWithArrow href="/3d-pc/">Ganzer 3D-PC</LinkWithArrow>
      </figcaption>
    </figure>
  )
}

export default Model3d

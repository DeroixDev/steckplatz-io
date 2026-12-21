"use client"

import { useDeferredValue, useEffect, useRef, useState } from "react"
import {
  Fan,
  Lightbulb,
  LightbulbOff,
  Maximize,
  Minimize,
  Minus,
  Plus,
  RotateCw,
  Wind,
} from "lucide-react"

import Illustration from "@/components/Illustration"
import { ButtonLink } from "@/components/ui/buttons/Button"

import { cn } from "@/lib/utils/cn"

import { describe, FIRST_BUILD } from "@/data/builds-3d"
import { PARTS_3D } from "@/data/parts-3d"

import { BrollButton, BrollOverlay, useBroll } from "./BrollButton"
import SandboxPanel from "./SandboxPanel"
import { usePcScene } from "./usePcScene"

import { useFullView } from "@/hooks/useFullView"
import {
  decodeRig,
  type Effect,
  encodeRig,
  type Lighting,
  LIGHTING_DEFAULT,
  type Rig,
  rigOf,
  ZONE_IDS,
} from "@/lib/sandbox"
import type { PartId } from "@/three/pc"

const STORE = "sandkasten"
type Saved = {
  rig: Rig
  lighting: Lighting
  light: boolean
}

/** Liest auch die alte Form mit einer Farbe und einem Effekt */
const lightingOf = (saved: {
  lighting?: Partial<Lighting>
  glow?: string | null
  effect?: string
}): Lighting | undefined => {
  if (saved.lighting)
    return {
      ...LIGHTING_DEFAULT,
      ...saved.lighting,
      zones: { ...LIGHTING_DEFAULT.zones, ...saved.lighting.zones },
    }
  if (saved.glow === undefined) return undefined
  if (!saved.glow) return { ...LIGHTING_DEFAULT, on: false }
  const effect = (
    ["statisch", "atmen", "regenbogen"].includes(saved.effect ?? "")
      ? saved.effect
      : "statisch"
  ) as Effect
  return {
    ...LIGHTING_DEFAULT,
    all: { color: saved.glow, effect },
    zones: Object.fromEntries(
      ZONE_IDS.map((id) => [id, { color: saved.glow!, effect }])
    ) as Lighting["zones"],
  }
}

/** Aufbau aus der Adresse oder dem letzten Besuch */
const restore = (): Partial<Saved> => {
  try {
    const shared = location.hash.match(/sandkasten=([0-9-]+)/)
    const rig = shared && decodeRig(shared[1])
    if (rig) return { rig }
    const saved = JSON.parse(localStorage.getItem(STORE) ?? "null")
    const again = saved?.code && decodeRig(saved.code)
    return again
      ? { light: saved.light, lighting: lightingOf(saved), rig: again }
      : {}
  } catch {
    return {}
  }
}

const VIEWS: [label: string, yaw: number, pitch: number][] = [
  ["Schräg", 32, 12],
  ["Seite", 0, 4],
  ["Front", 88, 6],
  ["Rückseite", -84, 6],
]

const chip =
  "cursor-pointer rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-4 focus-visible:outline-primary-hover"

const PcViewer = () => {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [selected, setSelected] = useState<PartId | null>(null)
  const [explode, setExplode] = useState(0)
  const [light, setLight] = useState(false)
  const [lighting, setLighting] = useState<Lighting>(LIGHTING_DEFAULT)
  const glow = lighting.on ? lighting.all.color : null
  const [spinning, setSpinning] = useState(false)
  const [studio, setStudio] = useState(true)
  const [airy, setAiry] = useState(true)
  const [build, setBuild] = useState<Rig>(() => rigOf(FIRST_BUILD))
  const [ready, setReady] = useState(false)
  // Erst nach dem Laden lesen, die Seite selbst ist vorab gebaut
  useEffect(() => {
    const saved = restore()
    if (saved.rig) setBuild(saved.rig)
    if (saved.lighting) setLighting(saved.lighting)
    if (saved.light !== undefined) setLight(saved.light)
    setReady(true)
  }, [])
  useEffect(() => {
    if (!ready) return
    try {
      localStorage.setItem(
        STORE,
        JSON.stringify({ code: encodeRig(build), lighting, light })
      )
    } catch {
      // Ohne Speicher geht es auch
    }
  }, [ready, build, lighting, light])
  /** Im Vollbild ist Platz für eins von beiden: umbauen oder Teile ansehen */
  const [mode, setMode] = useState<"umbauen" | "teile">("umbauen")
  // Erst die Auswahl zeigen, dann das Modell umbauen
  const built = useDeferredValue(build)
  const { state, api, values } = usePcScene(
    canvas,
    {
      selected,
      explode,
      light,
      glow,
      spinning,
      studio,
      airy,
      build: built,
      lighting,
    },
    (id) => {
      setSelected(id)
      setMode("teile")
    }
  )
  const broll = useBroll(api, state === "bereit")
  const [full, setFull] = useState(false)
  useFullView(root, full, () => setFull(false))
  // Am Handy schrumpft das Modell, sobald man zu den Einstellungen scrollt,
  // bleibt aber oben stehen. So sieht man jede Änderung sofort.
  const [kompakt, setKompakt] = useState(false)
  useEffect(() => {
    if (full) return
    const pruefen = () => {
      const oben = root.current?.getBoundingClientRect().top ?? 1
      setKompakt(oben < 60)
    }
    pruefen()
    window.addEventListener("scroll", pruefen, { passive: true })
    return () => window.removeEventListener("scroll", pruefen)
  }, [full])
  const picked = PARTS_3D.find(({ id }) => id === selected)
  const part = picked && describe(picked, build)

  useEffect(() => {
    api.current?.setFree(full)
  }, [full, api, state])

  const tool = cn(
    "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors focus-visible:outline-4 focus-visible:outline-primary-hover",
    full
      ? "border-white/25 hover:bg-white/15"
      : "hover:border-primary hover:text-primary"
  )

  const flowing = airy && spinning
  const toggleAir = () => {
    setAiry(!flowing)
    if (!flowing) {
      setSpinning(true)
      setSelected(null)
      setExplode(0)
    }
  }
  const buildPanel = (
    <SandboxPanel
      rig={build}
      onRig={(next) => {
        setSelected(null)
        setBuild(next)
      }}
      values={values}
      light={light}
      onLight={setLight}
      lighting={lighting}
      onLighting={setLighting}
      airy={flowing}
      onAir={toggleAir}
      dark={full}
    />
  )

  const partChips = (
    <>
      {PARTS_3D.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={selected === id}
          onClick={() => setSelected(selected === id ? null : id)}
          className={cn(
            chip,
            "shrink-0",
            selected === id
              ? "border-transparent bg-primary-action text-white"
              : full
                ? "border-white/25 hover:bg-white/15"
                : "bg-background hover:border-primary hover:text-primary"
          )}
        >
          {label}
        </button>
      ))}
    </>
  )

  return (
    <div
      ref={root}
      role={full ? "dialog" : undefined}
      aria-modal={full || undefined}
      aria-label={full ? "PC in 3D, Vollbild" : undefined}
      className={cn(
        full
          ? "fixed inset-0 z-[9999] flex h-dvh flex-col overflow-hidden bg-[#0a1618] text-white beside:flex-row"
          : // clip statt hidden, sonst bleibt das Modell beim Scrollen nicht stehen
            "overflow-clip rounded-3xl border bg-background shadow-lg lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(22rem,2fr)] lg:items-start"
      )}
    >
      {/* Modell und Steuerleiste. Außerhalb des Vollbilds bleiben sie oben
          stehen, während rechts oder darunter eingestellt wird. */}
      <div
        className={cn(
          full
            ? "contents"
            : "sticky top-19 z-10 bg-background max-lg:border-b lg:top-[5.5rem] lg:border-e"
        )}
      >
        <div
          className={cn(
            "relative bg-[#040809]",
            full
              ? "min-h-0 min-w-0 flex-1"
              : cn(
                  "transition-[height] duration-300 motion-reduce:transition-none lg:h-[calc(100svh-11rem)] lg:max-h-none lg:min-h-0",
                  kompakt
                    ? "h-[34svh] min-h-52"
                    : "h-[56svh] max-h-176 min-h-96 md:h-[68svh]"
                )
          )}
        >
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,#2b5557,#12282b_55%,#0a1618)] transition-opacity duration-700",
              !studio && "opacity-0"
            )}
          />
          <canvas
            ref={canvas}
            aria-label={
              part
                ? `${part.label} als drehbares 3D-Modell`
                : "Fertiger PC als drehbares 3D-Modell"
            }
            role="img"
            className={cn(
              "relative block size-full cursor-grab transition-opacity duration-700 active:cursor-grabbing",
              state === "bereit" ? "opacity-100" : "opacity-0"
            )}
          />
          <BrollOverlay broll={broll} />
          {state !== "bereit" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center text-white">
              {state === "fehler" && (
                <Illustration scene="gehaeuse" className="h-1/2 w-auto" />
              )}
              <p aria-live="polite">
                {state === "fehler"
                  ? "Dein Browser kann die 3D-Ansicht nicht darstellen. Die Beschreibungen unten funktionieren trotzdem."
                  : "3D-Modell wird aufgebaut"}
              </p>
            </div>
          )}
        </div>

        {/* Steuerung immer neben dem Bild, nie darin */}
        <div
          className={cn(
            "flex flex-col gap-3",
            full
              ? "shrink-0 border-t border-white/15 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] beside:w-[clamp(18rem,30vw,26rem)] beside:justify-between beside:overflow-hidden beside:border-s beside:border-t-0"
              : "border-b px-5 py-3 md:px-8"
          )}
        >
          {full && (
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-2 beside:-me-2 beside:min-h-0 beside:flex-1 beside:overflow-y-auto beside:pe-2">
              <div
                role="group"
                aria-label="Bereich"
                className="flex gap-1 self-center rounded-full bg-white/10 p-1"
              >
                {(["umbauen", "teile"] as const).map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={mode === id}
                    onClick={() => {
                      setMode(id)
                      if (id === "umbauen") setSelected(null)
                    }}
                    className={cn(
                      "min-h-9 cursor-pointer rounded-full px-4 text-sm font-bold whitespace-nowrap transition-colors focus-visible:outline-4 focus-visible:outline-primary-hover",
                      mode === id
                        ? "bg-white text-[#12282b]"
                        : "text-white/80 hover:text-white"
                    )}
                  >
                    {id === "umbauen" ? "Sandkasten" : "Teile ansehen"}
                  </button>
                ))}
              </div>
              {mode === "umbauen" ? (
                // Im Vollbild bleibt mindestens die Hälfte für das Modell
                <div className="-me-2 max-h-[44dvh] overflow-y-auto pe-2 beside:max-h-none">
                  {buildPanel}
                </div>
              ) : (
                <div
                  role="group"
                  aria-label="Bauteil auswählen"
                  className="-mx-4 flex [scrollbar-width:none] gap-2 overflow-x-auto px-4 beside:mx-0 beside:flex-wrap beside:overflow-visible beside:px-0"
                >
                  <button
                    type="button"
                    aria-pressed={!selected}
                    onClick={() => setSelected(null)}
                    className={cn(
                      chip,
                      "shrink-0",
                      selected
                        ? "border-white/25 hover:bg-white/15"
                        : "border-transparent bg-white text-[#12282b]"
                    )}
                  >
                    Ganzer PC
                  </button>
                  {partChips}
                </div>
              )}
            </div>
          )}
          <div
            className={cn(
              "flex min-h-14 items-center gap-2 max-sm:flex-wrap max-sm:justify-end",
              full &&
                "mx-auto w-full max-w-3xl beside:shrink-0 beside:flex-wrap beside:justify-end beside:gap-y-1 beside:border-t beside:border-white/15 beside:pt-2"
            )}
          >
            {part && !full ? (
              <button
                type="button"
                onClick={() => setSelected(null)}
                className={cn(
                  chip,
                  "me-auto min-h-11 hover:border-primary hover:text-primary"
                )}
              >
                Zurück zum PC
              </button>
            ) : part ? (
              <p
                aria-live="polite"
                className="me-2 min-w-0 flex-1 text-sm leading-snug beside:basis-full"
              >
                {part.task}
              </p>
            ) : (
              <label
                className={cn(
                  "me-2 flex min-w-0 flex-1 items-center gap-x-3 text-sm font-bold max-sm:basis-full max-sm:flex-col max-sm:items-start",
                  full &&
                    "beside:me-0 beside:basis-full beside:flex-row beside:items-center"
                )}
              >
                <span className="shrink-0">Auseinander</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(explode * 100)}
                  onChange={(e) => setExplode(Number(e.target.value) / 100)}
                  className="h-6 w-full min-w-0 cursor-pointer accent-brand-400"
                />
              </label>
            )}
            <button
              type="button"
              className={cn(
                tool,
                !(full && part) && "max-sm:hidden",
                full && !part && "beside:hidden"
              )}
              aria-label="Weiter weg"
              onClick={() => api.current?.zoom(1.25)}
            >
              <Minus className="size-5" />
            </button>
            <button
              type="button"
              className={cn(
                tool,
                !(full && part) && "max-sm:hidden",
                full && !part && "beside:hidden"
              )}
              aria-label="Näher heran"
              onClick={() => api.current?.zoom(0.8)}
            >
              <Plus className="size-5" />
            </button>
            {full && !part && (
              <button
                type="button"
                className={cn(
                  tool,
                  "hidden beside:grid",
                  flowing &&
                    "border-transparent bg-primary-action text-white hover:bg-primary-action hover:text-white"
                )}
                aria-label="Luftstrom zeigen"
                title="Luftstrom zeigen"
                aria-pressed={flowing}
                onClick={toggleAir}
              >
                <Wind className="size-5" />
              </button>
            )}
            <BrollButton
              broll={broll}
              className={cn(
                tool,
                "disabled:cursor-default disabled:opacity-50"
              )}
              activeClass="border-transparent bg-primary-action text-white hover:bg-primary-action hover:text-white"
            />
            <button
              type="button"
              className={cn(
                tool,
                spinning &&
                  "border-transparent bg-primary-action text-white hover:bg-primary-action hover:text-white",
                full && part && "max-sm:hidden"
              )}
              aria-label="PC einschalten"
              title={spinning ? "PC ausschalten" : "PC einschalten"}
              aria-pressed={spinning}
              onClick={() => setSpinning(!spinning)}
            >
              <Fan className="size-5" />
            </button>
            <button
              type="button"
              className={cn(
                tool,
                !studio &&
                  "border-transparent bg-primary-action text-white hover:bg-primary-action hover:text-white"
              )}
              aria-label="Licht im Raum"
              title={
                studio
                  ? "Licht im Raum ausschalten"
                  : "Licht im Raum einschalten"
              }
              aria-pressed={studio}
              onClick={() => setStudio(!studio)}
            >
              {studio ? (
                <Lightbulb className="size-5" />
              ) : (
                <LightbulbOff className="size-5" />
              )}
            </button>
            <button
              type="button"
              className={cn(
                tool,
                full &&
                  "border-transparent bg-white text-[#12282b] hover:bg-white/85"
              )}
              aria-label={full ? "Vollbild schließen" : "Vollbild öffnen"}
              title={full ? "Vollbild schließen" : "Vollbild öffnen"}
              onClick={() => setFull(!full)}
            >
              {full ? (
                <Minimize className="size-5" />
              ) : (
                <Maximize className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {!full && (
        <div className="min-w-0">
          <section
            aria-label="Sandkasten"
            className="flex flex-col gap-3 border-b px-5 pt-3 pb-5 md:px-8"
          >
            {buildPanel}
            <details className="text-sm text-body-medium">
              <summary className="min-h-11 cursor-pointer content-center font-bold">
                Grobe Schätzung bei Volllast, keine Messung
              </summary>
              <p className="m-0 max-w-3xl pb-2">
                Gerechnet wird eine einfache Wärmebilanz: 22 °C im Raum, 125 W
                für die CPU und die Leistung, die du für die Karte einstellst.
                Dazu kommt, wie viel Luft die Lüfter durch Front, Boden oder
                Radiator schaffen. Echte Werte hängen von deinen Teilen, den
                Lüfterkurven und dem Raum ab. Zum Vergleichen taugt es: Tausch
                ein Teil, und du siehst, in welche Richtung es geht. Die Farbe
                der Linien zeigt, wie warm die Luft dort ist, von Blau für kühl
                bis Rot für heiß.
              </p>
              <p className="m-0 max-w-3xl pb-2">
                Die Passprüfung vergleicht Hüllkörper: Quader um jedes Teil, so
                groß wie seine Maße. Die Teile sind eigene Entwürfe ohne echte
                Logos. Gebaut wird aus den Maßen, die du einstellst oder die ein
                gewähltes echtes Teil mitbringt, deshalb trägt der Vergleich. Ob
                ein bestimmtes Modell passt, sagt am Ende das Datenblatt von
                Gehäuse und Karte.
              </p>
            </details>
          </section>

          <div className="grid gap-8 p-5 md:p-8">
            <div className="flex flex-col gap-6">
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Bauteil auswählen"
              >
                {partChips}
              </div>

              <div aria-live="polite" className="min-h-56">
                {part ? (
                  <div className="flex flex-col gap-4">
                    <h2 className="m-0 text-3xl font-black">{part.label}</h2>
                    <p className="m-0 text-lg text-body-medium">{part.task}</p>
                    <div>
                      <p className="mb-2 text-sm font-bold">
                        Daran erkennst du das Teil
                      </p>
                      <ul className="m-0 flex list-none flex-col gap-2">
                        {part.spot.map((item) => (
                          <li key={item} className="m-0 flex gap-3">
                            <span
                              className="mt-2.5 size-2 shrink-0 rounded-full bg-copper-600"
                              aria-hidden
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <ButtonLink href={part.href} className="self-start">
                      Mehr zum Thema {part.label}
                    </ButtonLink>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <h2 className="m-0 text-3xl font-black">Teile ansehen</h2>
                    <p className="m-0 text-lg text-body-medium">
                      Zieh am PC, um ihn zu drehen. Tipp ein Teil an, um es
                      einzeln zu sehen, oder schieb den Regler und zieh alles
                      auseinander. Das Lüfter-Symbol schaltet den PC ein, die
                      Glühbirne macht das Licht im Raum aus.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <fieldset className="m-0 border-0 p-0">
                <legend className="mb-2 text-sm font-bold">Blickwinkel</legend>
                <div className="flex flex-wrap gap-2">
                  {VIEWS.map(([label, yaw, pitch]) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => api.current?.look(yaw, pitch)}
                      className={cn(
                        chip,
                        "inline-flex items-center gap-1.5 hover:border-primary hover:text-primary"
                      )}
                    >
                      <RotateCw className="size-3.5" aria-hidden />
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PcViewer

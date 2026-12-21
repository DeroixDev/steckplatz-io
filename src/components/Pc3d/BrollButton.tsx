"use client"

import { type RefObject, useCallback, useEffect, useRef, useState } from "react"
import { Clapperboard, Download, Square, Video, X } from "lucide-react"

import { cn } from "@/lib/utils/cn"

import type { usePcScene } from "./usePcScene"

import { zaehle } from "@/lib/statistik"
import { BROLL_SECONDS, canRecord, type Clip } from "@/three/broll"

type Api = ReturnType<typeof usePcScene>["api"]

const megabytes = (bytes: number) =>
  `${(bytes / 1_000_000).toLocaleString("de-DE", { maximumFractionDigits: 1 })}\u00a0MB`

/**
 * Zustand für B-Roll, so nah am Knopf wie möglich. Der Fortschritt läuft am
 * Balken vorbei an React, damit pro Bild nichts neu gerendert wird.
 */
export const useBroll = (api: RefObject<Api["current"]>, ready: boolean) => {
  const [running, setRunning] = useState(false)
  const [record, setRecord] = useState(false)
  const [capable, setCapable] = useState(false)
  const [clip, setClip] = useState<Clip | null>(null)
  const bar = useRef<HTMLDivElement>(null)
  const old = useRef<Clip | null>(null)

  // Erst im Browser prüfen, die Seite selbst ist vorab gebaut
  useEffect(() => setCapable(canRecord()), [])

  const drop = useCallback(() => {
    if (old.current) URL.revokeObjectURL(old.current.url)
    old.current = null
    setClip(null)
  }, [])
  useEffect(() => () => drop(), [drop])

  useEffect(() => {
    if (!running) return
    let frame = 0
    const follow = () => {
      const done = api.current?.broll.progress() ?? -1
      if (bar.current && done >= 0)
        bar.current.style.transform = `scaleX(${done})`
      frame = requestAnimationFrame(follow)
    }
    follow()
    return () => cancelAnimationFrame(frame)
  }, [running, api])

  const toggle = () => {
    const scene = api.current
    if (!scene) return
    if (running) return scene.broll.stop()
    drop()
    const started = scene.broll.start({
      record: record && capable,
      onEnd: () => setRunning(false),
      onClip: (next) => {
        old.current = next
        setClip(next)
      },
    })
    if (started) {
      setRunning(true)
      zaehle("broll", record && capable ? "aufnahme" : "abspielen")
    }
  }

  return {
    running,
    record,
    setRecord,
    capable,
    clip,
    drop,
    bar,
    toggle,
    ready,
  }
}
export type BrollState = ReturnType<typeof useBroll>

/** Knöpfe für die Leiste: B-Roll starten oder beenden, Aufnahme wählen */
export const BrollButton = ({
  broll,
  className,
  activeClass,
}: {
  broll: BrollState
  /** Aussehen eines runden Knopfs der Leiste */
  className: string
  activeClass: string
}) => (
  <>
    <button
      type="button"
      className={cn(className, broll.running && activeClass)}
      aria-label={broll.running ? "B-Roll beenden" : "B-Roll starten"}
      title={
        broll.running
          ? "B-Roll beenden"
          : `B-Roll: ${BROLL_SECONDS} Sekunden Kamerafahrt`
      }
      aria-pressed={broll.running}
      disabled={!broll.ready}
      onClick={broll.toggle}
    >
      {broll.running ? (
        <Square className="size-4 fill-current" />
      ) : (
        <Clapperboard className="size-5" />
      )}
    </button>
    {broll.capable && (
      <button
        type="button"
        className={cn(className, broll.record && activeClass)}
        aria-label="Als Video speichern"
        title={
          broll.record
            ? "B-Roll wird als Video aufgenommen"
            : "B-Roll als Video speichern"
        }
        aria-pressed={broll.record}
        disabled={broll.running}
        onClick={() => broll.setRecord(!broll.record)}
      >
        <Video className="size-5" />
      </button>
    )}
  </>
)

/** Fortschritt, Hinweis und fertiges Video, liegt über dem Bild */
export const BrollOverlay = ({ broll }: { broll: BrollState }) => (
  <>
    {broll.running && (
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 px-4 pb-3">
        <p
          role="status"
          className="m-0 rounded-full bg-black/45 px-3 py-1 text-xs font-bold text-white"
        >
          Tippen zum Beenden
        </p>
        <div
          aria-hidden
          className="h-1 w-full max-w-md overflow-hidden rounded-full bg-white/20"
        >
          <div
            ref={broll.bar}
            className="h-full origin-left scale-x-0 rounded-full bg-white/80"
          />
        </div>
      </div>
    )}
    {broll.clip && !broll.running && (
      <div className="absolute inset-x-0 bottom-3 flex justify-center px-4">
        <div className="flex max-w-full items-center gap-1 rounded-full bg-[#0a1618]/85 p-1 text-sm font-bold text-white shadow-lg">
          <a
            href={broll.clip.url}
            download={`steckplatz-b-roll.${broll.clip.ext}`}
            className="flex min-h-11 min-w-0 items-center gap-2 rounded-full px-4 py-1 leading-tight text-white no-underline hover:bg-white/15 focus-visible:outline-4 focus-visible:outline-primary-hover"
          >
            <Download className="size-4 shrink-0" aria-hidden />
            <span>
              Video speichern ({broll.clip.ext}, {megabytes(broll.clip.bytes)})
            </span>
          </a>
          <button
            type="button"
            aria-label="Hinweis schließen"
            onClick={broll.drop}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-white/15 focus-visible:outline-4 focus-visible:outline-primary-hover"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>
    )}
  </>
)

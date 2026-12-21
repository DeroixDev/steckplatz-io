"use client"

import { useEffect, useRef, useState } from "react"
import { Volume2 } from "lucide-react"

import { ButtonLink } from "@/components/ui/buttons/Button"

import { cn } from "@/lib/utils/cn"

import {
  BEEPS,
  BLINKS,
  type LedCode,
  LEDS,
  type Platform,
  POST_CODES,
} from "@/data/codes"

import { zaehle } from "@/lib/statistik"

type Tab = "led" | "blink" | "code" | "piep"
const TABS: [Tab, string][] = [
  ["led", "Debug-LEDs"],
  ["blink", "Blinkende Power-LED"],
  ["code", "Zweistelliger Code"],
  ["piep", "Pieptöne"],
]

const chip = (on: boolean) =>
  cn(
    "min-h-11 cursor-pointer rounded-full border px-4 text-sm font-bold transition-colors focus-visible:outline-4 focus-visible:outline-primary-hover",
    on
      ? "border-transparent bg-primary-action text-white"
      : "bg-background hover:border-primary hover:text-primary"
  )

/** Die vier Lämpchen wie auf dem Board, das gewählte leuchtet */
const LedStrip = ({ lit }: { lit: LedCode["id"] | null }) => (
  <div
    aria-hidden
    className="flex w-fit gap-3 rounded-xl bg-[#14191b] px-4 py-3 font-mono text-[10px] font-bold text-white/70"
  >
    {LEDS.map(({ id, label }) => (
      <div key={id} className="flex flex-col items-center gap-1.5">
        <span
          className={cn(
            "h-2.5 w-5 rounded-[2px] transition-all",
            lit === id
              ? id === "cpu"
                ? "bg-[#ff4d5e] shadow-[0_0_12px_#ff4d5e]"
                : id === "dram"
                  ? "bg-[#ffb02e] shadow-[0_0_12px_#ffb02e]"
                  : id === "vga"
                    ? "bg-white shadow-[0_0_12px_#fff]"
                    : "bg-[#3fd17a] shadow-[0_0_12px_#3fd17a]"
              : "bg-white/10"
          )}
        />
        {label}
      </div>
    ))}
  </div>
)

const Result = ({ led }: { led: LedCode["id"] | null }) => {
  const item = LEDS.find(({ id }) => id === led)
  if (!item) return null
  return (
    <div className="mt-6 rounded-2xl border bg-background p-5">
      <p className="m-0 text-sm font-bold">Das prüfst du der Reihe nach</p>
      <ol className="mt-3 mb-4 space-y-2 ps-5">
        {item.checks.map((check) => (
          <li key={check} className="m-0">
            {check}
          </li>
        ))}
      </ol>
      <ButtonLink href={item.href} variant="outline" size="sm">
        Ausführlicher Artikel
      </ButtonLink>
    </div>
  )
}

/** Spielt ein Piepmuster über die Lautsprecher ab */
const usePlayer = () => {
  const audio = useRef<AudioContext | null>(null)
  return (tones: number[]) => {
    const AC =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext
    if (!AC) return
    audio.current ??= new AC()
    const ctx = audio.current
    let at = ctx.currentTime + 0.05
    for (const length of tones) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = "square"
      osc.frequency.value = 880
      gain.gain.setValueAtTime(0, at)
      gain.gain.linearRampToValueAtTime(0.06, at + 0.01)
      gain.gain.setValueAtTime(0.06, at + length - 0.02)
      gain.gain.linearRampToValueAtTime(0, at + length)
      osc.connect(gain).connect(ctx.destination)
      osc.start(at)
      osc.stop(at + length + 0.02)
      at += length + 0.18
    }
  }
}

const CodeLookup = () => {
  const [tab, setTab] = useState<Tab>("led")
  const [led, setLed] = useState<LedCode["id"]>("dram")
  const [blink, setBlink] = useState(BLINKS[0].id)
  const [platform, setPlatform] = useState<Platform>("intel")
  const [code, setCode] = useState("")
  const [family, setFamily] = useState(BEEPS[0].id)
  const [beep, setBeep] = useState(BEEPS[0].beeps[1].id)
  const play = usePlayer()
  const ref = useRef<HTMLDivElement>(null)

  // Links wie /fehlercodes/#d6, #dram, #blinken oder #piepen öffnen gleich
  // den passenden Teil. Die Liste darunter nutzt ab #code-… eigene Anker.
  useEffect(() => {
    const raw = decodeURIComponent(window.location.hash.slice(1))
    const hash = raw.toUpperCase()
    if (POST_CODES.some(({ code }) => code === hash)) {
      setTab("code")
      setCode(hash)
    } else if (LEDS.some(({ id }) => id === raw)) {
      setTab("led")
      setLed(raw as LedCode["id"])
    } else if (raw === "blinken") setTab("blink")
    else if (raw === "piepen") setTab("piep")
    else if (raw === "code") setTab("code")
    else return
    ref.current?.scrollIntoView({ block: "start" })
  }, [])

  const blinkItem = BLINKS.find(({ id }) => id === blink)!
  const ledItem = LEDS.find(({ id }) => id === led)!
  const clean = code.trim().toUpperCase().replace(/^0X/, "")
  const found = POST_CODES.find(({ code: c }) => c === clean)
  const familyItem = BEEPS.find(({ id }) => id === family)!
  const beepItem =
    familyItem.beeps.find(({ id }) => id === beep) ?? familyItem.beeps[0]

  // Nachgeschlagen ist, was eine Weile stehen bleibt. Die Vorauswahl beim
  // Öffnen zählt nicht, ein Link mit Anker schon.
  const gezeigt =
    tab === "led"
      ? `led:${led}`
      : tab === "blink"
        ? `blinken:${blink}`
        : tab === "code"
          ? found
            ? `code:${found.code}`
            : ""
          : `piepen:${familyItem.id}/${beepItem.id}`
  const erstesMal = useRef(gezeigt)
  useEffect(() => {
    if (!gezeigt || gezeigt === erstesMal.current) return
    erstesMal.current = ""
    const timer = window.setTimeout(() => zaehle("code", gezeigt), 1500)
    return () => window.clearTimeout(timer)
  }, [gezeigt])

  return (
    <div
      ref={ref}
      className="scroll-mt-28 overflow-hidden rounded-3xl border bg-background shadow-lg"
    >
      <div
        role="tablist"
        aria-label="Art der Meldung"
        className="flex [scrollbar-width:none] gap-2 overflow-x-auto border-b p-3 md:p-4"
      >
        {TABS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={cn(chip(tab === id), "shrink-0")}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="p-5 md:p-8" role="tabpanel">
        {tab === "led" && (
          <>
            <p className="mt-0 text-body-medium">
              Beim Start leuchten die vier LEDs der Reihe nach kurz auf: CPU,
              DRAM, VGA, BOOT. Die, die nicht mehr ausgeht, zeigt, wo der Start
              hängt. Welche leuchtet bei dir?
            </p>
            <div className="my-5 flex flex-wrap gap-2">
              {LEDS.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={led === id}
                  className={chip(led === id)}
                  onClick={() => setLed(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <LedStrip lit={led} />
            <h3 className="mt-6 mb-2 text-2xl font-black">
              {ledItem.label} leuchtet dauerhaft
            </h3>
            <p className="m-0">{ledItem.meaning}</p>
            <Result led={led} />
          </>
        )}

        {tab === "blink" && (
          <>
            <p className="mt-0 text-body-medium">
              Manche Boards haben keine eigenen Debug-LEDs. Dann blinkt die
              Power-LED am Gehäuse in einem bestimmten Takt. So beschreibt es
              ASUS, bei ASRock gibt es ein ähnliches System, Einzelheiten stehen
              im Handbuch.
            </p>
            <div className="my-5 flex flex-wrap gap-2">
              {BLINKS.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={blink === id}
                  className={chip(blink === id)}
                  onClick={() => setBlink(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="size-4 rounded-full bg-[#3fd17a] shadow-[0_0_14px_#3fd17a] motion-reduce:animate-none"
                style={
                  blinkItem.period
                    ? {
                        animation: `power-blink ${blinkItem.period}s steps(1, end) infinite`,
                      }
                    : undefined
                }
              />
              <span className="text-sm text-body-medium">
                So sieht das Blinken aus
              </span>
            </div>
            <style>{`@keyframes power-blink { 0% { opacity: 1 } 50% { opacity: 0.08 } }`}</style>
            <h3 className="mt-6 mb-2 text-2xl font-black">{blinkItem.label}</h3>
            <p className="m-0">{blinkItem.meaning}</p>
            {blinkItem.id === "schnell" && (
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  className={chip(platform === "intel")}
                  aria-pressed={platform === "intel"}
                  onClick={() => setPlatform("intel")}
                >
                  Intel-Board
                </button>
                <button
                  type="button"
                  className={chip(platform === "amd")}
                  aria-pressed={platform === "amd"}
                  onClick={() => setPlatform("amd")}
                >
                  AMD-Board
                </button>
              </div>
            )}
            <Result
              led={
                blinkItem.id === "schnell"
                  ? platform === "intel"
                    ? "dram"
                    : "cpu"
                  : blinkItem.led
              }
            />
          </>
        )}

        {tab === "code" && (
          <>
            <p className="mt-0 text-body-medium">
              Boards mit kleiner Anzeige zeigen beim Start zweistellige Codes.
              Bleibt einer stehen, sagt er, wo es hängt. Die Werte hier stammen
              von ASUS und ASRock, andere Hersteller weichen teils ab.
            </p>
            <div className="my-5 flex flex-wrap items-end gap-4">
              <label className="flex flex-col gap-1 text-sm font-bold">
                Code auf der Anzeige
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value.slice(0, 4))}
                  placeholder="z. B. 55"
                  inputMode="text"
                  autoCapitalize="characters"
                  className="h-14 w-36 rounded-xl border bg-[#14191b] px-4 text-center font-mono text-3xl font-bold tracking-[0.3em] text-[#ff4d5e] uppercase placeholder:text-base placeholder:tracking-normal placeholder:text-white/40"
                />
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  className={chip(platform === "intel")}
                  aria-pressed={platform === "intel"}
                  onClick={() => setPlatform("intel")}
                >
                  Intel
                </button>
                <button
                  type="button"
                  className={chip(platform === "amd")}
                  aria-pressed={platform === "amd"}
                  onClick={() => setPlatform("amd")}
                >
                  AMD
                </button>
              </div>
            </div>
            <div aria-live="polite">
              {!clean ? (
                <div className="flex flex-wrap gap-2">
                  {POST_CODES.filter(({ on }) => on.includes(platform)).map(
                    ({ code: c }) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCode(c)}
                        className="min-h-11 min-w-12 cursor-pointer rounded-lg border bg-[#14191b] font-mono font-bold text-[#ff4d5e] hover:border-primary"
                      >
                        {c}
                      </button>
                    )
                  )}
                </div>
              ) : found ? (
                <>
                  <h3 className="mt-0 mb-2 text-2xl font-black">
                    {found.code}: {found.area}
                  </h3>
                  {!found.on.includes(platform) && (
                    <p className="m-0 mb-2 text-sm text-body-medium">
                      Diese Bedeutung ist nur für{" "}
                      {found.on.map((p) => (p === "amd" ? "AMD" : "Intel"))}{" "}
                      belegt.
                    </p>
                  )}
                  <p className="m-0">{found.meaning}</p>
                  <Result led={found.led} />
                </>
              ) : (
                <p className="m-0">
                  Zu {clean} haben wir keinen gesicherten Eintrag. Viele Codes
                  laufen beim Start nur kurz durch und bedeuten nichts. Hängt er
                  dauerhaft, schau in die Codetabelle im Handbuch deines Boards,
                  meist ganz hinten.
                </p>
              )}
            </div>
          </>
        )}

        {tab === "piep" && (
          <>
            <p className="mt-0 text-body-medium">
              Piepen kann der PC nur mit einem kleinen Lautsprecher am Anschluss
              SPEAKER auf dem Board. Welche Firmware hat dein Board?
            </p>
            <div className="my-5 flex flex-wrap gap-2">
              {BEEPS.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={family === id}
                  className={chip(family === id)}
                  onClick={() => {
                    setFamily(id)
                    setBeep(BEEPS.find((f) => f.id === id)!.beeps[0].id)
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-sm text-body-medium">{familyItem.note}</p>
            <div className="flex flex-col gap-2">
              {familyItem.beeps.map(({ id, pattern, tones }) => (
                <div key={id} className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-pressed={beepItem.id === id}
                    className={cn(
                      chip(beepItem.id === id),
                      "flex-1 text-start"
                    )}
                    onClick={() => setBeep(id)}
                  >
                    <span className="me-3 inline-flex gap-1 align-middle">
                      {tones.map((t, i) => (
                        <span
                          key={i}
                          aria-hidden
                          className="inline-block h-2 rounded-full bg-current"
                          style={{ width: Math.min(40, 8 + t * 40) }}
                        />
                      ))}
                    </span>
                    {pattern}
                  </button>
                  <button
                    type="button"
                    aria-label={`${pattern} anhören`}
                    title="Anhören"
                    className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border hover:border-primary hover:text-primary"
                    onClick={() => play(tones)}
                  >
                    <Volume2 className="size-5" />
                  </button>
                </div>
              ))}
            </div>
            <h3 className="mt-6 mb-2 text-2xl font-black">
              {beepItem.pattern}
            </h3>
            <p className="m-0">{beepItem.meaning}</p>
            <Result led={beepItem.led} />
          </>
        )}
      </div>
    </div>
  )
}

export default CodeLookup

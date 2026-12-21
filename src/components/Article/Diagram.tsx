"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

import { cn } from "@/lib/utils/cn"

import { RAM_PRICES } from "@/data/prices"

import Panel, { Pick, Range, Value } from "./Panel"

const A = "var(--chart-1)"
const B = "var(--chart-2)"
const LINE = "hsl(var(--border))"
const MUTED = "hsl(var(--body-medium))"

// ---------- Datenweg
const STATIONS: [name: string, short: string, text: string][] = [
  [
    "SSD",
    "Lager",
    "Hier liegen System, Programme und Spiele dauerhaft. Beim Start wird alles Nötige von hier gelesen.",
  ],
  [
    "RAM",
    "Werkbank",
    "Was gerade gebraucht wird, kommt hierher. Der Zugriff dauert Nanosekunden statt Mikrosekunden.",
  ],
  [
    "CPU",
    "Planung",
    "Sie verarbeitet Eingaben, Spiellogik und Physik und schreibt die Aufträge für die Grafikkarte.",
  ],
  [
    "GPU",
    "Malerei",
    "Sie rechnet aus den Aufträgen Bilder. Texturen liegen dafür in ihrem eigenen Speicher, dem VRAM.",
  ],
  [
    "Monitor",
    "Ausgabe",
    "Er zeigt das fertige Bild. Bei 144 Hz fragt er alle 6,9 Millisekunden nach dem nächsten.",
  ],
]
const Datenweg = () => {
  const [at, setAt] = useState(0)
  return (
    <Panel title="Vom Klick zum Bild: tipp eine Station an">
      <div
        role="group"
        aria-label="Stationen"
        className="relative flex justify-between"
      >
        <span
          aria-hidden
          className="absolute inset-x-[10%] top-6 h-0.5 bg-border md:top-8"
        />
        <span
          aria-hidden
          className="absolute start-[10%] top-6 h-0.5 bg-primary transition-[width] motion-reduce:transition-none md:top-8"
          style={{ width: `${at * 20}%` }}
        />
        {STATIONS.map(([name], i) => (
          <button
            key={name}
            type="button"
            aria-pressed={at === i}
            onClick={() => setAt(i)}
            className="group relative flex w-1/5 cursor-pointer flex-col items-center gap-2 rounded-lg focus-visible:outline-4 focus-visible:outline-primary-hover"
          >
            <span
              className={cn(
                "grid size-12 place-items-center rounded-full border-2 bg-background font-black md:size-16 md:text-xl",
                i === at
                  ? "border-primary bg-primary-action! text-white"
                  : i < at
                    ? "border-primary text-primary"
                    : "group-hover:border-primary"
              )}
            >
              {i + 1}
            </span>
            <span className="text-xs font-bold md:text-sm">{name}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-5 min-h-24 border-t pt-4">
        <p className="m-0 font-bold">
          {STATIONS[at][0]}: {STATIONS[at][1]}
        </p>
        <p className="m-0 mt-1 text-body-medium">{STATIONS[at][2]}</p>
      </div>
    </Panel>
  )
}

// ---------- Mainboard-Formate, maßstäblich
const BOARDS = {
  itx: {
    label: "Mini-ITX",
    w: 170,
    h: 170,
    slots: 1,
    ram: 2,
    text: "Ein Steckplatz, meist zwei RAM-Slots. Für sehr kleine Gehäuse.",
  },
  matx: {
    label: "Micro-ATX",
    w: 244,
    h: 244,
    slots: 4,
    ram: 4,
    text: "Bis zu vier Steckplätze. Passt auch in jedes ATX-Gehäuse.",
  },
  atx: {
    label: "ATX",
    w: 244,
    h: 305,
    slots: 7,
    ram: 4,
    text: "Der Standard mit bis zu sieben Steckplätzen.",
  },
  eatx: {
    label: "E-ATX",
    w: 330,
    h: 305,
    slots: 7,
    ram: 4,
    text: "Breiter als ATX, bis etwa 330 mm. Braucht ein Gehäuse, das es ausdrücklich erlaubt.",
  },
} as const
const Formate = () => {
  const [id, setId] = useState<keyof typeof BOARDS>("atx")
  const board = BOARDS[id]
  return (
    <Panel title="Mainboard-Formate im richtigen Größenverhältnis">
      <Pick
        label="Format"
        value={id}
        onChange={setId}
        options={Object.entries(BOARDS).map(
          ([key, { label }]) => [key as keyof typeof BOARDS, label] as const
        )}
      />
      <svg
        viewBox="-8 -8 420 330"
        role="img"
        aria-label={`${board.label}: ${board.w} mal ${board.h} Millimeter`}
        className="mt-4 w-full"
      >
        {Object.values(BOARDS).map(({ label, w, h }) => (
          <rect
            key={label}
            width={w}
            height={h}
            rx="4"
            fill="none"
            stroke={LINE}
            strokeDasharray="5 5"
          />
        ))}
        <rect
          width={board.w}
          height={board.h}
          rx="4"
          fill="hsl(var(--primary-low-contrast))"
          stroke={A}
          strokeWidth="3"
        />
        <rect x="-4" y="14" width="22" height="112" fill={MUTED} />
        <rect
          x="62"
          y="38"
          width="58"
          height="58"
          rx="4"
          fill="none"
          stroke={A}
          strokeWidth="3"
        />
        {Array.from({ length: board.ram }, (_, i) => (
          <rect key={i} x={140 + i * 9} y="24" width="5" height="92" fill={A} />
        ))}
        {Array.from({ length: board.slots }, (_, i) => (
          <rect
            key={i}
            x="30"
            y={148 + i * 20.3}
            width={i % 3 === 0 ? 90 : 34}
            height="7"
            rx="2"
            fill={i === 0 ? B : MUTED}
          />
        ))}
        <text x="342" y="28" fontSize="17" fontWeight="700" fill="currentColor">
          {board.w} mm
        </text>
        <text x="342" y="50" fontSize="17" fontWeight="700" fill="currentColor">
          x {board.h} mm
        </text>
      </svg>
      <p aria-live="polite" className="m-0 text-body-medium">
        {board.text}
      </p>
    </Panel>
  )
}

// ---------- Auflösungen, maßstäblich
const RES = {
  fhd: ["Full HD", 1920, 1080],
  wqhd: ["WQHD", 2560, 1440],
  uhd: ["4K", 3840, 2160],
} as const
const MODES = {
  nativ: ["Nativ", 1],
  quality: ["Quality", 1.5],
  balanced: ["Balanced", 1.724],
  performance: ["Performance", 2],
} as const
const Aufloesung = () => {
  const [res, setRes] = useState<keyof typeof RES>("uhd")
  const [mode, setMode] = useState<keyof typeof MODES>("quality")
  const [name, w, h] = RES[res]
  const [, factor] = MODES[mode]
  const [iw, ih] = [Math.round(w / factor), Math.round(h / factor)]
  const share = Math.round(100 / factor ** 2)
  return (
    <Panel
      title="So viel rechnet die Grafikkarte wirklich"
      note="Die Stufen heißen bei DLSS, FSR und XeSS ähnlich, die Faktoren weichen leicht ab."
    >
      <div className="flex flex-col gap-3">
        <Pick
          label="Ausgabe"
          value={res}
          onChange={setRes}
          options={Object.entries(RES).map(
            ([key, [label]]) => [key as keyof typeof RES, label] as const
          )}
        />
        <Pick
          label="Upscaling"
          value={mode}
          onChange={setMode}
          options={Object.entries(MODES).map(
            ([key, [label]]) => [key as keyof typeof MODES, label] as const
          )}
        />
      </div>
      <svg
        viewBox="0 0 3840 2160"
        role="img"
        aria-label={`Ausgabe ${name}, intern ${iw} mal ${ih} Pixel`}
        className="mt-5 w-full rounded-lg bg-background-highlight"
      >
        <rect
          width={w}
          height={h}
          fill="hsl(var(--primary-low-contrast))"
          stroke={A}
          strokeWidth="16"
        />
        <rect
          width={iw}
          height={ih}
          className="transition-all motion-reduce:transition-none"
          fill={A}
        />
        <text
          x="80"
          y={Math.min(ih - 60, 200)}
          fontSize="130"
          fontWeight="700"
          fill="hsl(var(--background))"
        >
          {iw} x {ih}
        </text>
      </svg>
      <dl aria-live="polite" className="m-0 mt-5 grid grid-cols-2 gap-4">
        <Value label="Davon selbst berechnet" strong>
          {share} %
        </Value>
        <Value label="Pixel pro Bild">
          {((iw * ih) / 1e6).toLocaleString("de-DE", {
            maximumFractionDigits: 1,
          })}{" "}
          Mio.
        </Value>
      </dl>
    </Panel>
  )
}

// ---------- Frametimes: gleicher Schnitt, anderes Gefühl
const EVEN = Array.from({ length: 60 }, () => 1000 / 60)
const ROUGH = Array.from({ length: 60 }, (_, i) => (i % 12 === 7 ? 86.9 : 10.3))
const Frametimes = () => {
  const [run, setRun] = useState(false)
  const balls = useRef<(SVGCircleElement | null)[]>([])
  useEffect(() => {
    if (!run) return
    const began = performance.now()
    const lanes = [EVEN, ROUGH].map((times) => {
      let sum = 0
      return times.map((time) => (sum += time))
    })
    let frame = requestAnimationFrame(function step(now) {
      const t = (now - began) % 4000
      const second = t % 1000
      lanes.forEach((marks, i) => {
        const shown = marks.filter((mark) => mark <= second).pop() ?? 0
        const all = Math.floor(t / 1000) * 1000 + shown
        const way = all < 2000 ? all / 2000 : 2 - all / 2000
        balls.current[i]?.setAttribute("cx", String(20 + way * 360))
      })
      frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [run])
  return (
    <Panel
      title="Beide Reihen haben 60 FPS"
      note="Oben kommt alle 16,7 ms ein Bild. Unten kommen viele schnell hintereinander, dann fehlt jedes zwölfte für 87 ms. Der Durchschnitt ist gleich."
    >
      {(["Gleichmäßig", "Ungleichmäßig"] as const).map((name, i) => {
        const times = i ? ROUGH : EVEN
        return (
          <div key={name} className="mb-5">
            <p className="m-0 mb-1 text-sm font-bold">{name}</p>
            <svg
              viewBox="0 0 400 40"
              aria-hidden
              className="w-full rounded-lg bg-background-highlight"
            >
              <circle
                ref={(el) => {
                  balls.current[i] = el
                }}
                cx="20"
                cy="20"
                r="11"
                fill={i ? B : A}
              />
            </svg>
            <svg
              viewBox="0 0 400 60"
              role="img"
              aria-label={`Frametimes, ${name}`}
              className="mt-2 w-full"
            >
              {times.map((time, k) => (
                <rect
                  key={k}
                  x={k * 6.67 + 0.7}
                  y={58 - time * 0.62}
                  width="5.2"
                  height={time * 0.62}
                  fill={i ? B : A}
                />
              ))}
            </svg>
          </div>
        )
      })}
      <button
        type="button"
        onClick={() => setRun(!run)}
        className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-primary-action px-5 text-sm font-bold text-white hover:bg-primary-action-hover focus-visible:outline-4 focus-visible:outline-primary-hover"
      >
        {run ? (
          <Pause className="size-4" aria-hidden />
        ) : (
          <Play className="size-4" aria-hidden />
        )}
        {run ? "Anhalten" : "Abspielen und vergleichen"}
      </button>
    </Panel>
  )
}

// ---------- Limit: CPU oder GPU?
const Limit = () => {
  const [res, setRes] = useState<"fhd" | "wqhd" | "uhd">("fhd")
  const [detail, setDetail] = useState(70)
  const cpu = 140
  const gpu = Math.round(
    ({ fhd: 230, wqhd: 155, uhd: 82 }[res] * (170 - detail)) / 100
  )
  const fps = Math.min(cpu, gpu)
  const rows: [string, number][] = [
    ["CPU schafft", cpu],
    ["Grafikkarte schafft", gpu],
  ]
  return (
    <Panel
      title="Wer bremst? Dreh an Auflösung und Details"
      note="Beispielwerte für einen erfundenen PC. Das Prinzip gilt überall: Das kleinere der beiden Limits bestimmt die Bildrate."
    >
      <Pick
        label="Auflösung"
        value={res}
        onChange={setRes}
        options={[
          ["fhd", "Full HD"],
          ["wqhd", "WQHD"],
          ["uhd", "4K"],
        ]}
      />
      <div className="mt-4">
        <Range
          label="Grafikdetails"
          value={detail}
          min={30}
          max={100}
          step={5}
          show={
            detail > 85
              ? "Ultra"
              : detail > 60
                ? "Hoch"
                : detail > 40
                  ? "Mittel"
                  : "Niedrig"
          }
          onChange={setDetail}
        />
      </div>
      <div className="relative mt-5 flex flex-col gap-4">
        {rows.map(([name, value]) => (
          <div key={name}>
            <p className="m-0 flex justify-between text-sm">
              <span>{name}</span>
              <span className="font-bold tabular-nums">{value} FPS</span>
            </p>
            <div className="mt-1 h-4 rounded-e-sm bg-background-highlight">
              <div
                className="h-full rounded-e-sm transition-[width] motion-reduce:transition-none"
                style={{
                  width: `${Math.min(100, value / 3.3)}%`,
                  background: value === fps ? B : A,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <dl
        aria-live="polite"
        className="m-0 mt-5 grid grid-cols-2 gap-4 border-t pt-5"
      >
        <Value label="Du siehst" strong>
          {fps} FPS
        </Value>
        <Value label="Limit">{gpu < cpu ? "Grafikkarte" : "CPU"}</Value>
      </dl>
    </Panel>
  )
}

// ---------- Lüfterkurve
const TEMPS = [30, 50, 65, 80]
const CURVES = {
  leise: [20, 25, 45, 85],
  mitte: [25, 35, 60, 100],
  kuehl: [40, 55, 80, 100],
}
const Luefterkurve = () => {
  const [curve, setCurve] = useState(CURVES.leise)
  const [temp, setTemp] = useState(62)
  const px = (t: number) => 34 + (t - 20) * 5.1
  const py = (d: number) => 186 - d * 1.7
  const at = (() => {
    if (temp <= TEMPS[0]) return curve[0]
    for (let i = 1; i < 4; i++)
      if (temp <= TEMPS[i])
        return (
          curve[i - 1] +
          ((curve[i] - curve[i - 1]) * (temp - TEMPS[i - 1])) /
            (TEMPS[i] - TEMPS[i - 1])
        )
    return 100
  })()
  const path = [
    [20, curve[0]],
    ...TEMPS.map((t, i) => [t, curve[i]]),
    [90, 100],
  ]
    .map(([t, d]) => `${px(t)},${py(d)}`)
    .join(" ")
  const name = Object.entries(CURVES).find(
    ([, value]) => value.join() === curve.join()
  )?.[0] as keyof typeof CURVES
  return (
    <Panel
      title="Bau dir eine Kurve"
      note="Vier Punkte reichen. Unten flach für Ruhe im Alltag, erst ab etwa 60 °C steiler."
    >
      <Pick
        label="Vorlage"
        value={name ?? ("" as keyof typeof CURVES)}
        onChange={(id) => setCurve(CURVES[id])}
        options={[
          ["leise", "Leise"],
          ["mitte", "Ausgewogen"],
          ["kuehl", "Kühl"],
        ]}
      />
      <svg
        viewBox="0 0 400 210"
        role="img"
        aria-label={`Lüfterkurve, bei ${temp} Grad ${Math.round(at)} Prozent`}
        className="mt-4 w-full"
      >
        {[0, 50, 100].map((d) => (
          <g key={d}>
            <line x1="34" x2="392" y1={py(d)} y2={py(d)} stroke={LINE} />
            <text
              x="28"
              y={py(d) + 4}
              fontSize="11"
              textAnchor="end"
              fill={MUTED}
            >
              {d}%
            </text>
          </g>
        ))}
        {[30, 50, 70, 90].map((t) => (
          <text
            key={t}
            x={px(t)}
            y="204"
            fontSize="11"
            textAnchor="middle"
            fill={MUTED}
          >
            {t}°C
          </text>
        ))}
        <polyline
          points={path}
          fill="none"
          stroke={A}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {TEMPS.map((t, i) => (
          <circle key={t} cx={px(t)} cy={py(curve[i])} r="5" fill={A} />
        ))}
        <line
          x1={px(temp)}
          x2={px(temp)}
          y1={py(0)}
          y2={py(at)}
          stroke={B}
          strokeDasharray="4 3"
        />
        <circle cx={px(temp)} cy={py(at)} r="7" fill={B} />
      </svg>
      <div className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
        {TEMPS.map((t, i) => (
          <Range
            key={t}
            label={`Bei ${t} °C`}
            value={curve[i]}
            min={0}
            max={100}
            step={5}
            show={`${curve[i]} %`}
            onChange={(v) =>
              setCurve(
                curve.map((old, k) =>
                  k === i ? v : k > i ? Math.max(old, v) : Math.min(old, v)
                )
              )
            }
          />
        ))}
      </div>
      <div className="mt-3 border-t pt-4">
        <Range
          label="Temperatur gerade"
          value={temp}
          min={25}
          max={90}
          show={`${temp} °C, Lüfter auf ${Math.round(at)} %`}
          onChange={setTemp}
        />
      </div>
    </Panel>
  )
}

// ---------- Undervolting
const Spannung = () => {
  const [mv, setMv] = useState(950)
  const top = 1050
  const goal = 2700
  const power = Math.round((mv / top) ** 2 * 300)
  const px = (v: number) => 40 + (v - 700) * 0.9
  // Ab Werk gehören 2.700 MHz zu 1.050 mV
  const mhz = (v: number) =>
    (goal * (1 - Math.exp(-(v - 560) / 190))) /
    (1 - Math.exp(-(top - 560) / 190))
  const py = (f: number) => 200 - (f - 1400) * 0.115
  const points = Array.from({ length: 36 }, (_, i) => 700 + i * 10.5)
    .map((v) => `${px(v)},${py(mhz(v))}`)
    .join(" ")
  const limit = 880
  return (
    <Panel
      title="Gleicher Takt, weniger Spannung"
      note="Vereinfachtes Modell einer Karte mit 300 W. Die Leistungsaufnahme wächst grob mit dem Quadrat der Spannung. Wo deine Karte instabil wird, zeigt nur der Test."
    >
      <svg
        viewBox="0 0 400 225"
        role="img"
        aria-label="Spannungskurve einer Grafikkarte"
        className="w-full"
      >
        <line x1="40" x2="390" y1="200" y2="200" stroke={LINE} />
        <line x1="40" x2="40" y1="10" y2="200" stroke={LINE} />
        <rect
          x="40"
          y="10"
          width={px(limit) - 40}
          height="190"
          fill={B}
          opacity="0.12"
        />
        <text x="48" y="28" fontSize="11" fill={MUTED}>
          hier wird es meist instabil
        </text>
        <polyline
          points={points}
          fill="none"
          stroke={MUTED}
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <line
          x1={px(mv)}
          x2="390"
          y1={py(goal)}
          y2={py(goal)}
          stroke={A}
          strokeWidth="4"
        />
        <line
          x1={px(mv)}
          x2={px(mv)}
          y1={py(goal)}
          y2="200"
          stroke={A}
          strokeDasharray="4 3"
        />
        <circle cx={px(mv)} cy={py(goal)} r="7" fill={mv < limit ? B : A} />
        {[750, 850, 950, 1050].map((v) => (
          <text
            key={v}
            x={px(v)}
            y="217"
            fontSize="11"
            textAnchor="middle"
            fill={MUTED}
          >
            {v} mV
          </text>
        ))}
        <text
          x="388"
          y={py(goal) - 12}
          fontSize="12"
          fontWeight="700"
          textAnchor="end"
          fill="currentColor"
        >
          {goal} MHz gehalten
        </text>
      </svg>
      <div className="mt-3">
        <Range
          label="Spannung"
          value={mv}
          min={820}
          max={top}
          step={5}
          show={`${mv} mV`}
          onChange={setMv}
        />
      </div>
      <dl
        aria-live="polite"
        className="m-0 mt-4 grid grid-cols-2 gap-4 border-t pt-4"
      >
        <Value label="Leistungsaufnahme" strong>
          rund {power} W
        </Value>
        <Value label="Zustand">
          {mv < limit
            ? "Absturzgefahr"
            : mv >= 1040
              ? "Werkseinstellung"
              : "Guter Bereich"}
        </Value>
      </dl>
    </Panel>
  )
}

// ---------- Lastspitzen
const PEAKS = [
  420, 435, 428, 440, 610, 432, 425, 438, 445, 430, 655, 436, 428, 440, 433,
  426, 580, 437, 431, 428, 442, 436, 625, 430,
]
const Lastspitzen = () => {
  const [size, setSize] = useState<"450" | "550" | "650" | "750">("550")
  const py = (w: number) => 180 - w * 0.2
  const over = PEAKS.filter((p) => p > Number(size)).length
  return (
    <Panel
      title="Durchschnitt ist nicht alles"
      note="Beispielhafter Verlauf eines Gaming-PCs. Spitzen dauern Millisekunden. Gute Netzteile vertragen sie kurz auch über ihrer Nennleistung, ältere und knappe schalten ab."
    >
      <Pick
        label="Netzteil"
        value={size}
        onChange={setSize}
        options={[
          ["450", "450 W"],
          ["550", "550 W"],
          ["650", "650 W"],
          ["750", "750 W"],
        ]}
      />
      <svg
        viewBox="0 0 400 190"
        role="img"
        aria-label="Leistungsaufnahme über die Zeit"
        className="mt-4 w-full"
      >
        {PEAKS.map((p, i) => (
          <rect
            key={i}
            x={6 + i * 16.2}
            y={py(p)}
            width="12"
            height={180 - py(p)}
            fill={p > Number(size) ? B : A}
          />
        ))}
        <line
          x1="0"
          x2="400"
          y1={py(Number(size))}
          y2={py(Number(size))}
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <text
          x="4"
          y={py(Number(size)) - 6}
          fontSize="12"
          fontWeight="700"
          fill="currentColor"
        >
          {size} W
        </text>
        <line x1="0" x2="400" y1="180" y2="180" stroke={LINE} />
      </svg>
      <p aria-live="polite" className="m-0 mt-2 font-bold">
        {over === 0
          ? "Alle Spitzen bleiben unter der Grenze."
          : over > 10
            ? "Schon die Dauerlast ist zu viel."
            : `${over} Spitzen liegen über der Nennleistung.`}
      </p>
    </Panel>
  )
}

// ---------- PCIe-Lanes
const Lanes = () => {
  const [used, setUsed] = useState<string[]>(["m1"])
  const toggle = (id: string) =>
    setUsed(used.includes(id) ? used.filter((x) => x !== id) : [...used, id])
  const shared = used.includes("m2")
  const items: [id: string, name: string, side: string][] = [
    ["m1", "M.2 Slot 1", "CPU, x4"],
    ["m2", "M.2 Slot 2", "CPU, geteilt mit der Grafikkarte"],
    ["m3", "M.2 Slot 3", "Chipsatz, x4"],
    ["sata", "SATA 5 und 6", "Chipsatz, geteilt mit M.2 Slot 3"],
  ]
  return (
    <Panel
      title="Belege Steckplätze und sieh, was passiert"
      note="Beispielhaftes Board. Welche Plätze sich bei deinem Board Leitungen teilen, steht im Handbuch unter Storage oder Expansion Slots."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map(([id, name, side]) => {
          const off = id === "sata" && used.includes("m3")
          const on = used.includes(id)
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(id)}
              className={cn(
                "flex min-h-16 cursor-pointer items-center justify-between gap-3 rounded-xl border-2 p-4 text-start focus-visible:outline-4 focus-visible:outline-primary-hover",
                on
                  ? "border-primary bg-primary-low-contrast"
                  : "hover:border-primary"
              )}
            >
              <span>
                <span className="block font-bold">{name}</span>
                <span className="block text-sm text-body-medium">{side}</span>
              </span>
              <span
                className={cn(
                  "shrink-0 text-sm font-bold",
                  off ? "text-error" : on ? "text-primary" : "text-body-medium"
                )}
              >
                {off ? "Abgeschaltet" : on ? "Belegt" : "Frei"}
              </span>
            </button>
          )
        })}
      </div>
      <div className="mt-5 border-t pt-5">
        <p className="m-0 flex justify-between text-sm">
          <span className="font-bold">Grafikkarte</span>
          <span>{shared ? "x8" : "x16"}</span>
        </p>
        <div aria-hidden className="mt-2 grid grid-cols-16 gap-1">
          {Array.from({ length: 16 }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-8 rounded-sm transition-colors",
                shared && i > 7 ? "bg-background-medium" : "bg-primary-action"
              )}
            />
          ))}
        </div>
        <p aria-live="polite" className="m-0 mt-3 text-body-medium">
          {shared
            ? "Slot 2 nimmt der Karte acht Leitungen weg. Mit PCIe 4.0 oder 5.0 kostet das in Spielen meist nur wenige Prozent."
            : "Die Karte hat alle 16 Leitungen für sich."}
          {used.includes("m3") &&
            " Mit einer SSD in Slot 3 fallen die SATA-Anschlüsse 5 und 6 aus."}
        </p>
      </div>
    </Panel>
  )
}

// ---------- Debug-LEDs
const LEDS: [name: string, color: string, text: string, todo: string][] = [
  [
    "CPU",
    "#e5484d",
    "Das Board findet keine CPU oder bekommt keine Antwort.",
    "8-Pin-Stecker oben links prüfen, CPU-Unterstützung des BIOS nachsehen, zuletzt Sockel auf verbogene Pins kontrollieren.",
  ],
  [
    "DRAM",
    "#f5a524",
    "Der Speicher wird getestet oder gefunden. Nach einem Umbau kann das mehrere Minuten dauern.",
    "Erst zehn Minuten warten. Dann Riegel neu einsetzen, mit einem Riegel im zweiten Slot von der CPU starten.",
  ],
  [
    "VGA",
    "#e8ecef",
    "Das Board bekommt keine Grafikausgabe.",
    "Stromstecker der Karte prüfen, Karte neu einsetzen. Ohne Karte: Hat deine CPU eine Grafikeinheit?",
  ],
  [
    "BOOT",
    "#46a758",
    "Alles läuft, aber es gibt nichts zum Starten.",
    "Ist noch kein System installiert, ist das normal. Sonst Laufwerk und Startreihenfolge im BIOS prüfen.",
  ],
]
const DebugLeds = () => {
  const [at, setAt] = useState(1)
  return (
    <Panel
      title="Welche Lampe bleibt an?"
      note="Farben und Reihenfolge unterscheiden sich je nach Hersteller. Maßgeblich ist die Beschriftung neben der LED."
    >
      <div
        role="group"
        aria-label="Status-LEDs"
        className="flex gap-2 rounded-xl bg-[#12282b] p-4 sm:gap-4"
      >
        {LEDS.map(([name, color], i) => (
          <button
            key={name}
            type="button"
            aria-pressed={at === i}
            onClick={() => setAt(i)}
            className="flex min-h-20 flex-1 cursor-pointer flex-col items-center justify-center gap-3 rounded-lg font-mono text-sm font-bold text-white hover:bg-white/10 focus-visible:outline-4 focus-visible:outline-white aria-pressed:bg-white/15"
          >
            <span
              className="h-4 w-8 rounded-xs"
              style={
                at === i
                  ? { background: color, boxShadow: `0 0 18px 3px ${color}` }
                  : { background: "#3b5356" }
              }
            />
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-4 min-h-28">
        <p className="m-0 font-bold">{LEDS[at][2]}</p>
        <p className="m-0 mt-2 text-body-medium">{LEDS[at][3]}</p>
      </div>
    </Panel>
  )
}

// ---------- Stecker
type Plug = {
  name: string
  group: "strom" | "daten" | "luefter"
  cols: number
  rows: number
  w?: number
  off?: number[]
  keyed?: "oben"
  text: string
  mix: string
}
const PLUGS: Plug[] = [
  {
    name: "ATX, 24 Pin",
    group: "strom",
    cols: 12,
    rows: 2,
    text: "Hauptstrom fürs Mainboard, rechte Boardkante.",
    mix: "Groß und eindeutig. Er muss hörbar einrasten.",
  },
  {
    name: "EPS, 4+4 Pin",
    group: "strom",
    cols: 4,
    rows: 2,
    text: "Strom für die CPU, oben links auf dem Board.",
    mix: "Sieht aus wie PCIe 8 Pin, hat aber eine andere Belegung. Nie tauschen. EPS teilt sich in 4+4.",
  },
  {
    name: "PCIe, 6+2 Pin",
    group: "strom",
    cols: 4,
    rows: 2,
    text: "Strom für Grafikkarten, bis 150 W je Stecker.",
    mix: "Teilt sich in 6+2. Auf dem Kabel steht meist PCIe oder VGA.",
  },
  {
    name: "12V-2x6, 16 Pin",
    group: "strom",
    cols: 6,
    rows: 2,
    w: 0.72,
    keyed: "oben",
    text: "Strom für große Grafikkarten, bis 600 W über einen Stecker.",
    mix: "Muss ganz sitzen, ohne Spalt. Direkt hinter dem Stecker nicht knicken.",
  },
  {
    name: "SATA-Strom",
    group: "strom",
    cols: 15,
    rows: 1,
    w: 0.62,
    text: "Flacher, breiter Stecker für SATA-SSDs, Festplatten und manche Hubs.",
    mix: "Hat eine L-Form, passt nur in eine Richtung.",
  },
  {
    name: "SATA-Daten",
    group: "daten",
    cols: 7,
    rows: 1,
    w: 0.62,
    text: "Schmales Kabel zwischen Laufwerk und Mainboard.",
    mix: "Die kleine Schwester des Stromsteckers, ebenfalls L-förmig.",
  },
  {
    name: "USB 3, 19 Pin",
    group: "daten",
    cols: 10,
    rows: 2,
    w: 0.7,
    off: [0],
    text: "Versorgt die blauen USB-Buchsen an der Front.",
    mix: "Pins verbiegen leicht. Gerade ansetzen, nie verkanten.",
  },
  {
    name: "USB 2, 9 Pin",
    group: "daten",
    cols: 5,
    rows: 2,
    off: [4],
    text: "Für Frontanschlüsse, AiO-Pumpen und Lichtsteuerungen.",
    mix: "Gleiche Form wie HD Audio, aber ein anderer Pin fehlt.",
  },
  {
    name: "HD Audio, 9 Pin",
    group: "daten",
    cols: 5,
    rows: 2,
    off: [3],
    text: "Kopfhörer und Mikrofon an der Front. Sitzt unten links.",
    mix: "Nicht mit USB 2 verwechseln, der fehlende Pin zeigt es.",
  },
  {
    name: "Lüfter, 4 Pin",
    group: "luefter",
    cols: 4,
    rows: 1,
    text: "Strom, Drehzahl und PWM-Signal. Ein Stecker mit 3 Pins passt auch.",
    mix: "Der CPU-Lüfter gehört an CPU_FAN, sonst warnt das BIOS.",
  },
  {
    name: "ARGB, 3 Pin, 5 V",
    group: "luefter",
    cols: 4,
    rows: 1,
    off: [2],
    text: "Einzeln ansteuerbare Beleuchtung.",
    mix: "Nie an 12 V stecken. Das zerstört die LEDs sofort.",
  },
  {
    name: "RGB, 4 Pin, 12 V",
    group: "luefter",
    cols: 4,
    rows: 1,
    text: "Ältere Beleuchtung, alle LEDs in einer Farbe.",
    mix: "Nicht mit dem Lüfteranschluss oder 5 V ARGB verwechseln.",
  },
]
const Stecker = () => {
  const [group, setGroup] = useState<Plug["group"]>("strom")
  const [at, setAt] = useState(0)
  const list = PLUGS.filter((plug) => plug.group === group)
  const plug = list[at]
  const draw = ({ cols, rows, w = 1, off = [], keyed }: Plug, size: number) => {
    const s = 12 * w
    const [width, height] = [cols * s + 6, rows * s + 6 + (keyed ? 7 : 0)]
    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width * size}
        height={height * size}
        aria-hidden
        className="max-w-full"
      >
        <rect
          x="0.5"
          y={keyed ? 7.5 : 0.5}
          width={width - 1}
          height={rows * s + 5}
          rx="1.5"
          fill="#22383b"
          stroke="#6c8a8d"
        />
        {keyed &&
          Array.from({ length: 4 }, (_, i) => (
            <rect
              key={i}
              x={width / 2 - 15 + i * 8}
              y="1.5"
              width="5"
              height="5"
              rx="1"
              fill="#22383b"
              stroke="#6c8a8d"
            />
          ))}
        {Array.from(
          { length: cols * rows },
          (_, i) =>
            !off.includes(i) && (
              <rect
                key={i}
                x={3 + (i % cols) * s + s * 0.14}
                y={(keyed ? 10 : 3) + Math.floor(i / cols) * s + s * 0.14}
                width={s * 0.72}
                height={s * 0.72}
                rx={(i + Math.floor(i / cols)) % 2 ? 1 : 2.6}
                fill="#0d1a1c"
                stroke="#d9b56a"
                strokeWidth="0.9"
              />
            )
        )}
      </svg>
    )
  }
  return (
    <Panel
      title="Stecker erkennen"
      note="Schematisch gezeichnet, Blick auf die Kontakte."
    >
      <Pick
        label="Art"
        value={group}
        onChange={(id) => {
          setGroup(id)
          setAt(0)
        }}
        options={[
          ["strom", "Strom"],
          ["daten", "Daten und Front"],
          ["luefter", "Lüfter und Licht"],
        ]}
      />
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {list.map((item, i) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={at === i}
            onClick={() => setAt(i)}
            className={cn(
              "flex min-h-24 cursor-pointer flex-col items-center justify-between gap-3 rounded-xl border-2 p-3 text-sm font-bold focus-visible:outline-4 focus-visible:outline-primary-hover",
              at === i
                ? "border-primary bg-primary-low-contrast"
                : "hover:border-primary"
            )}
          >
            <span className="grid flex-1 place-items-center">
              {draw(item, 0.85)}
            </span>
            {item.name}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-5 border-t pt-4">
        <p className="m-0 font-bold">{plug.text}</p>
        <p className="m-0 mt-1 text-body-medium">{plug.mix}</p>
      </div>
    </Panel>
  )
}

// ---------- VRAM
const Vram = () => {
  const [res, setRes] = useState<"fhd" | "wqhd" | "uhd">("wqhd")
  const [tex, setTex] = useState<"mittel" | "hoch" | "ultra">("hoch")
  const [rt, setRt] = useState<"aus" | "an">("aus")
  const [card, setCard] = useState<"8" | "12" | "16">("12")
  const parts: [string, number, string][] = [
    ["Texturen", { mittel: 3, hoch: 4.8, ultra: 6.8 }[tex], A],
    ["Bildpuffer und Effekte", { fhd: 2, wqhd: 2.7, uhd: 4.4 }[res], B],
    ["Raytracing", rt === "an" ? 1.8 : 0, "var(--chart-3)"],
    ["System und Programme", 1, "var(--chart-4)"],
  ]
  const sum = parts.reduce((total, [, value]) => total + value, 0)
  const full = sum > Number(card)
  return (
    <Panel
      title="Füll den Grafikspeicher"
      note="Grobe Beispielwerte für ein aufwendiges aktuelles Spiel. Echte Spiele liegen darüber oder darunter."
    >
      <div className="flex flex-col gap-3">
        <Pick
          label="Auflösung"
          value={res}
          onChange={setRes}
          options={[
            ["fhd", "Full HD"],
            ["wqhd", "WQHD"],
            ["uhd", "4K"],
          ]}
        />
        <Pick
          label="Texturen"
          value={tex}
          onChange={setTex}
          options={[
            ["mittel", "Texturen mittel"],
            ["hoch", "hoch"],
            ["ultra", "ultra"],
          ]}
        />
        <Pick
          label="Raytracing"
          value={rt}
          onChange={setRt}
          options={[
            ["aus", "Ohne Raytracing"],
            ["an", "Mit Raytracing"],
          ]}
        />
        <Pick
          label="Karte"
          value={card}
          onChange={setCard}
          options={[
            ["8", "8 GB Karte"],
            ["12", "12 GB"],
            ["16", "16 GB"],
          ]}
        />
      </div>
      <div className="relative mt-6 flex h-10 overflow-hidden rounded-lg bg-background-highlight">
        {parts.map(
          ([name, value, color]) =>
            !!value && (
              <span
                key={name}
                className="h-full border-e-2 border-background transition-[width] motion-reduce:transition-none"
                style={{ width: `${(value / 18) * 100}%`, background: color }}
              />
            )
        )}
        <span
          aria-hidden
          className="absolute inset-y-0 w-1 bg-body"
          style={{ left: `${(Number(card) / 18) * 100}%` }}
        />
      </div>
      <ul className="m-0 mt-3 flex list-none flex-wrap gap-x-5 gap-y-1 text-sm">
        {parts.map(
          ([name, value, color]) =>
            !!value && (
              <li key={name} className="m-0 flex items-center gap-2">
                <span
                  aria-hidden
                  className="size-3 rounded-xs"
                  style={{ background: color }}
                />
                {name}
              </li>
            )
        )}
      </ul>
      <p
        aria-live="polite"
        className={cn("m-0 mt-4 font-bold", full && "text-error")}
      >
        Rund {sum.toLocaleString("de-DE", { maximumFractionDigits: 1 })} GB.{" "}
        {full
          ? "Das passt nicht mehr, Teile landen im langsamen RAM."
          : "Das passt."}
      </p>
    </Panel>
  )
}

// ---------- Ein oder zwei Speicherkanäle
const Kanaele = () => {
  const [sticks, setSticks] = useState<"1" | "2">("1")
  return (
    <Panel
      title="Eine Straße oder zwei"
      note="Gerechnet mit DDR5-6000: 48 GB pro Sekunde je Kanal."
    >
      <Pick
        label="Riegel"
        value={sticks}
        onChange={setSticks}
        options={[
          ["1", "Ein Riegel"],
          ["2", "Zwei Riegel"],
        ]}
      />
      <svg
        viewBox="0 0 400 130"
        role="img"
        aria-label={
          sticks === "2"
            ? "Beide Kanäle arbeiten parallel"
            : "Nur ein Kanal arbeitet"
        }
        className="mt-4 w-full"
      >
        <rect x="4" y="30" width="80" height="70" rx="6" fill={A} />
        <text
          x="44"
          y="71"
          fontSize="18"
          fontWeight="700"
          textAnchor="middle"
          fill="#fff"
        >
          CPU
        </text>
        {[0, 1].map((i) => {
          const on = i === 0 || sticks === "2"
          return (
            <g key={i} opacity={on ? 1 : 0.25}>
              <rect
                x="88"
                y={38 + i * 34}
                width="196"
                height="18"
                fill={on ? B : MUTED}
                opacity="0.35"
              />
              {on &&
                [0, 1, 2, 3, 4, 5].map((k) => (
                  <rect
                    key={k}
                    x={98 + k * 31}
                    y={42 + i * 34}
                    width="18"
                    height="10"
                    rx="2"
                    fill={B}
                  />
                ))}
              <rect
                x="288"
                y={34 + i * 34}
                width="108"
                height="26"
                rx="3"
                fill={on ? A : "none"}
                stroke={MUTED}
                strokeDasharray={on ? undefined : "4 4"}
              />
              <text
                x="342"
                y={52 + i * 34}
                fontSize="13"
                fontWeight="700"
                textAnchor="middle"
                fill={on ? "#fff" : MUTED}
              >
                {on ? `Riegel ${i + 1}` : "leer"}
              </text>
            </g>
          )
        })}
      </svg>
      <dl aria-live="polite" className="m-0 grid grid-cols-2 gap-4">
        <Value label="Höchste Bandbreite" strong>
          {sticks === "2" ? 96 : 48} GB/s
        </Value>
        <Value label="Breite">{sticks === "2" ? "128 Bit" : "64 Bit"}</Value>
      </dl>
    </Panel>
  )
}

// ---------- Budget
const PLANS = {
  gaming: [
    "Gaming",
    [
      ["Grafikkarte", 37],
      ["RAM", 21],
      ["CPU", 12],
      ["SSD", 12],
      ["Mainboard", 8],
      ["Netzteil und Kühler", 6],
      ["Gehäuse", 4],
    ],
  ],
  kreativ: [
    "Kreativ",
    [
      ["Grafikkarte", 26],
      ["RAM", 28],
      ["CPU", 18],
      ["SSD", 13],
      ["Mainboard", 7],
      ["Netzteil und Kühler", 5],
      ["Gehäuse", 3],
    ],
  ],
  office: [
    "Office",
    [
      ["RAM", 34],
      ["CPU", 22],
      ["SSD", 18],
      ["Mainboard", 13],
      ["Netzteil und Kühler", 8],
      ["Gehäuse", 5],
    ],
  ],
} as const
const Budget = () => {
  const [plan, setPlan] = useState<keyof typeof PLANS>("gaming")
  const [total, setTotal] = useState(1800)
  const rows: readonly (readonly [string, number])[] = PLANS[plan][1]
  const top = Math.max(...rows.map(([, share]) => share))
  // Reicht der Anteil nicht für das günstigste Kit laut Preisseite, sagen wir es
  const ramShare = rows.find(([name]) => name === "RAM")?.[1] ?? 0
  const ramBudget = Math.round((total * ramShare) / 1000) * 10
  const ramNow = RAM_PRICES.ranges[RAM_PRICES.ranges.length - 1]
  return (
    <Panel
      title="Dein Budget, aufgeteilt"
      note="Startwerte für Ende 2026, mit ungewöhnlich hohem Anteil für RAM und SSD. Monitor, Tastatur und Windows sind nicht enthalten."
    >
      <Pick
        label="Einsatz"
        value={plan}
        onChange={setPlan}
        options={Object.entries(PLANS).map(
          ([key, [label]]) => [key as keyof typeof PLANS, label] as const
        )}
      />
      <div className="mt-4">
        <Range
          label="Budget"
          value={total}
          min={600}
          max={4500}
          step={50}
          show={`${total.toLocaleString("de-DE")} €`}
          onChange={setTotal}
        />
      </div>
      <ul aria-live="polite" className="m-0 mt-4 flex list-none flex-col gap-3">
        {rows.map(([name, share]) => (
          <li key={name} className="m-0 text-sm">
            <span className="flex justify-between gap-4">
              <span>{name}</span>
              <span className="font-bold tabular-nums">
                {(Math.round((total * share) / 1000) * 10).toLocaleString(
                  "de-DE"
                )}{" "}
                €
              </span>
            </span>
            <span className="mt-1 block h-3 rounded-e-sm bg-background-highlight">
              <span
                className="block h-full rounded-e-sm bg-(--chart-1) transition-[width] motion-reduce:transition-none"
                style={{ width: `${(share / top) * 100}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
      {ramBudget < ramNow.low && (
        <p className="m-0 mt-4 text-sm" role="status">
          Für {ramBudget.toLocaleString("de-DE")} € gibt es derzeit kein Kit mit
          32 GB DDR5, die günstigsten lagen im {ramNow.label} bei rund{" "}
          {ramNow.low.toLocaleString("de-DE")} €. Rechne mit 16 GB oder einer
          Plattform mit DDR4.
        </p>
      )}
    </Panel>
  )
}

// ---------- Verbogene Pins
const Pins = () => {
  const [state, setState] = useState<"gut" | "schief" | "umgeknickt" | "ab">(
    "schief"
  )
  const info = {
    gut: [
      "Alles in Ordnung",
      "Die Reihen bilden unter schrägem Licht ein gleichmäßiges Muster.",
    ],
    schief: [
      "Oft zu retten",
      "Ein leicht geneigter Kontakt lässt sich mit ruhiger Hand und Lupe zurückschieben.",
    ],
    umgeknickt: [
      "Nur mit viel Geduld",
      "Liegt der Kontakt flach oder berührt er den Nachbarn, bricht er beim Aufrichten leicht ab.",
    ],
    ab: [
      "Schluss",
      "Ein fehlender Kontakt lässt sich zu Hause nicht ersetzen. Manche sind Masse oder unbenutzt, verlassen kannst du dich darauf nicht.",
    ],
  }[state]
  return (
    <Panel
      title="Wie schlimm ist es?"
      note="Kontaktfedern eines LGA-Sockels, stark vergrößert."
    >
      <Pick
        label="Zustand"
        value={state}
        onChange={setState}
        options={[
          ["gut", "Gerade"],
          ["schief", "Leicht schief"],
          ["umgeknickt", "Umgeknickt"],
          ["ab", "Abgebrochen"],
        ]}
      />
      <svg
        viewBox="0 0 400 130"
        role="img"
        aria-label={info[0]}
        className="mt-4 w-full rounded-lg bg-[#1b2d30]"
      >
        {Array.from({ length: 40 }, (_, i) => {
          const [x, y] = [30 + (i % 10) * 37, 34 + Math.floor(i / 10) * 27]
          const bad = i === 14 || (i === 15 && state === "umgeknickt")
          const end =
            !bad || state === "gut"
              ? [14, -14]
              : state === "schief"
                ? [5, -17]
                : state === "umgeknickt"
                  ? [25, -2]
                  : [3, -3]
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="4" fill="#0c1719" />
              <line
                x1={x}
                y1={y}
                x2={x + end[0]}
                y2={y + end[1]}
                stroke={bad && state !== "gut" ? "#ff8a4a" : "#e2bf72"}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </g>
          )
        })}
      </svg>
      <div aria-live="polite" className="mt-4">
        <p className="m-0 font-bold">{info[0]}</p>
        <p className="m-0 mt-1 text-body-medium">{info[1]}</p>
      </div>
    </Panel>
  )
}

const NAMES = {
  aufloesung: Aufloesung,
  budget: Budget,
  datenweg: Datenweg,
  "debug-leds": DebugLeds,
  formate: Formate,
  frametimes: Frametimes,
  kanaele: Kanaele,
  lanes: Lanes,
  lastspitzen: Lastspitzen,
  limit: Limit,
  luefterkurve: Luefterkurve,
  pins: Pins,
  spannung: Spannung,
  stecker: Stecker,
  vram: Vram,
}

/** Interaktives Schaubild: `<Diagram name="limit" />` */
const Diagram = ({ name }: { name: keyof typeof NAMES }) => {
  const Name = NAMES[name]
  if (!Name) throw new Error(`Unbekanntes Schaubild: ${name}`)
  return <Name />
}

export default Diagram

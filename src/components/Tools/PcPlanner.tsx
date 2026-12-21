"use client"

import { type ReactNode, useId, useState } from "react"
import {
  ArrowDown,
  Box,
  Check as CheckIcon,
  CircleDashed,
  Copy,
  RotateCcw,
  TriangleAlert,
  X,
} from "lucide-react"

import { Button, ButtonLink } from "@/components/ui/buttons/Button"
import { LinkWithArrow } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"

import {
  boardLabel,
  BOARDS,
  cardLabel,
  caseLabel,
  coolerLabel,
  cpuLabel,
  CPUS,
  DATENSTAND_TEXT,
  GEHAEUSE,
  GPU_CHIPS,
  GRAFIKKARTEN,
  KUEHLER,
  NETZTEILE,
  psuLabel,
  RAM_KITS,
  ramLabel,
} from "@/data/teile"

import { useStored } from "@/hooks/useStored"
import {
  type Build,
  type Check,
  checkBuild,
  EMPTY_BUILD,
  EXAMPLE_BUILD,
  FORMATS,
  powerNeed,
  SOCKETS,
} from "@/lib/build-check"
import { encodeRig, rigFromPlan } from "@/lib/sandbox"
import { zaehle } from "@/lib/statistik"

/** Felder, die eine gewählte Karte oder ein Gehäuse aus der Datenbank füllt */
const GPU_KEYS: (keyof Build)[] = ["gpu", "gpuLength", "gpuWatts", "gpuPlug"]
const CASE_KEYS: (keyof Build)[] = ["caseFormat", "caseGpu", "caseCooler"]
const CPU_KEYS: (keyof Build)[] = ["cpuSocket", "cpuWatts", "igpu"]
const COOLER_KEYS: (keyof Build)[] = ["coolerHeight"]
const PSU_KEYS: (keyof Build)[] = ["psuWatts", "psu8pin", "psu12v"]
const BOARD_KEYS: (keyof Build)[] = ["boardSocket", "boardRam", "boardFormat"]
const RAM_KEYS: (keyof Build)[] = ["ramType", "ramSticks"]

/** Prozessoren nach Sockel, Sockel in der Reihenfolge des Planers */
const CPU_GROUPS = Object.keys(SOCKETS)
  .map((socket) => ({
    socket,
    cpus: CPUS.filter((cpu) => cpu.sockel === socket),
  }))
  .filter(({ cpus }) => cpus.length)

/** Karten nach Chip gruppiert, Chips in der Reihenfolge der Datenbank */
const CARD_GROUPS = GPU_CHIPS.map((chip) => ({
  chip,
  cards: GRAFIKKARTEN.filter((card) => card.chip === chip.id),
})).filter(({ cards }) => cards.length)

type Option = [value: string, label: string]
type Field = {
  key: keyof Build
  label: string
  hint?: string
  unit?: string
  options?: Option[]
  onlyWithGpu?: boolean
}

const YES_NO: Option[] = [
  ["ja", "Ja"],
  ["nein", "Nein"],
]
const SOCKET_OPTIONS = Object.entries(SOCKETS).map(
  ([key, { label }]): Option => [key, label]
)
const FORMAT_OPTIONS = Object.entries(FORMATS) as Option[]
const RAM_OPTIONS: Option[] = [
  ["DDR5", "DDR5"],
  ["DDR4", "DDR4"],
]

const GROUPS: { title: string; fields: Field[] }[] = [
  {
    title: "Prozessor",
    fields: [
      { key: "cpuSocket", label: "Sockel", options: SOCKET_OPTIONS },
      {
        key: "cpuWatts",
        label: "Höchster Verbrauch",
        unit: "W",
        hint: "PPT bei AMD, Maximum Turbo Power bei Intel",
      },
      { key: "igpu", label: "Integrierte Grafik", options: YES_NO },
    ],
  },
  {
    title: "Mainboard",
    fields: [
      { key: "boardSocket", label: "Sockel", options: SOCKET_OPTIONS },
      { key: "boardRam", label: "RAM-Typ", options: RAM_OPTIONS },
      { key: "boardFormat", label: "Format", options: FORMAT_OPTIONS },
    ],
  },
  {
    title: "Arbeitsspeicher",
    fields: [
      { key: "ramType", label: "Typ", options: RAM_OPTIONS },
      {
        key: "ramSticks",
        label: "Zahl der Riegel",
        options: [
          ["1", "1"],
          ["2", "2"],
          ["4", "4"],
        ],
      },
    ],
  },
  {
    title: "Grafikkarte",
    fields: [
      { key: "gpu", label: "Eigene Grafikkarte", options: YES_NO },
      { key: "gpuLength", label: "Länge", unit: "mm", onlyWithGpu: true },
      {
        key: "gpuWatts",
        label: "Verbrauch",
        unit: "W",
        hint: "Board Power oder TGP",
        onlyWithGpu: true,
      },
      {
        key: "gpuPlug",
        label: "Stromanschluss",
        onlyWithGpu: true,
        options: [
          ["12v-2x6", "12V-2x6"],
          ["1x8", "1 x 8 Pin"],
          ["2x8", "2 x 8 Pin"],
          ["3x8", "3 x 8 Pin"],
          ["keiner", "Keiner"],
        ],
      },
    ],
  },
  {
    title: "Gehäuse und Kühler",
    fields: [
      { key: "caseFormat", label: "Größtes Board", options: FORMAT_OPTIONS },
      { key: "caseGpu", label: "Platz für Grafikkarte", unit: "mm" },
      { key: "caseCooler", label: "Erlaubte Kühlerhöhe", unit: "mm" },
      { key: "coolerHeight", label: "Höhe deines Kühlers", unit: "mm" },
    ],
  },
  {
    title: "Netzteil",
    fields: [
      { key: "psuWatts", label: "Leistung", unit: "W" },
      {
        key: "psu8pin",
        label: "PCIe-Stecker mit 8 Pin",
        unit: "Stück",
        onlyWithGpu: true,
      },
      {
        key: "psu12v",
        label: "12V-2x6-Kabel dabei",
        options: YES_NO,
        onlyWithGpu: true,
      },
    ],
  },
]

const STATES: Record<
  Check["state"],
  { label: string; style: string; icon: ReactNode }
> = {
  fehler: {
    label: "Passt nicht",
    style: "bg-error text-white",
    icon: <X className="size-4" />,
  },
  achtung: {
    label: "Achtung",
    style: "bg-copper-600 text-white",
    icon: <TriangleAlert className="size-4" />,
  },
  passt: {
    label: "Passt",
    style: "bg-primary-action text-white",
    icon: <CheckIcon className="size-4" />,
  },
  offen: {
    label: "Fehlt noch",
    style: "bg-background-medium text-body",
    icon: <CircleDashed className="size-4" />,
  },
}

/** Auswahl aus der Teiledatenbank, füllt die Felder darunter */
const Picker = ({
  id,
  label,
  value,
  onChange,
  source,
  note,
  children,
}: {
  id: string
  label: string
  value: string
  onChange: (id: string) => void
  source?: string
  note?: string | false
  children: ReactNode
}) => (
  <div className="flex flex-col gap-1.5 rounded-xl bg-background-highlight p-3">
    <label htmlFor={id} className="text-sm font-bold">
      {label}
    </label>
    <select
      id={id}
      value={value}
      onChange={(e) => {
        onChange(e.target.value)
        // Nur welche Teileart, nicht welches Teil
        if (e.target.value)
          zaehle("planer-teil", label.split(" ").slice(-2, -1)[0] ?? label)
      }}
      className="h-11 w-full rounded-lg border bg-background px-3 text-base focus-visible:outline-3 focus-visible:outline-primary-hover"
    >
      <option value="">Eigene Werte eintragen</option>
      {children}
    </select>
    {note && <span className="text-xs text-body-medium">{note}</span>}
    <span className="text-xs text-body-medium">
      {source ? (
        <>
          Werte laut{" "}
          <a
            href={source}
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            Herstellerseite
          </a>
          , Stand {DATENSTAND_TEXT}. Ändern geht weiter von Hand.
        </>
      ) : (
        `Füllt die Felder mit Herstellerangaben, Stand ${DATENSTAND_TEXT}.`
      )}
    </span>
  </div>
)

const PcPlanner = () => {
  const [build, setBuild] = useStored<Build>("pc-planer", EMPTY_BUILD)
  const [copied, setCopied] = useState(false)
  const base = useId()
  const checks = checkBuild(build)
  const need = powerNeed(build)
  const count = (state: Check["state"]) =>
    checks.filter((check) => check.state === state).length
  const [errors, warnings, missing] = [
    count("fehler"),
    count("achtung"),
    count("offen"),
  ]

  // Wer einen Wert von Hand ändert, hat keine Datenbankkarte mehr
  const set = (key: keyof Build, value: string | number | null) =>
    setBuild({
      ...EMPTY_BUILD,
      ...build,
      [key]: value,
      ...(GPU_KEYS.includes(key) && { gpuId: "" }),
      ...(CASE_KEYS.includes(key) && {
        caseId: "",
        casePsu: null,
        caseRadiator: undefined,
      }),
      ...(CPU_KEYS.includes(key) && { cpuId: "" }),
      ...(COOLER_KEYS.includes(key) && {
        coolerId: "",
        coolerSockets: [],
        coolerRadiator: null,
      }),
      ...(PSU_KEYS.includes(key) && { psuId: "", psuLength: null }),
      ...(BOARD_KEYS.includes(key) && { boardId: "" }),
      ...(RAM_KEYS.includes(key) && { ramId: "", ramHeight: null }),
    })

  const card = GRAFIKKARTEN.find(({ id }) => id === build.gpuId)
  const box = GEHAEUSE.find(({ id }) => id === build.caseId)

  const pickCard = (id: string) => {
    const next = GRAFIKKARTEN.find((entry) => entry.id === id)
    if (!next) return setBuild({ ...EMPTY_BUILD, ...build, gpuId: "" })
    const chip = GPU_CHIPS.find(({ id: chipId }) => chipId === next.chip)
    setBuild({
      ...EMPTY_BUILD,
      ...build,
      gpu: "ja",
      gpuId: next.id,
      gpuLength: next.length,
      gpuWatts: next.watt ?? chip?.watt ?? null,
      gpuPlug: next.plug ?? "",
    })
  }

  const cpu = CPUS.find(({ id }) => id === build.cpuId)
  const cooler = KUEHLER.find(({ id }) => id === build.coolerId)
  const psu = NETZTEILE.find(({ id }) => id === build.psuId)

  const pickCpu = (id: string) => {
    const next = CPUS.find((entry) => entry.id === id)
    if (!next) return setBuild({ ...EMPTY_BUILD, ...build, cpuId: "" })
    setBuild({
      ...EMPTY_BUILD,
      ...build,
      cpuId: next.id,
      cpuSocket:
        next.sockel in SOCKETS ? (next.sockel as Build["cpuSocket"]) : "",
      cpuWatts: next.maxWatt ?? next.tdp ?? null,
      igpu: next.grafik ? "ja" : "nein",
    })
  }

  const pickCooler = (id: string) => {
    const next = KUEHLER.find((entry) => entry.id === id)
    if (!next)
      return setBuild({
        ...EMPTY_BUILD,
        ...build,
        coolerId: "",
        coolerSockets: [],
        coolerRadiator: null,
      })
    setBuild({
      ...EMPTY_BUILD,
      ...build,
      coolerId: next.id,
      coolerHeight: next.height ?? null,
      coolerSockets: next.sockets ?? [],
      coolerRadiator: next.typ === "aio" ? (next.radiator ?? null) : null,
      coolerRamFree: next.ramFrei ?? null,
    })
  }

  const board = BOARDS.find(({ id }) => id === build.boardId)
  const ramKit = RAM_KITS.find(({ id }) => id === build.ramId)

  const pickBoard = (id: string) => {
    const next = BOARDS.find((entry) => entry.id === id)
    if (!next) return setBuild({ ...EMPTY_BUILD, ...build, boardId: "" })
    const format = next.format === "eatx" ? "atx" : next.format
    setBuild({
      ...EMPTY_BUILD,
      ...build,
      boardId: next.id,
      boardSocket:
        next.sockel in SOCKETS ? (next.sockel as Build["boardSocket"]) : "",
      boardRam:
        next.speicher === "DDR4" || next.speicher === "DDR5"
          ? next.speicher
          : "",
      boardFormat: format ?? "",
    })
  }

  const pickRam = (id: string) => {
    const next = RAM_KITS.find((entry) => entry.id === id)
    if (!next)
      return setBuild({ ...EMPTY_BUILD, ...build, ramId: "", ramHeight: null })
    const sticks = String(next.riegel ?? "")
    setBuild({
      ...EMPTY_BUILD,
      ...build,
      ramId: next.id,
      ramType: next.typ,
      ramSticks: ["1", "2", "4"].includes(sticks)
        ? (sticks as Build["ramSticks"])
        : build.ramSticks,
      ramHeight: next.height ?? null,
    })
  }

  const pickPsu = (id: string) => {
    const next = NETZTEILE.find((entry) => entry.id === id)
    if (!next)
      return setBuild({ ...EMPTY_BUILD, ...build, psuId: "", psuLength: null })
    setBuild({
      ...EMPTY_BUILD,
      ...build,
      psuId: next.id,
      psuWatts: next.watt,
      psu8pin: next.pcie8 ?? null,
      psu12v:
        next.pin12v2x6 === undefined ? "" : next.pin12v2x6 > 0 ? "ja" : "nein",
      psuLength: next.length ?? null,
    })
  }

  const pickCase = (id: string) => {
    const next = GEHAEUSE.find((entry) => entry.id === id)
    if (!next) return setBuild({ ...EMPTY_BUILD, ...build, caseId: "" })
    const largest = next.boards[0]
    setBuild({
      ...EMPTY_BUILD,
      ...build,
      caseId: next.id,
      caseFormat: largest === "eatx" ? "atx" : largest,
      caseGpu: next.gpuMax,
      caseCooler: next.coolerMax,
      casePsu: next.psuMax ?? null,
      caseRadiator: Math.max(0, ...Object.values(next.radiator ?? {})),
    })
  }

  const verdict = errors
    ? `${errors} ${errors === 1 ? "Punkt passt" : "Punkte passen"} nicht`
    : missing
      ? `Noch ${missing} ${missing === 1 ? "Punkt" : "Punkte"} offen`
      : warnings
        ? "Passt, mit Hinweisen"
        : "Alles passt zusammen"

  const copy = async () => {
    const lines = GROUPS.map(({ title, fields }) => {
      const parts = fields.flatMap(({ key, label, unit, options }) => {
        const value = build[key]
        if (value === null || value === "") return []
        const shown =
          options?.find(([id]) => id === value)?.[1] ?? `${value} ${unit}`
        return [`${label}: ${shown}`]
      })
      return `${title}: ${parts.join(", ") || "offen"}`
    })
    const result = checks.map(
      ({ state, title, text }) => `[${STATES[state].label}] ${title}: ${text}`
    )
    try {
      await navigator.clipboard.writeText([...lines, "", ...result].join("\n"))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Zwischenablage gesperrt, dann bleibt der Knopf einfach stehen
    }
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_26rem]">
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => setBuild(EXAMPLE_BUILD)}>
            Beispiel laden
          </Button>
          <Button
            variant="ghost"
            isSecondary
            onClick={() => setBuild(EMPTY_BUILD)}
          >
            <RotateCcw /> Leeren
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {GROUPS.map(({ title, fields }) => (
            <fieldset
              key={title}
              className="m-0 flex min-w-0 flex-col gap-4 rounded-2xl border bg-background p-5"
            >
              <legend className="float-start mb-4 w-full p-0 text-xl font-black">
                {title}
              </legend>
              {title === "Grafikkarte" && (
                <Picker
                  id={`${base}-karte`}
                  label="Echte Karte wählen"
                  value={build.gpuId ?? ""}
                  onChange={pickCard}
                  source={card?.src}
                >
                  {CARD_GROUPS.map(({ chip, cards }) => (
                    <optgroup key={chip.id} label={chip.name}>
                      {cards.map((entry) => (
                        <option key={entry.id} value={entry.id}>
                          {cardLabel(entry)}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </Picker>
              )}
              {title === "Prozessor" && CPU_GROUPS.length > 0 && (
                <Picker
                  id={`${base}-cpu`}
                  label="Echten Prozessor wählen"
                  value={build.cpuId ?? ""}
                  onChange={pickCpu}
                  source={cpu?.src}
                >
                  {CPU_GROUPS.map(({ socket, cpus }) => (
                    <optgroup key={socket} label={socket}>
                      {cpus.map((entry) => (
                        <option key={entry.id} value={entry.id}>
                          {cpuLabel(entry)}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </Picker>
              )}
              {title === "Mainboard" && BOARDS.length > 0 && (
                <Picker
                  id={`${base}-board`}
                  label="Echtes Mainboard wählen"
                  value={build.boardId ?? ""}
                  onChange={pickBoard}
                  source={board?.src}
                >
                  {Object.keys(SOCKETS).map((socket) => {
                    const list = BOARDS.filter(
                      (entry) => entry.sockel === socket
                    )
                    return list.length ? (
                      <optgroup key={socket} label={socket}>
                        {list.map((entry) => (
                          <option key={entry.id} value={entry.id}>
                            {boardLabel(entry)}
                          </option>
                        ))}
                      </optgroup>
                    ) : null
                  })}
                </Picker>
              )}
              {title === "Arbeitsspeicher" && RAM_KITS.length > 0 && (
                <Picker
                  id={`${base}-ram`}
                  label="Echtes RAM-Kit wählen"
                  value={build.ramId ?? ""}
                  onChange={pickRam}
                  source={ramKit?.src}
                >
                  {(["DDR5", "DDR4"] as const).map((typ) => (
                    <optgroup key={typ} label={typ}>
                      {RAM_KITS.filter((entry) => entry.typ === typ).map(
                        (entry) => (
                          <option key={entry.id} value={entry.id}>
                            {ramLabel(entry)}
                          </option>
                        )
                      )}
                    </optgroup>
                  ))}
                </Picker>
              )}
              {title === "Netzteil" && NETZTEILE.length > 0 && (
                <Picker
                  id={`${base}-netzteil`}
                  label="Echtes Netzteil wählen"
                  value={build.psuId ?? ""}
                  onChange={pickPsu}
                  source={psu?.src}
                >
                  {NETZTEILE.map((entry) => (
                    <option key={entry.id} value={entry.id}>
                      {psuLabel(entry)}
                    </option>
                  ))}
                </Picker>
              )}
              {title === "Gehäuse und Kühler" && KUEHLER.length > 0 && (
                <Picker
                  id={`${base}-kuehler`}
                  label="Echten Kühler wählen"
                  value={build.coolerId ?? ""}
                  onChange={pickCooler}
                  source={cooler?.src}
                >
                  {(["luft", "aio"] as const).map((typ) => (
                    <optgroup
                      key={typ}
                      label={
                        typ === "luft" ? "Luftkühler" : "Wasserkühlung (AIO)"
                      }
                    >
                      {KUEHLER.filter((entry) => entry.typ === typ).map(
                        (entry) => (
                          <option key={entry.id} value={entry.id}>
                            {coolerLabel(entry)}
                          </option>
                        )
                      )}
                    </optgroup>
                  ))}
                </Picker>
              )}
              {title === "Gehäuse und Kühler" && (
                <Picker
                  id={`${base}-gehaeuse`}
                  label="Echtes Gehäuse wählen"
                  value={build.caseId ?? ""}
                  onChange={pickCase}
                  source={box?.src}
                  note={box?.gpuHinweis && `Grafikkarte: ${box.gpuHinweis}`}
                >
                  {GEHAEUSE.map((entry) => (
                    <option key={entry.id} value={entry.id}>
                      {caseLabel(entry)}
                    </option>
                  ))}
                </Picker>
              )}
              {fields
                .filter(
                  ({ onlyWithGpu }) => !onlyWithGpu || build.gpu !== "nein"
                )
                .map(({ key, label, hint, unit, options }) => {
                  const id = `${base}-${key}`
                  return (
                    <div key={key} className="flex flex-col gap-1.5">
                      <label htmlFor={id} className="text-sm font-bold">
                        {label}
                      </label>
                      {options ? (
                        <select
                          id={id}
                          value={String(build[key] ?? "")}
                          onChange={(e) => set(key, e.target.value)}
                          className="h-11 w-full rounded-lg border bg-background px-3 text-base focus-visible:outline-3 focus-visible:outline-primary-hover"
                        >
                          <option value="">Bitte wählen</option>
                          {options.map(([value, text]) => (
                            <option key={value} value={value}>
                              {text}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <div className="relative">
                          <input
                            id={id}
                            type="number"
                            inputMode="numeric"
                            min={0}
                            max={3000}
                            value={build[key] ?? ""}
                            aria-describedby={hint ? `${id}-hint` : undefined}
                            onChange={(e) => {
                              const value = e.target.valueAsNumber
                              set(
                                key,
                                Number.isFinite(value) && value >= 0
                                  ? value
                                  : null
                              )
                            }}
                            className="h-11 w-full rounded-lg border bg-background ps-3 pe-16 text-base tabular-nums focus-visible:outline-3 focus-visible:outline-primary-hover"
                          />
                          <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-sm text-body-medium">
                            {unit}
                          </span>
                        </div>
                      )}
                      {hint && (
                        <span
                          id={`${id}-hint`}
                          className="text-xs text-body-medium"
                        >
                          {hint}
                        </span>
                      )}
                    </div>
                  )
                })}
            </fieldset>
          ))}
        </div>
        {/* Auf dem Handy bleibt das Ergebnis beim Ausfüllen sichtbar */}
        <a
          href="#ergebnis"
          className={cn(
            "sticky bottom-4 z-10 flex min-h-13 items-center justify-between gap-4 rounded-full px-6 font-bold text-white no-underline shadow-xl hover:text-white lg:hidden",
            errors ? "bg-error" : "bg-primary-action"
          )}
        >
          {verdict}
          <ArrowDown className="size-5 shrink-0" aria-hidden />
        </a>
      </div>

      <section
        id="ergebnis"
        aria-labelledby={`${base}-result`}
        className="scroll-mt-28 overflow-hidden rounded-3xl border bg-background shadow-lg lg:sticky lg:top-28"
      >
        <div
          className={cn(
            "p-6 text-white",
            errors ? "bg-error" : "bg-linear-to-b from-brand-700 to-brand-500"
          )}
        >
          <p className="m-0 text-sm font-semibold text-white/85">Ergebnis</p>
          <h2
            id={`${base}-result`}
            aria-live="polite"
            className="m-0 mt-1 text-3xl font-black text-white"
          >
            {verdict}
          </h2>
          {need && (
            <p className="m-0 mt-3 text-white/90">
              Netzteil: rund {need.target} W
              {need.size && `, also ein Modell mit ${need.size} W`}
            </p>
          )}
        </div>
        <ul className="m-0 flex list-none flex-col divide-y">
          {checks.map(({ id, state, title, text, href }) => (
            <li key={id} className="m-0 flex gap-4 p-5">
              <span
                className={cn(
                  "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full",
                  STATES[state].style
                )}
              >
                {STATES[state].icon}
              </span>
              <div className="min-w-0">
                <p className="m-0 font-bold">
                  <span className="sr-only">{STATES[state].label}: </span>
                  {title}
                </p>
                <p className="m-0 mt-1 text-sm text-body-medium">{text}</p>
                {href && state !== "passt" && (
                  <LinkWithArrow
                    href={href}
                    className="mt-2 inline-block text-sm"
                  >
                    Warum das so ist
                  </LinkWithArrow>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className="border-t p-5">
          <div className="flex flex-col gap-3">
            <Button variant="outline" className="w-full" onClick={copy}>
              <Copy /> {copied ? "Kopiert" : "Als Text kopieren"}
            </Button>
            {/* Nur Daten, die Seite lädt dafür kein 3D */}
            <ButtonLink
              href={`/3d-pc/#sandkasten=${encodeRig(
                rigFromPlan({
                  ...build,
                  gpuHeight: card?.height,
                  gpuThickness: card?.thickness ?? (card && card.slots * 20.32),
                  caseId: build.caseId,
                  coolerId: build.coolerId,
                  ramId: build.ramId,
                  psuId: build.psuId,
                })
              )}`}
              variant="outline"
              className="w-full"
              onClick={() => zaehle("planer-3d")}
            >
              <Box /> Im 3D-Sandkasten ansehen
            </ButtonLink>
            <p className="m-0 text-sm text-body-medium">
              Übernimmt Format, Karte, Kühler, Riegel und Netzteil. Gewählte
              echte Teile erscheinen dort mit ihren Herstellermaßen.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PcPlanner

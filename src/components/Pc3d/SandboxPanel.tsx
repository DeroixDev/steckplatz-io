"use client"

import { type ReactNode, useState } from "react"
import {
  Check as CheckIcon,
  ChevronDown,
  Link2,
  RotateCcw,
  TriangleAlert,
  Wind,
  X,
} from "lucide-react"

import { cn } from "@/lib/utils/cn"

import { BUILD_GROUPS, FIRST_BUILD } from "@/data/builds-3d"
import {
  cardLabel,
  caseLabel,
  coolerLabel,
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
import { zahl } from "@/data/teile/format"

import { ClimateBar } from "./ClimateBar"
import type { SceneValues } from "./usePcScene"

import {
  CARD_PRESETS,
  type CardId,
  depthOf,
  EFFECTS,
  encodeRig,
  kindOf,
  type Lighting,
  LIMITS,
  presetOf,
  RADIATORS,
  radiatorSpot,
  type Rig,
  rigOf,
  type SleeveId,
  SLEEVES,
  verdict,
  type Zone,
  type ZoneId,
  ZONES,
} from "@/lib/sandbox"
import { zaehle } from "@/lib/statistik"
import type { Check } from "@/three/fit"
export const GLOWS: [label: string, color: string][] = [
  ["Türkis", "#35e0c8"],
  ["Kupfer", "#ff8a4a"],
  ["Violett", "#9b7bff"],
  ["Rot", "#ff4d5e"],
  ["Blau", "#4d8bff"],
  ["Weiß", "#e8f1ff"],
]

const TABS = [
  ["gehaeuse", "Gehäuse"],
  ["kuehlung", "Kühlung"],
  ["karte", "Grafikkarte"],
  ["speicher", "RAM und Netzteil"],
  ["licht", "Licht und Kabel"],
] as const
type Tab = (typeof TABS)[number][0]

const SLEEVE_NAMES: Record<SleeveId, string> = {
  standard: "Schwarz mit Kupfer",
  schwarz: "Ganz schwarz",
  weiss: "Ganz weiß",
  kontrast: "Schwarz und weiß",
  kupfer: "Kupfer",
  tuerkis: "Türkis",
  leucht: "Leuchtkabel",
}
/** Woran man sieht, ob eine Zone im aktuellen Aufbau überhaupt leuchtet */
const zoneShown = (rig: Rig, id: ZoneId) =>
  id === "luefter"
    ? rig.fans !== "budget"
    : id === "ram"
      ? rig.ram.rgb
      : id === "karte"
        ? rig.card.style === "premium"
        : id === "kabel"
          ? rig.sleeve === "leucht"
          : true
const GEN_NOTE = {
  3: "PCIe 3.0 halbiert die Bandbreite je Lane. In Spielen kostet das meist nur wenige Prozent.",
  4: "PCIe 4.0 reicht für jede aktuelle Karte praktisch ohne Verlust.",
  5: "PCIe 5.0 lohnt nur, wenn Board und Karte es können. Solche Riser sind teurer und empfindlicher.",
} as const

const mm = (cm: number) => `${Math.round(cm * 10)} mm`
const slotsText = (slots: number) => `${String(slots).replace(".", ",")} Slots`

const chipClass = (on: boolean, dark: boolean) =>
  cn(
    "min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-bold transition-colors focus-visible:outline-4 focus-visible:outline-primary-hover disabled:cursor-not-allowed disabled:opacity-40",
    on
      ? dark
        ? "border-transparent bg-white text-[#12282b]"
        : "border-transparent bg-primary-action text-white"
      : dark
        ? "border-white/25 hover:bg-white/15"
        : "bg-background hover:border-primary hover:text-primary"
  )

/** Eine Zeile mit Knöpfen, die eins von mehreren wählt */
const Choice = <T extends string | number | boolean>({
  label,
  value,
  options,
  onChange,
  note,
  dark,
}: {
  label: string
  value: T
  options: [T, string, boolean?][]
  onChange: (value: T) => void
  note?: ReactNode
  dark: boolean
}) => (
  <div className="flex flex-col gap-2">
    <p className="m-0 text-sm font-bold">{label}</p>
    <div
      role="group"
      aria-label={label}
      className="-mx-1 flex flex-wrap gap-2 px-1"
    >
      {options.map(([id, text, disabled]) => (
        <button
          key={String(id)}
          type="button"
          aria-pressed={value === id}
          disabled={disabled}
          onClick={() => value !== id && onChange(id)}
          className={chipClass(value === id, dark)}
        >
          {text}
        </button>
      ))}
    </div>
    {note && (
      <p
        className={cn(
          "m-0 text-sm leading-snug",
          dark ? "text-white/75" : "text-body-medium"
        )}
      >
        {note}
      </p>
    )}
  </div>
)

/** Regler in cm mit Anzeige in mm */
const Slider = ({
  label,
  value,
  range: [min, max],
  step,
  onChange,
}: {
  label: string
  value: number
  range: readonly [number, number]
  step: number
  onChange: (value: number) => void
}) => (
  <label className="flex flex-col gap-1">
    <span className="flex items-baseline justify-between gap-3 text-sm font-bold">
      {label}
      <span className="tabular-nums">{mm(value)}</span>
    </span>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="h-11 w-full min-w-0 cursor-pointer accent-brand-400"
    />
  </label>
)

/** Vorschau einer Zone als Farbfleck */
const swatch = ({ color, effect }: Zone) =>
  effect === "aus"
    ? "linear-gradient(135deg,#59666a 46%,#fff 47%,#fff 53%,#59666a 54%)"
    : ["regenbogen", "welle", "wechsel"].includes(effect)
      ? "conic-gradient(#ff4d5e,#ffb02e,#e8f560,#35e0c8,#4d8bff,#9b7bff,#ff4d5e)"
      : color

/** Farbe und Effekt für eine Zone oder für alle */
const ZoneEditor = ({
  zone,
  onZone,
  disabled,
  dark,
}: {
  zone: Zone
  onZone: (zone: Zone) => void
  disabled: boolean
  dark: boolean
}) => {
  const rainbow = ["regenbogen", "welle", "wechsel"].includes(zone.effect)
  return (
    <div className="flex flex-col gap-4">
      <Choice
        dark={dark}
        label="Effekt"
        value={zone.effect}
        options={EFFECTS.map(([id, text]) => [id, text, disabled])}
        onChange={(effect) => onZone({ ...zone, effect })}
      />
      <div
        className={cn(
          "flex flex-col gap-2",
          (rainbow || zone.effect === "aus" || disabled) && "opacity-40"
        )}
      >
        <p className="m-0 text-sm font-bold">
          Farbe{rainbow ? ": kommt beim Regenbogen von selbst" : ""}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {GLOWS.map(([label, color]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              title={label}
              disabled={disabled || rainbow}
              aria-pressed={zone.color === color}
              onClick={() => onZone({ ...zone, color })}
              className={cn(
                "size-11 cursor-pointer rounded-full border-4 ring-2 transition-shadow focus-visible:outline-4 focus-visible:outline-primary-hover disabled:cursor-not-allowed",
                dark ? "border-[#0a1618]" : "border-background",
                zone.color === color
                  ? "ring-primary"
                  : dark
                    ? "ring-white/30"
                    : "ring-body-light"
              )}
              style={{ background: color }}
            />
          ))}
          <label
            title="Eigene Farbe"
            className={cn(
              "relative size-11 cursor-pointer overflow-hidden rounded-full border-4 ring-2",
              dark ? "border-[#0a1618]" : "border-background",
              !GLOWS.some(([, c]) => c === zone.color)
                ? "ring-primary"
                : dark
                  ? "ring-white/30"
                  : "ring-body-light"
            )}
            style={{
              background:
                "conic-gradient(#ff4d5e,#ffb02e,#e8f560,#35e0c8,#4d8bff,#9b7bff,#ff4d5e)",
            }}
          >
            <span className="sr-only">Eigene Farbe</span>
            <input
              type="color"
              value={zone.color}
              disabled={disabled || rainbow}
              onChange={(e) => onZone({ ...zone, color: e.target.value })}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
          </label>
        </div>
      </div>
    </div>
  )
}

type Props = {
  rig: Rig
  onRig: (rig: Rig) => void
  values: SceneValues | null
  airy: boolean
  onAir: () => void
  light: boolean
  onLight: (light: boolean) => void
  lighting: Lighting
  onLighting: (lighting: Lighting) => void
  /** Vollbild, immer auf dunklem Grund */
  dark: boolean
}

/** Alles, was sich im 3D-PC umbauen lässt */
/** Auswahl eines echten Teils mit Quelle darunter */
const RealPick = ({
  dark,
  label,
  empty,
  value,
  groups,
  onChange,
  src,
  note,
  muted,
}: {
  dark: boolean
  label: string
  empty: string
  value: string
  groups: { label: string; items: [string, string][] }[]
  onChange: (id: string) => void
  src?: string
  note?: string
  muted: string
}) => (
  <label className="flex flex-col gap-1.5">
    <span className="text-sm font-bold">{label}</span>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "h-10 w-full rounded-lg border px-3 text-sm",
        dark ? "border-white/25 bg-black/40 text-white" : "bg-background"
      )}
    >
      <option value="">{empty}</option>
      {groups
        .filter(({ items }) => items.length)
        .map((group) => (
          <optgroup key={group.label} label={group.label}>
            {group.items.map(([id, text]) => (
              <option key={id} value={id}>
                {text}
              </option>
            ))}
          </optgroup>
        ))}
    </select>
    {(note || src) && (
      <span className={cn("text-xs", muted)}>
        {note}{" "}
        {src && (
          <>
            Quelle:{" "}
            <a
              href={src}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              Hersteller
            </a>
            , Stand {DATENSTAND_TEXT}.
          </>
        )}
      </span>
    )}
  </label>
)

const SandboxPanel = ({
  rig,
  onRig,
  values,
  airy,
  onAir,
  light,
  onLight,
  lighting,
  onLighting,
  dark,
}: Props) => {
  const [tab, setTab] = useState<Tab>("gehaeuse")
  const [copied, setCopied] = useState<"ja" | "nein" | null>(null)
  const [realCard, setRealCard] = useState("")
  const realCooler = rig.teile?.kuehler ?? ""
  const setTeil = (key: "kuehler" | "ram" | "netzteil", id: string) =>
    ({ teile: { ...rig.teile, [key]: id || undefined } }) satisfies Partial<Rig>
  const pickedCooler = KUEHLER.find(({ id }) => id === realCooler)
  const pickedRam = RAM_KITS.find(({ id }) => id === rig.teile?.ram)
  const pickedPsu = NETZTEILE.find(({ id }) => id === rig.teile?.netzteil)
  const realCase = GEHAEUSE.find(({ id }) => id === rig.real)
  /** Grenzen laut Hersteller gegen die eingestellten Teile, alles in mm */
  const makerChecks = realCase
    ? [
        {
          label: "Grafikkarte",
          space: realCase.gpuMax,
          part: Math.round(rig.card.length * 10),
          note: realCase.gpuHinweis,
        },
        ...(pickedCooler?.typ === "luft" && pickedCooler.height
          ? [
              {
                label: "Kühler",
                space: realCase.coolerMax,
                part: pickedCooler.height,
                note: realCase.coolerHinweis,
              },
            ]
          : []),
        ...(realCase.psuMax
          ? [
              {
                label: "Netzteil",
                space: realCase.psuMax,
                part: pickedPsu?.length ?? rig.psu * 10,
              },
            ]
          : []),
      ].map(
        ({
          label,
          space,
          part,
          note,
        }: {
          label: string
          space: number
          part: number
          note?: string
        }) => {
          const rest = space - part
          return {
            label,
            ok: rest < 0 ? "nein" : rest < 15 ? "eng" : "ok",
            text: `${part} mm bei höchstens ${space} mm${
              rest < 0 ? `, ${-rest} mm zu lang` : ""
            }${note ? ` (${note})` : ""}`,
          }
        }
      )
    : []
  const picked = GRAFIKKARTEN.find(({ id }) => id === realCard)
  /** Übernimmt die Herstellermaße einer echten Karte in mm */
  const applyCard = (id: string) => {
    setRealCard(id)
    const card = GRAFIKKARTEN.find((entry) => entry.id === id)
    if (!card) return
    const watt =
      card.watt ?? GPU_CHIPS.find(({ id: chip }) => chip === card.chip)?.watt
    const fit = (value: number, [low, high]: readonly [number, number]) =>
      Math.round(Math.min(high, Math.max(low, value)) * 10) / 10
    setCard({
      length: fit(card.length / 10, LIMITS.length),
      height: fit(card.height / 10, LIMITS.height),
      slots: Math.min(
        4,
        Math.max(
          2,
          Math.round(((card.thickness ?? card.slots * 20.32) / 20.32) * 2) / 2
        )
      ),
      fans: card.length < 250 ? 2 : 3,
      style: (watt ?? 0) >= 230 ? "premium" : "budget",
      ...(watt && { watt }),
    })
  }
  const set = (patch: Partial<Rig>) => onRig({ ...rig, ...patch })
  const setCard = (patch: Partial<Rig["card"]>) =>
    set({ card: { ...rig.card, ...patch } })

  const chip = (on: boolean) => chipClass(on, dark)
  const muted = dark ? "text-white/75" : "text-body-medium"

  const caseGroup = BUILD_GROUPS.find(({ key }) => key === "case")!
  const coolerGroup = BUILD_GROUPS.find(({ key }) => key === "cooler")!
  const fanGroup = BUILD_GROUPS.find(({ key }) => key === "fans")!
  const preset = presetOf(rig.card)
  const maxRadiator = radiatorSpot(rig).length

  const panes: Record<Tab, ReactNode> = {
    gehaeuse: (
      <>
        <Choice
          dark={dark}
          label="Modell"
          value={rig.case}
          options={caseGroup.options.map(
            ({ id, label }): [Rig["case"], string] => [id as Rig["case"], label]
          )}
          onChange={(id) =>
            set({
              case: id,
              real: undefined,
              radiator: Math.min(rig.radiator, RADIATORS[id].length) as 24 | 36,
            })
          }
          note={
            realCase
              ? `Bauart wie ${realCase.brand} ${realCase.name}`
              : caseGroup.options.find(({ id }) => id === rig.case)?.note
          }
        />
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-bold">Echtes Gehäuse</span>
          <select
            value={rig.real ?? ""}
            onChange={(e) => {
              const next = GEHAEUSE.find(({ id }) => id === e.target.value)
              if (!next) return set({ real: undefined })
              const kind = kindOf(next)
              const spot = radiatorSpot({ case: kind, real: next.id })
              set({
                case: kind,
                real: next.id,
                radiator: Math.min(rig.radiator, spot.length) as 24 | 36,
              })
            }}
            className={cn(
              "h-10 w-full rounded-lg border px-3 text-sm",
              dark ? "border-white/25 bg-black/40 text-white" : "bg-background"
            )}
          >
            <option value="">Keins, nur die Vorlage</option>
            {GEHAEUSE.map((item) => (
              <option key={item.id} value={item.id}>
                {caseLabel(item)}
              </option>
            ))}
          </select>
          {realCase && (
            <>
              <span className={cn("text-xs", muted)}>
                {realCase.size
                  ? `Außenmaße ${realCase.size.l} x ${realCase.size.w} x ${realCase.size.h} mm laut `
                  : "Außenmaße nennt der Hersteller nicht, das Modell bleibt bei der Vorlage. Grenzen laut "}
                <a
                  href={realCase.src}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  Hersteller
                </a>
                , Stand {DATENSTAND_TEXT}. Innen ist das Modell eine Annäherung.
              </span>
              <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm">
                {makerChecks.map(({ label, text, ok }) => (
                  <li key={label} className="m-0 flex gap-2">
                    <span
                      aria-hidden
                      className={cn(
                        "mt-1.5 size-2.5 shrink-0 rounded-full",
                        ok === "ok"
                          ? "bg-green-500"
                          : ok === "eng"
                            ? "bg-amber-400"
                            : "bg-red-500"
                      )}
                    />
                    <span>
                      <strong>{label}:</strong> {text}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </label>
        <Choice
          dark={dark}
          label="Farbe"
          value={light}
          options={[
            [false, "Schwarz"],
            [true, "Weiß"],
          ]}
          onChange={onLight}
        />
        <Choice
          dark={dark}
          label="Gehäuselüfter"
          value={rig.fans}
          options={[
            ["budget", "Schlicht"],
            ["premium", "Mit Leuchtring"],
            ["blatt", "Leuchtende Blätter"],
            ["spiegel", "Unendlichkeitsspiegel"],
          ]}
          onChange={(fans) => set({ fans })}
          note={fanGroup.options.find(({ id }) => id === rig.fans)?.note}
        />
      </>
    ),
    kuehlung: (
      <>
        <Choice
          dark={dark}
          label="CPU-Kühler"
          value={rig.cooler}
          options={coolerGroup.options.map(
            ({ id, label }): [Rig["cooler"], string] => [
              id as Rig["cooler"],
              label,
            ]
          )}
          onChange={(cooler) => set({ cooler, ...setTeil("kuehler", "") })}
          note={
            pickedCooler
              ? `Bauart wie ${pickedCooler.brand} ${pickedCooler.name}`
              : coolerGroup.options.find(({ id }) => id === rig.cooler)?.note
          }
        />
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-bold">Echter Kühler</span>
          <select
            value={realCooler}
            onChange={(e) => {
              const next = KUEHLER.find(({ id }) => id === e.target.value)
              if (!next) return set(setTeil("kuehler", ""))
              if (next.typ === "aio")
                set({
                  cooler: "aio",
                  radiator: (next.radiator ?? 360) >= 360 ? 36 : 24,
                  ...setTeil("kuehler", next.id),
                })
              else
                set({
                  cooler: next.height && next.height < 90 ? "flach" : "turm",
                  ...setTeil("kuehler", next.id),
                })
            }}
            className={cn(
              "h-10 w-full rounded-lg border px-3 text-sm",
              dark ? "border-white/25 bg-black/40 text-white" : "bg-background"
            )}
          >
            <option value="">Keiner, nur die Vorlage</option>
            {(["luft", "aio"] as const).map((typ) => (
              <optgroup
                key={typ}
                label={typ === "luft" ? "Luftkühler" : "Wasserkühlung (AIO)"}
              >
                {KUEHLER.filter((item) => item.typ === typ).map((item) => (
                  <option key={item.id} value={item.id}>
                    {coolerLabel(item)}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {pickedCooler && (
            <span className={cn("text-xs", muted)}>
              Daten laut{" "}
              <a
                href={pickedCooler.src}
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Hersteller
              </a>
              , Stand {DATENSTAND_TEXT}.{" "}
              {pickedCooler.typ === "luft" && pickedCooler.height
                ? `Das Modell übernimmt die Maße: ${zahl(pickedCooler.height)} mm hoch${pickedCooler.width ? `, ${zahl(pickedCooler.width)} mm breit` : ""}${pickedCooler.depth ? `, ${zahl(pickedCooler.depth)} mm tief` : ""}. Das Aussehen bleibt das der Vorlage.`
                : "Das Modell zeigt die Bauart, die Radiatorlänge stellst du darunter ein."}
            </span>
          )}
        </label>
        {rig.cooler === "aio" && (
          <Choice
            dark={dark}
            label="Radiator"
            value={Math.min(rig.radiator, maxRadiator)}
            options={[
              [24, "240 mm"],
              [36, "360 mm", maxRadiator < 36],
            ]}
            onChange={(radiator) => set({ radiator: radiator as 24 | 36 })}
            note={
              maxRadiator < 36
                ? "In dieses Gehäuse passen höchstens 240 mm."
                : `Sitzt ${radiatorSpot(rig).place === "top" ? "im Deckel und bläst nach oben hinaus" : "vorn und wärmt die Zuluft vor"}.`
            }
          />
        )}
      </>
    ),
    karte: (
      <>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-bold">Echte Karte</span>
          <select
            value={realCard}
            onChange={(e) => applyCard(e.target.value)}
            className={cn(
              "h-10 w-full rounded-lg border px-3 text-sm",
              dark ? "border-white/25 bg-black/40 text-white" : "bg-background"
            )}
          >
            <option value="">Keine, eigene Maße</option>
            {GPU_CHIPS.map((chip) => {
              const cards = GRAFIKKARTEN.filter(
                ({ chip: id }) => id === chip.id
              )
              return cards.length ? (
                <optgroup key={chip.id} label={chip.name}>
                  {cards.map((card) => (
                    <option key={card.id} value={card.id}>
                      {cardLabel(card)}
                    </option>
                  ))}
                </optgroup>
              ) : null
            })}
          </select>
          <span className={cn("text-xs", muted)}>
            {picked ? (
              <>
                Maße laut{" "}
                <a
                  href={picked.src}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  Herstellerseite
                </a>
                , Stand {DATENSTAND_TEXT}. Das Modell ist neutral gestaltet.
              </>
            ) : (
              `Übernimmt Länge, Höhe, Dicke und Verbrauch, Stand ${DATENSTAND_TEXT}.`
            )}
          </span>
        </label>
        <Choice
          dark={dark}
          label="Vorlage"
          value={preset ?? "eigene"}
          options={[
            ...(Object.keys(CARD_PRESETS) as CardId[]).map(
              (id): [string, string] => [
                id,
                BUILD_GROUPS.find(({ key }) => key === "card")!.options.find(
                  (option) => option.id === id
                )!.label,
              ]
            ),
            ...(preset ? [] : [["eigene", "Eigene Maße"] as [string, string]]),
          ]}
          onChange={(id) =>
            id !== "eigene" && setCard({ ...CARD_PRESETS[id as CardId] })
          }
        />
        <div className="grid gap-x-6 sm:grid-cols-2">
          <Slider
            label="Länge"
            value={rig.card.length}
            range={LIMITS.length}
            step={0.5}
            onChange={(length) => setCard({ length })}
          />
          <Slider
            label="Höhe ab Slot"
            value={rig.card.height}
            range={LIMITS.height}
            step={0.5}
            onChange={(height) => setCard({ height })}
          />
        </div>
        <Choice
          dark={dark}
          label="Dicke"
          value={rig.card.slots}
          options={[2, 2.5, 3, 3.5, 4].map((n): [number, string] => [
            n,
            slotsText(n),
          ])}
          onChange={(slots) => setCard({ slots })}
          note={`Etwa ${mm(depthOf(rig.card.slots) + 0.4)} dick samt Rückseite.`}
        />
        <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          <Choice
            dark={dark}
            label="Lüfter"
            value={rig.card.fans}
            options={[
              [2, "Zwei"],
              [3, "Drei"],
            ]}
            onChange={(fans) => setCard({ fans })}
          />
          <Choice
            dark={dark}
            label="Bauart"
            value={rig.card.style}
            options={[
              ["budget", "Schlicht"],
              ["premium", "Metall mit Licht"],
            ]}
            onChange={(style) => setCard({ style })}
          />
        </div>
        <Choice
          dark={dark}
          label="Leistung unter Last"
          value={rig.card.watt}
          options={[150, 200, 250, 300, 350, 450].map((w): [number, string] => [
            w,
            `${w} W`,
          ])}
          onChange={(watt) => setCard({ watt })}
          note="Angenommener Wert, er bestimmt die Wärme in der Schätzung."
        />
        <Choice
          dark={dark}
          label="Einbau"
          value={rig.mount}
          options={[
            ["waagrecht", "Im Slot"],
            ["senkrecht", "Senkrecht mit Riser"],
          ]}
          onChange={(mount) => set({ mount })}
          note={
            rig.mount === "senkrecht"
              ? "Die Karte steht auf einer Halterung vor dem Board und zeigt ihre Lüfter zur Scheibe. Ein Flachbandkabel verbindet sie mit dem Slot."
              : "Die Karte steckt direkt im obersten langen Slot."
          }
        />
        {rig.mount === "senkrecht" && (
          <>
            <Choice
              dark={dark}
              label="Länge des Risers"
              value={rig.riser.length}
              options={[15, 20, 25, 30].map((n): [number, string] => [
                n,
                `${n} cm`,
              ])}
              onChange={(length) => set({ riser: { ...rig.riser, length } })}
            />
            <Choice
              dark={dark}
              label="PCIe-Version des Risers"
              value={rig.riser.gen}
              options={[
                [3, "3.0"],
                [4, "4.0"],
                [5, "5.0"],
              ]}
              onChange={(gen) => set({ riser: { ...rig.riser, gen } })}
              note={GEN_NOTE[rig.riser.gen]}
            />
          </>
        )}
      </>
    ),
    speicher: (
      <>
        <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          <Choice
            dark={dark}
            label="Riegel"
            value={rig.ram.count}
            options={[
              [2, "Zwei"],
              [4, "Vier"],
            ]}
            onChange={(count) => set({ ram: { ...rig.ram, count } })}
          />
          <Choice
            dark={dark}
            label="Lichtleiste"
            value={rig.ram.rgb}
            options={[
              [false, "Ohne"],
              [true, "Mit"],
            ]}
            onChange={(rgb) => set({ ram: { ...rig.ram, rgb } })}
          />
        </div>
        <p className={cn("m-0 text-sm leading-snug", muted)}>
          {rig.ram.count === 4
            ? "Vier Riegel belasten die Leitungen stärker. Das Board senkt dann oft den Takt."
            : "Zwei Riegel im zweiten und vierten Slot, so laufen sie am schnellsten."}
          {rig.ram.rgb &&
            " Die Lichtleiste macht die Riegel gut 1 cm höher, unter einem Radiator im Deckel kann das knapp werden."}
        </p>
        <RealPick
          dark={dark}
          label="Echtes RAM-Kit"
          empty="Keins, Vorlage"
          value={rig.teile?.ram ?? ""}
          groups={(["DDR5", "DDR4"] as const).map((typ) => ({
            label: typ,
            items: RAM_KITS.filter((item) => item.typ === typ).map(
              (item): [string, string] => [item.id, ramLabel(item)]
            ),
          }))}
          onChange={(id) => {
            const next = RAM_KITS.find((item) => item.id === id)
            set({
              ...setTeil("ram", id),
              ...(next && {
                ram: {
                  count: next.riegel === 4 ? 4 : 2,
                  rgb: !!next.rgb,
                },
              }),
            })
          }}
          src={pickedRam?.src}
          note={
            pickedRam?.height
              ? `Riegel ${zahl(pickedRam.height)} mm hoch laut Hersteller.`
              : pickedRam
                ? "Die Bauhöhe nennt der Hersteller nicht, das Modell bleibt bei der Vorlage."
                : undefined
          }
          muted={muted}
        />
        <RealPick
          dark={dark}
          label="Echtes Netzteil"
          empty="Keins, Länge wählen"
          value={rig.teile?.netzteil ?? ""}
          groups={[
            {
              label: "Netzteile",
              items: [...NETZTEILE]
                .sort((a, b) => a.watt - b.watt)
                .map((item): [string, string] => [item.id, psuLabel(item)]),
            },
          ]}
          onChange={(id) => {
            const next = NETZTEILE.find((item) => item.id === id)
            set({
              ...setTeil("netzteil", id),
              ...(next?.length && {
                psu: Math.min(20, Math.max(14, Math.round(next.length / 10))),
              }),
            })
          }}
          src={pickedPsu?.src}
          note={
            pickedPsu
              ? pickedPsu.length
                ? `${pickedPsu.form ?? "ATX"}, ${zahl(pickedPsu.length)} mm lang${pickedPsu.width && pickedPsu.height ? `, ${zahl(pickedPsu.width)} x ${zahl(pickedPsu.height)} mm Front` : ""} laut Hersteller.`
                : "Maße nennt der Hersteller nicht, das Modell bleibt bei der Vorlage."
              : undefined
          }
          muted={muted}
        />
        {!pickedPsu && (
          <Choice
            dark={dark}
            label="Länge des Netzteils"
            value={rig.psu}
            options={[14, 15, 16, 18, 20].map((n): [number, string] => [
              n,
              `${n * 10} mm`,
            ])}
            onChange={(psu) => set({ psu })}
            note="Hinter den Steckern braucht es etwa 25 mm für die Kabel."
          />
        )}
      </>
    ),
    licht: (
      <>
        <Choice
          dark={dark}
          label="Beleuchtung"
          value={lighting.on}
          options={[
            [true, "An"],
            [false, "Aus"],
          ]}
          onChange={(on) => onLighting({ ...lighting, on })}
        />
        <Choice
          dark={dark}
          label="Steuerung"
          value={lighting.sync}
          options={[
            [true, "Alles gleich"],
            [false, "Jede Zone einzeln"],
          ]}
          onChange={(sync) => onLighting({ ...lighting, sync })}
          note="Wie ein RGB-Controller: entweder laufen alle Teile synchron, oder jede Zone bekommt eigene Farbe und eigenen Effekt."
        />
        {lighting.sync ? (
          <ZoneEditor
            dark={dark}
            zone={lighting.all}
            disabled={!lighting.on}
            onZone={(all) => onLighting({ ...lighting, all })}
          />
        ) : (
          <div className="flex flex-col gap-3">
            {ZONES.map(([id, label]) => (
              <details
                key={id}
                className={cn(
                  "group rounded-xl border px-3",
                  dark ? "border-white/15" : ""
                )}
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 text-sm font-bold">
                  <span
                    aria-hidden
                    className="size-4 shrink-0 rounded-full ring-1 ring-black/20"
                    style={{ background: swatch(lighting.zones[id]) }}
                  />
                  <span className="flex-1">{label}</span>
                  <span className={cn("text-xs font-normal", muted)}>
                    {!zoneShown(rig, id)
                      ? "im Aufbau nicht vorhanden"
                      : EFFECTS.find(
                          ([e]) => e === lighting.zones[id].effect
                        )?.[1]}
                  </span>
                </summary>
                <div className="pb-3">
                  <ZoneEditor
                    dark={dark}
                    zone={lighting.zones[id]}
                    disabled={!lighting.on}
                    onZone={(zone) =>
                      onLighting({
                        ...lighting,
                        zones: { ...lighting.zones, [id]: zone },
                      })
                    }
                  />
                </div>
              </details>
            ))}
          </div>
        )}
        <label className="flex flex-col gap-1">
          <span className="flex items-baseline justify-between gap-3 text-sm font-bold">
            Helligkeit
            <span className="tabular-nums">
              {Math.round(lighting.level * 100)} %
            </span>
          </span>
          <input
            type="range"
            min={20}
            max={100}
            step={5}
            value={Math.round(lighting.level * 100)}
            disabled={!lighting.on}
            onChange={(e) =>
              onLighting({ ...lighting, level: Number(e.target.value) / 100 })
            }
            className="h-11 w-full min-w-0 cursor-pointer accent-brand-400"
          />
        </label>
        {rig.fans === "budget" &&
          rig.card.style === "budget" &&
          !rig.ram.rgb &&
          rig.sleeve !== "leucht" && (
            <p className={cn("m-0 text-sm leading-snug", muted)}>
              Gerade leuchtet kaum etwas. Licht haben Lüfter mit Leuchtring,
              leuchtenden Blättern oder Spiegel, Karten aus Metall, RAM mit
              Lichtleiste und Leuchtkabel.
            </p>
          )}
        <div className="flex flex-col gap-2">
          <p className="m-0 text-sm font-bold">Kabel</p>
          <div role="group" aria-label="Kabel" className="flex flex-wrap gap-2">
            {(Object.keys(SLEEVES) as SleeveId[]).map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={rig.sleeve === id}
                onClick={() => set({ sleeve: id })}
                className={cn(
                  chip(rig.sleeve === id),
                  "inline-flex items-center gap-2"
                )}
              >
                <span
                  aria-hidden
                  className="size-4 shrink-0 rounded-full border border-black/20"
                  style={{
                    background:
                      id === "leucht"
                        ? "linear-gradient(90deg,#ff4d5e,#ffb02e,#35e0c8,#4d8bff,#9b7bff)"
                        : `linear-gradient(90deg,${SLEEVES[id][0]} 50%,${SLEEVES[id][1]} 50%)`,
                  }}
                />
                {SLEEVE_NAMES[id]}
              </button>
            ))}
          </div>
        </div>
      </>
    ),
  }

  const share = async () => {
    const url = `${location.origin}${location.pathname}#sandkasten=${encodeRig(rig)}`
    try {
      await navigator.clipboard.writeText(url)
      setCopied("ja")
      zaehle("sandkasten-teilen")
    } catch {
      setCopied("nein")
    }
    window.history.replaceState(null, "", url)
    setTimeout(() => setCopied(null), 2500)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div
          role="tablist"
          aria-label="Was möchtest du umbauen?"
          className={cn(
            "flex min-w-0 [scrollbar-width:none] gap-5 overflow-x-auto",
            // Neben dem Bild ist die Spalte schmal, dort brechen die Reiter um
            dark &&
              "beside:flex-wrap beside:gap-x-4 beside:gap-y-0 beside:overflow-visible"
          )}
        >
          {TABS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={(e) => {
                setTab(id)
                e.currentTarget.scrollIntoView({
                  behavior: "smooth",
                  inline: "center",
                  block: "nearest",
                })
              }}
              className={cn(
                "min-h-11 shrink-0 cursor-pointer border-b-2 text-sm font-bold whitespace-nowrap transition-colors focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-primary-hover",
                tab === id
                  ? dark
                    ? "border-white"
                    : "border-primary text-primary"
                  : dark
                    ? "border-transparent text-white/70 hover:text-white"
                    : "border-transparent text-body-medium hover:text-primary"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-pressed={airy}
          aria-label="Luftstrom zeigen"
          title="Luftstrom zeigen"
          onClick={onAir}
          className={cn(
            "ms-auto inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 self-start rounded-full border px-3 text-sm font-bold transition-colors focus-visible:outline-4 focus-visible:outline-primary-hover sm:px-4",
            dark && "beside:hidden",
            airy
              ? "border-transparent bg-primary-action text-white"
              : dark
                ? "border-white/25 hover:bg-white/15"
                : "hover:border-primary hover:text-primary"
          )}
        >
          <Wind className="size-5" aria-hidden />
          <span className="max-sm:hidden">Luftstrom</span>
        </button>
      </div>

      <div role="tabpanel" className="flex flex-col gap-5">
        {panes[tab]}
      </div>

      <FitList checks={values?.checks ?? []} dark={dark} />
      <ClimateBar values={values} dark={dark} />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={share}
          className={cn(chip(false), "inline-flex items-center gap-2")}
        >
          <Link2 className="size-4" aria-hidden />
          {copied === "ja"
            ? "Link kopiert"
            : copied === "nein"
              ? "Link steht in der Adresszeile"
              : "Link zu diesem PC"}
        </button>
        <button
          type="button"
          onClick={() => onRig(rigOf(FIRST_BUILD))}
          className={cn(chip(false), "inline-flex items-center gap-2")}
        >
          <RotateCcw className="size-4" aria-hidden />
          Zurücksetzen
        </button>
      </div>
    </div>
  )
}

const ICON = {
  ok: [CheckIcon, "bg-success text-white"],
  eng: [TriangleAlert, "bg-warning text-black"],
  nein: [X, "bg-error text-white"],
} as const
const VERDICT = {
  ok: "Alles passt",
  eng: "Passt, aber eng",
  nein: "Passt nicht",
} as const

/** Ergebnis der Passprüfung: Probleme oben, alle Abstände zum Aufklappen */
export const FitList = ({
  checks,
  dark,
}: {
  checks: Check[]
  dark: boolean
}) => {
  if (!checks.length) return null
  const state = verdict(checks)
  const problems = checks.filter(({ state: s }) => s !== "ok")
  const row = ({ id, label, text, state: s }: Check) => {
    const [Icon, tone] = ICON[s]
    return (
      <li key={id} className="m-0 flex items-start gap-2.5 text-sm">
        <span
          className={cn(
            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
            tone
          )}
        >
          <Icon className="size-3.5" aria-hidden />
        </span>
        <span className="min-w-0">
          <span className="font-bold">{label}:</span> {text}
        </span>
      </li>
    )
  }
  const [Icon, tone] = ICON[state]
  return (
    <section
      aria-live="polite"
      aria-label="Passt alles?"
      className={cn(
        "rounded-2xl border p-4",
        dark ? "border-white/15 bg-white/5" : "bg-background"
      )}
    >
      <p className="m-0 flex items-center gap-2.5 font-bold">
        <span
          className={cn("grid size-6 place-items-center rounded-full", tone)}
        >
          <Icon className="size-4" aria-hidden />
        </span>
        {VERDICT[state]}
        {state !== "ok" && (
          <span
            className={cn(
              "text-sm font-normal",
              dark ? "text-white/70" : "text-body-medium"
            )}
          >
            , im Bild {state === "nein" ? "rot" : "gelb"} markiert
          </span>
        )}
      </p>
      {problems.length > 0 && (
        <ul className="m-0 mt-3 flex list-none flex-col gap-2 ps-0">
          {problems.map(row)}
        </ul>
      )}
      <details className="group mt-2">
        <summary
          className={cn(
            "flex min-h-11 cursor-pointer list-none items-center gap-1 text-sm font-bold [&::-webkit-details-marker]:hidden",
            dark ? "text-white/80" : "text-primary"
          )}
        >
          Alle Abstände
          <ChevronDown
            aria-hidden
            className="size-4 transition-transform group-open:rotate-180"
          />
        </summary>
        <ul className="m-0 mt-1 flex list-none flex-col gap-2 ps-0">
          {checks.map(row)}
        </ul>
      </details>
    </section>
  )
}

export default SandboxPanel

/**
 * Daten des 3D-Sandkastens ohne three.js. Seiten, die nur Knöpfe und Texte
 * zeigen, laden damit nicht die ganze 3D-Bibliothek.
 */
import { GEHAEUSE, type Gehaeuse } from "@/data/teile/gehaeuse"
import { KUEHLER } from "@/data/teile/kuehler"
import { NETZTEILE } from "@/data/teile/netzteile"
import { RAM_KITS } from "@/data/teile/ram"

import type { CoolerId, FanTier } from "@/three/airflow"

/** Gehäuse in fester Reihenfolge, sie steckt auch in geteilten Links */
export const CASE_IDS = [
  "matx-mesh",
  "matx-panorama",
  "atx-mesh",
  "atx-silent",
  "eatx-mesh",
  "eatx-panorama",
] as const
export type CaseId = (typeof CASE_IDS)[number]

/** Wo der Radiator einer Wasserkühlung sitzt und wie lang er höchstens sein darf */
export const RADIATORS: Record<
  CaseId,
  { place: "top" | "front"; length: 24 | 36 }
> = {
  "matx-mesh": { place: "top", length: 24 },
  "matx-panorama": { place: "top", length: 24 },
  "atx-mesh": { place: "top", length: 36 },
  "atx-silent": { place: "front", length: 24 },
  "eatx-mesh": { place: "top", length: 36 },
  "eatx-panorama": { place: "top", length: 36 },
}

/** Maße einer Grafikkarte, alles in cm. Daraus entsteht das Modell. */
export type CardStyle = "budget" | "premium"
export type CardSpec = {
  /** Gesamtlänge ab Slotblech */
  length: number
  /** Höhe ab Kontaktleiste bis zur Oberkante der Haube */
  height: number
  /** Belegte Slots, also Dicke samt Rückseite in Vielfachen von 2,032 cm */
  slots: number
  fans: 2 | 3
  style: CardStyle
  /** Leistungsaufnahme unter Last, angenommen */
  watt: number
}

export const CARD_PRESETS = {
  "budget-2": {
    length: 20.4,
    height: 11.6,
    slots: 2,
    fans: 2,
    style: "budget",
    watt: 160,
  },
  "premium-2": {
    length: 25.2,
    height: 13,
    slots: 2.5,
    fans: 2,
    style: "premium",
    watt: 220,
  },
  "budget-3": {
    length: 28.2,
    height: 11.8,
    slots: 2,
    fans: 3,
    style: "budget",
    watt: 285,
  },
  "premium-3": {
    length: 30.5,
    height: 12.6,
    slots: 2.5,
    fans: 3,
    style: "premium",
    watt: 320,
  },
} satisfies Record<string, CardSpec>
export type CardId = keyof typeof CARD_PRESETS

/** Name des fertigen Modells, wenn die Maße genau passen */
export const presetOf = (spec: CardSpec) =>
  (Object.keys(CARD_PRESETS) as CardId[]).find((id) => {
    const preset: CardSpec = CARD_PRESETS[id]
    return (Object.keys(preset) as (keyof CardSpec)[]).every(
      (key) => key === "watt" || preset[key] === spec[key]
    )
  })

/** Dicke von der Platine bis zu den Lüftern, die Rückseite trägt etwa 4 mm */
export const depthOf = (slots: number) => slots * 2.032 - 0.4

export type FitState = "ok" | "eng" | "nein"
/** Schlechtester Zustand aller Prüfungen */
export const verdict = (checks: { state: FitState }[]): FitState =>
  checks.some(({ state }) => state === "nein")
    ? "nein"
    : checks.some(({ state }) => state === "eng")
      ? "eng"
      : "ok"

// ---------- Licht: Zonen wie bei einem RGB-Controller
export const ZONES = [
  ["luefter", "Gehäuselüfter"],
  ["kuehler", "Kühler"],
  ["ram", "Arbeitsspeicher"],
  ["karte", "Grafikkarte"],
  ["board", "Mainboard"],
  ["gehaeuse", "Gehäuse und Netzteil"],
  ["kabel", "Leuchtkabel"],
] as const
export type ZoneId = (typeof ZONES)[number][0]
export const ZONE_IDS = ZONES.map(([id]) => id)

/** Reihenfolge zählt: sie steckt im Shader als Zahl */
export const EFFECT_IDS = [
  "aus",
  "statisch",
  "atmen",
  "regenbogen",
  "welle",
  "komet",
  "wechsel",
] as const
export type Effect = (typeof EFFECT_IDS)[number]
export const EFFECTS: [Effect, string][] = [
  ["statisch", "Gleichmäßig"],
  ["atmen", "Atmen"],
  ["regenbogen", "Regenbogen"],
  ["welle", "Welle durchs Gehäuse"],
  ["komet", "Lauflicht"],
  ["wechsel", "Farbwechsel"],
  ["aus", "Aus"],
]

export type Zone = { color: string; effect: Effect }
export type Lighting = {
  /** Hauptschalter */
  on: boolean
  /** Alle Zonen gleich, wie Synchronisieren in der Software */
  sync: boolean
  all: Zone
  zones: Record<ZoneId, Zone>
  /** Helligkeit 0,2 bis 1 */
  level: number
}
export const LIGHTING_DEFAULT: Lighting = {
  on: true,
  sync: true,
  all: { color: "#35e0c8", effect: "statisch" },
  zones: Object.fromEntries(
    ZONE_IDS.map((id) => [id, { color: "#35e0c8", effect: "statisch" }])
  ) as Record<ZoneId, Zone>,
  level: 1,
}
export const zoneOf = (lighting: Lighting, id: ZoneId): Zone =>
  lighting.sync ? lighting.all : lighting.zones[id]
/** Braucht die Beleuchtung laufend neue Bilder? */
export const lightingMoves = (lighting: Lighting) =>
  lighting.on &&
  ZONE_IDS.some(
    (id) => !["aus", "statisch"].includes(zoneOf(lighting, id).effect)
  )

/** Kabelfarben: Adern und Akzentader */
export const SLEEVES = {
  standard: ["#171b1d", "#c96a33"],
  schwarz: ["#15181a", "#15181a"],
  weiss: ["#e6eaea", "#e6eaea"],
  kontrast: ["#15181a", "#e6eaea"],
  kupfer: ["#b8602c", "#2a1a12"],
  tuerkis: ["#1f9d8d", "#e6eaea"],
  /** Leuchtkabel: milchige Lichtleiter über den Adern, Farbe aus der Zone */
  leucht: ["#cfdcdc", "#cfdcdc"],
} as const
export type SleeveId = keyof typeof SLEEVES

export type Mount = "waagrecht" | "senkrecht"
export type RiserGen = 3 | 4 | 5

/**
 * Alles, was sich im Sandkasten einstellen lässt. Jedes Teil entsteht aus
 * diesen Werten, Maße in cm.
 */
export type Rig = {
  case: CaseId
  /** Echtes Gehäuse aus der Teiledatenbank: dessen Außenmaße, Bauart von `case` */
  real?: string
  /** Weitere echte Teile: ihre Herstellermaße formen das Modell */
  teile?: { kuehler?: string; ram?: string; netzteil?: string }
  cooler: CoolerId
  /** Länge des Radiators einer Wasserkühlung */
  radiator: 24 | 36
  card: CardSpec
  mount: Mount
  riser: { length: number; gen: RiserGen }
  fans: FanTier
  ram: { count: 2 | 4; rgb: boolean }
  /** Länge des Netzteils */
  psu: number
  sleeve: SleeveId
}

/** Kurzform, wie sie Artikel und Bauanleitung verwenden */
export type PcBuild = {
  case: CaseId
  cooler: CoolerId
  card: CardId
  fans: FanTier
}

export const RIG_DEFAULTS: Omit<Rig, "case" | "cooler" | "card" | "fans"> = {
  radiator: 36,
  mount: "waagrecht",
  riser: { length: 20, gen: 4 },
  ram: { count: 2, rgb: false },
  psu: 15,
  sleeve: "standard",
}

export const rigOf = (build: PcBuild): Rig => ({
  ...RIG_DEFAULTS,
  case: build.case,
  cooler: build.cooler,
  card: { ...CARD_PRESETS[build.card] },
  fans: build.fans,
  radiator: RADIATORS[build.case].length,
})

/** Radiator, wie er tatsächlich ins Gehäuse passt */
export const radiatorOf = (rig: Rig) =>
  Math.min(rig.radiator, radiatorSpot(rig).length) as 24 | 36

/** Wo und wie lang ein Radiator sitzen darf, beim echten Gehäuse laut Hersteller */
export const radiatorSpot = (
  rig: Pick<Rig, "case" | "real">
): { place: "top" | "front"; length: 24 | 36 } => {
  const real = GEHAEUSE.find(({ id }) => id === rig.real)
  if (!real?.radiator) return RADIATORS[rig.case]
  const { oben = 0, vorn = 0 } = real.radiator
  if (oben >= 360) return { place: "top", length: 36 }
  if (vorn >= 360) return { place: "front", length: 36 }
  if (oben >= 240) return { place: "top", length: 24 }
  if (vorn >= 240) return { place: "front", length: 24 }
  return RADIATORS[rig.case]
}

/** Welche Bauart dem echten Gehäuse am nächsten kommt */
export const kindOf = (item: Gehaeuse): CaseId => {
  const largest = item.boards[0]
  if (item.zweiKammern)
    return largest === "matx" ||
      largest === "itx" ||
      (item.size?.h ?? 999) < 420
      ? "matx-panorama"
      : "eatx-panorama"
  if (/silent|define|pure base|shadow base/i.test(item.name))
    return "atx-silent"
  if (largest === "matx" || largest === "itx") return "matx-mesh"
  // Viele Midi-Tower nehmen E-ATX auf, wirken aber wie ein ATX-Gehäuse
  const big = largest === "eatx" && (!item.size || item.size.h >= 500)
  return big ? "eatx-mesh" : "atx-mesh"
}

// ---------- Teilen per Adresse
const COOLERS: CoolerId[] = ["flach", "turm", "aio"]
const FAN_TIERS: FanTier[] = ["budget", "premium", "blatt", "spiegel"]
const SLEEVE_IDS = Object.keys(SLEEVES) as SleeveId[]
const clamp = (value: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value))
const round = (value: number, step: number) => Math.round(value / step) * step

/** Kurzer Text für die Adresse, nur Zahlen und Buchstaben */
export const encodeRig = (rig: Rig) =>
  [
    CASE_IDS.indexOf(rig.case),
    COOLERS.indexOf(rig.cooler),
    rig.radiator,
    Math.round(rig.card.length * 10),
    Math.round(rig.card.height * 10),
    Math.round(rig.card.slots * 2),
    rig.card.fans,
    rig.card.style === "premium" ? 1 : 0,
    rig.card.watt,
    rig.mount === "senkrecht" ? 1 : 0,
    rig.riser.length,
    rig.riser.gen,
    FAN_TIERS.indexOf(rig.fans),
    rig.ram.count,
    rig.ram.rgb ? 1 : 0,
    rig.psu,
    SLEEVE_IDS.indexOf(rig.sleeve),
    GEHAEUSE.findIndex(({ id }) => id === rig.real) + 1,
    KUEHLER.findIndex(({ id }) => id === rig.teile?.kuehler) + 1,
    RAM_KITS.findIndex(({ id }) => id === rig.teile?.ram) + 1,
    NETZTEILE.findIndex(({ id }) => id === rig.teile?.netzteil) + 1,
  ].join("-")

/** Liest die Kurzform wieder ein. Unsinnige Werte werden auf Grenzen gezogen. */
export const decodeRig = (text: string): Rig | null => {
  const v = text.split("-").map(Number)
  // Ältere Links haben 17 Werte, ohne echtes Gehäuse
  if (![17, 18, 21].includes(v.length) || v.some((n) => !Number.isFinite(n)))
    return null
  const real = v[17] ? GEHAEUSE[v[17] - 1]?.id : undefined
  const teile = {
    kuehler: v[18] ? KUEHLER[v[18] - 1]?.id : undefined,
    ram: v[19] ? RAM_KITS[v[19] - 1]?.id : undefined,
    netzteil: v[20] ? NETZTEILE[v[20] - 1]?.id : undefined,
  }
  return {
    case: CASE_IDS[clamp(v[0], 0, CASE_IDS.length - 1)],
    cooler: COOLERS[clamp(v[1], 0, 2)],
    radiator: v[2] === 24 ? 24 : 36,
    card: {
      length: round(clamp(v[3] / 10, LIMITS.length[0], LIMITS.length[1]), 0.1),
      height: round(clamp(v[4] / 10, LIMITS.height[0], LIMITS.height[1]), 0.1),
      slots: clamp(v[5] / 2, 2, 4),
      fans: v[6] === 2 ? 2 : 3,
      style: v[7] ? "premium" : "budget",
      watt: clamp(round(v[8], 5), 75, 600),
    },
    mount: v[9] ? "senkrecht" : "waagrecht",
    riser: {
      length: clamp(round(v[10], 5), 15, 30),
      gen: (clamp(v[11], 3, 5) as RiserGen) || 4,
    },
    fans: FAN_TIERS[clamp(v[12], 0, FAN_TIERS.length - 1)],
    ram: { count: v[13] === 4 ? 4 : 2, rgb: !!v[14] },
    psu: clamp(round(v[15], 1), 14, 20),
    sleeve: SLEEVE_IDS[clamp(v[16], 0, SLEEVE_IDS.length - 1)],
    ...(real && { real }),
    ...((teile.kuehler || teile.ram || teile.netzteil) && { teile }),
  }
}

/** Maße der echten Teile in cm, so wie das 3D-Modell sie braucht */
export const realParts = (rig: Pick<Rig, "teile">) => {
  const kuehler = KUEHLER.find(({ id }) => id === rig.teile?.kuehler)
  const ram = RAM_KITS.find(({ id }) => id === rig.teile?.ram)
  const netzteil = NETZTEILE.find(({ id }) => id === rig.teile?.netzteil)
  const cm = (mm?: number) => (mm ? mm / 10 : undefined)
  return {
    kuehler: kuehler && {
      typ: kuehler.typ,
      height: cm(kuehler.height),
      width: cm(kuehler.width),
      depth: cm(kuehler.depth),
    },
    ram: ram && { height: cm(ram.height), rgb: !!ram.rgb },
    netzteil: netzteil && {
      length: cm(netzteil.length),
      width: cm(netzteil.width),
      height: cm(netzteil.height),
    },
  }
}

/** Grenzen der Regler in cm */
export const LIMITS = {
  length: [17, 36],
  height: [10.5, 15.5],
} as const

/**
 * Übernimmt, was der PC-Planer weiß: Format des Gehäuses, Länge und Verbrauch
 * der Karte, Kühlerhöhe und Zahl der Riegel. Der Rest bleibt beim Standard.
 */
export const rigFromPlan = (plan: {
  caseFormat: string
  boardFormat: string
  coolerHeight: number | null
  gpu: string
  gpuLength: number | null
  gpuWatts: number | null
  ramSticks: string
  /** Höhe und Dicke einer echten Karte in mm, sonst bleibt die Vorlage */
  gpuHeight?: number
  gpuThickness?: number
  /** Ids aus der Teiledatenbank: Gehäuse, Kühler, RAM-Kit, Netzteil */
  caseId?: string
  coolerId?: string
  ramId?: string
  psuId?: string
}): Rig => {
  const base = rigOf({
    case: "atx-mesh",
    cooler: "turm",
    card: "premium-3",
    fans: "premium",
  })
  const format = plan.caseFormat || plan.boardFormat
  const small = format === "matx" || format === "itx"
  const watt = plan.gpuWatts ?? base.card.watt
  const card: CardSpec =
    plan.gpu === "nein"
      ? { ...CARD_PRESETS["budget-2"] }
      : {
          ...base.card,
          length: plan.gpuLength
            ? Math.round(clamp(plan.gpuLength / 10, ...LIMITS.length) * 2) / 2
            : base.card.length,
          watt: clamp(Math.round(watt / 5) * 5, 75, 600),
          style: watt < 230 ? "budget" : "premium",
          fans: plan.gpuLength && plan.gpuLength < 250 ? 2 : 3,
          ...(plan.gpuHeight && {
            height:
              Math.round(clamp(plan.gpuHeight / 10, ...LIMITS.height) * 10) /
              10,
          }),
          ...(plan.gpuThickness && {
            slots: clamp(Math.round((plan.gpuThickness / 20.32) * 2) / 2, 2, 4),
          }),
        }
  const kuehler = KUEHLER.find(({ id }) => id === plan.coolerId)
  const kit = RAM_KITS.find(({ id }) => id === plan.ramId)
  const netzteil = NETZTEILE.find(({ id }) => id === plan.psuId)
  const real = GEHAEUSE.find(({ id }) => id === plan.caseId)
  const rig: Rig = {
    ...base,
    case: small ? "matx-mesh" : "atx-mesh",
    radiator: small ? 24 : 36,
    cooler: plan.coolerHeight && plan.coolerHeight < 90 ? "flach" : "turm",
    card,
    ram: {
      count: (kit?.riegel ?? Number(plan.ramSticks)) === 4 ? 4 : 2,
      rgb: !!kit?.rgb,
    },
    ...(netzteil?.length && {
      psu: clamp(Math.round(netzteil.length / 10), 14, 20),
    }),
    ...((kuehler || kit || netzteil) && {
      teile: { kuehler: kuehler?.id, ram: kit?.id, netzteil: netzteil?.id },
    }),
  }
  if (kuehler?.typ === "aio")
    Object.assign(rig, {
      cooler: "aio",
      radiator: (kuehler.radiator ?? 360) >= 360 ? 36 : 24,
    })
  if (real) {
    rig.real = real.id
    rig.case = kindOf(real)
  }
  return rig
}

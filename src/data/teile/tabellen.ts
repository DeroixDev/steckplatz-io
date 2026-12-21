/**
 * Die Teiledatenbank als einheitliche Tabellen: je Kategorie Spalten und
 * fertig formatierte Zellen. Die Seite /teile/ rendert daraus Tabelle und
 * Karten, die Suche nimmt die Namen.
 */
import { BOARDS } from "./boards"
import { CPUS } from "./cpus"
import { mitMarke, zahl } from "./format"
import { GEHAEUSE } from "./gehaeuse"
import { GPU_CHIPS, GRAFIKKARTEN, shortName } from "./grafikkarten"
import { KUEHLER } from "./kuehler"
import { NETZTEILE } from "./netzteile"
import { RAM_KITS } from "./ram"
import { SSDS } from "./ssds"

export type Spalte = {
  label: string
  /** Rechtsbündig mit Ziffern gleicher Breite */
  zahl?: boolean
  /** Erscheint auf der Karte am Handy */
  karte?: boolean
}

export type Zeile = {
  id: string
  /** Überschrift der Karte, erste Spalte der Tabelle */
  name: string
  /** Zellen ab der zweiten Spalte, "" heißt keine Angabe */
  zellen: string[]
  /** Kleiner Zusatz unter einer Zelle, gleiche Reihenfolge wie zellen */
  hinweise?: (string | undefined)[]
  src: string
}

export type Kategorie = {
  id: string
  titel: string
  beschreibung: string
  /** Kopf der ersten Spalte */
  erste: string
  spalten: Spalte[]
  zeilen: Zeile[]
}

const n = (wert: number | undefined | null) =>
  wert === undefined || wert === null ? "" : zahl(wert)

const format = (board: string) =>
  board === "eatx" ? "E-ATX" : board === "matx" ? "mATX" : board.toUpperCase()

export const TEILE_TABELLEN: Kategorie[] = [
  {
    id: "grafikkarten",
    titel: "Grafikkarten",
    beschreibung: "Partnermodelle mit Herstellermaßen",
    erste: "Modell",
    spalten: [
      { label: "Chip" },
      { label: "Länge mm", zahl: true, karte: true },
      { label: "Höhe mm", zahl: true },
      { label: "Dicke mm", zahl: true, karte: true },
      { label: "Slots", zahl: true },
      { label: "Watt", zahl: true, karte: true },
      { label: "Stecker" },
    ],
    zeilen: GPU_CHIPS.flatMap((chip) =>
      GRAFIKKARTEN.filter((card) => card.chip === chip.id)
        .sort((a, b) => a.length - b.length)
        .map((card) => ({
          id: card.id,
          name: mitMarke(card.brand, shortName(card)),
          zellen: [
            chip.name.replace("GeForce ", ""),
            n(card.length),
            n(card.height),
            n(card.thickness),
            n(card.slots),
            n(card.watt ?? chip.watt),
            card.plug === "12v-2x6"
              ? "12V-2x6"
              : (card.plug?.replace("x8", "x 8-Pin") ?? ""),
          ],
          src: card.src,
        }))
    ),
  },
  {
    id: "gehaeuse",
    titel: "Gehäuse",
    beschreibung: "Grenzen laut Hersteller",
    erste: "Modell",
    spalten: [
      { label: "Boards", karte: true },
      { label: "Grafikkarte bis mm", zahl: true, karte: true },
      { label: "Kühler bis mm", zahl: true, karte: true },
      { label: "Netzteil bis mm", zahl: true },
      { label: "Außenmaße mm", zahl: true },
    ],
    zeilen: GEHAEUSE.map((item) => ({
      id: item.id,
      name: mitMarke(item.brand, item.name),
      zellen: [
        item.boards.map(format).join(", "),
        n(item.gpuMax),
        n(item.coolerMax),
        n(item.psuMax),
        item.size
          ? `${n(item.size.l)} x ${n(item.size.w)} x ${n(item.size.h)}`
          : "",
      ],
      hinweise: [undefined, item.gpuHinweis, item.coolerHinweis],
      src: item.src,
    })),
  },
  {
    id: "kuehler",
    titel: "CPU-Kühler",
    beschreibung: "Maße laut Hersteller",
    erste: "Modell",
    spalten: [
      { label: "Art", karte: true },
      { label: "Höhe mm", zahl: true, karte: true },
      { label: "Radiator mm", zahl: true },
      { label: "RAM-Freiraum mm", zahl: true, karte: true },
      { label: "Sockel" },
    ],
    zeilen: KUEHLER.map((item) => ({
      id: item.id,
      name: mitMarke(item.brand, item.name),
      zellen: [
        item.typ === "aio" ? "Wasser (AIO)" : "Luft",
        n(item.height),
        n(item.radiator),
        n(item.ramFrei),
        item.sockets?.join(", ") ?? "",
      ],
      src: item.src,
    })),
  },
  {
    id: "netzteile",
    titel: "Netzteile",
    beschreibung: "Maße und Anschlüsse laut Hersteller",
    erste: "Modell",
    spalten: [
      { label: "Watt", zahl: true, karte: true },
      { label: "Format", karte: true },
      { label: "Tiefe mm", zahl: true, karte: true },
      { label: "12V-2x6", zahl: true },
      { label: "PCIe 8-Pin", zahl: true },
      { label: "Effizienz" },
    ],
    zeilen: [...NETZTEILE]
      .sort((a, b) => a.watt - b.watt)
      .map((item) => ({
        id: item.id,
        name: mitMarke(item.brand, item.name),
        zellen: [
          n(item.watt),
          item.form ?? "",
          n(item.length),
          n(item.pin12v2x6),
          n(item.pcie8),
          item.effizienz ?? "",
        ],
        src: item.src,
      })),
  },
  {
    id: "prozessoren",
    titel: "Prozessoren",
    beschreibung: "Desktop-Prozessoren laut AMD und Intel",
    erste: "Modell",
    spalten: [
      { label: "Sockel", karte: true },
      { label: "Kerne", zahl: true, karte: true },
      { label: "Threads", zahl: true },
      { label: "Boost GHz", zahl: true },
      { label: "TDP W", zahl: true, karte: true },
      { label: "Max. W", zahl: true },
      { label: "Grafik" },
    ],
    zeilen: CPUS.map((item) => ({
      id: item.id,
      name: item.name,
      zellen: [
        item.sockel,
        `${n(item.kerne)}${item.pKerne ? ` (${item.pKerne}P + ${item.eKerne ?? 0}E)` : ""}`,
        n(item.threads),
        n(item.boostGhz),
        n(item.tdp),
        n(item.maxWatt),
        item.grafik ?? "keine",
      ],
      src: item.src,
    })),
  },
  {
    id: "mainboards",
    titel: "Mainboards",
    beschreibung: "Ausstattung laut Hersteller",
    erste: "Modell",
    spalten: [
      { label: "Sockel", karte: true },
      { label: "Chipsatz" },
      { label: "Format", karte: true },
      { label: "RAM", karte: true },
      { label: "Slots", zahl: true },
      { label: "M.2", zahl: true },
      { label: "SATA", zahl: true },
      { label: "WLAN" },
    ],
    zeilen: BOARDS.map((item) => ({
      id: item.id,
      name: mitMarke(item.brand, item.name),
      zellen: [
        item.sockel,
        item.chipsatz ?? "",
        item.format ? format(item.format) : "",
        item.speicher ?? "",
        n(item.ramSlots),
        n(item.m2),
        n(item.sata),
        item.wlan ? "ja" : "nein",
      ],
      src: item.src,
    })),
  },
  {
    id: "ram",
    titel: "Arbeitsspeicher",
    beschreibung: "RAM-Kits laut Hersteller",
    erste: "Kit",
    spalten: [
      { label: "Typ", karte: true },
      { label: "GB", zahl: true, karte: true },
      { label: "MT/s", zahl: true },
      { label: "CL", zahl: true },
      { label: "Höhe mm", zahl: true, karte: true },
      { label: "RGB" },
    ],
    zeilen: RAM_KITS.map((item) => ({
      id: item.id,
      name: mitMarke(item.brand, item.name),
      zellen: [
        item.typ,
        `${n(item.kitGb)}${item.riegel && item.kitGb ? ` (${item.riegel} x ${item.kitGb / item.riegel})` : ""}`,
        n(item.mts),
        n(item.cl),
        n(item.height),
        item.rgb ? "ja" : "nein",
      ],
      src: item.src,
    })),
  },
  {
    id: "ssds",
    titel: "SSDs",
    beschreibung: "Werte laut Hersteller",
    erste: "Modell",
    spalten: [
      { label: "GB", zahl: true, karte: true },
      { label: "Bauform" },
      { label: "Anschluss", karte: true },
      { label: "Lesen MB/s", zahl: true, karte: true },
      { label: "Schreiben MB/s", zahl: true },
      { label: "TBW", zahl: true },
    ],
    zeilen: SSDS.map((item) => ({
      id: item.id,
      name: mitMarke(item.brand, item.name),
      zellen: [
        n(item.gb),
        item.form ?? "",
        item.anschluss ?? "",
        n(item.lesen),
        n(item.schreiben),
        n(item.tbw),
      ],
      src: item.src,
    })),
  },
  {
    id: "chips",
    titel: "Grafikchips",
    beschreibung: "Referenzwerte von AMD, Intel und Nvidia",
    erste: "Chip",
    spalten: [
      { label: "Shader", zahl: true },
      { label: "Boost GHz", zahl: true },
      { label: "Speicher", karte: true },
      { label: "Bus", zahl: true },
      { label: "Watt", zahl: true, karte: true },
      { label: "Netzteil", zahl: true, karte: true },
      { label: "Stecker" },
    ],
    zeilen: GPU_CHIPS.map((chip) => ({
      id: chip.id,
      name: chip.name,
      zellen: [
        n(chip.shader),
        n(chip.boostGhz),
        chip.vramGb ? `${chip.vramGb} GB ${chip.vramTyp ?? ""}`.trim() : "",
        chip.busBit ? `${chip.busBit} Bit` : "",
        n(chip.watt),
        n(chip.netzteil),
        chip.stecker ?? "",
      ],
      src: chip.src,
    })),
  },
].filter(({ zeilen }) => zeilen.length)

/** Für die Suche: jedes Teil mit Kategorie */
export const TEILE_EINTRAEGE = TEILE_TABELLEN.flatMap(({ id, titel, zeilen }) =>
  zeilen.map((zeile) => ({ ...zeile, kategorie: id, kategorieTitel: titel }))
)

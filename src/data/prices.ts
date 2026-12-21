/**
 * Preisreihen für /preise/. Nur belegte Werte eintragen, jeder Wert nennt seine
 * Quelle mit Datum. Neue Messpunkte hinten an GPU_MEASUREMENTS anhängen, ab
 * Januar 2027 mit mindestens zwei unabhängigen Quellen (siehe README,
 * Abschnitt Preise).
 */
export type PriceSource = {
  title: string
  url: string
  /** Tag, auf den sich die Quelle selbst bezieht, als ISO-Datum */
  date: string
}
export type PriceQuote = { value: number; source: PriceSource }
export type PricePoint = { date: string; quotes: PriceQuote[] }
export type PriceSeries = { name: string; points: PricePoint[] }

/** Ein Messpunkt: Datum der Reihe und je Quelle die Werte der Serien */
type Measurement = {
  date: string
  sources: (PriceSource & { values: Record<string, number> })[]
}

export const GPU_SERIES = ["RTX 5080", "RTX 5070 Ti", "RTX 5070", "RTX 5060"]

const CASEKING = {
  title: "Caseking: Preisentwicklung RTX 5000 und RX 9000",
  url: "https://www.caseking.de/blog/rx-9000-und-rtx-5000-preisentwicklung",
}
/** Günstigstes direkt lieferbares Angebot im Preisvergleich, laut Artikel */
const COMPUTERBASE_PL = {
  title: "ComputerBase: Grafikkarten nach Preis und Leistung",
  url: "https://www.computerbase.de/artikel/grafikkarten/grafikkarten-preis-leistungs-verhaeltnis.87048/",
}

/** Caseking nennt für jeden Messpunkt einen Wert je Serie, in Reihenfolge */
const caseking = (date: string, values: number[]) => ({
  ...CASEKING,
  date,
  values: Object.fromEntries(GPU_SERIES.map((name, i) => [name, values[i]])),
})

export const GPU_MEASUREMENTS: Measurement[] = [
  {
    date: "2026-04-02",
    sources: [caseking("2026-04-02", [1189, 913, 579, 297])],
  },
  {
    date: "2026-05-08",
    sources: [caseking("2026-05-08", [1139, 889, 568, 289])],
  },
  {
    date: "2026-06-11",
    sources: [caseking("2026-06-11", [1169, 889, 569, 290])],
  },
  {
    date: "2026-07-24",
    sources: [caseking("2026-07-24", [1179, 888, 564, 289])],
  },
  {
    date: "2026-08-19",
    sources: [caseking("2026-08-19", [1331, 999, 636, 367])],
  },
  {
    date: "2026-09-13",
    sources: [caseking("2026-09-13", [1389, 1125, 730, 399])],
  },
  {
    date: "2026-12-08",
    sources: [
      caseking("2026-12-08", [1799, 1418.84, 827.36, 499]),
      {
        ...COMPUTERBASE_PL,
        // Marktpreise „Stand 11.12.2026“, drei Tage nach dem Caseking-Wert
        date: "2026-12-11",
        values: {
          "RTX 5080": 1939,
          "RTX 5070 Ti": 1449,
          "RTX 5070": 884,
          "RTX 5060": 500,
        },
      },
    ],
  },
]

/** Niedrigster belegter Preis eines Messpunkts, ihm folgt die Linie */
export const lowest = ({ quotes }: PricePoint) =>
  Math.min(...quotes.map(({ value }) => value))
/** Höchster belegter Preis, gleich dem niedrigsten bei nur einer Quelle */
export const highest = ({ quotes }: PricePoint) =>
  Math.max(...quotes.map(({ value }) => value))

const series: PriceSeries[] = GPU_SERIES.map((name) => ({
  name,
  points: GPU_MEASUREMENTS.map(({ date, sources }) => ({
    date,
    quotes: sources
      .filter(({ values }) => values[name] !== undefined)
      .map(({ values, ...source }) => ({ value: values[name], source })),
  })),
}))

/** Jede Quelle einmal, mit allen Tagen, für die sie Werte liefert */
const sources = [
  ...GPU_MEASUREMENTS.flatMap(({ sources }) => sources)
    .reduce((map, { title, url, date }) => {
      const entry = map.get(url) ?? { title, url, dates: [] as string[] }
      entry.dates.push(date)
      return map.set(url, entry)
    }, new Map<string, { title: string; url: string; dates: string[] }>())
    .values(),
]

export const GPU_PRICES = {
  updated: GPU_MEASUREMENTS[GPU_MEASUREMENTS.length - 1].date,
  sources,
  note: "Günstigstes Modell der jeweiligen Serie, in Euro.",
  series,
}

/**
 * Spannen statt Einzelwerte: günstigstes und teuerstes der neun 32-GB-Kits mit
 * DDR5, die ComputerBase monatlich beobachtet, jeweils am 15. des Monats. Neue
 * Messpunkte nur aus derselben Reihe anhängen.
 */
export const RAM_PRICES = {
  product: "32 GB DDR5 (Kit)",
  updated: "2026-12-15",
  source: {
    title: "ComputerBase: Speicherpreise im Check, Dezember 2026",
    url: "https://www.computerbase.de/news/storage/speicherpreise-im-check-zum-jahresende-gibt-es-neue-hoechststaende.100831/",
  },
  ranges: [
    { label: "September 2025", low: 84, high: 136 },
    { label: "Dezember 2026", low: 519, high: 679 },
  ],
}

export const FORECASTS = [
  {
    who: "TrendForce",
    when: "1. Quartal 2027",
    what: "Vertragspreise für klassischen Arbeitsspeicher steigen noch einmal um 3 bis 8 Prozent.",
    url: "https://www.notebookcheck.com/DDR5-Chippreise-sinken-seit-fuenf-Wochen-in-Folge-doch-die-Hoffnung-auf-eine-Entspannung-bleibt-gering.1474291.0.html",
  },
  {
    who: "TrendForce",
    when: "Ende 2027 bis 2028",
    what: "Die Vertragspreise pendeln sich Ende 2027 ein und sinken 2028.",
    url: "https://www.notebookcheck.net/1470130.html",
  },
  {
    who: "Bernstein",
    when: "2027 und 2028",
    what: "Der Preis pro Gigabyte DRAM steigt 2027 um 43,2 Prozent und fällt 2028 um 52,9 Prozent. Er läge dann noch etwa doppelt so hoch wie vor der Krise.",
    url: "https://www.notebookcheck.net/DRAM-crisis-Analysts-expect-drastic-price-drop-in-2028.1337992.0.html",
  },
  {
    who: "Micron und Dell",
    when: "bis 2029 oder 2030",
    what: "Beide warnen, dass das knappe Angebot so lange anhalten könnte.",
    url: "https://www.notebookcheck.net/1470130.html",
  },
]

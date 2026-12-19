/**
 * Preisreihen für /preise/. Nur belegte Werte eintragen, jede Reihe nennt ihre
 * Quelle. Neue Messpunkte einfach hinten anhängen.
 */
export type PricePoint = { date: string; value: number }
export type PriceSeries = { name: string; points: PricePoint[] }

const days = [
  "2026-04-02",
  "2026-05-08",
  "2026-06-11",
  "2026-07-24",
  "2026-08-19",
  "2026-09-13",
  "2026-12-08",
]
const series = (name: string, values: number[]): PriceSeries => ({
  name,
  points: values.map((value, i) => ({ date: days[i], value })),
})

export const GPU_PRICES = {
  updated: "2026-12-08",
  source: {
    title: "Caseking: Preisentwicklung RTX 5000 und RX 9000",
    url: "https://www.caseking.de/blog/rx-9000-und-rtx-5000-preisentwicklung",
  },
  note: "Günstigstes Modell der jeweiligen Serie bei einem Händler, in Euro.",
  series: [
    series("RTX 5080", [1189, 1139, 1169, 1179, 1331, 1389, 1799]),
    series("RTX 5070 Ti", [913, 889, 889, 888, 999, 1125, 1418.84]),
    series("RTX 5070", [579, 568, 569, 564, 636, 730, 827.36]),
    series("RTX 5060", [297, 289, 290, 289, 367, 399, 499]),
  ],
}

/** Spannen statt Einzelwerte, so wie die Quelle sie nennt */
export const RAM_PRICES = {
  product: "32 GB DDR5-6000 (Kit)",
  updated: "2026-12-02",
  source: {
    title: "drohnen.de: RAM-Preise Dezember 2026",
    url: "https://www.drohnen.de/104981/ram-preise-dezember-2026/",
  },
  ranges: [
    { label: "Sommer 2025", low: 90, high: 100 },
    { label: "Januar 2026", low: 180, high: 240 },
    { label: "April/Mai 2026", low: 350, high: 500 },
    { label: "Dezember 2026", low: 525, high: 620 },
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
    when: "2. Halbjahr 2027",
    what: "Die Preise stabilisieren sich, Rückgänge in allen Produktgruppen folgen ab Anfang 2028.",
    url: "https://www.drohnen.de/104981/ram-preise-dezember-2026/",
  },
  {
    who: "GF Securities",
    when: "bis Anfang 2028",
    what: "Im Basisszenario halbiert sich der Preis pro Gigabyte gegenüber 2027.",
    url: "https://www.drohnen.de/104981/ram-preise-dezember-2026/",
  },
  {
    who: "Micron",
    when: "2028",
    what: "Der Hersteller rechnet damit, dass die Nachfrage auch dann noch über dem Angebot liegt.",
    url: "https://www.drohnen.de/104981/ram-preise-dezember-2026/",
  },
]

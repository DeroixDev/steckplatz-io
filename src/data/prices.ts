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

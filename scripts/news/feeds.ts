/**
 * Quellen der News-Automatik. Weitere Feeds einfach ergänzen, RSS und Atom
 * werden erkannt. Vorher prüfen, ob der Anbieter automatisierten Abruf erlaubt.
 */
export const FEEDS = [
  { name: "ComputerBase", url: "https://www.computerbase.de/rss/news.xml" },
  { name: "Tom's Hardware", url: "https://www.tomshardware.com/feeds/all" },
  {
    name: "NVIDIA Newsroom",
    url: "https://nvidianews.nvidia.com/releases.xml",
  },
]

/** Treffer im Titel zählen doppelt, unter `MIN_SCORE` fliegt eine Meldung raus */
export const KEYWORDS: [pattern: RegExp, weight: number][] = [
  [/\b(preis|preise|price|prices|pricing|teurer|billiger|günstiger)\b/i, 3],
  [/\b(prognose|forecast|outlook|trendforce|knappheit|shortage)\b/i, 3],
  [/\b(geforce|radeon|rtx|rx ?\d{4}|arc b\d+|grafikkarten?|gpus?)\b/i, 2],
  [/\b(ryzen|core ultra|prozessor(en)?|cpus?|am5|am6|lga ?\d{4})\b/i, 2],
  [/\b(ddr5|ddr6|arbeitsspeicher|ram|dram|expo|xmp)\b/i, 2],
  [/\b(ssds?|nvme|nand|festplatten?|hdds?)\b/i, 2],
  [
    /\b(mainboards?|motherboards?|chipsatz|chipset|netzteile?|psus?|pcie)\b/i,
    2,
  ],
  [/\b(treiber|driver|bios|uefi|agesa)\b/i, 1],
  [
    /\b(smartphones?|iphone|galaxy|podcast|streaming|netflix|cookie|tablet)\b/i,
    -4,
  ],
  [/\b(deals?|coupon|rabattcode|gutschein|save \$|% off)\b/i, -4],
]
export const MIN_SCORE = 3

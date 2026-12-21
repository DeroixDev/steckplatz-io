import type { Auswertung, Summen } from "@/lib/statistik-daten"

/**
 * Erfundene Zahlen, damit das Dashboard ohne Sammeldienst etwas zeigt, etwa
 * in der Vorschau. Das Dashboard kennzeichnet sie deutlich als Beispiel.
 * Gleicher Zeitraum ergibt immer dieselben Zahlen.
 */
const zufall = (start: number) => {
  let s = start || 1
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

const iso = (d: Date) => d.toISOString().slice(0, 10)

export const beispielDaten = (von: string, bis: string): Auswertung => {
  const start = new Date(`${von}T12:00:00Z`)
  const tage = Math.round((+new Date(`${bis}T12:00:00Z`) - +start) / 864e5) + 1
  const r = zufall(tage * 7919)
  const verlauf = Array.from({ length: tage }, (_, i) => {
    const tag = new Date(+start + i * 864e5)
    const woche = [0.8, 1, 1, 0.95, 0.9, 1.15, 1.25][tag.getUTCDay()]
    const wachstum = 0.6 + (0.4 * i) / Math.max(tage - 1, 1)
    const besucher = Math.round((60 + r() * 30) * woche * wachstum)
    return {
      tag: iso(tag),
      besucher,
      aufrufe: Math.round(besucher * (2.4 + r() * 0.8)),
      crawler: Math.round(40 + r() * 70),
    }
  })
  const summe = (key: "aufrufe" | "besucher" | "crawler") =>
    verlauf.reduce((n, t) => n + t[key], 0)
  const summen: Summen = {
    aufrufe: summe("aufrufe"),
    besucher: summe("besucher"),
    ereignisse: Math.round(summe("besucher") * 1.3),
    crawler: summe("crawler"),
  }
  const anteil = (wert: number) =>
    Math.max(1, Math.round(summen.besucher * wert))
  const teil = (wert: number) => Math.max(1, Math.round(summen.aufrufe * wert))
  const kurz = (wert: number) => Math.max(1, Math.round(summen.crawler * wert))
  return {
    von,
    bis,
    summen,
    vorher: {
      aufrufe: Math.round(summen.aufrufe * 0.82),
      besucher: Math.round(summen.besucher * 0.86),
      ereignisse: Math.round(summen.ereignisse * 0.7),
      crawler: Math.round(summen.crawler * 1.08),
    },
    verlauf,
    seiten: [
      ["/", 0.18],
      ["/bauanleitung/", 0.14],
      ["/planer/", 0.11],
      ["/3d-pc/", 0.09],
      ["/fehlerfinder/", 0.07],
      ["/fehler/startprobleme/pc-geht-nicht-an/", 0.05],
      ["/fehlercodes/", 0.04],
      ["/kaufen/kaufberatung/grafikkarte-kaufen/", 0.035],
      ["/teile/", 0.03],
      ["/suchbild/", 0.02],
    ].map(([pfad, w]) => ({
      pfad: pfad as string,
      aufrufe: teil(w as number),
      besucher: anteil((w as number) * 0.8),
    })),
    herkunft: [
      ["suche", 0.46],
      ["direkt", 0.27],
      ["ki", 0.12],
      ["sozial", 0.1],
      ["sonstige", 0.05],
    ].map(([art, w]) => ({
      art: art as string,
      besucher: anteil(w as number),
    })),
    quellen: [
      ["google.de", "suche", 0.38],
      ["chatgpt.com", "ki", 0.07],
      ["reddit.com", "sozial", 0.06],
      ["perplexity.ai", "ki", 0.03],
      ["bing.com", "suche", 0.04],
      ["youtube.com", "sozial", 0.03],
      ["duckduckgo.com", "suche", 0.03],
      ["claude.ai", "ki", 0.02],
    ].map(([quelle, art, w]) => ({
      quelle: quelle as string,
      art: art as string,
      besucher: anteil(w as number),
    })),
    geraete: [
      { geraet: "mobil", besucher: anteil(0.58) },
      { geraet: "desktop", besucher: anteil(0.37) },
      { geraet: "tablet", besucher: anteil(0.05) },
    ],
    werkzeuge: [
      ["anleitung-schritt", 0.9, 0.3],
      ["fehlerfinder-start", 0.16, 0.14],
      ["fehlerfinder-ergebnis", 0.11, 0.1],
      ["code", 0.12, 0.08],
      ["planer-teil", 0.2, 0.07],
      ["planer-3d", 0.05, 0.04],
      ["suchbild-start", 0.04, 0.035],
      ["suchbild-fertig", 0.02, 0.018],
      ["broll", 0.03, 0.02],
      ["sandkasten-teilen", 0.01, 0.01],
      ["quiz-fertig", 0.03, 0.025],
    ].map(([name, a, b]) => ({
      name: name as string,
      anzahl: anteil(a as number),
      besucher: anteil(b as number),
    })),
    werte: {
      "anleitung-schritt": Array.from({ length: 12 }, (_, i) => ({
        wert: String(i + 1),
        anzahl: anteil(0.3 * Math.pow(0.86, i)),
      })),
      "fehlerfinder-ergebnis": [
        ["r-boot", 0.03],
        ["r-postcode", 0.025],
        ["r-piep", 0.015],
      ].map(([wert, w]) => ({
        wert: wert as string,
        anzahl: anteil(w as number),
      })),
      code: [
        ["led:dram", 0.03],
        ["code:00", 0.02],
        ["led:vga", 0.015],
        ["piepen:ami/1l3k", 0.01],
      ].map(([wert, w]) => ({
        wert: wert as string,
        anzahl: anteil(w as number),
      })),
      "planer-teil": [
        ["Karte", 0.07],
        ["Gehäuse", 0.04],
        ["Prozessor", 0.035],
        ["Kühler", 0.025],
        ["Netzteil", 0.02],
      ].map(([wert, w]) => ({
        wert: wert as string,
        anzahl: anteil(w as number),
      })),
    },
    suche: [
      ["rtx 5070", 0.03],

      ["netzteil", 0.02],
      ["wärmeleitpaste", 0.018],
      ["kein bild", 0.015],
      ["am5", 0.012],
      ["ram slots", 0.01],
    ].map(([begriff, w]) => ({
      begriff: begriff as string,
      anzahl: anteil(w as number),
    })),
    sucheLeer: [
      ["undervolting", 0.008],
      ["lüfterkurve", 0.006],
      ["mac pro", 0.003],
    ].map(([begriff, w]) => ({
      begriff: begriff as string,
      anzahl: anteil(w as number),
    })),
    crawler: [
      ["Googlebot", 0.3],
      ["GPTBot", 0.17],
      ["Bingbot", 0.12],
      ["ClaudeBot", 0.1],
      ["OAI-SearchBot", 0.08],
      ["PerplexityBot", 0.06],
      ["ChatGPT-User", 0.05],
      ["Claude-SearchBot", 0.04],
      ["Applebot", 0.03],
    ].map(([bot, w], i) => ({
      bot: bot as string,
      abrufe: kurz(w as number),
      zuletzt: Math.round(Date.now() / 1000) - (i + 1) * 3100,
    })),
    crawlerSeiten: [
      ["/robots.txt", 0.12],
      ["/sitemap.xml", 0.08],
      ["/llms.txt", 0.05],
      ["/", 0.04],
      ["/bauanleitung/", 0.03],
      ["/llms-full.txt", 0.025],
    ].map(([pfad, w]) => ({ pfad: pfad as string, abrufe: kurz(w as number) })),
    stand: Math.round(Date.now() / 1000),
  }
}

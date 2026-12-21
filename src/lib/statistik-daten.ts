import { FAULT_TREE } from "@/data/fault-finder"

/** Antwort von /api/z/stats, siehe deploy/statistik/sammler.py */
export type Summen = {
  aufrufe: number
  besucher: number
  ereignisse: number
  crawler: number
}

export type Auswertung = {
  von: string
  bis: string
  summen: Summen
  vorher: Summen
  verlauf: { tag: string; aufrufe: number; besucher: number; crawler: number }[]
  seiten: { pfad: string; aufrufe: number; besucher: number }[]
  herkunft: { art: string; besucher: number }[]
  quellen: { quelle: string; art: string; besucher: number }[]
  geraete: { geraet: string; besucher: number }[]
  werkzeuge: { name: string; anzahl: number; besucher: number }[]
  werte: Record<string, { wert: string; anzahl: number }[]>
  suche: { begriff: string; anzahl: number }[]
  sucheLeer: { begriff: string; anzahl: number }[]
  crawler: { bot: string; abrufe: number; zuletzt: number }[]
  crawlerSeiten: { pfad: string; abrufe: number }[]
  stand: number
}

export const WERKZEUGE: Record<string, string> = {
  "fehlerfinder-start": "Fehlerfinder begonnen",
  "fehlerfinder-ergebnis": "Fehlerfinder mit Ergebnis",
  code: "Code nachgeschlagen",
  "suchbild-start": "Suchbild begonnen",
  "suchbild-fertig": "Suchbild geschafft",
  "planer-teil": "Echtes Teil im Planer gewählt",
  "planer-3d": "Planer im 3D geöffnet",
  "sandkasten-teilen": "Sandkasten-Link geteilt",
  broll: "B-Roll abgespielt",
  "anleitung-schritt": "Schritte in der Bauanleitung",
  "quiz-fertig": "Quiz beendet",
}

export const HERKUNFT: Record<string, string> = {
  direkt: "Direkt oder Lesezeichen",
  suche: "Suchmaschinen",
  ki: "KI-Assistenten",
  sozial: "Soziale Netze und Foren",
  kampagne: "Kampagnen (utm)",
  sonstige: "Andere Seiten",
}

export const GERAETE: Record<string, string> = {
  mobil: "Handy",
  desktop: "Computer",
  tablet: "Tablet",
}

/** Was ein Crawler mit der Seite macht */
export const CRAWLER_ART: Record<
  string,
  "KI-Suche" | "KI-Training" | "Suchmaschine"
> = {
  "OAI-SearchBot": "KI-Suche",
  "ChatGPT-User": "KI-Suche",
  "Claude-SearchBot": "KI-Suche",
  "Claude-User": "KI-Suche",
  "Perplexity-User": "KI-Suche",
  PerplexityBot: "KI-Suche",
  DuckAssistBot: "KI-Suche",
  "MistralAI-User": "KI-Suche",
  GPTBot: "KI-Training",
  ClaudeBot: "KI-Training",
  "Meta-ExternalAgent": "KI-Training",
  CCBot: "KI-Training",
  Bytespider: "KI-Training",
  Amazonbot: "KI-Training",
  Applebot: "Suchmaschine",
  Googlebot: "Suchmaschine",
  Bingbot: "Suchmaschine",
  DuckDuckBot: "Suchmaschine",
  YandexBot: "Suchmaschine",
  Baiduspider: "Suchmaschine",
}

const CODE_ART: Record<string, string> = {
  led: "Debug-LED",
  blinken: "Blinkcode",
  code: "POST-Code",
  piepen: "Piepcode",
}

/** Lesbare Fassung eines gemeldeten Werts */
export const wertText = (name: string, wert: string) => {
  if (name.startsWith("fehlerfinder")) {
    const node = FAULT_TREE[wert]
    if (!node) return wert
    return node.type === "result" ? node.title : node.question
  }
  if (name === "code") {
    const [art, rest] = wert.split(":")
    return `${CODE_ART[art] ?? art}: ${rest ?? ""}`
  }
  if (name === "anleitung-schritt") return `Schritt ${wert}`
  if (name === "suchbild-fertig") return `${wert} selbst gefunden`
  if (name === "broll")
    return wert === "aufnahme" ? "mit Aufnahme" : "nur abgespielt"
  return wert
}

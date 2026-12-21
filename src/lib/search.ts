import { BUILD_STEPS } from "@/data/build-steps"
import { LEDS, POST_CODES } from "@/data/codes"
import { GLOSSARY } from "@/data/glossary"
import { ARTICLES, GUIDE } from "@/data/guide"
import { TEILE_EINTRAEGE } from "@/data/teile/tabellen"

import { getFinishedArticles, getNews, readMarkdown } from "@/lib/content"
import { toPlain } from "@/lib/llms"

export type SearchEntry = {
  href: string
  title: string
  /** Gruppe in der Trefferliste */
  group:
    | "Artikel"
    | "Bauanleitung"
    | "News"
    | "Glossar"
    | "Seiten"
    | "Teile"
    | "Fehlercodes"
  context: string
  keywords?: string
  /** Fließtext, zählt bei Treffern nur halb */
  text?: string
}

/** Fließtext eines Artikels ohne Bausteine, gekürzt */
const bodyText = (href: string) => {
  try {
    const { content } = readMarkdown(href.replace(/^\/|\/$/g, ""))
    return toPlain(content)
      .replace(/[#*_>|`[\]()]/g, " ")
      .replace(/https?:\/\/\S+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 4000)
  } catch {
    return undefined
  }
}

/** Statischer Suchindex, wird beim Build als JSON abgelegt */
export const getSearchIndex = (): SearchEntry[] => {
  const fertig = getFinishedArticles()
  return [
    ...ARTICLES.map(
      ({ href, title, description, category, section, outline }) => ({
        href,
        title,
        group: "Artikel" as const,
        context: `${section.label} · ${category.title}`,
        keywords: `${description} ${outline.join(" ")}`,
        ...(fertig.has(href) && { text: bodyText(href) }),
      })
    ),
    ...BUILD_STEPS.map(({ id, title, legend }, i) => ({
      href: `/bauanleitung/#${id}`,
      title,
      group: "Bauanleitung" as const,
      context: `Schritt ${i + 1}`,
      keywords: legend.join(" "),
    })),
    ...getNews().map(({ href, title, description, tags }) => ({
      href,
      title,
      group: "News" as const,
      context: tags.join(", "),
      keywords: description,
    })),
    ...GLOSSARY.map(({ id, term, definition }) => ({
      href: `/glossar/#${id}`,
      title: term,
      group: "Glossar" as const,
      context: "Begriff",
      keywords: definition,
    })),
    ...GUIDE.map(({ key, title, description }) => ({
      href: `/${key}/`,
      title,
      group: "Seiten" as const,
      context: "Übersicht",
      keywords: description,
    })),
    {
      href: "/bauanleitung/",
      title: "3D-Bauanleitung",
      group: "Seiten",
      context: "Schritt für Schritt",
      keywords: "zusammenbauen anleitung bilder",
    },
    {
      href: "/3d-pc/",
      title: "PC in 3D",
      group: "Seiten",
      context: "Werkzeug",
      keywords: "modell ansehen drehen explosionsansicht bauteile",
    },
    {
      href: "/planer/",
      title: "PC-Planer",
      group: "Seiten",
      context: "Werkzeug",
      keywords:
        "kompatibel kompatibilität netzteil rechner watt konfigurator passt",
    },
    {
      href: "/fehlerfinder/",
      title: "Fehlerfinder",
      group: "Seiten",
      context: "Werkzeug",
      keywords: "diagnose problem kaputt startet nicht",
    },
    {
      href: "/preise/",
      title: "Preisentwicklung",
      group: "Seiten",
      context: "Markt",
      keywords: "prognose ram grafikkarte teuer",
    },
    {
      href: "/quiz/",
      title: "Quiz",
      group: "Seiten",
      context: "Wissen testen",
    },
    {
      href: "/teile/",
      title: "Teiledatenbank",
      group: "Seiten",
      context: "Nachschlagen",
      keywords:
        "maße datenblatt hersteller länge höhe grafikkarte gehäuse kühler",
    },
    {
      href: "/fehlercodes/",
      title: "Debug-LEDs, Q-Codes und Pieptöne",
      group: "Seiten",
      context: "Nachschlagen",
      keywords: "fehlercode postcode q-code led piepen blinken mainboard",
    },
    {
      href: "/suchbild/",
      title: "Finde den Fehler",
      group: "Seiten",
      context: "Werkzeug",
      keywords: "suchbild spiel fehler finden 3d",
    },
    {
      href: "/glossar/",
      title: "Glossar",
      group: "Seiten",
      context: "Nachschlagen",
      keywords: "begriffe erklärt lexikon",
    },
    {
      href: "/ueber/",
      title: "Über diesen Guide",
      group: "Seiten",
      context: "Projekt",
      keywords: "kontakt wer warum",
    },
    {
      href: "/impressum/",
      title: "Impressum",
      group: "Seiten",
      context: "Rechtliches",
      keywords: "kontakt anbieter",
    },
    {
      href: "/datenschutz/",
      title: "Datenschutz",
      group: "Seiten",
      context: "Rechtliches",
      keywords: "daten cookies privatsphäre dsgvo",
    },
    ...TEILE_EINTRAEGE.map(({ id, name, kategorieTitel, zellen }) => ({
      href: `/teile/#${id}`,
      title: name,
      group: "Teile" as const,
      context: kategorieTitel,
      keywords: zellen.filter(Boolean).join(" "),
    })),
    ...LEDS.map(({ id, label, meaning }) => ({
      href: `/fehlercodes/#${id}`,
      title: `Debug-LED ${label}`,
      group: "Fehlercodes" as const,
      context: "Leuchtet beim Start",
      keywords: meaning,
    })),
    ...POST_CODES.map(({ code, area, meaning }) => ({
      href: `/fehlercodes/#${code.toLowerCase()}`,
      title: `Code ${code}`,
      group: "Fehlercodes" as const,
      context: area,
      keywords: `q-code postcode ${meaning}`,
    })),
  ]
}

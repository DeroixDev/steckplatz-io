import { BUILD_STEPS } from "@/data/build-steps"
import { GLOSSARY } from "@/data/glossary"
import { ARTICLES, GUIDE } from "@/data/guide"

import { getNews } from "@/lib/content"

export type SearchEntry = {
  href: string
  title: string
  /** Gruppe in der Trefferliste */
  group: "Artikel" | "Bauanleitung" | "News" | "Glossar" | "Seiten"
  context: string
  keywords?: string
}

/** Statischer Suchindex, wird beim Build als JSON abgelegt */
export const getSearchIndex = (): SearchEntry[] => [
  ...ARTICLES.map(
    ({ href, title, description, category, section, outline }) => ({
      href,
      title,
      group: "Artikel" as const,
      context: `${section.label} · ${category.title}`,
      keywords: `${description} ${outline.join(" ")}`,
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
    title: "Bebilderte Bauanleitung",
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
  { href: "/quiz/", title: "Quiz", group: "Seiten", context: "Wissen testen" },
]

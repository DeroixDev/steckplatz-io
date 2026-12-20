import type { FooterLink, FooterLinkSection } from "@/lib/types"

import type {
  NavFeatured,
  NavGroup,
  NavLink,
  NavSectionDetail,
  NavSectionKey,
  NavSections,
} from "@/components/Nav/types"

import { categoryHref, getSection, GUIDE, type SectionKey } from "@/data/guide"
import { NEWS_TOPICS } from "@/data/news"

/** So viele Artikel zeigt das Menü je Kategorie, der Rest steht auf der Übersicht */
const MENU_ITEMS = 5

const FEATURED: Record<SectionKey, NavFeatured> = {
  grundlagen: {
    eyebrow: "Zum Anfassen",
    label: "PC in 3D",
    description:
      "Der Sandkasten: Teile nach Maß, Riser, Kabel, Licht und Passprüfung.",
    href: "/3d-pc/",
  },
  kaufen: {
    eyebrow: "Vor dem Bestellen",
    label: "PC-Planer",
    description: "Prüf, ob deine Teile zusammenpassen und das Netzteil reicht.",
    href: "/planer/",
  },
  bauen: {
    eyebrow: "Schritt für Schritt",
    label: "3D-Bauanleitung",
    description: "Jeder Handgriff aus dem passenden Blickwinkel.",
    href: "/bauanleitung/",
  },
  fehler: {
    eyebrow: "Interaktiv",
    label: "Fehlerfinder",
    description: "Ein paar Fragen, dann weißt du, wo du ansetzen musst.",
    href: "/fehlerfinder/",
  },
}

const guideNav = (key: SectionKey): NavSectionDetail => {
  const section = getSection(key)!
  return {
    label: section.label,
    hub: {
      label: section.title,
      description: section.description,
      href: `/${key}/`,
    },
    featured: FEATURED[key],
    groups: section.categories.slice(0, 4).map((category): NavGroup => ({
      id: `${key}/${category.slug}`,
      label: category.title,
      href: categoryHref(key, category.slug),
      items: category.articles.slice(0, MENU_ITEMS).map(({ slug, title }) => ({
        label: title,
        href: `${categoryHref(key, category.slug)}${slug}/`,
      })),
    })),
  }
}

export const NAVIGATION: NavSections = {
  grundlagen: guideNav("grundlagen"),
  kaufen: guideNav("kaufen"),
  bauen: guideNav("bauen"),
  fehler: guideNav("fehler"),
  news: {
    label: "News",
    hub: {
      label: "Hardware-News",
      description:
        "Neue Teile, Preise und Prognosen, eingeordnet statt nur gemeldet.",
      href: "/news/",
    },
    groups: [
      {
        id: "news/themen",
        label: "Themen",
        items: NEWS_TOPICS.map(({ label, slug }) => ({
          label,
          href: `/news/#${slug}`,
        })),
      },
      {
        id: "news/preise",
        label: "Markt",
        href: "/preise/",
        items: [
          { label: "Preisentwicklung", href: "/preise/" },
          { label: "Grafikkarten", href: "/preise/#grafikkarten" },
          { label: "Arbeitsspeicher", href: "/preise/#arbeitsspeicher" },
          { label: "Prognosen", href: "/preise/#prognosen" },
        ],
      },
      {
        id: "news/abo",
        label: "Abonnieren",
        items: [{ label: "RSS-Feed", href: "/news/feed.xml" }],
      },
    ],
  },
  nachschlagen: {
    label: "Nachschlagen",
    hub: {
      label: "Alle Artikel",
      description: "Der gesamte Guide als Liste, filterbar nach Niveau.",
      href: "/artikel/",
    },
    groups: [
      {
        id: "nachschlagen/wissen",
        label: "Wissen",
        items: [
          { label: "Glossar", href: "/glossar/" },
          { label: "Quiz", href: "/quiz/" },
          { label: "Alle Artikel", href: "/artikel/" },
        ],
      },
      {
        id: "nachschlagen/werkzeuge",
        label: "Werkzeuge",
        items: [
          { label: "PC in 3D", href: "/3d-pc/" },
          { label: "PC-Planer", href: "/planer/" },
          { label: "Fehlerfinder", href: "/fehlerfinder/" },
          { label: "LED- und Piepcodes", href: "/fehlercodes/" },
          { label: "Finde den Fehler", href: "/suchbild/" },
          { label: "Teiledatenbank", href: "/teile/" },
          { label: "3D-Bauanleitung", href: "/bauanleitung/" },
          { label: "Preisentwicklung", href: "/preise/" },
        ],
      },
      {
        id: "nachschlagen/projekt",
        label: "Projekt",
        items: [{ label: "Über diesen Guide", href: "/ueber/" }],
      },
    ],
  },
}

const ROOTS: Record<string, NavSectionKey> = {
  ...Object.fromEntries(GUIDE.map(({ key }) => [key, key])),
  "3d-pc": "grundlagen",
  planer: "kaufen",
  fehlerfinder: "fehler",
  fehlercodes: "fehler",
  suchbild: "bauen",
  teile: "nachschlagen",
  bauanleitung: "bauen",
  news: "news",
  preise: "news",
  artikel: "nachschlagen",
  glossar: "nachschlagen",
  quiz: "nachschlagen",
  ueber: "nachschlagen",
}

/** Menüpunkt, zu dem eine Seite gehört */
export const getNavSectionForPath = (path: string): NavSectionKey | null =>
  ROOTS[path.split("/")[1]] ?? null

export const getNavSectionLinks = (section: NavSectionDetail): NavLink[] => [
  section.hub,
  ...(section.featured ? [section.featured] : []),
  ...section.groups.flatMap((group) => [
    ...(group.href ? [{ label: group.label, href: group.href }] : []),
    ...group.items,
  ]),
]

export const FOOTER_SECTIONS: FooterLinkSection[] = [
  ...GUIDE.map(({ key, label, categories }) => ({
    title: label,
    links: [
      { href: `/${key}/`, text: "Übersicht" },
      ...categories.map(({ slug, title }) => ({
        href: categoryHref(key, slug),
        text: title,
      })),
    ],
  })),
  {
    title: "News",
    links: [
      { href: "/news/", text: "Alle News" },
      { href: "/preise/", text: "Preisentwicklung" },
      { href: "/news/feed.xml", text: "RSS-Feed" },
    ],
  },
  {
    title: "Nachschlagen",
    links: [
      { href: "/3d-pc/", text: "PC in 3D" },
      { href: "/planer/", text: "PC-Planer" },
      { href: "/bauanleitung/", text: "Bauanleitung" },
      { href: "/fehlerfinder/", text: "Fehlerfinder" },
      { href: "/fehlercodes/", text: "LED- und Piepcodes" },
      { href: "/suchbild/", text: "Finde den Fehler" },
      { href: "/teile/", text: "Teiledatenbank" },
      { href: "/glossar/", text: "Glossar" },
      { href: "/quiz/", text: "Quiz" },
      { href: "/artikel/", text: "Alle Artikel" },
    ],
  },
]

export const FOOTER_LEGAL: FooterLink[] = [
  { href: "/ueber/", text: "Über diesen Guide" },
  { href: "/impressum/", text: "Impressum" },
  { href: "/datenschutz/", text: "Datenschutz" },
]

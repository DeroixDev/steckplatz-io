import { SITE_CLAIM, SITE_TITLE, SITE_URL } from "@/lib/constants"

import { getBreadcrumbTrail } from "./breadcrumbs"
import { getFullUrl } from "./url"

/**
 * Bausteine für schema.org. Suchmaschinen und KI-Suchen lesen daraus, wer die
 * Seite betreibt, worum es geht und wie die Seiten zusammenhängen. Es wird nur
 * ausgezeichnet, was auch sichtbar auf der Seite steht.
 */

const ORG_ID = `${SITE_URL.replace(/\/$/, "")}/#organisation`
const SITE_ID = `${SITE_URL.replace(/\/$/, "")}/#website`

export const organisation = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_TITLE,
  url: getFullUrl("/"),
  logo: getFullUrl("/icon.svg"),
}

/** Einmal auf der Startseite: die Website mit ihrer Suche */
export const siteSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    organisation,
    {
      "@type": "WebSite",
      "@id": SITE_ID,
      name: SITE_TITLE,
      description: SITE_CLAIM,
      url: getFullUrl("/"),
      inLanguage: "de-DE",
      publisher: { "@id": ORG_ID },
    },
  ],
})

export const breadcrumbSchema = (path: string, current?: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Start", item: getFullUrl("/") },
    ...getBreadcrumbTrail(path, current).map(({ href, label }, i) => ({
      "@type": "ListItem",
      position: i + 2,
      name: label,
      item: getFullUrl(href),
    })),
  ],
})

type Page = {
  path: string
  title: string
  description: string
  /** Art der Seite, Standard WebPage */
  type?: string
  extra?: Record<string, unknown>
}

/** Seite mit Brotkrumen, für Werkzeuge und Übersichten */
export const pageSchema = ({
  path,
  title,
  description,
  type = "WebPage",
  extra,
}: Page) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": type,
      "@id": `${getFullUrl(path)}#seite`,
      url: getFullUrl(path),
      name: title,
      description,
      inLanguage: "de-DE",
      isPartOf: { "@id": SITE_ID },
      publisher: { "@id": ORG_ID },
      ...extra,
    },
    breadcrumbSchema(path, title),
  ],
})

/** Artikel mit Datum, damit Suchen wissen, wie aktuell er ist */
export const articleSchema = ({
  path,
  title,
  description,
  published,
  modified,
  sections = [],
  citations = [],
  news = false,
}: {
  path: string
  title: string
  description: string
  published?: string
  modified?: string
  sections?: string[]
  citations?: { title: string; url: string }[]
  news?: boolean
}) =>
  pageSchema({
    path,
    title,
    description,
    type: news ? "NewsArticle" : "TechArticle",
    extra: {
      headline: title,
      ...(published && { datePublished: published }),
      ...((modified ?? published) && { dateModified: modified ?? published }),
      author: { "@id": ORG_ID },
      mainEntityOfPage: getFullUrl(path),
      image: getFullUrl("/og.png"),
      ...(sections.length && { articleSection: sections }),
      ...(citations.length && {
        citation: citations.map(({ title: name, url }) => ({
          "@type": "CreativeWork",
          name,
          url,
        })),
      }),
    },
  })

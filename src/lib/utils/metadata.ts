import type { Metadata } from "next"

import { SITE_CLAIM, SITE_TITLE, SITE_URL } from "@/lib/constants"

import { getFullUrl } from "./url"

/**
 * Die Fassung auf GitHub Pages ist eine Vorschau mit unfertigen Rechtstexten.
 * Suchmaschinen sollen sie nicht aufnehmen, erst die eigene Domain.
 */
const TESTADRESSE = /\.github\.io(\/|$)/.test(SITE_URL)

type MetadataInput = {
  /** Pfad der Seite, z. B. "/bauen/" */
  path: string
  title: string
  description: string
  noIndex?: boolean
  published?: string
  /** Letzte inhaltliche Änderung, fehlt sie, gilt published */
  modified?: string
}

export const getMetadata = ({
  path,
  title,
  description,
  noIndex,
  published,
  modified,
}: MetadataInput): Metadata => {
  const fullTitle =
    path === "/" ? `${SITE_TITLE}: ${SITE_CLAIM}` : `${title} | ${SITE_TITLE}`
  const url = getFullUrl(path)

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    formatDetection: { telephone: false },
    alternates: {
      canonical: url,
      types: { "application/rss+xml": getFullUrl("/news/feed.xml") },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      locale: "de_DE",
      siteName: SITE_TITLE,
      images: [getFullUrl("/og.png")],
      ...(published
        ? {
            type: "article",
            publishedTime: published,
            modifiedTime: modified ?? published,
          }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    ...((noIndex || TESTADRESSE) && { robots: { index: false, follow: true } }),
  }
}

import type { Metadata } from "next"

import { SITE_CLAIM, SITE_TITLE, SITE_URL } from "@/lib/constants"

import { getFullUrl } from "./url"

type MetadataInput = {
  /** Pfad der Seite, z. B. "/bauen/" */
  path: string
  title: string
  description: string
  noIndex?: boolean
  published?: string
}

export const getMetadata = ({
  path,
  title,
  description,
  noIndex,
  published,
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
        ? { type: "article", publishedTime: published }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
    ...(noIndex && { robots: { index: false, follow: true } }),
  }
}

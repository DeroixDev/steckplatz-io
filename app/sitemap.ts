import type { MetadataRoute } from "next"

import { getFullUrl } from "@/lib/utils/url"

import { categoryHref, GUIDE } from "@/data/guide"

import { getFinishedArticles, getNews, readMarkdown } from "@/lib/content"

export const dynamic = "force-static"

/** Stand des Builds, für Werkzeug- und Übersichtsseiten ohne eigenes Datum */
const BUILD = new Date().toISOString().slice(0, 10)

/** Gerüste ohne Text bleiben draußen, bis sie fertig sind */
const sitemap = (): MetadataRoute.Sitemap => [
  ...[
    "/",
    "/bauanleitung/",
    "/3d-pc/",
    "/planer/",
    "/fehlerfinder/",
    "/fehlercodes/",
    "/suchbild/",
    "/teile/",
    "/preise/",
    "/news/",
    "/glossar/",
    "/quiz/",
    "/artikel/",
    "/ueber/",
  ].map((path) => ({ url: getFullUrl(path), lastModified: BUILD })),
  ...GUIDE.flatMap(({ key, categories }) => [
    { url: getFullUrl(`/${key}/`), lastModified: BUILD },
    ...categories.map(({ slug }) => ({
      url: getFullUrl(categoryHref(key, slug)),
      lastModified: BUILD,
    })),
  ]),
  ...[...getFinishedArticles()].map((href) => {
    const { frontmatter } = readMarkdown(href.replace(/^\/|\/$/g, ""))
    const changed = frontmatter.updated ?? frontmatter.published
    return { url: getFullUrl(href), lastModified: changed ?? BUILD }
  }),
  ...getNews().map(({ href, published }) => ({
    url: getFullUrl(href),
    lastModified: published,
  })),
]

export default sitemap

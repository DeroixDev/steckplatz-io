import type { MetadataRoute } from "next"

import { getFullUrl } from "@/lib/utils/url"

import { categoryHref, GUIDE } from "@/data/guide"

import { getFinishedArticles, getNews } from "@/lib/content"

export const dynamic = "force-static"

/** Gerüste ohne Text bleiben draußen, bis sie fertig sind */
const sitemap = (): MetadataRoute.Sitemap => [
  ...[
    "/",
    "/bauanleitung/",
    "/3d-pc/",
    "/planer/",
    "/fehlerfinder/",
    "/preise/",
    "/news/",
    "/glossar/",
    "/quiz/",
    "/artikel/",
    "/ueber/",
  ].map((path) => ({ url: getFullUrl(path) })),
  ...GUIDE.flatMap(({ key, categories }) => [
    { url: getFullUrl(`/${key}/`) },
    ...categories.map(({ slug }) => ({
      url: getFullUrl(categoryHref(key, slug)),
    })),
  ]),
  ...[...getFinishedArticles()].map((href) => ({ url: getFullUrl(href) })),
  ...getNews().map(({ href, published }) => ({
    url: getFullUrl(href),
    lastModified: published,
  })),
]

export default sitemap

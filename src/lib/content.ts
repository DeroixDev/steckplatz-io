import fs from "fs"
import path from "path"

import matter from "gray-matter"
import readingTime from "reading-time"

import type { Frontmatter, NewsItem } from "@/lib/types"

import { toIsoDate } from "@/lib/utils/date"

import { ARTICLES } from "@/data/guide"

import { CONTENT_DIR } from "@/lib/constants"

const ROOT = path.join(process.cwd(), CONTENT_DIR)

export const getMarkdownSlugs = (dir = ""): string[] =>
  fs
    .readdirSync(path.join(ROOT, dir), { withFileTypes: true })
    .flatMap((entry) => {
      const child = path.posix.join(dir, entry.name)
      if (entry.isDirectory()) return getMarkdownSlugs(child)
      return entry.name === "index.md" ? [dir] : []
    })

export const readMarkdown = (slug: string) => {
  const file = path.join(ROOT, slug, "index.md")
  const source = fs.readFileSync(file, "utf-8")
  const { data, content } = matter(source)
  const published = toIsoDate(data.published)
  const updated = toIsoDate(data.updated)
  const frontmatter = {
    ...data,
    published,
    // Geändert kann ein Artikel erst nach seiner ersten Fassung sein
    updated: published && updated && updated < published ? published : updated,
    pruefen_bis: toIsoDate(data.pruefen_bis),
  } as Frontmatter
  return {
    source,
    content,
    frontmatter,
    minutes: Math.max(1, Math.round(readingTime(content).minutes)),
  }
}

export const hasMarkdown = (slug: string) =>
  fs.existsSync(path.join(ROOT, slug, "index.md"))

const trim = (href: string) => href.replace(/^\/|\/$/g, "")

/** Adressen aller Artikel, die fertig geschrieben sind */
export const getFinishedArticles = (): Set<string> =>
  new Set(
    ARTICLES.filter(
      ({ href }) =>
        hasMarkdown(trim(href)) &&
        !readMarkdown(trim(href)).frontmatter.incomplete
    ).map(({ href }) => href)
  )

/** Alle News, neueste zuerst */
export const getNews = (): NewsItem[] => {
  if (!fs.existsSync(path.join(ROOT, "news"))) return []
  return getMarkdownSlugs("news")
    .map((slug) => {
      const { frontmatter, minutes } = readMarkdown(slug)
      return {
        href: `/${slug}/`,
        title: frontmatter.title,
        description: frontmatter.description,
        published: frontmatter.published ?? "1970-01-01",
        tags: frontmatter.tags ?? [],
        scene: frontmatter.scene ?? "news",
        auto: !!frontmatter.auto,
        timeToRead: minutes,
      }
    })
    .sort(
      (a, b) =>
        b.published.localeCompare(a.published) || a.title.localeCompare(b.title)
    )
}

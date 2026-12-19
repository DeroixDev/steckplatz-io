"use client"

import { useState } from "react"

import { Button } from "@/components/ui/buttons/Button"
import Input from "@/components/ui/input"
import TagFilter from "@/components/ui/tag-filter"

import { ARTICLES, GUIDE, LEVEL_LABEL } from "@/data/guide"

import ArticleRow from "./ArticleRow"

const count = (pick: (article: (typeof ARTICLES)[number]) => string) =>
  ARTICLES.reduce<Map<string, number>>(
    (map, article) => map.set(pick(article), (map.get(pick(article)) ?? 0) + 1),
    new Map()
  )

const sections = [...count(({ section }) => section.label)]
const levels = [...count(({ level }) => LEVEL_LABEL[level])]

/** Alle Artikel, filterbar nach Bereich, Niveau und Text */
const ArticleList = ({ finished }: { finished: string[] }) => {
  const [section, setSection] = useState<string[]>([])
  const [level, setLevel] = useState<string[]>([])
  const [query, setQuery] = useState("")
  const needle = query.trim().toLowerCase()

  const visible = ARTICLES.filter(
    (article) =>
      (!section.length || section.includes(article.section.label)) &&
      (!level.length || level.includes(LEVEL_LABEL[article.level])) &&
      `${article.title} ${article.description}`.toLowerCase().includes(needle)
  )

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Titel oder Stichwort"
          aria-label="Artikel durchsuchen"
          className="w-full max-w-md"
        />
        <TagFilter tags={sections} value={section} onChange={setSection} />
        <TagFilter tags={levels} value={level} onChange={setLevel} />
        <p role="status" className="text-sm text-body-medium">
          {visible.length} von {ARTICLES.length} Artikeln
        </p>
      </div>

      {GUIDE.map(({ key, title }) => {
        const items = visible.filter((article) => article.section.key === key)
        if (!items.length) return null
        return (
          <section key={key} className="space-y-4">
            <h2>{title}</h2>
            <ul className="m-0 list-none overflow-hidden rounded-base border bg-background">
              {items.map((article) => (
                <ArticleRow
                  key={article.href}
                  article={article}
                  context={article.category.title}
                  isFinished={finished.includes(article.href)}
                />
              ))}
            </ul>
          </section>
        )
      })}

      {!visible.length && (
        <div className="space-y-4 rounded-2xl bg-background-highlight p-8 text-center">
          <p>Dazu passt kein Artikel.</p>
          <Button
            variant="outline"
            onClick={() => {
              setSection([])
              setLevel([])
              setQuery("")
            }}
          >
            Filter zurücksetzen
          </Button>
        </div>
      )}
    </div>
  )
}

export default ArticleList

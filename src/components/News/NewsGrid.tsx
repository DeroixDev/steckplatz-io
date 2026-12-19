"use client"

import { useEffect, useMemo, useState } from "react"

import type { NewsItem } from "@/lib/types"

import { Button } from "@/components/ui/buttons/Button"
import { Grid } from "@/components/ui/grid"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import TagFilter from "@/components/ui/tag-filter"

import { getTagCounts } from "@/lib/utils/tags"

import { NEWS_TOPICS } from "@/data/news"

import NewsCard from "./NewsCard"

const INITIAL = 12
const STEP = 6

/** Filterbares Raster. Der Hash (`/news/#grafikkarten`) wählt ein Thema vor. */
const NewsGrid = ({ items }: { items: NewsItem[] }) => {
  const tags = useMemo(() => getTagCounts(items, (item) => item.tags), [items])
  const [selected, setSelected] = useState<string[]>([])
  const [order, setOrder] = useState<"neu" | "alt">("neu")
  const [shown, setShown] = useState(INITIAL)

  useEffect(() => {
    const applyHash = () => {
      const slug = window.location.hash.slice(1)
      const topic = NEWS_TOPICS.find((entry) => entry.slug === slug)
      if (topic) setSelected([topic.label])
    }
    applyHash()
    window.addEventListener("hashchange", applyHash)
    return () => window.removeEventListener("hashchange", applyHash)
  }, [])

  const filtered = items.filter(
    (item) =>
      !selected.length || selected.some((tag) => item.tags.includes(tag))
  )
  const sorted = order === "neu" ? filtered : [...filtered].reverse()

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
        <TagFilter
          tags={tags}
          value={selected}
          onChange={(next) => {
            setSelected(next)
            setShown(INITIAL)
          }}
          className="md:flex-1"
        />
        <Select
          value={order}
          onValueChange={(value) => setOrder(value as "neu" | "alt")}
        >
          <SelectTrigger
            className="w-full sm:w-44 md:shrink-0"
            aria-label="Sortierung"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="neu">Neueste zuerst</SelectItem>
            <SelectItem value="alt">Älteste zuerst</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {sorted.length ? (
        <Grid columns={3}>
          {sorted.slice(0, shown).map((item) => (
            <NewsCard key={item.href} item={item} />
          ))}
        </Grid>
      ) : (
        <div className="space-y-4 rounded-2xl bg-background-highlight p-8 text-center">
          <p>Zu diesem Thema gibt es noch keine Meldung.</p>
          <Button variant="outline" onClick={() => setSelected([])}>
            Alle News zeigen
          </Button>
        </div>
      )}

      {sorted.length > shown && (
        <Button
          variant="outline"
          className="mx-auto"
          onClick={() => setShown(shown + STEP)}
        >
          Mehr anzeigen ({sorted.length - shown})
        </Button>
      )}
    </div>
  )
}

export default NewsGrid

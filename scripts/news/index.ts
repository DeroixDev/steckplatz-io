/**
 * News-Automatik: Feeds holen, Relevantes auswählen, mit Claude eine eigene
 * Zusammenfassung schreiben und als Markdown ablegen.
 *
 *   ANTHROPIC_API_KEY=... pnpm news
 *   pnpm news --auswahl     zeigt nur, welche Meldungen infrage kämen
 *
 * Läuft täglich über .github/workflows/news.yml und öffnet dort einen Pull
 * Request. Veröffentlicht wird erst, wenn du ihn übernimmst.
 */
import fs from "fs"
import path from "path"

import { getNews } from "../../src/lib/content"
import { slugify } from "../../src/lib/utils/string"

import { FEEDS, KEYWORDS, MIN_SCORE } from "./feeds"
import { type FeedItem, parseFeed } from "./parse"
import { askClaude, buildPrompt, readDrafts, toMarkdown } from "./write"

const SEEN_FILE = path.join(process.cwd(), "scripts/news/gesehen.json")
// Etwas mehr als ein Tag: verspätete Läufe verlieren nichts, offene Pull Requests doppeln sich nicht
const MAX_AGE_HOURS = 26
const MAX_CANDIDATES = 30
const MAX_ARTICLES = Number(process.env.NEWS_MAX ?? 2)
const KEEP_SEEN = 800

export const score = ({ title, summary }: FeedItem) =>
  KEYWORDS.reduce(
    (sum, [pattern, weight]) =>
      sum +
      (pattern.test(title) ? weight * 2 : 0) +
      (pattern.test(summary) ? weight : 0),
    0
  )

const loadFeeds = async (): Promise<FeedItem[]> => {
  const results = await Promise.allSettled(
    FEEDS.map(async ({ name, url }) => {
      const response = await fetch(url, {
        headers: { "user-agent": "pc-guide-news/1.0 (+RSS)" },
        signal: AbortSignal.timeout(20_000),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const items = parseFeed(await response.text(), name)
      if (!items.length) throw new Error("keine Einträge erkannt")
      return items
    })
  )
  results.forEach((result, i) => {
    if (result.status === "rejected")
      console.warn(`Feed ausgefallen: ${FEEDS[i].name} (${result.reason})`)
  })
  // Ein einzelner Ausfall ist verkraftbar, ein Totalausfall muss auffallen
  if (results.every(({ status }) => status === "rejected"))
    throw new Error("Kein einziger Feed erreichbar")
  return results.flatMap((result) =>
    result.status === "fulfilled" ? result.value : []
  )
}

const main = async () => {
  const seen: string[] = fs.existsSync(SEEN_FILE)
    ? JSON.parse(fs.readFileSync(SEEN_FILE, "utf-8"))
    : []
  const oldest = Date.now() - MAX_AGE_HOURS * 3_600_000

  const candidates = (await loadFeeds())
    .filter(
      ({ url, date }) =>
        !seen.includes(url) && new Date(date).getTime() > oldest
    )
    .map((item) => ({ item, rank: score(item) }))
    .filter(({ rank }) => rank >= MIN_SCORE)
    .sort((a, b) => b.rank - a.rank)
    .slice(0, MAX_CANDIDATES)

  console.log(`${candidates.length} passende Meldungen`)
  if (process.argv.includes("--auswahl")) {
    for (const { item, rank } of candidates)
      console.log(`${String(rank).padStart(3)}  ${item.source}: ${item.title}`)
    return
  }
  if (!candidates.length) return
  if (!process.env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY fehlt")

  const items = candidates.map(({ item }) => item)
  const recent = getNews()
    .slice(0, 20)
    .map(({ title }) => title)
  const drafts = readDrafts(
    await askClaude(buildPrompt(items, recent, MAX_ARTICLES)),
    items
  ).slice(0, MAX_ARTICLES)

  const today = new Date().toISOString().slice(0, 10)
  for (const draft of drafts) {
    const dir = path.join(
      process.cwd(),
      "public/content/news",
      `${today}-${slugify(draft.title).slice(0, 70)}`
    )
    if (fs.existsSync(dir)) continue
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(
      path.join(dir, "index.md"),
      toMarkdown(draft, items, today)
    )
    console.log(`Geschrieben: ${draft.title}`)
  }

  fs.writeFileSync(
    SEEN_FILE,
    JSON.stringify(
      [...items.map(({ url }) => url), ...seen].slice(0, KEEP_SEEN),
      null,
      1
    ) + "\n"
  )
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

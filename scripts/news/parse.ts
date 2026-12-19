export type FeedItem = {
  title: string
  url: string
  summary: string
  /** ISO-Datum */
  date: string
  source: string
}

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
}

const decode = (text: string) =>
  text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16))
    )
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(
      /&([a-z]+);/gi,
      (match, name) => ENTITIES[name.toLowerCase()] ?? match
    )

// Zweimal dekodieren: Viele Feeds liefern HTML, das im XML noch einmal maskiert ist
const plain = (text: string) =>
  decode(decode(text).replace(/<[^>]+>/g, " "))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()

const tag = (xml: string, ...names: string[]) => {
  for (const name of names) {
    const match = xml.match(
      new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i")
    )
    if (match) return match[1]
  }
  return ""
}

const linkOf = (xml: string) => {
  const atom =
    xml.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/i) ??
    xml.match(/<link(?![^>]*rel="(?!alternate))[^>]*href="([^"]+)"/i)
  return plain(atom ? atom[1] : tag(xml, "link"))
}

/** Liest RSS 2.0 und Atom. Einträge ohne Titel, Link oder Datum entfallen. */
export const parseFeed = (xml: string, source: string): FeedItem[] =>
  [...xml.matchAll(/<(item|entry)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)].flatMap(
    ([, , body]) => {
      const url = linkOf(body)
      const title = plain(tag(body, "title"))
      const date = new Date(
        plain(tag(body, "pubDate", "published", "updated", "dc:date"))
      )
      if (!title || !/^https?:\/\//.test(url) || Number.isNaN(date.getTime()))
        return []
      return [
        {
          title,
          url,
          summary: plain(tag(body, "description", "summary", "content")).slice(
            0,
            700
          ),
          date: date.toISOString(),
          source,
        },
      ]
    }
  )

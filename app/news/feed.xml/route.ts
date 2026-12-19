import { getFullUrl } from "@/lib/utils/url"

import { SITE_TITLE } from "@/lib/constants"

import { getNews } from "@/lib/content"

export const dynamic = "force-static"

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
}
const escapeXml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ESCAPES[char])

export const GET = () => {
  const items = getNews()
    .map(
      ({ href, title, description, published, tags }) => `    <item>
      <title>${escapeXml(title)}</title>
      <link>${getFullUrl(href)}</link>
      <guid isPermaLink="true">${getFullUrl(href)}</guid>
      <pubDate>${new Date(published).toUTCString()}</pubDate>
      <description>${escapeXml(description)}</description>
${tags.map((tag) => `      <category>${escapeXml(tag)}</category>`).join("\n")}
    </item>`
    )
    .join("\n")

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_TITLE}: Hardware-News</title>
    <link>${getFullUrl("/news/")}</link>
    <atom:link href="${getFullUrl("/news/feed.xml")}" rel="self" type="application/rss+xml"/>
    <description>Neue PC-Hardware, Preisentwicklung und Prognosen.</description>
    <language>de</language>
${items}
  </channel>
</rss>
`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } }
  )
}

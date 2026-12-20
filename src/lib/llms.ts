import { getFullUrl } from "@/lib/utils/url"

import { GLOSSARY } from "@/data/glossary"
import { ARTICLES, GUIDE } from "@/data/guide"

import { SITE_CLAIM, SITE_TITLE } from "@/lib/constants"

import { getFinishedArticles, getNews, readMarkdown } from "@/lib/content"

/**
 * llms.txt nach dem Vorschlag von llmstxt.org: eine kurze Karte der Seite in
 * Markdown, plus eine lange Fassung mit allen Artikeln als reiner Text. Beides
 * kostet nichts und hilft Programmen, die Seite ohne JavaScript zu lesen.
 */

const TEXT_PROPS = ["question", "title", "text", "caption", "note", "alt"]

/** Liest `name="…"` und `name={…}` aus einem Bausteinaufruf */
const readProps = (attrs: string) => {
  const props: Record<string, unknown> = {}
  let i = 0
  while (i < attrs.length) {
    const m = /(\w+)=(["{])/.exec(attrs.slice(i))
    if (!m) break
    const start = i + m.index + m[0].length
    if (m[2] === '"') {
      const end = attrs.indexOf('"', start)
      props[m[1]] = attrs.slice(start, end)
      i = end + 1
      continue
    }
    let depth = 1
    let j = start
    let quoted = false
    for (; j < attrs.length && depth; j++) {
      const c = attrs[j]
      if (c === "\\") j++
      else if (c === '"') quoted = !quoted
      else if (!quoted && c === "{") depth++
      else if (!quoted && c === "}") depth--
    }
    try {
      props[m[1]] = JSON.parse(attrs.slice(start, j - 1))
    } catch {
      props[m[1]] = undefined
    }
    i = j
  }
  return props
}

const cell = (value: unknown) =>
  Array.isArray(value)
    ? value.map(String).join("; ")
    : typeof value === "string" && /^\/[\w/-]*\/$/.test(value)
      ? getFullUrl(value)
      : String(value)

const line = (row: unknown): string =>
  Array.isArray(row) ? row.map(cell).join(": ") : cell(row)

/** Macht aus einem Baustein lesbaren Text: Titel fett, Daten als Liste */
const component = (name: string, attrs: string) => {
  const props = readProps(attrs)
  const out: string[] = []
  for (const key of TEXT_PROPS)
    if (typeof props[key] === "string" && props[key])
      out.push(
        key === "title" || key === "question"
          ? `**${props[key]}**`
          : String(props[key])
      )
  for (const value of Object.values(props))
    if (Array.isArray(value)) out.push(...value.map((row) => `- ${line(row)}`))
  if (name === "Matrix" && Array.isArray(props.cols))
    out.splice(1, 0, `Spalten: ${(props.cols as string[]).join(", ")}`)
  return out.length ? `\n${out.join("\n")}\n` : ""
}

/**
 * Findet das Ende eines Bausteinaufrufs ab `<Name`. Anführungszeichen und
 * geschweifte Klammern zählen mit, damit ein `>` im Text nicht stört.
 */
const tagEnd = (text: string, from: number) => {
  let depth = 0
  let quoted = false
  for (let i = from; i < text.length; i++) {
    const c = text[i]
    if (c === "\\") i++
    else if (c === '"') quoted = !quoted
    else if (quoted) continue
    else if (c === "{") depth++
    else if (c === "}") depth--
    else if (depth === 0 && c === ">")
      return { end: i + 1, closed: text[i - 1] === "/" }
  }
  return { end: text.length, closed: true }
}

/** Markdown mit Bausteinen zu reinem Markdown */
export const toPlain = (markdown: string) => {
  let out = ""
  let at = 0
  const open = /<\/?([A-Z]\w*)/g
  for (let m = open.exec(markdown); m; m = open.exec(markdown)) {
    out += markdown.slice(at, m.index)
    const { end, closed } = tagEnd(markdown, m.index + m[0].length)
    // Schließende Tags fallen weg, öffnende und einzelne werden zu Text
    if (!m[0].startsWith("</"))
      out += component(
        m[1],
        markdown.slice(m.index + m[0].length, closed ? end - 2 : end - 1)
      )
    at = end
    open.lastIndex = end
  }
  out += markdown.slice(at)
  return out
    .replace(/ \{#[\w-]+\}$/gm, "")
    .replace(/\]\((\/[^)]*)\)/g, (_, href) => `](${getFullUrl(href)})`)
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

const TOOLS: [string, string, string][] = [
  [
    "/bauanleitung/",
    "Bauanleitung in 3D",
    "Jeder Schritt vom Auspacken bis zum ersten Start als 3D-Animation",
  ],
  [
    "/fehlerfinder/",
    "Fehlerfinder",
    "Geführte Fragen vom Symptom zur wahrscheinlichsten Ursache",
  ],
  [
    "/fehlercodes/",
    "LED- und Piepcodes",
    "Debug-LEDs, Q-Codes, blinkende Power-LED und Pieptöne nachschlagen",
  ],
  [
    "/suchbild/",
    "Finde den Fehler",
    "Ein fertig gebauter PC in 3D mit versteckten Einbaufehlern",
  ],
  [
    "/planer/",
    "PC-Planer",
    "Prüft, ob Teile zusammenpassen, und berechnet das Netzteil",
  ],
  [
    "/3d-pc/",
    "PC in 3D",
    "Sandkasten mit Passprüfung, Luftstrom und RGB-Steuerung",
  ],
  ["/glossar/", "Glossar", "PC-Begriffe kurz erklärt"],
  [
    "/preise/",
    "Preisentwicklung",
    "Preise für Grafikkarten und Arbeitsspeicher",
  ],
]

const intro = () =>
  [
    `# ${SITE_TITLE}`,
    "",
    `> ${SITE_CLAIM}. Ein deutschsprachiger, unabhängiger Ratgeber zum PC-Selbstbau: Bauteile verstehen, passend kaufen, Schritt für Schritt zusammenbauen und Fehler finden. Ohne Werbung und ohne Affiliate-Links.`,
    "",
    "Alle Inhalte sind auf Deutsch. Preise nennt die Seite nur mit Quelle und Datum, Artikel tragen ein Aktualisierungsdatum. Die vollständigen Texte stehen als reines Markdown unter " +
      getFullUrl("/llms-full.txt") +
      ".",
  ].join("\n")

/** Kurze Karte: Werkzeuge, alle fertigen Artikel, neueste News */
export const llmsIndex = () => {
  const done = getFinishedArticles()
  const out = [intro(), "", "## Werkzeuge", ""]
  for (const [href, title, text] of TOOLS)
    out.push(`- [${title}](${getFullUrl(href)}): ${text}`)
  for (const section of GUIDE) {
    const articles = ARTICLES.filter(
      (a) => a.section.key === section.key && done.has(a.href)
    )
    if (!articles.length) continue
    out.push("", `## ${section.title}`, "")
    for (const { href, title, description } of articles)
      out.push(`- [${title}](${getFullUrl(href)}): ${description}`)
  }
  const news = getNews().slice(0, 15)
  if (news.length) {
    out.push("", "## Optional", "")
    for (const { href, title, description, published } of news)
      out.push(
        `- [${title}](${getFullUrl(href)}): ${description} (${published})`
      )
    out.push(
      `- [Glossar](${getFullUrl("/glossar/")}): ${GLOSSARY.length} Begriffe`
    )
  }
  return out.join("\n") + "\n"
}

const article = (href: string) => {
  const { content, frontmatter } = readMarkdown(href.replace(/^\/|\/$/g, ""))
  const changed = frontmatter.updated ?? frontmatter.published
  return [
    `# ${frontmatter.title}`,
    "",
    `Quelle: ${getFullUrl(href)}${changed ? `, Stand ${changed}` : ""}`,
    "",
    frontmatter.description ? `> ${frontmatter.description}\n` : "",
    toPlain(content),
  ].join("\n")
}

/** Alles in einer Datei, Artikel durch Trennlinien getrennt */
export const llmsFull = () => {
  const done = getFinishedArticles()
  const parts = [intro()]
  for (const { href } of ARTICLES) if (done.has(href)) parts.push(article(href))
  for (const { href } of getNews()) parts.push(article(href))
  parts.push(
    [
      "# Glossar",
      "",
      ...GLOSSARY.map(({ term, definition }) => `- **${term}**: ${definition}`),
    ].join("\n")
  )
  return parts.join("\n\n---\n\n") + "\n"
}

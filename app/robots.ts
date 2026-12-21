import type { MetadataRoute } from "next"

import { getFullUrl } from "@/lib/utils/url"

export const dynamic = "force-static"

/**
 * Alle dürfen lesen. Die KI-Suchen stehen trotzdem einzeln drin: so ist auf
 * einen Blick klar, dass sie ausdrücklich erwünscht sind, und wer später
 * einzelne sperren will, ändert nur eine Zeile. Suchcrawler bringen Besucher,
 * Trainingscrawler nicht, beide sind hier erlaubt.
 */
const AI_CRAWLERS = [
  // Suche und Antworten mit Quellenangabe
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "DuckAssistBot",
  // Training von Sprachmodellen
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
]

const robots = (): MetadataRoute.Robots => ({
  // Statistik und Sammeldienst sind intern und ohnehin mit Passwort geschützt
  rules: [
    { userAgent: "*", allow: "/", disallow: ["/statistik/", "/api/"] },
    { userAgent: AI_CRAWLERS, allow: "/", disallow: ["/statistik/", "/api/"] },
  ],
  sitemap: getFullUrl("/sitemap.xml"),
})

export default robots

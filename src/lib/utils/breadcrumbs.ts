import { getArticle, getCategory, getSection } from "@/data/guide"

export type Crumb = { href: string; label: string }

const PAGES: Record<string, string> = {
  news: "News",
  preise: "Preisentwicklung",
  artikel: "Alle Artikel",
  glossar: "Glossar",
  quiz: "Quiz",
  fehlerfinder: "Fehlerfinder",
  fehlercodes: "LED- und Piepcodes",
  suchbild: "Finde den Fehler",
  teile: "Teiledatenbank",
  statistik: "Statistik",
  bauanleitung: "Bauanleitung",
  "3d-pc": "PC in 3D",
  planer: "PC-Planer",
}

/** Brotkrumen aus dem Pfad, Namen kommen aus der Themenstruktur */
export const getBreadcrumbTrail = (
  path: string,
  currentLabel?: string
): Crumb[] => {
  const parts = path.split("/").filter(Boolean)
  const [first, second] = parts
  return parts.map((part, i) => {
    const href = `/${parts.slice(0, i + 1).join("/")}/`
    const isLast = i === parts.length - 1
    const label =
      (isLast && currentLabel) ||
      (i === 0 && (getSection(first)?.label ?? PAGES[first])) ||
      (i === 1 && getCategory(first, second)?.title) ||
      getArticle(href)?.title ||
      part
    return { href, label }
  })
}

import { ChevronLeft, ChevronRight } from "lucide-react"

import { BaseLink } from "@/components/ui/Link"

import { ARTICLES } from "@/data/guide"

type Ziel = { href: string; title: string; context?: string }

/**
 * Lernpfad am Artikelende: groß der nächste Artikel, klein der vorherige. Nach
 * dem letzten Artikel einer Kategorie geht es in die nächste, nach der letzten
 * Kategorie eines Bereichs in den nächsten Bereich, ganz am Ende ins Quiz.
 */
const DocsNav = ({ href }: { href: string }) => {
  const index = ARTICLES.findIndex((article) => article.href === href)
  const current = ARTICLES[index]
  if (!current) return null
  const before = ARTICLES[index - 1]
  const after = ARTICLES[index + 1]

  let weiter: Ziel
  if (!after)
    weiter = {
      href: "/quiz/",
      title: "Quiz zum Abschluss",
      context: "Alle Bereiche geschafft",
    }
  else if (after.section.key !== current.section.key)
    weiter = {
      href: after.href,
      title: after.title,
      context: `Nächster Bereich: ${after.section.title}`,
    }
  else if (after.category.slug !== current.category.slug)
    weiter = {
      href: after.href,
      title: after.title,
      context: `Nächstes Thema: ${after.category.title}`,
    }
  else weiter = { href: after.href, title: after.title }

  return (
    <nav className="mt-8 flex flex-col gap-3" aria-label="Lernpfad">
      <BaseLink
        href={weiter.href}
        rel="next"
        className="group flex items-center gap-4 rounded-base border-2 border-primary bg-background p-5 text-body no-underline! hover:border-primary-hover hover:text-body"
      >
        <span className="min-w-0 flex-1">
          {weiter.context && (
            <span className="block text-sm text-body-medium">
              {weiter.context}
            </span>
          )}
          <span className="block text-xl font-bold text-primary group-hover:text-primary-hover md:text-2xl">
            Weiter: {weiter.title}
          </span>
        </span>
        <ChevronRight
          className="size-7 shrink-0 text-primary transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          aria-hidden
        />
      </BaseLink>
      {before && (
        <BaseLink
          href={before.href}
          rel="prev"
          className="flex w-fit items-center gap-1 text-sm text-body-medium"
        >
          <ChevronLeft className="size-4 shrink-0" aria-hidden />
          Zurück: {before.title}
        </BaseLink>
      )}
    </nav>
  )
}

export default DocsNav

import { ChevronLeft, ChevronRight } from "lucide-react"

import { BaseLink } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"

import { ARTICLES, type FlatArticle } from "@/data/guide"

const CardLink = ({
  article,
  isPrev,
}: {
  article?: FlatArticle
  isPrev?: boolean
}) => {
  if (!article) return <div className="flex-1" />
  const Icon = isPrev ? ChevronLeft : ChevronRight

  return (
    <BaseLink
      href={article.href}
      rel={isPrev ? "prev" : "next"}
      className={cn(
        "group flex w-full flex-1 items-center rounded-base border border-primary bg-background p-4 no-underline! hover:border-primary-hover",
        isPrev ? "justify-start" : "flex-row-reverse justify-start"
      )}
    >
      <Icon className="size-6 shrink-0 group-hover:stroke-primary-hover" />
      <span className={cn("block px-4", !isPrev && "text-end")}>
        <span className="block text-lg text-primary group-hover:text-primary-hover">
          {isPrev ? "Zurück" : "Weiter"}
        </span>
        <span className="block text-sm text-body">{article.title}</span>
      </span>
    </BaseLink>
  )
}

/** Vorheriger und nächster Artikel innerhalb des Bereichs */
const DocsNav = ({ href }: { href: string }) => {
  const index = ARTICLES.findIndex((article) => article.href === href)
  const current = ARTICLES[index]
  const inSection = (article?: FlatArticle) =>
    article?.section === current?.section ? article : undefined

  return (
    <nav
      className="mt-8 flex flex-col-reverse items-stretch justify-between gap-4 md:flex-row lg:flex-col-reverse xl:flex-row"
      aria-label="Vorheriger und nächster Artikel"
    >
      <CardLink article={inSection(ARTICLES[index - 1])} isPrev />
      <CardLink article={inSection(ARTICLES[index + 1])} />
    </nav>
  )
}

export default DocsNav

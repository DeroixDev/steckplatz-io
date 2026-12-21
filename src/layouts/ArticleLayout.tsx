import { Construction, Gauge, Timer } from "lucide-react"

import type { ChildOnlyProp, Frontmatter, ToCItem } from "@/lib/types"

import { Related, Sources } from "@/components/Article/blocks"
import Breadcrumbs from "@/components/Breadcrumbs"
import DocsNav from "@/components/DocsNav"
import Illustration from "@/components/Illustration"
import MainArticle from "@/components/MainArticle"
import SideNav from "@/components/SideNav"
import SideNavMobile from "@/components/SideNavMobile"
import TableOfContents from "@/components/TableOfContents"
import { Alert, AlertContent, AlertTitle } from "@/components/ui/alert"
import { Tag } from "@/components/ui/tag"

import { formatDate } from "@/lib/utils/date"

import { type FlatArticle, LEVEL_LABEL, LEVEL_STATUS } from "@/data/guide"

type ArticleLayoutProps = ChildOnlyProp & {
  article: FlatArticle
  frontmatter: Frontmatter
  toc: ToCItem[]
  minutes: number
}

/** Artikel mit Seitenleiste links und Inhaltsverzeichnis rechts */
export const ArticleLayout = ({
  children,
  article,
  frontmatter,
  toc,
  minutes,
}: ArticleLayoutProps) => {
  const { href, section, level } = article

  return (
    <div className="flex w-full flex-col border-b">
      <SideNavMobile section={section} path={href} title={article.title} />
      <div className="flex justify-between bg-background-highlight lg:pe-8">
        <SideNav section={section} path={href} />

        <main className="min-w-0 flex-1 px-4 py-8 sm:p-8 xl:p-16">
          <MainArticle as="article" className="flow max-w-3xl">
            <Breadcrumbs path={href} className="mb-6" />
            <Illustration
              scene={article.scene}
              cover
              priority
              className="mb-8 aspect-5/2 w-full rounded-2xl border"
            />
            <h1>{frontmatter.title}</h1>
            <p className="text-lg text-body-medium">
              {frontmatter.description}
            </p>
            <div
              className="my-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-body-medium"
              data-flow="skip"
            >
              <Tag status={LEVEL_STATUS[level]}>
                <Gauge className="me-1 size-4" aria-hidden />
                {LEVEL_LABEL[level]}
              </Tag>
              {!frontmatter.incomplete && (
                <span className="flex items-center gap-1.5">
                  <Timer className="size-4" aria-hidden />
                  {minutes} Min. Lesezeit
                </span>
              )}
              {frontmatter.updated && (
                <span>Stand: {formatDate(frontmatter.updated)}</span>
              )}
            </div>

            {frontmatter.incomplete && (
              <Alert variant="update">
                <Construction
                  className="size-6 shrink-0 self-start"
                  aria-hidden
                />
                <AlertContent>
                  <AlertTitle>Dieser Artikel entsteht gerade</AlertTitle>
                  Die Gliederung steht schon, der Text folgt.
                </AlertContent>
              </Alert>
            )}

            <TableOfContents items={toc} maxDepth={1} isMobile />
            {children}
            {!!frontmatter.sources?.length && (
              <Sources sources={frontmatter.sources} />
            )}
            {!!frontmatter.related?.length && (
              <Related links={frontmatter.related} />
            )}
          </MainArticle>

          <div className="max-w-3xl">
            <DocsNav href={href} />
          </div>
        </main>

        <TableOfContents className="pt-12" items={toc} maxDepth={1} />
      </div>
    </div>
  )
}

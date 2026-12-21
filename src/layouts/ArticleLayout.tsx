import { Construction, Gauge, Route, Timer } from "lucide-react"

import type { ChildOnlyProp, Frontmatter, ToCItem } from "@/lib/types"

import { Related, Sources } from "@/components/Article/blocks"
import { FehlerMelden } from "@/components/Article/FehlerMelden"
import { PruefHinweis } from "@/components/Article/PruefHinweis"
import Breadcrumbs from "@/components/Breadcrumbs"
import DocsNav from "@/components/DocsNav"
import Illustration from "@/components/Illustration"
import { ReadMarker } from "@/components/Lesestand"
import MainArticle from "@/components/MainArticle"
import SideNav from "@/components/SideNav"
import SideNavMobile from "@/components/SideNavMobile"
import TableOfContents from "@/components/TableOfContents"
import { Alert, AlertContent, AlertTitle } from "@/components/ui/alert"
import { ButtonLink } from "@/components/ui/buttons/Button"
import { Tag } from "@/components/ui/tag"

import { formatDate, heute } from "@/lib/utils/date"

import { faultQuestionFor } from "@/data/fault-finder"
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
  // Fehlerartikel führen zurück in den Fehlerfinder, an die passende Frage
  const weiter = faultQuestionFor(href)
  const { published, updated, pruefen_bis } = frontmatter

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
              {/* Beide Daten brechen gemeinsam um, nicht einzeln */}
              {(published || updated) && (
                <span className="flex flex-wrap gap-x-5 gap-y-2">
                  {published && (
                    <span>
                      Veröffentlicht am{" "}
                      <time dateTime={published}>{formatDate(published)}</time>
                    </span>
                  )}
                  {updated && updated !== published && (
                    <span>
                      Aktualisiert am{" "}
                      <time dateTime={updated}>{formatDate(updated)}</time>
                    </span>
                  )}
                </span>
              )}
            </div>
            {pruefen_bis && (
              <PruefHinweis bis={pruefen_bis} beimBau={heute() > pruefen_bis} />
            )}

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
            {/* Ende des Textes: war es im Bild, gilt der Artikel als gelesen */}
            <ReadMarker href={href} />
            {weiter && (
              <aside
                className="not-prose mt-10 flex flex-col gap-3 rounded-2xl border-2 border-dashed border-primary bg-background p-5 sm:flex-row sm:items-center sm:justify-between"
                aria-label="Weiter im Fehlerfinder"
                data-flow="skip"
              >
                <div>
                  <p className="m-0 font-bold">Nicht gelöst?</p>
                  <p className="m-0 text-sm text-body-medium">
                    Zurück zur Frage „{weiter.frage}“ und eine andere Antwort
                    wählen.
                  </p>
                </div>
                <ButtonLink
                  href={weiter.href}
                  variant="outline"
                  className="shrink-0"
                >
                  <Route /> Weiter im Fehlerfinder
                </ButtonLink>
              </aside>
            )}
            {!!frontmatter.sources?.length && (
              <Sources sources={frontmatter.sources} />
            )}
            <FehlerMelden title={frontmatter.title} href={href} />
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

import { Bot } from "lucide-react"

import type { ChildOnlyProp, Frontmatter, NewsItem, ToCItem } from "@/lib/types"

import Breadcrumbs from "@/components/Breadcrumbs"
import Illustration from "@/components/Illustration"
import MainArticle from "@/components/MainArticle"
import NewsCard from "@/components/News/NewsCard"
import TableOfContents from "@/components/TableOfContents"
import { Alert, AlertContent } from "@/components/ui/alert"
import { Grid } from "@/components/ui/grid"
import InlineLink from "@/components/ui/Link"
import { Tag } from "@/components/ui/tag"

import { formatDate } from "@/lib/utils/date"

type NewsLayoutProps = ChildOnlyProp & {
  path: string
  frontmatter: Frontmatter
  toc: ToCItem[]
  minutes: number
  more: NewsItem[]
}

export const NewsLayout = ({
  children,
  path,
  frontmatter,
  toc,
  minutes,
  more,
}: NewsLayoutProps) => (
  <div className="flex justify-between gap-8">
    <main className="max-w-4xl min-w-0 flex-1 px-4 py-8 md:px-8 lg:py-16">
      <MainArticle className="flow">
        <Breadcrumbs path={path} label={frontmatter.title} className="mb-6" />
        <h1>{frontmatter.title}</h1>
        <div
          className="my-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-body-medium"
          data-flow="skip"
        >
          {frontmatter.published && (
            <time dateTime={frontmatter.published}>
              {formatDate(frontmatter.published)}
            </time>
          )}
          <span>{minutes} Min. Lesezeit</span>
          {frontmatter.tags?.map((tag) => (
            <Tag key={tag} variant="subtle" status="tag">
              {tag}
            </Tag>
          ))}
        </div>

        {frontmatter.auto && (
          <Alert variant="info">
            <Bot className="size-6 shrink-0 text-primary" aria-hidden />
            <AlertContent className="text-sm">
              Automatisch aus den unten genannten Quellen zusammengefasst.
            </AlertContent>
          </Alert>
        )}

        <div className="my-8 grid place-items-center overflow-hidden rounded-2xl bg-tint-primary p-8">
          <Illustration
            scene={frontmatter.scene ?? "news"}
            priority
            className="h-52 w-auto max-w-full md:h-72"
          />
        </div>

        {children}

        {!!frontmatter.sources?.length && (
          <>
            <h2 id="quellen">Quellen</h2>
            <ul>
              {frontmatter.sources.map(({ title, url }) => (
                <li key={url}>
                  <InlineLink href={url}>{title}</InlineLink>
                </li>
              ))}
            </ul>
          </>
        )}
      </MainArticle>

      {more.length > 0 && (
        <section className="mt-16 space-y-8 border-t pt-12">
          <h2>Weitere Meldungen</h2>
          <Grid columns={2}>
            {more.map((item) => (
              <NewsCard key={item.href} item={item} />
            ))}
          </Grid>
        </section>
      )}
    </main>

    <TableOfContents className="pt-16" items={toc} maxDepth={1} />
  </div>
)

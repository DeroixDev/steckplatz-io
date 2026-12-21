import { ChevronNext } from "@/components/Chevron"
import Illustration from "@/components/Illustration"
import { ReadCheck } from "@/components/Lesestand"
import { BaseLink } from "@/components/ui/Link"
import { Tag } from "@/components/ui/tag"

import { type FlatArticle, LEVEL_LABEL, LEVEL_STATUS } from "@/data/guide"

type ArticleRowProps = {
  article: Pick<
    FlatArticle,
    "href" | "title" | "description" | "level" | "scene"
  >
  isFinished: boolean
  /** Zusatz über dem Titel, zum Beispiel die Kategorie */
  context?: string
}

/** Zeile in Artikellisten, komplett anklickbar */
const ArticleRow = ({ article, isFinished, context }: ArticleRowProps) => (
  <li className="m-0 border-b last:border-b-0">
    <BaseLink
      href={article.href}
      className="group flex items-center gap-4 p-4 text-body no-underline transition-colors hover:bg-background-highlight hover:text-body md:px-6"
    >
      <Illustration
        scene={article.scene}
        cover
        className="aspect-4/3 w-20 shrink-0 self-start rounded-lg sm:aspect-5/2 sm:w-44 sm:self-center"
      />
      <span className="min-w-0 flex-1">
        {context && (
          <span className="block text-xs text-body-medium">{context}</span>
        )}
        <span className="block text-lg leading-snug font-bold group-hover:text-primary">
          {article.title}
        </span>
        <span className="mt-1 block text-sm text-body-medium">
          {article.description}
        </span>
        <span className="mt-2 flex flex-wrap items-center gap-2">
          <Tag size="small" status={LEVEL_STATUS[article.level]}>
            {LEVEL_LABEL[article.level]}
          </Tag>
          {!isFinished && <Tag size="small">In Arbeit</Tag>}
          <ReadCheck href={article.href} />
        </span>
      </span>
      <ChevronNext className="size-5 shrink-0 text-body-medium transition-transform group-hover:translate-x-1 group-hover:text-primary motion-reduce:transition-none" />
    </BaseLink>
  </li>
)

export default ArticleRow

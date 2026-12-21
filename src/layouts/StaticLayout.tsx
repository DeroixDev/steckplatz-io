import type { ChildOnlyProp, Frontmatter, ToCItem } from "@/lib/types"

import PageHero from "@/components/Hero/PageHero"
import MainArticle from "@/components/MainArticle"
import TableOfContents from "@/components/TableOfContents"

type StaticLayoutProps = ChildOnlyProp & {
  path: string
  frontmatter: Frontmatter
  toc: ToCItem[]
}

export const StaticLayout = ({
  children,
  path,
  frontmatter,
  toc,
}: StaticLayoutProps) => (
  <>
    <PageHero
      breadcrumbs={{ path, label: frontmatter.title }}
      title={frontmatter.title}
      variant="no-divider"
    />
    <main className="px-page pb-page">
      <div className="flex w-full justify-between gap-x-space-3x max-lg:flex-col">
        <TableOfContents items={toc} maxDepth={1} isMobile />
        <MainArticle as="article" className="flow max-w-3xl flex-1">{children}</MainArticle>
        <TableOfContents items={toc} maxDepth={1} />
      </div>
    </main>
  </>
)

import ArticleList from "@/components/Guide/ArticleList"
import PageHero from "@/components/Hero/PageHero"
import MainArticle from "@/components/MainArticle"

import { getMetadata } from "@/lib/utils/metadata"

import { getFinishedArticles } from "@/lib/content"

export const metadata = getMetadata({
  path: "/artikel/",
  title: "Alle Artikel",
  description: "Der gesamte PC-Guide als filterbare Liste.",
})

const Page = () => (
  <>
    <PageHero
      breadcrumbs={{ path: "/artikel/" }}
      title="Alle Artikel"
      description="Der gesamte Guide auf einen Blick. Filtere nach Bereich und Niveau."
      variant="no-divider"
    />
    <main className="px-page pb-page">
      <MainArticle className="max-w-5xl">
        <ArticleList finished={[...getFinishedArticles()]} />
      </MainArticle>
    </main>
  </>
)

export default Page

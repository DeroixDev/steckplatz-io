import ArticleList from "@/components/Guide/ArticleList"
import PageHero from "@/components/Hero/PageHero"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema } from "@/lib/utils/schema"

import { getFinishedArticles } from "@/lib/content"

const META = {
  path: "/artikel/",
  title: "Alle Artikel",
  description: "Der gesamte PC-Guide als filterbare Liste.",
}

export const metadata = getMetadata(META)

const Page = () => (
  <>
    <PageHero
      breadcrumbs={{ path: "/artikel/" }}
      title="Alle Artikel"
      description="Der gesamte Guide auf einen Blick. Filtere nach Bereich und Niveau."
      variant="no-divider"
    />
    <main className="px-page pb-page">
      <MainArticle as="article" className="max-w-5xl">
        <JsonLd data={pageSchema({ ...META, type: "CollectionPage" })} />
        <ArticleList finished={[...getFinishedArticles()]} />
      </MainArticle>
    </main>
  </>
)

export default Page

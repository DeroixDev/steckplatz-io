import PageHero from "@/components/Hero/PageHero"
import { ReadCount } from "@/components/Lesestand"
import MainArticle from "@/components/MainArticle"
import {
  Card,
  CardContent,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import { Grid } from "@/components/ui/grid"

import {
  articleScene,
  categoryHref,
  categoryScene,
  type GuideCategory,
  type GuideSection,
} from "@/data/guide"

import ArticleRow from "./ArticleRow"

import { getFinishedArticles } from "@/lib/content"

type CategoryPageProps = { section: GuideSection; category: GuideCategory }

const CategoryPage = ({ section, category }: CategoryPageProps) => {
  const finished = getFinishedArticles()
  const base = categoryHref(section.key, category.slug)

  return (
    <>
      <PageHero
        breadcrumbs={{ path: base }}
        title={category.title}
        description={category.description}
        scene={categoryScene(category.slug)}
        buttons={[
          {
            href: `${base}${category.articles[0].slug}/`,
            content: "Vorne anfangen",
          },
          { href: `/${section.key}/`, content: section.title },
        ]}
      />
      <main className="px-page py-page">
        <MainArticle as="article" className="flex flex-col gap-space-4x">
          <div className="flex max-w-4xl flex-col gap-3">
            <ReadCount
              hrefs={category.articles.map(({ slug }) => `${base}${slug}/`)}
              className="text-base"
            />
            <ol className="m-0 max-w-4xl list-none overflow-hidden rounded-base border bg-background">
              {category.articles.map((article) => {
                const href = `${base}${article.slug}/`
                return (
                  <ArticleRow
                    key={href}
                    article={{
                      ...article,
                      href,
                      scene: articleScene(section.key, article.slug),
                    }}
                    isFinished={finished.has(href)}
                  />
                )
              })}
            </ol>
          </div>

          <section className="space-y-6">
            <h2>Mehr aus: {section.title}</h2>
            <Grid columns={4} size="slim">
              {section.categories
                .filter(({ slug }) => slug !== category.slug)
                .map(({ slug, title, description }) => (
                  <Card key={slug} href={categoryHref(section.key, slug)}>
                    <CardContent>
                      <CardTitle size="sm">{title}</CardTitle>
                      <CardParagraph size="sm">{description}</CardParagraph>
                    </CardContent>
                  </Card>
                ))}
            </Grid>
          </section>
        </MainArticle>
      </main>
    </>
  )
}

export default CategoryPage

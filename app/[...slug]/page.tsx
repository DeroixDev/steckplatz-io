import type { Metadata } from "next"
import { notFound } from "next/navigation"

import CategoryPage from "@/components/Guide/CategoryPage"
import SectionHub from "@/components/Guide/SectionHub"
import JsonLd from "@/components/JsonLd"
import MdComponents from "@/components/MdComponents"

import { getMetadata } from "@/lib/utils/metadata"
import { articleSchema, pageSchema } from "@/lib/utils/schema"

import { getArticle, getCategory, getSection, GUIDE } from "@/data/guide"

import { ArticleLayout } from "@/layouts/ArticleLayout"
import { NewsLayout } from "@/layouts/NewsLayout"
import { StaticLayout } from "@/layouts/StaticLayout"
import {
  getMarkdownSlugs,
  getNews,
  hasMarkdown,
  readMarkdown,
} from "@/lib/content"
import { compile } from "@/lib/md/compile"

type Props = { params: Promise<{ slug: string[] }> }

/** Alle Pfade stehen beim Build fest, alles andere ist 404 */
export const dynamicParams = false

export const generateStaticParams = () => [
  ...GUIDE.flatMap(({ key, categories }) => [
    { slug: [key] },
    ...categories.map(({ slug }) => ({ slug: [key, slug] })),
  ]),
  ...getMarkdownSlugs().map((slug) => ({ slug: slug.split("/") })),
]

/** Bereich und Kategorie kommen aus der Themenstruktur, der Rest aus Markdown */
const resolve = (slug: string[]) => {
  const section = slug.length < 3 ? getSection(slug[0]) : undefined
  const category =
    section && slug.length === 2 ? getCategory(slug[0], slug[1]) : undefined
  return { section, category, path: `/${slug.join("/")}/`, id: slug.join("/") }
}

const Page = async ({ params }: Props) => {
  const { slug } = await params
  const { section, category, path, id } = resolve(slug)

  if (section && category)
    return (
      <>
        <JsonLd
          data={pageSchema({
            path,
            title: category.title,
            description: category.description,
            type: "CollectionPage",
          })}
        />
        <CategoryPage section={section} category={category} />
      </>
    )
  if (section && slug.length === 1)
    return (
      <>
        <JsonLd
          data={pageSchema({
            path,
            title: section.title,
            description: section.description,
            type: "CollectionPage",
          })}
        />
        <SectionHub section={section} />
      </>
    )
  if (!hasMarkdown(id)) notFound()

  const { source, frontmatter, minutes } = readMarkdown(id)
  const { content, toc } = await compile(source, id, MdComponents)

  const article = getArticle(path)
  // Datum und Quellen für Suchmaschinen und KI-Suchen, sichtbar steht beides auch im Artikel
  const schema = (
    <JsonLd
      data={articleSchema({
        path,
        title: frontmatter.title,
        description: frontmatter.description,
        published: frontmatter.published,
        modified: frontmatter.updated,
        sections: toc.map(({ title }) => title),
        citations: frontmatter.sources,
        news: slug[0] === "news",
      })}
    />
  )
  if (article)
    return (
      <>
        {schema}
        <ArticleLayout
          article={article}
          frontmatter={frontmatter}
          toc={toc}
          minutes={minutes}
        >
          {content}
        </ArticleLayout>
      </>
    )

  if (slug[0] === "news")
    return (
      <>
        {schema}
        <NewsLayout
          path={path}
          frontmatter={frontmatter}
          toc={toc}
          minutes={minutes}
          more={getNews()
            .filter(({ href }) => href !== path)
            .slice(0, 2)}
        >
          {content}
        </NewsLayout>
      </>
    )

  return (
    <StaticLayout path={path} frontmatter={frontmatter} toc={toc}>
      {content}
    </StaticLayout>
  )
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { slug } = await params
  const { section, category, path, id } = resolve(slug)
  const entry = category ?? section
  if (entry)
    return getMetadata({
      path,
      title: entry.title,
      description: entry.description,
    })
  if (!hasMarkdown(id)) return {}
  const { frontmatter } = readMarkdown(id)
  return getMetadata({
    path,
    title: frontmatter.title,
    description: frontmatter.description,
    published: frontmatter.published,
    modified: frontmatter.updated,
    // Leere Gerüste gehören nicht in Suchmaschinen
    noIndex: frontmatter.incomplete,
  })
}

export default Page

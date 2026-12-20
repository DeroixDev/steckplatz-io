import { Rss } from "lucide-react"

import PageHero from "@/components/Hero/PageHero"
import Illustration from "@/components/Illustration"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import NewsCard from "@/components/News/NewsCard"
import NewsGrid from "@/components/News/NewsGrid"
import {
  Card,
  CardContent,
  CardLinkFake,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import { Grid } from "@/components/ui/grid"
import { Section } from "@/components/ui/section"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema } from "@/lib/utils/schema"

import { getNews } from "@/lib/content"

const HIGHLIGHTS = 2

const META = {
  path: "/news/",
  title: "Hardware-News",
  description:
    "Neue PC-Hardware, Preisentwicklung und Prognosen, kurz eingeordnet und mit Quellen.",
}

export const metadata = getMetadata(META)

const Page = () => {
  const news = getNews()

  return (
    <MainArticle className="mx-auto w-full max-w-screen-2xl space-y-16 pb-16 md:space-y-24">
      <JsonLd data={pageSchema({ ...META, type: "CollectionPage" })} />
      <PageHero
        breadcrumbs={{ path: "/news/" }}
        title="Hardware-News"
        description="Was sich bei Prozessoren, Grafikkarten, Speicher und Preisen tut. Jede Meldung nennt ihre Quellen und sagt, was sie für deinen PC bedeutet."
        scene="chart"
        buttons={[
          { href: "/preise/", content: "Preisentwicklung" },
          {
            href: "/news/feed.xml",
            content: (
              <>
                <Rss /> RSS-Feed
              </>
            ),
          },
        ]}
        variant="no-divider"
      />

      {/* Erst mit genug Meldungen, sonst stünde alles doppelt da */}
      {news.length > HIGHLIGHTS * 3 && (
        <Section className="space-y-8 px-4 md:px-8">
          <h2>Im Fokus</h2>
          <Grid balanced={2}>
            {news.slice(0, HIGHLIGHTS).map((item) => (
              <NewsCard key={item.href} item={item} />
            ))}
          </Grid>
        </Section>
      )}

      <Section className="space-y-8 px-4 md:px-8">
        <h2>Alle Meldungen</h2>
        <NewsGrid items={news} />
      </Section>

      <Section className="px-4 md:px-8">
        <Card href="/preise/" className="md:flex-row md:items-center">
          <CardContent>
            <CardTitle>Jetzt kaufen oder warten?</CardTitle>
            <CardParagraph className="max-w-2xl">
              Auf der Preisseite siehst du, wie sich Grafikkarten und
              Arbeitsspeicher entwickelt haben und was Marktforscher für die
              nächsten Monate erwarten.
            </CardParagraph>
            <CardLinkFake withForwardArrow>Zur Preisentwicklung</CardLinkFake>
          </CardContent>
          <Illustration
            scene="preise"
            className="h-44 shrink-0 p-6 max-md:order-first md:h-56"
          />
        </Card>
      </Section>
    </MainArticle>
  )
}

export default Page

import { ArrowRight } from "lucide-react"
import dynamic from "next/dynamic"

import BuildSimulator from "@/components/Home/BuildSimulator"
import ComponentGrid from "@/components/Home/ComponentGrid"
import FaultTeaser from "@/components/Home/FaultTeaser"
import HomeHero from "@/components/Home/HomeHero"
import Overview from "@/components/Home/Overview"
import PricePanel from "@/components/Home/PricePanel"
import ToolTeaser from "@/components/Home/ToolTeaser"
import Illustration from "@/components/Illustration"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import NewsCard from "@/components/News/NewsCard"
import { Alert } from "@/components/ui/alert"
import { ButtonLink } from "@/components/ui/buttons/Button"
import {
  Card,
  CardBanner,
  CardButtonFake,
  CardContent,
  CardFooter,
  CardHeader,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import { Grid } from "@/components/ui/grid"
import { BaseLink } from "@/components/ui/Link"
import { Section, SectionHeader } from "@/components/ui/section"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema, siteSchema } from "@/lib/utils/schema"

import { SITE_CLAIM, SITE_TITLE } from "@/lib/constants"

import { getNews } from "@/lib/content"

const TopicCarousel = dynamic(() => import("@/components/Home/TopicCarousel"))

const META = {
  path: "/",
  title: `${SITE_TITLE}: ${SITE_CLAIM}`,
  description:
    "PC selbst bauen leicht gemacht: Bauteile verstehen, richtig kaufen, Schritt für Schritt zusammenbauen und Fehler finden.",
}

export const metadata = getMetadata(META)

const PATHS = [
  {
    href: "/grundlagen/",
    scene: "grundlagen",
    title: "Verstehen",
    text: "Bauteile, Kompatibilität und Leistung, ohne Vorwissen erklärt.",
    cta: "Grundlagen lernen",
  },
  {
    href: "/kaufen/",
    scene: "kaufen",
    title: "Kaufen",
    text: "Budget planen, Teile auswählen und echte Deals erkennen.",
    cta: "Richtig kaufen",
  },
  {
    href: "/bauen/",
    scene: "bauen",
    title: "Bauen",
    text: "Vom Auspacken bis zum stabil laufenden System.",
    cta: "PC bauen",
  },
] as const

const Page = () => {
  const news = getNews().slice(0, 3)

  return (
    <>
      <Alert variant="banner" className="py-3">
        <BaseLink
          href="/preise/"
          className="group inline-flex items-center gap-2 text-sm no-underline md:text-md"
        >
          <span>
            RAM und Grafikkarten sind so teuer wie lange nicht.{" "}
            <strong className="text-inherit!">Zur Preisentwicklung</strong>
          </span>
          <ArrowRight
            className="size-4 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            aria-hidden
          />
        </BaseLink>
      </Alert>

      <MainArticle className="flex w-full flex-col items-center">
        <JsonLd
          data={[siteSchema(), pageSchema({ ...META, type: "WebPage" })]}
        />
        <HomeHero />

        <div className="my-16 w-full space-y-24 px-4 md:px-10 lg:my-24 lg:space-y-32">
          <Overview />
          <ToolTeaser />
          <BuildSimulator />
          <TopicCarousel />
          <PricePanel />
        </div>

        <ComponentGrid />

        <div className="my-16 w-full space-y-24 px-4 md:px-10 lg:my-24 lg:space-y-32">
          <FaultTeaser />

          {news.length > 0 && (
            <Section className="mx-auto max-w-7xl">
              <SectionHeader className="mt-0 mb-12 text-center">
                Neues vom Hardwaremarkt
              </SectionHeader>
              <Grid columns={3}>
                {news.map((item) => (
                  <NewsCard key={item.href} item={item} />
                ))}
              </Grid>
              <div className="mt-12 flex justify-center">
                <ButtonLink href="/news/">Alle News</ButtonLink>
              </div>
            </Section>
          )}

          {/* Am Handy weg: Die Kopfzeile bietet dieselben drei Wege */}
          <Section className="rounded-t-4xl bg-radial-primary px-0 pt-20 pb-8 max-sm:hidden md:px-8">
            <SectionHeader className="mt-0 mb-12 text-center">
              Such dir deinen Einstieg
            </SectionHeader>
            <Grid columns={3} size="wide" className="mx-auto w-7xl max-w-full">
              {PATHS.map(({ href, scene, title, text, cta }) => (
                <Card key={href} href={href} size="lg" variant="nested" border>
                  <CardHeader>
                    <CardBanner>
                      <Illustration scene={scene} cover />
                    </CardBanner>
                  </CardHeader>
                  <CardContent spacing="sm">
                    <CardTitle>{title}</CardTitle>
                    <CardParagraph>{text}</CardParagraph>
                  </CardContent>
                  <CardFooter>
                    <CardButtonFake withChevron>{cta}</CardButtonFake>
                  </CardFooter>
                </Card>
              ))}
            </Grid>
          </Section>
        </div>
      </MainArticle>
    </>
  )
}

export default Page

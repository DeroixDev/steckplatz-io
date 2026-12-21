import { ChevronDown } from "lucide-react"

import HubHero from "@/components/Hero/HubHero"
import Illustration from "@/components/Illustration"
import { ReadCount } from "@/components/Lesestand"
import MainArticle from "@/components/MainArticle"
import {
  Card,
  CardBanner,
  CardButtonFake,
  CardContent,
  CardFooter,
  CardHeader,
  CardLinkFake,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import { Grid } from "@/components/ui/grid"

import { cn } from "@/lib/utils/cn"

import {
  articleScene,
  categoryHref,
  categoryScene,
  GUIDE,
  type GuideSection,
  type SectionKey,
} from "@/data/guide"

import ArticleRow from "./ArticleRow"

import { getFinishedArticles } from "@/lib/content"

/** Hervorgehobenes Werkzeug je Bereich */
const SPOTLIGHT: Record<
  SectionKey,
  {
    href: string
    title: string
    text: string
    cta: string
    scene:
      "mainboard-oben" | "preise" | "bauen-cpu-kuehler-montieren" | "bluescreen"
  }
> = {
  grundlagen: {
    href: "/quiz/",
    title: "Sitzt das Wissen?",
    text: "Vier kurze Quizrunden zu Bauteilen, Zusammenbau, Kauf und Fehlersuche. Jede Antwort wird erklärt.",
    cta: "Quiz starten",
    scene: "mainboard-oben",
  },
  kaufen: {
    href: "/preise/",
    title: "Erst auf die Preise schauen",
    text: "Arbeitsspeicher und Grafikkarten sind gerade teuer. Die Preisseite zeigt Verlauf und Prognosen mit Quellen.",
    cta: "Preisentwicklung ansehen",
    scene: "preise",
  },
  bauen: {
    href: "/bauanleitung/",
    title: "Die 3D-Bauanleitung",
    text: "Jeder Handgriff als Bild, immer aus dem Winkel, aus dem du es am besten siehst. Ideal am Tablet neben dem offenen Gehäuse.",
    cta: "Bauanleitung öffnen",
    scene: "bauen-cpu-kuehler-montieren",
  },
  fehler: {
    href: "/fehlerfinder/",
    title: "Lieber geführt suchen?",
    text: "Der Fehlerfinder fragt nach Symptomen und nennt dir die wahrscheinlichste Ursache samt Prüfreihenfolge.",
    cta: "Fehlerfinder starten",
    scene: "bluescreen",
  },
}

const SectionHub = ({ section }: { section: GuideSection }) => {
  const hrefsOf = (category: GuideSection["categories"][number]) =>
    category.articles.map(
      ({ slug }) => `${categoryHref(section.key, category.slug)}${slug}/`
    )
  const artikelListe = (
    category: GuideSection["categories"][number],
    klasse: string
  ) => (
    <ul
      className={cn(
        "m-0 list-none overflow-hidden rounded-base border bg-background md:col-span-2",
        klasse
      )}
    >
      {category.articles.map((article) => {
        const href = `${categoryHref(section.key, category.slug)}${article.slug}/`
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
    </ul>
  )
  const finished = getFinishedArticles()
  const spotlight = SPOTLIGHT[section.key]
  const others = GUIDE.filter(({ key }) => key !== section.key)

  return (
    <>
      <HubHero
        scene={section.key}
        breadcrumbs={{ path: `/${section.key}/` }}
        title={section.title}
        description={section.description}
        buttons={[{ href: "#themen", content: "Themen ansehen" }]}
      />

      <main className="px-page py-page">
        <MainArticle as="article" className="space-y-space-4x">
          <section id="themen" className="space-y-8">
            <p className="max-w-3xl text-lg text-body-medium lg:text-xl">
              {section.intro}
            </p>
            <Grid columns={section.categories.length === 4 ? 4 : 3} size="slim">
              {section.categories.map((category) => (
                <Card
                  key={category.slug}
                  href={categoryHref(section.key, category.slug)}
                >
                  <CardHeader>
                    <CardBanner
                      background="none"
                      fit="cover"
                      className="aspect-5/2 h-auto"
                    >
                      <Illustration
                        scene={categoryScene(category.slug)}
                        cover
                      />
                    </CardBanner>
                  </CardHeader>
                  <CardContent>
                    <CardTitle>{category.title}</CardTitle>
                    <CardParagraph>{category.description}</CardParagraph>
                  </CardContent>
                  <CardFooter className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <CardButtonFake>
                      {category.articles.length} Artikel
                    </CardButtonFake>
                    <ReadCount hrefs={hrefsOf(category)} />
                  </CardFooter>
                </Card>
              ))}
            </Grid>
          </section>

          <Card
            href={spotlight.href}
            className="overflow-hidden bg-tint-primary md:flex-row md:items-center"
          >
            <CardContent className="lg:p-12">
              <CardTitle size="lg">{spotlight.title}</CardTitle>
              <CardParagraph className="max-w-xl md:text-lg">
                {spotlight.text}
              </CardParagraph>
              <CardButtonFake className="mt-4 w-fit">
                {spotlight.cta}
              </CardButtonFake>
            </CardContent>
            <Illustration
              scene={spotlight.scene}
              cover={spotlight.scene.startsWith("bauen-")}
              className={
                spotlight.scene.startsWith("bauen-")
                  ? "h-56 w-full shrink-0 max-md:order-first md:h-80 md:w-1/2"
                  : "h-56 shrink-0 p-6 max-md:order-first md:h-80 md:w-2/5"
              }
            />
          </Card>

          {section.categories.map((category) => (
            <section
              key={category.slug}
              id={category.slug}
              className="grid scroll-mt-28 gap-space-2x md:grid-cols-3"
            >
              <div className="h-fit space-y-2 md:sticky md:top-28">
                <h2>{category.title}</h2>
                <p className="text-body-medium">{category.description}</p>
                <ReadCount hrefs={hrefsOf(category)} />
              </div>
              {/* Am Handy eingeklappt, sonst wird die Seite zwölf Bildschirme lang */}
              <details className="group md:hidden">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between rounded-base border bg-background px-4 font-bold [&::-webkit-details-marker]:hidden">
                  {category.articles.length} Artikel anzeigen
                  <ChevronDown
                    className="size-5 transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                {artikelListe(category, "mt-2")}
              </details>
              {artikelListe(category, "max-md:hidden")}
            </section>
          ))}

          <section className="space-y-8">
            <h2>Weiter geht es mit</h2>
            <Grid columns={3}>
              {others.map(({ key, title, description }) => (
                <Card key={key} href={`/${key}/`}>
                  <CardContent>
                    <CardTitle>{title}</CardTitle>
                    <CardParagraph>{description}</CardParagraph>
                    <CardLinkFake withForwardArrow>Zum Bereich</CardLinkFake>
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

export default SectionHub

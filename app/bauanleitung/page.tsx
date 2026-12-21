import BuildResume from "@/components/Guide/BuildResume"
import BuildStepCard from "@/components/Guide/BuildStepCard"
import GuideView from "@/components/Guide/GuideView"
import PrintButton from "@/components/Guide/PrintButton"
import PrintSteps from "@/components/Guide/PrintSteps"
import HubHero from "@/components/Hero/HubHero"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import { ButtonLink } from "@/components/ui/buttons/Button"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema } from "@/lib/utils/schema"
import { getFullUrl } from "@/lib/utils/url"

import { BUILD_PHASES, BUILD_STEPS } from "@/data/build-steps"

const META = {
  path: "/bauanleitung/",
  title: "Bauanleitung in 3D",
  description: `Einen PC selbst bauen in ${BUILD_STEPS.length} interaktiven 3D-Schritten, vom Auspacken bis zum ersten Start.`,
}

export const metadata = getMetadata(META)

const Page = () => (
  <>
    {/* Im Druck nur die Fassung aus PrintSteps, ohne 3D und Bedienung */}
    <div className="contents print:hidden">
      <HubHero
        scene="bauen"
        breadcrumbs={{ path: "/bauanleitung/" }}
        title="PC bauen, Schritt für Schritt"
        description={`${BUILD_STEPS.length} Schritte vom Karton bis zum ersten Bild, alles in einer durchgehenden 3D-Werkstatt. Jeder Schritt läuft als Animation, du kannst anhalten und zurückspulen. Selbst Hand anlegen kannst du in der Trockenübung auf der Startseite.`}
        buttons={[
          { href: "#teile", content: "Los geht's" },
          { href: "/#trockenuebung", content: "Zur Trockenübung" },
        ]}
      />

      <main>
        <GuideView>
          <MainArticle
            as="article"
            className="space-y-16 px-4 py-10 lg:space-y-24 lg:p-0"
          >
            <JsonLd
              data={pageSchema({
                ...META,
                type: "HowTo",
                extra: {
                  step: BUILD_STEPS.map(({ id, title, text }, i) => ({
                    "@type": "HowToStep",
                    position: i + 1,
                    name: title,
                    text,
                    url: getFullUrl(`/bauanleitung/#${id}`),
                  })),
                },
              })}
            />
            <BuildResume />
            <p className="text-body-medium">
              Scroll durch die Schritte, die Werkstatt geht mit. Jeder neue
              Schritt läuft einmal bis zum Ende durch. Mit der Taste hältst du
              an, mit dem Regler spulst du zurück.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <PrintButton />
              <p className="m-0 max-w-xl flex-1 basis-60 text-sm text-body-medium">
                Für die Werkbank: alle Schritte mit Bild auf wenigen Seiten
                Papier. Einmal geladen, öffnet sich die Anleitung auch ohne
                Netz.
              </p>
            </div>
            {BUILD_PHASES.map(({ id, title, description, steps }, i) => (
              <section
                key={id}
                id={id}
                className="space-y-8 max-split:scroll-mt-[calc(9.5rem+var(--stage))]!"
              >
                <header className="space-y-2">
                  <p className="text-sm font-semibold tracking-wider text-primary-high-contrast uppercase">
                    Teil {i + 1}
                  </p>
                  <h2 className="text-4xl font-black lg:text-5xl">{title}</h2>
                  <p className="max-w-2xl text-lg text-body-medium">
                    {description}
                  </p>
                </header>
                {steps.map((step) => (
                  <BuildStepCard key={step.id} id={step.id} inGuide />
                ))}
              </section>
            ))}

            <section className="rounded-3xl bg-linear-to-b from-brand-700 to-brand-500 p-8 text-white md:p-12">
              <h2 className="text-3xl font-black text-white md:text-4xl">
                Er läuft. Und jetzt?
              </h2>
              <p className="mt-3 max-w-2xl text-lg text-white/90">
                Aktivier das Speicherprofil im BIOS, installier das
                Betriebssystem und prüf zum Schluss, ob alles stabil und kühl
                bleibt.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink
                  href="/bauen/erster-start/"
                  variant="outline"
                  className="border-white bg-white text-brand-700 hover-link:text-brand-700!"
                >
                  Erster Start
                </ButtonLink>
                <ButtonLink
                  href="/fehlerfinder/"
                  variant="outline"
                  className="border-white text-white hover-link:text-white!"
                >
                  Es läuft nicht
                </ButtonLink>
              </div>
            </section>
          </MainArticle>
        </GuideView>
      </main>
    </div>
    <PrintSteps />
  </>
)

export default Page

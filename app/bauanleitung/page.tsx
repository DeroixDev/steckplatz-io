import BuildProgress from "@/components/Guide/BuildProgress"
import BuildResume from "@/components/Guide/BuildResume"
import BuildStepCard from "@/components/Guide/BuildStepCard"
import HubHero from "@/components/Hero/HubHero"
import MainArticle from "@/components/MainArticle"
import { ButtonLink } from "@/components/ui/buttons/Button"

import { getMetadata } from "@/lib/utils/metadata"

import { BUILD_PHASES, BUILD_STEPS } from "@/data/build-steps"

export const metadata = getMetadata({
  path: "/bauanleitung/",
  title: "Bauanleitung in 3D",
  description: `Einen PC selbst bauen in ${BUILD_STEPS.length} animierten 3D-Schritten, vom Auspacken bis zum ersten Start.`,
})

const Page = () => (
  <>
    <HubHero
      scene="bauen"
      breadcrumbs={{ path: "/bauanleitung/" }}
      title="PC bauen, Schritt für Schritt"
      description={`${BUILD_STEPS.length} Schritte vom Karton bis zum ersten Bild, jeder als 3D-Animation. Tipp auf eine Nummer und du siehst genau die Stelle, auf die es ankommt.`}
      buttons={[
        { href: "#teile", content: "Los geht's" },
        { href: "/bauen/", content: "Alle Artikel" },
      ]}
    />

    <div className="lg:flex lg:gap-12 lg:px-page lg:py-page">
      <BuildProgress />

      <main className="min-w-0 flex-1 px-4 py-10 lg:p-0">
        <MainArticle className="max-w-4xl space-y-24">
          <BuildResume />
          <p className="text-body-medium">
            Die Kamera führt dich durch jeden Schritt. Du kannst jederzeit
            anhalten, zurückspulen und den Blick selbst drehen. Für freie Sicht
            sind Gehäuseteile manchmal ausgeblendet.
          </p>
          {BUILD_PHASES.map(({ id, title, description, steps }, i) => (
            <section key={id} id={id} className="scroll-mt-28 space-y-8">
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
                <BuildStepCard key={step.id} id={step.id} withLink />
              ))}
            </section>
          ))}

          <section className="rounded-3xl bg-linear-to-b from-brand-700 to-brand-500 p-8 text-white md:p-12">
            <h2 className="text-3xl font-black text-white md:text-4xl">
              Er läuft. Und jetzt?
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-white/90">
              Aktivier das Speicherprofil im BIOS, installier das Betriebssystem
              und prüf zum Schluss, ob alles stabil und kühl bleibt.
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
      </main>
    </div>
  </>
)

export default Page

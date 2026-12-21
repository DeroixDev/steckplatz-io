import PageHero from "@/components/Hero/PageHero"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import SearchPicture from "@/components/Tools/SearchPicture"
import InlineLink from "@/components/ui/Link"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema } from "@/lib/utils/schema"

import { SEARCH_ROUNDS_TEXT } from "@/data/suchbild"

const RUNDEN = SEARCH_ROUNDS_TEXT.length
const FEHLER = SEARCH_ROUNDS_TEXT.reduce((sum, r) => sum + r.faults.length, 0)

const META = {
  path: "/suchbild/",
  title: "Finde den Fehler",
  description: `Ein fertig gebauter PC in 3D mit versteckten Einbaufehlern: lose Stecker, falsche RAM-Slots, Folie auf dem Wärmepad, Kabel im Lüfter. Findest du alle ${FEHLER}?`,
}

export const metadata = getMetadata(META)

const Page = () => (
  <MainArticle>
    <JsonLd data={pageSchema({ ...META, type: "WebPage" })} />
    <PageHero
      breadcrumbs={{ path: "/suchbild/" }}
      title="Finde den Fehler"
      description={`In diesem PC stecken Fehler, die beim ersten Bau wirklich passieren. ${RUNDEN} Runden, je drei Fehler. Tippe sie an, und das Modell zeigt, wie es richtig aussieht.`}
      variant="no-divider"
      className="[&>div]:pb-0!"
    />
    <div className="space-y-12 px-page py-page lg:max-w-7xl">
      <SearchPicture />
      <section className="max-w-3xl space-y-4">
        <h2 className="text-2xl font-black">Alle Fehler zum Nachlesen</h2>
        <p className="text-body-medium">
          Ohne Spiel und ohne 3D: Was in den {RUNDEN} Runden versteckt ist und
          was es anrichtet. Den ganzen Bau Schritt für Schritt zeigt die{" "}
          <InlineLink href="/bauanleitung/">Bauanleitung in 3D</InlineLink>.
        </p>
        <details className="rounded-2xl border p-5">
          <summary className="cursor-pointer font-bold">
            Lösungen aufklappen
          </summary>
          {SEARCH_ROUNDS_TEXT.map(({ title, faults }, i) => (
            <div key={title} className="mt-5">
              <h3 className="text-lg">
                Runde {i + 1}: {title}
              </h3>
              <ul className="mt-2 space-y-2">
                {faults.map(({ id, title: name, text, href }) => (
                  <li key={id}>
                    <InlineLink href={href} className="font-bold">
                      {name}
                    </InlineLink>
                    : {text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </details>
      </section>
    </div>
  </MainArticle>
)

export default Page

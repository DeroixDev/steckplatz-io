import PageHero from "@/components/Hero/PageHero"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import TeileBrowser from "@/components/Tools/TeileBrowser"
import InlineLink from "@/components/ui/Link"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema } from "@/lib/utils/schema"

import { DATENSTAND_TEXT } from "@/data/teile"
import { TEILE_TABELLEN } from "@/data/teile/tabellen"

const META = {
  path: "/teile/",
  title: "Teiledatenbank",
  description: `Grafikkarten, Gehäuse, Kühler, Netzteile, Prozessoren, Mainboards, RAM und SSDs mit den Werten der Hersteller, durchsuchbar und jede Zeile mit Quelle. Stand ${DATENSTAND_TEXT}.`,
}

export const metadata = getMetadata(META)

const Page = () => (
  <MainArticle>
    <JsonLd data={pageSchema({ ...META, type: "CollectionPage" })} />
    <PageHero
      breadcrumbs={{ path: "/teile/" }}
      title="Teiledatenbank"
      description={`Echte Teile mit den Werten der Hersteller. Planer und 3D-Sandkasten rechnen damit. Stand ${DATENSTAND_TEXT}, jede Zeile verlinkt ihre Quelle.`}
      variant="no-divider"
      className="[&>div]:pb-0!"
    />
    <div className="space-y-8 px-page py-page lg:max-w-7xl">
      <p className="max-w-3xl text-body-medium">
        Maße stehen so da, wie der Hersteller sie angibt. Achte bei Gehäusen auf
        Einschränkungen, etwa weniger Platz mit Radiator vorn. Ausprobieren geht
        im <InlineLink href="/planer/">PC-Planer</InlineLink> und im{" "}
        <InlineLink href="/3d-pc/">3D-Sandkasten</InlineLink>. Die Datenbank
        wächst: neue Teile kommen mit dem nächsten Datenstand dazu.
      </p>

      <TeileBrowser kategorien={TEILE_TABELLEN} />
    </div>
  </MainArticle>
)

export default Page

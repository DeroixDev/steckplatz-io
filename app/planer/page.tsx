import PageHero from "@/components/Hero/PageHero"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import PcPlanner from "@/components/Tools/PcPlanner"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema } from "@/lib/utils/schema"

const META = {
  path: "/planer/",
  title: "PC-Planer",
  description:
    "Prüf vor dem Bestellen, ob deine PC-Teile zusammenpassen und welches Netzteil du brauchst.",
}

export const metadata = getMetadata(META)

const Page = () => (
  <MainArticle>
    <JsonLd data={pageSchema({ ...META, type: "WebPage" })} />
    <PageHero
      breadcrumbs={{ path: "/planer/" }}
      title="PC-Planer"
      description="Trag die Werte aus den Datenblättern ein. Du siehst sofort, was nicht zusammenpasst und wie stark das Netzteil sein muss."
      variant="no-divider"
      className="[&>div]:pb-0!"
    />
    <div className="space-y-8 px-page py-page">
      <PcPlanner />
      <p className="max-w-3xl text-sm text-body-medium">
        Geprüft werden die häufigsten Stolperfallen, nicht jede Kombination.
        Unterstützt der Kühler deinen Sockel? Passen hohe RAM-Riegel darunter?
        Das steht nur beim Hersteller. Deine Eingaben bleiben in diesem Browser.
      </p>
    </div>
  </MainArticle>
)

export default Page

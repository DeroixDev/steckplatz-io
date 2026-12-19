import PageHero from "@/components/Hero/PageHero"
import MainArticle from "@/components/MainArticle"
import PcViewer from "@/components/Pc3d/PcViewer"

import { getMetadata } from "@/lib/utils/metadata"

export const metadata = getMetadata({
  path: "/3d-pc/",
  title: "PC in 3D",
  description:
    "Ein PC zum Drehen, Auseinanderziehen und Umbauen. Vergleich sechs Gehäuse, drei Kühler und vier Grafikkarten samt Luftstrom.",
})

const Page = () => (
  <MainArticle>
    <PageHero
      breadcrumbs={{ path: "/3d-pc/" }}
      title="PC in 3D"
      description="Dreh ihn, zieh ihn auseinander und tausch Gehäuse, Kühler, Grafikkarte und Lüfter. Du siehst sofort, was das mit Luftstrom und Temperatur macht."
      variant="no-divider"
      className="[&>div]:pb-0!"
    />
    <div className="px-page py-page">
      <PcViewer />
      <p className="mt-6 max-w-3xl text-sm text-body-medium">
        Alle Gehäuse, Boards und Teile sind in echten Maßen gebaut. Es sind
        eigene Entwürfe ohne Vorbild eines bestimmten Herstellers. Deins kann
        anders aussehen, die wichtigen Merkmale sitzen aber an denselben
        Stellen.
      </p>
    </div>
  </MainArticle>
)

export default Page

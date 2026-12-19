import PageHero from "@/components/Hero/PageHero"
import MainArticle from "@/components/MainArticle"
import PcViewer from "@/components/Pc3d/PcViewer"

import { getMetadata } from "@/lib/utils/metadata"

export const metadata = getMetadata({
  path: "/3d-pc/",
  title: "PC in 3D",
  description:
    "Ein fertiger PC zum Drehen, Auseinanderziehen und Antippen. Lern jedes Bauteil von allen Seiten kennen.",
})

const Page = () => (
  <MainArticle>
    <PageHero
      breadcrumbs={{ path: "/3d-pc/" }}
      title="PC in 3D"
      description="Dreh ihn, zieh ihn auseinander und schau dir jedes Teil einzeln an, bevor du das echte in der Hand hast."
      variant="no-divider"
      className="[&>div]:pb-0!"
    />
    <div className="px-page py-page">
      <PcViewer />
      <p className="mt-6 max-w-3xl text-sm text-body-medium">
        Gezeigt wird ein typischer ATX-PC in echten Maßen. Die Teile sind eigene
        Entwürfe ohne Vorbild eines bestimmten Herstellers. Deins kann anders
        aussehen, die wichtigen Merkmale sitzen aber an denselben Stellen.
      </p>
    </div>
  </MainArticle>
)

export default Page

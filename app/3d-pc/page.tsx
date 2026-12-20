import PageHero from "@/components/Hero/PageHero"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import PcViewer from "@/components/Pc3d/PcViewer"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema } from "@/lib/utils/schema"

const META = {
  path: "/3d-pc/",
  title: "PC in 3D",
  description:
    "Ein 3D-Sandkasten für deinen PC: Gehäuse, Kühler, Grafikkarte nach Maß, Riser, RAM, Netzteil, Kabel und Licht frei kombinieren. Die Passprüfung zeigt, was nicht passt.",
}

export const metadata = getMetadata(META)

const Page = () => (
  <MainArticle>
    <JsonLd data={pageSchema({ ...META, type: "WebPage" })} />
    <PageHero
      breadcrumbs={{ path: "/3d-pc/" }}
      title="PC in 3D"
      description="Ein Sandkasten zum Rumspielen. Bau eine Grafikkarte nach Maß, stell sie per Riser senkrecht, wähl Kabelfarben und Licht. Du siehst sofort, ob alles passt und was das mit Luftstrom und Temperatur macht."
      variant="no-divider"
      className="[&>div]:pb-0!"
    />
    <div className="px-page py-page">
      <PcViewer />
      <p className="mt-6 max-w-3xl text-sm text-body-medium">
        Alle Gehäuse, Boards und Teile sind in echten Maßen gebaut. Es sind
        eigene Entwürfe ohne Vorbild eines bestimmten Herstellers. Deins kann
        anders aussehen, die wichtigen Merkmale sitzen aber an denselben
        Stellen. Die Passprüfung rechnet mit Hüllmaßen und etwas Luft für
        Stecker und Kabel. Bei knappen Werten zählen die Angaben im Datenblatt
        deiner Teile.
      </p>
    </div>
  </MainArticle>
)

export default Page

import { ShieldAlert } from "lucide-react"

import PageHero from "@/components/Hero/PageHero"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import FaultFinder from "@/components/Tools/FaultFinder"
import { Alert, AlertContent, AlertTitle } from "@/components/ui/alert"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema } from "@/lib/utils/schema"

const META = {
  path: "/fehlerfinder/",
  title: "Fehlerfinder",
  description:
    "Ein paar Fragen zum Symptom, dann weißt du, welche Ursache am wahrscheinlichsten ist und was du prüfen solltest.",
}

export const metadata = getMetadata(META)

const Page = () => (
  <MainArticle>
    <JsonLd data={pageSchema({ ...META, type: "WebPage" })} />
    <PageHero
      breadcrumbs={{ path: "/fehlerfinder/" }}
      title="Fehlerfinder"
      description="Beantworte ein paar Fragen. Am Ende weißt du, wo du ansetzen musst und in welcher Reihenfolge du prüfst."
      variant="no-divider"
      className="[&>div]:pb-0!"
    />
    <div className="space-y-8 px-page py-page lg:max-w-7xl">
      <FaultFinder />
      <Alert variant="warning">
        <ShieldAlert className="size-6 shrink-0 self-start" aria-hidden />
        <AlertContent>
          <AlertTitle>Vor jedem Handgriff im Gehäuse</AlertTitle>
          <span>
            Netzteil ausschalten, Stecker ziehen und den Einschalter einmal
            drücken, damit Restladung abfließt. Das Netzteil selbst niemals
            öffnen, darin bleibt auch ohne Stecker gefährliche Spannung.
          </span>
        </AlertContent>
      </Alert>
    </div>
  </MainArticle>
)

export default Page

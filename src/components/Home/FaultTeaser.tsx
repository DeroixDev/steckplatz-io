import { Check } from "lucide-react"

import Illustration from "@/components/Illustration"
import { ButtonLink } from "@/components/ui/buttons/Button"
import { Section, SectionHeader, SectionTag } from "@/components/ui/section"

import FloatingCard from "./FloatingCard"

const FaultTeaser = () => (
  <Section
    variant="responsiveFlex"
    className="justify-between py-12 md:items-center"
  >
    <div className="relative shrink-0 md:w-96 lg:w-128">
      <Illustration
        scene="fehler"
        cover
        className="h-96 w-full rounded-4xl object-[78%_50%] md:h-125 lg:h-160"
      />
      <FloatingCard className="absolute start-4 top-6 z-10 shadow-lg md:-start-4 md:top-12">
        <p className="text-lg font-bold lg:text-2xl">Kein Bild</p>
        <p className="mt-1 text-sm text-body-medium">Lüfter drehen sich</p>
      </FloatingCard>
      <FloatingCard className="absolute end-4 bottom-6 z-10 shadow-lg md:-end-6 md:bottom-12">
        <p className="text-lg font-bold lg:text-2xl">RAM neu eingesetzt</p>
        <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-success">
          <Check className="size-4" aria-hidden /> Läuft wieder
        </p>
      </FloatingCard>
    </div>

    <div className="flex max-w-2xl flex-1 flex-col gap-6 pt-4 md:gap-8 md:pt-0">
      <div className="flex flex-col gap-2">
        <SectionTag variant="plain">Wenn etwas hakt</SectionTag>
        <SectionHeader className="mt-0! mb-0!">
          Vom Symptom zur Ursache
        </SectionHeader>
      </div>
      <div className="flex flex-col gap-6 text-lg leading-relaxed text-body-medium lg:text-2xl lg:leading-relaxed">
        <p>
          Die meisten Fehler nach dem Zusammenbau sind keine Defekte, sondern
          ein loser Stecker oder ein Riegel, der nicht ganz eingerastet ist.
        </p>
        <p>
          Der Fehlerfinder stellt dir ein paar Fragen und sagt dann, was du in
          welcher Reihenfolge prüfst.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/fehlerfinder/" size="lg">
          Fehler eingrenzen
        </ButtonLink>
        <ButtonLink href="/fehlercodes/" size="lg" variant="outline">
          LED- und Piepcodes
        </ButtonLink>
        <ButtonLink href="/suchbild/" size="lg" variant="outline">
          Finde den Fehler in 3D
        </ButtonLink>
      </div>
    </div>
  </Section>
)

export default FaultTeaser

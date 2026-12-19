import { CircleCheck, Rotate3d } from "lucide-react"

import PartImage from "@/components/Pc3d/PartImage"
import { ButtonLink } from "@/components/ui/buttons/Button"
import { Section } from "@/components/ui/section"

const CHECKS = [
  "Sockel und RAM-Typ",
  "Platz für Karte und Kühler",
  "Leistung und Stecker des Netzteils",
]

/** 3D-PC und Planer als die beiden Werkzeuge zum Ausprobieren */
const ToolTeaser = () => (
  <Section className="mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-[3fr_2fr] lg:gap-8">
    <div className="relative grid overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_70%_45%,#2f5f60,#12282b_60%,#0a1618)] text-white md:grid-cols-2">
      <div className="flex flex-col items-start gap-5 p-8 md:p-10">
        <h2 className="m-0 text-4xl font-black text-white lg:text-5xl">
          Einmal ganz herum
        </h2>
        <p className="m-0 text-lg text-white/85">
          Dreh den fertigen PC, zieh ihn auseinander und nimm jedes Teil einzeln
          in die Hand.
        </p>
        <ButtonLink href="/3d-pc/" size="lg" className="mt-auto">
          <Rotate3d /> PC in 3D öffnen
        </ButtonLink>
      </div>
      <PartImage
        name="pc"
        alt="Fertiger PC mit Glasseite, Turmkühler, Grafikkarte und Beleuchtung"
        className="h-80 w-full px-6 pb-8 md:h-full md:max-h-120 md:p-6 md:ps-0"
      />
    </div>

    <div className="flex flex-col items-start gap-5 rounded-3xl border bg-background p-8 md:p-10">
      <h2 className="m-0 text-4xl font-black lg:text-5xl">Passt das?</h2>
      <p className="m-0 text-lg text-body-medium">
        Der Planer prüft deine Teile, bevor du bestellst.
      </p>
      <ul className="m-0 flex list-none flex-col gap-3">
        {CHECKS.map((item) => (
          <li key={item} className="m-0 flex items-center gap-3 font-bold">
            <CircleCheck className="size-6 shrink-0 text-primary" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
      <ButtonLink
        href="/planer/"
        size="lg"
        variant="outline"
        className="mt-auto"
      >
        Zum PC-Planer
      </ButtonLink>
    </div>
  </Section>
)

export default ToolTeaser

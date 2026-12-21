import { ChevronNext } from "@/components/Chevron"
import PartImage, { type PartImageName } from "@/components/Pc3d/PartImage"
import { ButtonLink } from "@/components/ui/buttons/Button"
import { BaseLink } from "@/components/ui/Link"
import { Section, SectionHeader } from "@/components/ui/section"

import { cn } from "@/lib/utils/cn"

const K = "/grundlagen/komponenten"

const SMALL: {
  title: string
  text: string
  href: string
  image: PartImageName
}[] = [
  {
    title: "Arbeitsspeicher",
    text: "Der Schreibtisch deines PCs: je größer, desto mehr liegt griffbereit.",
    href: `${K}/arbeitsspeicher/`,
    image: "ram",
  },
  {
    title: "Mainboard",
    text: "Verbindet alles und entscheidet, was du später aufrüsten kannst.",
    href: `${K}/mainboard/`,
    image: "mainboard",
  },
  {
    title: "SSD",
    text: "Macht den spürbarsten Unterschied beim Starten und Laden.",
    href: `${K}/ssd-und-hdd/`,
    image: "ssd",
  },
  {
    title: "Netzteil",
    text: "Hier zu sparen gefährdet alle anderen Teile.",
    href: `${K}/netzteil/`,
    image: "netzteil",
  },
  {
    title: "Kühlung",
    text: "Leise oder kühl? Mit dem richtigen Kühler beides.",
    href: `${K}/kuehlung/`,
    image: "kuehler",
  },
  {
    title: "Gehäuse",
    text: "Guter Luftstrom schlägt buntes Licht.",
    href: `${K}/gehaeuse/`,
    image: "gehaeuse",
  },
]

// Am Handy eine wischbare Reihe statt acht gestapelter Kacheln
const tile =
  "group relative flex overflow-hidden rounded-3xl no-underline transition-shadow hover:shadow-xl focus-visible:outline-4 focus-visible:outline-primary-hover max-sm:w-[78%] max-sm:shrink-0 max-sm:snap-start"

const ComponentGrid = () => (
  <Section className="rounded-none bg-background-highlight py-20 max-sm:py-12 lg:py-24">
    <div className="mx-auto max-w-7xl px-4">
      <div className="mb-16 flex flex-col items-center gap-4 text-center max-sm:mb-8">
        <SectionHeader className="mt-0 mb-0">Acht Teile, ein PC</SectionHeader>
        <p className="max-w-xl text-lg text-body-medium">
          Jedes hat genau eine Hauptaufgabe. Wenn du die kennst, ergibt der Rest
          plötzlich Sinn.
        </p>
      </div>

      <div className="grid gap-6 max-sm:-mx-4 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:[scrollbar-width:none] max-sm:gap-3 max-sm:overflow-x-auto max-sm:px-4 max-sm:pb-2 lg:grid-cols-12 lg:gap-8">
        <BaseLink
          href={`${K}/grafikkarte/`}
          className={cn(
            tile,
            "min-h-80 flex-col bg-linear-to-b from-brand-700 to-brand-500 p-8 text-white hover:text-white max-sm:min-h-0 lg:col-span-7"
          )}
        >
          <span className="text-4xl font-black lg:text-5xl">Grafikkarte</span>
          <span className="mt-4 max-w-md text-lg text-white/90">
            Berechnet jedes Bild, das du siehst. In Spielen bestimmt sie die
            Leistung und meistens auch den Preis des ganzen PCs.
          </span>
          <PartImage
            name="grafikkarte"
            className="mt-6 -mb-2 h-52 w-full transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none max-sm:h-36 lg:h-72"
          />
        </BaseLink>

        <BaseLink
          href={`${K}/prozessor/`}
          className={cn(
            tile,
            "min-h-80 flex-col border bg-background p-8 text-body hover:text-body max-sm:min-h-0 lg:col-span-5 dark:bg-linear-to-b dark:from-brand-900 dark:to-brand-700"
          )}
        >
          <span className="text-4xl font-black lg:text-5xl">Prozessor</span>
          <span className="mt-4 max-w-sm text-body-medium">
            Führt Programme aus, verteilt die Arbeit und sagt der Grafikkarte,
            was sie zeichnen soll.
          </span>
          <PartImage
            name="cpu"
            className="mt-6 h-52 w-full transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none max-sm:h-36 lg:mt-auto lg:h-60"
          />
        </BaseLink>

        {SMALL.map(({ title, text, href, image }) => (
          <BaseLink
            key={href}
            href={href}
            className={cn(
              tile,
              "flex-col border bg-background p-6 text-body hover:text-body md:p-8 lg:col-span-4 dark:bg-linear-to-b dark:from-brand-900 dark:to-brand-700"
            )}
          >
            <span className="text-3xl font-black">{title}</span>
            <span className="mt-3 text-body-medium">{text}</span>
            <PartImage
              name={image}
              className="mt-auto h-56 w-full pt-6 transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none max-sm:h-36"
            />
          </BaseLink>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <ButtonLink href="/grundlagen/einstieg/was-steckt-im-pc/" size="lg">
          Was steckt in einem PC? <ChevronNext />
        </ButtonLink>
      </div>
    </div>
  </Section>
)

export default ComponentGrid

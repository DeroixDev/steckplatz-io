"use client"

import { SwiperSlide } from "swiper/react"

import Illustration, { type SceneName } from "@/components/Illustration"
import { LinkWithArrow } from "@/components/ui/Link"
import { SectionHeader, SectionTag } from "@/components/ui/section"
import {
  Swiper,
  SwiperContainer,
  SwiperNavigation,
} from "@/components/ui/swiper"

import FloatingCard from "./FloatingCard"

type Slide = {
  tag: string
  title: string
  text: string[]
  href: string
  cta: string
  scene: SceneName
  before: [label: string, value: string]
  after: [label: string, value: string]
}

const SLIDES: Slide[] = [
  {
    tag: "Bauen",
    title: "Sieh genau, wo du hinfassen musst",
    text: [
      "Alle Schritte spielen in einer 3D-Werkstatt ohne Schnitte. Jeder Schritt läuft von selbst durch, du kannst anhalten und zurückspulen. Der Blick steht immer so, dass du den Handgriff erkennst.",
    ],
    href: "/bauanleitung/",
    cta: "Zur Bauanleitung",
    scene: "start-bauen",
    before: ["Nach Gefühl", "Sitzt der Riegel?"],
    after: ["Mit Anleitung", "Klick an beiden Seiten"],
  },
  {
    tag: "Kaufen",
    title: "Gib Geld dort aus, wo du es merkst",
    text: [
      "Erst der Zweck, dann das Budget, dann die Teile. So landet kein Geld in Ausstattung, die du nie benutzt.",
    ],
    href: "/kaufen/",
    cta: "Zur Kaufberatung",
    scene: "start-kaufen",
    before: ["Nach Datenblatt", "Teurer als nötig"],
    after: ["Nach Bedarf", "Passt und reicht"],
  },
  {
    tag: "Fehler finden",
    title: "Grenz ein, statt Teile zu tauschen",
    text: [
      "Kein Bild, ein Bluescreen oder ein Absturz im Spiel haben jeweils typische Ursachen. Du prüfst sie der Reihe nach, die einfachste zuerst.",
    ],
    href: "/fehlerfinder/",
    cta: "Fehlerfinder starten",
    scene: "start-fehler",
    before: ["Auf Verdacht", "Neues Netzteil bestellt"],
    after: ["Systematisch", "Kabel umgesteckt"],
  },
]

const Cards = ({ before, after }: Pick<Slide, "before" | "after">) => (
  <>
    <FloatingCard>
      <span className="text-sm font-semibold tracking-wider text-body-medium uppercase">
        {before[0]}
      </span>
      <span className="text-2xl font-bold">{before[1]}</span>
    </FloatingCard>
    <FloatingCard variant="primary">
      <span className="text-sm font-semibold tracking-wider uppercase">
        {after[0]}
      </span>
      <span className="text-2xl font-bold">{after[1]}</span>
    </FloatingCard>
  </>
)

const TopicCarousel = () => (
  <section
    className="w-full py-12"
    aria-roledescription="Karussell"
    aria-label="Was dich hier erwartet"
  >
    <SwiperContainer className="[&_.swiper]:flex! [&_.swiper]:flex-col [&_.swiper]:gap-6">
      <Swiper navigationPlacement="bottom" spaceBetween={32}>
        {SLIDES.map((slide) => (
          <SwiperSlide key={slide.href}>
            <div className="flex w-full flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-16">
              <div className="order-2 flex flex-col gap-6 md:order-1 md:max-w-xl md:gap-10">
                <div className="flex flex-col gap-2">
                  <SectionTag variant="plain">{slide.tag}</SectionTag>
                  <SectionHeader className="mt-0! mb-0!">
                    {slide.title}
                  </SectionHeader>
                </div>
                {slide.text.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-lg leading-relaxed text-body-medium lg:text-2xl lg:leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
                <LinkWithArrow href={slide.href}>{slide.cta}</LinkWithArrow>
                <div className="flex flex-col gap-4 md:hidden">
                  <Cards {...slide} />
                </div>
              </div>

              <div className="relative order-1 shrink-0 md:order-2 md:w-96 lg:w-128">
                <Illustration
                  scene={slide.scene}
                  cover
                  className="aspect-3/2 w-full rounded-4xl md:aspect-auto md:h-125 lg:h-160"
                />
                <div className="absolute -start-12 bottom-10 z-10 hidden w-80 flex-col gap-5 md:flex">
                  <Cards {...slide} />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
        <SwiperNavigation prevLabel="Zurück" nextLabel="Weiter" />
      </Swiper>
    </SwiperContainer>
  </section>
)

export default TopicCarousel

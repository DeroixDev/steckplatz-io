import Illustration from "@/components/Illustration"
import Morpher from "@/components/Morpher"

import StartDialog from "./StartDialog"

const WORDS = [
  "Teile verstehen",
  "Richtig kaufen",
  "Selbst bauen",
  "Fehler finden",
]

const HomeHero = () => (
  <section className="w-full">
    <Illustration
      scene="home"
      cover
      priority
      className="h-[clamp(200px,calc(100svh-25.75rem),260px)] w-full md:h-[clamp(240px,calc(100svh-25.75rem),400px)] lg:h-[clamp(350px,calc(100svh-25.75rem),540px)]"
    />

    <div className="flex flex-col items-center gap-4 px-4 py-12 text-center lg:py-16">
      <p className="text-md text-primary">
        <span className="sr-only">{WORDS.join(", ")}</span>
        <span aria-hidden>
          <Morpher words={WORDS} charSet="abcdxyz01234567{}%$?!" />
        </span>
      </p>
      <h1 className="max-w-4xl text-5xl leading-[1.1] font-black text-balance md:text-6xl lg:text-7xl lg:leading-none">
        Bau den PC, der zu dir passt
      </h1>
      <p className="mb-4 max-w-3xl text-lg leading-relaxed text-pretty text-body-medium md:text-2xl md:leading-relaxed">
        Lerne, was jedes Teil macht, kauf ohne Fehlgriff, bau Schritt für
        Schritt zusammen und finde den Fehler, wenn mal etwas hakt.
      </p>
      <StartDialog />
    </div>
  </section>
)

export default HomeHero

import Illustration from "@/components/Illustration"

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

    <div className="mx-auto flex max-w-screen-2xl flex-col items-start gap-5 px-page py-12 lg:py-16">
      {/* Vier Kontakte wie an einer Steckleiste */}
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {WORDS.map((word) => (
          <li
            key={word}
            className="m-0 flex items-center gap-2 rounded-md border border-copper-500/40 bg-copper-500/10 px-2.5 py-1 font-mono text-xs font-bold tracking-wide text-copper-700 dark:text-copper-300"
          >
            <span
              aria-hidden
              className="size-1.5 rounded-[1px] bg-copper-500"
            />
            {word}
          </li>
        ))}
      </ul>
      <h1 className="max-w-4xl text-5xl leading-[1.05] font-black tracking-tight text-balance md:text-6xl lg:text-7xl">
        Bau den PC, der zu dir passt
      </h1>
      <p className="mb-2 max-w-3xl border-s-4 border-primary ps-4 text-lg leading-relaxed text-pretty text-body-medium md:text-2xl md:leading-relaxed">
        Lerne, was jedes Teil macht, kauf ohne Fehlgriff, bau Schritt für
        Schritt zusammen und finde den Fehler, wenn mal etwas hakt.
      </p>
      <StartDialog />
    </div>
  </section>
)

export default HomeHero

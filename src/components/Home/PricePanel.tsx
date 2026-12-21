import Illustration from "@/components/Illustration"
import { ButtonLink } from "@/components/ui/buttons/Button"
import { Section, SectionHeader } from "@/components/ui/section"

import { formatDate } from "@/lib/utils/date"
import { formatEuro, numberToPercent } from "@/lib/utils/numbers"

import { GPU_PRICES, lowest, RAM_PRICES } from "@/data/prices"

const PricePanel = () => {
  const ram = RAM_PRICES.ranges[RAM_PRICES.ranges.length - 1]
  const ramBefore = RAM_PRICES.ranges[0]
  const gpu = GPU_PRICES.series.find(({ name }) => name === "RTX 5070")!
  const [first, last] = [gpu.points[0], gpu.points[gpu.points.length - 1]]

  const facts = [
    {
      label: RAM_PRICES.product,
      value: `ab ${formatEuro(ram.low)}`,
      text: `${ramBefore.label} waren es noch ${ramBefore.low} bis ${formatEuro(ramBefore.high)}.`,
    },
    {
      // Zeitraum immer dazu, sonst widerspricht die Zahl Meldungen mit anderem Stichtag
      label: `${gpu.name}, seit ${formatDate(first.date, { day: undefined, year: undefined })}`,
      value: numberToPercent(lowest(last) / lowest(first) - 1, {
        signDisplay: "always",
      }),
      text: `Von ${formatEuro(lowest(first))} im ${formatDate(first.date, { day: undefined })} auf ${formatEuro(lowest(last))}.`,
    },
    {
      label: "Entspannung",
      value: "ab Ende 2027",
      text: "So lautet die aktuelle Prognose von TrendForce für Arbeitsspeicher.",
    },
  ]

  return (
    <Section className="mx-auto max-w-7xl">
      <div className="flex flex-col gap-6 rounded-3xl bg-linear-to-b from-brand-700 to-brand-500 p-6 text-white shadow-xl md:gap-8 md:p-12">
        <div className="flex items-center justify-between gap-12">
          <div className="flex flex-col gap-3">
            <SectionHeader className="my-0 text-4xl leading-tight text-white lg:text-5xl">
              Teile sind gerade teuer. Kauf mit Plan.
            </SectionHeader>
            <p className="max-w-3xl text-lg text-white/90">
              Rechenzentren für KI kaufen den Speichermarkt leer, und das spürst
              du bei RAM, SSDs und Grafikkarten. Umso wichtiger ist, dass jeder
              Euro im richtigen Teil landet.
            </p>
          </div>
          <Illustration
            scene="preise"
            className="hidden h-44 w-auto shrink-0 lg:block"
          />
        </div>

        <dl className="m-0 grid gap-x-8 border-t border-white/40 md:grid-cols-3">
          {facts.map(({ label, value, text }) => (
            <div
              key={label}
              className="flex flex-col gap-1 border-b border-white/20 py-4 last:border-b-0 md:border-b-0 md:pb-0"
            >
              <dt className="text-sm font-semibold tracking-wider text-white/80 uppercase">
                {label}
              </dt>
              <dd className="m-0 text-2xl font-black lg:text-3xl">{value}</dd>
              <dd className="m-0 max-w-[34ch] text-sm text-white/85">{text}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-3">
          <ButtonLink
            href="/preise/"
            variant="outline"
            className="border-white bg-white text-brand-700 hover-link:text-brand-700!"
          >
            Preisentwicklung
          </ButtonLink>
          <ButtonLink
            href="/kaufen/planung/budget-aufteilen/"
            variant="outline"
            className="border-white text-white hover-link:text-white!"
          >
            Budget aufteilen
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}

export default PricePanel

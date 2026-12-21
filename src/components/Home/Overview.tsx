import { BookOpen, Images, SpellCheck } from "lucide-react"

import { Section, SectionHeader, SectionTag } from "@/components/ui/section"

import { BUILD_STEPS } from "@/data/build-steps"
import { GLOSSARY } from "@/data/glossary"
import { ARTICLES } from "@/data/guide"

const FACTS = [
  { Icon: BookOpen, value: ARTICLES.length, label: "Artikelthemen" },
  { Icon: Images, value: BUILD_STEPS.length, label: "Bauschritte in 3D" },
  { Icon: SpellCheck, value: GLOSSARY.length, label: "erklärte Begriffe" },
]

const Overview = () => (
  <Section className="flex flex-col gap-10 py-12 lg:flex-row lg:items-center lg:justify-between">
    <div className="flex max-w-3xl flex-col gap-8">
      <div className="flex flex-col gap-2">
        <SectionTag variant="plain">Verstehen statt nachbauen</SectionTag>
        <SectionHeader className="mt-0! mb-0!">
          Ein PC ist kein Hexenwerk
        </SectionHeader>
      </div>
      <p className="text-lg leading-relaxed text-body-medium lg:text-2xl lg:leading-relaxed">
        Acht Bauteile, ein Schraubendreher, ein ruhiger Nachmittag. Wer weiß,
        warum ein Teil wo sitzt, braucht keine Einkaufsliste aus dem Forum und
        keine Angst vor dem ersten Einschalten.
      </p>
    </div>

    <div className="flex items-center gap-20">
      <div className="hidden h-64 w-px bg-border lg:block" />
      <dl className="m-0 flex flex-col gap-8 lg:w-72">
        {FACTS.map(({ Icon, value, label }) => (
          // dt und dd direkt im div unter dl, so verlangt es HTML
          <div key={label} className="flex flex-col-reverse">
            <dt className="ps-11 text-body-medium">{label}</dt>
            <dd className="m-0 flex items-center gap-3 text-4xl leading-tight font-bold tabular-nums">
              <Icon
                className="size-8 shrink-0 text-body-medium"
                strokeWidth={1.5}
                aria-hidden
              />
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
)

export default Overview

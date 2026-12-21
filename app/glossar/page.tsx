import GlossarSuche from "@/components/Glossary/GlossarSuche"
import PageHero from "@/components/Hero/PageHero"
import IdAnchor from "@/components/IdAnchor"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import TableOfContents from "@/components/TableOfContents"
import { LinkWithArrow } from "@/components/ui/Link"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema } from "@/lib/utils/schema"
import { getFullUrl } from "@/lib/utils/url"

import { GLOSSARY, type GlossaryTerm } from "@/data/glossary"

const META = {
  path: "/glossar/",
  title: "Glossar",
  description: `${GLOSSARY.length} PC-Begriffe kurz und verständlich erklärt, von 80 PLUS bis Wi-Fi 7.`,
}

export const metadata = getMetadata(META)

const letterOf = (term: string) => {
  const first = term[0].normalize("NFD")[0].toUpperCase()
  return /[A-Z]/.test(first) ? first : "0-9"
}

const groups = [...GLOSSARY]
  .sort((a, b) => a.term.localeCompare(b.term, "de"))
  .reduce<Map<string, GlossaryTerm[]>>((map, entry) => {
    const letter = letterOf(entry.term)
    return map.set(letter, [...(map.get(letter) ?? []), entry])
  }, new Map())

const toc = [...groups.keys()].map((letter) => ({
  title: letter,
  url: `#buchstabe-${letter.toLowerCase()}`,
}))

const Page = () => (
  <>
    <PageHero
      breadcrumbs={{ path: "/glossar/" }}
      title="Glossar"
      description="Begriffe, die in Datenblättern und Foren ständig vorkommen, in einem oder zwei Sätzen erklärt."
      variant="no-divider"
    />
    <main className="px-page pb-page">
      <div className="flex w-full justify-between gap-x-space-3x max-lg:flex-col">
        <TableOfContents items={toc} isMobile />
        <MainArticle as="article" className="flow max-w-3xl flex-1">
          <JsonLd
            data={pageSchema({
              ...META,
              type: "DefinedTermSet",
              extra: {
                hasDefinedTerm: GLOSSARY.map(({ id, term, definition }) => ({
                  "@type": "DefinedTerm",
                  name: term,
                  description: definition,
                  url: getFullUrl(`/glossar/#${id}`),
                })),
              },
            })}
          />
          <GlossarSuche total={GLOSSARY.length} />
          {[...groups].map(([letter, entries]) => (
            <section key={letter} data-glossar-buchstabe>
              <h2
                id={`buchstabe-${letter.toLowerCase()}`}
                data-group
                className="group relative scroll-mt-28"
              >
                {letter}
              </h2>
              {entries.map(({ id, term, definition, href }) => (
                <div key={id} className="mb-10 space-y-2" data-glossar>
                  <h3
                    id={id}
                    data-group
                    className="group relative scroll-mt-28"
                  >
                    <IdAnchor id={id} />
                    {term}
                  </h3>
                  <p className="m-0">{definition}</p>
                  {href && (
                    <LinkWithArrow href={href} className="text-sm">
                      Mehr dazu
                    </LinkWithArrow>
                  )}
                </div>
              ))}
            </section>
          ))}
        </MainArticle>
        <TableOfContents items={toc} />
      </div>
    </main>
  </>
)

export default Page

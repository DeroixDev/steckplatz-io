import { ShieldAlert } from "lucide-react"

import PageHero from "@/components/Hero/PageHero"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import CodeLookup from "@/components/Tools/CodeLookup"
import { Alert, AlertContent, AlertTitle } from "@/components/ui/alert"
import InlineLink from "@/components/ui/Link"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema } from "@/lib/utils/schema"

import { BEEPS, BLINKS, CODE_SOURCES, LEDS, POST_CODES } from "@/data/codes"

const PATH = "/fehlercodes/"
const TITLE = "Debug-LEDs, Q-Codes und Pieptöne"
const DESCRIPTION =
  "Welche LED leuchtet, welcher Code steht auf der Anzeige, wie oft piept es? Nachschlagen, was dein Mainboard beim Start meldet, und was du der Reihe nach prüfst."

export const metadata = getMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
})

const Page = () => (
  <MainArticle>
    <JsonLd
      data={pageSchema({ path: PATH, title: TITLE, description: DESCRIPTION })}
    />
    <PageHero
      breadcrumbs={{ path: PATH }}
      title="Was meldet dein Mainboard?"
      description="Debug-LEDs, blinkende Power-LED, zweistellige Codes und Pieptöne nachschlagen. Mit Prüfliste für jeden Fall."
      variant="no-divider"
      className="[&>div]:pb-0!"
    />
    <div className="space-y-10 px-page py-page lg:max-w-7xl">
      <CodeLookup />

      <Alert variant="warning">
        <ShieldAlert className="size-6 shrink-0 self-start" aria-hidden />
        <AlertContent>
          <AlertTitle>
            Das Handbuch deines Boards hat das letzte Wort
          </AlertTitle>
          <span>
            Die Codes unterscheiden sich je Hersteller, Plattform und
            Generation. Die Werte hier stammen aus den Hilfeseiten der
            Hersteller, die unten verlinkt sind. Vor jedem Handgriff im Gehäuse
            Netzteil ausschalten und den Stecker ziehen.
          </span>
        </AlertContent>
      </Alert>

      {/* Die ganze Übersicht als Text: zum Durchlesen und für Suchmaschinen */}
      <section aria-labelledby="uebersicht" className="space-y-8">
        <h2 id="uebersicht" className="text-3xl font-black">
          Alle Meldungen auf einen Blick
        </h2>

        <div>
          <h3 className="mb-3 text-xl font-bold">Debug-LEDs</h3>
          <p>
            Auf den meisten Boards sitzen vier kleine LEDs mit der Beschriftung
            CPU, DRAM, VGA und BOOT. Beim gesunden Start leuchten sie in dieser
            Reihenfolge kurz auf und gehen dann aus. Bleibt eine an, hängt der
            Start an dieser Stelle.
          </p>
          <dl className="grid gap-4 md:grid-cols-2">
            {LEDS.map(({ id, label, meaning }) => (
              <div key={id} className="rounded-2xl border p-4">
                <dt className="font-bold">{label}-LED leuchtet</dt>
                <dd className="m-0 mt-1 text-body-medium">{meaning}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-bold">Blinkende Power-LED</h3>
          <dl className="grid gap-4 md:grid-cols-2">
            {BLINKS.map(({ id, label, meaning }) => (
              <div key={id} className="rounded-2xl border p-4">
                <dt className="font-bold">{label}</dt>
                <dd className="m-0 mt-1 text-body-medium">{meaning}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-bold">Zweistellige Codes</h3>
          <div
            className="overflow-x-auto rounded-2xl border"
            tabIndex={0}
            role="region"
            aria-label="Zweistellige Codes"
          >
            <table className="w-full text-start text-sm">
              <thead className="bg-background-highlight">
                <tr>
                  <th className="p-3 text-start">Code</th>
                  <th className="p-3 text-start">Plattform</th>
                  <th className="p-3 text-start">Bereich</th>
                  <th className="p-3 text-start">Bedeutung</th>
                </tr>
              </thead>
              <tbody>
                {POST_CODES.map(({ code, on, area, meaning }) => (
                  <tr
                    key={code}
                    id={`code-${code.toLowerCase()}`}
                    className="border-t"
                  >
                    <td className="p-3 font-mono font-bold">{code}</td>
                    <td className="p-3">
                      {on
                        .map((p) => (p === "amd" ? "AMD" : "Intel"))
                        .join(", ")}
                    </td>
                    <td className="p-3">{area}</td>
                    <td className="p-3">{meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xl font-bold">Pieptöne</h3>
          {BEEPS.map(({ id, label, note, beeps }) => (
            <div key={id} className="mb-6">
              <h4 className="mb-1 font-bold">{label}</h4>
              <p className="mt-0 text-body-medium">{note}</p>
              <ul className="ps-5">
                {beeps.map(({ id: beep, pattern, meaning }) => (
                  <li key={beep}>
                    <strong>{pattern}:</strong> {meaning}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <h3 className="mb-3 text-xl font-bold">Quellen</h3>
          <ul className="ps-5">
            {CODE_SOURCES.map(({ label, href }) => (
              <li key={href}>
                <InlineLink href={href}>{label}</InlineLink>
              </li>
            ))}
          </ul>
          <p className="text-body-medium">
            Weiter geht es mit dem{" "}
            <InlineLink href="/fehlerfinder/">Fehlerfinder</InlineLink>, wenn
            gar nichts leuchtet oder piept.
          </p>
        </div>
      </section>
    </div>
  </MainArticle>
)

export default Page

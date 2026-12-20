import PageHero from "@/components/Hero/PageHero"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import GpuPriceChart from "@/components/Tools/GpuPriceChart"
import { Alert, AlertContent, AlertTitle } from "@/components/ui/alert"
import {
  Card,
  CardContent,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import Eyebrow from "@/components/ui/eyebrow"
import { Grid } from "@/components/ui/grid"
import InlineLink, { LinkWithArrow } from "@/components/ui/Link"
import { Section } from "@/components/ui/section"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { formatDate } from "@/lib/utils/date"
import { getMetadata } from "@/lib/utils/metadata"
import { formatEuro } from "@/lib/utils/numbers"
import { pageSchema } from "@/lib/utils/schema"

import { FORECASTS, GPU_PRICES, RAM_PRICES } from "@/data/prices"

const META = {
  path: "/preise/",
  title: "Preisentwicklung",
  description:
    "Wie sich die Preise für Grafikkarten und Arbeitsspeicher entwickeln und was Marktforscher erwarten.",
}

export const metadata = getMetadata(META)

const maxRam = Math.max(...RAM_PRICES.ranges.map(({ high }) => high))

const Page = () => (
  <MainArticle>
    <JsonLd data={pageSchema({ ...META, type: "WebPage" })} />
    <PageHero
      breadcrumbs={{ path: "/preise/" }}
      title="Preisentwicklung"
      description="Arbeitsspeicher und Grafikkarten sind 2026 deutlich teurer geworden. Hier siehst du belegte Werte mit Datum und Quelle statt Bauchgefühl."
      scene="preise"
      buttons={[
        { href: "#prognosen", content: "Zu den Prognosen" },
        {
          href: "/kaufen/preise-und-deals/richtiger-kaufzeitpunkt/",
          content: "Kaufen oder warten?",
        },
      ]}
    />

    <div className="space-y-20 px-page py-page">
      <Section id="grafikkarten" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2>Grafikkarten</h2>
          <p className="text-body-medium">
            {GPU_PRICES.note} Letzter Messpunkt:{" "}
            {formatDate(GPU_PRICES.updated)}.
          </p>
        </div>
        <GpuPriceChart />
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Datum</TableHead>
                {GPU_PRICES.series.map(({ name }) => (
                  <TableHead key={name}>{name}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {GPU_PRICES.series[0].points.map(({ date }, i) => (
                <TableRow key={date}>
                  <TableCell className="whitespace-nowrap">
                    {formatDate(date, { month: "short" })}
                  </TableCell>
                  {GPU_PRICES.series.map(({ name, points }) => (
                    <TableCell key={name} className="tabular-nums">
                      {formatEuro(points[i].value)}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <p className="text-sm text-body-medium">
          Quelle:{" "}
          <InlineLink href={GPU_PRICES.source.url}>
            {GPU_PRICES.source.title}
          </InlineLink>
        </p>
      </Section>

      <Section id="arbeitsspeicher" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2>Arbeitsspeicher</h2>
          <p className="text-body-medium">
            Preisspanne für {RAM_PRICES.product}. Letzter Messpunkt:{" "}
            {formatDate(RAM_PRICES.updated)}.
          </p>
        </div>
        <ul className="m-0 mb-6 flex max-w-4xl list-none flex-col gap-5">
          {RAM_PRICES.ranges.map(({ label, low, high }) => (
            <li
              key={label}
              className="m-0 grid items-center gap-x-6 gap-y-1 sm:grid-cols-[9rem_1fr_9rem]"
            >
              <span className="font-bold">{label}</span>
              <span
                aria-hidden
                className="relative h-4 rounded-full bg-background-highlight max-sm:row-start-3"
              >
                <span
                  className="absolute inset-y-0 rounded-full bg-linear-to-r from-brand-500 to-copper-500"
                  style={{
                    left: `${(low / maxRam) * 92}%`,
                    right: `${100 - (high / maxRam) * 100}%`,
                    minWidth: "0.75rem",
                  }}
                />
              </span>
              <span className="text-body-medium tabular-nums sm:text-end">
                {low} bis {formatEuro(high)}
              </span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-body-medium">
          Quelle:{" "}
          <InlineLink href={RAM_PRICES.source.url}>
            {RAM_PRICES.source.title}
          </InlineLink>
        </p>
      </Section>

      <Section id="prognosen" className="space-y-6">
        <div className="max-w-3xl space-y-2">
          <h2>Prognosen</h2>
          <p className="text-body-medium">
            Einschätzungen von Marktforschern und Herstellern, keine Garantie.
          </p>
        </div>
        <Grid columns={4} size="slim">
          {FORECASTS.map(({ who, when, what, url }) => (
            <Card key={who + when}>
              <CardContent>
                <Eyebrow>{when}</Eyebrow>
                <CardTitle>{who}</CardTitle>
                <CardParagraph>{what}</CardParagraph>
                <InlineLink href={url} className="text-sm">
                  Quelle
                </InlineLink>
              </CardContent>
            </Card>
          ))}
        </Grid>
        <Alert variant="update" className="max-w-4xl">
          <AlertContent className="gap-2">
            <AlertTitle>Was heißt das für deinen Kauf?</AlertTitle>
            <span>
              Schnelle Entspannung ist laut diesen Prognosen nicht in Sicht. Wer
              den PC jetzt braucht, spart eher bei der Ausstattung als durch
              Warten. Wer nur aufrüsten will, kann oft noch aussitzen.
            </span>
            <LinkWithArrow href="/kaufen/preise-und-deals/richtiger-kaufzeitpunkt/">
              Der richtige Kaufzeitpunkt
            </LinkWithArrow>
          </AlertContent>
        </Alert>
      </Section>
    </div>
  </MainArticle>
)

export default Page

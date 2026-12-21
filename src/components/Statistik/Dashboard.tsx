"use client"

import { type ReactNode, useEffect, useMemo, useState } from "react"
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  Compass,
  FileText,
  Info,
  MousePointerClick,
  Search,
  Users,
  Wrench,
} from "lucide-react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { TagButton } from "@/components/ui/tag"

import { asset } from "@/lib/utils/asset"
import { cn } from "@/lib/utils/cn"

import { beispielDaten } from "@/lib/statistik-beispiel"
import {
  type Auswertung,
  CRAWLER_ART,
  GERAETE,
  HERKUNFT,
  WERKZEUGE,
  wertText,
} from "@/lib/statistik-daten"
import { STATISTIK_BEISPIEL } from "@/lib/statistik-modus"

const ZEITRAEUME = [
  [7, "7 Tage"],
  [30, "30 Tage"],
  [90, "90 Tage"],
  [365, "12 Monate"],
] as const

const zahl = new Intl.NumberFormat("de-DE")
const komma = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 })
const prozent = new Intl.NumberFormat("de-DE", {
  style: "percent",
  maximumFractionDigits: 0,
})

/** Kalendertag in deutscher Zeit, so wie der Sammeldienst zählt */
const tagIso = (d: Date) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(d)

const tagKurz = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("de-DE", {
    day: "numeric",
    month: "short",
  })

const vorZeit = (sekunden: number) => {
  const minuten = Math.round((Date.now() / 1000 - sekunden) / 60)
  if (minuten < 60) return `vor ${Math.max(minuten, 1)} Min.`
  const stunden = Math.round(minuten / 60)
  if (stunden < 48) return `vor ${stunden} Std.`
  return `vor ${Math.round(stunden / 24)} Tagen`
}

type Quelle = "laden" | "echt" | "beispiel" | "gesperrt" | "fehlt"

const Karte = ({
  titel,
  icon,
  untertitel,
  children,
  className,
}: {
  titel: string
  icon: ReactNode
  untertitel?: string
  children: ReactNode
  className?: string
}) => (
  <section
    className={cn("rounded-2xl border bg-background p-4 md:p-6", className)}
    aria-label={titel}
  >
    <header className="mb-4 flex items-start gap-3">
      <span className="mt-0.5 text-primary-high-contrast [&_svg]:size-5">
        {icon}
      </span>
      <div>
        <h2 className="m-0 text-lg leading-tight font-bold">{titel}</h2>
        {untertitel && (
          <p className="m-0 mt-1 text-sm text-body-medium">{untertitel}</p>
        )}
      </div>
    </header>
    {children}
  </section>
)

type Zeile = {
  key: string
  label: ReactNode
  wert: number
  neben?: ReactNode
  details?: ReactNode
}

/** Waagerechte Balken, Wert rechts als Zahl. Länge relativ zum größten Wert. */
const Balken = ({
  zeilen,
  leer = "Noch keine Daten in diesem Zeitraum.",
  farbe = "var(--viz-1)",
}: {
  zeilen: Zeile[]
  leer?: string
  farbe?: string
}) => {
  if (!zeilen.length)
    return <p className="m-0 text-sm text-body-medium">{leer}</p>
  const max = Math.max(...zeilen.map(({ wert }) => wert), 1)
  return (
    <ul className="m-0 list-none space-y-3 p-0">
      {zeilen.map(({ key, label, wert, neben, details }) => {
        const inhalt = (
          <>
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 truncate">{label}</span>
              <span className="shrink-0 font-bold tabular-nums">
                {zahl.format(wert)}
                {neben && (
                  <span className="ms-2 font-normal text-body-medium">
                    {neben}
                  </span>
                )}
              </span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-background-medium">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.max((wert / max) * 100, 1.5)}%`,
                  background: farbe,
                }}
              />
            </div>
          </>
        )
        return (
          <li key={key}>
            {details ? (
              <details className="group">
                <summary className="cursor-pointer list-none rounded-lg [&::-webkit-details-marker]:hidden">
                  {inhalt}
                  <span className="mt-1 block text-xs text-primary-high-contrast group-open:hidden">
                    Einzelheiten zeigen
                  </span>
                </summary>
                <div className="mt-2 rounded-xl bg-background-highlight p-3">
                  {details}
                </div>
              </details>
            ) : (
              inhalt
            )}
          </li>
        )
      })}
    </ul>
  )
}

const Kennzahl = ({
  label,
  wert,
  vorher,
  format = (n: number) => zahl.format(n),
  hinweis,
  className,
}: {
  label: string
  wert: number
  vorher: number
  format?: (n: number) => string
  hinweis?: string
  className?: string
}) => {
  const delta = vorher ? wert / vorher - 1 : null
  const hoch = delta !== null && delta >= 0
  return (
    <div className={cn("rounded-2xl border bg-background p-4", className)}>
      <p className="m-0 text-sm text-body-medium">{label}</p>
      <p className="m-0 mt-1 text-3xl font-bold tracking-tight">
        {format(wert)}
      </p>
      <p className="m-0 mt-1 text-xs text-body-medium">
        {delta === null ? (
          "kein Vergleich"
        ) : (
          <>
            {hoch ? (
              <ArrowUpRight
                className="inline size-3.5 align-[-2px]"
                aria-hidden
              />
            ) : (
              <ArrowDownRight
                className="inline size-3.5 align-[-2px]"
                aria-hidden
              />
            )}
            <span className="font-bold text-body">
              {delta > 0 ? "+" : ""}
              {prozent.format(delta)}
            </span>{" "}
            zum Zeitraum davor
          </>
        )}
      </p>
      {hinweis && (
        <p className="m-0 mt-2 text-xs text-body-medium">{hinweis}</p>
      )}
    </div>
  )
}

const Werte = ({
  name,
  werte,
}: {
  name: string
  werte?: Auswertung["werte"][string]
}) =>
  werte?.length ? (
    <ul className="m-0 list-none space-y-1 p-0 text-sm">
      {werte.map(({ wert, anzahl }) => (
        <li key={wert} className="flex justify-between gap-3">
          <span className="min-w-0 truncate">{wertText(name, wert)}</span>
          <span className="shrink-0 tabular-nums">{zahl.format(anzahl)}</span>
        </li>
      ))}
    </ul>
  ) : (
    <p className="m-0 text-sm text-body-medium">Keine Einzelwerte.</p>
  )

const achse = { fontSize: 12, fill: "hsl(var(--body-medium))" }

const TooltipBox = ({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: { name: string; value: number; color: string }[]
  label?: string
}) =>
  active && payload?.length ? (
    <div className="rounded-xl border bg-background px-3 py-2 text-sm shadow-lg">
      <p className="m-0 mb-1 font-bold">{label && tagKurz(label)}</p>
      {payload.map(({ name, value, color }) => (
        <p key={name} className="m-0 flex items-center gap-2">
          <span
            aria-hidden
            className="size-2.5 rounded-full"
            style={{ background: color }}
          />
          {name}
          <span className="ms-auto ps-4 font-bold tabular-nums">
            {zahl.format(value)}
          </span>
        </p>
      ))}
    </div>
  ) : null

const Dashboard = () => {
  const [tage, setTage] = useState<number>(30)
  const [daten, setDaten] = useState<Auswertung | null>(null)
  const [quelle, setQuelle] = useState<Quelle>("laden")
  const [tabelle, setTabelle] = useState(false)

  const [von, bis] = useMemo(() => {
    const ende = new Date()
    const anfang = new Date(+ende - (tage - 1) * 864e5)
    return [tagIso(anfang), tagIso(ende)]
  }, [tage])

  useEffect(() => {
    let aus = false
    setQuelle("laden")
    fetch(asset(`/api/z/stats?von=${von}&bis=${bis}`), { cache: "no-store" })
      .then(async (antwort) => {
        if (antwort.status === 401) throw new Error("gesperrt")
        const typ = antwort.headers.get("content-type") ?? ""
        if (!antwort.ok || !typ.includes("json")) throw new Error("fehlt")
        return (await antwort.json()) as Auswertung
      })
      .then((echt) => {
        if (aus) return
        setDaten(echt)
        setQuelle("echt")
      })
      .catch((fehler: Error) => {
        if (aus) return
        if (fehler.message === "gesperrt") return setQuelle("gesperrt")
        // Erfundene Zahlen nur in Vorschau und Entwicklung, nie öffentlich
        if (!STATISTIK_BEISPIEL) return setQuelle("fehlt")
        setDaten(beispielDaten(von, bis))
        setQuelle("beispiel")
      })
    return () => {
      aus = true
    }
  }, [von, bis])

  const werkzeuge = useMemo(
    () => (daten?.werkzeuge ?? []).filter(({ name }) => name in WERKZEUGE),
    [daten]
  )
  const schritte = useMemo(
    () =>
      [...(daten?.werte["anleitung-schritt"] ?? [])]
        .map(({ wert, anzahl }) => ({ schritt: Number(wert), anzahl }))
        .filter(({ schritt }) => schritt > 0)
        .sort((a, b) => a.schritt - b.schritt),
    [daten]
  )
  // Größter Rückgang zwischen zwei Schritten, ab dem zweiten
  const ausstieg = useMemo(() => {
    let best: { schritt: number; verlust: number } | null = null
    for (let i = 1; i < schritte.length; i++) {
      const vorher = schritte[i - 1].anzahl
      if (!vorher) continue
      const verlust = 1 - schritte[i].anzahl / vorher
      if (!best || verlust > best.verlust)
        best = { schritt: schritte[i].schritt, verlust }
    }
    return best
  }, [schritte])

  if (quelle === "gesperrt" || quelle === "fehlt")
    return (
      <p className="py-20 text-center text-body-medium" role="status">
        {quelle === "gesperrt"
          ? "Die Anmeldung fehlt. Lade die Seite neu und melde dich als statistik an."
          : "Der Sammeldienst antwortet nicht. Läuft steckplatz-statistik auf dem Server?"}
      </p>
    )

  if (!daten)
    return (
      <p className="py-20 text-center text-body-medium" role="status">
        Zahlen werden geladen
      </p>
    )

  const { summen, vorher } = daten
  const besucherSumme = Math.max(
    daten.herkunft.reduce((n, { besucher }) => n + besucher, 0),
    1
  )
  const geraeteSumme = Math.max(
    daten.geraete.reduce((n, { besucher }) => n + besucher, 0),
    1
  )
  const kiAbrufe = daten.crawler
    .filter(({ bot }) => CRAWLER_ART[bot]?.startsWith("KI"))
    .reduce((n, { abrufe }) => n + abrufe, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          role="group"
          aria-label="Zeitraum"
          className="flex flex-wrap gap-2"
        >
          {ZEITRAEUME.map(([wert, text]) => (
            <TagButton
              key={wert}
              type="button"
              variant="outline"
              aria-pressed={tage === wert}
              onClick={() => setTage(wert)}
              className={cn(
                tage === wert &&
                  "border-primary bg-primary-low-contrast text-primary-high-contrast"
              )}
            >
              {text}
            </TagButton>
          ))}
        </div>
        <p className="m-0 text-sm text-body-medium" role="status">
          {quelle === "laden"
            ? "Aktualisiere"
            : `${tagKurz(daten.von)} bis ${tagKurz(daten.bis)}, Stand ${new Date(
                daten.stand * 1000
              ).toLocaleTimeString("de-DE", {
                hour: "2-digit",
                minute: "2-digit",
              })} Uhr`}
        </p>
      </div>

      {quelle !== "echt" && quelle !== "laden" && (
        <div className="flex gap-3 rounded-2xl border-2 border-dashed border-primary bg-background-highlight p-4 text-sm text-body">
          <Info
            className="mt-0.5 size-5 shrink-0 text-primary-high-contrast"
            aria-hidden
          />
          <p className="m-0">
            <strong>Beispieldaten.</strong> Diese Vorschau hat keinen
            Sammeldienst. Alle Zahlen auf dieser Seite sind erfunden und zeigen
            nur, wie das Dashboard aussieht.
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Kennzahl
          label="Besucher"
          wert={summen.besucher}
          vorher={vorher.besucher}
        />
        <Kennzahl
          label="Seitenaufrufe"
          wert={summen.aufrufe}
          vorher={vorher.aufrufe}
        />
        <Kennzahl
          label="Seiten je Besucher"
          wert={summen.besucher ? summen.aufrufe / summen.besucher : 0}
          vorher={vorher.besucher ? vorher.aufrufe / vorher.besucher : 0}
          format={(n) => komma.format(n)}
        />
        <Kennzahl
          label="Interaktionen"
          hinweis="Werkzeuge, Suche und Anleitung"
          wert={summen.ereignisse}
          vorher={vorher.ereignisse}
        />
        <Kennzahl
          label="Crawler-Abrufe"
          wert={summen.crawler}
          vorher={vorher.crawler}
          hinweis={`davon ${zahl.format(kiAbrufe)} von KI-Diensten`}
          className="col-span-2 lg:col-span-1"
        />
      </div>

      <Karte
        titel="Verlauf"
        icon={<Users />}
        untertitel="Besucher zählen einmal pro Tag. Wer morgen wiederkommt, zählt neu."
      >
        <div className="mb-2 flex justify-end">
          <button
            type="button"
            className="text-sm text-primary-high-contrast underline"
            onClick={() => setTabelle(!tabelle)}
          >
            {tabelle ? "Als Diagramm" : "Als Tabelle"}
          </button>
        </div>
        {tabelle ? (
          <div className="max-h-96 overflow-auto rounded-xl border">
            <table className="w-full border-collapse text-sm">
              <thead className="sticky top-0 bg-background-highlight">
                <tr>
                  <th scope="col" className="px-3 py-2 text-start">
                    Tag
                  </th>
                  <th scope="col" className="px-3 py-2 text-end">
                    Besucher
                  </th>
                  <th scope="col" className="px-3 py-2 text-end">
                    Aufrufe
                  </th>
                  <th scope="col" className="px-3 py-2 text-end">
                    Crawler
                  </th>
                </tr>
              </thead>
              <tbody>
                {[...daten.verlauf].reverse().map((t) => (
                  <tr key={t.tag} className="border-t">
                    <td className="px-3 py-1.5">{tagKurz(t.tag)}</td>
                    <td className="px-3 py-1.5 text-end tabular-nums">
                      {zahl.format(t.besucher)}
                    </td>
                    <td className="px-3 py-1.5 text-end tabular-nums">
                      {zahl.format(t.aufrufe)}
                    </td>
                    <td className="px-3 py-1.5 text-end tabular-nums">
                      {zahl.format(t.crawler)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div
            className="h-64 w-full md:h-80"
            role="img"
            aria-label="Besucher und Seitenaufrufe pro Tag, die Werte gibt es auch als Tabelle"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={daten.verlauf}
                margin={{ top: 8, right: 8, bottom: 0, left: -12 }}
              >
                <CartesianGrid
                  vertical={false}
                  stroke="hsl(var(--border))"
                  strokeOpacity={0.6}
                />
                <XAxis
                  dataKey="tag"
                  tickFormatter={tagKurz}
                  tick={achse}
                  tickLine={false}
                  axisLine={{ stroke: "hsl(var(--border-high-contrast))" }}
                  minTickGap={24}
                />
                <YAxis
                  tick={achse}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                  width={48}
                  tickFormatter={(n) => zahl.format(n)}
                />
                <Tooltip
                  content={<TooltipBox />}
                  cursor={{
                    stroke: "hsl(var(--body-medium))",
                    strokeDasharray: "3 3",
                  }}
                />
                <Legend
                  verticalAlign="top"
                  align="left"
                  height={32}
                  iconType="circle"
                  iconSize={9}
                  wrapperStyle={{ fontSize: 13 }}
                />
                <Line
                  type="monotone"
                  dataKey="besucher"
                  name="Besucher"
                  stroke="var(--viz-1)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{
                    r: 5,
                    strokeWidth: 2,
                    stroke: "hsl(var(--background))",
                  }}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="aufrufe"
                  name="Seitenaufrufe"
                  stroke="var(--viz-2)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{
                    r: 5,
                    strokeWidth: 2,
                    stroke: "hsl(var(--background))",
                  }}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </Karte>

      <div className="grid gap-6 lg:grid-cols-2">
        <Karte
          titel="Werkzeuge"
          icon={<Wrench />}
          untertitel="Wie oft etwas passiert ist, daneben von wie vielen Besuchern. Antippen zeigt Einzelheiten."
        >
          <Balken
            zeilen={werkzeuge.map(({ name, anzahl, besucher }) => ({
              key: name,
              label: WERKZEUGE[name],
              wert: anzahl,
              neben: `${zahl.format(besucher)} Pers.`,
              details:
                name === "anleitung-schritt" ||
                !daten.werte[name]?.length ? undefined : (
                  <Werte name={name} werte={daten.werte[name]} />
                ),
            }))}
          />
        </Karte>

        <Karte
          titel="Bauanleitung"
          icon={<MousePointerClick />}
          untertitel="Wie viele Leser welchen Schritt erreicht haben"
        >
          {schritte.length ? (
            <>
              <div
                className="h-56 w-full"
                role="img"
                aria-label={`Erreichte Schritte der Bauanleitung, Schritt 1 ${schritte[0].anzahl} Leser, letzter Schritt ${schritte[schritte.length - 1].anzahl} Leser`}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={schritte}
                    margin={{ top: 8, right: 4, bottom: 0, left: 0 }}
                    barCategoryGap={2}
                  >
                    <CartesianGrid
                      vertical={false}
                      stroke="hsl(var(--border))"
                      strokeOpacity={0.6}
                    />
                    <XAxis
                      dataKey="schritt"
                      tick={achse}
                      tickLine={false}
                      axisLine={{ stroke: "hsl(var(--border-high-contrast))" }}
                    />
                    <YAxis
                      tick={achse}
                      tickLine={false}
                      axisLine={false}
                      allowDecimals={false}
                      width={44}
                    />
                    <Tooltip
                      cursor={{ fill: "hsl(var(--background-highlight))" }}
                      content={({ active, payload }) =>
                        active && payload?.length ? (
                          <div className="rounded-xl border bg-background px-3 py-2 text-sm shadow-lg">
                            <strong>
                              Schritt {payload[0].payload.schritt}
                            </strong>
                            : {zahl.format(payload[0].payload.anzahl)} Leser
                          </div>
                        ) : null
                      }
                    />
                    <Bar
                      dataKey="anzahl"
                      name="Leser"
                      fill="var(--viz-1)"
                      radius={[4, 4, 0, 0]}
                      isAnimationActive={false}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              {ausstieg && ausstieg.verlust > 0.05 && (
                <p className="m-0 mt-3 text-sm">
                  Den größten Rückgang gibt es vor{" "}
                  <strong>Schritt {ausstieg.schritt}</strong>: dort kommen{" "}
                  {prozent.format(ausstieg.verlust)} weniger Leser an als beim
                  Schritt davor.
                </p>
              )}
            </>
          ) : (
            <p className="m-0 text-sm text-body-medium">
              Noch keine Daten in diesem Zeitraum.
            </p>
          )}
        </Karte>

        <Karte
          titel="Herkunft"
          icon={<Compass />}
          untertitel="Woher Besucher beim ersten Aufruf kamen"
        >
          <Balken
            zeilen={daten.herkunft.map(({ art, besucher }) => ({
              key: art,
              label: HERKUNFT[art] ?? art,
              wert: besucher,
              neben: prozent.format(besucher / besucherSumme),
            }))}
          />
          <h3 className="mt-6 mb-3 text-sm font-bold">Einzelne Quellen</h3>
          <Balken
            zeilen={daten.quellen.map(({ quelle: q, art, besucher }) => ({
              key: q,
              label: (
                <>
                  {q}
                  <span className="ms-2 text-xs text-body-medium">
                    {HERKUNFT[art] ?? art}
                  </span>
                </>
              ),
              wert: besucher,
            }))}
          />
          <h3 className="mt-6 mb-3 text-sm font-bold">Geräte</h3>
          <div className="grid grid-cols-3 gap-2">
            {daten.geraete.map(({ geraet, besucher }) => (
              <div
                key={geraet}
                className="rounded-xl bg-background-highlight p-3 text-center"
              >
                <p className="m-0 text-xl font-bold">
                  {prozent.format(besucher / geraeteSumme)}
                </p>
                <p className="m-0 text-xs text-body-medium">
                  {GERAETE[geraet] ?? geraet}
                </p>
              </div>
            ))}
          </div>
        </Karte>

        <Karte
          titel="Suche auf der Seite"
          icon={<Search />}
          untertitel="Begriffe, mit denen eine Suche endete"
        >
          <Balken
            zeilen={daten.suche.map(({ begriff, anzahl }) => ({
              key: begriff,
              label: begriff,
              wert: anzahl,
            }))}
          />
          <h3 className="mt-6 mb-1 text-sm font-bold">Ohne Treffer</h3>
          <p className="m-0 mb-3 text-sm text-body-medium">
            Hier fehlt etwas auf der Seite: gute Themen für neue Artikel oder
            Stichwörter.
          </p>
          <Balken
            leer="Keine Suche ohne Treffer, gut so."
            zeilen={daten.sucheLeer.map(({ begriff, anzahl }) => ({
              key: begriff,
              label: begriff,
              wert: anzahl,
            }))}
          />
        </Karte>

        <Karte
          titel="Crawler"
          icon={<Bot />}
          untertitel="Abrufe von Suchmaschinen und KI-Diensten, aus dem Serverprotokoll"
        >
          <Balken
            zeilen={daten.crawler.map(({ bot, abrufe, zuletzt }) => ({
              key: bot,
              label: (
                <>
                  {bot}
                  <span className="ms-2 text-xs text-body-medium">
                    {CRAWLER_ART[bot] ?? "Crawler"}, {vorZeit(zuletzt)}
                  </span>
                </>
              ),
              wert: abrufe,
            }))}
          />
          <h3 className="mt-6 mb-3 text-sm font-bold">
            Am häufigsten abgerufen
          </h3>
          <Balken
            zeilen={daten.crawlerSeiten.map(({ pfad, abrufe }) => ({
              key: pfad,
              label: <code className="text-xs">{pfad}</code>,
              wert: abrufe,
            }))}
          />
        </Karte>

        <Karte
          titel="Seiten"
          icon={<FileText />}
          untertitel="Meistgelesene Seiten, daneben Besucher"
        >
          <Balken
            zeilen={daten.seiten.map(({ pfad, aufrufe, besucher }) => ({
              key: pfad,
              label: (
                <a href={pfad} className="hover:underline">
                  {pfad}
                </a>
              ),
              wert: aufrufe,
              neben: `${zahl.format(besucher)} Pers.`,
            }))}
          />
        </Karte>
      </div>

      <p className="m-0 text-xs text-body-medium">
        Gezählt wird ohne Cookies und ohne gespeicherte IP-Adressen. Wer Do Not
        Track oder Global Privacy Control nutzt oder die Messung auf der
        Datenschutzseite abschaltet, taucht nicht auf. Werbeblocker können
        Aufrufe zusätzlich verbergen, die echten Zahlen liegen also etwas höher.
      </p>
    </div>
  )
}

export default Dashboard

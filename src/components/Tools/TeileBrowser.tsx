"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { ChevronDown, ExternalLink, Search, X } from "lucide-react"

import { cn } from "@/lib/utils/cn"

import type { Kategorie, Zeile } from "@/data/teile/tabellen"

const normal = (text: string) =>
  text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[\s\-_]+/g, "")

const leer = (wert: string) =>
  wert ? wert : <span className="text-body-medium">k. A.</span>

const Quelle = ({ href }: { href: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-1 underline"
  >
    Quelle <ExternalLink className="size-3" aria-hidden />
  </a>
)

/** Tabelle ab 640 px: Kopf und erste Spalte bleiben beim Scrollen stehen */
const Tabelle = ({ kat, zeilen }: { kat: Kategorie; zeilen: Zeile[] }) => (
  <div
    className="max-h-[75vh] overflow-auto rounded-2xl border max-sm:hidden"
    tabIndex={0}
    role="region"
    aria-label={`${kat.titel}, Tabelle`}
  >
    <table className="w-full border-collapse text-sm">
      <caption className="sr-only">
        {kat.titel}: {kat.beschreibung}
      </caption>
      <thead>
        <tr>
          <th
            scope="col"
            className="sticky top-0 left-0 z-20 bg-background-highlight px-3 py-2 text-start text-xs font-bold tracking-wide uppercase"
          >
            {kat.erste}
          </th>
          {kat.spalten.map(({ label, zahl }) => (
            <th
              key={label}
              scope="col"
              className={cn(
                "sticky top-0 z-10 bg-background-highlight px-3 py-2 text-xs font-bold tracking-wide whitespace-nowrap uppercase",
                zahl ? "text-end" : "text-start"
              )}
            >
              {label}
            </th>
          ))}
          <th
            scope="col"
            className="sticky top-0 z-10 bg-background-highlight px-3 py-2 text-start text-xs font-bold tracking-wide uppercase"
          >
            Quelle
          </th>
        </tr>
      </thead>
      <tbody>
        {zeilen.map((zeile) => (
          <tr
            key={zeile.id}
            id={zeile.id}
            className="group border-t target:bg-primary-low-contrast"
          >
            <th
              scope="row"
              className="sticky left-0 z-[1] min-w-48 bg-background px-3 py-2 text-start align-top font-normal group-target:bg-primary-low-contrast"
            >
              {zeile.name}
            </th>
            {kat.spalten.map(({ label, zahl }, i) => (
              <td
                key={label}
                className={cn(
                  "px-3 py-2 align-top",
                  zahl && "text-end whitespace-nowrap tabular-nums"
                )}
              >
                {leer(zeile.zellen[i])}
                {zeile.hinweise?.[i] && (
                  <span className="block text-xs text-body-medium">
                    {zeile.hinweise[i]}
                  </span>
                )}
              </td>
            ))}
            <td className="px-3 py-2 align-top">
              <Quelle href={zeile.src} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

/** Karten unter 640 px: Modell, die wichtigsten Werte, alles Weitere aufklappbar */
const Karten = ({ kat, zeilen }: { kat: Kategorie; zeilen: Zeile[] }) => (
  <ul className="m-0 flex list-none flex-col gap-3 p-0 sm:hidden">
    {zeilen.map((zeile) => {
      const werte = kat.spalten.map((spalte, i) => ({
        ...spalte,
        wert: zeile.zellen[i],
        hinweis: zeile.hinweise?.[i],
      }))
      const kurz = werte.filter(({ karte }) => karte)
      const rest = werte.filter(({ karte }) => !karte)
      return (
        <li
          key={zeile.id}
          id={`karte-${zeile.id}`}
          className="m-0 rounded-2xl border bg-background p-4"
        >
          <p className="m-0 font-bold">{zeile.name}</p>
          <dl className="m-0 mt-3 grid grid-cols-3 gap-2">
            {kurz.map(({ label, wert }) => (
              <div key={label} className="min-w-0">
                <dt className="text-xs text-body-medium">{label}</dt>
                <dd className="m-0 text-sm font-bold tabular-nums">
                  {leer(wert)}
                </dd>
              </div>
            ))}
          </dl>
          {kurz.some(({ hinweis }) => hinweis) && (
            <p className="m-0 mt-2 text-xs text-body-medium">
              {kurz
                .filter(({ hinweis }) => hinweis)
                .map(({ hinweis }) => hinweis)
                .join(" ")}
            </p>
          )}
          <div className="mt-3 flex items-center justify-between gap-3 text-sm">
            {rest.length > 0 ? (
              <details className="group min-w-0 flex-1">
                <summary className="cursor-pointer text-primary-high-contrast">
                  Alle Werte
                </summary>
                <dl className="m-0 mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
                  {rest.map(({ label, wert }) => (
                    <div key={label} className="contents">
                      <dt className="text-body-medium">{label}</dt>
                      <dd className="m-0 tabular-nums">{leer(wert)}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ) : (
              <span />
            )}
            <Quelle href={zeile.src} />
          </div>
        </li>
      )
    })}
  </ul>
)

const TeileBrowser = ({ kategorien }: { kategorien: Kategorie[] }) => {
  const [suche, setSuche] = useState("")
  const [offen, setOffen] = useState<string[]>([])
  const refs = useRef<Record<string, HTMLElement | null>>({})

  const treffer = useMemo(() => {
    const woerter = suche.split(/\s+/).map(normal).filter(Boolean)
    return kategorien.map((kat) => ({
      kat,
      zeilen: woerter.length
        ? kat.zeilen.filter((zeile) => {
            const text = normal(
              [zeile.name, kat.titel, ...zeile.zellen].join(" ")
            )
            return woerter.every((wort) => text.includes(wort))
          })
        : kat.zeilen,
    }))
  }, [kategorien, suche])
  const sucht = suche.trim().length > 0
  const gesamt = treffer.reduce((n, { zeilen }) => n + zeilen.length, 0)

  // Ein Anker auf eine Kategorie oder ein Teil öffnet die passende Gruppe
  useEffect(() => {
    const springen = () => {
      const ziel = decodeURIComponent(location.hash.slice(1))
      if (!ziel) return
      const kat =
        kategorien.find(({ id }) => id === ziel) ??
        kategorien.find(({ zeilen }) => zeilen.some(({ id }) => id === ziel))
      if (!kat) return
      setOffen((liste) => (liste.includes(kat.id) ? liste : [...liste, kat.id]))
      window.setTimeout(() => {
        const schmal = window.matchMedia("(max-width: 639px)").matches
        const el =
          ziel === kat.id
            ? refs.current[kat.id]
            : document.getElementById(schmal ? `karte-${ziel}` : ziel)
        el?.scrollIntoView({ block: ziel === kat.id ? "start" : "center" })
        if (el && ziel !== kat.id) {
          el.classList.add("ring-2", "ring-primary")
          window.setTimeout(
            () => el.classList.remove("ring-2", "ring-primary"),
            2500
          )
        }
      }, 50)
    }
    springen()
    window.addEventListener("hashchange", springen)
    return () => window.removeEventListener("hashchange", springen)
  }, [kategorien])

  const umschalten = (id: string) =>
    setOffen((liste) =>
      liste.includes(id) ? liste.filter((x) => x !== id) : [...liste, id]
    )

  return (
    <div className="space-y-6">
      <div className="-mx-2 bg-background/95 px-2 py-2 backdrop-blur max-sm:sticky max-sm:top-19 max-sm:z-10">
        <label className="relative block">
          <span className="sr-only">Teile durchsuchen</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-body-medium"
            aria-hidden
          />
          <input
            type="search"
            value={suche}
            onChange={(e) => setSuche(e.target.value)}
            placeholder="Modell, Chip oder Sockel, etwa 9800X3D"
            className="h-12 w-full rounded-xl border bg-background ps-11 pe-11 text-base outline-none focus-visible:border-primary"
          />
          {sucht && (
            <button
              type="button"
              onClick={() => setSuche("")}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1.5 text-body-medium hover:text-primary"
              aria-label="Suche leeren"
            >
              <X className="size-5" />
            </button>
          )}
        </label>
        <p className="m-0 mt-1.5 text-sm text-body-medium" role="status">
          {sucht
            ? gesamt
              ? `${gesamt} ${gesamt === 1 ? "Teil" : "Teile"} gefunden`
              : "Nichts gefunden. Versuch es mit einem Teil des Namens."
            : `${gesamt} Teile in ${kategorien.length} Kategorien`}
        </p>
      </div>

      <nav aria-label="Kategorien" className="flex flex-wrap gap-2">
        {treffer
          .filter(({ zeilen }) => zeilen.length)
          .map(({ kat, zeilen }) => (
            <a
              key={kat.id}
              href={`#${kat.id}`}
              className="rounded-full border px-3 py-1.5 text-sm font-bold no-underline hover:border-primary"
            >
              {kat.titel}{" "}
              <span className="text-body-medium">{zeilen.length}</span>
            </a>
          ))}
      </nav>

      <div className="space-y-3">
        {treffer.map(({ kat, zeilen }) => {
          if (sucht && !zeilen.length) return null
          const auf = sucht || offen.includes(kat.id)
          return (
            <section
              key={kat.id}
              id={kat.id}
              ref={(el) => {
                refs.current[kat.id] = el
              }}
              className="scroll-mt-44 rounded-2xl border"
              aria-labelledby={`${kat.id}-titel`}
            >
              <h2 className="m-0 text-xl" id={`${kat.id}-titel`}>
                <button
                  type="button"
                  aria-expanded={auf}
                  aria-controls={`${kat.id}-inhalt`}
                  onClick={() => umschalten(kat.id)}
                  disabled={sucht}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-4 text-start font-black disabled:cursor-default md:px-6"
                >
                  <span>
                    {kat.titel}{" "}
                    <span className="font-bold text-body-medium">
                      {zeilen.length}
                    </span>
                    <span className="block text-sm font-normal text-body-medium">
                      {kat.beschreibung}
                    </span>
                  </span>
                  {!sucht && (
                    <ChevronDown
                      className={cn(
                        "size-6 shrink-0 transition-transform",
                        auf && "rotate-180"
                      )}
                      aria-hidden
                    />
                  )}
                </button>
              </h2>
              {/* Inhalt steht immer im HTML, für Suchmaschinen und die Suche im Browser */}
              <div
                id={`${kat.id}-inhalt`}
                hidden={!auf}
                className="px-3 pb-4 md:px-4"
              >
                <Tabelle kat={kat} zeilen={zeilen} />
                <Karten kat={kat} zeilen={zeilen} />
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

export default TeileBrowser

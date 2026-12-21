"use client"

import { useEffect, useState } from "react"
import { Search } from "lucide-react"

const normal = (text: string) =>
  text
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")

/**
 * Filtert die Begriffe der Glossarseite. Die Liste steht vollständig im HTML,
 * hier werden nur Einträge und leere Buchstaben ausgeblendet.
 */
const GlossarSuche = ({ total }: { total: number }) => {
  const [suche, setSuche] = useState("")
  const [treffer, setTreffer] = useState(total)

  useEffect(() => {
    const woerter = normal(suche).split(/\s+/).filter(Boolean)
    let anzahl = 0
    document
      .querySelectorAll<HTMLElement>("[data-glossar-buchstabe]")
      .forEach((gruppe) => {
        let sichtbar = 0
        gruppe
          .querySelectorAll<HTMLElement>("[data-glossar]")
          .forEach((eintrag) => {
            const text = normal(eintrag.textContent ?? "")
            const passt = woerter.every((wort) => text.includes(wort))
            eintrag.hidden = !passt
            if (passt) sichtbar++
          })
        gruppe.hidden = sichtbar === 0
        anzahl += sichtbar
      })
    setTreffer(anzahl)
  }, [suche])

  return (
    <div className="mb-10">
      <label className="relative block">
        <span className="sr-only">Begriffe durchsuchen</span>
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-body-medium"
          aria-hidden
        />
        <input
          type="search"
          value={suche}
          onChange={(e) => setSuche(e.target.value)}
          placeholder="Begriff suchen, etwa PWM"
          className="h-12 w-full rounded-xl border bg-background ps-11 pe-3 text-base outline-none focus-visible:border-primary"
        />
      </label>
      <p className="m-0 mt-1.5 text-sm text-body-medium" role="status">
        {suche.trim()
          ? treffer
            ? `${treffer} von ${total} Begriffen`
            : "Kein Begriff gefunden. Die Suche oben auf der Seite durchsucht auch die Artikel."
          : `${total} Begriffe`}
      </p>
    </div>
  )
}

export default GlossarSuche

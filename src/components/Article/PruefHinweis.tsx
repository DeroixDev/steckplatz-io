"use client"

import { useEffect, useState } from "react"
import { CalendarClock } from "lucide-react"

import { formatDate, heute } from "@/lib/utils/date"

type PruefHinweisProps = {
  /** Letzter Tag, an dem die Angaben als geprüft gelten */
  bis: string
  /** War das Datum beim Bauen schon abgelaufen? Verhindert einen Sprung beim Laden */
  beimBau: boolean
}

/**
 * Dezenter Hinweis ab dem Tag nach `pruefen_bis`. Die Seite wird statisch
 * gebaut und kann älter sein als ihr Prüfdatum, deshalb rechnet der Browser
 * nach dem Laden noch einmal mit dem echten Datum.
 */
export const PruefHinweis = ({ bis, beimBau }: PruefHinweisProps) => {
  const [abgelaufen, setAbgelaufen] = useState(beimBau)
  useEffect(() => setAbgelaufen(heute() > bis), [bis])
  if (!abgelaufen) return null

  return (
    <p
      className="flex items-start gap-2 rounded-base border border-dashed px-4 py-3 text-sm text-body-medium"
      data-pruef-hinweis
    >
      <CalendarClock className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>
        Angaben zu Preisen und Modellen können veraltet sein. Sie waren zur
        Prüfung bis zum <time dateTime={bis}>{formatDate(bis)}</time>{" "}
        vorgesehen.
      </span>
    </p>
  )
}

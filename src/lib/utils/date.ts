import { LOCALE } from "@/lib/constants"

/** "2026-12-19" zu "19. Dezember 2026", UTC-fest, damit Server und Browser gleich rendern */
export const formatDate = (
  date: string,
  options: Intl.DateTimeFormatOptions = {}
) =>
  new Intl.DateTimeFormat(LOCALE, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
    ...options,
  }).format(new Date(date))

/** YAML liefert Datumsfelder als Date oder String, wir wollen immer ISO */
export const toIsoDate = (value: unknown): string | undefined => {
  if (!value) return undefined
  const date = value instanceof Date ? value : new Date(String(value))
  return Number.isNaN(date.getTime())
    ? undefined
    : date.toISOString().slice(0, 10)
}

/** Heutiger Tag als ISO-Datum in deutscher Zeit, kurz nach Mitternacht gilt schon der neue Tag */
export const heute = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(
    new Date()
  )

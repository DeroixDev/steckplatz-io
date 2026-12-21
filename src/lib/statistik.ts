"use client"

/**
 * Reichweitenmessung für den eigenen Server. Schickt Seitenaufrufe und ein
 * paar Ereignisse an den Sammeldienst unter /api/z (deploy/statistik/). Ohne
 * Cookies und ohne etwas im Browser zu speichern, außer dem freiwilligen
 * Abschalten auf der Datenschutzseite.
 *
 * Aktiv nur, wenn die Seite mit NEXT_PUBLIC_STATISTIK=1 gebaut wurde, also
 * über deploy/hochladen.sh. GitHub Pages und die Vorschau messen nichts.
 */

export type Ereignis =
  | "suche"
  | "suche-leer"
  | "fehlerfinder-start"
  | "fehlerfinder-ergebnis"
  | "code"
  | "suchbild-start"
  | "suchbild-fertig"
  | "planer-3d"
  | "planer-teil"
  | "sandkasten-teilen"
  | "broll"
  | "anleitung-schritt"
  | "quiz-fertig"

const AKTIV = process.env.NEXT_PUBLIC_STATISTIK === "1"

const ZIEL = "/api/z"
export const AUS_SCHLUESSEL = "steckplatz-statistik-aus"

export const messungAus = () => {
  try {
    return window.localStorage.getItem(AUS_SCHLUESSEL) === "1"
  } catch {
    return false
  }
}

const erlaubt = () => {
  if (!AKTIV || typeof window === "undefined") return false
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean }
  if (nav.doNotTrack === "1" || nav.globalPrivacyControl) return false
  if (/^(localhost|127\.|\[::1\])/.test(location.hostname)) return false
  return !messungAus()
}

const senden = (daten: Record<string, string | number>) => {
  if (!erlaubt()) return
  const body = JSON.stringify(daten)
  // sendBeacon überlebt auch das Verlassen der Seite
  const blob = new Blob([body], { type: "text/plain" })
  if (navigator.sendBeacon?.(ZIEL, blob)) return
  fetch(ZIEL, { method: "POST", body, keepalive: true }).catch(() => {})
}

let erster = true

/** Seitenaufruf. Der Verweis zählt nur beim ersten Aufruf, danach ist es die eigene Seite. */
export const zaehleAufruf = (pfad: string) => {
  const daten: Record<string, string | number> = {
    a: "v",
    p: pfad,
    w: window.innerWidth,
  }
  if (erster) {
    erster = false
    if (document.referrer) daten.r = document.referrer
    const utm = new URLSearchParams(location.search).get("utm_source")
    if (utm) daten.u = utm
  }
  senden(daten)
}

/** Ereignis eines Werkzeugs, wert ist eine kurze Kennung, nie etwas Persönliches */
export const zaehle = (name: Ereignis, wert?: string | number) =>
  senden({
    a: "e",
    p: location.pathname,
    n: name,
    ...(wert !== undefined && { d: String(wert).slice(0, 80) }),
  })

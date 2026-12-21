// Ohne "use client": Server- und Client-Komponenten lesen diese Werte direkt.
// Aus einer Client-Datei käme auf dem Server nur ein Verweis an, kein Wert.

/** Gebaut für den eigenen Server mit Sammeldienst */
export const STATISTIK_AKTIV = process.env.NEXT_PUBLIC_STATISTIK === "1"

/**
 * Dashboard mit Beispieldaten, nur für die private Vorschau und die
 * Entwicklung. Die öffentliche Fassung auf GitHub Pages zeigt keins.
 */
export const STATISTIK_BEISPIEL =
  process.env.NEXT_PUBLIC_STATISTIK_BEISPIEL === "1" ||
  process.env.NODE_ENV === "development"

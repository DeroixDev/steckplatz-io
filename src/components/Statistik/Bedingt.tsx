import type { ReactNode } from "react"

import { STATISTIK_AKTIV } from "@/lib/statistik-modus"

/**
 * Für die Datenschutzerklärung: Der Text zur Reichweitenmessung erscheint nur
 * in der Fassung, die tatsächlich misst. Erklärung und Betrieb passen so immer
 * zusammen.
 */
export const NurMitStatistik = ({ children }: { children: ReactNode }) =>
  STATISTIK_AKTIV ? <>{children}</> : null

export const OhneStatistik = ({ children }: { children: ReactNode }) =>
  STATISTIK_AKTIV ? null : <>{children}</>

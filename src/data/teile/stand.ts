/**
 * Datenstand der Teiledatenbank. Alle Werte stammen von der jeweils
 * verlinkten Herstellerseite und wurden in diesem Monat abgerufen. Ändert
 * sich etwas, bekommt die ganze Datenbank einen neuen Stand, damit Artikel,
 * Planer und 3D immer dieselben Zahlen zeigen.
 */
export const DATENSTAND = "2026-12"
export const DATENSTAND_TEXT = "Dezember 2026"

/** Jeder Eintrag nennt seine Quelle, ohne Quelle kommt nichts hinein */
export type Belegt = { src: string }

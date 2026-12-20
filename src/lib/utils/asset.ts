/**
 * Pfad zu einer Datei aus `public`. Liegt die Seite in einem Unterordner,
 * etwa bei GitHub Pages unter /steckplatz-io, kommt der Ordner davor.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

export const asset = (path: string) => `${BASE_PATH}${path}`

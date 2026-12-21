/**
 * Lädt Playwright für die Prüfskripte. Es steht nicht in package.json, damit
 * die normale Installation keinen Browser braucht. Lokal reicht eine globale
 * Installation mit NODE_PATH, in der Prüfung auf GitHub installiert
 * check.yml es für den Lauf (siehe README, Abschnitt Prüfungen).
 */

/** Der kleine Teil von Playwright, den die Skripte nutzen */
export type Antwort = {
  url: () => string
  request: () => { resourceType: () => string }
  body: () => Promise<Buffer>
}
export type Seite = {
  goto: (url: string, optionen?: { waitUntil?: string }) => Promise<unknown>
  waitForTimeout: (ms: number) => Promise<void>
  on: (ereignis: "response", fn: (antwort: Antwort) => void) => void
  addScriptTag: (optionen: { path: string }) => Promise<unknown>
  evaluate: <T>(fn: string | ((arg: never) => T), arg?: unknown) => Promise<T>
  emulateMedia: (optionen: { colorScheme: "light" | "dark" }) => Promise<void>
  close: () => Promise<void>
}
export type Browser = {
  newPage: (optionen?: {
    viewport?: { width: number; height: number }
    colorScheme?: "light" | "dark"
  }) => Promise<Seite>
  close: () => Promise<void>
}

export const starteBrowser = async (): Promise<Browser> => {
  let playwright: {
    chromium: { launch: (optionen: { args: string[] }) => Promise<Browser> }
  }
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    playwright = require("playwright")
  } catch {
    throw new Error(
      "Playwright fehlt. Einmalig: npm i -g playwright && npx playwright install chromium, dann mit NODE_PATH=$(npm root -g) starten."
    )
  }
  // WebGL per Software, sonst bleiben die 3D-Seiten ohne Grafikkarte leer
  return playwright.chromium.launch({
    args: [
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
      "--ignore-gpu-blocklist",
    ],
  })
}

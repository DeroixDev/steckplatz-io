import common from "@/intl/de/common.json"

type Key = keyof typeof common

/**
 * Texte aus `src/intl/de/common.json` für Client-Komponenten. Ersetzt
 * `useTranslations` von next-intl im Browser: Die Seite ist einsprachig und
 * die Texte haben keine Platzhalter, die Formatierungsbibliothek (rund 10 KB
 * komprimiert auf jeder Seite) bringt hier nichts. Auf dem Server bleibt
 * next-intl. Kommen Platzhalter dazu, gehört das hier ergänzt.
 */
export const useTranslations = (namespace: "common") => {
  void namespace
  return (key: Key) => common[key]
}

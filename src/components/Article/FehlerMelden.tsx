import { Flag } from "lucide-react"

import { KONTAKT_MAIL, REPO_URL, SITE_URL } from "@/lib/constants"

type FehlerMeldenProps = {
  title: string
  href: string
}

/**
 * Rückkanal am Artikelende. Erscheint nur, wenn eine Kontaktadresse oder das
 * öffentliche Repository gesetzt ist. Der Betreff nennt den Artikel, damit
 * eine Meldung ohne Rückfrage zugeordnet werden kann.
 */
export const FehlerMelden = ({ title, href }: FehlerMeldenProps) => {
  if (!KONTAKT_MAIL && !REPO_URL) return null

  const seite = `${SITE_URL.replace(/\/$/, "")}${href}`
  const betreff = `Fehler im Artikel „${title}“`
  const text = `Seite: ${seite}\n\nWas stimmt nicht?\n\n`
  const mail = KONTAKT_MAIL
    ? `mailto:${KONTAKT_MAIL}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text)}`
    : ""
  const repo = REPO_URL.replace(/\/$/, "")
  const issue = repo
    ? `${repo}/issues/new?title=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text)}`
    : ""
  const datei = repo ? `${repo}/blob/main/public/content${href}index.md` : ""

  return (
    <aside
      className="not-prose mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-4 text-sm text-body-medium"
      aria-label="Fehler melden"
      data-flow="skip"
    >
      <Flag className="size-4 shrink-0" aria-hidden />
      <span>Fehler gefunden?</span>
      {mail && (
        <a href={mail} className="font-medium">
          Schreib uns
        </a>
      )}
      {issue && (
        <a href={issue} className="font-medium" rel="noopener">
          {mail ? "Oder auf GitHub melden" : "Auf GitHub melden"}
        </a>
      )}
      {datei && (
        <a href={datei} className="font-medium" rel="noopener">
          Quelltext des Artikels
        </a>
      )}
    </aside>
  )
}

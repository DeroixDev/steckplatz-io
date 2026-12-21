/**
 * Fassungen einer Artikeldatei aus der Git-Geschichte, für scripts/daten.ts
 * und scripts/pruefen.ts. Ohne Git oder außerhalb eines Repos liefern alle
 * Funktionen leere Ergebnisse, die Skripte überspringen dann ihre Prüfung.
 */
import matter from "gray-matter"
import { execFileSync } from "node:child_process"

/** Führt git aus, bei jedem Fehler null statt einer Ausnahme */
export const git = (...args: string[]): string | null => {
  try {
    return execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 64 * 1024 * 1024,
    })
  } catch {
    return null
  }
}

export const hatGit = () => git("rev-parse", "--is-inside-work-tree") !== null

/** Datum als ISO-Tag, egal ob YAML ein Date oder einen String liefert */
export const isoTag = (wert: unknown): string => {
  if (!wert) return ""
  if (wert instanceof Date) return wert.toISOString().slice(0, 10)
  return String(wert).slice(0, 10)
}

/** Heutiges Datum in deutscher Zeit, damit spät abends nicht der Vortag gilt */
export const heuteBerlin = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(
    new Date()
  )

/**
 * Was am Artikel inhaltlich zählt: Titel, Beschreibung und Text. Kopfzeilen
 * wie updated, sources oder related ändern den Artikel nicht.
 */
export const inhalt = (roh: string) => {
  const { data, content } = matter(roh)
  return JSON.stringify([
    String(data.title ?? "").trim(),
    String(data.description ?? "").trim(),
    content.trim(),
  ])
}

export type Fassung = {
  commit: string
  datum: string
  /** Pfad der Datei in diesem Commit, nach Umbenennungen ein anderer */
  pfad: string
}

/** Alle Commits, die die Datei verändert haben, älteste zuerst, über Umbenennungen hinweg */
export const fassungen = (datei: string): Fassung[] => {
  const log = git(
    "log",
    "--follow",
    "--format=%x00%H %as",
    "--name-only",
    "--",
    datei
  )
  if (!log) return []
  return log
    .split("\0")
    .filter(Boolean)
    .map((block) => {
      const [kopf, ...namen] = block.trim().split("\n")
      const [commit, datum] = kopf.split(" ")
      return { commit, datum, pfad: namen.filter(Boolean).at(-1) ?? datei }
    })
    .reverse()
}

/** Inhalt der Datei in einem Commit oder null, wenn sie dort fehlt */
export const dateiIn = (commit: string, pfad: string) =>
  git("show", `${commit}:${pfad}`)

/** Ein Gerüst mit "Text folgt" ist noch keine Fassung des Artikels */
export const istGeruest = (roh: string) => matter(roh).data.incomplete === true

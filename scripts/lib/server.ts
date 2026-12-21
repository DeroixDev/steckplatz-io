/**
 * Liefert `out/` für die Prüfskripte aus. Läuft auf dem Port schon ein Server,
 * wird der genutzt, sonst startet ein kleiner eigener. Kein Ersatz für den
 * echten Webserver: keine Kompression, keine Weiterleitungen.
 */
import { createReadStream, existsSync, statSync } from "node:fs"
import { createServer, type Server } from "node:http"
import { extname, join, normalize } from "node:path"

const TYPEN: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".ico": "image/x-icon",
}

const laeuft = async (basis: string) => {
  try {
    const antwort = await fetch(basis, { signal: AbortSignal.timeout(1500) })
    return antwort.ok
  } catch {
    return false
  }
}

/** Startet bei Bedarf den Server und gibt Adresse und Abschalter zurück */
export const starteServer = async (
  port = Number(process.env.PORT ?? 3301),
  ordner = "out"
): Promise<{ basis: string; stop: () => void }> => {
  const basis = `http://localhost:${port}`
  if (await laeuft(basis)) return { basis, stop: () => {} }
  if (!existsSync(ordner))
    throw new Error(`${ordner}/ fehlt, erst bauen: pnpm build`)

  const server: Server = createServer((anfrage, antwort) => {
    const pfad = decodeURIComponent((anfrage.url ?? "/").split("?")[0])
    let datei = normalize(join(ordner, pfad))
    if (!datei.startsWith(normalize(ordner))) {
      antwort.writeHead(403).end()
      return
    }
    if (existsSync(datei) && statSync(datei).isDirectory())
      datei = join(datei, "index.html")
    if (!existsSync(datei)) {
      antwort.writeHead(404, { "content-type": TYPEN[".html"] })
      createReadStream(join(ordner, "404.html")).pipe(antwort)
      return
    }
    antwort.writeHead(200, {
      "content-type": TYPEN[extname(datei)] ?? "application/octet-stream",
    })
    createReadStream(datei).pipe(antwort)
  })
  await new Promise<void>((fertig) => server.listen(port, fertig))
  return { basis, stop: () => server.close() }
}

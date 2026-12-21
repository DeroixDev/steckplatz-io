/*
 * Service Worker für die Werkbank: Bauanleitung, Fehlercodes und Fehlerfinder
 * laden nach dem ersten Besuch auch ohne Netz.
 *
 * Seiten: Netz zuerst, bei Funkloch oder nach vier Sekunden ohne Antwort aus
 * dem Cache. Dateien unter _next/static tragen eine Prüfsumme im Namen und
 * ändern sich nie, sie kommen zuerst aus dem Cache. Alles andere, vor allem
 * die Reichweitenmessung unter api/, geht am Service Worker vorbei.
 *
 * Läuft unter der Wurzel (eigener Server) und unter einem Unterpfad (GitHub
 * Pages), deshalb sind alle Pfade relativ zum Ort dieser Datei.
 */

// Bei Änderungen an dieser Datei hochzählen, alte Caches fliegen dann raus
const VERSION = 1
const PREFIX = "steckplatz-werkbank-"
const CACHE = `${PREFIX}${VERSION}`

/** "/" auf dem eigenen Server, "/steckplatz-io/" auf GitHub Pages */
const BASIS = new URL("./", self.location.href).pathname
const SEITEN = ["bauanleitung/", "fehlercodes/", "fehlerfinder/"].map(
  (pfad) => BASIS + pfad
)
/** Ordner mit Bildern, die diese Seiten zeigen */
const BILDER = ["anleitung/", "illustrationen/"]
/** Obergrenze für Einträge, sonst wachsen alte Stände nach jedem Update an */
const HOECHSTENS = 400
/** So lange darf das Netz für eine Seite brauchen, bevor der Cache einspringt */
const GEDULD = 4000

/** Pfad einer Seite ohne index.html und mit Schrägstrich am Ende */
const seitenPfad = (url) => {
  let pfad = url.pathname.replace(/index\.html$/, "")
  if (!pfad.endsWith("/")) pfad += "/"
  return pfad
}

const istSeite = (url) => SEITEN.includes(seitenPfad(url))

/**
 * Alle Dateien, die eine Seite braucht: Skripte, Styles, Schriften und
 * Illustrationen. Die Standbilder der Bauanleitung (gut 2 MB) nur, wenn die
 * Seite wirklich geöffnet wurde. Gefunden im HTML und im eingebetteten
 * Seitenzustand.
 */
const dateienIn = (text, mitStandbildern) => {
  const gefunden = new Set()
  for (const [, pfad] of text.matchAll(/_next\/static\/([^"'\s()\\?#<>]+)/g))
    gefunden.add(`${BASIS}_next/static/${pfad}`)
  for (const [, ordner, datei] of text.matchAll(
    /\/(anleitung|illustrationen)\/([\w.-]+\.(?:webp|png|jpe?g|svg))/g
  ))
    if (mitStandbildern || ordner !== "anleitung")
      gefunden.add(`${BASIS}${ordner}/${datei}`)
  return [...gefunden]
}

/** Legt fehlende Dateien ab, Styles werden nach Schriften durchsucht */
const ablegen = async (cache, pfade) => {
  const styles = []
  await Promise.all(
    pfade.map(async (pfad) => {
      const da = await cache.match(pfad)
      if (da) {
        if (pfad.endsWith(".css")) styles.push([pfad, await da.clone().text()])
        // Neu einsortieren, damit beim Aufräumen nur Ungenutztes fällt
        await cache.put(pfad, da)
        return
      }
      try {
        const antwort = await fetch(pfad)
        if (!antwort.ok) return
        if (pfad.endsWith(".css"))
          styles.push([pfad, await antwort.clone().text()])
        await cache.put(pfad, antwort)
      } catch {
        // Kein Netz: beim nächsten Besuch noch einmal
      }
    })
  )
  // Schriften stehen relativ zur CSS-Datei darin, etwa url(../media/x.woff2)
  const schriften = styles.flatMap(([pfad, css]) =>
    [...css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)]
      .map(([, ziel]) => new URL(ziel, new URL(pfad, self.location.href)))
      .filter(
        (url) =>
          url.origin === self.location.origin &&
          url.pathname.startsWith(`${BASIS}_next/static/`)
      )
      .map((url) => url.pathname)
  )
  if (schriften.length) await ablegen(cache, schriften)
}

/** Löscht die ältesten Einträge über der Obergrenze, Seiten bleiben */
const aufraeumen = async (cache) => {
  const schluessel = await cache.keys()
  let zuViel = schluessel.length - HOECHSTENS
  for (const anfrage of schluessel) {
    if (zuViel <= 0) break
    if (istSeite(new URL(anfrage.url))) continue
    await cache.delete(anfrage)
    zuViel--
  }
}

/** Speichert eine Seite und alles, was sie zum Anzeigen braucht */
const vorhalten = async (pfad, antwort, mitBildern) => {
  const cache = await caches.open(CACHE)
  const text = await antwort.clone().text()
  await cache.put(pfad, antwort)
  await ablegen(cache, dateienIn(text, mitBildern))
  await aufraeumen(cache)
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      // Standbilder nur für die Seite, auf der der Service Worker entstand
      const offen = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      })
      const besucht = new Set(offen.map((fenster) => seitenPfad(new URL(fenster.url))))
      await Promise.all(
        SEITEN.map(async (pfad) => {
          try {
            const antwort = await fetch(pfad, { cache: "no-cache" })
            if (antwort.ok) await vorhalten(pfad, antwort, besucht.has(pfad))
          } catch {
            // Ohne Netz bleibt es beim nächsten Besuch
          }
        })
      )
      await self.skipWaiting()
    })()
  )
})

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name)
      await self.clients.claim()
    })()
  )
})

/** Seite: Netz zuerst, Cache bei Fehler oder zu langer Wartezeit */
const seite = async (event, pfad) => {
  const netz = fetch(event.request).then((antwort) => {
    if (antwort.ok && !antwort.redirected)
      event.waitUntil(vorhalten(pfad, antwort.clone(), true).catch(() => {}))
    return antwort
  })
  event.waitUntil(netz.catch(() => {}))
  const ausCache = async () => {
    const cache = await caches.open(CACHE)
    return cache.match(pfad)
  }
  let uhr
  const warten = new Promise((weiter) => {
    uhr = setTimeout(weiter, GEDULD)
  })
  try {
    const erste = await Promise.race([netz, warten])
    if (erste) return erste
    // Netz zu langsam: Cache nehmen, falls vorhanden, sonst weiter warten
    return (await ausCache()) || (await netz)
  } catch {
    const gespeichert = await ausCache()
    if (gespeichert) return gespeichert
    throw new Error("Seite weder im Netz noch im Cache")
  } finally {
    clearTimeout(uhr)
  }
}

/** Datei: Cache zuerst, sonst Netz. Abgelegt wird nur für die drei Seiten. */
const datei = async (event, url) => {
  const cache = await caches.open(CACHE)
  const gespeichert = await cache.match(url.pathname)
  if (gespeichert) return gespeichert
  const antwort = await fetch(event.request)
  if (antwort.ok && antwort.type === "basic") {
    const fenster = event.clientId && (await self.clients.get(event.clientId))
    if (fenster && istSeite(new URL(fenster.url)))
      event.waitUntil(cache.put(url.pathname, antwort.clone()).catch(() => {}))
  }
  return antwort
}

self.addEventListener("fetch", (event) => {
  const anfrage = event.request
  if (anfrage.method !== "GET") return
  const url = new URL(anfrage.url)
  if (url.origin !== self.location.origin) return
  if (!url.pathname.startsWith(BASIS)) return
  const rest = url.pathname.slice(BASIS.length)
  // Reichweitenmessung nie abfangen oder speichern
  if (rest.startsWith("api/")) return
  // Teilbereiche (Range) etwa bei Videos dem Browser überlassen
  if (anfrage.headers.has("range")) return

  if (anfrage.mode === "navigate") {
    if (istSeite(url)) event.respondWith(seite(event, seitenPfad(url)))
    return
  }
  if (
    rest.startsWith("_next/static/") ||
    BILDER.some((ordner) => rest.startsWith(ordner))
  )
    event.respondWith(datei(event, url))
})

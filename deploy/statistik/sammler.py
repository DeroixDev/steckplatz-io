#!/usr/bin/env python3
"""Sammeldienst für die Steckplatz-Statistik.

Nimmt Seitenaufrufe und Ereignisse der Website an und wertet sie für das
Dashboard unter /statistik/ aus. Nur Python 3.9+ ohne Zusatzpakete, die Daten
liegen in einer SQLite-Datei.

Datenschutz, so wie in der Datenschutzerklärung beschrieben:
  * keine Cookies, nichts im Browser gespeichert
  * die IP-Adresse wird nie gespeichert. Für das Zählen von Besuchern wird
    sie mit dem Browserkennzeichen und einem Zufallswert gehasht. Der
    Zufallswert gilt einen Tag und wird danach gelöscht, ab dann lässt sich
    der Hash keiner Adresse mehr zuordnen und am Folgetag ist derselbe
    Besucher ein neuer.
  * vom Verweis bleibt nur der Hostname, vom Browserkennzeichen nur die
    Geräteklasse

Abrufe von Crawlern führen kein JavaScript aus. Die schreibt nginx in ein
eigenes Protokoll (siehe nginx-http.conf), der Dienst liest es nach.

Aufruf: python3 sammler.py, Einstellungen über Umgebungsvariablen:
  STATISTIK_DB      Pfad der Datenbank      (./statistik.db)
  STATISTIK_PORT    Port auf 127.0.0.1      (8787)
  STATISTIK_BOTLOG  Crawler-Protokoll       (/var/log/steckplatz/crawler.log)
  STATISTIK_HOST    eigene Domain, Verweise von dort zählen als direkt
  STATISTIK_TAGE    Aufbewahrung in Tagen   (400)
"""

import hashlib
import json
import os
import re
import secrets
import sqlite3
import threading
import time
from datetime import date, datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlsplit

try:
    from zoneinfo import ZoneInfo

    ZONE = ZoneInfo("Europe/Berlin")
except Exception:  # ohne Zeitzonendaten zählt der Tag in UTC
    ZONE = timezone.utc

DB = os.environ.get("STATISTIK_DB", "statistik.db")
PORT = int(os.environ.get("STATISTIK_PORT", "8787"))
BOTLOG = os.environ.get("STATISTIK_BOTLOG", "/var/log/steckplatz/crawler.log")
HOST = os.environ.get("STATISTIK_HOST", "").lower().removeprefix("www.")
TAGE = int(os.environ.get("STATISTIK_TAGE", "400"))
MAX_BODY = 2048

# Ereignisse, die die Website senden darf. Alles andere wird verworfen, so
# kann niemand beliebige Namen in die Datenbank schreiben.
EREIGNISSE = {
    "suche",
    "suche-leer",
    "fehlerfinder-start",
    "fehlerfinder-ergebnis",
    "code",
    "suchbild-start",
    "suchbild-fertig",
    "planer-3d",
    "planer-teil",
    "sandkasten-teilen",
    "broll",
    "anleitung-schritt",
    "quiz-fertig",
}

SUCHMASCHINEN = (
    "google.",
    "bing.com",
    "duckduckgo.com",
    "ecosia.org",
    "startpage.com",
    "qwant.com",
    "search.yahoo.",
    "search.brave.com",
    "yandex.",
    "baidu.com",
    "web.de",
    "t-online.de",
)
KI = (
    "chatgpt.com",
    "chat.openai.com",
    "perplexity.ai",
    "claude.ai",
    "gemini.google.com",
    "copilot.microsoft.com",
    "you.com",
    "phind.com",
    "chat.mistral.ai",
    "meta.ai",
    "kagi.com",
)
SOZIAL = (
    "reddit.com",
    "youtube.com",
    "youtu.be",
    "twitter.com",
    "x.com",
    "t.co",
    "instagram.com",
    "tiktok.com",
    "facebook.com",
    "discord.com",
    "linkedin.com",
    "mastodon.",
    "bsky.app",
    "github.com",
)
BOT_UA = re.compile(
    r"bot|crawl|spider|slurp|headless|preview|fetch|python|curl|wget|"
    r"lighthouse|pagespeed|monitor|scrapy|httpclient",
    re.I,
)


def heute(ts=None):
    return datetime.fromtimestamp(ts or time.time(), ZONE).date().isoformat()


def herkunft(host):
    if not host or host == HOST:
        return "direkt"
    if host.startswith("gemini.google."):
        return "ki"
    for gruppe, liste in (("ki", KI), ("suche", SUCHMASCHINEN), ("sozial", SOZIAL)):
        if any(host == m or host.endswith("." + m) or (m.endswith(".") and m in host) for m in liste):
            return gruppe
    return "sonstige"


def geraet(ua, breite):
    if re.search(r"iPad|Tablet", ua) or (re.search(r"Android", ua) and not re.search(r"Mobile", ua)):
        return "tablet"
    if re.search(r"Mobi|iPhone|Android", ua):
        return "mobil"
    if isinstance(breite, int) and 0 < breite < 700:
        return "mobil"
    return "desktop"


def text(value, laenge):
    if not isinstance(value, str):
        return ""
    value = "".join(ch for ch in value if ch.isprintable())
    return value.strip()[:laenge]


class Speicher:
    def __init__(self, pfad):
        self.db = sqlite3.connect(pfad, check_same_thread=False, isolation_level=None)
        self.lock = threading.Lock()
        self.db.execute("PRAGMA journal_mode=WAL")
        self.db.executescript(
            """
            CREATE TABLE IF NOT EXISTS ereignis (
              ts INTEGER, tag TEXT, besucher TEXT, art TEXT, pfad TEXT,
              name TEXT, wert TEXT, quelle TEXT, herkunft TEXT, geraet TEXT
            );
            CREATE INDEX IF NOT EXISTS ereignis_tag ON ereignis (tag);
            CREATE TABLE IF NOT EXISTS crawler (ts INTEGER, tag TEXT, bot TEXT, pfad TEXT, status INTEGER);
            CREATE INDEX IF NOT EXISTS crawler_tag ON crawler (tag);
            CREATE TABLE IF NOT EXISTS salz (tag TEXT PRIMARY KEY, wert TEXT);
            CREATE TABLE IF NOT EXISTS stand (schluessel TEXT PRIMARY KEY, wert TEXT);
            """
        )
        self.salz_tag = None
        self.salz = None

    def tagessalz(self, tag):
        """Ein Zufallswert pro Tag, ältere werden gelöscht"""
        if self.salz_tag != tag:
            self.db.execute("DELETE FROM salz WHERE tag <> ?", (tag,))
            row = self.db.execute("SELECT wert FROM salz WHERE tag = ?", (tag,)).fetchone()
            if row:
                self.salz = row[0]
            else:
                self.salz = secrets.token_hex(16)
                self.db.execute("INSERT INTO salz VALUES (?, ?)", (tag, self.salz))
            self.salz_tag = tag
        return self.salz

    def aufraeumen(self):
        grenze = (date.today() - timedelta(days=TAGE)).isoformat()
        with self.lock:
            self.db.execute("DELETE FROM ereignis WHERE tag < ?", (grenze,))
            self.db.execute("DELETE FROM crawler WHERE tag < ?", (grenze,))

    def ereignis(self, daten, ip, ua):
        art = daten.get("a")
        if art not in ("v", "e"):
            return False
        pfad = text(daten.get("p"), 200).split("?")[0].split("#")[0]
        if not pfad.startswith("/") or pfad.startswith("/statistik"):
            return False
        name = text(daten.get("n"), 40) if art == "e" else ""
        if art == "e" and name not in EREIGNISSE:
            return False
        wert = text(daten.get("d"), 80)
        if name.startswith("suche"):
            wert = re.sub(r"\s+", " ", wert.lower())
        verweis = text(daten.get("r"), 300)
        quelle = ""
        if verweis:
            try:
                quelle = (urlsplit(verweis).hostname or "").lower().removeprefix("www.")
            except ValueError:
                quelle = ""
        utm = text(daten.get("u"), 40).lower()
        art_herkunft = herkunft(quelle)
        if utm and art_herkunft == "direkt":
            quelle, art_herkunft = "utm:" + utm, "kampagne"
        breite = daten.get("w")
        now = time.time()
        tag = heute(now)
        with self.lock:
            salz = self.tagessalz(tag)
            besucher = hashlib.sha256(f"{salz}|{ip}|{ua}".encode()).hexdigest()[:16]
            self.db.execute(
                "INSERT INTO ereignis VALUES (?,?,?,?,?,?,?,?,?,?)",
                (
                    int(now),
                    tag,
                    besucher,
                    art,
                    pfad,
                    name,
                    wert,
                    quelle if art == "v" else "",
                    art_herkunft if art == "v" else "",
                    geraet(ua, breite if isinstance(breite, int) else 0),
                ),
            )
        return True

    def crawler_einlesen(self):
        """Liest neue Zeilen aus dem nginx-Protokoll, auch nach dem Rotieren"""
        if not os.path.exists(BOTLOG):
            return
        with self.lock:
            stand = dict(self.db.execute("SELECT schluessel, wert FROM stand").fetchall())
            inode, offset = int(stand.get("inode", 0)), int(stand.get("offset", 0))
            info = os.stat(BOTLOG)
            zeilen = []
            if info.st_ino != inode and inode:
                alt = BOTLOG + ".1"
                if os.path.exists(alt) and os.stat(alt).st_ino == inode:
                    zeilen += self._lesen(alt, offset)[0]
                offset = 0
            if info.st_size < offset:  # abgeschnitten
                offset = 0
            neu, offset = self._lesen(BOTLOG, offset)
            zeilen += neu
            rows = []
            for zeile in zeilen:
                teile = zeile.split("\t")
                if len(teile) != 4:
                    continue
                try:
                    ts = int(float(teile[0]))
                    status = int(teile[3])
                except ValueError:
                    continue
                rows.append((ts, heute(ts), teile[1][:40], teile[2][:200], status))
            if rows:
                self.db.executemany("INSERT INTO crawler VALUES (?,?,?,?,?)", rows)
            self.db.executemany(
                "INSERT OR REPLACE INTO stand VALUES (?, ?)",
                (("inode", str(info.st_ino)), ("offset", str(offset))),
            )

    @staticmethod
    def _lesen(pfad, offset):
        with open(pfad, "rb") as f:
            f.seek(offset)
            daten = f.read(32 * 1024 * 1024)
        # nur vollständige Zeilen, der Rest kommt beim nächsten Mal
        ende = daten.rfind(b"\n") + 1
        zeilen = daten[:ende].decode("utf-8", errors="replace").splitlines()
        return zeilen, offset + ende

    def auswertung(self, von, bis):
        q = lambda sql, *args: self.db.execute(sql, args).fetchall()  # noqa: E731
        tage = (date.fromisoformat(bis) - date.fromisoformat(von)).days + 1
        vor_bis = (date.fromisoformat(von) - timedelta(days=1)).isoformat()
        vor_von = (date.fromisoformat(von) - timedelta(days=tage)).isoformat()

        def summen(a, b):
            v, b_, e = q(
                "SELECT SUM(art='v'), COUNT(DISTINCT CASE WHEN art='v' THEN tag||besucher END), "
                "SUM(art='e') FROM ereignis WHERE tag BETWEEN ? AND ?",
                a,
                b,
            )[0]
            k = q(
                "SELECT COUNT(*) FROM crawler WHERE tag BETWEEN ? AND ? AND status < 400",
                a,
                b,
            )[0][0]
            return {"aufrufe": v or 0, "besucher": b_ or 0, "ereignisse": e or 0, "crawler": k or 0}

        with self.lock:
            verlauf = {
                tag: {"tag": tag, "aufrufe": v, "besucher": b}
                for tag, v, b in q(
                    "SELECT tag, COUNT(*), COUNT(DISTINCT besucher) FROM ereignis "
                    "WHERE art='v' AND tag BETWEEN ? AND ? GROUP BY tag",
                    von,
                    bis,
                )
            }
            ki_tage = dict(
                q(
                    "SELECT tag, COUNT(*) FROM crawler WHERE tag BETWEEN ? AND ? "
                    "AND status < 400 GROUP BY tag",
                    von,
                    bis,
                )
            )
            reihe = []
            for i in range(tage):
                tag = (date.fromisoformat(von) + timedelta(days=i)).isoformat()
                eintrag = verlauf.get(tag, {"tag": tag, "aufrufe": 0, "besucher": 0})
                eintrag["crawler"] = ki_tage.get(tag, 0)
                reihe.append(eintrag)
            werkzeuge = [
                {"name": n, "anzahl": c, "besucher": b}
                for n, c, b in q(
                    "SELECT name, COUNT(*), COUNT(DISTINCT tag||besucher) FROM ereignis "
                    "WHERE art='e' AND tag BETWEEN ? AND ? AND name NOT LIKE 'suche%' "
                    "GROUP BY name ORDER BY 2 DESC",
                    von,
                    bis,
                )
            ]
            werte = {}
            for n, w, c in q(
                "SELECT name, wert, COUNT(*) FROM ereignis WHERE art='e' AND tag BETWEEN ? AND ? "
                "AND wert <> '' AND name NOT LIKE 'suche%' GROUP BY name, wert ORDER BY 3 DESC",
                von,
                bis,
            ):
                liste = werte.setdefault(n, [])
                if len(liste) < 12:
                    liste.append({"wert": w, "anzahl": c})
            ergebnis = {
                "von": von,
                "bis": bis,
                "summen": summen(von, bis),
                "vorher": summen(vor_von, vor_bis),
                "verlauf": reihe,
                "seiten": [
                    {"pfad": p, "aufrufe": c, "besucher": b}
                    for p, c, b in q(
                        "SELECT pfad, COUNT(*), COUNT(DISTINCT tag||besucher) FROM ereignis "
                        "WHERE art='v' AND tag BETWEEN ? AND ? GROUP BY pfad ORDER BY 2 DESC LIMIT 15",
                        von,
                        bis,
                    )
                ],
                "herkunft": [
                    {"art": a, "besucher": b}
                    for a, b in q(
                        "SELECT herkunft, COUNT(DISTINCT tag||besucher) FROM ereignis "
                        "WHERE art='v' AND tag BETWEEN ? AND ? AND herkunft <> '' "
                        "GROUP BY herkunft ORDER BY 2 DESC",
                        von,
                        bis,
                    )
                ],
                "quellen": [
                    {"quelle": s, "art": a, "besucher": b}
                    for s, a, b in q(
                        "SELECT quelle, herkunft, COUNT(DISTINCT tag||besucher) FROM ereignis "
                        "WHERE art='v' AND tag BETWEEN ? AND ? AND quelle <> '' AND herkunft <> 'direkt' "
                        "GROUP BY quelle ORDER BY 3 DESC LIMIT 12",
                        von,
                        bis,
                    )
                ],
                "geraete": [
                    {"geraet": g, "besucher": b}
                    for g, b in q(
                        "SELECT geraet, COUNT(DISTINCT tag||besucher) FROM ereignis "
                        "WHERE art='v' AND tag BETWEEN ? AND ? GROUP BY geraet ORDER BY 2 DESC",
                        von,
                        bis,
                    )
                ],
                "werkzeuge": werkzeuge,
                "werte": werte,
                "suche": [
                    {"begriff": w, "anzahl": c}
                    for w, c in q(
                        "SELECT wert, COUNT(*) FROM ereignis WHERE name='suche' AND tag BETWEEN ? AND ? "
                        "GROUP BY wert ORDER BY 2 DESC LIMIT 15",
                        von,
                        bis,
                    )
                ],
                "sucheLeer": [
                    {"begriff": w, "anzahl": c}
                    for w, c in q(
                        "SELECT wert, COUNT(*) FROM ereignis WHERE name='suche-leer' AND tag BETWEEN ? AND ? "
                        "GROUP BY wert ORDER BY 2 DESC LIMIT 15",
                        von,
                        bis,
                    )
                ],
                "crawler": [
                    {"bot": b, "abrufe": c, "zuletzt": z}
                    for b, c, z in q(
                        "SELECT bot, COUNT(*), MAX(ts) FROM crawler WHERE tag BETWEEN ? AND ? "
                        "AND status < 400 GROUP BY bot ORDER BY 2 DESC",
                        von,
                        bis,
                    )
                ],
                "crawlerSeiten": [
                    {"pfad": p, "abrufe": c}
                    for p, c in q(
                        "SELECT pfad, COUNT(*) FROM crawler WHERE tag BETWEEN ? AND ? AND status < 400 "
                        "GROUP BY pfad ORDER BY 2 DESC LIMIT 10",
                        von,
                        bis,
                    )
                ],
                "stand": int(time.time()),
            }
        return ergebnis


speicher = None


class Handler(BaseHTTPRequestHandler):
    server_version = "steckplatz-statistik"
    sys_version = ""

    def log_message(self, *args):  # keine Zugriffsprotokolle mit IP-Adressen
        pass

    def antwort(self, code, body=b"", typ="application/json"):
        self.send_response(code)
        self.send_header("Content-Type", typ)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if body:
            self.wfile.write(body)

    def do_POST(self):
        if urlsplit(self.path).path.rstrip("/") != "/api/z":
            return self.antwort(404)
        laenge = int(self.headers.get("Content-Length") or 0)
        if laenge <= 0 or laenge > MAX_BODY:
            return self.antwort(413)
        ua = self.headers.get("User-Agent", "")[:400]
        # Do Not Track und Global Privacy Control: nichts zählen
        if self.headers.get("DNT") == "1" or self.headers.get("Sec-GPC") == "1" or BOT_UA.search(ua):
            self.rfile.read(laenge)
            return self.antwort(204)
        try:
            daten = json.loads(self.rfile.read(laenge).decode("utf-8"))
        except (ValueError, UnicodeDecodeError):
            return self.antwort(400)
        if not isinstance(daten, dict):
            return self.antwort(400)
        ip = self.headers.get("X-Real-IP") or self.client_address[0]
        speicher.ereignis(daten, ip, ua)
        self.antwort(204)

    def do_GET(self):
        teile = urlsplit(self.path)
        if teile.path.rstrip("/") != "/api/z/stats":
            return self.antwort(404)
        args = parse_qs(teile.query)
        try:
            bis = date.fromisoformat(args.get("bis", [heute()])[0])
            von = date.fromisoformat(args.get("von", [(bis - timedelta(days=29)).isoformat()])[0])
        except ValueError:
            return self.antwort(400)
        if von > bis or (bis - von).days > 400:
            return self.antwort(400)
        try:
            speicher.crawler_einlesen()
        except OSError:
            pass
        body = json.dumps(speicher.auswertung(von.isoformat(), bis.isoformat())).encode()
        self.antwort(200, body)


def hintergrund():
    while True:
        try:
            speicher.crawler_einlesen()
            speicher.aufraeumen()
        except Exception as fehler:  # der Dienst soll weiterlaufen
            print("Hintergrund:", fehler, flush=True)
        time.sleep(300)


def main():
    global speicher
    speicher = Speicher(DB)
    threading.Thread(target=hintergrund, daemon=True).start()
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print(f"Statistik läuft auf 127.0.0.1:{PORT}, Datenbank {DB}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()

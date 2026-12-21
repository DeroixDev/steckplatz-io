# Steckplatz

PC-Building-Guide: kaufen, bauen, Fehler finden. Dazu eine interaktive Bauanleitung in 3D, ein Fehlerfinder, Quizfragen, ein Glossar und ein News-Bereich.

Name, Claim und Adresse stehen in `src/lib/constants.ts`. Wortmarke und Zeichen zeichnet `scripts/marke.py`, es schreibt `src/components/Brand/paths.ts` und `app/icon.svg`. Header, Footer, Favicon und die Aufdrucke auf den 3D-Teilen nutzen dieselben Pfade. `favicon.ico`, `apple-icon.png` und `og.png` sind daraus exportiert.

## Start

Voraussetzung: Node 22 und pnpm 10.

```bash
pnpm install
pnpm dev      # Entwicklung auf http://localhost:3000
pnpm build    # statische Seite nach out/
pnpm start    # out/ lokal ansehen
```

`out/` ist eine rein statische Seite und läuft auf jedem Webspace.

| Variable                 | Zweck                                                   |
| ------------------------ | ------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`   | Adresse der Seite, für Sitemap, RSS und Vorschaubilder  |
| `NEXT_PUBLIC_REPO_URL`   | optional, blendet im Footer den Link zum Repository ein |
| `ANTHROPIC_API_KEY`      | nur für die News-Automatik                              |
| `NEWS_MODEL`, `NEWS_MAX` | optional, Modell und Höchstzahl der Meldungen pro Lauf  |

## Wo was liegt

| Inhalt                        | Datei                                                     |
| ----------------------------- | --------------------------------------------------------- |
| Bereiche, Kategorien, Artikel | `src/data/guide.ts`                                       |
| Artikeltexte                  | `public/content/<bereich>/<kategorie>/<artikel>/index.md` |
| Bauanleitung                  | `src/data/build-steps.ts`                                 |
| Fehlerfinder                  | `src/data/fault-finder.ts`                                |
| Glossar, Quiz, Preise         | `src/data/glossary.ts`, `quizzes.ts`, `prices.ts`         |
| News                          | `public/content/news/<meldung>/index.md`                  |

Menü, Footer, Übersichten, Suche und Sitemap entstehen aus `guide.ts`. Dort wird nichts doppelt gepflegt.

### Artikel schreiben

1. Neuen Artikel in `src/data/guide.ts` eintragen.
2. `pnpm artikel` legt das Gerüst an. Vorhandene Dateien werden nie überschrieben.
3. Text schreiben und `incomplete: true` entfernen. Damit verschwindet der Hinweis "in Arbeit".

Ans Ende gehören `related` (drei Adressen, werden zu Karten) und, wo Fakten aus dem Netz stammen, `sources` mit Titel und Adresse. Beides steht im Kopf der Datei.

**Vertiefungen** sind die zweite Artikelart. Sie tragen in `guide.ts` das Niveau `V` (`vertiefung`), erscheinen in Listen mit eigener Markierung und im Filter auf `/artikel/` als „Vertiefung“. Eine Vertiefung hat 1.500 bis 2.500 Wörter, mindestens drei Quellen und wird von ihrem Grundartikel aus im Fließtext verlinkt. Sie wiederholt den Grundartikel nicht, sondern setzt dort an, wo er aufhört.

### Bausteine für Artikel

Sie liegen in `src/components/Article` und funktionieren in jedem Artikel ohne Import. Faustregel: mindestens vier je Artikel.

| Baustein                                                                 | Wofür                                                                                                                                                                                |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `<Model3d swap="case" air caption="…" />`                                | 3D-Modell, lädt erst auf Klick. `part` zeigt ein Teil, `swap` lässt tauschen, `air` zeigt den Luftstrom                                                                              |
| `<Diagram name="limit" />`                                               | interaktive Schaubilder, Namen stehen unten in `Diagram.tsx`                                                                                                                         |
| `<Calc kind="strom" />`                                                  | Rechner: strom, netzteil, fps-euro, tb-preis, ppi, kabel, latenz                                                                                                                     |
| `<Decide question="…" options={[…]} />`                                  | eine Frage, eine Antwort, ein Link                                                                                                                                                   |
| `<Checklist id="…" items={[…]} />`                                       | zum Abhaken, der Stand bleibt im Browser                                                                                                                                             |
| `<Flow steps={[…]} />`, `<Bars rows={[…]} />`, `<Compare sides={[…]} />` | Ablauf, Balken, Gegenüberstellung                                                                                                                                                    |
| `<PartsList rows={[…]} prices={{…}} plan={{…}} note="…" />`              | Teileliste mit Preisen. Je Zeile Preis und Kürzel der Preisquelle, ohne belegten Preis `null`. `prices` nennt Quelle, Adresse und Datum, `plan` die Teile-Ids für „Im Planer öffnen“ |

Seit Dezember 2026 gibt es zwölf weitere in `src/components/Article/more.tsx`. Sie sorgen dafür, dass nicht jeder Artikel gleich aufgebaut ist:

| Baustein                                                                                        | Wofür                                                           |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `<Facts items={[["Dauer", "10 Minuten", "Zusatz"]]} />`                                         | Steckbrief am Anfang, vor allem in Bau- und Fehlerartikeln      |
| `<Myths items={[["Behauptung", "falsch", "Erklärung"]]} />`                                     | Behauptungen zum Aufdecken. Urteil: `stimmt`, `teils`, `falsch` |
| `<Faq items={[["Frage", "Antwort"]]} />`                                                        | aufklappbare Fragen am Ende                                     |
| `<Scale unit=" °C" min={20} max={110} zones={[[60, "Name", "good"]]} marks={[[45, "Name"]]} />` | Skala mit Bereichen, Farben `good`, `ok`, `warn`, `bad`         |
| `<Tabs tabs={[["Reiter", ["Zeile", "Zeile"]]]} />`                                              | derselbe Abschnitt je Hersteller oder Fall                      |
| `<Timeline items={[["Wann", "Was", "Text"]]} />`                                                | Zeitleiste                                                      |
| `<Path steps={["Menü", "Untermenü"]} value="Wert" />`                                           | Menüpfad in BIOS oder Windows                                   |
| `<Matrix cols={["A", "B"]} rows={[["Zeile", "ja", "nein"]]} />`                                 | Raster mit `ja`, `nein`, `teils` oder freiem Text               |
| `<Rule text="…" />`                                                                             | Merksatz in großer Schrift                                      |
| `<Example title="…">…</Example>`                                                                | Fall aus der Praxis mit Auflösung                               |
| `<Tiers pick="Mitte" items={[["Mitte", "für wen", ["Punkt"]]]} />`                              | Klassen nebeneinander, ohne Preise                              |
| `<Causes items={[["Ursache", "oft", "Erkennungszeichen", "Abhilfe"]]} />`                       | Ursachen nach Häufigkeit: `oft`, `manchmal`, `selten`           |

Beispiel-Builds: Jede Zeile der Teileliste nennt ein Teil aus der Teiledatenbank. Ein Preis steht nur dort, wo eine Quelle genau dieses Teil mit Datum nennt, sonst `null`. Preise, die beim Bauen der Seite älter als sechs Wochen sind, markiert die Liste. Die Summe rechnet sie selbst. `plan` mit `cpu`, `board`, `ram`, `grafik` (Id oder `keine`), `kuehler`, `gehaeuse` und `netzteil` wird zum Link `/planer/?cpu=…`. Der Planer übernimmt die Teile über `src/lib/planer-link.ts` und nimmt die Parameter danach aus der Adresse. `pnpm pruefen` meldet einen Build, bei dem der Planer einen offenen Punkt oder einen Fehler findet.

Lernpfad: Am Artikelende steht groß „Weiter:“ mit dem nächsten Artikel, nach der letzten Kategorie eines Bereichs der Einstieg in den nächsten (`src/components/DocsNav`). War das Textende im Bild, gilt der Artikel als gelesen. Der Stand liegt unter dem Schlüssel `gelesen` im lokalen Speicher (`src/hooks/useReadState.ts`), Bereichs- und Kategorieseiten zeigen „3 von 5 gelesen“ und Haken. Jede Quizfrage in `src/data/quizzes.ts` hat mit `href` den Artikel, den die Auswertung bei falscher Antwort verlinkt.

Die Länge richtet sich nach dem Thema: kurze Antworten mit 300 bis 500 Wörtern, ausführliche Artikel mit 1.000 bis 1.500 Wörtern, Vertiefungen länger, siehe oben. Jeder Artikel nutzt Bausteine, die zu seiner Art passen und sich von denen der Nachbarartikel unterscheiden.

### Illustrationen und Banner

Jede Kategorie und jeder Artikel hat ein eigenes Banner. Alle Bilder entstehen aus Maßen in Zentimetern und werden als SVG nach `public/illustrationen` geschrieben.

| Datei in `src/illustrations` | Inhalt                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------------- |
| `banners.ts`                 | Banner je Artikel (`kaufen-ram-kaufen`) und Kategorie (`thema-planung`), Köpfe der Bereiche |
| `screens.ts`                 | Bildschirminhalte: BIOS, Ereignisanzeige, Benchmarks und so weiter                          |
| `props.ts`, `parts.ts`       | Requisiten und Bauteile                                                                     |
| `scenes.ts`                  | freigestellte Einzelbilder                                                                  |

```bash
pnpm illustrationen           # alle
pnpm illustrationen kaufen-   # nur Namen, die so beginnen
```

Im dunklen Design dämpft `src/components/Illustration/index.tsx` jedes Bild mit einem Filter (Helligkeit 50 Prozent, etwas mehr Kontrast). Das ist die Übergangslösung aus dem Gutachten, eine zweite Palette in `engine.ts` gibt es noch nicht.

Für einen neuen Artikel kommt in `banners.ts` ein Eintrag `<bereich>-<artikel>` dazu. Fehlt er, bricht das Skript mit dem Namen ab.

### 3D-Modelle und Bauanleitung

`src/three` baut den PC zur Laufzeit aus Maßen und gezeichneten Oberflächen, es gibt keine Modelldateien. Alle Maße sind Zentimeter, Bohrungen, Anschlüsse und Schlitze sitzen an den Stellen, an denen sie auch beim echten Teil sitzen. three.js wird erst geladen, wenn eine Seite es braucht.

| Datei in `src/three` | Inhalt                                                                           |
| -------------------- | -------------------------------------------------------------------------------- |
| `board.ts`           | Mainboard, CPU, RAM, SSD und die gemeinsamen Maße (`HOLES`, `IO_PORTS`)          |
| `parts.ts`           | Kühler, Grafikkarte, Netzteil, Gehäuse mit Anschlussblende, Kabel                |
| `fans.ts`            | Lüfter. Vorn saugt er an, zur Seite mit den Streben bläst er aus                 |
| `ports.ts`           | Buchsen und die passenden Aussparungen der Blende                                |
| `film.ts`            | Schutzfolien, die sich beim Abziehen aufrollen                                   |
| `cable.ts`           | Kabelbündel, deren Verlauf sich in jedem Bild neu legen lässt                    |
| `case.ts`            | baut ein Gehäuse aus einem Maßblatt (`CaseSpec`), dazu die Anschlussblende       |
| `cases.ts`           | die sechs Maßblätter: je zwei für mATX, ATX und E-ATX                            |
| `boards.ts`          | leitet mATX und E-ATX vom ATX-Board ab                                           |
| `cards.ts`           | Grafikkarte aus Maßen (`cardOf`), dazu die vier fertigen Modelle                 |
| `riser.ts`           | Riserkabel: Verlauf zwischen Slot und Kontaktleiste, Flachband, Halterung        |
| `rgb.ts`             | Lichtzonen wie ein RGB-Controller: Farbe und Effekt je Zone, im Shader berechnet |
| `fit.ts`             | Passprüfung mit Hüllmaßen, liefert Abstände und Zonen für die Warnfarben         |
| `coolers.ts`         | flacher Luftkühler und AIO, der Radiator richtet sich nach dem Gehäuse           |
| `routes.ts`          | passt die Kabelwege an Gehäuse und Karte an                                      |
| `airflow.ts`         | Strömungslinien und die Schätzung von Luftmenge und Temperatur                   |
| `pc.ts`              | setzt die gewählte Zusammenstellung für die Seite 3D-PC zusammen                 |
| `guide/world.ts`     | Werkstatt: alle Teile auf der Arbeitsplatte, Parkplätze, Werkzeug, Übergänge     |
| `guide/steps.ts`     | die Schritte: Blickwinkel, Bewegungen, Nummern                                   |
| `guide/player.ts`    | zeichnet einen Schritt zu einer Sekunde, blendet Schritte über                   |
| `guide/highlight.ts` | Leuchtender Umriss um das Teil, auf das es gerade ankommt                        |

Es gibt eine Werkstatt für alle Schritte. Was ein Schritt nicht einbaut, liegt an seinem Platz auf der Platte. Beim Wechsel wandern Teile und Kamera von der alten in die neue Lage, deshalb gibt es keine Schnitte. Die Kamera wechselt innerhalb eines Schritts nur, wenn in `camera` ein zweiter Eintrag steht. Das ist für Stellen gedacht, die sonst verdeckt wären.

Umbauen gibt es nur auf der Seite 3D-PC, die Bauanleitung nutzt immer dasselbe ATX-Gehäuse.

Der Sandkasten auf der Seite 3D-PC beschreibt einen PC als `Rig` in `src/lib/sandbox.ts`: Gehäuse, Kühler, Radiatorlänge, Grafikkarte als Maße (Länge, Höhe, Slots, Lüfter, Bauart, Watt), Einbau waagerecht oder senkrecht mit Riserlänge, RAM, Netzteillänge und Kabelfarbe. Die Datei kommt ohne three.js aus, damit Bedienfeld, Planer und Artikel die 3D-Bibliothek nicht mitladen. `encodeRig` macht daraus den Teil hinter `#sandkasten=` im Link, `rigFromPlan` übernimmt die Werte aus dem PC-Planer. Der Riser wird zwischen Slot und Kontaktleiste als Kurve gespannt. Ist er zu lang, wölbt er sich in den freien Raum, ist er zu kurz, meldet die Passprüfung das. Jede Prüfung in `fit.ts` misst den Abstand zweier Hüllen. Unter null ist es rot, knapp ist es gelb, die betroffene Stelle wird im Bild als Kasten markiert. Das Bedienfeld steht in `src/components/Pc3d/SandboxPanel.tsx`, die letzte Einstellung bleibt im Browser gespeichert. Namen und Texte der Auswahl stehen in `src/data/builds-3d.ts`. Temperatur und Luftmenge kommen aus `climateOf` in `airflow.ts`. Das ist eine einfache Wärmebilanz mit angenommenen Wattzahlen und Lüfterwerten, sie taugt zum Vergleichen und nicht als Messwert. Die Annahmen stehen oben in der Datei.

Licht: `setGlow` in `kit.ts` regelt alles, was am PC leuchtet. Das sind die Ringe in den Lüfterrahmen, der Streifen an der Grafikkarte, die Leisten am RAM, an der Anschlussabdeckung und am Gehäuse. Lüfterblätter leuchten nicht selbst, sie fangen das Licht des Rings an den Spitzen ein. Die Debug-LEDs auf dem Board steuert `post`.

Der erste Schritt wartet auf die Starttaste. Wer danach zum nächsten Schritt geht, sieht ihn einmal bis zum Ende ablaufen, nichts wiederholt sich. Anhalten geht über die Taste, Zurückspulen über den Regler. Teile und Blick lassen sich in der Anleitung nicht mit dem Finger bewegen: Die Blickwinkel sind je Schritt in `steps.ts` festgelegt, und wo Stifte oder Kontakte gezeigt werden, gibt es eine Ansicht senkrecht von oben (`src/components/Guide/stepPlayer.ts`). Frei drehen lässt sich nur der 3D-PC. Vorher und ohne WebGL steht das Bild aus `public/anleitung` da.

Die Trockenübung auf der Startseite nutzt dieselbe Werkstatt im Übungsmodus (`practice` an `StepStage`): nichts läuft von selbst, man zieht das Teil, das sich im Schritt am weitesten bewegt, an seinen Platz. `track` in `guide/player.ts` liefert dafür den Weg auf dem Bildschirm, `grab`, `pull` und `release` in `stepPlayer.ts` folgen dem Finger. Ein kurzer Zug in die richtige Richtung genügt, der Rest läuft allein. Geschaffte Schritte lassen sich als Animation wiederholen.

Bauschritte und 3D-PC haben ein Vollbild (`src/hooks/useFullView.ts`). Dort steht nichts im Bild, Steuerung und Erklärung liegen darunter, im Querformat daneben.

Die Bilder in `public/modelle` und `public/anleitung` sind Aufnahmen derselben Modelle und werden nicht automatisch erneuert.

## News-Automatik

`.github/workflows/news.yml` läuft täglich: Feeds holen, nach PC-Themen filtern, mit der Claude API eine eigene Zusammenfassung schreiben, Antwort prüfen, Seite bauen und einen Pull Request öffnen. Online geht eine Meldung erst, wenn du ihn übernimmst.

Einrichten:

1. Im GitHub-Repository das Secret `ANTHROPIC_API_KEY` anlegen.
2. Unter Settings, Actions, General den Punkt "Allow GitHub Actions to create and approve pull requests" aktivieren.

Feeds und Stichwörter stehen in `scripts/news/feeds.ts`. `pnpm news --auswahl` zeigt ohne API-Schlüssel, welche Meldungen ausgewählt würden.

## Preise

Die Preisreihen in `src/data/prices.ts` werden von Hand gepflegt, jeder Wert mit Quelle und Datum. Am 1. jedes Monats legt `.github/workflows/preise.yml` ein Issue „Preise prüfen <Monat Jahr>“ mit Checkliste an, per Hand auch unter Actions.

Neuer Messpunkt für die Grafikkarten: hinten an `GPU_MEASUREMENTS` einen Eintrag anhängen, je Quelle Titel, Adresse, das Datum, das die Quelle selbst nennt, und die Werte je Serie:

```ts
{
  date: "2027-01-08",
  sources: [
    caseking("2027-01-08", [0, 0, 0, 0]),
    {
      ...COMPUTERBASE_PL,
      date: "2027-01-10",
      values: { "RTX 5080": 0, "RTX 5070 Ti": 0, "RTX 5070": 0, "RTX 5060": 0 },
    },
  ],
},
```

Statt der Nullen gehören die Werte von der Seite der Quelle hinein, bei Caseking in der Reihenfolge von `GPU_SERIES`. Regeln: mindestens zwei unabhängige Quellen, eine davon Fachredaktion (ComputerBase, PC Games Hardware, GameStar, heise, Golem, Notebookcheck) oder Preisvergleich (Geizhals, idealo). Nur Werte, die auf der Seite stehen, nichts schätzen oder mitteln. Die Quelle darf ein paar Tage neben dem Messpunkt liegen, ihr eigenes Datum steht dann in `date` der Quelle. Fehlt einer Quelle eine Serie, lässt du sie in `values` weg. Eine neue Quelle bekommt oben eine Konstante wie `COMPUTERBASE_PL`. Die Linie im Diagramm folgt dem niedrigsten Wert, die helle Markierung reicht bis zum höchsten.

`pnpm pruefen` meldet Quellen ohne Datum als Fehler. Als Hinweis meldet es Quellen, die mehr als sieben Tage neben ihrem Messpunkt liegen, und ab dem 1. Januar 2027 jeden Messpunkt ab diesem Tag mit nur einer Quelle.

## Teiledatenbank

Echte Teile mit Herstellerwerten liegen als Tabellen in `daten/teile/<Datenstand>/`, ein Ordner pro Stand, etwa `2026-12`: `chips.tsv`, `karten.tsv`, `gehaeuse.tsv`, `kuehler.tsv`, `netzteile.tsv`, `cpus-amd.tsv`, `cpus-intel.tsv`. Tab-getrennt, erste Zeile die Spalten, jede Zeile mit Quelle in `src`.

`pnpm teile` liest den neuesten Stand und schreibt `src/data/teile/generiert/*.json`. Ohne Quelle bricht das Skript ab, doppelte Ids und unbekannte Chips meldet es. Die JSON-Dateien werden eingecheckt. Planer, 3D-Sandkasten und `/teile/` lesen nur von dort.

Neuer Stand: Ordner kopieren, ändern, `pnpm teile`. Werte stammen nur von Herstellerseiten oder deren Datenblättern. Danach `npx prettier --write src/data/teile/generiert/*.json`, sonst ändert sich jede Datei im Diff komplett.

## Eigener Server (Oracle Cloud)

Die Seite ist reines HTML, auf dem Server läuft nur nginx. Alles Nötige liegt in `deploy/`.

**1. Ports öffnen.** In der Oracle-Konsole unter Networking, Virtual Cloud Networks, Security List der Instanz zwei Ingress-Regeln anlegen: Quelle `0.0.0.0/0`, TCP, Zielport 80 und 443. Die Firewall auf dem Server selbst öffnet das Skript im nächsten Schritt.

**2. Domain verbinden.** Beim Domain-Anbieter einen A-Eintrag für `deine-domain.de` und `www.deine-domain.de` auf die öffentliche IP der Instanz setzen. Erst wenn beide auflösen, klappt das Zertifikat.

**3. Server einrichten**, einmalig:

```bash
scp -r deploy ubuntu@<IP>:~
ssh ubuntu@<IP> 'sudo bash deploy/server-einrichten.sh deine-domain.de du@beispiel.de'
```

Das installiert nginx und certbot, öffnet 80 und 443 in iptables (Ubuntu) oder firewalld (Oracle Linux), legt `/var/www/steckplatz` an und holt ein Let's-Encrypt-Zertifikat, das sich selbst verlängert. `www` leitet auf die Adresse ohne `www`.

**4. Hochladen**, vom eigenen Rechner:

```bash
SERVER=ubuntu@<IP> DOMAIN=deine-domain.de ./deploy/hochladen.sh
```

Baut mit `NEXT_PUBLIC_SITE_URL=https://deine-domain.de` und kopiert `out/` per rsync. Automatisch bei jedem Push geht es mit `.github/workflows/server.yml`: Secrets `SERVER_HOST`, `SERVER_USER`, `SERVER_SSH_KEY` (privater Schlüssel, dessen öffentlicher Teil auf dem Server in `~/.ssh/authorized_keys` steht) und die Variable `DOMAIN` anlegen. Ohne sie wird der Lauf übersprungen.

Ist `DOMAIN` gesetzt, zeigen auch die GitHub-Pages-Fassung, Sitemap und llms.txt auf die eigene Domain. Läuft der Server, schaltest du Pages am besten ab, damit es nur eine Adresse gibt.

## Statistik

Eigene Reichweitenmessung ohne Cookies und ohne Drittanbieter. Die Website meldet Seitenaufrufe und Werkzeug-Ereignisse an einen kleinen Sammeldienst auf dem eigenen Server (`deploy/statistik/sammler.py`, nur Python 3.9+ und SQLite). Crawler wie Googlebot oder GPTBot schreibt nginx in ein eigenes Protokoll, der Dienst liest es nach. Das Dashboard liegt unter `/statistik/` und ist mit einem Passwort geschützt.

Einrichten, einmalig nach `server-einrichten.sh`:

```bash
sudo bash deploy/statistik-einrichten.sh steckplatz.de
```

Das Skript fragt nach dem Passwort (Benutzer `statistik`), richtet den Dienst mit systemd ein und ergänzt nginx. Danach die Seite neu hochladen, `hochladen.sh` baut mit `NEXT_PUBLIC_STATISTIK=1`. Mit `STATISTIK=0` bleibt die Messung aus. Ohne Sammeldienst, etwa auf GitHub Pages oder in der Vorschau, misst die Seite nichts und das Dashboard zeigt deutlich gekennzeichnete Beispieldaten.

Neue Ereignisse brauchen drei Stellen: den Typ in `src/lib/statistik.ts`, die Liste `EREIGNISSE` im Sammeldienst und eine Beschriftung in `src/lib/statistik-daten.ts`. Gemeldet werden nur kurze Kennungen, nie Eingaben von Besuchern außer dem Suchbegriff.

## Suchmaschinen und KI-Suche

Was die Seite dafür mitbringt:

- **Sitemap** mit Änderungsdatum jedes Artikels und **robots.txt**, die Suchmaschinen und die Crawler der KI-Suchen (OpenAI, Anthropic, Perplexity und andere) ausdrücklich zulässt. Wer das Training von Sprachmodellen nicht will, sperrt in `app/robots.ts` GPTBot, ClaudeBot, Google-Extended, Applebot-Extended und CCBot; die Suchcrawler sollten offen bleiben, sie bringen die Besucher.
- **Strukturierte Daten** (JSON-LD) auf jeder Seite: TechArticle mit Datum und Quellen, Brotkrumen, HowTo für die Bauanleitung, Begriffsliste fürs Glossar. Sie beschreiben nur, was sichtbar auf der Seite steht.
- **llms.txt** als Übersicht und **llms-full.txt** mit allen Artikeln als reinem Text, für Programme, die kein JavaScript ausführen.
- Echte Überschriften, Datumsangaben und Quellen in jedem Artikel. Das zählt für KI-Antworten mehr als jede Datei: zitiert wird, was eine Frage klar und belegt beantwortet.

Nach dem Start: die Domain in der [Google Search Console](https://search.google.com/search-console) und den [Bing Webmaster Tools](https://www.bing.com/webmasters) bestätigen und dort `https://deine-domain.de/sitemap.xml` einreichen. Bing speist auch Copilot und andere KI-Suchen. Mit einem selbst gewählten `INDEXNOW_KEY` meldet `hochladen.sh` neue Seiten zusätzlich sofort per IndexNow.

Eine Garantie, in KI-Antworten genannt zu werden, gibt es nicht. Die Seite ist technisch so offen und lesbar wie möglich, der Rest hängt an Inhalten, Links von anderen Seiten und Zeit.

## Prüfungen

`.github/workflows/check.yml` läuft bei jedem Pull Request: Typen, Lint, Build, dann `pnpm pruefen` und `pnpm a11y`.

| Befehl         | Was es prüft                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm pruefen` | Bricht ab bei Platzhaltern wie TODO oder XXX in Artikeln, unfertigen Rechtstexten auf der eigenen Domain, Links und `related` ohne Ziel oder Anker in `out/`, `updated` in der Zukunft, falschen Summen und Preisen ohne Quelle in Teilelisten, Beispiel-Builds mit offenem Punkt im Planer. Meldet als Hinweis: Quellen von der Sperrliste in `scripts/pruefen.ts`, Messpunkte der Preisreihen ab 2027 mit nur einer Quelle, Wörter über 18 Zeichen ohne Trennstelle in Titeln, Prozent neben Preis ohne Zeitraum. Mit `PRUEFEN_STRENG=1` werden auch die Hinweise zu Fehlern |
| `pnpm a11y`    | axe-core mit WCAG 2 A und AA auf 15 Seiten, bei 390 und 1280 px, hell und dunkel. Einzelne Seiten: `pnpm a11y /planer/`                                                                                                                                                                                                                                                                                                                                                                                               |
| `pnpm gewicht` | Skripte beim ersten Laden, roh und mit gzip, mit den Grenzen aus dem Gutachten (Start 330 KB, Fehlerfinder 220 KB, Artikel 300 KB). Einzelne Seiten: `pnpm gewicht /kaufen/`                                                                                                                                                                                                                                                                                                                                          |

Alle drei brauchen vorher `pnpm build`. `pnpm a11y` und `pnpm gewicht` liefern `out/` selbst auf Port 3301 aus (oder nutzen einen Server, der dort schon läuft) und brauchen Playwright mit Chromium, `pnpm a11y` dazu axe-core. Beide stehen absichtlich nicht in `package.json`. Lokal einmalig:

```bash
npm install --prefix ~/.pruefwerkzeug playwright@1 axe-core@4
~/.pruefwerkzeug/node_modules/.bin/playwright install chromium
NODE_PATH=~/.pruefwerkzeug/node_modules pnpm a11y
```

Seitengewicht: Bausteine mit viel Code (Schaubilder, Rechner, 3D, Quiz, Preisdiagramm) lädt ein Artikel erst, wenn er sie nutzt (`src/components/MdComponents/lazy.tsx`, `src/components/Guide/lazy.tsx`). Das Preisdiagramm zeichnet ohne Bibliothek mit SVG und ist schon im HTML fertig, recharts braucht nur noch die Statistik. Das Handymenü kommt erst beim ersten Antippen. Client-Komponenten holen ihre Texte aus `src/i18n/t.ts` statt aus next-intl, das spart die Formatierungsbibliothek auf jeder Seite. Auf dem Server bleibt next-intl.

## Vor der Veröffentlichung

- `public/content/impressum` und `public/content/datenschutz` sind Entwürfe mit Platzhaltern. `pnpm pruefen` findet sie, `deploy/hochladen.sh` bricht ab, solange welche stehen. Für localhost und github.io gilt die Sperre nicht.
- Auf einer github.io-Adresse setzt jede Seite `noindex`. Suchmaschinen sollen erst die eigene Domain aufnehmen.
- Der Abschnitt zur Reichweitenmessung in der Datenschutzerklärung steht nur in Fassungen, die mit `NEXT_PUBLIC_STATISTIK=1` gebaut sind. `/statistik/` gibt es sonst nicht, die private Vorschau zeigt sie mit `NEXT_PUBLIC_STATISTIK_BEISPIEL=1` und erfundenen Zahlen.
- `NEXT_PUBLIC_SITE_URL` setzen (macht `deploy/hochladen.sh` von selbst)

## Lizenz

MIT-Lizenz, siehe `LICENSE`.

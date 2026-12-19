# Steckplatz

PC-Building-Guide: kaufen, bauen, Fehler finden. Dazu eine Bauanleitung mit 3D-Animationen, ein Fehlerfinder, Quizfragen, ein Glossar und ein News-Bereich.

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

### Illustrationen

Alle Bilder entstehen aus 3D-Maßen in Zentimetern und werden als SVG geschrieben. `parts.ts` beschreibt die Bauteile, `scenes.ts` die Szenen samt Kamera (`yaw`, `pitch`, `target`, `width`), Pfeilen und Nummern.

```bash
pnpm illustrationen
```

### 3D-Modelle

`src/three` baut den PC zur Laufzeit aus Maßen und gezeichneten Oberflächen, es gibt keine Modelldateien. `board.ts` und `parts.ts` enthalten die Bauteile, `pc.ts` setzt sie zusammen. three.js wird nur auf `/3d-pc/` geladen. Die Standbilder in `public/modelle` sind Aufnahmen derselben Modelle und werden nicht automatisch erneuert.

## News-Automatik

`.github/workflows/news.yml` läuft täglich: Feeds holen, nach PC-Themen filtern, mit der Claude API eine eigene Zusammenfassung schreiben, Antwort prüfen, Seite bauen und einen Pull Request öffnen. Online geht eine Meldung erst, wenn du ihn übernimmst.

Einrichten:

1. Im GitHub-Repository das Secret `ANTHROPIC_API_KEY` anlegen.
2. Unter Settings, Actions, General den Punkt "Allow GitHub Actions to create and approve pull requests" aktivieren.

Feeds und Stichwörter stehen in `scripts/news/feeds.ts`. `pnpm news --auswahl` zeigt ohne API-Schlüssel, welche Meldungen ausgewählt würden.

Die Preisreihen in `src/data/prices.ts` werden von Hand gepflegt, jeder Wert mit Quelle.

## Vor der Veröffentlichung

- `public/content/impressum` und `public/content/datenschutz` sind Entwürfe mit Platzhaltern
- `NEXT_PUBLIC_SITE_URL` setzen

## Herkunft und Lizenz

Aufbau und viele Komponenten stammen aus [ethereum-org-website](https://github.com/ethereum/ethereum-org-website) (MIT). Die ursprüngliche `LICENSE` bleibt deshalb im Repository. Das Projekt steht in keiner Verbindung zu ethereum.org.

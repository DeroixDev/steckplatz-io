---
title: "Prozessor kaufen"
published: 2026-12-20
description: "Die passende CPU für Gaming, Arbeit und Mischbetrieb finden."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/prozessor/
  - /kaufen/kaufberatung/kuehler-kaufen/
  - /grundlagen/kompatibilitaet/sockel-und-chipsatz/
sources:
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
  - title: "PC Games Hardware: Core Ultra 200S Plus im Test"
    url: "https://www.pcgameshardware.de/Core-Ultra-7-270K-Plus-CPU-284188/Tests/5-250K-vs-265K-Preis-Release-Benchmark-1522821/2/"
  - title: "heise: Neue Desktop-Prozessoren kommen erst 2027"
    url: "https://www.heise.de/news/Durststrecke-Neue-Desktop-Prozessoren-kommen-erst-2027-11316246.html"
  - title: "TechSpot: Ryzen 7 9800X3D vs. Ryzen 5 7600X, CPU- und GPU-Skalierung, Juli 2025"
    url: "https://www.techspot.com/review/3017-ryzen-7-9800x3d-vs-7600x-cpu-scaling/"
  - title: "Notebookcheck: Intel Core Ultra 200S Plus im Test, März 2026"
    url: "https://www.notebookcheck.com/Intel-Core-Ultra-200S-Plus-im-Test-Mehr-Kerne-und-mehr-Power-fuer-Gamer-ab-199-Dollar.1251259.0.html"
  - title: "ComputerBase: Ryzen 7 9850X3D im Test, Leistungsaufnahme und Fazit"
    url: "https://www.computerbase.de/artikel/prozessoren/amd-ryzen-7-9850x3d-vs-9800x3d-vs-285k-test.95759/seite-4"
  - title: "Tom's Hardware: Ryzen 7 9850X3D im Test, Spielebenchmarks"
    url: "https://www.tomshardware.com/pc-components/cpus/amd-ryzen-7-9850x3d-review/2"
---

Bevor du Prozessoren vergleichst, schau auf die Grafikkarte, die daneben stecken wird. Sie entscheidet, wie viel von einem schnelleren Prozessor überhaupt auf deinem Bildschirm ankommt. Die meisten CPU-Tests verschweigen das nicht, sie zeigen es nur nicht auf den ersten Blick: Gemessen wird mit der schnellsten Grafikkarte, die es gibt, in niedriger Auflösung. Das ist richtig, um Prozessoren zu vergleichen. Für deine Kaufentscheidung ist es der Sonderfall.

## Die Grafikkarte entscheidet mit {#die-grafikkarte-entscheidet-mit}

TechSpot hat im Juli 2025 einen Ryzen 7 9800X3D, damals einen der schnellsten Spieleprozessoren, gegen einen Ryzen 5 7600X antreten lassen, einen Sechskerner ohne Zusatzcache. Beide liefen nacheinander mit vier Grafikkarten. Der Vorsprung des teuren Prozessors hängt fast nur an der Karte:

<Bars title="Vorsprung des 9800X3D vor dem 7600X, WQHD mit höchsten Details" unit=" %" rows={[["mit GeForce RTX 5090", 11], ["mit GeForce RTX 5080", 9], ["mit Radeon RX 9070", 3], ["mit Radeon RX 9060 XT", 0]]} note="Mittelwert aus vier Spielen, laut TechSpot. In 4K mit höchsten Details lag der Vorsprung schon mit der RTX 5080 bei 0." />

Mit einer Grafikkarte der Mittelklasse in WQHD ist der Unterschied also kaum messbar. Die Karte ist voll ausgelastet, der Prozessor wartet. Warum das so ist, erklärt [Flaschenhals: Mythos und Realität](/grundlagen/leistung/flaschenhals/).

Es gibt drei Ausnahmen, in denen der Prozessor auch mit kleinerer Karte zählt:

- **Sehr hohe Bildraten.** Wer in Shootern 240 Hz oder mehr ausnutzen will, senkt die Details. Dann rückt der Prozessor nach vorn.
- **Prozessorlastige Spiele.** Simulationen, Aufbau- und Strategiespiele mit vielen Einheiten. In Space Marine 2 lag der 9800X3D bei TechSpot in WQHD mit höchsten Details 37 Prozent vorn, sobald eine RTX 5080 oder schneller verbaut war.
- **Die nächste Grafikkarte.** Tauschst du in drei Jahren die Karte, aber nicht den Prozessor, zahlt sich die Reserve erst mit der neuen Karte aus.

## Nach Einsatzzweck wählen {#nach-einsatzzweck-waehlen}

<Decide question="Was machst du am meisten?" options={[
["Spielen", "Sechs bis acht Kerne, gern mit X3D", "Der große Cache der X3D-Modelle hilft in Spielen mehr als zusätzliche Kerne. Wie viel davon ankommt, hängt an der Grafikkarte, siehe oben."],
["Spielen und streamen", "Acht Kerne", "Das Videobild übernimmt der Encoder der Grafikkarte. Acht Kerne geben Luft für alles andere.", "/kaufen/planung/streaming/", "PC zum Streamen"],
["Rendern, schneiden, kompilieren", "Viele Kerne", "Hier liegt Intels Core Ultra 200S Plus beim Preis pro Leistung weit vorn, bei AMD sind es die Modelle mit 12 oder 16 Kernen."],
["Büro und Alltag", "Grafikeinheit statt Kerne", "Ein Vier- oder Sechskerner mit integrierter Grafik genügt. Eine eigene Karte brauchst du nicht.", "/kaufen/beispiel-builds/office-und-alltag/", "Build: Office und Alltag"]
]} />

<Tiers pick="Sechs bis acht Kerne" items={[
["Sechs bis acht Kerne", "Spielen, Büro, Alltag", ["Reicht für jedes aktuelle Spiel", "Bleibt mit einem einfachen Turmkühler leise", "Lässt Geld für die Grafikkarte"]],
["Acht Kerne mit Zusatzcache", "Spielen mit hoher Bildrate", ["Spürbar bessere niedrigste Bildraten", "Stark in Simulationen und Aufbauspielen", "Lohnt sich ab einer Grafikkarte der oberen Mittelklasse"]],
["Zwölf Kerne und mehr", "Rendern, Kompilieren, Videoexport", ["Zeit ist hier Geld, jeder Kern verkürzt die Wartezeit", "In Spielen nicht schneller als die kleineren Modelle", "Braucht einen großen Kühler und ein Board mit kräftigen Wandlern"]]
]} />

## AMD oder Intel {#amd-oder-intel}

Die Antwort hängt Ende 2026 davon ab, was du mit dem Rechner tust, und ist ziemlich eindeutig.

**Für Spiele führt AMD.** Notebookcheck hat im März 2026 Intels Core Ultra 200S Plus getestet. In Spielen im reinen CPU-Limit kam der Ryzen 7 9800X3D auf 98 Punkte im Leistungsindex, der Core Ultra 7 270K Plus auf 77. Das Fazit der Tester: AMD bleibt die Messlatte, wenn es nur um Spiele geht. Mit voll ausgelasteter Grafikkarte schrumpfte der Abstand auf wenige Prozentpunkte, 98 zu 91.

**Für Anwendungen ist Intel stark.** Im selben Test lag der 270K Plus mit 24 Threads im Mehrkern-Benchmark Cinebench knapp vor dem Ryzen 9 9950X, AMDs Sechzehnkerner. Intel nennt für den 270K Plus eine Preisempfehlung von 299 Dollar. Wer viel rendert oder kompiliert, bekommt dort viel Rechenleistung fürs Geld.

Markentreue bringt dir nichts. Vergleich Tests in deiner Preisklasse und rechne Board und Speicher mit.

## Was die Klassen kosten {#was-die-klassen-kosten}

<Bars title="Prozessoren für Spieler" unit=" €" rows={[["Ryzen 7 5700X (AM4, DDR4)", 201, "8 Kerne, für günstige PCs mit altem RAM"], ["Ryzen 5 7500X3D", 229, "6 Kerne, viel Cache, starker Einstieg auf AM5"], ["Ryzen 7 7800X3D", 274, "8 Kerne, viel Cache, für die meisten genug"], ["Ryzen 7 9800X3D", 359, "8 Kerne, Spitzenklasse in Spielen"], ["Ryzen 9 9900X3D", 469, "12 Kerne, für Spielen und Arbeiten"]]} note="Preise laut GameStar, Stand 16. November 2026." />

Ganz oben steht inzwischen der Ryzen 7 9850X3D. ComputerBase misst im reinen CPU-Limit im Schnitt 5 Prozent mehr Leistung als beim 9800X3D, dafür zieht er in Spielen knapp 120 Watt statt rund 100. Die Frage der Tester, ob es ihn brauchte, beantworten sie selbst mit „eigentlich nicht“.

Zwischen den Generationen ist der Abstand größer. In Baldur's Gate 3 lag der 9850X3D bei Tom's Hardware 29 Prozent vor dem 7800X3D. Gemessen wurde mit einer RTX 5090, also genau dem Sonderfall von oben. Mit einer Mittelklassekarte bleibt davon wenig.

## Board und Speicher mitrechnen {#board-und-kuehler-mitrechnen}

Ein Prozessor kommt nie allein. Der Preis, der zählt, ist das Paket aus Prozessor, passendem Board und Speicher. Wie stark das den Vergleich kippt, zeigen die GameStar-Builds vom 16. November 2026:

| | AM4, Full HD | AM5, WQHD |
| --- | --- | --- |
| Prozessor | Ryzen 7 5700X, 201 € | Ryzen 5 7500X3D, 229 € |
| Board | B550, 74 € | B850, 172 € |
| Speicher | 16 GB DDR4, 143 € | 32 GB DDR5, 499 € |
| **Zusammen** | **418 €** | **900 €** |

Der Prozessor ist bei beiden fast gleich teuer, das Paket kostet mehr als das Doppelte. Ein Teil davon ist die größere Speichermenge, der Rest der Aufpreis für DDR5. Wer von einem alten PC mit DDR4 kommt, fährt deshalb Ende 2026 oft besser mit einem stärkeren Prozessor für den vorhandenen Sockel als mit einem Plattformwechsel. Wann sich welcher Weg lohnt, steht unter [Budget sinnvoll aufteilen](/kaufen/planung/budget-aufteilen/#ddr4-oder-ddr5).

Den Kühler rechnest du ebenfalls mit. Ein Achtkerner mit X3D bleibt mit einem einfachen Turmkühler leise, ein Sechzehnkerner unter Volllast nicht. Was reicht, zeigt [CPU-Kühler kaufen](/kaufen/kaufberatung/kuehler-kaufen/).

## Boxed, Tray und WOF {#boxed-tray-und-wof}

| Bezeichnung | Bedeutet | Achtung |
| --- | --- | --- |
| Boxed | Im Karton, volle Herstellergarantie | Ein Kühler liegt nicht immer bei |
| WOF, ohne Kühler | Boxed, aber ohne Kühler | Kühler extra kaufen |
| Tray | Lose, für PC-Hersteller gedacht | Garantie läuft oft nur über den Händler |

Tray ist technisch identisch und oft etwas billiger. Bei einem seriösen Händler ist das in Ordnung. Auf Marktplätzen mit unbekannten Verkäufern lass die Finger davon.

## Worauf du verzichten kannst {#worauf-du-verzichten-kannst}

- **Das K am Ende bei Intel.** Es erlaubt Übertakten, das sich kaum noch lohnt.
- **Das neueste Spitzenmodell.** Siehe 9850X3D: wenige Prozent mehr, deutlich mehr Verbrauch.
- **Den mitgelieferten Kühler als Kaufargument.** Ein guter Turmkühler für 35 Euro ist leiser.
- **Warten ohne Datum.** Neue Generationen beider Hersteller werden für 2027 erwartet. Genaue Termine und Preise gibt es noch nicht.

<Example title="Der kleine Unterschied im Namen">

Zwei Prozessoren unterscheiden sich im Namen nur um einen Buchstaben und im Preis um einen kleinen Betrag. Der günstigere trägt ein F und hat damit keine Grafikeinheit. Die Grafikkarte ist bestellt, kommt aber erst in drei Wochen.

So lange bleibt der Bildschirm schwarz. Auch später, wenn die Karte einmal defekt ist, lässt sich ohne Ersatzkarte kein Fehler suchen. Für einen reinen Spiele-PC ist das F in Ordnung, wenn dir das bewusst ist. Der Aufpreis für die Version mit Grafik ist aber oft die günstigste Versicherung im ganzen PC.

</Example>

Passend dazu brauchst du ein [Mainboard](/kaufen/kaufberatung/mainboard-kaufen/) mit gleichem Sockel. Welche Modelle es für welchen Sockel gibt, listet die [Teileübersicht](/teile/).

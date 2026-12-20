---
title: "Prozessor kaufen"
description: "Die passende CPU für Gaming, Arbeit und Mischbetrieb finden."
updated: 2026-12-20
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
---

## Nach Einsatzzweck wählen {#nach-einsatzzweck-waehlen}

<Decide question="Was machst du am meisten?" options={[
["Spielen", "Ryzen mit X3D", "Der große Cache hilft in Spielen mehr als zusätzliche Kerne. Sechs oder acht davon reichen."],
["Spielen und streamen", "Acht Kerne", "Das Videobild übernimmt der Encoder der Grafikkarte. Acht Kerne geben Luft für alles andere."],
["Rendern, schneiden, kompilieren", "Viele Kerne", "Hier liegt Intels Core Ultra 200S Plus beim Preis pro Leistung weit vorn, bei AMD sind es die Modelle mit 12 oder 16 Kernen."],
["Büro und Alltag", "Grafikeinheit statt Kerne", "Ein Vier- oder Sechskerner mit integrierter Grafik genügt. Eine eigene Karte brauchst du nicht.", "/kaufen/beispiel-builds/office-und-alltag/", "Build: Office und Alltag"]
]} />

Als Orientierung, was die Klassen im November 2026 bei deutschen Händlern kosteten:

<Bars title="Prozessoren für Spieler" unit=" €" rows={[["Ryzen 7 5700X (AM4, DDR4)", 201, "8 Kerne, für günstige PCs mit altem RAM"], ["Ryzen 5 7500X3D", 229, "6 Kerne, viel Cache, starker Einstieg auf AM5"], ["Ryzen 7 7800X3D", 274, "8 Kerne, viel Cache, für die meisten genug"], ["Ryzen 7 9800X3D", 359, "8 Kerne, Spitzenklasse in Spielen"], ["Ryzen 9 9900X3D", 469, "12 Kerne, für Spielen und Arbeiten"]]} note="Preise laut GameStar, Stand Oktober und November 2026." />

Teste dich mit einer Frage: Würdest du den Unterschied an deinem Monitor sehen? In WQHD und 4K bremst meist die Grafikkarte, dann bringt die teurere CPU fast nichts. Warum, zeigt [Flaschenhals: Mythos und Realität](/grundlagen/leistung/flaschenhals/).

<Tiers pick="Sechs bis acht Kerne" items={[
["Sechs bis acht Kerne", "Spielen, Büro, Alltag", ["Reicht für jedes aktuelle Spiel", "Bleibt mit einem einfachen Turmkühler leise", "Lässt Geld für die Grafikkarte"]],
["Acht Kerne mit Zusatzcache", "Spielen mit hoher Bildrate", ["Spürbar bessere niedrigste Bildraten", "Stark in Simulationen und Aufbauspielen", "Lohnt sich ab einer Grafikkarte der oberen Mittelklasse"]],
["Zwölf Kerne und mehr", "Rendern, Kompilieren, Videoexport", ["Zeit ist hier Geld, jeder Kern verkürzt die Wartezeit", "In Spielen nicht schneller als die kleineren Modelle", "Braucht einen großen Kühler und ein Board mit kräftigen Wandlern"]]
]} />

## Boxed, Tray und WOF {#boxed-tray-und-wof}

| Bezeichnung | Bedeutet | Achtung |
| --- | --- | --- |
| Boxed | Im Karton, volle Herstellergarantie | Ein Kühler liegt nicht immer bei |
| WOF, ohne Kühler | Boxed, aber ohne Kühler | Kühler extra kaufen |
| Tray | Lose, für PC-Hersteller gedacht | Garantie läuft oft nur über den Händler |

Tray ist oft 10 bis 30 Euro billiger und technisch identisch. Bei einem seriösen Händler ist das in Ordnung. Auf Marktplätzen mit unbekannten Verkäufern solltest du die Finger davon lassen.

## Board und Kühler mitrechnen {#board-und-kuehler-mitrechnen}

Ein Prozessor kommt nie allein. Der günstigere von zwei Kandidaten kann am Ende der teurere sein, wenn er ein Board der Oberklasse und eine große Wasserkühlung verlangt. Vergleich deshalb immer das Paket aus Prozessor, passendem Board, RAM und Kühler.

Das gilt besonders beim Wechsel der Plattform. Wer von DDR4 kommt, braucht neuen Speicher, und der ist Ende 2026 ein großer Posten. Manchmal ist dann ein Prozessor für den vorhandenen Sockel die bessere Wahl, auch wenn er auf dem Papier älter ist.

<Example title="Der kleine Unterschied im Namen">

Zwei Prozessoren unterscheiden sich im Namen nur um einen Buchstaben und im Preis um einen kleinen Betrag. Der günstigere trägt ein F. Die Grafikkarte ist bestellt, kommt aber erst in drei Wochen.

Ohne Grafikeinheit bleibt der Bildschirm so lange schwarz. Auch später, wenn die Karte einmal defekt ist, lässt sich ohne Ersatzkarte kein Fehler suchen. Der Aufpreis für das Modell mit Grafikeinheit ist eine günstige Versicherung.

</Example>

## Worauf du verzichten kannst {#worauf-du-verzichten-kannst}

- **Das K am Ende bei Intel.** Es erlaubt Übertakten, das sich kaum noch lohnt.
- **Das neueste Spitzenmodell.** Die letzten fünf Prozent kosten oft die Hälfte mehr.
- **Den mitgelieferten Kühler als Kaufargument.** Ein guter für 35 Euro ist leiser.
- **Warten ohne Datum.** Neue Generationen beider Hersteller werden für 2027 erwartet. Genaue Termine und Preise gibt es noch nicht.

<Alert variant="warning">
<AlertContent>
<AlertTitle>F heißt: kein Bild ohne Grafikkarte</AlertTitle>

Modelle mit F haben keine Grafikeinheit. Für einen Gaming-PC ist das in Ordnung. Beim Fehlersuchen fehlt dir dann aber die Notlösung. Für wenige Euro mehr ist die Version mit Grafik oft die bessere Wahl.

</AlertContent>
</Alert>

Passend dazu brauchst du ein [Mainboard](/kaufen/kaufberatung/mainboard-kaufen/) mit gleichem Sockel und einen [Kühler](/kaufen/kaufberatung/kuehler-kaufen/), der die Leistungsaufnahme schafft.

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["AMD oder Intel?", "Beide bauen gute Prozessoren. Vergleich aktuelle Tests in deiner Preisklasse und rechne Board und RAM mit. Markentreue bringt dir nichts."],
["Lohnt sich die Vorgängergeneration?", "Oft ja. Sinkt ihr Preis deutlich, ist sie pro Euro häufig das bessere Angebot, vor allem wenn dein Board sie schon aufnimmt."],
["Reicht der beiliegende Kühler?", "Für sparsame Modelle im Büro ja. Unter Last wird er laut. Ein einfacher Turmkühler ist eine der günstigsten Verbesserungen überhaupt."],
["Wie wichtig sind die kleinen Effizienzkerne?", "Für Spiele wenig. Sie helfen bei vielen gleichzeitigen Aufgaben und beim Rendern. Vergleich lieber Messwerte als Kernzahlen."]
]} />

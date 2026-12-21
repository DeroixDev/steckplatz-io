---
title: "RAM-Kompatibilität, XMP und EXPO"
published: 2026-12-20
description: "DDR-Generation, QVL und Speicherprofile ohne Rätselraten."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/ram-kaufen/
  - /bauen/erster-start/bios-grundeinstellungen/
  - /fehler/startprobleme/ram-nicht-vollstaendig/
sources:
  - title: "AMD: Ryzen 7 9700X, technische Daten mit Speichertakt je Bestückung"
    url: "https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9700X.html"
  - title: "Tom's Hardware: AMD bestätigt DDR5-6000 als besten Punkt für Ryzen 7000"
    url: "https://www.tomshardware.com/news/amd-confirms-ddr5-6000-ram-is-the-sweet-spot-for-ryzen-7000-cpus"
---

Im Datenblatt des Ryzen 7 9700X sagt AMD für zwei Riegel DDR5-5600 zu. Das Kit, das dieser Artikel für die meisten PCs empfiehlt, trägt trotzdem 6000 auf der Packung. Wer hat recht? Beide. Die 5600 sind das, was AMD garantiert. Die 6000 sind ein Profil, das der Speicherhersteller verspricht und das dein Board erst einschalten muss. Zwischen diesen beiden Zahlen liegt fast alles, was bei RAM schiefgehen kann.

## DDR4 oder DDR5 {#ddr4-oder-ddr5}

Welche Generation du brauchst, entscheidet das Mainboard, nicht du. Die Kerbe sitzt an unterschiedlichen Stellen, ein Riegel der falschen Generation geht nicht hinein. Nur beim alten Sockel LGA1700 gab es Boards für beide Typen, aber nie beides auf demselben Board.

| | DDR4 | <GlossaryTooltip termKey="ddr5">DDR5</GlossaryTooltip> |
| --- | --- | --- |
| Übliche Datenrate | 3.200 bis 3.600 MT/s | 5.600 bis 6.400 MT/s |
| Plattformen | AM4, teils LGA1700 | AM5, LGA1851, teils LGA1700 |
| Zwei Riegel | unproblematisch | unproblematisch |
| Vier Riegel | meist unproblematisch | oft deutlich langsamer |

## XMP und EXPO {#xmp-und-expo}

Ab Werk läuft RAM mit einem sicheren Standard nach JEDEC, bei DDR5 oft 4.800 oder 5.600 MT/s. Die beworbenen 6.000 stecken als Profil im Riegel. <GlossaryTooltip termKey="expo-xmp">XMP</GlossaryTooltip> ist das Format von Intel, EXPO das von AMD. Du schaltest es einmal im BIOS ein, dann gilt es dauerhaft.

<Flow title="Was beim Einschalten passiert" steps={[
["Profil laden", "Das BIOS liest Datenrate, Timings und Spannung aus dem Riegel."],
["Neustart mit schwarzem Bild", "Das Board testet die Leitungen neu. Das heißt Memory Training und kann mehrere Minuten dauern."],
["Prüfen", "Im Task-Manager unter Leistung, Arbeitsspeicher steht die aktuelle Geschwindigkeit."],
["Stabilität testen", "Ein Durchlauf mit einem Speichertest schafft Gewissheit."]
]} />

Streng genommen ist das Übertakten. Die Profile sind erprobt, aber keine Garantie. Wird der PC danach instabil, geh eine Stufe herunter.

Warum gerade 6000, hat AMD selbst erklärt. Zum Start von Ryzen 7000 nannte das Unternehmen DDR5-6000 den besten Punkt für diese Plattform, abgewogen aus Kosten, Stabilität, Leistung und Verfügbarkeit. Dabei laufen Speicher und Speichercontroller im Verhältnis eins zu eins, also im Gleichtakt.

Wo der Schalter sitzt, zeigt [BIOS-Grundeinstellungen](/bauen/erster-start/bios-grundeinstellungen/#speicherprofil-aktivieren).

## Wie hoch der Takt sein darf {#wie-hoch-der-takt-sein-darf}

Auf der Packung steht, was der Speicher kann. Ob dein System das mitmacht, entscheiden Prozessor und Board. Jede Plattform hat einen Bereich, in dem praktisch jedes Kit läuft, und einen, in dem es zur Lotterie wird.

<Scale title="DDR5-Datenrate einordnen" unit=" MT/s" min={4400} max={8400} note="Richtwerte für zwei Riegel. Mit vier Riegeln rutscht jede Grenze nach links." zones={[
[5200, "Grundeinstellung, läuft immer", "ok"],
[6400, "bester Gegenwert, läuft auf fast jedem Board", "good"],
[7200, "braucht ein gutes Board und eine aktuelle CPU", "warn"],
[8400, "nur mit ausgesuchter Hardware und Geduld", "bad"]
]} />

Der Zugewinn oberhalb des grünen Bereichs ist in Spielen klein, das Risiko für Abstürze steigt dagegen deutlich. Für die allermeisten PCs ist ein Kit mit 6000 MT/s und niedriger Latenz die vernünftige Wahl. Was die Zahlen im Detail bedeuten, erklärt [Arbeitsspeicher](/grundlagen/komponenten/arbeitsspeicher/).

## Vier Riegel als Sonderfall {#vier-riegel-als-sonderfall}

Zwei Kanäle bleiben zwei Kanäle, auch mit vier Riegeln. Du bekommst mehr Kapazität, aber keine zusätzliche Bandbreite. Dafür muss der Speichercontroller an jedem Kanal zwei Riegel antreiben. Wie viel das kostet, steht schwarz auf weiß im Datenblatt des Prozessors:

<Bars title="Was AMD für den Ryzen 7 9700X zusagt" unit=" MT/s" max={6000} note="Höchste garantierte Datenrate laut AMD, je nach Bestückung. Das gilt für Riegel mit einem und mit zwei Ranks gleichermaßen." rows={[["Zwei Riegel", 5600, "ein Riegel pro Kanal"], ["Vier Riegel", 3600, "zwei Riegel pro Kanal"]]} />

Mit vier Riegeln garantiert AMD also rund ein Drittel weniger. In der Praxis sinkt die sichere Datenrate bei DDR5 oft auf 3.600 bis 5.200 MT/s, je nach Board und Kit.

<Decide question="Du hast 2 x 16 GB und willst mehr. Was tun?" options={[
["Zwei gleiche Riegel dazukaufen", "Kann klappen, ist aber eine Wette", "Auch dasselbe Modell kann inzwischen andere Chips haben. Rechne damit, dass der Takt sinkt.", "/fehler/startprobleme/ram-nicht-vollstaendig/", "Wenn der RAM nicht voll erkannt wird"],
["Kit mit 2 x 32 GB kaufen, altes verkaufen", "Die saubere Lösung", "Zwei Riegel laufen mit vollem Profil. Gebrauchter RAM lässt sich derzeit gut verkaufen.", "/kaufen/kaufberatung/ram-kaufen/", "Arbeitsspeicher kaufen"],
["Verschiedene Kits mischen", "Besser nicht", "Im besten Fall laufen alle mit den Werten des langsamsten Riegels, im schlechtesten startet der PC nicht."]
]} />

Welcher Slot für welchen Riegel gedacht ist, zeigt [RAM einbauen](/bauen/zusammenbau/ram-einbauen/).

## QVL richtig nutzen {#qvl-richtig-nutzen}

Die <GlossaryTooltip termKey="qvl">QVL</GlossaryTooltip> ist eine Liste von Speicherkits, die der Boardhersteller getestet hat. Steht dein Kit drauf, ist das ein gutes Zeichen. Steht es nicht drauf, heißt das nur: nicht getestet.

Achte in der Liste auf zwei Spalten. Die eine nennt die Datenrate, mit der getestet wurde. Die andere sagt, mit wie vielen Riegeln. Nach dem Abschnitt oben weißt du, warum das zählt: Ein Kit, das mit zwei Riegeln bei 6.000 läuft, kann mit vieren durchfallen. Umgekehrt geht es auch: Große RAM-Hersteller haben auf ihrer Seite eine Suche nach Mainboard.

## Wenn der Speicher zickt {#wenn-der-speicher-zickt}

<Causes title="RAM macht Ärger: die üblichen Gründe" items={[
["Profil ist für das System zu scharf", "oft", "Abstürze in Spielen, Bluescreens mit wechselnden Meldungen, Fehler im Speichertest.", "BIOS aktualisieren. Hilft das nicht, den Takt eine Stufe senken, etwa von 6400 auf 6000."],
["Riegel in den falschen Slots", "oft", "Der PC startet, aber langsamer als erwartet, oder nur ein Riegel wird erkannt.", "Bei zwei Riegeln den zweiten und vierten Slot von der CPU aus nehmen."],
["Speichertraining dauert lange", "manchmal", "Nach Änderungen bleibt das Bild bis zu mehreren Minuten schwarz, die RAM-LED leuchtet.", "Warten. Erst nach fünf Minuten ohne Bild eingreifen."],
["Zwei verschiedene Kits gemischt", "manchmal", "Läuft mit Grundeinstellung, stürzt mit Profil ab.", "Profil aus lassen oder Takt von Hand senken. Besser ein einzelnes Kit in passender Größe."],
["Defekter Riegel", "selten", "Fehler im Speichertest, die mit dem Riegel in einen anderen Slot wandern.", "Riegel einzeln testen und das Kit reklamieren."]
]} />

Einen Speichertest und was sein Ergebnis bedeutet, findest du unter [Stabilitätstest](/bauen/erster-start/stabilitaetstest/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Was bedeuten Single Rank und Dual Rank?", "Es beschreibt, wie die Speicherchips auf dem Riegel organisiert sind. Dual Rank ist bei gleicher Datenrate minimal schneller, aber anspruchsvoller für das Board. Beim Kauf musst du nicht darauf achten."],
["Laufen Notebook-Riegel im Desktop?", "Nein. Notebooks nutzen die kürzere Bauform SO-DIMM. Nur sehr kleine PCs haben solche Slots."],
["Was ist CUDIMM?", "DDR5-Riegel mit einem eigenen Taktbaustein. Er säubert das Signal und erlaubt sehr hohe Datenraten. Auf Plattformen ohne Unterstützung laufen sie wie normale Riegel."],
["Kann zu viel RAM schaden?", "Nein, solange das Board die Menge unterstützt. Er bleibt dann einfach ungenutzt."]
]} />

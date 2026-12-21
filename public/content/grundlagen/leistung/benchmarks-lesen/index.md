---
title: "Benchmarks richtig lesen"
published: 2026-12-20
description: "Testaufbau, Szene und Einstellungen verstehen statt Balken vergleichen."
updated: 2026-12-21
related:
  - /grundlagen/leistung/flaschenhals/
  - /kaufen/kaufberatung/grafikkarte-kaufen/
  - /kaufen/kaufberatung/prozessor-kaufen/
---

Ein Hersteller wirbt für einen Prozessor mit „bis zu 40 Prozent mehr Leistung“. In unabhängigen Tests liegt der Vorsprung in Spielen im Mittel bei 8 Prozent. Hat jemand gelogen? Nein. Beides stimmt, und genau deshalb lohnt es sich, Benchmarks lesen zu lernen.

Ein Benchmark beantwortet genau eine Frage: Wie schnell war dieses Teil, in diesem Spiel, an dieser Stelle, mit diesen Einstellungen? Alles andere ist deine eigene Schlussfolgerung. Die 40 Prozent stammen aus einer einzelnen Anwendung, die besonders gut auf mehr Kerne anspricht. Die Worte „bis zu“ machen aus dem besten Einzelfall eine Überschrift.

<Figure scene="chart" alt="Balkendiagramm eines Grafikkartentests auf einem Monitor" />

## Testsystem und Limit {#testsystem-und-limit}

Gute Tests schalten alles andere als Bremse aus. Deshalb sehen zwei Arten von Tests gegensätzlich aus:

| | Grafikkartentest | Prozessortest |
| --- | --- | --- |
| Auflösung | WQHD oder 4K | Full HD oder niedriger |
| Übriger PC | schnellste CPU | schnellste Grafikkarte |
| Frage | Was schafft die Karte, wenn nichts bremst? | Was schafft die CPU, wenn nichts bremst? |

Ein Prozessortest in 720p ist also kein Unsinn. Er zeigt das Limit, an das du später mit einer stärkeren Karte stößt. Zum Vergleich mit deinem PC nimmst du aus beiden Tests den Wert für dein Teil. Der kleinere gewinnt, siehe [Flaschenhals: Mythos und Realität](/grundlagen/leistung/flaschenhals/).

## Wann welcher Test erscheint {#wann-welcher-test-erscheint}

Rund um ein neues Produkt gibt es mehrere Wellen von Zahlen. Die Folie mit den 40 Prozent gehört zur ersten.

<Timeline title="Vom Hersteller bis zum Nachtest" items={[
["Vorstellung", "Folien des Herstellers", "Ausgewählte Spiele, günstige Einstellungen, oft mit Zwischenbildern gegen ein altes Modell ohne. Meist richtig gemessen, aber günstig ausgewählt. Als Richtung brauchbar, als Kaufgrundlage nicht."],
["Tag der Tests", "Unabhängige Messungen", "Fachmagazine veröffentlichen gleichzeitig. Hier steht, was das Teil wirklich leistet, verbraucht und wie laut es ist."],
["Erste Wochen", "Preise und Verfügbarkeit", "Der empfohlene Preis und der Preis im Laden gehen oft auseinander. Tests von Herstellermodellen zeigen Unterschiede bei Kühlung und Lautstärke."],
["Nach Monaten", "Nachtests", "Treiber reifen, Spiele kommen dazu. Reihenfolgen können sich um einige Prozent verschieben."]
]} />

Für eine Kaufentscheidung sind die zweite und dritte Welle entscheidend. Wer am Tag der Vorstellung bestellt, kauft nach Folien.

## Synthetisch und praxisnah {#synthetisch-und-praxisnah}

<Compare sides={[
["Synthetisch (3DMark, Cinebench)", ["Für alle gleich und gut wiederholbar", "Ideal, um den eigenen PC mit anderen desselben Typs zu vergleichen"], ["Punkte sagen nichts über FPS in deinem Spiel", "Verhältnisse zwischen Herstellern weichen ab"]],
["Spiele und Programme", ["Zeigt, was du wirklich bekommst", "Mit 1%-Lows auch die Laufruhe"], ["Hängt stark von der Testszene ab", "Patches und Treiber ändern Ergebnisse"]]
]} />

## Bevor du einem Balken glaubst {#mehrere-quellen-abgleichen}

<Checklist id="benchmark" title="Sieben Fragen an jeden Test" items={[
"Steht die Auflösung dabei, und ist es deine?",
"Sind Upscaling oder Frame Generation eingeschaltet?",
"Gibt es 1%-Lows neben dem Durchschnitt?",
"Wie viele Spiele wurden getestet, mindestens zehn?",
"Ist der Test aktuell oder von der Veröffentlichung?",
"Beginnt die Achse bei null?",
"Verkauft die Quelle selbst Hardware oder war es der Hersteller?"
]} />

Besonders tückisch ist die Achse. Beginnt sie bei 100 statt bei 0, sieht ein Vorsprung von drei Prozent aus wie das Doppelte:

<Bars title="102 gegen 105 FPS, ehrlich dargestellt" unit=" FPS" rows={[["Karte A", 102], ["Karte B", 105]]} note="Drei Prozent Unterschied. Im Spiel nicht zu merken." />

Unter etwa zehn Prozent merkst du im Spiel nichts. Entscheide dann nach Preis, Lautstärke und Verbrauch. Weicht eine Seite um fünf Prozent von der anderen ab, ist das normal, sie testet eine andere Szene. Schau deshalb auf die Reihenfolge und die ungefähren Abstände, nicht auf einzelne FPS.

Deutschsprachige Seiten mit nachvollziehbarer Messmethode sind zum Beispiel ComputerBase, PC Games Hardware, igor'sLAB und die c't. Bei Videos gilt dasselbe wie bei Texten: Wird der Testaufbau nicht gezeigt, ist es Unterhaltung. Manche Vergleichsvideos mit zwei Bildern nebeneinander sind schlicht erfunden.

## Preis und Leistung selbst ausrechnen {#preis-und-leistung-selbst-ausrechnen}

Die schnellste Karte ist selten die beste Wahl. Interessant ist, wie viel Bildrate du pro Euro bekommst und ob die Bildrate für deinen Monitor reicht. Nimm dazu die FPS aus einem Test in deiner Auflösung und den aktuellen Preis. Mehr dazu unter [FPS pro Euro](/kaufen/kaufberatung/grafikkarte-kaufen/#fps-pro-euro).

<Calc kind="fps-euro" />

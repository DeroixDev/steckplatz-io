---
title: "Benchmarks richtig lesen"
description: "Testaufbau, Szene und Einstellungen verstehen statt Balken vergleichen."
updated: 2026-12-20
related:
  - /grundlagen/leistung/flaschenhals/
  - /kaufen/kaufberatung/grafikkarte-kaufen/
  - /kaufen/kaufberatung/prozessor-kaufen/
---

Ein Benchmark beantwortet genau eine Frage: Wie schnell war dieses Teil, in diesem Spiel, an dieser Stelle, mit diesen Einstellungen? Alles andere ist deine eigene Schlussfolgerung. Mit ein paar Blicken ins Kleingedruckte wird sie deutlich treffsicherer.

<Figure scene="chart" alt="Balkendiagramm eines Grafikkartentests auf einem Monitor" />

## Testsystem und Limit {#testsystem-und-limit}

Gute Tests schalten alles andere als Bremse aus. Deshalb sehen zwei Arten von Tests gegensätzlich aus:

| | Grafikkartentest | Prozessortest |
| --- | --- | --- |
| Auflösung | WQHD oder 4K | Full HD oder niedriger |
| Übriger PC | schnellste CPU | schnellste Grafikkarte |
| Frage | Was schafft die Karte, wenn nichts bremst? | Was schafft die CPU, wenn nichts bremst? |

Ein Prozessortest in 720p ist also kein Unsinn. Er zeigt das Limit, an das du später mit einer stärkeren Karte stößt. Zum Vergleich mit deinem PC gilt: Nimm aus beiden Tests den Wert für dein Teil. Der kleinere gewinnt, siehe [Flaschenhals: Mythos und Realität](/grundlagen/leistung/flaschenhals/).

## Synthetisch und praxisnah {#synthetisch-und-praxisnah}

<Compare sides={[
["Synthetisch (3DMark, Cinebench)", ["Für alle gleich und gut wiederholbar", "Ideal, um den eigenen PC mit anderen desselben Typs zu vergleichen"], ["Punkte sagen nichts über FPS in deinem Spiel", "Verhältnisse zwischen Herstellern weichen ab"]],
["Spiele und Programme", ["Zeigt, was du wirklich bekommst", "Mit 1%-Lows auch die Laufruhe"], ["Hängt stark von der Testszene ab", "Patches und Treiber ändern Ergebnisse"]]
]} />

## Mehrere Quellen abgleichen {#mehrere-quellen-abgleichen}

Weicht eine Seite um fünf Prozent von der anderen ab, ist das normal. Sie testet eine andere Szene. Schau deshalb auf die Reihenfolge und die ungefähren Abstände und nicht auf einzelne FPS.

<Checklist id="benchmark" title="Bevor du einem Balken glaubst" items={[
"Steht die Auflösung dabei, und ist es deine?",
"Sind Upscaling oder Frame Generation eingeschaltet?",
"Gibt es 1%-Lows neben dem Durchschnitt?",
"Wie viele Spiele wurden getestet, mindestens zehn?",
"Ist der Test aktuell oder von der Veröffentlichung?",
"Beginnt die Achse bei null?",
"Verkauft die Quelle selbst Hardware oder war es der Hersteller?"
]} />

Besonders tückisch ist der vorletzte Punkt. Beginnt eine Achse bei 100 statt bei 0, sieht ein Vorsprung von drei Prozent aus wie das Doppelte:

<Bars title="102 gegen 105 FPS, ehrlich dargestellt" unit=" FPS" rows={[["Karte A", 102], ["Karte B", 105]]} note="Drei Prozent Unterschied. Im Spiel nicht zu merken." />

Deutschsprachige Seiten mit nachvollziehbarer Messmethode sind zum Beispiel ComputerBase, PC Games Hardware, igor'sLAB und die c't. Bei Videos gilt dasselbe wie bei Texten: Wird der Testaufbau nicht gezeigt, ist es Unterhaltung. Aus FPS und Preis machst du mit dem Rechner unter [FPS pro Euro](/kaufen/kaufberatung/grafikkarte-kaufen/#fps-pro-euro) eine Kaufentscheidung.

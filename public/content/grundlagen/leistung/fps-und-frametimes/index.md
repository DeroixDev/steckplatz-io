---
title: "FPS und Frametimes"
description: "Warum 100 FPS ruckeln können und was die 1%-Lows verraten."
updated: 2026-12-20
related:
  - /fehler/leistung-und-temperatur/ruckler/
  - /kaufen/kaufberatung/monitor-kaufen/
  - /grundlagen/leistung/benchmarks-lesen/
---

<GlossaryTooltip termKey="fps">FPS</GlossaryTooltip> zählen, wie viele Bilder in einer Sekunde ankommen. Sie sagen nicht, ob sie gleichmäßig kommen. Genau das spürst du aber.

<Diagram name="frametimes" />

## Durchschnitt und Perzentile {#durchschnitt-und-perzentile}

Die <GlossaryTooltip termKey="frametime">Frametime</GlossaryTooltip> ist die Zeit zwischen zwei Bildern. 60 FPS bedeuten im Schnitt 16,7 Millisekunden, 144 FPS 6,9.

| FPS | Frametime | Gewinn zur Zeile darüber |
| --- | --- | --- |
| 30 | 33,3 ms | |
| 60 | 16,7 ms | 16,6 ms |
| 120 | 8,3 ms | 8,4 ms |
| 144 | 6,9 ms | 1,4 ms |
| 240 | 4,2 ms | 2,7 ms |

Die letzte Spalte zeigt, warum der Sprung von 30 auf 60 so viel mehr bringt als der von 144 auf 240.

Damit einzelne Hänger nicht im Durchschnitt verschwinden, geben Tests **1%-Lows** an. Dafür schaut man nur auf das langsamste Prozent aller Bilder. Liegt der Durchschnitt bei 120 und das 1%-Low bei 90, läuft es rund. Bei 120 und 35 ruckelt es, obwohl derselbe Durchschnitt danebensteht.

## Frametimes messen {#frametimes-messen}

<Flow title="So misst du selbst" steps={[
["Werkzeug wählen", "CapFrameX oder PresentMon. Beide sind kostenlos und zeichnen jedes einzelne Bild auf."],
["Feste Szene suchen", "Eine Strecke von 30 bis 60 Sekunden, die du gleich wiederholen kannst."],
["Dreimal aufnehmen", "Den ersten Lauf verwerfen, dabei laden oft noch Shader."],
["Kurve ansehen", "Eine flache Linie ist gut. Einzelne Nadeln sind Ruckler."]
]} />

Kommen die Nadeln regelmäßig, hilft [Ruckler trotz hoher FPS](/fehler/leistung-und-temperatur/ruckler/) bei der Suche.

## FPS begrenzen {#fps-begrenzen}

Das klingt verkehrt, macht das Bild aber oft ruhiger. Ohne Grenze arbeitet die Grafikkarte am Anschlag, wird laut und lässt Bilder in der Warteschlange liegen. Mit einer Grenze knapp unter dem, was der PC schafft, bleiben die Abstände gleichmäßig und die Verzögerung sinkt.

Als Faustregel mit FreeSync oder G-Sync: **drei bis fünf FPS unter der Bildrate des Monitors**. Bei 144 Hz also 140. So bleibt die Synchronisation immer aktiv. Einstellen kannst du das im Spiel, im Treiber oder mit RTSS, am besten in dieser Reihenfolge.

<Compare sides={[
["Ohne Grenze", ["Höchste Zahl in der Anzeige", "Etwas weniger Verzögerung bei sehr hohen FPS"], ["Karte läuft dauerhaft am Limit", "Mehr Strom, Wärme und Lärm", "Bildrisse über der Monitorfrequenz"]],
["Mit Grenze", ["Gleichmäßige Abstände", "Leiser und kühler", "Synchronisation greift immer"], ["Muss einmal eingestellt werden"]]
]} />

Was dein Monitor davon zeigen kann, steht unter [Monitor kaufen](/kaufen/kaufberatung/monitor-kaufen/).

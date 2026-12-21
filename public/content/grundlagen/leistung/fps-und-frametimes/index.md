---
title: "FPS und Frametimes"
published: 2026-12-20
description: "Warum 100 FPS ruckeln können und was die 1%-Lows verraten."
updated: 2026-12-21
related:
  - /fehler/leistung-und-temperatur/ruckler/
  - /kaufen/kaufberatung/monitor-kaufen/
  - /grundlagen/leistung/benchmarks-lesen/
sources:
  - title: "Epic Games: Shader-Ruckler und wie Unreal Engine sie vermeidet"
    url: "https://www.unrealengine.com/en-US/tech-blog/game-engines-and-shader-stuttering-unreal-engines-solution-to-the-problem"
---

Ein Spiel zeigt im Schnitt 140 FPS und fühlt sich schlechter an als ein anderes mit 90. Wie kann das sein? <GlossaryTooltip termKey="fps">FPS</GlossaryTooltip> zählen, wie viele Bilder in einer Sekunde ankommen. Sie sagen nicht, ob sie gleichmäßig kommen. Genau das spürst du aber.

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

So war es auch bei den 140 FPS vom Anfang. Der Frametime-Graph zeigte alle paar Sekunden eine Nadel bis 40 Millisekunden, die 1%-Lows lagen bei 35 FPS. Ursache war ein voller VRAM. Nach einer Stufe weniger Texturqualität verschwanden die Nadeln, der Durchschnitt blieb gleich. Wie du selbst misst, steht in der Vertiefung [Frametimes selbst messen und auswerten](/grundlagen/leistung/frametimes-messen/). Kommen die Nadeln regelmäßig, hilft [Ruckler trotz hoher FPS](/fehler/leistung-und-temperatur/ruckler/) bei der Suche.

## Wie viele FPS du brauchst {#wie-viele-fps-du-brauchst}

Das hängt vom Spiel ab und davon, wie du spielst. Ein Rundenstrategiespiel fühlt sich mit 40 FPS gut an, ein schneller Shooter mit 60 schon träge. Das Auge arbeitet dabei nicht in Einzelbildern: Bewegungen wirken bei 120 Hertz sichtbar schärfer als bei 60.

<Scale title="Bildrate einordnen" unit=" FPS" max={240} zones={[
[30, "zäh, nur für sehr ruhige Spiele", "bad"],
[60, "spielbar, bei Einzelspielertiteln in Ordnung", "warn"],
[120, "flüssig, für die meisten das Ziel", "good"],
[240, "Vorteil vor allem in schnellen Mehrspielertiteln", "ok"]
]} marks={[[60, "Einfacher Büromonitor"], [144, "Verbreiteter Gaming-Monitor"]]} />

## FPS begrenzen {#fps-begrenzen}

Das klingt verkehrt, macht das Bild aber oft ruhiger. Ohne Grenze arbeitet die Grafikkarte am Anschlag, wird laut und lässt Bilder in der Warteschlange liegen. Mit einer Grenze knapp unter dem, was der PC schafft, bleiben die Abstände gleichmäßig und die Verzögerung sinkt.

<Rule text="Mit FreeSync oder G-Sync: drei bis fünf FPS unter der Bildrate des Monitors. Bei 144 Hz also 140." by="Faustregel" />

So bleibt die Synchronisation immer aktiv. Einstellen kannst du das im Spiel, im Treiber oder mit RTSS, am besten in dieser Reihenfolge. VSync allein erhöht die Verzögerung spürbar, zusammen mit variabler Bildrate und diesem Limit ist es sinnvoll. Was dein Monitor zeigen kann, steht unter [Monitor kaufen](/kaufen/kaufberatung/monitor-kaufen/).

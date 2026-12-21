---
title: "FPS und Frametimes"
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

## Wie viele FPS du brauchst {#wie-viele-fps-du-brauchst}

Das hängt vom Spiel ab und davon, wie du spielst. Ein Rundenstrategiespiel fühlt sich mit 40 FPS gut an, ein schneller Shooter mit 60 schon träge.

<Scale title="Bildrate einordnen" unit=" FPS" max={240} zones={[
[30, "zäh, nur für sehr ruhige Spiele", "bad"],
[60, "spielbar, bei Einzelspielertiteln in Ordnung", "warn"],
[120, "flüssig, für die meisten das Ziel", "good"],
[240, "Vorteil vor allem in schnellen Mehrspielertiteln", "ok"]
]} marks={[[60, "Einfacher Büromonitor"], [144, "Verbreiteter Gaming-Monitor"]]} />

Mehr Bilder, als der Monitor zeigen kann, sind nicht ganz nutzlos. Die Eingabe wird trotzdem häufiger abgefragt, die Steuerung fühlt sich direkter an. Der Effekt ist aber klein. Das Geld ist in einem Monitor mit höherer Bildrate besser angelegt, siehe [Monitor kaufen](/kaufen/kaufberatung/monitor-kaufen/).

## Frametimes messen {#frametimes-messen}

<Flow title="So misst du selbst" steps={[
["Werkzeug wählen", "CapFrameX oder PresentMon. Beide sind kostenlos und zeichnen jedes einzelne Bild auf."],
["Feste Szene suchen", "Eine Strecke von 30 bis 60 Sekunden, die du gleich wiederholen kannst."],
["Dreimal aufnehmen", "Den ersten Lauf verwerfen, dabei laden oft noch Shader."],
["Kurve ansehen", "Eine flache Linie ist gut. Einzelne Nadeln sind Ruckler."]
]} />

Wie du Messläufe sauber aufbaust und 1%-Lows richtig liest, steht in der Vertiefung [Frametimes selbst messen und auswerten](/grundlagen/leistung/frametimes-messen/). Kommen die Nadeln regelmäßig, hilft [Ruckler trotz hoher FPS](/fehler/leistung-und-temperatur/ruckler/) bei der Suche.

## FPS begrenzen {#fps-begrenzen}

Das klingt verkehrt, macht das Bild aber oft ruhiger. Ohne Grenze arbeitet die Grafikkarte am Anschlag, wird laut und lässt Bilder in der Warteschlange liegen. Mit einer Grenze knapp unter dem, was der PC schafft, bleiben die Abstände gleichmäßig und die Verzögerung sinkt.

Als Faustregel mit FreeSync oder G-Sync: **drei bis fünf FPS unter der Bildrate des Monitors**. Bei 144 Hz also 140. So bleibt die Synchronisation immer aktiv. Einstellen kannst du das im Spiel, im Treiber oder mit RTSS, am besten in dieser Reihenfolge.

<Compare sides={[
["Ohne Grenze", ["Höchste Zahl in der Anzeige", "Etwas weniger Verzögerung bei sehr hohen FPS"], ["Karte läuft dauerhaft am Limit", "Mehr Strom, Wärme und Lärm", "Bildrisse über der Monitorfrequenz"]],
["Mit Grenze", ["Gleichmäßige Abstände", "Leiser und kühler", "Synchronisation greift immer"], ["Muss einmal eingestellt werden"]]
]} />

Was dein Monitor davon zeigen kann, steht unter [Monitor kaufen](/kaufen/kaufberatung/monitor-kaufen/).

<Example title="140 FPS und trotzdem unruhig">

Ein Spiel zeigt im Schnitt 140 FPS, fühlt sich aber schlechter an als ein anderes mit 90. Der Frametime-Graph zeigt alle paar Sekunden eine Nadel bis 40 Millisekunden.

Der Durchschnitt hat die Hänger versteckt. Die 1%-Lows lagen bei 35 FPS. Ursache war ein voller VRAM. Nach einer Stufe weniger Texturqualität verschwanden die Nadeln, der Durchschnitt blieb gleich.

</Example>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Sieht das Auge überhaupt mehr als 60 Bilder?", "Ja. Das Auge arbeitet nicht in Einzelbildern. Bewegungen wirken bei 120 Hertz sichtbar schärfer und ruhiger als bei 60. Der Unterschied von 144 auf 240 ist deutlich kleiner."],
["Was sind 0,1%-Lows?", "Der Durchschnitt des langsamsten Tausendstels aller Bilder. Sie zeigen seltene, harte Hänger und schwanken zwischen Messungen stark."],
["Warum zeigt das Spiel 300 FPS, obwohl mein Monitor 144 Hertz hat?", "Die Grafikkarte rechnet so viele Bilder, wie sie kann. Der Monitor zeigt davon nur einen Teil. Ohne Synchronisation entstehen dabei Risse im Bild."],
["Ist VSync noch sinnvoll?", "Zusammen mit variabler Bildrate und einem FPS-Limit knapp unter der Bildwiederholrate ja. Allein erhöht es die Verzögerung spürbar."]
]} />

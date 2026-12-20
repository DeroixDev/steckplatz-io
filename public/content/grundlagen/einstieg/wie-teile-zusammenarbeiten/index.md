---
title: "So arbeiten die Teile zusammen"
description: "Der Weg der Daten von der SSD über RAM und CPU bis zum Bild."
updated: 2026-12-20
related:
  - /grundlagen/einstieg/was-steckt-im-pc/
  - /grundlagen/leistung/flaschenhals/
  - /grundlagen/komponenten/arbeitsspeicher/
---

Ein PC ist eine Kette. Jedes Teil holt Daten ab, macht etwas damit und reicht sie weiter. Wer diese Kette einmal verstanden hat, sieht bei einem langsamen PC ziemlich schnell, wo es klemmt.

<Diagram name="datenweg" />

## Vom Doppelklick bis zum Bild {#vom-doppelklick-bis-zum-bild}

Du startest ein Spiel. Windows sucht die Dateien auf der SSD und kopiert sie in den <GlossaryTooltip termKey="ram">Arbeitsspeicher</GlossaryTooltip>. Die CPU entpackt sie und schickt Texturen und Modelle an die Grafikkarte, die alles in ihrem <GlossaryTooltip termKey="vram">VRAM</GlossaryTooltip> ablegt. Das ist der Ladebalken.

Danach läuft für jedes einzelne Bild dieselbe Runde:

<Flow title="Ein Bild bei 100 FPS, also in 10 Millisekunden" steps={[
["Eingabe", "Maus und Tastatur melden, was du getan hast."],
["CPU rechnet die Welt", "Positionen, Gegner, Physik, Treffer. Am Ende steht eine Liste mit Zeichenaufträgen."],
["GPU zeichnet", "Sie arbeitet die Liste ab: Geometrie, Texturen, Licht, Schatten, Effekte."],
["Ausgabe", "Das fertige Bild geht über das Kabel an den Monitor, sobald der es abholt."]
]} />

CPU und GPU arbeiten dabei versetzt. Während die Grafikkarte noch Bild 1 malt, bereitet die CPU schon Bild 2 vor. Deshalb bestimmt der langsamere von beiden den Takt und nicht die Summe.

## Wer mit wem spricht {#wer-mit-wem-spricht}

Alle Verbindungen laufen über das [Mainboard](/grundlagen/komponenten/mainboard/). Einige sind direkte Schnellstraßen, andere teilen sich eine gemeinsame Auffahrt, den <GlossaryTooltip termKey="chipsatz">Chipsatz</GlossaryTooltip>.

| Verbindung | Weg | Tempo |
| --- | --- | --- |
| CPU und RAM | direkt | rund 80 bis 100 GB/s bei zwei Riegeln DDR5 |
| CPU und Grafikkarte | direkt über <GlossaryTooltip termKey="lane">PCIe</GlossaryTooltip> x16 | rund 32 GB/s bei PCIe 4.0 |
| CPU und erste M.2-SSD | direkt über PCIe x4 | rund 8 GB/s bei PCIe 4.0 |
| USB, LAN, weitere SSDs | über den Chipsatz | teilen sich eine Leitung zur CPU |

Die Grafikkarte hat ihren eigenen Speicher, weil der Weg zum RAM viel zu langsam wäre. Der VRAM einer Mittelklassekarte liefert mehrere hundert GB pro Sekunde. Läuft er voll, muss die Karte über PCIe im RAM nachsehen, und genau dann ruckelt es. Mehr dazu unter [Wie viel VRAM ist genug?](/grundlagen/leistung/vram/).

## Warum das langsamste Glied zählt {#warum-das-langsamste-glied-zaehlt}

Eine schnellere SSD verkürzt die Ladezeit, bringt aber kein einziges FPS mehr. Eine stärkere Grafikkarte hilft nichts, wenn die CPU mit den Aufträgen nicht nachkommt. Ein Upgrade wirkt nur an der Stelle, die gerade bremst.

<Decide question="Wo klemmt es bei dir?" options={[
["Spiele laden ewig", "Schau zuerst auf das Laufwerk", "Liegt das Spiel auf einer Festplatte, bringt eine SSD den größten Sprung. Von einer SSD zur nächsten ist der Unterschied klein.", "/grundlagen/komponenten/ssd-und-hdd/", "SSD und Festplatte"],
["Niedrige FPS, überall", "Meist die Grafikkarte", "Stell die Auflösung testweise herunter. Steigen die FPS deutlich, war die Karte das Limit.", "/grundlagen/leistung/flaschenhals/", "Limit selbst erkennen"],
["FPS gut, aber Ruckler", "CPU, VRAM oder RAM", "Einzelne lange Bilder entstehen, wenn etwas nachgeladen werden muss oder die CPU kurz nicht hinterherkommt.", "/fehler/leistung-und-temperatur/ruckler/", "Ruckler eingrenzen"],
["Alles zäh, auch ohne Spiel", "RAM oder Laufwerk voll", "Ist der Arbeitsspeicher voll, lagert Windows auf die SSD aus. Das ist um ein Vielfaches langsamer.", "/grundlagen/komponenten/arbeitsspeicher/", "Wie viel RAM nötig ist"]
]} />

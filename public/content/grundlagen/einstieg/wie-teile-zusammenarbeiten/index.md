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

<Rule text="Schnell ist, was nah an der CPU liegt. Je weiter der Weg, desto länger wartet der Prozessor." by="Faustregel" />

## Vom Einschalten bis zum Desktop {#vom-einschalten-bis-zum-desktop}

Bevor überhaupt ein Programm läuft, arbeiten die Teile eine feste Reihenfolge ab. Sie zu kennen hilft später bei der Fehlersuche, denn ein PC, der hängen bleibt, bleibt immer an einer dieser Stationen hängen.

<Timeline title="Die ersten Sekunden nach dem Druck auf den Knopf" items={[
["sofort", "Netzteil meldet sich bereit", "Der Taster schließt nur einen Kontakt auf dem Mainboard. Das Board weckt das Netzteil, und erst wenn alle Spannungen stabil stehen, gibt es das Signal zum Start."],
["nach etwa 1 Sekunde", "Selbsttest", "Das BIOS prüft der Reihe nach CPU, Arbeitsspeicher, Grafik und Laufwerke. Die kleinen Debug-LEDs auf dem Board zeigen, welche Station gerade dran ist."],
["beim ersten Start länger", "Speichertraining", "Das Board misst aus, mit welchen Zeiten der RAM stabil läuft. Bei DDR5 kann das beim allerersten Start mehrere Minuten bei schwarzem Bild dauern."],
["nach wenigen Sekunden", "Übergabe an das Laufwerk", "Das BIOS sucht auf der SSD den Startbereich des Betriebssystems und gibt die Kontrolle ab."],
["danach", "Windows lädt", "Kern, Treiber und Dienste wandern von der SSD in den Arbeitsspeicher. Erst jetzt übernimmt der Grafiktreiber die volle Auflösung."]
]} />

Bleibt das Bild schwarz, verrät dir die Station den Verdächtigen. Wie du die Anzeigen liest, steht unter [Debug-LEDs und Pieptöne](/fehler/diagnose/debug-leds-und-pieptoene/).

## Warum das langsamste Glied zählt {#warum-das-langsamste-glied-zaehlt}

Eine schnellere SSD verkürzt die Ladezeit, bringt aber kein einziges FPS mehr. Eine stärkere Grafikkarte hilft nichts, wenn die CPU mit den Aufträgen nicht nachkommt. Ein Upgrade wirkt nur an der Stelle, die gerade bremst.

<Decide question="Wo klemmt es bei dir?" options={[
["Spiele laden ewig", "Schau zuerst auf das Laufwerk", "Liegt das Spiel auf einer Festplatte, bringt eine SSD den größten Sprung. Von einer SSD zur nächsten ist der Unterschied klein.", "/grundlagen/komponenten/ssd-und-hdd/", "SSD und Festplatte"],
["Niedrige FPS, überall", "Meist die Grafikkarte", "Stell die Auflösung testweise herunter. Steigen die FPS deutlich, war die Karte das Limit.", "/grundlagen/leistung/flaschenhals/", "Limit selbst erkennen"],
["FPS gut, aber Ruckler", "CPU, VRAM oder RAM", "Einzelne lange Bilder entstehen, wenn etwas nachgeladen werden muss oder die CPU kurz nicht hinterherkommt.", "/fehler/leistung-und-temperatur/ruckler/", "Ruckler eingrenzen"],
["Alles zäh, auch ohne Spiel", "RAM oder Laufwerk voll", "Ist der Arbeitsspeicher voll, lagert Windows auf die SSD aus. Das ist um ein Vielfaches langsamer.", "/grundlagen/komponenten/arbeitsspeicher/", "Wie viel RAM nötig ist"]
]} />

<Example title="Neue Grafikkarte, gleiche FPS">

Jemand tauscht eine vier Jahre alte Mittelklassekarte gegen ein aktuelles Modell der Oberklasse. In seinem Lieblingsspiel, einem Aufbauspiel mit riesigen Städten, ändert sich fast nichts.

Der Grund steht in der Auslastung: Die alte Karte lief bei 60 Prozent, ein einzelner CPU-Kern bei 100. Die Simulation der Stadt war das Limit, nicht das Zeichnen. Geholfen hätte ein schnellerer Prozessor. Ein Blick auf die Auslastung vor dem Kauf hätte gereicht.

</Example>

<Myths items={[
["Mehr RAM macht Spiele schneller", "teils", "Nur solange vorher zu wenig da war. Reichen 32 GB, bringen 64 GB kein einziges Bild mehr."],
["Eine schnelle SSD bringt mehr FPS", "falsch", "Sie verkürzt Ladezeiten und verhindert Nachladeruckler. Die Bildrate bestimmen CPU und Grafikkarte."],
["CPU und Grafikkarte müssen gleich teuer sein", "falsch", "Für Spiele darf die Karte gut doppelt so viel kosten wie der Prozessor. Entscheidend ist, was bei deiner Auflösung bremst."],
["Der Chipsatz bestimmt, wie schnell der PC ist", "falsch", "Er bestimmt Anzahl und Art der Anschlüsse. RAM, Grafikkarte und die erste SSD hängen direkt an der CPU."]
]} />

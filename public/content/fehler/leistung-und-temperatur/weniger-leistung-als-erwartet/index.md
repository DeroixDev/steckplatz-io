---
title: "Weniger Leistung als erwartet"
published: 2026-12-20
description: "Speicherprofil, Anbindung und Energieplan prüfen."
updated: 2026-12-21
related:
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /grundlagen/kompatibilitaet/pcie-lanes/
  - /grundlagen/leistung/benchmarks-lesen/
sources:
  - title: "ComputerBase: 3DMark Steel Nomad im Test"
    url: "https://www.computerbase.de/2024-05/3dmark-steel-nomad-test/"
  - title: "TechSpot: Ein Riegel gegen Dual Channel mit DDR5 (Dezember 2025)"
    url: "https://www.techspot.com/article/3066-single-stick-vs-dual-channel-ram/"
  - title: "Guru3D: ASRock nennt Trainingszeiten für DDR5, BIOS-Updates setzen die Einstellungen zurück (September 2022)"
    url: "https://www.guru3d.com/news-story/asrock-x670e-steel-legend-motherboard-memory-training-requires-hundreds-of-seconds-at-first-boot.html"
---

Drück Strg, Umschalt und Esc, geh auf Leistung und dann auf Arbeitsspeicher. Unten stehen zwei Zahlen, die bei neuen PCs die häufigste Bremse verraten: die Geschwindigkeit und die belegten Steckplätze. Steht dort 4.800, obwohl auf der Packung 6.000 steht, ist das Speicherprofil aus. Steht dort „1 von 4“, läuft der Speicher mit einem Kanal statt mit zweien. Beides kostet in Spielen spürbar Leistung und ist in fünf Minuten behoben.

<Path title="Der Blick in den Task-Manager" steps={["Strg + Umschalt + Esc", "Leistung", "Arbeitsspeicher"]} note="Geschwindigkeit sollte dem Wert auf der Packung entsprechen, bei zwei Riegeln sind 2 Steckplätze belegt." />

## Speicherprofil und Dual Channel {#speicherprofil-und-dual-channel}

**Geschwindigkeit zu niedrig:** Ab Werk läuft jeder Speicher mit einem langsamen Standardwert. Die Geschwindigkeit auf der Packung gibt es erst mit dem Profil aus XMP oder EXPO im BIOS: [Speicherprofil aktivieren](/bauen/erster-start/bios-grundeinstellungen/#speicherprofil-aktivieren).

**Nur ein Kanal:** Entweder steckt nur ein Riegel, oder zwei stecken in den falschen Slots. Richtig sind meist der zweite und der vierte von der CPU aus. CPU-Z bestätigt es unter „Memory“, Zeile Channel #: Bei DDR5 steht dort 4 x 32 Bit für zwei Kanäle.

Wie viel ein einzelner Kanal kostet, hat TechSpot im Dezember 2025 in 13 Spielen gemessen, mit einem Ryzen 7 9700X und DDR5-6000. In Full HD lag ein einzelner Riegel im Mittel 12 Prozent hinter zwei Riegeln, bei den langsamsten Bildern 16 Prozent. In einzelnen Spielen war der Abstand ein Vielfaches davon, in anderen kaum messbar.

<Bars title="Ein Riegel statt zwei, Mittel aus 13 Spielen in Full HD" unit=" %" max={100} rows={[["Zwei Riegel", 100], ["Ein Riegel, Durchschnitt", 88], ["Ein Riegel, 1%-Lows", 84]]} note="TechSpot, Dezember 2025, Ryzen 7 9700X mit RTX 5090. Je nach Spiel reichte der Abstand von kaum messbar bis über 30 Prozent." />

## Ist die Erwartung richtig? {#vergleichswert-finden}

Steht der Speicher richtig und es fehlt trotzdem Leistung, prüf als Nächstes, womit du vergleichst. Viele Enttäuschungen sind gar keine.

<Flow steps={[
["3DMark Steel Nomad laufen lassen", "Auch ohne bezahlte Lizenz nutzbar. Vergleiche dein Ergebnis mit PCs, die dieselbe Grafikkarte haben, etwa in der Community-Liste von ComputerBase."],
["Abweichung ablesen", "Bis 5 Prozent darunter ist normale Streuung. Ab 10 Prozent lohnt die Suche."],
["Cinebench für den Prozessor", "Den Wert mit einem Test deines Prozessors vergleichen."],
["Im Spiel exakt gleich testen", "Gleiche Auflösung, gleiche Details, gleiches Upscaling, gleiche Szene oder der eingebaute Benchmark."]
]} />

Der letzte Punkt erklärt viele Abweichungen. In Testtabellen steht oft Upscaling oder Frame Generation im Kleingedruckten, siehe [Benchmarks richtig lesen](/grundlagen/leistung/benchmarks-lesen/).

## Was die Grafikkarte tut {#pcie-anbindung-und-drosselung}

Die Auslastung der Karte im Spiel, etwa im Overlay oder im Task-Manager, zeigt, in welche Richtung du weitersuchst.

<Decide question="Wie hoch ist die Auslastung der Grafikkarte im Spiel?" options={[
["95 bis 100 Prozent, aber wenig FPS", "Die Karte arbeitet, wird aber gebremst", "Takt und Temperatur ansehen. Liegt der Takt weit unter dem Datenblatt, drosselt sie wegen Hitze.", "/fehler/leistung-und-temperatur/pc-zu-heiss/#grafikkarte-zu-heiss", "Grafikkarte zu heiß"],
["Deutlich unter 90 Prozent", "Etwas anderes bremst", "Prozessor, Speicher, eine vergessene FPS-Grenze oder V-Sync.", "/grundlagen/leistung/flaschenhals/", "Limit erkennen"],
["Nahe null", "Die falsche Grafikeinheit rechnet", "Das Monitorkabel steckt am Mainboard, oder Windows nutzt die Grafik des Prozessors. Kabel an die Karte stecken."]
]} />

**Anbindung.** GPU-Z zeigt unter „Bus Interface“ zum Beispiel `PCIe x16 5.0 @ x16 4.0`. Vorn steht, was die Karte kann, hinten, was gerade anliegt. Klick auf das Fragezeichen daneben und starte den Test, sonst siehst du den Stromsparmodus. Steht hinten x4 oder x1, sitzt die Karte schief, im falschen Slot oder teilt sich Leitungen: [PCIe: Generationen und Lanes](/grundlagen/kompatibilitaet/pcie-lanes/).

**Drosselung.** In HWiNFO gibt es Zeilen wie „Thermal Throttling“ und „Power Limit Exceeded“. Ein Ja bei Temperatur heißt: erst kühlen. Das Leistungslimit zu erreichen ist bei Grafikkarten dagegen normal.

## Früher lief es besser {#frueher-besser}

War die Leistung schon einmal da und ist mit der Zeit verschwunden, ist es selten eine Einstellung beim Bau. Meist drosselt der PC inzwischen wegen Hitze und Staub, oder ein Treiber, ein Windows-Update oder ein BIOS-Update hat etwas verändert. Ein BIOS-Update setzt oft das Speicherprofil zurück, also lohnt der Blick in den Task-Manager auch hier zuerst.

<Example title="Die Grafikkarte, die nur zusah">

Ein neuer Rechner erreicht in Spielen kaum 30 FPS. Die Auslastung der Grafikkarte liegt bei null bis fünf Prozent, der Prozessor ist am Anschlag.

Das Monitorkabel steckte in einer Buchse des Mainboards. Das Bild wurde von der kleinen Grafikeinheit im Prozessor berechnet, die teure Karte hatte nichts zu tun. Ein Griff zum Kabel, und die Bildrate vervierfachte sich.

</Example>

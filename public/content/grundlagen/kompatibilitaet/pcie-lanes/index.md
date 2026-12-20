---
title: "PCIe: Generationen und Lanes"
description: "Wann x8 statt x16 egal ist und wann ein Slot andere abschaltet."
updated: 2026-12-20
related:
  - /grundlagen/komponenten/mainboard/
  - /grundlagen/komponenten/ssd-und-hdd/
  - /fehler/leistung-und-temperatur/weniger-leistung-als-erwartet/
---

PCIe ist die Verbindung für Grafikkarte und schnelle SSDs. Sie besteht aus einzelnen Leitungen, den <GlossaryTooltip termKey="lane">Lanes</GlossaryTooltip>. Zwei Zahlen beschreiben sie: die Generation, also wie schnell eine Lane ist, und wie viele Lanes es sind.

## Generation und Lane-Anzahl {#generation-und-lane-anzahl}

Jede Generation verdoppelt das Tempo. Deshalb ist x8 in Generation 5 genauso schnell wie x16 in Generation 4.

| Generation | x4, SSD | x8 | x16, Grafikkarte |
| --- | --- | --- | --- |
| PCIe 3.0 | 4 GB/s | 8 GB/s | 16 GB/s |
| PCIe 4.0 | 8 GB/s | 16 GB/s | 32 GB/s |
| PCIe 5.0 | 16 GB/s | 32 GB/s | 64 GB/s |

Alles ist abwärtskompatibel. Eine Karte mit PCIe 5.0 läuft in einem Slot mit 3.0, dann eben mit 3.0. Es gilt immer der kleinere gemeinsame Nenner aus Karte, Slot und CPU.

In Spielen macht eine halbierte Anbindung meist nur wenige Prozent aus, solange der <GlossaryTooltip termKey="vram">VRAM</GlossaryTooltip> reicht. Kritisch wird es bei Karten, die selbst nur acht Lanes haben und 8 GB VRAM: Läuft ihr Speicher voll, hängt alles an PCIe. In einem alten Board mit PCIe 3.0 ist der Verlust dann deutlich.

## CPU-Lanes und Chipsatz-Lanes {#cpu-lanes-und-chipsatz-lanes}

Die Lanes der CPU sind direkt und schnell. Sie gehen an die Grafikkarte und meist an ein oder zwei M.2-Slots. Alles andere hängt am Chipsatz, und der Chipsatz selbst hängt mit nur vier Lanes an der CPU. Das ist eine Auffahrt für viele Geräte. Im Alltag merkst du davon nichts, weil selten alle gleichzeitig Vollgas geben.

Für die Systemplatte nimmst du den Slot, der am nächsten an der CPU sitzt. Meist heißt er M2_1.

## Geteilte Anbindung erkennen {#geteilte-anbindung-erkennen}

Boards haben oft mehr Steckplätze als Leitungen. Steckst du an einer Stelle etwas ein, schaltet sich woanders etwas ab.

<Diagram name="lanes" />

<Checklist id="pcie" title="So prüfst du es an deinem Board" items={[
"Handbuch als PDF öffnen und nach 'shared', 'bandwidth' oder 'disabled' suchen",
"Bei M.2-Slots notieren, ob sie an CPU oder Chipsatz hängen",
"Nachsehen, welche SATA-Ports bei belegtem M.2-Slot ausfallen",
"Grafikkarte in den obersten langen Slot stecken",
"Nach dem Einbau mit GPU-Z prüfen, ob x16 und die richtige Generation anliegen"
]} />

Beim letzten Punkt nicht erschrecken: Im Leerlauf schaltet die Karte auf eine niedrigere Generation, um Strom zu sparen. GPU-Z hat neben der Anzeige einen kleinen Test, der sie wach macht.

Wie du SSD und Grafikkarte einsetzt, zeigen [M.2-SSD einbauen](/bauen/zusammenbau/m2-ssd-einbauen/) und [Grafikkarte einbauen](/bauen/zusammenbau/grafikkarte-einbauen/). Fehlt danach plötzlich ein Laufwerk, obwohl es richtig steckt, ist eine geteilte Anbindung der erste Verdacht. Siehe [SSD wird nicht erkannt](/fehler/startprobleme/laufwerk-nicht-erkannt/).

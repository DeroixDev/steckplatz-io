---
title: "PCIe: Generationen und Lanes"
published: 2026-12-20
description: "Wann x8 statt x16 egal ist und wann ein Slot andere abschaltet."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/mainboard/
  - /grundlagen/komponenten/ssd-und-hdd/
  - /fehler/leistung-und-temperatur/weniger-leistung-als-erwartet/
sources:
  - title: "Gamers Nexus: RTX 5090 an PCIe 5.0, 4.0 und 3.0 im Vergleich"
    url: "https://gamersnexus.net/index%2Ephp/gpus/nvidia-rtx-5090-pcie-50-vs-40-vs-30-x16-scaling-benchmarks"
  - title: "Intel: Core Ultra 200S und Chipsätze der 800er-Serie, Übersicht"
    url: "https://cdrdv2-public.intel.com/874110/intel-core-ultra-200s-series-processors-800-series-chipset-brief-public.pdf"
  - title: "AMD: Sockel AM5, Kurzübersicht der Chipsätze"
    url: "https://www.amd.com/content/dam/amd/en/documents/partner-hub/ryzen/amd-socket-am5-quick-reference-guide.pdf"
---

Eine neue Grafikkarte liefert rund ein Fünftel weniger FPS als in Tests. Treiber, Temperaturen und CPU sind unauffällig. Die Karte steckt im unteren langen Slot, weil sie dort besser zum Gehäusefenster passt. Der Slot sieht genauso aus wie der obere. Elektrisch ist er etwas ganz anderes.

PCIe ist die Verbindung für Grafikkarte und schnelle SSDs. Sie besteht aus einzelnen Leitungen, den <GlossaryTooltip termKey="lane">Lanes</GlossaryTooltip>. Eine Grafikkarte nutzt 16 davon, kleine Karten oft nur 8, eine M.2-SSD 4. Zwei Zahlen beschreiben die Verbindung: die Generation, also wie schnell eine Lane ist, und wie viele Lanes es sind.

## Generation und Lane-Anzahl {#generation-und-lane-anzahl}

Jede Generation verdoppelt das Tempo. Deshalb ist x8 in Generation 5 genauso schnell wie x16 in Generation 4.

| Generation | x4, SSD | x8 | x16, Grafikkarte |
| --- | --- | --- | --- |
| PCIe 3.0 | 4 GB/s | 8 GB/s | 16 GB/s |
| PCIe 4.0 | 8 GB/s | 16 GB/s | 32 GB/s |
| PCIe 5.0 | 16 GB/s | 32 GB/s | 64 GB/s |

Alles ist abwärtskompatibel. Eine Karte mit PCIe 5.0 läuft in einem Slot mit 3.0, dann eben mit 3.0. Es gilt immer der kleinere gemeinsame Nenner aus Karte, Slot und CPU.

In Spielen macht eine halbierte Anbindung meist nur wenige Prozent aus, solange der <GlossaryTooltip termKey="vram">VRAM</GlossaryTooltip> reicht. Kritisch wird es bei Karten, die selbst nur acht Lanes haben und 8 GB VRAM: Läuft ihr Speicher voll, hängt alles an PCIe. In einem alten Board mit PCIe 3.0 ist der Verlust dann deutlich.

Ein Fünftel weniger erklärt das aber nicht. Dafür braucht es einen Slot, der weniger hat, als er vorgibt.

## Die Länge des Slots täuscht {#die-laenge-des-slots-taeuscht}

Ein Steckplatz in voller Länge ist nicht automatisch voll angebunden. Viele Boards haben zwei oder drei lange Slots, aber nur der oberste führt 16 Leitungen. Die anderen sehen gleich aus und haben elektrisch nur vier oder sogar nur eine Lane.

Du erkennst es auf drei Wegen. Im Handbuch steht hinter jedem Slot die echte Anbindung, etwa „x16 (x4)“. Auf der Platine ist sie oft klein neben dem Slot aufgedruckt. Und wer genau hinsieht, bemerkt im Slot selbst, dass nur im vorderen Teil Kontakte sitzen.

Genau das war beim Fall vom Anfang los. Der untere Slot hing mit vier Lanes am Chipsatz. Nach dem Umstecken in den obersten Slot stimmten die Werte. Die Grafikkarte gehört immer in den Slot, der der CPU am nächsten liegt.

## CPU-Lanes und Chipsatz-Lanes {#cpu-lanes-und-chipsatz-lanes}

Die Lanes der CPU sind direkt und schnell, je nach Plattform 24 bis 28 Stück. Sie gehen an die Grafikkarte und meist an ein oder zwei M.2-Slots. Alles andere hängt am Chipsatz, und der Chipsatz selbst hängt meist mit nur vier Lanes an der CPU. Beim Intel Z890 sind es laut Intel acht. Das ist eine Auffahrt für viele Geräte. Im Alltag merkst du davon nichts, weil selten alle gleichzeitig Vollgas geben.

Für die Systemplatte nimmst du den Slot, der am nächsten an der CPU sitzt. Meist heißt er M2_1.

## Geteilte Anbindung erkennen {#geteilte-anbindung-erkennen}

Boards haben oft mehr Steckplätze als Leitungen. Steckst du an einer Stelle etwas ein, schaltet sich woanders etwas ab. Probier es aus:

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

<Myths items={[
["Für eine aktuelle Grafikkarte brauche ich ein Board mit PCIe 5.0", "falsch", "Karten mit voller Anbindung verlieren an PCIe 4.0 nichts Messbares und an 3.0 nur wenige Prozent."],
["Eine PCIe-5.0-SSD macht den PC spürbar schneller", "falsch", "Beim Starten von Windows, Programmen und Spielen ist der Unterschied zu einer guten PCIe-4.0-SSD kaum messbar. Er zeigt sich beim Kopieren sehr großer Dateien."],
["Eine SSD im zweiten M.2-Slot halbiert immer die Grafikkarte", "teils", "Das passiert nur auf Boards, die dafür Lanes vom Grafikslot abzweigen, meist bei PCIe-5.0-Slots. Das Handbuch sagt es."],
["Ein Riser-Kabel kostet Leistung", "teils", "Ein gutes, zur Generation passendes Kabel nicht. Ein altes PCIe-3.0-Kabel an einer neueren Karte führt zu Bildfehlern, bis du den Slot im BIOS auf 3.0 stellst."]
]} />

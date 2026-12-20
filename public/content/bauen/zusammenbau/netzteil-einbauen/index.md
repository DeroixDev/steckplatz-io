---
title: "Netzteil einbauen und verkabeln"
description: "Ausrichtung des Lüfters und alle Stromstecker."
updated: 2026-12-19
related:
  - /bauen/zusammenbau/kabelmanagement/
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
  - /kaufen/kaufberatung/netzteil-kaufen/
---

Das Netzteil ist schnell eingebaut. Wichtig sind die Kabel: Alle großen Stecker rasten ein, und zwei davon sehen sich gefährlich ähnlich.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Zuerst der Strom</AlertTitle>

Arbeite nur mit gezogenem Netzkabel. Öffne nie das Netzteil selbst, in den Kondensatoren bleibt auch ausgesteckt gefährliche Spannung.

</AlertContent>
</Alert>

## Einbaurichtung {#einbaurichtung}

<BuildStep id="netzteil-einbauen" />

Der Lüfter zieht Luft ins Netzteil und braucht dafür freie Sicht. Sitzt im Gehäuseboden ein Gitter, zeigt er nach unten. So bekommt das Netzteil kühle Luft von außen. Ist der Boden geschlossen oder steht der PC auf hohem Teppich, zeigt er nach oben.

Überleg vorher, welche Kabel du brauchst. Für einen üblichen PC sind es 24-Pin, CPU, Grafikkarte und vielleicht ein SATA-Kabel für Laufwerke oder Lüftersteuerung.

<BuildStep id="netzteil-verschrauben" />

## Mainboard und CPU {#mainboard-und-cpu}

<BuildStep id="strom-mainboard" />

Besteht der Stecker aus 20 und 4 Pins, halt beide Teile zusammen und steck sie gemeinsam ein.

<BuildStep id="strom-cpu" />

Hat das Board zwei CPU-Anschlüsse, reicht für die meisten Prozessoren der erste mit acht Pins. Der zweite liefert Reserve für sehr stromhungrige Modelle. Was dein Board verlangt, steht im Handbuch.

## CPU oder PCIe? So erkennst du den Unterschied {#cpu-oder-pcie}

Beide haben acht Pins, liefern aber an verschiedenen Stellen Plus und Masse. Die Form der einzelnen Pins verhindert normalerweise eine Verwechslung. Mit viel Kraft geht es trotzdem schief, deshalb:

| Stecker | Teilung | Aufschrift |
| --- | --- | --- |
| CPU | 4 + 4 Pins | CPU oder EPS |
| Grafikkarte | 6 + 2 Pins | PCIe, PCI-E oder VGA |

## Grafikkarte {#grafikkarte}

Leg das Kabel schon jetzt nach vorne, angeschlossen wird es [nach dem Einbau der Karte](/bauen/zusammenbau/grafikkarte-einbauen/). Braucht sie zwei oder drei 8-Pin-Stecker, nimm für jeden ein eigenes Kabel. An vielen Kabeln hängen zwei Stecker hintereinander, dann fließt der Strom für beide durch dieselben Adern.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Kabel nie mischen</AlertTitle>

Auch nicht zwischen zwei Modellen desselben Herstellers, solange er sie nicht ausdrücklich als kompatibel nennt. Auf der Netzteilseite ist die Belegung nicht genormt.

</AlertContent>
</Alert>

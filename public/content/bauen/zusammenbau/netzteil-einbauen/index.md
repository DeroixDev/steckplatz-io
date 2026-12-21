---
title: "Netzteil einbauen und verkabeln"
description: "Ausrichtung des Lüfters und alle Stromstecker."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/kabelmanagement/
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
  - /kaufen/kaufberatung/netzteil-kaufen/
sources:
  - title: "ASUS: Fehlersuche bei kein Strom, kein Start, kein Bild"
    url: "https://www.asus.com/us/support/FAQ/1042632/"
---

Das Netzteil ist schnell eingebaut. Wichtig sind die Kabel: Alle großen Stecker rasten ein, und zwei davon sehen sich gefährlich ähnlich.

<Facts items={[
["Dauer", "15 Minuten", "Kabel vorher auswählen"],
["Werkzeug", "PH2-Schraubendreher", "vier Schrauben"],
["Schwierigkeit", "Leicht", "auf die Beschriftung achten"],
["Eiserne Regel", "Nur eigene Kabel", "nie fremde modulare"]
]} />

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

Hat das Board zwei CPU-Anschlüsse, reicht für die meisten Prozessoren der erste mit acht Pins. Der zweite liefert Reserve für sehr stromhungrige Modelle. ASUS empfiehlt, alle CPU-Anschlüsse zu belegen, wenn das Netzteil die Kabel hat. Was dein Board verlangt, steht im Handbuch.

## CPU oder PCIe? So erkennst du den Unterschied {#cpu-oder-pcie}

Beide haben acht Pins, liefern aber an verschiedenen Stellen Plus und Masse. Die Form der einzelnen Pins verhindert normalerweise eine Verwechslung. Mit viel Kraft geht es trotzdem schief, deshalb:

| Stecker | Teilung | Aufschrift |
| --- | --- | --- |
| CPU | 4 + 4 Pins | CPU oder EPS |
| Grafikkarte | 6 + 2 Pins | PCIe, PCI-E oder VGA |

<Matrix title="Welches Kabel wohin" corner="Kabel" cols={["Pins", "Ziel", "Wie viele"]} rows={[
["Mainboard", "24", "breiter Anschluss am rechten Rand", "1"],
["CPU", "4+4", "oben links am Board", "1 bis 2"],
["Grafikkarte, klassisch", "6+2", "an der Karte", "1 bis 3"],
["Grafikkarte, neu", "12+4", "an der Karte", "1"],
["SATA-Strom", "flach, L-förmig", "Festplatten, Verteiler für Lüfter und Licht", "nach Bedarf"]
]} />

## Grafikkarte {#grafikkarte}

Leg das Kabel schon jetzt nach vorne, angeschlossen wird es [nach dem Einbau der Karte](/bauen/zusammenbau/grafikkarte-einbauen/). Braucht sie zwei oder drei 8-Pin-Stecker, nimm für jeden ein eigenes Kabel. An vielen Kabeln hängen zwei Stecker hintereinander, dann fließt der Strom für beide durch dieselben Adern.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Kabel nie mischen</AlertTitle>

Auch nicht zwischen zwei Modellen desselben Herstellers, solange er sie nicht ausdrücklich als kompatibel nennt. Auf der Netzteilseite ist die Belegung nicht genormt.

</AlertContent>
</Alert>

<Rule text="Stecker, die an beiden Enden gleich aussehen, sind es nicht. Lies die Aufschrift am Kabel und am Netzteil." />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Lüfter nach oben oder nach unten?", "Nach unten, wenn das Gehäuse dort eine Öffnung mit Filter hat. Nach oben nur, wenn der Boden geschlossen ist oder der PC auf Teppich steht."],
["Der Lüfter des Netzteils dreht sich nicht.", "Viele Modelle lassen ihn bei niedriger Last stehen. Das ist gewollt und oft per Schalter am Netzteil abschaltbar."],
["Muss ich beide CPU-Stecker anschließen?", "Für die meisten Prozessoren reicht einer. Der zweite ist für sehr hohe Leistungsaufnahme gedacht. Hat dein Netzteil das Kabel, schließ ihn an, so empfehlen es auch Boardhersteller wie ASUS."],
["Wohin mit den übrigen Kabeln?", "Bei modularen Netzteilen zurück in den Beutel und zusammen mit der Rechnung aufbewahren. Fest angebrachte Kabel im Netzteilschacht verstauen."]
]} />

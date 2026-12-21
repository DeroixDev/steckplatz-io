---
title: "Netzteil einbauen und verkabeln"
published: 2026-12-19
description: "Ausrichtung des Lüfters und alle Stromstecker."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/kabelmanagement/
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
  - /kaufen/kaufberatung/netzteil-kaufen/
sources:
  - title: "ASUS: Fehlersuche bei kein Strom, kein Start, kein Bild"
    url: "https://www.asus.com/us/support/FAQ/1042632/"
  - title: "Corsair: Sind Netzteilkabel universell?"
    url: "https://www.corsair.com/explorer/diy-builder/power-supply-units/are-psu-cables-universal/"
---

Der teuerste Fehler beim Netzteil sieht völlig harmlos aus. Ein neues Netzteil kommt ins alte Gehäuse, die modularen Kabel des alten liegen schon sauber verlegt hinter dem Board, und die Stecker passen in die Buchsen des neuen. Also bleiben sie drin. Beim ersten Einschalten kann dann Spannung an Pins liegen, an denen sie nichts zu suchen hat.

Der Grund: Auf der Seite der Bauteile ist jeder Stecker genormt, jeder Pin hat überall dieselbe Belegung. Auf der Seite des Netzteils legt jeder Hersteller selbst fest, welche Ader wohin geht. Ein Stecker, der passt, sagt also nichts darüber, ob an seinen Pins das Richtige anliegt. Corsair warnt, dass das für dich und deine Bauteile gefährlich werden kann. Selbst innerhalb einer Marke ist Verlass nicht: Corsair führt eigene Kabeltypen, die nicht untereinander passen.

<Rule text="Am Netzteil stecken nur die Kabel, die in seinem Karton lagen." />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Zuerst der Strom</AlertTitle>

Arbeite nur mit gezogenem Netzkabel. Öffne nie das Netzteil selbst, in den Kondensatoren bleibt auch ausgesteckt gefährliche Spannung.

</AlertContent>
</Alert>

## Einbaurichtung {#einbaurichtung}

<BuildStep id="netzteil-einbauen" />

Der Lüfter saugt Luft ins Netzteil und braucht dafür freie Bahn. Sitzt im Gehäuseboden ein Gitter mit Filter, zeigt er nach unten und holt kühle Luft von außen. Ist der Boden geschlossen oder steht der PC auf hohem Teppich, zeigt er nach oben.

Bei einem modularen Netzteil steckst du jetzt die Kabel an, die du brauchst, solange du noch gut an die Buchsen kommst: 24-Pin, CPU, Grafikkarte und vielleicht ein SATA-Kabel für Laufwerke oder Lüftersteuerung. Der Rest kommt in den Beutel und zusammen mit der Rechnung in den Karton.

<BuildStep id="netzteil-verschrauben" />

## Mainboard und CPU {#mainboard-und-cpu}

<BuildStep id="strom-mainboard" />

Besteht der Stecker aus 20 und 4 Pins, halt beide Teile zusammen und steck sie gemeinsam ein.

<BuildStep id="strom-cpu" />

Hat das Board zwei CPU-Anschlüsse, reicht für die meisten Prozessoren der erste mit acht Pins. Der zweite liefert Reserve für sehr stromhungrige Modelle. ASUS empfiehlt, alle CPU-Anschlüsse zu belegen, wenn das Netzteil die Kabel hat. Was dein Board verlangt, steht im Handbuch.

## CPU oder PCIe? {#cpu-oder-pcie}

Beide Stecker haben acht Pins, liefern aber an verschiedenen Stellen Plus und Masse. Die Form der einzelnen Pins verhindert normalerweise eine Verwechslung, mit viel Kraft geht es trotzdem. Lies deshalb die Aufschrift, bevor du drückst:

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

Dreht der Lüfter des Netzteils beim ersten Start nicht, ist das meist kein Defekt. Viele Modelle lassen ihn bei niedriger Last stehen, oft lässt sich das per Schalter am Netzteil abschalten.

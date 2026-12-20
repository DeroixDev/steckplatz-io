---
title: "Gehäuse vorbereiten"
description: "Abstandshalter, Anschlussblende und Lüfterposition."
updated: 2026-12-20
related:
  - /bauen/zusammenbau/mainboard-einbauen/
  - /grundlagen/komponenten/gehaeuse/
  - /grundlagen/kompatibilitaet/formfaktoren-und-masse/
---

Zehn Minuten Vorbereitung ersparen dir hier viel Fummelei. Du schaffst Platz, setzt die Abstandshalter und legst fest, wie die Luft durchs Gehäuse strömt.

<Facts items={[
["Dauer", "10 Minuten", "spart später das Doppelte"],
["Werkzeug", "PH2, eventuell Steckschlüssel", "für Abstandshalter"],
["Schwierigkeit", "Leicht", "nur genau hinsehen"],
["Wichtigster Punkt", "Abstandshalter", "richtige Zahl, richtige Stelle"]
]} />

## Seitenteile und Laufwerkskäfige {#seitenteile-und-laufwerkskaefige}

Nimm beide Seitenteile ab, auch das hinter dem Mainboard. Glas löst du im Stehen, hältst es mit einer Hand fest und legst es flach auf eine weiche Unterlage. Auf Fliesen kann schon ein kleiner Stoß gegen die Kante die ganze Scheibe zerspringen lassen.

Danach räumst du auf:

- Zubehörkarton herausnehmen, er steckt oft in einem Laufwerkskäfig.
- Käfige ausbauen, die du nicht brauchst. Das schafft Platz für Netzteil und Kabel.
- Vorhandene Kabel locker zur Seite legen.

## Abstandshalter setzen {#abstandshalter-setzen}

<BuildStep id="gehaeuse-vorbereiten" />

Die <GlossaryTooltip termKey="abstandshalter">Abstandshalter</GlossaryTooltip> halten die Lötstellen auf der Rückseite des Boards vom Blech fern. Meist sind sie für <GlossaryTooltip termKey="atx">ATX</GlossaryTooltip> schon montiert. Bei kleineren Boards musst du einige umsetzen.

So gehst du sicher: Halt das Board kurz über das Gehäuse und merk dir, wo Löcher sind. Jedes Loch bekommt einen Abstandshalter, und wo kein Loch ist, darf keiner stehen.

| Boardformat | Schrauben | Hinweis |
| --- | --- | --- |
| ATX | 9 | drei Reihen mit je drei |
| Micro-ATX | 6 bis 8 | die rechte Reihe sitzt weiter innen |
| Mini-ITX | 4 | nur an den Ecken |

<Example title="Ein Abstandshalter zu viel">

Ein Gehäuse wird mit neun vormontierten Abstandshaltern für ATX geliefert. Eingebaut wird ein Micro-ATX-Board. Der PC geht kurz an und sofort wieder aus.

Ein überzähliger Abstandshalter drückte von unten gegen Lötstellen des kleineren Boards und schloss sie kurz. Das Netzteil schaltete zum Schutz ab. Nach dem Herausdrehen lief der Rechner. Jeder Abstandshalter braucht ein Loch im Board über sich.

</Example>

## Anschlussblende einsetzen {#anschlussblende-einsetzen}

<BuildStep id="io-blende" />

Biegen sich kleine Metallfedern in die Öffnungen für die Buchsen, drück sie leicht nach außen. Sonst landet später eine davon in einem USB-Anschluss.

## Lüfter ausrichten {#luefter-ausrichten}

Bei den meisten Gehäusen funktioniert: vorne und unten hinein, hinten und oben hinaus. Das unterstützt den natürlichen Auftrieb warmer Luft und passt zur Richtung des CPU-Kühlers.

Wie beim CPU-Lüfter gilt: Auf der Seite mit den Streben kommt die Luft heraus. Bläst vorne etwas mehr hinein als hinten heraus, entsteht leichter Überdruck. Dann strömt Luft vor allem durch die Filter ein und weniger Staub durch die Ritzen.

Für den Anfang reichen zwei Lüfter vorne und einer hinten. Mehr senkt die Temperatur meist nur noch um wenige Grad.

<Checklist id="gehaeuse-bereit" title="Bereit für das Mainboard, wenn" items={[
"Beide Seitenteile sind ab und sicher abgelegt",
"Zubehörkarton und Schraubenbeutel sind herausgenommen",
"Unter jedem Loch des Boards sitzt ein Abstandshalter, nirgends sonst",
"Die Anschlussblende ist eingerastet, falls sie nicht fest am Board sitzt",
"Kabel der Front hängen lose zur Seite und liegen nicht unter dem Board",
"Alle Lüfter zeigen in die geplante Richtung"
]} />

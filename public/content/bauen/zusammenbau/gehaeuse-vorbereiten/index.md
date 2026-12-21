---
title: "Gehäuse vorbereiten"
published: 2026-12-19
description: "Abstandshalter, Anschlussblende und Lüfterposition."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/mainboard-einbauen/
  - /grundlagen/komponenten/gehaeuse/
  - /grundlagen/kompatibilitaet/formfaktoren-und-masse/
---

Das Gehäuse kommt mit neun vormontierten Abstandshaltern für ATX, eingebaut wird ein kleineres Micro-ATX-Board. Der PC geht kurz an und sofort wieder aus. Ein überzähliger Abstandshalter drückt von unten gegen Lötstellen und schließt sie kurz, das Netzteil schaltet zum Schutz ab. Dieser Fehler entsteht in den zehn Minuten, um die es hier geht, und er lässt sich in genau diesen zehn Minuten vermeiden.

## Seitenteile und Laufwerkskäfige {#seitenteile-und-laufwerkskaefige}

Nimm beide Seitenteile ab, auch das hinter dem Mainboard. Glas löst du im Stehen, hältst es mit einer Hand fest und legst es flach auf eine weiche Unterlage. Auf Fliesen kann schon ein kleiner Stoß gegen die Kante die ganze Scheibe zerspringen lassen.

Dann räumst du aus: Zubehörkarton heraus, er steckt oft in einem Laufwerkskäfig. Käfige, die du nicht brauchst, ausbauen, das schafft Platz für Netzteil und Kabel. Die Kabel der Front legst du locker zur Seite, damit sie nicht unter dem Board landen.

## Abstandshalter setzen {#abstandshalter-setzen}

<BuildStep id="gehaeuse-vorbereiten" />

Die <GlossaryTooltip termKey="abstandshalter">Abstandshalter</GlossaryTooltip> halten die Lötstellen auf der Rückseite des Boards vom Blech fern. Bei <GlossaryTooltip termKey="atx">ATX</GlossaryTooltip> sind sie meist schon richtig montiert, bei kleineren Boards musst du umsetzen oder herausdrehen. Die Regel ist einfach: Jedes Loch im Board bekommt einen, und wo kein Loch ist, steht keiner. Halt das Board dafür kurz über das Gehäuse, oder leg es daneben und zähl die Löcher.

| Boardformat | Schrauben | Hinweis |
| --- | --- | --- |
| ATX | 9 | drei Reihen mit je drei |
| Micro-ATX | 6 bis 8 | die rechte Reihe sitzt weiter innen |
| Mini-ITX | 4 | nur an den Ecken |

Manche Gehäuse haben in der Mitte einen festen Zapfen ohne Gewinde. Er ist eine Führung, auf die das mittlere Loch des Boards gesetzt wird, und braucht keine Schraube.

## Anschlussblende einsetzen {#anschlussblende-einsetzen}

<BuildStep id="io-blende" />

Biegen sich kleine Metallfedern in die Öffnungen für die Buchsen, drück sie leicht nach außen. Sonst rutscht später eine davon in einen USB-Anschluss statt darüber.

## Lüfter ausrichten {#luefter-ausrichten}

Vorne und unten hinein, hinten und oben hinaus. Das passt zum Auftrieb warmer Luft und zur Richtung des CPU-Kühlers. Die Luft kommt auf der Seite mit den Streben aus dem Lüfter. Bläst vorn etwas mehr hinein als hinten heraus, entsteht leichter Überdruck, und die Luft kommt vor allem durch die Filter statt durch die Ritzen. Für den Anfang reichen zwei Lüfter vorn und einer hinten.

<Checklist id="gehaeuse-bereit" title="Bereit für das Mainboard, wenn" items={[
"Beide Seitenteile sind ab und sicher abgelegt",
"Zubehörkarton und Schraubenbeutel sind herausgenommen",
"Unter jedem Loch des Boards sitzt ein Abstandshalter, nirgends sonst",
"Die Anschlussblende ist eingerastet, falls sie nicht fest am Board sitzt",
"Alle Lüfter zeigen in die geplante Richtung"
]} />

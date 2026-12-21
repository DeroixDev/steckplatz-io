---
title: "Mainboard einbauen"
published: 2026-12-19
description: "Absetzen, ausrichten, handfest verschrauben."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/frontpanel-anschliessen/
  - /grundlagen/komponenten/mainboard/
  - /fehler/startprobleme/pc-geht-nicht-an/
---

Die Schrauben, die du gleich eindrehst, bei ATX sind es neun, halten das Board nicht nur fest. Über die Metallringe an den Löchern verbinden sie es mit dem Gehäuse und damit mit der Masse. Und sie stützen das Board an genau den Stellen, an denen du später drückst, etwa beim Einstecken des 24-Pin-Steckers. Deshalb kommt in jedes Loch eine Schraube, auch wenn das Board schon mit fünf fest sitzt.

Leg das Gehäuse flach hin, dann arbeitet die Schwerkraft mit dir.

## Einsetzen {#einsetzen}

Bevor das Board hineinkommt, ein Blick ins leere Gehäuse: Liegt ein Kabel dort, wo das Board hinsoll? Und kommst du an den Durchgang oben links für das CPU-Stromkabel noch heran? Bei großen Kühlern fädelst du das Kabel jetzt schon durch.

<BuildStep id="mainboard-einsetzen" />

**Prüfpunkt:** Schau durch die Löcher. In jedem muss ein Gewinde zu sehen sein. Liegen alle gleich weit daneben, drückt die Anschlussblende das Board zurück. Schieb es beim Ansetzen der ersten Schraube sanft Richtung Rückwand.

## Verschrauben {#verschrauben}

<BuildStep id="mainboard-verschrauben" />

Nimm die Schrauben, die laut Gehäuseanleitung fürs Mainboard gedacht sind. Es gibt zwei sehr ähnliche Gewinde, mehr dazu unter [Werkzeug](/bauen/vorbereitung/werkzeug/#das-minimum). Dreht sich eine schon am Anfang schwer, ist es die falsche oder sie sitzt schief.

Handfest heißt: Die Schraube liegt an, und du hörst auf. Fester zu drehen verbiegt die Platine und frisst das Gewinde im dünnen Abstandshalter.

<Causes title="Wenn die Löcher nicht passen wollen" items={[
["Anschlussblende drückt das Board zurück", "oft", "Alle Löcher sind um denselben Millimeter versetzt.", "Board beim Ansetzen der ersten Schraube sanft Richtung Blende schieben."],
["Abstandshalter an falscher Stelle", "manchmal", "Ein Loch hat nichts unter sich, oder ein Abstandshalter sitzt neben einem Loch.", "Board herausnehmen und die Positionen abgleichen."],
["Kabel unter dem Board", "manchmal", "Das Board federt oder liegt an einer Ecke nicht auf.", "Anheben und das eingeklemmte Kabel herausziehen."]
]} />

## Sitz der Anschlussblende {#sitz-der-anschlussblende}

Schau von hinten auf die Buchsen, bevor du weitermachst. Alle liegen frei, keine Metallfeder steckt davor oder darin. Steck zur Probe einen USB-Stick ein, er muss ohne Widerstand hineingehen. Steckt eine Feder in einer Buchse, lös alle Schrauben wieder. Jetzt sind das zwei Minuten, mit eingebauter Grafikkarte und verlegten Kabeln eine halbe Stunde.

<Checklist id="board-fertig" title="Fertig, wenn" items={[
"Jede Schraube sitzt in einem Abstandshalter",
"Keine Schraube ist übrig, die eigentlich ins Board gehört",
"Alle Buchsen liegen frei in der Blende",
"Das Board biegt sich nirgends durch",
"Im Gehäuse liegt keine lose Schraube"
]} />

Als Nächstes kommt das [Netzteil](/bauen/zusammenbau/netzteil-einbauen/).

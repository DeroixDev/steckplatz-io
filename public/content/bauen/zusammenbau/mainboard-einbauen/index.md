---
title: "Mainboard einbauen"
description: "Absetzen, ausrichten, handfest verschrauben."
updated: 2026-12-20
related:
  - /bauen/zusammenbau/frontpanel-anschliessen/
  - /grundlagen/komponenten/mainboard/
  - /fehler/startprobleme/pc-geht-nicht-an/
---

Jetzt wandert das bestückte Board ins Gehäuse. Leg das Gehäuse dafür flach hin, dann arbeitet die Schwerkraft mit dir.

<Facts items={[
["Dauer", "10 Minuten", "Gehäuse liegt flach"],
["Werkzeug", "PH2, magnetisch", "die Schrauben sind klein"],
["Schwierigkeit", "Leicht", "Board nicht verkanten"],
["Schrauben", "Handfest", "über Kreuz anziehen"]
]} />

## Vorher prüfen {#vorher-pruefen}

- Sitzen alle Abstandshalter richtig, ist keiner zu viel?
- Ist die Anschlussblende eingerastet?
- Liegt ein Kabel dort, wo das Board hinsoll?
- Ist der Durchgang für das CPU-Stromkabel oben links später noch erreichbar? Bei großen Kühlern fädelst du das Kabel besser jetzt schon durch.

## Einsetzen {#einsetzen}

<BuildStep id="mainboard-einsetzen" />

Wenn das Board auf den Abstandshaltern liegt, schau durch die Löcher: Du solltest in jedem ein Gewinde sehen. Liegen alle Löcher gleich weit daneben, drückt die Blende das Board weg. Schieb es dann sanft Richtung Rückwand, bis alles passt.

## Verschrauben {#verschrauben}

<BuildStep id="mainboard-verschrauben" />

Die Schrauben halten das Board nicht nur fest. Über die Metallringe an den Löchern verbinden sie es auch mit dem Gehäuse und damit mit der Masse. Nimm die Schrauben, die laut Gehäuseanleitung fürs Mainboard gedacht sind, denn es gibt zwei sehr ähnliche Gewinde. Dreht sich eine schon am Anfang schwer, ist es die falsche oder sie sitzt schief.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Schraube heruntergefallen?</AlertTitle>

Such sie, bevor du weitermachst. Eine lose Schraube unter dem Board kann einen Kurzschluss auslösen. Kipp das Gehäuse notfalls vorsichtig, bis sie herausrollt.

</AlertContent>
</Alert>

<Causes title="Wenn die Löcher nicht passen wollen" items={[
["Anschlussblende drückt das Board zurück", "oft", "Das Board liegt einen Millimeter zu weit vorn, die Löcher sind leicht versetzt.", "Board beim Ansetzen der ersten Schraube sanft Richtung Blende schieben."],
["Abstandshalter an falscher Stelle", "manchmal", "Ein Loch im Board hat nichts unter sich, oder ein Abstandshalter sitzt neben einem Loch.", "Board herausnehmen und die Positionen abgleichen."],
["Kabel unter dem Board", "manchmal", "Das Board federt oder liegt an einer Ecke nicht auf.", "Anheben und das eingeklemmte Kabel herausziehen."],
["Zapfen in der Mitte übersehen", "selten", "Manche Gehäuse haben in der Mitte einen festen Stift ohne Gewinde als Führung.", "Board mit dem mittleren Loch darauf setzen, er braucht keine Schraube."]
]} />

## Sitz der Anschlussblende {#sitz-der-anschlussblende}

Schau von hinten auf die Buchsen. Alle müssen frei liegen, keine Metallfeder darf davor oder darin stecken. Steck zur Probe einen USB-Stick ein, er muss ohne Widerstand hineingehen.

Sitzt etwas schief, lös alle Schrauben wieder. Jetzt sind das zwei Minuten, mit eingebauter Grafikkarte deutlich mehr.

<Example title="Die Buchse, in die kein Stecker passte">

Am fertigen PC lässt sich in eine USB-Buchse auf der Rückseite nichts einstecken. Eine zweite daneben funktioniert, aber der Netzwerkanschluss hat keinen Kontakt zum Gehäuse.

Zwei der kleinen Metallfedern der Anschlussblende waren beim Einsetzen des Boards nicht über die Buchsen gerutscht, sondern hinein. Das Board musste wieder heraus. Ein Blick von hinten vor dem Festschrauben hätte dreißig Sekunden gekostet.

</Example>

<Checklist id="board-fertig" title="Fertig, wenn" items={[
"Jede Schraube sitzt in einem Abstandshalter",
"Keine Schraube ist übrig, die eigentlich ins Board gehört",
"Alle Buchsen liegen frei in der Blende",
"Das Board biegt sich nirgends durch",
"Im Gehäuse liegt keine lose Schraube"
]} />

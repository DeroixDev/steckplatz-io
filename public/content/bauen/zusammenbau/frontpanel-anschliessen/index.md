---
title: "Frontpanel anschließen"
published: 2026-12-19
description: "Power, Reset, LEDs, USB und Audio ohne Handbuchfrust."
updated: 2026-12-21
related:
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
  - /fehler/startprobleme/pc-geht-nicht-an/
  - /fehler/anschluesse-und-netzwerk/usb-probleme/
sources:
  - title: "Intel: Belegung der Frontpanel-Leiste"
    url: "https://intel.com/content/www/us/en/support/articles/000008045.html"
---

Das Gehäuse liegt auf der Seite, die Taschenlampe klemmt zwischen den Zähnen, in der Hand hängen vier winzige Stecker mit Aufschriften wie „POWER SW“ und „H.D.D. LED“. Auf dem Board steht die Beschriftung der Leiste in einer Schrift, die du ohne Brille nicht lesen kannst. Willkommen an der fummeligsten Stelle des ganzen Baus.

Die gute Nachricht: Kaputt machen kannst du hier fast nichts. Auf diesen Pins liegen nur wenige Volt an, und ein falsch gesteckter Stecker führt zu einem Knopf, der nichts tut, nicht zu einem Defekt. Mach diesen Schritt vor der Grafikkarte, sonst liegt sie über der Leiste.

## 1. Die Leiste lesen {#pinbelegung-lesen}

<BuildStep id="frontpanel" />

Die Leiste heißt im Handbuch F_PANEL, JFP1 oder ähnlich und sitzt am unteren Rand des Boards. Sie hat zwei Reihen mit je fünf Plätzen. Auf einem der zehn Plätze fehlt der Pin, es sind also neun. Diese Lücke ist dein Orientierungspunkt. Dreh dich so, dass sie rechts liegt. Dann sieht die übliche Belegung so aus, gezählt von links:

| | Platz 1 | Platz 2 | Platz 3 | Platz 4 | Platz 5 |
| --- | --- | --- | --- | --- | --- |
| **Reihe mit der Lücke** | Power-LED Plus | Power-LED Minus | Einschalter | Einschalter | kein Pin |
| **Die andere Reihe** | Laufwerks-LED Plus | Laufwerks-LED Minus | Reset | Reset | frei lassen |

Das Schema geht auf Intel zurück. Der letzte Pin der anderen Reihe kann dort Spannung führen, steck nichts darauf. Die meisten Boards folgen dem Schema, aber nicht alle. Hast du das Handbuch, hat es immer recht.

## 2. Zuerst der Einschalter {#einschalter-zuerst}

Er ist der einzige Stecker, den du zum Starten wirklich brauchst. Zwei Pins, die Richtung ist egal, denn der Taster schließt nur einen Kontakt. Daneben, in der anderen Reihe, kommt der Reset-Taster hin, nach derselben Logik.

Kommst du mit den Fingern schlecht heran, nimm eine Pinzette oder Spitzzange. Manche Gehäuse oder Boards legen einen Sammelblock bei: Du steckst alle Einzelstecker außerhalb in den Block und setzt ihn mit einem Handgriff auf die Leiste.

<Example title="Der Taster, der neu startete">

Nach dem Zusammenbau reagiert der PC nicht auf den Einschalter. Drückt man dagegen den kleinen Reset-Knopf, springt er an.

Die beiden zweipoligen Stecker waren vertauscht. Da beide nur einen Kontakt schließen, geht dabei nichts kaputt. Zwei Stecker umgesetzt, und alles tat, was es sollte.

</Example>

## 3. Die LEDs: Plus und Minus {#plus-und-minus}

Eine LED lässt Strom nur in eine Richtung durch, hier kommt es also auf die Lage an. Plus erkennst du am farbigen Kabel, an einem kleinen Dreieck auf dem Stecker oder an der Aufschrift. Minus ist meist weiß oder schwarz. Sind die Stecker nicht beschriftet, verfolg das Kabel bis zur Front oder schau auf die Unterseite.

Hat der Stecker der Betriebs-LED drei Löcher, aber nur zwei Kontakte, ist das mittlere leer. Manche Boards haben die Pins mit Abstand, andere direkt nebeneinander, dafür liegt manchmal ein Adapter bei.

**Prüfpunkt:** Leuchtet eine LED nach dem ersten Start nicht, dreh ihren Stecker um. Hat dein Gehäuse keinen Reset-Knopf oder keine Laufwerks-LED, bleiben diese Pins einfach frei.

## 4. USB und Audio {#usb-und-audio}

Diese Stecker sind größer und passen nur in einer Richtung:

| Anschluss | Erkennbar an | Beschriftung am Board |
| --- | --- | --- |
| USB-A mit 5 Gbit/s | breiter Block mit 19 Pins, dickes Kabel | USB3 oder U32G1 |
| USB-C | flacher Stecker mit Metallrahmen | USB-C oder U32G2 |
| USB 2.0 | zwei Reihen, Lücke an der Ecke | USB2 oder F_USB |
| Audio | zwei Reihen, Lücke innerhalb einer Reihe | AAFP, HD_AUDIO oder JAUD1 |

Der breite USB-Stecker ist der einzige auf dieser Seite, den du tatsächlich beschädigen kannst. Seine Pins verbiegen leicht, und das Kabel ist steif. Setz ihn genau gerade auf, achte auf die Nase an der Seite, und zieh ihn später auch gerade wieder ab. Hat dein Board keinen Anschluss für die USB-C-Buchse des Gehäuses, bleibt diese Buchse tot, alles andere funktioniert normal.

## Kontrolle {#kontrolle}

Reagiert der PC später nicht auf den Einschalter, ist dieser Stecker der erste Verdächtige. Wie du das in einer Minute prüfst, steht unter [PC geht nicht an](/fehler/startprobleme/pc-geht-nicht-an/). Danach geht es mit der [Grafikkarte](/bauen/zusammenbau/grafikkarte-einbauen/) weiter.

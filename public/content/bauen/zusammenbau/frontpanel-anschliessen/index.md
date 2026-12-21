---
title: "Frontpanel anschließen"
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

Hier scheitern selbst geübte Hände kurz an der Geduld: winzige Stecker, winzige Beschriftung. Zum Glück kannst du wenig kaputt machen, denn auf diesen Pins liegen nur wenige Volt an.

<Facts items={[
["Dauer", "10 Minuten", "mit Handbuch daneben"],
["Werkzeug", "Lampe, eventuell Pinzette", "die Stecker sind winzig"],
["Schwierigkeit", "Fummelig", "aber ungefährlich"],
["Zwingend nötig", "Nur der Einschalter", "der Rest ist Komfort"]
]} />

## Pinbelegung lesen {#pinbelegung-lesen}

<BuildStep id="frontpanel" />

Die Leiste hat neun Pins in zwei Reihen zu je fünf Plätzen, an der zehnten Stelle fehlt einer. Diese Lücke ist dein Orientierungspunkt. Halt das Board so, dass sie rechts liegt. Dann sieht die übliche Belegung so aus, gezählt von links:

| | Platz 1 | Platz 2 | Platz 3 | Platz 4 | Platz 5 |
| --- | --- | --- | --- | --- | --- |
| **Reihe mit Lücke** | Power-LED Plus | Power-LED Minus | Einschalter | Einschalter | Lücke |
| **Andere Reihe** | Laufwerks-LED Plus | Laufwerks-LED Minus | Reset | Reset | nicht belegen |

Das Schema geht auf Intel zurück, bei dem der letzte Pin der anderen Reihe Spannung führen kann. Steck dort nichts auf. Die meisten Boards folgen diesem Schema, aber nicht alle. Das Handbuch hat immer recht.

<Alert variant="info">
<AlertContent>
<AlertTitle>Ein Block statt Einzelstecker</AlertTitle>

Manche Gehäuse haben einen fertigen Block, der alle Pins auf einmal belegt. Passt er auf dein Board, bist du mit einem Handgriff fertig.

</AlertContent>
</Alert>

Steck zuerst den Einschalter. Er ist der einzige Stecker, den du zum Starten wirklich brauchst. Kommst du schlecht heran, nimm eine Pinzette oder steck die Stecker außerhalb zusammen und setz sie gemeinsam auf.

## Plus und Minus {#plus-und-minus}

Einschalter und Reset sind einfache Taster, bei ihnen ist die Richtung egal. Eine LED lässt Strom dagegen nur in eine Richtung durch. Plus erkennst du am farbigen Kabel, einem kleinen Dreieck oder der Aufschrift. Minus ist meist weiß oder schwarz.

Leuchtet später eine LED nicht, dreh ihren Stecker einfach um.

<Example title="Der Taster, der neu startete">

Nach dem Zusammenbau reagiert der PC nicht auf den Einschalter. Drückt man dagegen den kleinen Reset-Knopf, springt er an.

Die beiden zweipoligen Stecker waren vertauscht: Der Einschalter saß auf den Pins für Reset und umgekehrt. Da beide nur einen Kontakt schließen, geht dabei nichts kaputt. Zwei Stecker umgesetzt, und alles tat, was es sollte.

</Example>

## USB und Audio {#usb-und-audio}

Diese Stecker sind größer und passen nur in einer Richtung:

| Anschluss | Erkennbar an | Beschriftung am Board |
| --- | --- | --- |
| USB-A mit 5 Gbit/s | breiter Block mit 19 Pins, dickes Kabel | USB3 oder U32G1 |
| USB-C | flacher Stecker mit Metallrahmen | USB-C oder U32G2 |
| USB 2.0 | zwei Reihen, Lücke an der Ecke | USB2 oder F_USB |
| Audio | zwei Reihen, Lücke innerhalb einer Reihe | AAFP, HD_AUDIO oder JAUD1 |

<Alert variant="warning">
<AlertContent>
<AlertTitle>Vorsicht beim breiten USB-Stecker</AlertTitle>

Seine Pins verbiegen leicht und das Kabel ist steif. Setz ihn genau gerade auf und zieh ihn auch gerade wieder ab. Passt er nicht, schau nach der Nase an der Seite, statt zu drücken.

</AlertContent>
</Alert>

Hat dein Board keinen Anschluss für die USB-C-Buchse des Gehäuses, bleibt sie tot. Alles andere funktioniert normal.

## Kontrolle {#kontrolle}

Reagiert der PC später nicht auf den Einschalter, ist dieser Stecker der erste Verdächtige. Wie du das in einer Minute prüfst, steht unter [PC geht nicht an](/fehler/startprobleme/pc-geht-nicht-an/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Die Stecker sind nicht beschriftet.", "Verfolg das Kabel bis zur Front oder sieh auf die Unterseite der Stecker. Ein kleines Dreieck markiert oft den Pluspol."],
["Mein Gehäuse hat keinen Reset-Knopf oder keine Laufwerks-LED.", "Dann bleiben diese Pins einfach frei. Das hat keine Auswirkungen."],
["Ich komme mit den Fingern nicht hin.", "Steck die Frontpanel-Stecker, bevor die Grafikkarte eingebaut ist. Eine Pinzette oder Spitzzange hilft bei den einzelnen Steckern."],
["Die Betriebs-LED hat drei Löcher, aber nur zwei Kontakte.", "Das mittlere ist leer. Manche Boards haben die Pins direkt nebeneinander, andere mit einer Lücke. Manchmal liegt ein Adapter bei."]
]} />

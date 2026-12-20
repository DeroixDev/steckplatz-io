---
title: "PC läuft, aber kein Bild"
description: "Lüfter drehen, Monitor bleibt schwarz."
updated: 2026-12-19
related:
  - /fehler/diagnose/debug-leds-und-pieptoene/
  - /bauen/zusammenbau/ram-einbauen/
  - /fehler/startprobleme/bootschleife/
---

Lüfter und Lichter laufen, aber der Monitor meldet kein Signal. In den meisten Fällen ist nichts defekt. Geh die Punkte der Reihe nach durch, sie sind nach Wahrscheinlichkeit und Aufwand sortiert.

<Alert variant="update">
<AlertContent>
<AlertTitle>Ganz neuer PC?</AlertTitle>

Warte beim ersten Start bis zu zehn Minuten. Das Board lernt den Arbeitsspeicher an und zeigt währenddessen kein Bild.

</AlertContent>
</Alert>

## Das richtige Monitorkabel am richtigen Anschluss {#monitorkabel}

<Figure step="anschliessen" caption="1 ist richtig, 2 ist falsch: Mit eingebauter Grafikkarte gehört das Kabel nach unten an die Karte." />

Prüf außerdem, ob am Monitor der passende Eingang gewählt ist, und teste ein zweites Kabel.

## Stromstecker kontrollieren {#stromstecker}

Es müssen drei Stecker sitzen: der breite 24-Pin-Stecker rechts am Board, der 8-Pin-Stecker für die CPU oben links und der Strom der Grafikkarte. Der CPU-Stecker wird am häufigsten vergessen. Ohne ihn drehen die Lüfter trotzdem.

## RAM neu einsetzen {#ram-neu-einsetzen}

1. Netzteil ausschalten, Stecker ziehen, Einschalter einmal drücken.
2. Beide Riegel herausnehmen.
3. Einen Riegel in den zweiten Slot von der CPU aus stecken, bis beide Seiten klicken.
4. Starten. Kein Bild? Dasselbe mit dem anderen Riegel.

## Debug-LEDs ablesen {#debug-leds}

Viele Boards haben rechts oben vier kleine LEDs. Bleibt eine dauerhaft an, zeigt sie, wo der Start hängt.

| LED | Hängt an | Erster Schritt |
| --- | --- | --- |
| CPU | Prozessor oder BIOS-Version | Supportliste des Boards prüfen |
| DRAM | Arbeitsspeicher | Riegel neu einsetzen, einzeln testen |
| VGA | Grafikkarte | Sitz und Stromstecker prüfen |
| BOOT | Laufwerk | Im BIOS nach der SSD sehen |

## BIOS zurücksetzen {#bios-zuruecksetzen}

Lief der PC, bevor du etwas im BIOS geändert hast, setz es zurück. Bei ausgeschaltetem Strom überbrückst du kurz die beiden Pins mit der Aufschrift CLR_CMOS oder drückst den entsprechenden Taster. Alternativ nimmst du die Knopfzelle für einige Minuten heraus.

## Immer noch nichts? {#immer-noch-nichts}

Dann bau ein [Minimalsystem](/fehler/diagnose/minimalsystem/) auf: nur Board, CPU mit Kühler, ein RAM-Riegel und Strom. So bleibt am Ende ein einziges Teil als Verdächtiger übrig.

<ButtonLink href="/fehlerfinder/">Fehlerfinder starten</ButtonLink>

---
title: "PC läuft, aber kein Bild"
description: "Lüfter drehen, Monitor bleibt schwarz."
updated: 2026-12-21
related:
  - /fehler/diagnose/debug-leds-und-pieptoene/
  - /bauen/zusammenbau/ram-einbauen/
  - /fehler/startprobleme/bootschleife/
sources:
  - title: "ASUS: Fehlersuche mit den Q-LEDs des Mainboards"
    url: "https://www.asus.com/us/support/FAQ/1042678"
---

Lüfter und Lichter laufen, aber der Monitor meldet kein Signal. In den meisten Fällen ist nichts defekt. Geh die Punkte der Reihe nach durch, sie sind nach Wahrscheinlichkeit und Aufwand sortiert.

<Facts items={[
["Häufigste Ursache", "Kabel am Mainboard", "statt an der Grafikkarte"],
["Beim ersten Start", "Bis 10 Minuten warten", "Speicher wird ausgemessen"],
["Hinweis", "Debug-LEDs", "nennen die Station"],
["Dauer", "10 Minuten", "für die vier Standardprüfungen"]
]} />

<Alert variant="update">
<AlertContent>
<AlertTitle>Ganz neuer PC?</AlertTitle>

Warte beim ersten Start bis zu zehn Minuten. Das Board lernt den Arbeitsspeicher an und zeigt währenddessen kein Bild.

</AlertContent>
</Alert>

## Das richtige Monitorkabel am richtigen Anschluss {#monitorkabel}

<Figure step="anschliessen" caption="1 ist richtig, 2 ist falsch: Mit eingebauter Grafikkarte gehört das Kabel nach unten an die Karte." />

Prüf außerdem, ob am Monitor der passende Eingang gewählt ist, und teste ein zweites Kabel.

<Causes items={[
["Monitor hängt am Mainboard", "oft", "Alle Lüfter laufen, keine LED bleibt an, trotzdem kein Bild.", "Kabel an die Grafikkarte stecken."],
["Speicher sitzt nicht oder wird ausgemessen", "oft", "Die Speicher-LED leuchtet.", "Erst warten, dann Riegel neu einsetzen."],
["Stromstecker der Grafikkarte oder CPU fehlt", "oft", "CPU- oder VGA-LED leuchtet.", "Alle Stromstecker nachdrücken."],
["Falscher Eingang am Monitor", "manchmal", "Der Monitor zeigt „Kein Signal“ und geht in den Ruhezustand.", "Eingang am Monitor von Hand umstellen, anderes Kabel testen."],
["BIOS kennt die CPU nicht", "manchmal", "CPU-LED leuchtet bei einem neuen Prozessor auf einem älteren Board.", "BIOS über den Taster ohne CPU aktualisieren."],
["Defektes Teil", "selten", "Auch als Minimalsystem auf dem Karton kein Bild.", "Teile einzeln gegenprüfen."]
]} />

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

<Example title="Bild nur bis zum Windows-Logo">

Ein PC zeigt das Logo des Boards und das Windows-Logo, danach wird der Bildschirm schwarz. Der Rechner läuft hörbar weiter.

Windows hatte beim Start auf einen zweiten Ausgang umgeschaltet, an dem ein ausgeschalteter Fernseher hing. Die Tastenkombination aus Windows-Taste und P, danach einmal Pfeil nach unten und Enter, holte das Bild zurück. Wenn das BIOS ein Bild zeigt, ist die Hardware in Ordnung, und die Suche geht bei Windows und dem Treiber weiter.

</Example>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Woher weiß ich, ob der PC überhaupt startet?", "Drück die Num-Taste. Schaltet die kleine LED an der Tastatur um, läuft der Rechner, und es fehlt nur das Bild."],
["Kann ich zum Testen die Grafik des Prozessors nutzen?", "Ja, wenn dein Prozessor eine hat. Grafikkarte ausbauen, Monitor ans Board. Kommt ein Bild, liegt es an der Karte oder ihrer Stromversorgung."],
["Mein Monitor hat mehrere Eingänge. Welchen nehme ich?", "Für den Test egal. Wähle ihn am Monitor von Hand aus, die automatische Erkennung irrt sich öfter."],
["Das Bild kommt erst nach einer Minute.", "Das Board misst vermutlich bei jedem Start den Speicher neu aus. Eine Option im BIOS, die die gemessenen Werte wiederverwendet, behebt das. Je nach Hersteller heißt sie Memory Context Restore oder ähnlich."]
]} />

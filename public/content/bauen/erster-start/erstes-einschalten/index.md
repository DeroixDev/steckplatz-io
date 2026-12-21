---
title: "Das erste Einschalten"
published: 2026-12-19
description: "Checkliste vor dem Knopfdruck und was danach normal ist."
updated: 2026-12-21
related:
  - /bauen/erster-start/bios-grundeinstellungen/
  - /fehler/diagnose/debug-leds-und-pieptoene/
  - /fehler/startprobleme/kein-bild/
sources:
  - title: "ASUS: Fehlersuche bei kein Strom, kein Start, kein Bild"
    url: "https://www.asus.com/us/support/FAQ/1042632/"
---

Bei einem neuen PC mit DDR5 bleibt der Bildschirm nach dem ersten Knopfdruck oft minutenlang schwarz. Die Lüfter laufen, eine LED auf dem Board leuchtet, sonst passiert nichts. Das ist kein Fehler, sondern der Normalfall, und die meisten Erststarts, die als gescheitert gelten, sind in Wahrheit zu früh abgebrochen worden.

## Vor dem Knopfdruck {#checkliste}

Die anderen gescheiterten Erststarts liegen fast immer an einem vergessenen Stecker. Zwei Minuten Kontrolle, bei offenem Seitenteil, damit du LEDs und Lüfter siehst:

<Checklist id="erster-start" title="Vor dem ersten Start" items={[
"Der 24-Pin-Stecker rechts am Board ist eingerastet",
"Der CPU-Stecker oben links sitzt",
"Die Grafikkarte hat ihren Strom, alle Buchsen sind belegt",
"Beide RAM-Riegel sind auf beiden Seiten eingeklickt",
"Der CPU-Lüfter hängt an CPU_FAN",
"Der Einschalter steckt auf den richtigen Pins",
"Im Gehäuse liegt keine lose Schraube, kein Kabel berührt einen Lüfter"
]} />

<BuildStep id="anschliessen" />

## Was beim Start passiert {#was-normal-ist}

<BuildStep id="einschalten" />

Das Board arbeitet nach dem Einschalten eine feste Reihenfolge ab. Erst prüft es die CPU, dann den Speicher, dann die Grafik, dann die Laufwerke. Die Debug-LEDs zeigen dir, wo es gerade steht, und bleibt eine stehen, weißt du, wo es hängt.

<Timeline title="Die ersten Minuten, wenn alles stimmt" items={[
["Sekunde 0", "Druck auf den Taster", "Lüfter laufen an, oft kurz mit voller Drehzahl. Beleuchtung geht an."],
["Sekunde 1 bis 5", "Selbsttest", "Die Debug-LEDs wechseln durch: CPU, Speicher, Grafik, Laufwerk."],
["Bis Minute 3 oder länger", "Speicher wird ausgemessen", "Schwarzes Bild, die LED für den Speicher leuchtet. Der PC startet dabei manchmal von selbst neu."],
["Danach", "Erstes Bild", "Logo des Boardherstellers, dann das BIOS oder die Meldung, dass kein Betriebssystem gefunden wurde."]
]} />

Dazu gehört einiges, das wie ein Fehler wirkt und keiner ist: Der PC geht nach ein paar Sekunden aus und startet von selbst neu, ein bis drei Mal. Eine Meldung verlangt, das BIOS einzurichten, weil eine neue CPU gefunden wurde. Die Lüfter der Grafikkarte stehen still, weil viele Karten sie erst bei Wärme anlaufen lassen. Und in den ersten Stunden riecht es schwach nach warmem Kunststoff.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Sofort ausschalten</AlertTitle>

Bei stechendem, verbranntem Geruch, Rauch oder Knistern: Schalter am Netzteil auf 0 und Netzkabel ziehen. Nicht noch einmal probieren, bevor du die Ursache kennst.

</AlertContent>
</Alert>

## Warum das Warten nötig ist {#memory-training-abwarten}

Beim ersten Start misst das Board aus, mit welchen Zeiten und Spannungen deine RAM-Riegel zuverlässig laufen. Dieses <GlossaryTooltip termKey="memory-training">Memory Training</GlossaryTooltip> dauert mit DDR5 oft einige Minuten, mit viel Speicher auch länger. Das Ergebnis wird gespeichert, spätere Starts gehen deshalb schnell.

Schalt in dieser Zeit nicht aus, sonst beginnt die Messung von vorn. Sie wiederholt sich auch, wenn du das Speicherprofil aktivierst, das BIOS aktualisierst oder zurücksetzt. Nach zehn Minuten immer noch schwarz, und die LED für den Speicher leuchtet weiter? Dann geht es [hier weiter](/fehler/startprobleme/kein-bild/). Hört der Neustart nach drei, vier Versuchen nicht auf, ist es eine Bootschleife und kein Training mehr.

## Der erste Blick ins BIOS {#im-bios-pruefen}

1. Steht die richtige CPU da?
2. Stimmt die RAM-Menge?
3. Taucht die SSD auf?
4. Bleibt die CPU-Temperatur stabil, statt immer weiter zu steigen?

Erschrick nicht, wenn die Temperatur dort höher liegt, als du erwartest. Im BIOS laufen die Kerne ohne Stromsparfunktionen, warum das so ist und wo die Grenze liegt, steht in den [BIOS-Grundeinstellungen](/bauen/erster-start/bios-grundeinstellungen/). Dort geht es auch direkt weiter.

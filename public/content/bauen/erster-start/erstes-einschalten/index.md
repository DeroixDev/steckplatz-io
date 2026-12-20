---
title: "Das erste Einschalten"
description: "Checkliste vor dem Knopfdruck und was danach normal ist."
updated: 2026-12-19
related:
  - /bauen/erster-start/bios-grundeinstellungen/
  - /fehler/diagnose/debug-leds-und-pieptoene/
  - /fehler/startprobleme/kein-bild/
---

Der Moment, auf den alles hinauslief. Nimm dir vorher zwei Minuten für die Checkliste, denn die meisten gescheiterten Erststarts liegen an einem vergessenen Stecker.

## Checkliste {#checkliste}

- Der 24-Pin-Stecker rechts am Board ist eingerastet.
- Der CPU-Stecker oben links sitzt.
- Die Grafikkarte hat ihren Strom, alle Buchsen sind belegt.
- Beide RAM-Riegel sind auf beiden Seiten eingeklickt.
- Der CPU-Lüfter hängt an CPU_FAN.
- Der Einschalter steckt auf den richtigen Pins.
- Im Gehäuse liegt keine lose Schraube und kein Kabel berührt einen Lüfter.

<BuildStep id="anschliessen" />

## Was normal ist {#was-normal-ist}

<BuildStep id="einschalten" />

Beim ersten Start wirkt vieles wie ein Fehler, ist aber keiner:

- Die Lüfter drehen kurz voll auf und werden dann leiser.
- Der PC geht nach ein paar Sekunden aus und startet von selbst neu.
- Auf dem Board leuchtet minutenlang eine LED neben der Aufschrift DRAM.
- Eine Meldung verlangt, das BIOS einzurichten, weil eine neue CPU gefunden wurde.
- Am Ende steht da, dass kein Startlaufwerk gefunden wurde. Klar, es ist ja noch kein Betriebssystem drauf.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Sofort ausschalten</AlertTitle>

Bei verbranntem Geruch, Rauch oder Knistern: Schalter am Netzteil auf 0 und Netzkabel ziehen. Nicht noch einmal probieren, bevor du die Ursache kennst.

</AlertContent>
</Alert>

## Memory Training abwarten {#memory-training-abwarten}

Das Board misst beim ersten Start aus, mit welchen Zeiten und Spannungen deine RAM-Riegel zuverlässig laufen. Dieses <GlossaryTooltip termKey="memory-training">Memory Training</GlossaryTooltip> dauert mit DDR5 oft einige Minuten, mit viel Speicher auch länger. Das Ergebnis wird gespeichert, spätere Starts gehen deshalb viel schneller.

Schalt in dieser Zeit nicht aus, sonst beginnt die Messung von vorn. Das Ganze wiederholt sich, wenn du das Speicherprofil aktivierst, das BIOS aktualisierst oder zurücksetzt.

Nach zehn Minuten immer noch schwarz? Dann geht es [hier weiter](/fehler/startprobleme/kein-bild/).

## Im BIOS kurz prüfen {#im-bios-pruefen}

1. Steht die richtige CPU da?
2. Stimmt die RAM-Menge?
3. Taucht die SSD auf?
4. Bleibt die CPU-Temperatur stabil, meist zwischen 30 und 55 Grad?

Passt alles, machst du mit den [BIOS-Grundeinstellungen](/bauen/erster-start/bios-grundeinstellungen/) weiter.

---
title: "Das erste Einschalten"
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

Der Moment, auf den alles hinauslief. Nimm dir vorher zwei Minuten für die Checkliste, denn die meisten gescheiterten Erststarts liegen an einem vergessenen Stecker.

<Facts items={[
["Dauer", "5 Minuten", "beim ersten Mal bis 10"],
["Vorher", "Checkliste", "zwei Minuten Kontrolle"],
["Normal", "Minutenlang kein Bild", "Speicher wird ausgemessen"],
["Sofort aus bei", "Geruch, Rauch, Knistern", "Schalter am Netzteil"]
]} />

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

<Timeline title="Die ersten Minuten, wenn alles stimmt" items={[
["Sekunde 0", "Druck auf den Taster", "Lüfter laufen an, oft kurz mit voller Drehzahl. Beleuchtung geht an."],
["Sekunde 1 bis 5", "Selbsttest", "Die Debug-LEDs wechseln durch: CPU, Speicher, Grafik, Laufwerk."],
["Bis Minute 3", "Speicher wird ausgemessen", "Schwarzes Bild, die LED für den Speicher leuchtet. Der PC startet dabei manchmal von selbst neu."],
["Danach", "Erstes Bild", "Logo des Boardherstellers, dann das BIOS oder die Meldung, dass kein Betriebssystem gefunden wurde."],
["Zum Schluss", "Kurzer Blick ins BIOS", "CPU, Speichermenge, SSD und Temperatur prüfen. Dann geht es an die Einstellungen."]
]} />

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

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Der PC geht an und sofort wieder aus, mehrmals hintereinander.", "Ein bis drei solcher Versuche sind beim allerersten Start normal. Hört es nicht auf, hilft der Artikel zur Bootschleife."],
["Es riecht leicht nach neuer Elektronik.", "Ein schwacher Geruch nach warmem Kunststoff in den ersten Stunden ist üblich. Stechender, verbrannter Geruch ist es nicht: sofort ausschalten."],
["Die Lüfter der Grafikkarte drehen nicht.", "Viele Karten lassen sie im Leerlauf stehen. Sie laufen an, sobald die Karte warm wird."],
["Soll ich das Seitenteil für den ersten Start offen lassen?", "Ja. So siehst du die LEDs und alle Lüfter und kannst sofort eingreifen."]
]} />

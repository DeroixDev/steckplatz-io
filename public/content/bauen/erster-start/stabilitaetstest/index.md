---
title: "Stabilität und Temperaturen testen"
description: "Last erzeugen, Werte lesen, Probleme früh finden."
updated: 2026-12-20
related:
  - /fehler/leistung-und-temperatur/pc-zu-heiss/
  - /fehler/abstuerze/absturz-unter-last/
  - /fehler/diagnose/diagnose-tools/
---

Ein PC, der am Desktop läuft, ist noch nicht stabil. Fehler zeigen sich unter Last, und zwar lieber heute in einem Test als in drei Wochen mitten im Spiel. Plan dafür einen Abend ein, das meiste läuft von allein.

## Welche Tests sinnvoll sind {#welche-tests-sinnvoll-sind}

| Teil | Programm | Dauer | Zeigt |
| --- | --- | --- | --- |
| RAM | MemTest86 vom USB-Stick | 1 Durchlauf, 1 bis 3 Stunden | Speicherfehler, falsches Profil |
| CPU | Cinebench 2024, 10 Minuten Schleife | 10 Min. | Kühlung, grobe Instabilität |
| CPU, gründlich | OCCT oder Prime95 | 30 bis 60 Min. | Auch seltene Rechenfehler |
| Grafikkarte | 3DMark Steel Nomad, Schleife | 20 Min. | Abstürze, Bildfehler |
| Alles zusammen | Ein anspruchsvolles Spiel | 1 bis 2 Stunden | Das echte Leben |

Fang mit dem RAM an. Fehler dort können Windows bei der Installation beschädigen und sehen später wie alles Mögliche aus.

<Figure scene="chart" alt="Messwerte auf einem Monitor" />

## Werte beobachten {#werte-beobachten}

Lass nebenher HWiNFO laufen, nur mit den Sensoren. Diese Zeilen zählen:

- **CPU Package oder Tctl/Tdie:** Temperatur der CPU
- **GPU Temperature und Hot Spot:** Chip und heißeste Stelle
- **Effective Clock:** tatsächlicher Takt, verrät Drosselung
- **CPU Package Power, GPU Power:** Leistungsaufnahme
- **WHEA Errors:** muss auf null bleiben

<Bars title="Temperaturen unter Dauerlast, grob eingeordnet" unit=" °C" max={100} rows={[["CPU im Spiel, normal", 75], ["CPU im Stresstest, normal", 90, "AM5 regelt planmäßig bis 95 °C"], ["Grafikkarte, normal", 75], ["Grafikkarte, Hot Spot", 90, "10 bis 20 Grad über dem Chip sind üblich"], ["SSD, Grenze", 80]]} note="Maßgeblich ist das Datenblatt deines Modells." />

## Ergebnisse einordnen {#ergebnisse-einordnen}

<Decide question="Was ist passiert?" options={[
["Alles durchgelaufen", "Fertig", "Notier dir Temperaturen und Punkte. Sie sind später dein Vergleichswert, wenn sich etwas langsam anfühlt."],
["RAM-Fehler", "Profil eine Stufe senken", "Schon ein einziger Fehler ist zu viel. Teste ohne XMP oder EXPO. Bleibt er, ist ein Riegel defekt.", "/fehler/startprobleme/ram-nicht-vollstaendig/#riegel-einzeln-testen", "Riegel einzeln testen"],
["PC geht schlagartig aus", "Strom oder Temperatur", "Kein Bluescreen, einfach aus: Das Netzteil oder der Hitzeschutz hat abgeschaltet.", "/fehler/abstuerze/absturz-unter-last/", "Abstürze unter Last"],
["Bluescreen", "Stoppcode notieren", "Er grenzt die Ursache ein.", "/fehler/abstuerze/bluescreen/", "Bluescreen verstehen"],
["Temperatur am Anschlag", "Kühler prüfen", "Besonders, wenn der Wert in Sekunden hochschießt.", "/fehler/leistung-und-temperatur/pc-zu-heiss/", "PC wird zu heiß"]
]} />

Vergleich dein Ergebnis in Cinebench oder 3DMark mit anderen PCs gleicher Ausstattung. Liegst du mehr als zehn Prozent darunter, stimmt etwas nicht: [Weniger Leistung als erwartet](/fehler/leistung-und-temperatur/weniger-leistung-als-erwartet/). Weitere Programme listet [Diagnose-Tools](/fehler/diagnose/diagnose-tools/).

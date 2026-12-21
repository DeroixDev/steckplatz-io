---
title: "Stabilität und Temperaturen testen"
description: "Last erzeugen, Werte lesen, Probleme früh finden."
updated: 2026-12-21
related:
  - /fehler/leistung-und-temperatur/pc-zu-heiss/
  - /fehler/abstuerze/absturz-unter-last/
  - /fehler/diagnose/diagnose-tools/
sources:
  - title: "PassMark: MemTest86, Laufzeit und Zahl der Durchgänge"
    url: "https://memtest86.com/tech_execution-time.html"
---

Ein PC, der am Desktop läuft, ist noch nicht stabil. Fehler zeigen sich unter Last, und zwar lieber heute in einem Test als in drei Wochen mitten im Spiel. Plan dafür einen Abend ein, das meiste läuft von allein.

<Facts items={[
["Dauer", "Ein Abend", "das meiste läuft von allein"],
["Kosten", "Keine", "alle Programme sind frei"],
["Wichtigster Test", "Arbeitsspeicher", "zuerst und am längsten"],
["Bestanden, wenn", "Null Fehler", "ein einziger ist einer zu viel"]
]} />

## Welche Tests sinnvoll sind {#welche-tests-sinnvoll-sind}

| Teil | Programm | Dauer | Zeigt |
| --- | --- | --- | --- |
| RAM | MemTest86 vom USB-Stick | 4 Durchgänge ab Werk, etwa 2 Stunden | Speicherfehler, falsches Profil |
| CPU | Cinebench 2024, 10 Minuten Schleife | 10 Min. | Kühlung, grobe Instabilität |
| CPU, gründlich | OCCT oder Prime95 | 30 bis 60 Min. | Auch seltene Rechenfehler |
| Grafikkarte | 3DMark Steel Nomad, Schleife | 20 Min. | Abstürze, Bildfehler |
| Alles zusammen | Ein anspruchsvolles Spiel | 1 bis 2 Stunden | Das echte Leben |

Fang mit dem RAM an. Fehler dort können Windows bei der Installation beschädigen und sehen später wie alles Mögliche aus.

<Figure scene="chart" alt="Messwerte auf einem Monitor" />

<Timeline title="Ein Testabend" note="Die Zeiten sind Mindestwerte. Wer übertaktet, testet länger." items={[
["Start", "Sensoren öffnen", "HWiNFO im Sensormodus starten und laufen lassen. Raumtemperatur merken."],
["1 bis 2 Stunden", "Arbeitsspeicher", "Speichertest über alle Riegel. Du kannst währenddessen etwas anderes tun, aber nicht am PC."],
["20 Minuten", "Prozessor", "Volllast auf allen Kernen. Temperatur und Takt beobachten."],
["20 Minuten", "Grafikkarte", "Fordernder Benchmark in Schleife. Auf Bildfehler und Temperatur achten."],
["30 Minuten", "Alles zusammen", "Ein aufwendiges Spiel. Erst jetzt heizen CPU und Karte gemeinsam das Gehäuse auf."],
["Zum Schluss", "Werte notieren", "Höchsttemperaturen und Benchmarkergebnis aufschreiben. Sie sind dein Vergleich für später."]
]} />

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

<Example title="Stabil in jedem Test, nur nicht in einem Spiel">

Ein Rechner besteht jeden Benchmark. In einem bestimmten Spiel stürzt er nach einer halben Stunde ab, jedes Mal ohne Fehlermeldung.

Ein langer Speichertest fand nach vierzig Minuten einen einzelnen Fehler. Das Speicherprofil war für das Board knapp zu scharf. Eine Stufe weniger Takt, und das Spiel lief. Kurze Tests finden grobe Fehler, seltene zeigen sich nur über die Zeit.

</Example>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Sind solche Tests schädlich?", "Nein. Sie erzeugen Last, für die die Teile gebaut sind. Die Schutzmechanismen greifen, bevor etwas zu heiß wird."],
["Meine CPU erreicht im Test über 90 Grad. Ist das ein Fehler?", "Bei Volllast auf allen Kernen ist das bei vielen aktuellen Modellen normal. Wichtig ist, dass der Takt dabei nicht einbricht und die Werte im Spiel deutlich niedriger liegen."],
["Wie oft sollte ich testen?", "Nach dem Bau, nach jedem BIOS-Update mit neuen Speichereinstellungen und nach jedem Hardwaretausch. Sonst nur bei Problemen."],
["Der Test bricht mit einem Fehler ab. Was jetzt?", "Zuerst das Speicherprofil ausschalten und wiederholen. Ist der Fehler weg, lag es am Profil. Bleibt er, Riegel einzeln testen."]
]} />

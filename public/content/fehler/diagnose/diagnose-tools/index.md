---
title: "Diagnose-Tools"
published: 2026-12-20
description: "Bewährte Programme für RAM, SSD, Temperatur und Last."
updated: 2026-12-21
related:
  - /bauen/erster-start/stabilitaetstest/
  - /fehler/diagnose/protokolle-auswerten/
  - /fehler/diagnose/systematisch-vorgehen/
sources:
  - title: "PassMark: MemTest86, Laufzeit und Zahl der Durchgänge"
    url: "https://memtest86.com/tech_execution-time.html"
---

Acht kostenlose Programme decken fast alles ab, was du bei der Fehlersuche messen musst. Lade sie direkt beim Entwickler, nicht über Sammelportale und nicht über die Anzeigen ganz oben in den Suchergebnissen. Diagnoseprogramme werden gern gefälscht, und nachgebaute Seiten liefern Schadsoftware mit. Wo es eine tragbare Version gibt, nimm sie: Dann wird nichts installiert.

| Programm | Wofür |
| --- | --- |
| HWiNFO | Temperaturen, Takt, Verbrauch, Drehzahlen |
| CPU-Z, GPU-Z | Was ist verbaut, und wie ist es angebunden? |
| MemTest86, Memtest86+ | Arbeitsspeicher testen, ohne Windows |
| CrystalDiskInfo | Zustand von SSD und Festplatte |
| CrystalDiskMark | Tempo des Laufwerks |
| OCCT | Gezielte Last für Prozessor, Grafikkarte, Speicher und Netzteil |
| CapFrameX | Bildzeiten in Spielen |
| DDU | Grafiktreiber restlos entfernen |

Dauerhaft laufen muss keins davon. Ein Überwachungsprogramm im Hintergrund kann selbst Ruckler verursachen.

## Werte auslesen {#werte-auslesen}

<Flow title="HWiNFO in einer Minute" steps={[
["Sensors-only anhaken und starten", "Den Rest brauchst du selten."],
["PC fünf Minuten in Ruhe lassen", "Das sind deine Leerlaufwerte."],
["Uhr-Symbol unten drücken", "Setzt Minimum und Maximum zurück."],
["Spiel oder Test starten", "Danach nur die Spalte Maximum ansehen."],
["Aufzeichnen", "Das Symbol mit dem Plus schreibt alles in eine Tabelle. Bei Abstürzen zeigt die letzte Zeile die Werte kurz vor dem Ende."]
]} />

Für die Temperatur des Prozessors zählt bei AMD der Wert Tctl/Tdie, bei Intel CPU Package. Die einzelnen Kernwerte liegen etwas darunter. Zeigt ein Sensor einen unmöglichen Wert, etwa 120 Grad oder minus 50, der sich nie ändert, ist er nicht angeschlossen oder falsch gedeutet. Ignorier ihn.

## RAM testen {#ram-testen}

Nimm **MemTest86** oder **Memtest86+**. Beide starten vom USB-Stick, noch vor Windows, und prüfen den Speicher gründlicher als der Test, den Windows mitbringt. Ab Werk macht MemTest86 vier Durchgänge. PassMark nennt als Beispiel etwa 15 Minuten je Durchgang, die Zeit hängt aber stark von Prozessor, Speichertempo und Menge ab. Bei viel Speicher und einem langsamen Prozessor läuft er eine Nacht.

Ein Durchgang findet Fehler, die immer auftreten. Bei gelegentlichen Abstürzen lass ihn länger laufen, denn gelegentliche Fehler zeigen sich oft erst spät. **Null Fehler** ist das einzige gute Ergebnis. Taucht einer auf, teste ohne Speicherprofil und danach jeden Riegel einzeln, wie unter [Riegel einzeln testen](/fehler/startprobleme/ram-nicht-vollstaendig/#riegel-einzeln-testen) beschrieben.

## SSD prüfen {#ssd-pruefen}

CrystalDiskInfo liest die SMART-Werte, die jedes Laufwerk über sich selbst führt. Darauf kommt es an:

| Wert | In Ordnung | Bedenklich |
| --- | --- | --- |
| Gesamtzustand | Gut | Vorsicht oder Schlecht |
| Medien- und Datenintegritätsfehler | 0 | jeder andere Wert |
| Temperatur | unter 70 °C | dauerhaft über 80 °C |
| Schwebende Sektoren (Festplatte) | 0 | jeder andere Wert |

<Alert variant="error">
<AlertContent>
<AlertTitle>Schlechte Werte? Zuerst sichern</AlertTitle>

Keine weiteren Tests, keine Reparaturprogramme. Jeder Zugriff kann der letzte sein. Weiter mit [Daten retten](/fehler/reparatur/daten-retten/).

</AlertContent>
</Alert>

## Last erzeugen {#last-erzeugen}

Welcher Test der richtige ist, hängt davon ab, was du wissen willst:

- **Reicht die Kühlung?** Cinebench, zehn Minuten. Näher am Alltag als Prime95. Die Temperatur sollte nach einigen Minuten stehen bleiben.
- **Ist die Grafikkarte stabil?** 3DMark oder Unigine Superposition, 20 Minuten in Schleife. Auf Bildfehler achten, nicht nur auf Abstürze.
- **Schafft es das Netzteil?** OCCT, Test Power. Er belastet Prozessor und Grafikkarte gleichzeitig, härter als jedes Spiel.
- **Warum ruckelt es?** Da helfen Lasttests nicht. CapFrameX im Spiel zeigt die Bildzeiten, siehe [Ruckler trotz hoher FPS](/fehler/leistung-und-temperatur/ruckler/).

Wie du die Ergebnisse einordnest, steht unter [Stabilität und Temperaturen testen](/bauen/erster-start/stabilitaetstest/).

<Checklist id="toolstick" title="USB-Stick für den Notfall" items={["MemTest86, startfähig", "Windows-Installationsstick", "LAN- und WLAN-Treiber deines Boards", "Aktuelles BIOS", "HWiNFO und CrystalDiskInfo als tragbare Version"]} />

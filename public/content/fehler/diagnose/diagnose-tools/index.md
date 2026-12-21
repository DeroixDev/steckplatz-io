---
title: "Diagnose-Tools"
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

Acht kostenlose Programme decken praktisch alles ab. Lade sie direkt beim Hersteller und nicht über Downloadportale, dort hängt oft Werbung dran.

| Programm | Wofür |
| --- | --- |
| HWiNFO | Temperaturen, Takt, Verbrauch, Drehzahlen |
| CPU-Z, GPU-Z | Was ist verbaut, und wie ist es angebunden? |
| MemTest86, Memtest86+ | RAM testen, ohne Windows |
| CrystalDiskInfo | Zustand von SSD und Festplatte |
| CrystalDiskMark | Tempo des Laufwerks |
| OCCT | Gezielte Last für CPU, GPU, RAM und Netzteil |
| CapFrameX | Bildzeiten in Spielen |
| DDU | Grafiktreiber restlos entfernen |

## Werte auslesen {#werte-auslesen}

<Flow title="HWiNFO in einer Minute" steps={[
["'Sensors-only' anhaken und starten", "Den Rest brauchst du selten."],
["PC fünf Minuten in Ruhe lassen", "Das sind deine Leerlaufwerte."],
["Uhr-Symbol unten drücken", "Setzt Minimum und Maximum zurück."],
["Spiel oder Test starten", "Danach nur die Spalte 'Maximum' ansehen."],
["Aufzeichnen", "Das Symbol mit dem Plus schreibt alles in eine Tabelle, ideal bei Abstürzen."]
]} />

<Matrix title="Welches Programm bei welchem Problem" corner="Problem" cols={["HWiNFO", "MemTest", "DiskInfo", "OCCT"]} rows={[
["PC wird heiß oder laut", "ja", "", "", "ja"],
["Abstürze mit wechselnden Meldungen", "ja", "ja", "", "ja"],
["Einfrieren, Hänger beim Laden", "", "", "ja", ""],
["Absturz nur unter Last", "ja", "", "", "ja"],
["Bildfehler", "ja", "", "", "ja"],
["Dateien beschädigt, Windows startet nicht", "", "ja", "ja", ""]
]} note="Ein Haken heißt: Damit fängst du an." />

## RAM testen {#ram-testen}

Der Windows-eigene Test übersieht viel. Nimm **MemTest86** oder **Memtest86+**. Beide starten vom USB-Stick, noch vor Windows. Ab Werk macht MemTest86 vier Durchgänge. Das dauert je nach Prozessor und Menge etwa zwei Stunden, bei viel RAM und langsamer CPU auch eine Nacht. Ein Durchgang findet Fehler, die immer auftreten. Gelegentliche Fehler zeigen sich oft erst bei längeren Läufen.

Die Auswertung ist einfach: **Null Fehler** ist das einzige gute Ergebnis. Taucht einer auf, teste ohne Speicherprofil und danach jeden Riegel einzeln, wie unter [RAM wird nicht vollständig erkannt](/fehler/startprobleme/ram-nicht-vollstaendig/) beschrieben.

<Example title="Der Test, der zu kurz war">

Ein Rechner mit gelegentlichen Bluescreens besteht den Speichertest von Windows ohne Befund. Der RAM gilt als unschuldig, zwei Wochen lang werden Treiber gewechselt.

Ein Durchlauf mit einem gründlicheren Programm vom USB-Stick zeigt nach fünfzig Minuten drei Fehler. Kurze Tests finden nur grobe Defekte. Für eine verlässliche Aussage braucht der Speichertest mindestens einen vollen Durchgang, bei 32 GB also eine bis zwei Stunden.

</Example>

## SSD prüfen {#ssd-pruefen}

CrystalDiskInfo liest die SMART-Werte. Darauf kommt es an:

| Wert | In Ordnung | Bedenklich |
| --- | --- | --- |
| Gesamtzustand | Gut, 100 bis 80 % | Vorsicht oder unter 20 % |
| Medien- und Datenintegritätsfehler | 0 | jeder andere Wert |
| Temperatur | unter 70 °C | dauerhaft über 80 °C |
| Schwebende Sektoren (HDD) | 0 | jeder andere Wert |

<Alert variant="error">
<AlertContent>
<AlertTitle>Schlechte Werte? Zuerst sichern</AlertTitle>

Keine weiteren Tests, keine Reparaturprogramme. Jeder Zugriff kann der letzte sein. Weiter mit [Daten retten](/fehler/reparatur/daten-retten/).

</AlertContent>
</Alert>

## Last erzeugen {#last-erzeugen}

<Decide question="Was willst du herausfinden?" options={[
["Reicht die Kühlung?", "Cinebench, 10 Minuten", "Näher am echten Leben als Prime95. Die Temperatur sollte nach einigen Minuten stehen bleiben."],
["Ist die Grafikkarte stabil?", "3DMark oder Unigine Superposition", "20 Minuten in Schleife. Auf Bildfehler achten, nicht nur auf Abstürze."],
["Schafft es das Netzteil?", "OCCT, Test 'Power'", "Belastet CPU und Grafikkarte gleichzeitig. Härter als jedes Spiel, nach 15 Minuten weißt du Bescheid."],
["Warum ruckelt es?", "CapFrameX im Spiel", "Lasttests helfen hier nicht.", "/fehler/leistung-und-temperatur/ruckler/", "Ruckler trotz hoher FPS"]
]} />

<Checklist id="toolstick" title="USB-Stick für den Notfall" items={["MemTest86, startfähig", "Windows-Installationsstick", "LAN- und WLAN-Treiber deines Boards", "Aktuelles BIOS", "HWiNFO und CrystalDiskInfo als portable Version"]} />

Wie du die Ergebnisse einordnest, steht unter [Stabilität und Temperaturen testen](/bauen/erster-start/stabilitaetstest/).

## Sicher herunterladen {#sicher-herunterladen}

Diagnoseprogramme sind ein beliebtes Ziel für Fälschungen. In Suchergebnissen stehen oben oft bezahlte Anzeigen, die auf nachgebaute Seiten mit Schadsoftware führen.

<Checklist id="tools-sicher" title="So landest du beim Original" items={[
"Adresse von Hand eingeben oder aus einem Fachartikel übernehmen, nicht aus einer Anzeige",
"Auf der Seite des Entwicklers laden, nicht bei Sammelportalen",
"Tragbare Version wählen, wenn es eine gibt: nichts wird installiert",
"Bei der Installation jedes Häkchen für Zusatzsoftware entfernen",
"Datei vor dem Start mit dem Virenscanner prüfen"
]} />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Brauche ich diese Programme dauerhaft?", "Nein. Sie laufen nur bei Bedarf. Ein Überwachungsprogramm im Hintergrund kann selbst Ruckler verursachen."],
["Die Sensoren zeigen einen absurden Wert, etwa 120 Grad oder minus 50.", "Das ist ein nicht angeschlossener oder falsch gedeuteter Sensor. Ignorier Werte, die sich nie ändern oder unmöglich sind."],
["Welche Temperatur ist die richtige für die CPU?", "Bei AMD der Wert Tctl/Tdie, bei Intel CPU Package. Die einzelnen Kernwerte liegen etwas darunter."],
["Kostet die Vollversion etwas?", "Für den privaten Gebrauch reichen die freien Ausgaben aller hier genannten Programme."]
]} />

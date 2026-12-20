---
title: "Protokolle auswerten"
description: "Ereignisanzeige, WHEA-Fehler und Absturzabbilder lesen."
updated: 2026-12-20
related:
  - /fehler/abstuerze/bluescreen/
  - /fehler/abstuerze/absturz-unter-last/
  - /fehler/diagnose/systematisch-vorgehen/
sources:
  - title: "Microsoft: Bug Check 0x124, WHEA_UNCORRECTABLE_ERROR"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0x124---whea-uncorrectable-error"
---

Windows schreibt ständig mit. Das meiste davon ist belanglos, aber rund um einen Absturz stehen oft genau die zwei Zeilen, die du brauchst.

<Facts items={[
["Bester Einstieg", "Zuverlässigkeitsverlauf", "ein Kalender der Fehler"],
["Für Details", "Ereignisanzeige", "gefiltert nach Kritisch und Fehler"],
["Für Bluescreens", "Minidump", "nennt oft den Treiber"],
["Dauer", "10 Minuten", "wenn du weißt, wo"]
]} />

## Ereignisanzeige {#ereignisanzeige}

<Flow steps={[
["Öffnen", "Rechtsklick auf Start, Ereignisanzeige."],
["Windows-Protokolle, System", "Anwendungsabstürze stehen unter 'Anwendung'."],
["Filtern", "Rechts 'Aktuelles Protokoll filtern', nur 'Kritisch' und 'Fehler'."],
["Zur Uhrzeit des Absturzes blättern", "Nur die zwei Minuten davor zählen."]
]} />

| Quelle und Nummer | Bedeutet | Nächster Schritt |
| --- | --- | --- |
| Kernel-Power 41 | PC ging aus, ohne heruntergefahren zu werden | Sagt nur **dass**, nicht warum |
| WHEA-Logger 17, 18, 19 | Hardware hat einen Fehler gemeldet | Siehe unten |
| Display 4101 | Grafiktreiber hing und wurde neu gestartet | Treiber, Übertaktung |
| disk 7, 51, 153 | Lesefehler oder Zeitüberschreitung | Kabel, SMART-Werte, Daten sichern |
| Service Control Manager | Dienst startete nicht | Meist unwichtig |

Kernel-Power 41 ist die Zeile, die alle finden und die nichts verrät. Sie entsteht bei jedem Stromausfall.

<Alert variant="info">
<AlertContent>
<AlertTitle>Rote Einträge sind normal</AlertTitle>

Jeder gesunde PC hat dutzende Fehler im Protokoll. Interessant ist nur, was immer zur gleichen Zeit wie dein Problem auftaucht.

</AlertContent>
</Alert>

Übersichtlicher ist der **Zuverlässigkeitsverlauf**. Such ihn über das Startmenü. Er zeigt Abstürze, Updates und Installationen auf einer Zeitachse, und oft springt der Zusammenhang sofort ins Auge.

<Path title="Ereignisanzeige auf das Wichtige filtern" steps={["Rechtsklick auf Start", "Ereignisanzeige", "Windows-Protokolle", "System", "Aktuelles Protokoll filtern"]} value="Kritisch und Fehler ankreuzen" note="Sortier nach Datum und sieh dir nur die Minuten rund um den Absturz an." />

<Path title="Zuverlässigkeitsverlauf öffnen" steps={["Start", "„Zuverlässigkeit“ tippen", "Zuverlässigkeitsverlauf anzeigen"]} note="Jede Spalte ist ein Tag. Rote Kreise sind Abstürze, ein Klick zeigt Programm und Uhrzeit." />

## WHEA-Meldungen {#whea-meldungen}

<GlossaryTooltip termKey="whea">WHEA</GlossaryTooltip> ist der Meldeweg der Hardware. Kommen hier Einträge, ist es fast nie ein Programm:

| Text enthält | Verdacht |
| --- | --- |
| Cache Hierarchy Error | CPU-Spannung, Curve Optimizer, PBO |
| Bus/Interconnect Error | CPU oder Speichercontroller, RAM-Takt |
| PCI Express Root Port | Grafikkarte, SSD oder Riser-Kabel |
| Memory Controller | RAM, Speicherprofil |

Setz bei WHEA-Fehlern zuerst alles auf Werkseinstellung zurück. Verschwinden sie, war es deine Einstellung.

<Example title="Jeden Dienstag um halb elf">

Ein PC friert etwa einmal pro Woche kurz ein. Im Zuverlässigkeitsverlauf stehen die roten Kreise auffällig regelmäßig: immer dienstags, immer am späten Vormittag.

Zu dieser Zeit lief eine automatische Sicherung auf eine alte Festplatte mit beginnenden Lesefehlern. Die Ereignisanzeige zeigte zur selben Minute Warnungen des Laufwerks. Ohne den Kalender wäre das Muster nie aufgefallen.

</Example>

## Minidumps lesen {#minidumps-lesen}

Nach einem Bluescreen liegt unter `C:\Windows\Minidump` eine kleine Datei. Mit **WinDbg** aus dem Microsoft Store liest du sie aus:

```text
1. WinDbg starten, Datei öffnen
2. In die Befehlszeile:   !analyze -v
3. Suchen nach:           MODULE_NAME und IMAGE_NAME
```

Steht dort `nvlddmkm.sys` oder `amdkmdag.sys`, war der Grafiktreiber beteiligt. Bei `ntoskrnl.exe` hat es nur den Windows-Kern erwischt, die Ursache liegt woanders, oft beim RAM. Ein einzelner Dump beweist wenig. Zeigen drei auf denselben Treiber, hast du ihn. Nennen drei jeweils etwas anderes, teste den Speicher.

<Checklist id="protokolle" title="Auswertung" items={["Uhrzeit des Absturzes notiert", "Fehler kurz davor gefunden", "WHEA-Einträge geprüft", "Mindestens drei Dumps verglichen", "Ordner Minidump gesichert, bevor aufgeräumt wird"]} />

Was die Stoppcodes bedeuten, steht unter [Bluescreen verstehen](/fehler/abstuerze/bluescreen/). Programme zum gezielten Testen findest du bei den [Diagnose-Tools](/fehler/diagnose/diagnose-tools/).

<Myths items={[
["Viele rote Einträge bedeuten einen kranken PC", "falsch", "Auch ein gesunder Rechner sammelt täglich Fehler und Warnungen. Wichtig sind nur Einträge im zeitlichen Umfeld deines Problems."],
["Kernel-Power 41 heißt, das Netzteil ist defekt", "falsch", "Der Eintrag sagt nur, dass Windows nicht sauber beendet wurde. Das trifft auf jeden Absturz und jeden Stromausfall zu."],
["Der Minidump nennt immer den Schuldigen", "teils", "Er nennt den Treiber, der beim Absturz gerade aktiv war. Bei defektem RAM steht dort jedes Mal etwas anderes."],
["Ohne Bluescreen gibt es keine Spuren", "falsch", "WHEA-Einträge und Warnungen von Laufwerken entstehen auch bei Abstürzen ohne blauen Bildschirm."]
]} />

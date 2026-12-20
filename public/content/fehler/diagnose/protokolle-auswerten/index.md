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

## WHEA-Meldungen {#whea-meldungen}

<GlossaryTooltip termKey="whea">WHEA</GlossaryTooltip> ist der Meldeweg der Hardware. Kommen hier Einträge, ist es fast nie ein Programm:

| Text enthält | Verdacht |
| --- | --- |
| Cache Hierarchy Error | CPU-Spannung, Curve Optimizer, PBO |
| Bus/Interconnect Error | CPU oder Speichercontroller, RAM-Takt |
| PCI Express Root Port | Grafikkarte, SSD oder Riser-Kabel |
| Memory Controller | RAM, Speicherprofil |

Setz bei WHEA-Fehlern zuerst alles auf Werkseinstellung zurück. Verschwinden sie, war es deine Einstellung.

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

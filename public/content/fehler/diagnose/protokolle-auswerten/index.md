---
title: "Protokolle auswerten"
published: 2026-12-20
description: "Ereignisanzeige, WHEA-Fehler und Absturzabbilder lesen."
updated: 2026-12-21
related:
  - /fehler/abstuerze/bluescreen/
  - /fehler/abstuerze/absturz-unter-last/
  - /fehler/diagnose/systematisch-vorgehen/
sources:
  - title: "Microsoft: Bug Check 0x124, WHEA_UNCORRECTABLE_ERROR"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0x124---whea-uncorrectable-error"
  - title: "Microsoft: Ereignis 41, Neustart ohne sauberes Herunterfahren"
    url: "https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/event-id-41-restart"
  - title: "Microsoft: Absturzabbilder im Kernelmodus mit WinDbg analysieren"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/analyzing-a-kernel-mode-dump-file-with-windbg"
  - title: "Microsoft: Liste der Stoppcodes mit Nummern"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-code-reference2"
---

Fang nicht mit der Ereignisanzeige an, sondern mit dem Zuverlässigkeitsverlauf. Tipp „Zuverlässigkeit“ ins Startmenü und öffne „Zuverlässigkeitsverlauf anzeigen“. Jede Spalte ist ein Tag, rote Kreise sind Abstürze, blaue Symbole Updates und Installationen. Weil alles auf einer Zeitachse steht, springt der Zusammenhang oft sofort ins Auge: Die Abstürze beginnen am Tag nach einem Treiberupdate, oder sie kommen immer an denselben Wochentagen.

<Path title="Zuverlässigkeitsverlauf öffnen" steps={["Start", "„Zuverlässigkeit“ tippen", "Zuverlässigkeitsverlauf anzeigen"]} note="Ein Klick auf einen Tag listet unten die Ereignisse mit Uhrzeit. „Technische Details anzeigen“ nennt bei Abstürzen auch den Code." />

<Example title="Jeden Dienstag um halb elf">

Ein PC friert etwa einmal pro Woche kurz ein. Im Zuverlässigkeitsverlauf stehen die roten Kreise auffällig regelmäßig: immer dienstags, immer am späten Vormittag.

Zu dieser Zeit lief eine automatische Sicherung auf eine alte Festplatte mit beginnenden Lesefehlern. Die Ereignisanzeige zeigte zur selben Minute Warnungen des Laufwerks. Ohne den Kalender wäre das Muster nie aufgefallen.

</Example>

Hast du die Uhrzeit, holst du dir in der Ereignisanzeige die Details.

## Ereignisanzeige {#ereignisanzeige}

<Path title="Auf das Wichtige filtern" steps={["Rechtsklick auf Start", "Ereignisanzeige", "Windows-Protokolle", "System", "Aktuelles Protokoll filtern"]} value="Kritisch und Fehler ankreuzen" note="Abstürze von Programmen stehen unter Windows-Protokolle, Anwendung." />

Blättere dann zur Uhrzeit des Absturzes. Nur die Minuten davor zählen. Jeder gesunde PC hat dutzende rote Einträge im Protokoll, und fast alle sind belanglos. Interessant ist nur, was immer zur gleichen Zeit wie dein Problem auftaucht.

| Quelle und Nummer | Bedeutet | Nächster Schritt |
| --- | --- | --- |
| Kernel-Power 41 | Windows wurde nicht sauber beendet | Details lesen, siehe unten |
| EventLog 6008 | Das vorherige Herunterfahren war unerwartet | Bestätigt nur den Abbruch |
| WHEA-Logger 17, 18, 19 | Die Hardware hat einen Fehler gemeldet | [WHEA-Meldungen](#whea-meldungen) |
| Display 4101 | Grafiktreiber hing und wurde neu gestartet | Treiber, Übertaktung der Karte |
| disk 7, 51, 153 | Lesefehler oder Zeitüberschreitung beim Laufwerk | Kabel, SMART-Werte, Daten sichern |
| Service Control Manager | Ein Dienst startete nicht | Meist unwichtig |

### Kernel-Power 41 richtig lesen {#kernel-power-41}

Diese Zeile finden alle, und für sich verrät sie nichts. Sie steht nach jedem Absturz, jedem Stromausfall und jedem Druck auf den Einschalter. Die Hinweise stecken auf dem Reiter Details des Eintrags:

- **BugcheckCode ist 0.** Es gab keinen Bluescreen. Der PC hat vermutlich einfach den Strom verloren, oder Windows kam nicht mehr dazu, einen Code zu schreiben. Das spricht für Netzteil, Steckdose oder einen harten Hänger.
- **BugcheckCode ist eine andere Zahl.** Es gab einen Stoppcode. Er steht dort dezimal. Der Taschenrechner von Windows rechnet ihn in der Ansicht für Programmierer in eine Hexzahl um: Aus 278 wird 116, also 0x116, VIDEO_TDR_FAILURE. Aus 292 wird 124, WHEA_UNCORRECTABLE_ERROR.
- **PowerButtonTimestamp ist nicht 0.** Jemand hat den Einschalter gedrückt gehalten. Das Problem war ein Hänger, und der Neustart kam von Hand.

Was die Stoppcodes bedeuten, steht unter [Bluescreen verstehen](/fehler/abstuerze/bluescreen/#haeufige-codes).

## WHEA-Meldungen {#whea-meldungen}

<GlossaryTooltip termKey="whea">WHEA</GlossaryTooltip> ist der Meldeweg der Hardware. Kommen hier Einträge, ist es fast nie ein Programm. Microsoft nennt als typische Ursachen Hitze, defekte Teile, Speicher und einen Prozessor, der zu versagen beginnt, und rät zuerst, Übertaktung abzuschalten. Der Text des Eintrags zeigt die Richtung:

| Text enthält | Verdacht |
| --- | --- |
| Cache Hierarchy Error | Prozessor: Spannung, Curve Optimizer, PBO |
| Bus/Interconnect Error | Prozessor oder Speichercontroller, Speichertakt |
| PCI Express Root Port | Grafikkarte, SSD oder Riser-Kabel |
| Memory Controller | Speicher, Speicherprofil |

Setz bei WHEA-Fehlern zuerst alles auf Werkseinstellung zurück. Verschwinden sie, war es deine Einstellung, und du kannst sie in kleineren Schritten wieder setzen. Bleiben sie bei Werkseinstellung, geht die Suche bei der Hardware weiter: [Minimalsystem aufbauen](/fehler/diagnose/minimalsystem/).

## Minidumps lesen {#minidumps-lesen}

Nach einem Bluescreen legt Windows unter `C:\Windows\Minidump` eine kleine Datei ab. Sie hält fest, was im Moment des Absturzes lief. Lesen kannst du sie mit **WinDbg** aus dem Microsoft Store:

```text
1. WinDbg starten, Datei öffnen, Crash Dump öffnen (Strg + D)
2. In die Befehlszeile:   !analyze -v
3. In der Ausgabe suchen: MODULE_NAME und IMAGE_NAME
```

Steht dort `nvlddmkm.sys` oder `amdkmdag.sys`, war der Grafiktreiber von Nvidia oder AMD beteiligt. Bei `ntoskrnl.exe` hat es nur den Kern von Windows erwischt, die Ursache liegt woanders, oft beim Speicher.

Ein einzelner Dump beweist wenig. Er nennt den Treiber, der gerade aktiv war, nicht zwingend den, der schuld ist. Zeigen drei Dumps auf denselben Treiber, hast du ihn. Nennen drei jeweils etwas anderes, teste den Speicher: [RAM testen](/fehler/diagnose/diagnose-tools/#ram-testen).

<Checklist id="protokolle" title="Auswertung" items={["Uhrzeit des Absturzes notiert", "Zuverlässigkeitsverlauf auf ein Muster geprüft", "Kritische Einträge kurz davor gefunden", "Kernel-Power 41: BugcheckCode gelesen", "WHEA-Einträge geprüft", "Mindestens drei Dumps verglichen", "Ordner Minidump gesichert, bevor aufgeräumt wird"]} />

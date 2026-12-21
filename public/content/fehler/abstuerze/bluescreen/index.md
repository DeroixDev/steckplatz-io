---
title: "Bluescreen verstehen"
published: 2026-12-20
description: "Stoppcodes einordnen und die Ursache eingrenzen."
updated: 2026-12-21
related:
  - /fehler/diagnose/protokolle-auswerten/
  - /bauen/erster-start/stabilitaetstest/
  - /fehler/abstuerze/grafikfehler/
sources:
  - title: "Microsoft: Bug Check 0x124, WHEA_UNCORRECTABLE_ERROR"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0x124---whea-uncorrectable-error"
  - title: "Microsoft: Bug Check 0x116, VIDEO_TDR_FAILURE"
    url: "https://learn.microsoft.com/en-us/WINDOWS-HARDWARE/DRIVERS/debugger/bug-check-0x116---video-tdr-failure"
  - title: "Microsoft: Bug Check 0x1A, MEMORY_MANAGEMENT"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0x1a--memory-management"
  - title: "Microsoft: Liste der Stoppcodes mit Nummern"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-code-reference2"
  - title: "Microsoft: Bug Check 0x7A, KERNEL_DATA_INPAGE_ERROR"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0x7a--kernel-data-inpage-error"
---

Lies die Zeile in Großbuchstaben ab, bevor der PC neu startet, zum Beispiel `MEMORY_MANAGEMENT`. Steht darunter ein Dateiname, nimm ihn mit. Am schnellsten geht das mit einem Foto vom Handy. Dieser Code und die Frage, ob es jedes Mal derselbe ist, sagen dir mehr als jede andere Prüfung.

Ein <GlossaryTooltip termKey="bluescreen">Bluescreen</GlossaryTooltip> ist dabei kein Schaden, sondern eine Notbremse. Windows hat einen Zustand bemerkt, in dem Weiterlaufen Daten beschädigen könnte, und hält an. In neueren Versionen von Windows 11 ist der Bildschirm schwarz statt blau, der Inhalt ist derselbe.

## An den Code kommen {#stoppcode-notieren}

Meist ist der Bildschirm wieder weg, bevor du ihn lesen konntest. Drei Wege führen trotzdem zum Code.

**Neustart abschalten.** Dann bleibt der nächste Bluescreen stehen, bis du den PC selbst neu startest.

<Path title="Bluescreen stehen lassen" steps={["Start", "„Erweiterte Systemeinstellungen“ tippen", "Starten und Wiederherstellen", "Einstellungen", "Automatisch Neustart durchführen"]} value="Haken entfernen" />

**Zuverlässigkeitsverlauf.** Tipp „Zuverlässigkeit“ ins Startmenü. Jeder Absturz steht dort als roter Kreis an seinem Tag, mit dem Code in der Detailansicht. Weil auch Updates und Installationen auf derselben Zeitachse stehen, siehst du oft sofort, was kurz vorher passiert ist.

**Minidump.** Nach jedem Bluescreen legt Windows eine kleine Datei unter `C:\Windows\Minidump` ab. Sie nennt oft auch den Treiber, der beim Absturz aktiv war. Wie du sie liest, steht unter [Protokolle auswerten](/fehler/diagnose/protokolle-auswerten/#minidumps-lesen).

In der Ereignisanzeige taucht der Code als Nummer auf, etwa `0x0000001a`. Die Tabelle unten nennt beide Schreibweisen.

## Einer, immer derselbe oder jedes Mal ein anderer? {#wie-oft}

Diese Frage ist wichtiger als der Code selbst.

<Decide question="Wie oft kam er schon?" options={[
["Ein einziges Mal", "Beobachten", "Ein seltener Treiberfehler, ein Update, ein Zufall. Notier Code und Datum und mach weiter. Erst eine Häufung braucht Aufmerksamkeit."],
["Immer derselbe Code", "Gute Nachricht", "Die Ursache ist eingrenzbar. Schlag den Code in der Tabelle nach.", "#haeufige-codes", "Zur Tabelle"],
["Jedes Mal ein anderer", "Fast immer Hardware", "Besonders der Arbeitsspeicher. Speicherprofil ausschalten und einen gründlichen Speichertest laufen lassen.", "/fehler/diagnose/diagnose-tools/#ram-testen", "RAM testen"],
["Seit einem Update oder einem neuen Teil", "Rückgängig machen", "Treiber zurücksetzen, Update deinstallieren oder das Teil ausbauen. Ist danach Ruhe, hast du den Schuldigen."]
]} />

Warum der Wechsel so viel verrät: Ein fehlerhafter Treiber stolpert immer wieder an derselben Stelle und erzeugt deshalb immer wieder denselben Code. Verfälscht dagegen der Speicher hin und wieder ein Bit, trifft es mal den Treiber, mal den Kern von Windows, mal das Dateisystem. Jeder dieser Treffer sieht anders aus.

<Example title="Vier Treiber getauscht, keiner war es">

Ein neuer PC zeigt alle paar Tage einen Bluescreen, jedes Mal mit einem anderen Code. Vier Treiber werden verdächtigt und ausgetauscht, ohne Erfolg.

Der Speichertest über Nacht fand Fehler. Das Speicherprofil war für die Kombination aus Board und Riegeln knapp zu schnell. Mit einer Stufe weniger Takt war Ruhe.

</Example>

## Häufige Codes {#haeufige-codes}

| Stoppcode (Nummer) | Häufigste Ursache | Erster Schritt |
| --- | --- | --- |
| WHEA_UNCORRECTABLE_ERROR (0x124) | Hardware meldet einen Fehler: Hitze, Übertaktung, Speicher, Prozessor | Tuning zurücksetzen, Temperatur prüfen |
| MEMORY_MANAGEMENT (0x1A) | Arbeitsspeicher, seltener ein Treiber | Profil aus, RAM testen |
| PAGE_FAULT_IN_NONPAGED_AREA (0x50) | RAM, Treiber, Virenschutz | RAM testen |
| IRQL_NOT_LESS_OR_EQUAL (0xA) | Treiber, instabiler RAM | Zuletzt installierten Treiber entfernen |
| DRIVER_IRQL_NOT_LESS_OR_EQUAL (0xD1) | Treiber, der Dateiname steht dabei | Diesen Treiber aktualisieren oder zurücksetzen |
| VIDEO_TDR_FAILURE (0x116) | Grafiktreiber oder Karte antwortet nicht | Treiber sauber neu installieren |
| DPC_WATCHDOG_VIOLATION (0x133) | SSD-Firmware, Chipsatztreiber | Firmware und Treiber aktualisieren |
| KERNEL_DATA_INPAGE_ERROR (0x7A) | Laufwerk oder Kabel, seltener RAM | Zustand der SSD auslesen, Kabel prüfen |
| NTFS_FILE_SYSTEM (0x24) | Dateisystem oder Laufwerk | Erst Daten sichern, dann Laufwerk prüfen |
| CRITICAL_PROCESS_DIED (0xEF) | Systemdateien, Laufwerk | SMART-Werte lesen, Systemdateien prüfen |
| INACCESSIBLE_BOOT_DEVICE (0x7B) | Speichercontroller im BIOS umgestellt | Letzte BIOS-Änderung zurücknehmen |
| CLOCK_WATCHDOG_TIMEOUT (0x101) | Prozessor, Undervolting, BIOS | Tuning zurücksetzen, BIOS-Update |

Steht ein Dateiname dabei, ist er die zweite Spur. Beginnt er mit `nv`, `amd` oder `ig`, gehört er zum Grafiktreiber von Nvidia, AMD oder Intel. Wie du ihn sauber ersetzt, steht unter [Treiber sauber neu installieren](/fehler/abstuerze/grafikfehler/#treiber-sauber-neu-installieren).

### WHEA: wenn die Hardware selbst meldet {#whea}

Dieser Code ist der deutlichste Hinweis auf Hardware. Microsoft nennt als typische Ursachen Hitze, defekte Teile, Speicher und einen Prozessor, der zu versagen beginnt, und rät als Erstes, Übertaktung abzuschalten und die Kühlung zu prüfen. Ein Treiber als Auslöser ist möglich, aber seltener. Bei selbst gebauten PCs kommen Undervolting, Curve Optimizer und zu scharfe Speicherprofile dazu: Sie sind nichts anderes als eine Form von Tuning. Welches Teil gemeldet hat, steht in der Ereignisanzeige, siehe [WHEA-Meldungen](/fehler/diagnose/protokolle-auswerten/#whea-meldungen).

### Speicher: MEMORY_MANAGEMENT und PAGE_FAULT {#speicher}

Beide Codes heißen: Windows fand im Arbeitsspeicher etwas, das dort nicht hätte stehen dürfen. Das kann ein Treiber sein, der an die falsche Stelle schreibt, oder Speicher, der Bits verliert. Bei einem selbst gebauten PC fängst du beim Speicherprofil an, weil es nichts kostet: abschalten, ein paar Tage normal benutzen. Bleibt es ruhig, war es das Profil. Danach den Speicher über Nacht testen.

### Laufwerk: INPAGE, CRITICAL_PROCESS, NTFS {#laufwerk}

Hier konnte Windows etwas nicht von der SSD lesen, das es dringend brauchte. Microsoft nennt beschädigte Sektoren, lose oder defekte Kabel und ein Laufwerk, das der Controller nicht mehr sieht. Lies zuerst den Zustand des Laufwerks aus, bevor du irgendetwas reparierst: [SSD prüfen](/fehler/diagnose/diagnose-tools/#ssd-pruefen). Sind die Werte schlecht, sichere die Daten, bevor du weitermachst.

## Hardware oder Software? {#hardware-oder-treiber}

Hilft der Code allein nicht weiter, grenzt diese Reihenfolge ein. Jeder Schritt ist umkehrbar, und jeder trennt mehr als der davor.

<Flow title="Vom Einfachen zum Aufwendigen" steps={[
["Alles auf Werkseinstellung", "Kein Speicherprofil, kein Undervolting, keine Übertaktung. Einen Tag normal benutzen."],
["Abgesicherter Modus", "Läuft Windows dort stabil, wo es sonst abstürzt, ist es ein Treiber oder ein Programm."],
["Systemdateien prüfen", "Eingabeaufforderung als Administrator, die beiden Befehle unten nacheinander."],
["Speicher über Nacht testen", "Null Fehler oder ein Problem. Dazwischen gibt es nichts."],
["Windows frisch auf einer zweiten SSD", "Stürzt auch das ab, ist es Hardware. Läuft es, liegt es an der alten Installation."]
]} />

```text
DISM /Online /Cleanup-Image /RestoreHealth
sfc /scannow
```

Der letzte Schritt klingt aufwendig, trennt aber endgültig. Steht fest, dass es Hardware ist, findest du das Teil mit dem [Minimalsystem](/fehler/diagnose/minimalsystem/). Kommt der Bluescreen nur beim Spielen oder Rendern, lies weiter unter [Abstürze unter Last](/fehler/abstuerze/absturz-unter-last/).

<Myths items={[
["Der QR-Code auf dem Bildschirm führt zur Lösung", "falsch", "Er führt auf eine allgemeine Hilfeseite. Der Stoppcode in Textform ist die eigentliche Information."],
["Bluescreens sind immer ein Problem von Windows", "falsch", "Bei selbst gebauten PCs steckt häufiger die Hardware oder eine Einstellung im BIOS dahinter."],
["Ein Bluescreen beschädigt die Hardware", "falsch", "Er ist die Reaktion auf ein Problem, nicht dessen Ursache. Windows hält an, bevor Daten Schaden nehmen."]
]} />

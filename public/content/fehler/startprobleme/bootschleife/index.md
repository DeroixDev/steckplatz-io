---
title: "Bootschleife"
description: "Der PC startet immer wieder neu."
updated: 2026-12-21
related:
  - /fehler/startprobleme/kein-bild/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /fehler/abstuerze/bluescreen/
sources:
  - title: "Microsoft: Technische Referenz zur Windows-Wiederherstellungsumgebung"
    url: "https://learn.microsoft.com/en-au/windows-hardware/manufacture/desktop/windows-recovery-environment--windows-re--technical-reference?view=windows-11"
---

Der PC geht an, läuft ein paar Sekunden oder bis zum Windows-Logo und startet von vorn. Alles hängt davon ab, **wie weit** er kommt.

<Facts items={[
["Häufigste Ursache", "Speicherprofil", "bei selbst gebauten PCs"],
["Erster Schritt", "BIOS zurücksetzen", "kostenlos und umkehrbar"],
["Normal", "1 bis 3 Neustarts", "nach Umbau oder Update"],
["Daten", "Meist unberührt", "trotzdem zuerst sichern"]
]} />

## Vor oder nach dem BIOS? {#vor-oder-nach-dem-bios}

<Decide question="Was siehst du, bevor er neu startet?" options={[
["Gar nichts, Bildschirm bleibt schwarz", "Hardware oder Speicher", "Nach einem Umbau erst zehn Minuten warten, das kann Memory Training sein. Danach RAM, CPU-Strom und Kühler prüfen.", "/fehler/diagnose/debug-leds-und-pieptoene/", "Status-LEDs lesen"],
["Logo des Mainboards, dann Neustart", "Einstellung oder Laufwerk", "Ins BIOS gehen. Bleibt er dort minutenlang stabil, ist die Hardware wahrscheinlich in Ordnung."],
["Windows-Logo oder Bluescreen", "Windows oder Treiber", "Nach zwei fehlgeschlagenen Starts in Folge erscheint die Reparaturumgebung von selbst."],
["Er geht nach wenigen Sekunden aus und wieder an", "Kurzschluss oder Schutzschaltung", "Alles abziehen, was nicht nötig ist, und auf lose Schrauben unter dem Board achten.", "/fehler/startprobleme/pc-geht-nicht-an/#kurzschluss-suchen", "Kurzschluss suchen"]
]} />

Ein **bis drei Neustarts direkt nach einem Umbau** sind normal. Das Board probiert dabei Speichereinstellungen durch.

<Causes items={[
["Speicherprofil zu scharf", "oft", "Die Schleife begann nach dem Aktivieren von XMP oder EXPO oder nach einem BIOS-Update.", "BIOS zurücksetzen. Danach das Profil mit einer Stufe weniger Takt probieren."],
["Speichertraining wird unterbrochen", "oft", "Der PC wird nach kurzer Zeit von Hand ausgeschaltet, weil kein Bild kommt.", "Fünf Minuten laufen lassen, ohne einzugreifen."],
["Fehlerhaftes Windows-Update oder Treiber", "manchmal", "Das Windows-Logo erscheint, dann Neustart. Vorher wurde etwas installiert.", "Über die Reparaturumgebung das letzte Update deinstallieren."],
["Startbereich beschädigt", "manchmal", "Meldung wie „Kein Startgerät“ oder direkt zurück ins BIOS.", "Starthilfe ausführen, Startreihenfolge prüfen."],
["Netzteil oder Kurzschluss", "selten", "Der PC geht nach ein bis zwei Sekunden wieder aus, noch bevor eine LED wechselt.", "Minimalsystem außerhalb des Gehäuses aufbauen."]
]} />

## Speicherprofil abschalten {#speicherprofil-abschalten}

Der häufigste Grund bei selbst gebauten PCs. Das Profil aus <GlossaryTooltip termKey="expo-xmp">XMP oder EXPO</GlossaryTooltip> ist für diese Kombination zu schnell.

<Flow steps={[
["Ins BIOS gehen", "Beim Einschalten mehrfach Entf oder F2 drücken."],
["Kommst du nicht hinein, BIOS zurücksetzen", "PC vom Strom trennen, die CLR_CMOS-Kontakte kurz überbrücken oder die Batterie für fünf Minuten herausnehmen."],
["Profil auf 'Auto' oder 'Disabled'", "Speichern und starten."],
["Läuft er jetzt?", "BIOS aktualisieren und das Profil noch einmal versuchen, sonst eine Stufe langsamer einstellen."]
]} />

Hat sich nichts geändert, setz auch Undervolting und Übertaktung zurück und teste mit einem einzelnen Riegel im zweiten Slot von der CPU aus.

### BIOS zurücksetzen, wenn kein Bild kommt {#bios-reset}

Kommst du nicht mehr ins BIOS, setzt du es von außen zurück. Es gibt drei Wege, je nach Board.

1. **Taster an der Rückseite.** Viele Boards haben zwischen den Anschlüssen einen kleinen Knopf mit der Aufschrift CLR CMOS. PC aus, Knopf fünf Sekunden drücken.
2. **Zwei Stifte auf dem Board.** Sie sind mit JBAT oder CLRTC beschriftet. Netzteil auf 0, dann beide Stifte für zehn Sekunden mit einem Schraubendreher verbinden.
3. **Batterie herausnehmen.** Netzteil auf 0, die flache Knopfzelle für eine Minute entfernen, wieder einsetzen.

Danach stehen alle Einstellungen auf Werk. Datum, Profil und Lüfterkurven musst du neu setzen.

## Windows reparieren {#windows-reparieren}

Erscheint der blaue Bildschirm mit "Automatische Reparatur", geh über "Erweiterte Optionen" und "Problembehandlung" weiter:

1. **Starthilfe** einmal laufen lassen.
2. **Update deinstallieren**, wenn das Problem nach einem Update begann.
3. **Systemwiederherstellung** auf einen Punkt davor.
4. **Abgesicherter Modus** über Starteinstellungen. Startet er so, liegt es an einem Treiber oder Programm.
5. **Eingabeaufforderung** für diese Befehle:

```text
chkdsk C: /f
sfc /scannow /offbootdir=C:\ /offwindir=C:\Windows
bootrec /fixmbr
bootrec /rebuildbcd
```

Der Laufwerksbuchstabe kann in dieser Umgebung anders sein. Mit `dir C:` siehst du, ob der Ordner Windows dort liegt.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Fragt er nach einem BitLocker-Schlüssel?</AlertTitle>

Der 48-stellige Schlüssel liegt meist in deinem Microsoft-Konto unter "Geräte". Ohne ihn kommst du nicht an die Daten.

</AlertContent>
</Alert>

<Checklist id="bootschleife" title="In dieser Reihenfolge" items={["Zehn Minuten gewartet", "Alle USB-Geräte außer Tastatur abgezogen", "BIOS auf Werkseinstellung", "Ein Riegel, zweiter Slot", "Stromstecker von CPU und Karte geprüft", "Startreihenfolge im BIOS geprüft", "Starthilfe ausgeführt"]} />

Hilft nichts davon, baust du den PC auf das Nötigste zurück: [Minimalsystem aufbauen](/fehler/diagnose/minimalsystem/). Ist das Laufwerk im BIOS verschwunden, geht es weiter bei [SSD wird nicht erkannt](/fehler/startprobleme/laufwerk-nicht-erkannt/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Geht beim Zurücksetzen des BIOS etwas kaputt?", "Nein. Es werden nur Einstellungen gelöscht. Deine Daten und Windows bleiben unberührt."],
["Der PC startet nach dem Zurücksetzen, aber Windows nicht mehr.", "Prüf im BIOS, ob die richtige SSD an erster Stelle der Startreihenfolge steht. Hattest du vorher besondere Speichereinstellungen für Laufwerke, müssen sie wieder gesetzt werden."],
["Wie komme ich an meine Daten, wenn nichts hilft?", "SSD ausbauen und in einem anderen PC oder einem USB-Gehäuse auslesen. Mehr dazu unter Daten retten."]
]} />

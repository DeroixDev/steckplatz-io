---
title: "BIOS aktualisieren"
description: "Wann ein Update sinnvoll ist und wie es sicher läuft."
updated: 2026-12-20
related:
  - /fehler/reparatur/misslungenes-bios-update/
  - /grundlagen/kompatibilitaet/sockel-und-chipsatz/
  - /bauen/erster-start/bios-grundeinstellungen/
---

## Wann aktualisieren? {#wann-aktualisieren}

Ein <GlossaryTooltip termKey="bios">BIOS</GlossaryTooltip> ist keine App. Es muss nicht immer auf dem neuesten Stand sein. Es gibt aber gute Gründe:

<Decide question="Warum denkst du an ein Update?" options={[
["Neue CPU wird nicht erkannt", "Ja, nötig", "Sieh auf der Supportliste des Boards nach, ab welcher Version sie läuft.", "/grundlagen/kompatibilitaet/sockel-und-chipsatz/#cpu-supportliste-pruefen", "CPU-Supportliste prüfen"],
["RAM läuft instabil", "Ja, einen Versuch wert", "Updates verbessern oft das Zusammenspiel mit Speicherkits, gerade bei DDR5."],
["Sicherheitslücke gemeldet", "Ja", "In den Versionshinweisen steht dann meist ein AGESA- oder Microcode-Update."],
["Alles läuft, es gibt nur eine neuere Version", "Kann warten", "Lies die Versionshinweise. Steht nichts drin, was dich betrifft, lass es."]
]} />

Bei einem neu gebauten PC ist ein Update vor der Windows-Installation sinnvoll. Dann fängst du mit aktuellem Stand an.

## Update per USB {#update-per-usb}

<Flow title="Der normale Weg" steps={[
["Genaues Boardmodell feststellen", "Samt Revision. Sie ist klein auf die Platine gedruckt, zum Beispiel REV 1.2."],
["Datei von der Herstellerseite laden", "Supportseite des Modells, Bereich BIOS. Keine Beta, wenn du nicht musst."],
["USB-Stick mit FAT32 formatieren", "Datei entpacken und ins oberste Verzeichnis kopieren."],
["Werkzeug im BIOS öffnen", "Es heißt EZ Flash, M-Flash, Q-Flash oder Instant Flash."],
["Datei wählen und warten", "Drei bis zehn Minuten. Der PC startet mehrmals neu."],
["Einstellungen neu setzen", "Speicherprofil, Lüfterkurven und Bootreihenfolge sind danach auf Werkseinstellung."]
]} />

<Alert variant="error">
<AlertContent>
<AlertTitle>Während des Updates nichts anfassen</AlertTitle>

Kein Reset, kein Ausschalten, auch wenn der Bildschirm minutenlang schwarz bleibt. Bricht der Strom ab, startet das Board im schlimmsten Fall nicht mehr. Mit Notebook oder USV im Haus ist ein Gewitter trotzdem kein guter Zeitpunkt.

</AlertContent>
</Alert>

<Checklist id="bios-update" title="Vor dem Start" items={["Fotos der aktuellen BIOS-Einstellungen gemacht", "BitLocker oder Geräteverschlüsselung angehalten und Wiederherstellungsschlüssel gesichert", "Übertaktung und Undervolting zurückgesetzt", "Richtige Datei für Modell und Revision", "Keine wackelige Mehrfachsteckdose"]} />

Der zweite Punkt ist wichtig. Nach einem BIOS-Update fragt Windows sonst nach einem 48-stelligen Schlüssel. Du findest ihn in deinem Microsoft-Konto.

## BIOS Flashback {#bios-flashback}

Viele Boards können das BIOS **ohne CPU, RAM und Bild** aktualisieren. Das rettet dich, wenn die CPU neuer ist als das Board.

1. Datei so umbenennen, wie es das Handbuch vorgibt. Oft liegt ein kleines Programm bei, das es für dich macht.
2. Stick in den **markierten** USB-Anschluss stecken, nur dieser funktioniert.
3. Netzteil an, 24 Pin und CPU-Strom eingesteckt, PC bleibt aus.
4. Flashback-Taste drei Sekunden drücken. Eine LED blinkt.
5. Warten, bis sie erlischt. Leuchtet sie dauerhaft, wurde die Datei nicht erkannt.

Ging etwas schief, hilft [BIOS-Update fehlgeschlagen](/fehler/reparatur/misslungenes-bios-update/). Danach stellst du das Nötigste wieder ein: [BIOS-Grundeinstellungen](/bauen/erster-start/bios-grundeinstellungen/).

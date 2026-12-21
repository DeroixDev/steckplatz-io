---
title: "BIOS aktualisieren"
published: 2026-12-20
description: "Wann ein Update sinnvoll ist und wie es sicher läuft."
updated: 2026-12-21
related:
  - /fehler/reparatur/misslungenes-bios-update/
  - /grundlagen/kompatibilitaet/sockel-und-chipsatz/
  - /bauen/erster-start/bios-grundeinstellungen/
sources:
  - title: "AORUS: BIOS aktualisieren mit Q-Flash und Q-Flash Plus"
    url: "https://global.aorus.com/blog/How-to-Update-Your-BIOS-Part-2.php"
  - title: "ASUS: So nutzt du USB BIOS FlashBack"
    url: "https://www.asus.com/us/support/FAQ/1038568"
  - title: "Microsoft: BitLocker-Wiederherstellungsschlüssel finden"
    url: "https://support.microsoft.com/de-de/windows/bitlocker-wiederherstellungsschl%C3%BCssel-finden-6b71ad27-0b89-ea08-f143-056f5ab347d6"
---

Neue CPU, neues Board, alles richtig gesteckt, und der Bildschirm bleibt schwarz. Die Debug-LED für den Prozessor leuchtet dauerhaft. Das Board lag ein paar Monate im Lager und hat ein BIOS, das deine CPU noch nicht kennt. Ohne CPU-Unterstützung kein Bild, und ohne Bild kein BIOS-Menü, in dem du aktualisieren könntest. Für genau diese Sackgasse gibt es einen Knopf auf der Rückseite vieler Boards, dazu weiter unten mehr.

## Wann aktualisieren? {#wann-aktualisieren}

Ein <GlossaryTooltip termKey="bios">BIOS</GlossaryTooltip> ist keine App, die immer aktuell sein muss. Jedes Update ist ein kleiner Eingriff mit kleinem Risiko, und der Gewinn hängt am Grund:

<Decide question="Warum denkst du an ein Update?" options={[
["Neue CPU wird nicht erkannt", "Ja, nötig", "Sieh auf der Supportliste des Boards nach, ab welcher Version sie läuft.", "/grundlagen/kompatibilitaet/sockel-und-chipsatz/#cpu-supportliste-pruefen", "CPU-Supportliste prüfen"],
["RAM läuft instabil", "Ja, einen Versuch wert", "Updates verbessern oft das Zusammenspiel mit Speicherkits, gerade bei DDR5."],
["Sicherheitslücke gemeldet", "Ja", "In den Versionshinweisen steht dann meist ein AGESA- oder Microcode-Update."],
["Alles läuft, es gibt nur eine neuere Version", "Kann warten", "Lies die Versionshinweise. Steht nichts drin, was dich betrifft, lass es."]
]} />

Bei einem frisch gebauten PC ist der beste Zeitpunkt vor der Windows-Installation. Dann fängst du mit aktuellem Stand an, und es gibt noch keine Verschlüsselung, die sich beschweren könnte. Schneller wird der PC durch ein Update selten, gelegentlich verbessern sich Speichertraining oder Boostverhalten.

<Path title="Aktuelle BIOS-Version unter Windows ablesen" steps={["Windows-Taste + R", "msinfo32", "Systemübersicht", "BIOS-Version/-Datum"]} note="Vergleich Version und Datum mit der neuesten auf der Support-Seite deines Boards. Dort steht auch, was jede Version ändert." />

In der Regel kannst du direkt die neueste Version nehmen. Manche Hersteller verlangen eine Zwischenversion, das steht dann in der Beschreibung.

## Vorbereiten {#vorbereiten}

<Checklist id="bios-update" title="Vor dem Start" items={["Fotos der aktuellen BIOS-Einstellungen gemacht", "BitLocker oder Geräteverschlüsselung angehalten und Wiederherstellungsschlüssel gesichert", "Übertaktung und Undervolting zurückgesetzt", "Richtige Datei für Modell und Revision", "Keine wackelige Mehrfachsteckdose"]} />

Der zweite Punkt betrifft dich, sobald Windows installiert und verschlüsselt ist. Nach einem BIOS-Update kann sie beim nächsten Start den Wiederherstellungsschlüssel verlangen, eine 48-stellige Nummer. Hast du ihn im Microsoft-Konto gesichert, kommst du über ein anderes Gerät heran. Hast du ihn nirgends, kommst du nicht mehr an die Daten.

## Update im BIOS per USB {#update-per-usb}

Der normale Weg, wenn der PC startet:

<Flow steps={[
["Genaues Boardmodell feststellen", "Samt Revision. Sie ist klein auf die Platine gedruckt, zum Beispiel REV 1.2."],
["Datei von der Herstellerseite laden", "Supportseite des Modells, Bereich BIOS. Keine Beta, wenn du nicht musst."],
["USB-Stick mit FAT32 formatieren", "Datei entpacken und ins oberste Verzeichnis kopieren."],
["Werkzeug im BIOS öffnen", "Es heißt EZ Flash, M-Flash, Q-Flash oder Instant Flash."],
["Datei wählen und warten", "Drei bis zehn Minuten. Der PC startet mehrmals neu."],
["Einstellungen neu setzen", "Speicherprofil, Lüfterkurven und Bootreihenfolge stehen danach auf Werk."]
]} />

Programme der Boardhersteller können das auch aus Windows heraus. Das klappt meistens, hängt aber an einem laufenden Betriebssystem mit allem, was darin dazwischenfunken kann. Der Weg über den Stick im BIOS ist der robustere.

<Alert variant="error">
<AlertContent>
<AlertTitle>Während des Updates nichts anfassen</AlertTitle>

Kein Reset, kein Ausschalten, auch wenn der Bildschirm minutenlang schwarz bleibt. Bricht der Strom ab, startet das Board im schlimmsten Fall nicht mehr. Ein Gewitter ist kein guter Zeitpunkt.

</AlertContent>
</Alert>

## BIOS Flashback {#bios-flashback}

Das ist der Ausweg aus der Sackgasse vom Anfang. Viele Boards können das BIOS **ohne CPU, RAM und Bild** aktualisieren.

1. Datei so umbenennen, wie es das Handbuch vorgibt. Oft liegt ein kleines Programm bei, das es für dich macht.
2. Stick in den **markierten** USB-Anschluss hinten stecken, nur dieser funktioniert.
3. Netzteil an, 24-Pin und CPU-Strom eingesteckt, der PC bleibt aus.
4. Flashback-Taste drei Sekunden drücken. Eine LED blinkt.
5. Warten, bis sie erlischt, bei ASUS bis zu acht Minuten. Leuchtet sie nach kurzem Blinken dauerhaft, wurde die Datei nicht erkannt: Format des Sticks und Dateinamen prüfen.

<Tabs title="So heißt die Funktion bei deinem Hersteller" tabs={[
["ASUS", ["Im BIOS: EZ Flash", "Ohne CPU: BIOS FlashBack", "Die Datei wird mit einem beiliegenden Programm umbenannt"]],
["MSI", ["Im BIOS: M-Flash", "Ohne CPU: Flash BIOS Button", "Datei für den Taster in MSI.ROM umbenennen"]],
["Gigabyte", ["Im BIOS: Q-Flash", "Ohne CPU: Q-Flash Plus", "Datei für den Taster in GIGABYTE.bin umbenennen"]],
["ASRock", ["Im BIOS: Instant Flash", "Ohne CPU: BIOS Flashback", "Datei für den Taster in creative.rom umbenennen"]]
]} note="Die genauen Schritte und Dateinamen stehen im Handbuch deines Boards. Im Zweifel gilt das Handbuch." />

Ging etwas schief, ist das Board meist nicht verloren: Flashback oder ein zweites BIOS auf dem Board retten die meisten Fälle, siehe [BIOS-Update fehlgeschlagen](/fehler/reparatur/misslungenes-bios-update/). Lief alles durch, stellst du das Nötigste wieder ein: [BIOS-Grundeinstellungen](/bauen/erster-start/bios-grundeinstellungen/).

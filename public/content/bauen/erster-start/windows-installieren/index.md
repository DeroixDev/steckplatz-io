---
title: "Windows installieren"
description: "Vom USB-Stick bis zum ersten Desktop."
updated: 2026-12-20
related:
  - /bauen/erster-start/treiber-und-updates/
  - /bauen/erster-start/bios-grundeinstellungen/
  - /bauen/erster-start/stabilitaetstest/
sources:
  - title: "Windows-FAQ: Windows 11 26H2, Voraussetzungen"
    url: "https://www.windows-faq.de/2026/09/30/windows-11-26h2/"
  - title: "WinFuture: Kostenloses Upgrade von Windows 10"
    url: "https://winfuture.de/special/windows11/faq/Windows-11-Upgrade-So-steigt-ihr-kostenlos-von-Windows-10-um-245.html"
---

Aktuell ist Windows 11 in der Version 26H2. Für einen neuen PC sind die Anforderungen kein Thema: TPM 2.0 und Secure Boot bringt jede aktuelle Plattform mit, beides ist meist ab Werk eingeschaltet.

<Facts items={[
["Dauer", "30 bis 45 Minuten", "mit Updates länger"],
["Du brauchst", "USB-Stick ab 8 GB", "und einen zweiten PC"],
["Internet", "Am besten per Kabel", "WLAN-Treiber fehlt manchmal"],
["Lizenz", "Kann später folgen", "Installation geht ohne Schlüssel"]
]} />

## Stick erstellen {#stick-erstellen}

Du brauchst einen USB-Stick mit mindestens 8 GB, dessen Inhalt gelöscht wird, und einen zweiten PC.

<Flow steps={[
["Media Creation Tool laden", "Nur von der Microsoft-Seite. Such nach 'Windows 11 herunterladen'."],
["USB-Laufwerk wählen", "Sprache und Edition werden vorgeschlagen."],
["Warten", "Je nach Leitung 20 bis 60 Minuten."],
["LAN- oder WLAN-Treiber dazulegen", "Von der Supportseite deines Mainboards auf denselben Stick kopieren."]
]} />

Der letzte Schritt wird oft vergessen. Windows kennt manche neuen Netzwerkchips nicht, und die Einrichtung verlangt Internet. Mit dem Treiber auf dem Stick kommst du an dieser Stelle weiter.

<Tabs title="Taste für das Bootmenü" note="Direkt nach dem Einschalten mehrmals drücken. Ins BIOS selbst kommst du bei allen mit Entf." tabs={[
["ASUS", ["F8"]],
["MSI", ["F11"]],
["Gigabyte", ["F12"]],
["ASRock", ["F11"]]
]} />

## Installation {#installation}

1. Stick einstecken, PC starten und das Bootmenü öffnen, je nach Board mit <kbd>F8</kbd>, <kbd>F11</kbd> oder <kbd>F12</kbd>.
2. Den Eintrag wählen, der mit **UEFI** beginnt.
3. Sprache bestätigen. Bei der Frage nach dem Schlüssel "Ich habe keinen Product Key" wählen, wenn du ihn später eingibst.
4. Edition wählen, zu der deine Lizenz passt.
5. Beim Laufwerk auf die neue SSD achten. Ist sie leer, einfach den nicht zugewiesenen Platz auswählen.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Mehrere Laufwerke im PC?</AlertTitle>

Zieh alle anderen ab, bevor du installierst. Sonst landet der Startbereich gern auf einer zweiten Platte, und der PC startet nicht mehr, sobald du sie ausbaust.

</AlertContent>
</Alert>

Für die Einrichtung sind Internetzugang und ein Microsoft-Konto vorgesehen. Willst du lieber ein lokales Konto, kannst du nach der Installation umstellen: Einstellungen, Konten, Ihre Infos, "Stattdessen mit einem lokalen Konto anmelden".

<Decide question="Die Installation klemmt. Wo?" options={[
["Stick wird nicht angezeigt", "Im BIOS nachsehen", "Anderen USB-Anschluss hinten am Board nehmen. Taucht er dort nicht auf, den Stick neu erstellen."],
["Keine SSD in der Liste", "Erst im BIOS prüfen", "Ist die SSD dort sichtbar, fehlt bei manchen Intel-Boards ein RST-Treiber. Sonst sitzt sie nicht richtig.", "/fehler/startprobleme/laufwerk-nicht-erkannt/", "SSD wird nicht erkannt"],
["Kein Internet", "Treiber laden", "Über 'Treiber installieren' die Datei vom Stick wählen oder das Handy per USB als Modem benutzen."],
["PC erfüllt die Anforderungen nicht", "TPM und Secure Boot", "Im BIOS heißen die Punkte fTPM oder PTT und Secure Boot.", "/bauen/erster-start/bios-grundeinstellungen/#secure-boot-und-tpm", "BIOS-Grundeinstellungen"]
]} />

<Timeline title="So läuft die Installation zeitlich ab" items={[
["Minute 0", "Vom Stick starten", "Sprache und Tastatur wählen, dann Jetzt installieren."],
["Minute 2", "Schlüssel und Edition", "Ohne Schlüssel fortfahren ist möglich. Wähle die Edition, zu der deine Lizenz passt."],
["Minute 4", "Laufwerk auswählen", "Die leere SSD markieren und weiter. Windows legt die nötigen Bereiche selbst an."],
["Minute 5 bis 15", "Dateien kopieren", "Der PC startet mehrmals neu. Den Stick beim ersten Neustart abziehen oder das Bootmenü nicht mehr aufrufen."],
["Minute 15 bis 30", "Einrichtung", "Region, Netzwerk, Konto, Datenschutzfragen."],
["Danach", "Updates", "Windows lädt Updates und Treiber nach. Währenddessen kannst du schon arbeiten."]
]} />

<Example title="Windows auf der falschen Platte">

In einem PC mit neuer SSD steckt noch die alte Festplatte mit Daten. Bei der Auswahl des Laufwerks sehen beide ähnlich aus, Windows landet auf der Festplatte, und der Startbereich verteilt sich auf beide Laufwerke.

Der Rechner lief quälend langsam und startete ohne die alte Platte gar nicht mehr. Zieh vor der Installation alle Laufwerke ab, die nicht das Ziel sind. Bei SATA genügt das Datenkabel.

</Example>

## Erste Einstellungen {#erste-einstellungen}

<Checklist id="windows" title="Nach dem ersten Desktop" items={[
"Windows Update so oft ausführen, bis nichts mehr kommt",
"Chipsatz- und Grafiktreiber installieren",
"Im Geräte-Manager nachsehen: keine gelben Dreiecke",
"Bildrate des Monitors einstellen",
"Wiederherstellungsschlüssel der Geräteverschlüsselung sichern",
"Autostart im Task-Manager ausmisten",
"Sicherung einrichten, bevor wichtige Daten da sind"
]} />

Weiter geht es mit [Treiber und Updates](/bauen/erster-start/treiber-und-updates/). Die Bildrate stellst du unter [Einstellung in Windows](/fehler/anschluesse-und-netzwerk/monitor-hertz/#einstellung-in-windows) ein.

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Kann ich meine alte Lizenz übertragen?", "Eine im Handel gekaufte Lizenz ja. Ist sie mit deinem Microsoft-Konto verknüpft, hilft nach dem Hardwaretausch die Problembehandlung unter Aktivierung. Lizenzen, die mit einem Fertig-PC kamen, sind an dessen Board gebunden."],
["Home oder Pro?", "Für fast alle reicht Home. Pro brauchst du für Laufwerksverschlüsselung mit eigener Verwaltung, Fernzugriff als Gastgeber und virtuelle Maschinen mit Hyper-V."],
["Das Setup zeigt kein Laufwerk an. Was nun?", "Meist fehlt ein Treiber für den Speichercontroller. Er liegt auf der Support-Seite des Boards und wird im Setup über Treiber laden eingebunden. Mehr dazu unter Laufwerk wird nicht erkannt."],
["Muss ich Secure Boot und TPM einschalten?", "Windows 11 setzt beides voraus. Bei aktuellen Boards ist es ab Werk aktiv."]
]} />

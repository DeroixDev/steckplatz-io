---
title: "Windows installieren"
published: 2026-12-20
description: "Vom USB-Stick bis zum ersten Desktop."
updated: 2026-12-21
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

In den neuen PC wandert die alte Festplatte mit den Daten gleich mit. Bei der Auswahl des Laufwerks sehen beide Einträge ähnlich aus, Windows landet auf der Festplatte statt auf der SSD, und der Startbereich verteilt sich auf beide. Der Rechner läuft quälend langsam und startet nicht mehr, sobald die alte Platte irgendwann ausgebaut wird. Die Installation selbst ist in einer halben Stunde durch. Fast alle Fehler dabei passieren vorher, beim Stick und bei den Laufwerken.

Aktuell ist Windows 11 in der Version 26H2. Seine Anforderungen sind für einen neuen PC kein Thema: TPM 2.0 und Secure Boot bringt jede aktuelle Plattform mit, beides ist meist ab Werk aktiv.

## 1. Stick erstellen {#stick-erstellen}

Du brauchst einen USB-Stick mit mindestens 8 GB, dessen Inhalt gelöscht wird, und einen zweiten PC.

<Flow steps={[
["Media Creation Tool laden", "Nur von der Microsoft-Seite. Such nach 'Windows 11 herunterladen'."],
["USB-Laufwerk wählen", "Sprache und Edition werden vorgeschlagen."],
["Warten", "Je nach Leitung 20 bis 60 Minuten."],
["Netzwerktreiber dazulegen", "LAN- und WLAN-Treiber von der Supportseite deines Mainboards auf denselben Stick kopieren."]
]} />

Der letzte Schritt wird oft vergessen. Windows kennt manche neuen Netzwerkchips nicht, und die Einrichtung verlangt Internet. Mit dem Treiber auf dem Stick kommst du an dieser Stelle weiter, ein LAN-Kabel erspart dir die Frage oft ganz.

## 2. Vor dem Start: nur ein Laufwerk {#nur-ein-laufwerk}

Steckt außer der Ziel-SSD noch ein Laufwerk im PC, zieh es ab. Bei SATA genügt das Datenkabel, eine zweite M.2-SSD baust du kurz aus. So kann Windows den Startbereich nur auf die eine SSD legen, und du kannst bei der Auswahl nichts verwechseln. Nach der Installation kommt alles wieder dran.

## 3. Installation {#installation}

Stick einstecken, PC starten und das Bootmenü öffnen, je nach Board mit <kbd>F8</kbd>, <kbd>F11</kbd> oder <kbd>F12</kbd>. Wähl den Eintrag, der mit **UEFI** beginnt.

<Timeline title="So läuft die Installation ab" items={[
["Minute 0", "Vom Stick starten", "Sprache und Tastatur wählen, dann Jetzt installieren."],
["Minute 2", "Schlüssel und Edition", "Hast du den Schlüssel gerade nicht, wähl „Ich habe keinen Product Key“ und gib ihn später ein. Wähl die Edition, zu der deine Lizenz passt."],
["Minute 4", "Laufwerk auswählen", "Den nicht zugewiesenen Platz auf der leeren SSD markieren und weiter. Windows legt die nötigen Bereiche selbst an."],
["Minute 5 bis 15", "Dateien kopieren", "Der PC startet mehrmals neu. Den Stick beim ersten Neustart abziehen oder das Bootmenü nicht mehr aufrufen."],
["Minute 15 bis 30", "Einrichtung", "Region, Netzwerk, Konto, Datenschutzfragen."],
["Danach", "Updates", "Windows lädt Updates und Treiber nach. Währenddessen kannst du schon arbeiten."]
]} />

Für die Einrichtung sind Internetzugang und ein Microsoft-Konto vorgesehen. Willst du lieber ein lokales Konto, stellst du nach der Installation um: Einstellungen, Konten, Ihre Infos, „Stattdessen mit einem lokalen Konto anmelden“.

<Decide question="Die Installation klemmt. Wo?" options={[
["Stick wird nicht angezeigt", "Anderen Anschluss nehmen", "Einen USB-Anschluss hinten direkt am Board probieren. Taucht er dort nicht auf, den Stick neu erstellen."],
["Keine SSD in der Liste", "Erst im BIOS prüfen", "Ist die SSD dort sichtbar, fehlt bei manchen Intel-Boards ein RST-Treiber, den du von der Boardseite über „Treiber laden“ einbindest. Ist sie dort nicht sichtbar, sitzt sie nicht richtig.", "/fehler/startprobleme/laufwerk-nicht-erkannt/", "SSD wird nicht erkannt"],
["Kein Internet", "Treiber laden", "Über „Treiber installieren“ die Datei vom Stick wählen oder das Handy per USB als Modem benutzen."],
["PC erfüllt die Anforderungen nicht", "TPM und Secure Boot", "Im BIOS heißen die Punkte fTPM oder PTT und Secure Boot.", "/bauen/erster-start/bios-grundeinstellungen/#secure-boot-und-tpm", "BIOS-Grundeinstellungen"]
]} />

## 4. Lizenz und Edition {#lizenz-und-edition}

Für fast alle reicht **Home**. Pro brauchst du für Laufwerksverschlüsselung mit eigener Verwaltung, Fernzugriff als Gastgeber und virtuelle Maschinen mit Hyper-V.

Eine im Handel gekaufte Lizenz kannst du auf den neuen PC mitnehmen. Ist sie mit deinem Microsoft-Konto verknüpft, hilft nach dem Hardwaretausch die Problembehandlung unter Aktivierung. Lizenzen, die mit einem Fertig-PC kamen, sind an dessen Board gebunden und ziehen nicht mit um. Was eine Lizenz kostet und welche Angebote seriös sind, steht unter [Windows-Lizenz](/kaufen/planung/windows-lizenz/).

## 5. Erste Einstellungen {#erste-einstellungen}

<Checklist id="windows" title="Nach dem ersten Desktop" items={[
"Windows Update so oft ausführen, bis nichts mehr kommt",
"Chipsatz- und Grafiktreiber installieren",
"Im Geräte-Manager nachsehen: keine gelben Dreiecke",
"Bildrate des Monitors einstellen",
"Wiederherstellungsschlüssel der Geräteverschlüsselung sichern",
"Autostart im Task-Manager ausmisten",
"Sicherung einrichten, bevor wichtige Daten da sind"
]} />

Die Treiber kommen in [Treiber und Updates](/bauen/erster-start/treiber-und-updates/) dran. Die Bildrate stellst du unter [Einstellung in Windows](/fehler/anschluesse-und-netzwerk/monitor-hertz/#einstellung-in-windows) ein, sonst läuft ein 144-Hz-Monitor womöglich mit 60.

---
title: "USB-Geräte fallen aus"
description: "Trennungen, zu wenig Strom, falscher Port."
updated: 2026-12-20
related:
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
  - /bauen/erster-start/treiber-und-updates/
  - /fehler/anschluesse-und-netzwerk/kein-ton/
---

Der Ton "Gerät getrennt, Gerät verbunden" in Dauerschleife hat meist eine banale Ursache. Beginne außen und arbeite dich nach innen vor.

## Port und Kabel wechseln {#port-und-kabel-wechseln}

<Flow title="In dieser Reihenfolge" steps={[
["Direkt ans Mainboard", "Hinten am PC, ohne Hub, ohne Verlängerung, ohne Monitoranschluss."],
["Anderer Port", "Einmal einen schwarzen mit USB 2.0 und einmal einen schnellen versuchen."],
["Anderes Kabel", "Besonders bei USB-C. Viele Kabel sind nur zum Laden gedacht und haben keine schnellen Datenleitungen."],
["Anderer PC", "Fällt das Gerät auch dort aus, ist es selbst schuld."]
]} />

<Decide question="Welche Geräte sind betroffen?" options={[
["Nur eines", "Gerät oder Kabel", "Kabel tauschen, Firmware des Geräts aktualisieren, an einem anderen PC testen."],
["Alle an der Gehäusefront", "Verbindung zum Board", "Der 19-polige Stecker sitzt oft nicht tief genug, oder ein Pin ist umgeknickt.", "/bauen/zusammenbau/frontpanel-anschliessen/#usb-und-audio", "USB und Audio anschließen"],
["Alle an einem Hub", "Zu wenig Strom", "Hub mit eigenem Netzteil verwenden oder Geräte verteilen."],
["Alle, überall", "Treiber, BIOS, Netzteil", "Chipsatztreiber und BIOS aktualisieren. Tritt es nur unter Last auf, kommt auch das Netzteil infrage."]
]} />

**WLAN- und Maus-Empfänger** vertragen sich schlecht mit USB-3-Ports direkt daneben, weil diese im Bereich von 2,4 GHz stören. Eine kurze Verlängerung, die den Empfänger auf den Tisch holt, wirkt Wunder.

## Energiesparen abschalten {#energiesparen-abschalten}

Windows legt USB-Ports schlafen. Manche Geräte wachen nicht sauber auf.

1. Geräte-Manager, "USB-Controller", jeden **USB-Root-Hub** öffnen.
2. Reiter "Energieverwaltung": Haken bei "Computer kann das Gerät ausschalten" entfernen.
3. Energieoptionen, erweiterte Einstellungen, USB-Einstellungen, **Selektives USB-Energiesparen** deaktivieren.

Hilft das, kannst du es so lassen. Am Desktop-PC kostet es kaum Strom.

## Zu viele Verbraucher {#zu-viele-verbraucher}

Jeder Port liefert nur begrenzt Strom:

<Bars title="Leistung je Anschluss" unit=" W" rows={[["USB 2.0", 2.5], ["USB 3.x, Typ A", 4.5], ["USB-C, Standard", 15, "Nur wenn der Anschluss 3 A unterstützt"]]} note="USB-C mit Power Delivery kann deutlich mehr, am PC ist das selten." />

Externe Festplatten ohne Netzteil brauchen beim Anlaufen viel davon. Klickt die Platte und verschwindet, ist das der Grund. Sichere dann zuerst die Daten, bevor du weiter testest: [Daten retten](/fehler/reparatur/daten-retten/).

<Checklist id="usb" title="Wenn nichts geholfen hat" items={["Chipsatztreiber von AMD oder Intel neu installiert", "BIOS aktualisiert", "Unbenutzte Geräte abgezogen und einzeln wieder angesteckt", "Mainboard-Stecker der Front-USB-Ports neu eingesetzt", "Testweise Steckkarte mit USB-Ports verwendet"]} />

Alle internen und externen Stecker im Überblick zeigt [Stecker und Anschlüsse](/grundlagen/kompatibilitaet/stecker-und-anschluesse/).

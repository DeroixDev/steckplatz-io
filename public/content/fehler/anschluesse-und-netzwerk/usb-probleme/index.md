---
title: "USB-Geräte fallen aus"
description: "Trennungen, zu wenig Strom, falscher Port."
updated: 2026-12-21
related:
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
  - /bauen/erster-start/treiber-und-updates/
  - /fehler/anschluesse-und-netzwerk/kein-ton/
sources:
  - title: "Intel: Störungen von USB 3.0 auf Funkgeräte im 2,4-GHz-Band"
    url: "https://www.intel.com/content/www/us/en/content-details/841692/usb-3-0-radio-frequency-interference-impact-on-2-4-ghz-wireless-devices-white-paper.html"
---

Der Ton "Gerät getrennt, Gerät verbunden" in Dauerschleife hat meist eine banale Ursache. Beginne außen und arbeite dich nach innen vor.

<Facts items={[
["Erster Schritt", "Anderer Port", "direkt hinten am Board"],
["Häufigste Ursache", "Kabel oder Hub", "nicht der PC"],
["Typisch", "Energiesparen", "Gerät wacht nicht auf"],
["Dauer", "10 Minuten", "zum Eingrenzen"]
]} />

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

<Matrix title="Welcher Anschluss wofür" corner="Gerät" cols={["Hinten am Board", "Gehäusefront", "Hub ohne Netzteil"]} rows={[
["Maus und Tastatur", "ja", "ja", "ja"],
["Funkempfänger", "teils", "ja", "ja"],
["Headset, Mikrofon", "ja", "teils", "teils"],
["Externe SSD", "ja", "teils", "nein"],
["Webcam, Aufnahmegerät", "ja", "teils", "nein"],
["Externe Festplatte ohne Netzteil", "ja", "teils", "nein"]
]} note="Funkempfänger sitzen vorn oft besser, weil sie dort freie Sicht zur Maus haben und nicht neben störenden USB-3-Buchsen stecken." />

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

<Example title="Aussetzer nur bei der Front">

Eine externe SSD trennt sich an den vorderen Anschlüssen des Gehäuses immer wieder mitten im Kopieren. Hinten am Board läuft sie stundenlang fehlerfrei.

Das dünne, lange Kabel zwischen Gehäusefront und Board war die Schwachstelle. Bei hohem Tempo kamen die Daten nicht mehr sauber an. Für schnelle Laufwerke sind die Buchsen direkt am Board die verlässlichere Wahl. Ein fest sitzender interner Stecker ist dabei genauso wichtig wie das Kabel außen.

</Example>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Ein Gerät wird als unbekannt angezeigt.", "Anderes Kabel und anderen Port probieren. Bleibt es dabei, an einem zweiten PC testen. Wird es auch dort nicht erkannt, ist das Gerät defekt."],
["Nach dem Standby funktionieren Maus oder Tastatur nicht.", "Energiesparen für die USB-Anschlüsse abschalten, wie oben beschrieben, und den Chipsatztreiber aktualisieren."],
["Sind die blauen Buchsen besser als die schwarzen?", "Schneller, nicht besser. Für Maus und Tastatur sind die schwarzen völlig ausreichend und oft sogar störungsärmer."],
["Kann ein USB-Gerät den Start des PCs verhindern?", "Ja. Hängt der PC vor dem Windows-Logo, zieh testweise alle USB-Geräte außer der Tastatur ab."]
]} />

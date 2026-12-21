---
title: "USB-Geräte fallen aus"
published: 2026-12-20
description: "Trennungen, zu wenig Strom, falscher Port."
updated: 2026-12-21
related:
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
  - /bauen/erster-start/treiber-und-updates/
  - /fehler/anschluesse-und-netzwerk/kein-ton/
sources:
  - title: "Intel: Störungen von USB 3.0 auf Funkgeräte im 2,4-GHz-Band"
    url: "https://www.intel.com/content/www/us/en/content-details/841692/usb-3-0-radio-frequency-interference-impact-on-2-4-ghz-wireless-devices-white-paper.html"
  - title: "Microchip: USB Power Delivery und Stromstärken je Anschluss"
    url: "https://developerhelp.microchip.com/xwiki/bin/view/applications/usb/power-delivery/"
---

Erst der Ton für „Gerät getrennt“, eine Sekunde später der für „Gerät verbunden“, und das in Dauerschleife. Oder die Maus friert für einen Moment ein, die externe Platte verschwindet mitten im Kopieren, das Headset ist nach dem Standby stumm. Hinter all dem steckt selten das Mainboard. Welche Geräte betroffen sind, sagt dir, wo du suchen musst.

## Nur ein Gerät {#port-und-kabel-wechseln}

Dann liegt es am Gerät, seinem Kabel oder dem Port. Arbeite von außen nach innen:

1. **Direkt hinten ans Mainboard,** ohne Hub, ohne Verlängerung, ohne den Anschluss am Monitor.
2. **Anderer Port.** Einmal einen schwarzen mit USB 2.0, einmal einen schnellen.
3. **Anderes Kabel,** besonders bei USB-C. Viele Kabel sind nur zum Laden gedacht und haben keine schnellen Datenleitungen.
4. **Anderer PC.** Fällt das Gerät auch dort aus, ist es selbst schuld. Wird es auch dort als unbekannt angezeigt, ist es defekt.

**Funkempfänger von Maus, Tastatur oder Headset** vertragen sich schlecht mit USB-3-Buchsen direkt daneben. Diese strahlen im selben Bereich um 2,4 GHz, in dem die Empfänger funken. Eine kurze Verlängerung, die den Empfänger auf den Tisch holt, schafft Abstand und freie Sicht.

## Alles an der Gehäusefront {#front}

Dann ist die Verbindung zwischen Front und Board der Verdächtige. Der breite Stecker für USB 3 sitzt oft nicht tief genug, oder ein Pin ist umgeknickt. Drück ihn nach, oder zieh ihn ab und sieh ihn dir an: [USB und Audio anschließen](/bauen/zusammenbau/frontpanel-anschliessen/#usb-und-audio).

Schnelle externe Laufwerke laufen an der Front grundsätzlich unsicherer als hinten. Das lange, dünne Kabel im Gehäuse ist bei hohem Tempo die Schwachstelle. Für sie sind die Buchsen direkt am Board die verlässlichere Wahl.

## Alles an einem Hub {#zu-viele-verbraucher}

Dann reicht der Strom nicht. Jeder Port liefert nur begrenzt:

<Bars title="Leistung je Anschluss ohne Aushandlung" unit=" W" rows={[["USB 2.0", 2.5, "500 mA bei 5 V"], ["USB 3.x, Typ A", 4.5, "900 mA bei 5 V"], ["USB-C mit 3 A", 15, "Nur wenn der Anschluss 3 A anbietet"]]} note="Mit USB Power Delivery ist mehr möglich, an PC-Anschlüssen ist das selten." />

Ein Hub ohne eigenes Netzteil teilt sich diese Leistung mit allen Geräten. Externe Festplatten ohne Netzteil brauchen beim Anlaufen besonders viel. Klickt die Platte und verschwindet dann, ist das der Grund. Sichere in dem Fall zuerst deine Daten, bevor du weiter testest: [Daten retten](/fehler/reparatur/daten-retten/). Abhilfe schafft ein Hub mit Netzteil oder das Verteilen der Geräte auf mehrere Ports am Board.

## Alles, überall, oder nach dem Standby {#energiesparen-abschalten}

Fallen Geräte an allen Ports aus, oder wachen Maus und Tastatur nach dem Standby nicht auf, legt Windows die Anschlüsse schlafen, und nicht jedes Gerät wacht sauber auf.

1. Geräte-Manager, „USB-Controller“, jeden **USB-Root-Hub** öffnen.
2. Reiter „Energieverwaltung“: Haken bei „Computer kann das Gerät ausschalten“ entfernen.
3. Energieoptionen, erweiterte Einstellungen, USB-Einstellungen, **Selektives USB-Energiesparen** deaktivieren.

Hilft das nicht, aktualisier den Chipsatztreiber von AMD oder Intel und das BIOS. Tritt der Ausfall nur unter Last auf, etwa beim Spielen, kommt auch das Netzteil in Frage. Hängt der PC schon vor dem Windows-Logo, zieh testweise alle USB-Geräte außer der Tastatur ab: Ein einzelnes Gerät kann den Start blockieren.

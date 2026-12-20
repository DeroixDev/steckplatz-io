---
title: "Kein Ton"
description: "Ausgabegerät, Treiber oder Frontanschluss."
updated: 2026-12-20
related:
  - /bauen/zusammenbau/frontpanel-anschliessen/
  - /bauen/erster-start/treiber-und-updates/
  - /fehler/anschluesse-und-netzwerk/usb-probleme/
---

## Ausgabegerät {#ausgabegeraet}

In neun von zehn Fällen spielt der PC den Ton ab, nur woanders. Jeder Monitor mit HDMI oder DisplayPort meldet sich als eigenes Ausgabegerät, auch wenn er keine Lautsprecher hat.

<Flow steps={[
["Auf das Lautsprechersymbol in der Taskleiste klicken", "Daneben den Pfeil öffnen und das Gerät wählen."],
["Testen", "Bewegt sich der Pegel neben dem Gerät, gibt Windows Ton aus."],
["Lautstärkemixer öffnen", "Rechtsklick auf das Symbol. Steht ein einzelnes Programm auf null oder auf einem anderen Gerät?"],
["Stecker prüfen", "Hinten gehört der Kopfhörer in die grüne Buchse."]
]} />

<Decide question="Was siehst du?" options={[
["Pegel bewegt sich, nichts zu hören", "Falsche Buchse oder falsches Gerät", "Anderes Ausgabegerät wählen, Kopfhörer am Handy testen, Lautstärke am Gerät selbst prüfen."],
["Pegel bewegt sich nicht", "Programm ist stumm", "Im Lautstärkemixer nachsehen und ein anderes Programm ausprobieren."],
["Kein Ausgabegerät gefunden", "Treiber oder BIOS", "Geräte-Manager öffnen. Im BIOS muss 'HD Audio Controller' eingeschaltet sein."],
["Ton nur vorn nicht", "Kabel zum Frontanschluss", "Siehe weiter unten."]
]} />

## Treiber {#treiber}

1. Geräte-Manager öffnen, Bereich "Audio, Video und Gamecontroller".
2. Rechtsklick auf den Audiotreiber, Gerät deinstallieren, Haken bei "Treiber entfernen".
3. Neu starten. Windows richtet einen einfachen Treiber ein.
4. Geht der Ton jetzt, war es der alte Treiber. Den passenden neuen gibt es auf der Supportseite deines Mainboards.

Dazu lohnt sich ein Neustart der Dienste, falls der Ton mitten im Betrieb verschwindet:

```powershell
Restart-Service Audiosrv -Force
```

Knackt oder stottert der Ton, probier unter Soundeinstellungen, Eigenschaften, ein anderes Format, zum Beispiel 24 Bit mit 48.000 Hz, und schalte "Audioverbesserungen" aus.

## Frontanschluss {#frontanschluss}

Ist hinten Ton da und vorn nicht, sitzt das Kabel vom Gehäuse falsch oder gar nicht. Es heißt **HD_AUDIO** oder AAFP und gehört unten links aufs Board. Verwechselt wird es mit USB 2.0, weil beide Stecker fast gleich aussehen:

<Diagram name="stecker" />

Bei HD Audio fehlt ein anderer Pin als bei USB 2.0. Wie du ihn erkennst, zeigt [USB und Audio anschließen](/bauen/zusammenbau/frontpanel-anschliessen/#usb-und-audio).

<Alert variant="info">
<AlertContent>
<AlertTitle>Headset mit einem Stecker</AlertTitle>

Ein vierpoliger Klinkenstecker vom Handy-Headset braucht am PC einen Y-Adapter für Kopfhörer und Mikrofon, sonst geht nur eins von beiden. USB-Headsets umgehen das Problem ganz und melden sich als eigenes Gerät. Fallen sie ständig aus, lies [USB-Geräte fallen aus](/fehler/anschluesse-und-netzwerk/usb-probleme/).

</AlertContent>
</Alert>

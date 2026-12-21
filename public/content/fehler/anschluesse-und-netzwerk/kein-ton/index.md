---
title: "Kein Ton"
published: 2026-12-20
description: "Ausgabegerät, Treiber oder Frontanschluss."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/frontpanel-anschliessen/
  - /bauen/erster-start/treiber-und-updates/
  - /fehler/anschluesse-und-netzwerk/usb-probleme/
sources:
  - title: "Microsoft: Audioprobleme in Windows beheben"
    url: "https://support.microsoft.com/en-us/windows/troubleshoot-audio-problems-in-windows-73025246-b61c-40fb-671a-2535c7cd56c8"
  - title: "Microsoft: Tastenkombinationen in Windows"
    url: "https://support.microsoft.com/de-de/windows/tastenkombinationen-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec"
---

Meistens spielt der PC den Ton ab, nur auf dem falschen Gerät. Jeder Monitor, der über HDMI oder DisplayPort hängt, meldet sich in Windows als eigenes Ausgabegerät, auch wenn er gar keine Lautsprecher hat. Nach einem Treiberupdate oder einem neuen Monitor springt die Ausgabe gern dorthin.

Die Windows-Taste mit Strg und V öffnet direkt die Auswahl der Ausgabegeräte, mit der Maus kommst du über das Lautsprechersymbol in der Taskleiste und den Pfeil neben dem Regler dorthin. Wähl dort deinen Kopfhörer oder die Lautsprecher und spiel etwas ab. Bewegt sich der Pegel neben dem Gerät, gibt Windows Ton aus. Hörst du trotzdem nichts, liegt es am Stecker oder am Gerät selbst: Hinten gehört der Kopfhörer in die grüne Buchse, nicht in die blaue oder rosa.

## Nur ein Programm ist stumm {#programm}

Hörst du Systemtöne, aber das Spiel oder den Sprachchat nicht, hat das Programm ein eigenes Ausgabegerät gewählt oder steht auf null. Rechtsklick auf das Lautsprechersymbol öffnet den Lautstärkemixer, dort steht jedes Programm einzeln. In Spielen und Chatprogrammen stellst du das Gerät in deren eigenen Einstellungen auf Standard.

## Hinten Ton, vorn nicht {#frontanschluss}

Dann sitzt das Kabel vom Gehäuse zum Mainboard falsch oder gar nicht. Es heißt **HD_AUDIO** oder AAFP und gehört unten links aufs Board. Verwechselt wird es mit USB 2.0, weil beide Stecker fast gleich aussehen. Bei HD Audio fehlt ein anderer Pin:

<Diagram name="stecker" />

Wie du die Stecker auseinanderhältst, zeigt [USB und Audio anschließen](/bauen/zusammenbau/frontpanel-anschliessen/#usb-und-audio). Sitzt er richtig, schalte in der Audiosoftware des Boards die Erkennung der vorderen Buchsen ein.

Ein Handy-Headset mit einem einzigen, vierpoligen Klinkenstecker braucht am PC oft einen Y-Adapter für Kopfhörer und Mikrofon, sonst geht nur eins von beiden.

## Kein Gerät in der Liste {#treiber}

Dann fehlt der Treiber, oder der Audiochip ist im BIOS abgeschaltet. Dort muss der HD Audio Controller eingeschaltet sein. Ist er an:

1. Geräte-Manager öffnen, Bereich „Audio, Video und Gamecontroller“.
2. Rechtsklick auf den Audiotreiber, Gerät deinstallieren, Haken bei „Treiber entfernen“.
3. Neu starten. Windows richtet einen einfachen Treiber ein.
4. Den passenden Treiber von der Supportseite deines Mainboards installieren.

Verschwindet der Ton mitten im Betrieb, startet dieser Befehl in einer PowerShell als Administrator den Audiodienst neu:

```powershell
Restart-Service Audiosrv -Force
```

Knackt oder stottert der Ton, probier in den Eigenschaften des Geräts ein anderes Format, etwa 24 Bit mit 48.000 Hz, und schalte die Audioverbesserungen aus. Klingen Bluetooth-Kopfhörer im Sprachchat plötzlich dumpf, ist das kein Fehler: Sobald ihr Mikrofon aktiv ist, schaltet Bluetooth auf eine schmalbandige Übertragung. Ein eigenes Mikrofon umgeht das.

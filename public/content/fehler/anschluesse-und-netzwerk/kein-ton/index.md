---
title: "Kein Ton"
description: "Ausgabegerät, Treiber oder Frontanschluss."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/frontpanel-anschliessen/
  - /bauen/erster-start/treiber-und-updates/
  - /fehler/anschluesse-und-netzwerk/usb-probleme/
sources:
  - title: "Microsoft: Audioprobleme in Windows beheben"
    url: "https://support.microsoft.com/en-us/windows/troubleshoot-audio-problems-in-windows-73025246-b61c-40fb-671a-2535c7cd56c8"
---

## Ausgabegerät {#ausgabegeraet}

<Facts items={[
["In 9 von 10 Fällen", "Falsches Ausgabegerät", "Ton läuft woanders"],
["Dauer", "2 Minuten", "für die erste Prüfung"],
["Typisch nach", "Treiberupdate", "oder neuem Monitor"],
["Defekt", "Sehr selten", "Soundchips fallen kaum aus"]
]} />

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

<Path title="Ausgabegerät umstellen" steps={["Klick auf das Lautsprechersymbol", "Pfeil neben dem Lautstärkeregler", "Gerät aus der Liste wählen"]} note="Noch schneller: Windows-Taste, Strg und V gleichzeitig öffnet die Auswahl direkt." />

<Causes items={[
["Ton geht an den Monitor", "oft", "Seit dem Anschluss eines Monitors über HDMI oder DisplayPort ist es still. Der Monitor hat keine oder leise Lautsprecher.", "Ausgabegerät auf Lautsprecher oder Kopfhörer zurückstellen."],
["Falsche Buchse", "oft", "Der Stecker sitzt in der blauen oder rosa Buchse statt in der grünen.", "Grüne Buchse hinten am Board nehmen."],
["Programm nutzt ein anderes Gerät", "manchmal", "Systemtöne sind zu hören, ein einzelnes Spiel oder der Sprachchat nicht.", "In den Einstellungen des Programms das Gerät festlegen oder auf Standard stellen."],
["Treiber fehlt oder ist beschädigt", "manchmal", "In der Liste steht kein Gerät oder nur ein unbekanntes.", "Audiotreiber von der Support-Seite des Boards installieren."],
["Frontanschluss nicht verbunden", "manchmal", "Hinten ist Ton, vorn nicht.", "Kabel vom Gehäuse am Anschluss für HD Audio prüfen."]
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

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Der Ton knackt oder setzt kurz aus.", "Das deutet auf eine überlastete Verarbeitung hin, oft durch einen Treiber. Aktualisier Chipsatz- und Grafiktreiber und teste einen anderen USB-Anschluss für das Headset."],
["Mein Mikrofon ist sehr leise.", "In den Soundeinstellungen unter Eingabe den Pegel anheben. Bei kombinierten Headset-Steckern an getrennten Buchsen brauchst du ein Y-Kabel."],
["Bluetooth-Kopfhörer klingen im Sprachchat dumpf.", "Sobald das Mikrofon der Kopfhörer aktiv ist, schaltet Bluetooth auf eine schmalbandige Übertragung. Ein eigenes Mikrofon oder ein Headset mit Funkempfänger umgeht das."],
["Brauche ich eine Soundkarte?", "Für fast alle nicht. Ein externes Gerät am USB-Anschluss ist sinnvoll, wenn die Buchsen am Board hörbar rauschen oder der Kopfhörer zu leise bleibt."]
]} />

---
title: "WLAN oder LAN langsam"
description: "Antennen, Treiber, Kabelkategorie und Router."
updated: 2026-12-21
related:
  - /bauen/erster-start/treiber-und-updates/
  - /kaufen/kaufberatung/mainboard-kaufen/
  - /fehler/anschluesse-und-netzwerk/usb-probleme/
sources:
  - title: "Wi-Fi Alliance: Einführung von Wi-Fi CERTIFIED 7"
    url: "https://wi-fi.org/news-events/newsroom/wi-fi-alliance-introduces-wi-fi-certified-7"
---

Erst messen, dann basteln. "Langsam" kann am PC liegen, am Router, an der Leitung oder an der Seite, die du gerade öffnest.

<Facts items={[
["Erste Probe", "Zweites Gerät", "am selben Ort testen"],
["Bei neuen PCs", "Antennen fehlen", "liegen noch im Karton"],
["Beste Lösung", "Netzwerkkabel", "wo immer es geht"],
["Dauer", "15 Minuten", "zum Eingrenzen"]
]} />

<Decide question="Teste mit dem Handy am selben Platz. Was passiert?" options={[
["Handy ist genauso langsam", "Nicht der PC", "Router neu starten, näher herangehen, beim Anbieter nach Störungen sehen."],
["Handy ist schnell, PC nicht", "Der PC", "Antennen, Treiber oder Kabel. Genau darum geht es hier."],
["PC per Kabel schnell, per WLAN langsam", "Funk", "Antennen und Standort prüfen, auf 5 oder 6 GHz wechseln."],
["Alles schnell, nur Downloads langsam", "Die Gegenstelle", "Spieleplattformen drosseln zu Stoßzeiten. In den Einstellungen eine andere Region wählen."]
]} />

## Antennen angeschlossen? {#antennen-angeschlossen}

Kein Witz, sondern die häufigste Ursache bei neuen PCs: Die beiden Antennen vom Mainboard liegen noch im Karton. Ohne sie funktioniert WLAN, aber nur im selben Zimmer.

- **Beide** Antennen anschrauben oder aufstecken.
- Nicht hinter dem Metallgehäuse verstecken, sondern oben auf den PC oder den Tisch stellen.
- Für Reichweite 5 GHz nehmen, für Tempo im selben Raum 6 GHz.

<Bars title="Was im Alltag ankommt" unit=" Mbit/s" rows={[["WLAN 2,4 GHz", 80, "Weit, aber langsam und störanfällig"], ["WLAN 5 GHz, ein Raum weiter", 500], ["WLAN 6 GHz, gleicher Raum", 1200], ["LAN 1 Gbit", 940], ["LAN 2,5 Gbit", 2350]]} note="Grobe Richtwerte unter guten Bedingungen." />

<Tabs title="Was hilft wobei" tabs={[
["Langsam", ["Tempo direkt am Router per Kabel messen: Kommt dort an, was du bezahlst?", "Im WLAN auf 5 oder 6 GHz wechseln", "Antenne des PCs auf den Tisch stellen statt hinter das Gehäuse", "Bei LAN die ausgehandelte Geschwindigkeit prüfen"]],
["Abbrüche", ["Treiber für WLAN oder LAN vom Hersteller des Chips installieren", "Energiesparen für den Netzwerkadapter abschalten", "Anderen Funkkanal im Router wählen", "Bei LAN ein anderes Kabel und einen anderen Port am Router probieren"]],
["Hoher Ping", ["Per Kabel verbinden, das ist der größte Schritt", "Downloads und Streams anderer Geräte im Haushalt beachten", "Repeater vermeiden, sie verdoppeln die Wartezeit", "Bleibt der Ping auch am Kabel hoch, liegt es am Anschluss oder am Spielserver"]]
]} />

## Kabel und Aushandlung {#kabel-und-aushandlung}

Ein LAN-Kabel hat acht Adern. Ist eine defekt, einigen sich PC und Router auf 100 Mbit/s, ohne etwas zu melden. So siehst du nach:

```powershell
Get-NetAdapter | Select Name, LinkSpeed, Status
```

| Anzeige | Bedeutet |
| --- | --- |
| 100 Mbps | Kabel oder Dose defekt, anderes Kabel testen |
| 1 Gbps | In Ordnung |
| 2.5 Gbps | In Ordnung, Router kann es ebenfalls |

Cat 5e genügt für 1 und meist auch für 2,5 Gbit/s. Cat 6 reicht zu Hause für alles. Cat 8 ist Geldverschwendung.

<Scale title="Ping einordnen" unit=" ms" max={150} note="Gemessen zum Spielserver. Wichtiger als der Wert ist, dass er stabil bleibt." zones={[
[20, "sehr gut", "good"],
[50, "gut, in jedem Spiel unauffällig", "ok"],
[100, "spürbar in schnellen Spielen", "warn"],
[150, "störend", "bad"]
]} />

## Treiber und Router {#treiber-und-router}

<Flow steps={[
["Treiber vom Hersteller", "Intel, Realtek oder MediaTek, über die Supportseite deines Mainboards."],
["Energiesparen des Adapters aus", "Geräte-Manager, Netzwerkadapter, Energieverwaltung."],
["Netzwerk zurücksetzen", "Einstellungen, Netzwerk und Internet, Erweiterte Netzwerkeinstellungen, Netzwerk zurücksetzen. WLAN-Kennwort bereithalten."],
["Zusatzprogramme entfernen", "'Gaming-Netzwerk-Optimierer' vom Mainboard bremsen öfter, als sie helfen."],
["Router aktualisieren", "Firmware, und beim WLAN einen freien Kanal wählen."]
]} />

Wird das Netzwerk gar nicht gefunden, fehlt meist der Treiber. Dann hilft ein zweiter PC oder das Handy per USB, wie unter [Windows installieren](/bauen/erster-start/windows-installieren/) beschrieben. Für Spiele und große Downloads bleibt das Kabel die beste Lösung. Ist Verlegen unmöglich, ist ein Mesh-System meist zuverlässiger als Powerline. Weitere Treiberquellen stehen unter [Treiber und Updates](/bauen/erster-start/treiber-und-updates/).

<Example title="Volle Balken, zähe Leitung">

Ein PC im Dachgeschoss hängt an einem WLAN-Repeater und zeigt volle Signalstärke. Trotzdem kommen nur wenige Megabit an, der Ping schwankt stark.

Die Balken zeigten die Verbindung zum Repeater. Dessen eigene Verbindung zum Router zwei Stockwerke tiefer war schlecht. Ein Repeater gehört auf halbe Strecke, dorthin, wo er selbst noch guten Empfang hat. Noch besser war hier ein Netzwerkkabel bis ins Dachgeschoss mit einem Zugangspunkt am Ende.

</Example>

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Sind Adapter für die Stromleitung eine Alternative?", "Manchmal. Sie hängen stark von der Elektroinstallation ab. Probier sie mit Rückgaberecht aus und miss nach."],
["Brauche ich für das Spielen das neueste WLAN?", "Nein. Spiele brauchen wenig Datenrate, aber eine stabile Verbindung. Ein Kabel schlägt jedes WLAN."],
["Der PC findet gar kein WLAN.", "Meist fehlt der Treiber oder die Antennen sind nicht angeschlossen. Lade den Treiber an einem anderen Gerät und übertrag ihn per USB-Stick."]
]} />

---
title: "WLAN oder LAN langsam"
description: "Antennen, Treiber, Kabelkategorie und Router."
updated: 2026-12-20
related:
  - /bauen/erster-start/treiber-und-updates/
  - /kaufen/kaufberatung/mainboard-kaufen/
  - /fehler/anschluesse-und-netzwerk/usb-probleme/
---

Erst messen, dann basteln. "Langsam" kann am PC liegen, am Router, an der Leitung oder an der Seite, die du gerade öffnest.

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

## Treiber und Router {#treiber-und-router}

<Flow steps={[
["Treiber vom Hersteller", "Intel, Realtek oder MediaTek, über die Supportseite deines Mainboards."],
["Energiesparen des Adapters aus", "Geräte-Manager, Netzwerkadapter, Energieverwaltung."],
["Netzwerk zurücksetzen", "Einstellungen, Netzwerk und Internet, Erweiterte Netzwerkeinstellungen, Netzwerk zurücksetzen. WLAN-Kennwort bereithalten."],
["Zusatzprogramme entfernen", "'Gaming-Netzwerk-Optimierer' vom Mainboard bremsen öfter, als sie helfen."],
["Router aktualisieren", "Firmware, und beim WLAN einen freien Kanal wählen."]
]} />

Wird das Netzwerk gar nicht gefunden, fehlt meist der Treiber. Dann hilft ein zweiter PC oder das Handy per USB, wie unter [Windows installieren](/bauen/erster-start/windows-installieren/) beschrieben. Für Spiele und große Downloads bleibt das Kabel die beste Lösung. Ist Verlegen unmöglich, ist ein Mesh-System meist zuverlässiger als Powerline. Weitere Treiberquellen stehen unter [Treiber und Updates](/bauen/erster-start/treiber-und-updates/).

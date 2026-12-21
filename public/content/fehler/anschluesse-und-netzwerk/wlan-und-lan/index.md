---
title: "WLAN oder LAN langsam"
published: 2026-12-20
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

Bei neuen PCs liegen die WLAN-Antennen oft noch im Karton des Mainboards. Ohne sie funktioniert das WLAN trotzdem, aber nur schwach und meist nur im selben Zimmer wie der Router. Bevor du Treiber suchst, schau hinten am PC nach, ob zwei kleine Antennen angeschraubt oder ein Antennenfuß angesteckt ist.

Ist das geklärt, mach einen Vergleich, der zwei Minuten dauert: Miss die Geschwindigkeit mit dem Handy an genau demselben Platz.

<Decide question="Was zeigt der Vergleich?" options={[
["Das Handy ist genauso langsam", "Nicht der PC", "Router neu starten, beim Anbieter nach Störungen sehen. Direkt am Router per Kabel messen: Kommt dort an, was du bezahlst?"],
["Das Handy ist schnell, der PC nicht", "Der PC", "Antennen, Standort und Treiber, siehe unten.", "#antennen-angeschlossen", "Weiter beim WLAN"],
["Per Kabel schnell, per WLAN langsam", "Die Funkstrecke", "Antenne frei aufstellen und das Band wechseln.", "#antennen-angeschlossen", "Weiter beim WLAN"],
["Per Kabel auch langsam", "Kabel oder Aushandlung", "Ein beschädigtes Kabel bremst, ohne einen Fehler zu melden.", "#kabel-und-aushandlung", "Weiter beim Kabel"],
["Alles schnell, nur Downloads langsam", "Die Gegenstelle", "Spieleplattformen und Server sind zu Stoßzeiten langsamer. In den Einstellungen des Launchers eine andere Downloadregion probieren."]
]} />

## WLAN: Antennen und Standort {#antennen-angeschlossen}

- **Beide** Antennen anschließen, nicht nur eine.
- Sie gehören nicht hinter das Metallgehäuse, sondern oben auf den PC oder mit Fuß auf den Tisch.
- **Für Reichweite 5 GHz, für Tempo im selben Raum 6 GHz.** 2,4 GHz kommt weit, ist aber langsam und störanfällig. 6 GHz gibt es mit Wi-Fi 6E und Wi-Fi 7, und nur, wenn PC und Router es beide können.

Volle Balken heißen nicht viel. Hängt der PC an einem Repeater, zeigen sie nur die Verbindung zum Repeater, nicht dessen Verbindung zum Router.

<Example title="Volle Balken, zähe Leitung">

Ein PC im Dachgeschoss hängt an einem WLAN-Repeater und zeigt volle Signalstärke. Trotzdem kommen nur wenige Megabit an, der Ping schwankt stark.

Der Repeater selbst hatte zwei Stockwerke über dem Router kaum noch Empfang. Ein Repeater gehört auf halbe Strecke, dorthin, wo er selbst noch gut empfängt. Noch besser war hier ein Netzwerkkabel bis unters Dach mit einem Zugangspunkt am Ende.

</Example>

Für Spiele und große Downloads bleibt das Kabel die beste Lösung, auch weil es die Wartezeit, den Ping, stabil hält. Ist Verlegen unmöglich, ist ein Mesh-System meist zuverlässiger als Adapter über die Stromleitung, deren Tempo stark von der Elektroinstallation abhängt. Probier sie mit Rückgaberecht aus und miss nach.

## LAN: Kabel und Aushandlung {#kabel-und-aushandlung}

Ein Netzwerkkabel hat acht Adern. Ist eine beschädigt, einigen sich PC und Router still auf 100 Mbit/s statt auf 1 Gbit/s. So siehst du, was ausgehandelt wurde, in einer PowerShell:

```powershell
Get-NetAdapter | Select Name, LinkSpeed, Status
```

| Anzeige | Bedeutet |
| --- | --- |
| 100 Mbps | Kabel, Stecker oder Dose defekt, anderes Kabel und anderen Port am Router testen |
| 1 Gbps | In Ordnung |
| 2.5 Gbps | In Ordnung, Router und PC können beide 2,5 Gbit/s |

Cat 5e genügt für 1 und meist auch für 2,5 Gbit/s. Cat 6 reicht zu Hause für alles. Teurere Kategorien bringen am PC nichts.

## Treiber und Router {#treiber-und-router}

Gilt der Abbruch oder die Langsamkeit für WLAN und Kabel gleichermaßen, oder hilft nichts von oben:

1. **Treiber vom Hersteller des Chips,** also Intel, Realtek oder MediaTek, über die Supportseite deines Mainboards.
2. **Energiesparen des Adapters aus:** Geräte-Manager, Netzwerkadapter, Reiter Energieverwaltung.
3. **Zusatzprogramme entfernen.** Netzwerk-Optimierer für Spieler, die manche Mainboards mitbringen, bremsen öfter, als sie helfen.
4. **Netzwerk zurücksetzen:** Einstellungen, Netzwerk und Internet, Erweiterte Netzwerkeinstellungen. WLAN-Kennwort bereithalten.
5. **Router aktualisieren** und im WLAN einen weniger belegten Kanal wählen.

Findet der PC gar kein Netzwerk, fehlt meist der Treiber. Lade ihn an einem anderen Gerät und übertrag ihn per USB-Stick, oder verbinde das Handy per USB und gib dessen Verbindung frei, wie unter [Windows installieren](/bauen/erster-start/windows-installieren/) beschrieben.

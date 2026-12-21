---
title: "WLAN und Netzwerk"
published: 2026-12-21
description: "Wi-Fi 7, 2,5-Gbit-LAN und wann das Kabel gewinnt."
updated: 2026-12-21
related:
  - /fehler/anschluesse-und-netzwerk/wlan-und-lan/
  - /kaufen/kaufberatung/mainboard-kaufen/
  - /kaufen/planung/bedarf-klaeren/
sources:
  - title: "Wi-Fi Alliance: Einführung von Wi-Fi CERTIFIED 7"
    url: "https://wi-fi.org/news-events/newsroom/wi-fi-alliance-introduces-wi-fi-certified-7"
  - title: "Intel: Ethernet-Controller I226-V, technische Daten"
    url: "https://www.intel.com/content/www/us/en/products/sku/210599/intel-ethernet-controller-i226v/specifications.html"
  - title: "Cisco: NBASE-T auf dem Weg zum Industriestandard"
    url: "https://blogs.cisco.com/networking/nbase-t-alliance-achieving-a-new-industry-standard"
---

Beim Netzwerk entscheidest du meist schon beim Mainboard. WLAN ist eingebaut oder nicht, der LAN-Anschluss schafft 1 oder 2,5 Gbit/s. Nachrüsten geht, kostet aber einen Steckplatz oder einen USB-Anschluss. Kläre deshalb vor dem Kauf, wie der PC ins Netz kommt.

## Kabel oder Funk {#kabel-oder-funk}

Ein Kabel liefert immer dasselbe Tempo und reagiert gleichmäßig schnell. Funk teilt sich die Luft mit allen anderen Geräten im Haus und mit den Netzen der Nachbarn. Wände, Decken und Abstand kosten Tempo. Für Spiele zählt dabei weniger die Höchstgeschwindigkeit als die Gleichmäßigkeit. Ein einzelner Aussetzer fällt mehr auf als ein paar Megabit weniger.

<Decide question="Wo steht dein PC?" options={[
["Im selben Raum wie der Router", "Kabel", "Ein Netzwerkkabel kostet wenig und ist die zuverlässigste Lösung. WLAN brauchst du dann nicht."],
["Ein oder zwei Räume weiter", "Kabel, wenn es sich verlegen lässt, sonst gutes WLAN", "Ein Board mit WLAN und zwei Antennen auf dem Tisch reicht meist. Liegt eine Netzwerkdose in der Wand, nimm sie."],
["Weit weg, mehrere Wände", "Kabel oder ein Zugangspunkt in der Nähe", "Mesh-Systeme oder ein Zugangspunkt per Kabel helfen mehr als der schnellste WLAN-Standard im PC.", "/fehler/anschluesse-und-netzwerk/wlan-und-lan/", "WLAN oder LAN langsam"]
]} />

## WLAN-Standards {#wlan-standards}

Auf Boards und Karten stehen die Namen der Wi-Fi Alliance. Wichtig ist vor allem, welche Frequenzbänder ein Standard nutzt. Das 6-GHz-Band ist das jüngste und am wenigsten überfüllte. Es reicht aber weniger weit als 5 GHz, weil Wände stärker dämpfen.

<Matrix title="Was die Standards können" corner="Standard" cols={["2,4 GHz", "5 GHz", "6 GHz", "Kanäle mit 320 MHz"]} rows={[
["Wi-Fi 5", "nein", "ja", "nein", "nein"],
["Wi-Fi 6", "ja", "ja", "nein", "nein"],
["Wi-Fi 6E", "ja", "ja", "ja", "nein"],
["Wi-Fi 7", "ja", "ja", "ja", "ja, nur im 6-GHz-Band"]
]} note="Kanäle mit 320 MHz gibt es nur in Ländern, die das 6-GHz-Band für WLAN freigeben." />

**Wi-Fi 7** ist seit Januar 2024 zertifiziert und bringt drei Neuerungen:

- **Kanäle mit 320 MHz.** Doppelt so breit wie bisher, aber nur im 6-GHz-Band.
- **Multi-Link Operation.** Ein Gerät kann gleichzeitig über mehrere Verbindungen senden und empfangen. Das soll Tempo, Reaktionszeit und Zuverlässigkeit verbessern.
- **4K-QAM.** Eine dichtere Codierung, die laut Wi-Fi Alliance rund 20 Prozent mehr Übertragungsrate bringt als die bisherige.

Alle drei wirken nur, wenn auch dein Router Wi-Fi 7 beherrscht. Mit einem älteren Router verbindet sich eine Wi-Fi-7-Karte nach dem älteren Standard. Kaufst du ein neues Board, ist Wi-Fi 7 trotzdem sinnvoll, weil du den Router meist früher tauschst als das Board.

<Example title="Wi-Fi 7 im PC, nichts gewonnen">

Ein neuer PC hat ein Board mit Wi-Fi 7. Die Geschwindigkeit im Netzwerktest ist genauso wie beim alten PC. Der Router im Flur ist sechs Jahre alt und beherrscht weder 6 GHz noch Wi-Fi 7.

Die Karte arbeitete im alten Standard. Erst mit einem neuen Router zeigte sich der Unterschied, und auch dann nur im selben Raum. Zwei Zimmer weiter war das 5-GHz-Band schneller als 6 GHz.

</Example>

## Schnelles LAN {#schnelles-lan}

Viele aktuelle Boards haben einen LAN-Anschluss mit 2,5 Gbit/s. Ein verbreiteter Chip dafür ist der I226-V von Intel. Der Standard dahinter heißt NBASE-T. Er ist so gebaut, dass vorhandene Kabel der Kategorie 5e oder 6 bis 100 Meter weiter genutzt werden können.

Ob du davon etwas merkst, hängt vom anderen Ende ab. Ist dein Internetanschluss langsamer als 1 Gbit/s, bremst er, nicht der PC. Spürbar wird schnelles LAN bei Übertragungen im eigenen Netz, etwa zu einem Netzwerkspeicher. Dafür müssen Router oder Switch und das Gerät am anderen Ende ebenfalls 2,5 Gbit/s können.

<Checklist id="netzwerk-kauf" title="Beim Boardkauf abhaken" items={[
"WLAN eingebaut, wenn kein Kabel zum PC führt",
"Antennen liegen bei und lassen sich auf den Tisch stellen",
"WLAN-Standard passt zum Router, den du hast oder kaufen willst",
"LAN mit 2,5 Gbit/s, wenn du einen Netzwerkspeicher nutzt oder planst",
"Treiber für WLAN und LAN auf der Support-Seite des Boards vorhanden"
]} />

<Rule text="Der schnellste Standard im PC bringt nichts, wenn der Router oder die Wand dazwischen bremst. Das Kabel schlägt jedes WLAN." />

Läuft das Netz trotzdem langsam oder bricht ab, hilft die Prüfliste unter [WLAN oder LAN langsam](/fehler/anschluesse-und-netzwerk/wlan-und-lan/). Welche Boards was mitbringen, vergleichst du unter [Mainboard kaufen](/kaufen/kaufberatung/mainboard-kaufen/).

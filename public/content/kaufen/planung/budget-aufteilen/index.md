---
title: "Budget sinnvoll aufteilen"
description: "Wie viel Anteil Grafikkarte, CPU und Rest je nach Zweck bekommen."
updated: 2026-12-20
related:
  - /kaufen/planung/teileliste-erstellen/
  - /kaufen/preise-und-deals/deals-erkennen/
  - /kaufen/beispiel-builds/gaming-wqhd/
sources:
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
  - title: "ComputerBase: Speicherpreise im Check, Dezember 2026"
    url: "https://www.computerbase.de/news/storage/speicherpreise-im-check-zum-jahresende-gibt-es-neue-hoechststaende.100831/"
---

Die alte Faustregel "die Hälfte für die Grafikkarte" passt gerade nicht mehr. Arbeitsspeicher und SSDs verschlingen Ende 2026 einen Anteil, der früher undenkbar war. Für die Aufteilung heißt das: Es bleibt weniger übrig, also muss der Rest besser sitzen.

## Aufteilung nach Einsatzzweck {#aufteilung-nach-einsatzzweck}

<Diagram name="budget" />

Betrachte die Werte als Startpunkt. Weicht ein Teil um ein paar Prozentpunkte ab, ist das kein Problem. Weicht es um das Doppelte ab, solltest du wissen, warum.

Rechne außerdem dazu, was gern vergessen wird: Windows, falls keine Lizenz da ist, ein WLAN-Adapter, wenn das Board keinen hat, Monitorkabel, Versand.

<Matrix title="Was mehr Geld an welcher Stelle bringt" corner="Mehr Geld für" cols={["Mehr FPS", "Leiser", "Länger nutzbar"]} rows={[
["Grafikkarte", "ja", "teils", "ja"],
["Prozessor", "teils", "nein", "ja"],
["RAM über 32 GB", "nein", "nein", "teils"],
["Mainboard", "nein", "nein", "teils"],
["Schnellere SSD", "nein", "nein", "nein"],
["Netzteil", "nein", "ja", "ja"],
["Gehäuse und Lüfter", "nein", "ja", "ja"],
["CPU-Kühler", "nein", "ja", "teils"]
]} note="Gilt für einen Spiele-PC, bei dem die Grundausstattung schon stimmt." />

Die Tabelle zeigt, warum sich die Aufteilung nach deinem Ziel richtet. Wer vor allem Ruhe will, gibt an anderen Stellen Geld aus als jemand, der jedes Bild mitnehmen möchte.

## Wo Sparen nicht schadet {#wo-sparen-nicht-schadet}

- **Mainboard.** Ein solides Mittelklasse-Board liefert dieselben FPS wie eines für den dreifachen Preis.
- **CPU-Kühler.** Gute Turmkühler gibt es ab rund 35 Euro.
- **RAM-Takt und Beleuchtung.** DDR5-6000 CL36 statt CL30 merkst du kaum, den Preisunterschied schon.
- **SSD-Generation.** PCIe 4.0 reicht. PCIe 5.0 zahlst du fast immer umsonst.
- **Gehäuse.** Für 60 bis 80 Euro gibt es luftige Modelle mit brauchbaren Lüftern.

<Example title="Das Board für die Vitrine">

Eine Liste enthält ein Mainboard der Oberklasse, dazu eine Grafikkarte der unteren Mittelklasse. Begründung: Das Board sei die Grundlage, da dürfe man nicht sparen.

Mit einem soliden Board der Mittelklasse wäre genug Geld für die nächstgrößere Grafikkarte frei geworden, also für rund ein Drittel mehr Bildrate. Das teure Board hätte kein einziges Bild gebracht.

</Example>

## Wo Sparen teuer wird {#wo-sparen-teuer-wird}

- **Netzteil.** Es versorgt alles andere. Nimm ein geprüftes Modell mit langer Garantie, siehe [Netzteil kaufen](/kaufen/kaufberatung/netzteil-kaufen/).
- **RAM als Einzelriegel.** Die gesparten Euro bezahlst du mit Rucklern.
- **VRAM.** Eine Karte mit 8 GB altert deutlich schneller als dieselbe mit 16 GB.
- **SSD-Größe.** Windows, Programme und drei große Spiele füllen 500 GB. Nimm mindestens 1 TB.

<Alert variant="update">
<AlertContent>
<AlertTitle>Wenn das Geld nicht reicht</AlertTitle>

Streich zuerst Beleuchtung und Optik, dann eine Stufe bei der CPU, dann bei der Grafikkarte. Die Grafikkarte lässt sich später am einfachsten tauschen, Netzteil und Board am schwersten.

</AlertContent>
</Alert>

Eine Alternative für kleine Budgets ist eine Plattform mit DDR4. Ein Kit mit 32 GB kostete laut ComputerBase am 15. Dezember 2026 rund 241 Euro statt 520 bis 680 Euro für DDR5. Die [Preisseite](/preise/) nutzt eine andere Quelle und einen anderen Stichtag, deshalb weichen die Zahlen dort leicht ab. Wann sich das lohnt, zeigt der [Build für Full HD](/kaufen/beispiel-builds/gaming-full-hd/).

<Bars title="32 GB RAM, Mitte Dezember 2026" unit=" €" rows={[["DDR4-Kit", 241, "G.Skill Aegis, September 2025: 69 €"], ["DDR5-Kit, günstig", 519, "Patriot Viper Venom, September 2025: 87 €"], ["DDR5-Kit, mit Beleuchtung", 679, "G.Skill Trident Z5 Neo RGB, September 2025: 122 €"]]} note="Preise laut ComputerBase vom 15. Dezember 2026." />

## Drei Budgets, drei Schwerpunkte {#drei-budgets-drei-schwerpunkte}

Feste Eurobeträge veralten in Wochen. Die Logik dahinter bleibt.

<Tiers pick="Mittelklasse" items={[
["Knappes Budget", "Full HD, mittlere bis hohe Details", ["Sechs Kerne reichen völlig", "Das meiste Geld in die Grafikkarte", "16 GB als zwei Riegel, wenn 32 nicht drin sind", "Einfaches, aber geprüftes Netzteil", "Günstiges Gehäuse mit Gitterfront"]],
["Mittelklasse", "WQHD mit hoher Bildrate", ["Sechs bis acht Kerne", "Grafikkarte mit mindestens 12 GB", "32 GB RAM", "Netzteil mit Reserve für die nächste Karte", "Leiser Turmkühler"]],
["Oberklasse", "4K oder sehr hohe Bildraten", ["Prozessor mit viel Cache", "Grafikkarte der Spitzenklasse, sie darf die Hälfte kosten", "Gehäuse und Kühlung für 400 Watt Abwärme", "Der Monitor muss dazu passen, sonst verpufft es"]]
]} />

<Rule text="Kauf kein Teil, dessen Stärke ein anderes Teil in deinem PC nicht ausnutzen kann." />

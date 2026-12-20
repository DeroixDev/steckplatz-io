---
title: "Build: Gaming in 4K"
description: "Viel GPU, vernünftiger Rest."
updated: 2026-12-20
related:
  - /kaufen/beispiel-builds/gaming-wqhd/
  - /grundlagen/leistung/aufloesung-und-upscaling/
  - /kaufen/kaufberatung/netzteil-kaufen/
sources:
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
---

<Model3d poster="build-4k" build={{ case: "eatx-mesh", cooler: "turm", card: "premium-3", fans: "premium" }} air caption="Große Karte, viel Luft. Zum Vergleich kannst du den ganzen PC auf der 3D-Seite umbauen." />

## Anforderungen {#anforderungen}

3840 x 2160 mit 60 FPS und mehr, Raytracing eingeschaltet, Upscaling auf Quality. In 4K bremst fast immer die Grafikkarte. Deshalb gilt: so viel Karte wie möglich, beim Rest vernünftig bleiben.

## Teileliste und Begründung {#teileliste-und-begruendung}

<PartsList note="Einzelpreise laut GameStar, Stand Oktober und November 2026. Gegenüber der dortigen High-End-Liste haben wir RAM, SSD und Board eine Stufe kleiner gewählt. Ohne Windows, Monitor und Versand." rows={[
["Grafikkarte", "GeForce RTX 5070 Ti 16 GB", "Genug Leistung für 4K mit DLSS Quality. Die RX 9070 XT ist deutlich günstiger und vor allem ohne Raytracing nah dran.", 1429],
["Arbeitsspeicher", "32 GB DDR5-6000 CL36, 2 x 16 GB", "Schnellerer RAM bringt in 4K praktisch nichts.", 499],
["Prozessor", "Ryzen 7 9800X3D", "Für 4K reichlich. Der 7800X3D für unter 300 € ist ebenso vertretbar.", 359],
["SSD", "2 TB NVMe, PCIe 4.0", "PCIe 5.0 kostet mehr und verkürzt Ladezeiten kaum.", 311],
["Mainboard", "B850 mit WLAN", "Ein X870E für über 280 € liefert dieselben FPS.", 172],
["Netzteil", "850 W, 80 PLUS Gold, ATX 3.x", "Eigener 12V-2x6-Anschluss, Reserve für Lastspitzen.", 123],
["Kühler", "Großer Doppelturm", "Sehr leise. Ein Modell für 40 € tut es auch.", 119],
["Gehäuse", "Midi-Tower mit 140er Lüftern", "Mindestens 340 mm Platz für die Karte.", 91]
]} />

<Bars title="Wo sich die letzten Euro lohnen" unit=" €" note="Mehrkosten gegenüber der Liste oben, gerechnet mit Preisen aus derselben Quelle." rows={[["Zur RTX 5080", 570, "Spürbar mehr FPS, wenn auch teuer erkauft"], ["Zu X870E", 114, "Keine FPS, mehr Anschlüsse"], ["Zu DDR5-6400", 150, "In 4K nicht messbar"], ["Zur PCIe-5.0-SSD", 88, "Im Spiel nicht zu merken"]]} />

## Sinnvolle Erweiterungen {#sinnvolle-erweiterungen}

- **Nichts, erst einmal.** Dieser PC hat keine offensichtliche Schwachstelle.
- **[Undervolting](/bauen/optimieren/undervolting/) der Grafikkarte** senkt Verbrauch und Lärm, ohne etwas zu kosten.
- **Zweite SSD**, wenn die Sammlung wächst.

Was Upscaling in 4K ausmacht und warum Quality meist reicht, zeigt [Auflösung, Upscaling und Frame Generation](/grundlagen/leistung/aufloesung-und-upscaling/). Beim Stromstecker der Karte lohnt sich Sorgfalt: [vollständig einstecken](/bauen/zusammenbau/grafikkarte-einbauen/#stromstecker-vollstaendig-einstecken).

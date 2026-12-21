---
title: "Build: Gaming in WQHD"
description: "Der Punkt mit dem besten Verhältnis aus Bild und Preis."
updated: 2026-12-20
related:
  - /kaufen/beispiel-builds/gaming-4k/
  - /kaufen/beispiel-builds/gaming-full-hd/
  - /kaufen/kaufberatung/monitor-kaufen/
sources:
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
  - title: "Caseking: Preisentwicklung RTX 5000 und RX 9000"
    url: "https://www.caseking.de/blog/rx-9000-und-rtx-5000-preisentwicklung"
---

<Model3d poster="build-wqhd" build={{ case: "atx-mesh", cooler: "turm", card: "premium-2", fans: "premium" }} air caption="Midi-Tower mit offener Front und Doppelturm, der Standardaufbau für WQHD." />

<Facts items={[
["Ziel", "2560 × 1440", "hohe Details"],
["Bildrate", "100 bis 144 FPS", "mit Upscaling auch mehr"],
["Leistungsaufnahme", "350 bis 420 W", "unter Last, geschätzt"],
["Passt zu", "27 Zoll, 144 bis 180 Hz", "IPS oder OLED"]
]} />

## Anforderungen {#anforderungen}

2560 x 1440 bei hohen Details und 100 bis 144 FPS, in sehr aufwendigen Spielen mit Upscaling. Dazu Browser, Chat und Musik nebenher. Der PC soll aufrüstbar sein, deshalb geht es hier auf <GlossaryTooltip termKey="am5">AM5</GlossaryTooltip>.

## Teileliste und Begründung {#teileliste-und-begruendung}

<PartsList note="Zusammenstellung und Preise angelehnt an GameStar, Stand Oktober und November 2026. Ohne Windows, Monitor und Versand. Grafikkarten und RAM sind seither teils teurer geworden." rows={[
["Grafikkarte", "Radeon RX 9070 GRE 12 GB", "Solide WQHD-Klasse. Preis laut GameStar vom 16. November. Alternative: GeForce RTX 5070, am 8. Dezember bei Caseking ab 827 €.", 792],
["Arbeitsspeicher", "32 GB DDR5-6000 CL36, 2 x 16 GB", "CL30 bringt kaum mehr und kostet deutlich extra.", 499],
["SSD", "2 TB NVMe, PCIe 4.0", "Platz für die Spielesammlung. Mit 1 TB sparst du über 100 €.", 311],
["Prozessor", "Ryzen 7 7800X3D", "Acht Kerne mit großem Cache. Hält auch die nächste Grafikkarte aus.", 274],
["Mainboard", "B850 mit WLAN", "Drei M.2-Slots, Flashback, genug USB.", 172],
["Netzteil", "650 W, 80 PLUS Gold, ATX 3.x", "Für die Karte passend. Mit Blick auf später sind 750 W klug.", 101],
["Gehäuse", "Airflow-Gehäuse mit vier bis fünf Lüftern", "Lüfter schon dabei, das spart Geld.", 80],
["Kühler", "Guter Turmkühler", "Die CPU bleibt sparsam, der Kühler leise.", 56]
]} />

**Warum nicht die größere Karte?** Der Abstand zur RX 9070 XT mit 16 GB ist geschrumpft: Sie kostete am 8. Dezember bei Caseking ab 840 €, die GRE in dieser Liste stammt mit 792 € von Mitte November. Vergleich vor dem Kauf beide Preise am selben Tag. Liegen sie weniger als 100 Euro auseinander, nimm die XT. Wer Raytracing nutzt oder fünf Jahre plant, ist mit ihr ohnehin besser dran. Das Geld dafür lässt sich bei der CPU teilweise einsparen: Der Ryzen 5 7500X3D hat sechs statt acht Kerne, aber denselben großen Cache wie der 7800X3D. Beide Teile findest du auch im [PC-Planer](/planer/).

Ob sich der Aufpreis lohnt, rechnest du mit dem Vergleich [FPS pro Euro](/kaufen/kaufberatung/grafikkarte-kaufen/#fps-pro-euro) nach.

## Sinnvolle Erweiterungen {#sinnvolle-erweiterungen}

- **Grafikkarte** nach drei bis vier Jahren. CPU und Netzteil bleiben.
- **CPU** gegen eine spätere AM5-Generation, ohne Board und RAM zu wechseln.
- **Monitor:** Mit 60 Hz verschenkst du diesen PC. Passende Modelle beschreibt [Monitor kaufen](/kaufen/kaufberatung/monitor-kaufen/).

Prüf deine eigene Variante im [PC-Planer](/planer/), bevor du bestellst.

<Timeline title="Ein möglicher Weg für die nächsten Jahre" items={[
["Heute", "Bau wie in der Liste", "Alle Slots und das Netzteil haben Reserve."],
["Nach 1 bis 2 Jahren", "Zweite SSD", "Sobald die erste zu drei Vierteln voll ist."],
["Nach 3 bis 4 Jahren", "Grafikkarte", "Der Sprung, den du am stärksten spürst. Länge und Stecker vorher prüfen."],
["Nach 5 Jahren", "Prozessor auf demselben Sockel", "BIOS aktualisieren, CPU tauschen, weiterspielen."]
]} />

## Stellschrauben {#stellschrauben}

<Tabs tabs={[
["Günstiger", ["Grafikkarte eine Stufe kleiner und Upscaling nutzen", "Board ohne WLAN", "SSD mit 1 statt 2 TB, später ergänzen", "Nicht sparen an Netzteil und RAM-Menge"]],
["Stärker", ["Zuerst die Grafikkarte, sie bringt am meisten", "Dann ein Prozessor mit Zusatzcache für höhere niedrigste Bildraten", "Netzteil dabei eine Stufe größer wählen"]],
["Leiser", ["Kartenmodell nach Lautstärketests auswählen", "Doppelturmkühler statt Einzelturm", "Lüfterkurven nach dem Bau einstellen", "Grafikkarte leicht untervolten"]]
]} />

<Rule text="WQHD mit 144 Hertz ist die Klasse mit dem besten Verhältnis aus Bildqualität, Bildrate und Preis." by="Einordnung" />

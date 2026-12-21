---
title: "Grafikkarte (GPU)"
description: "Was die GPU berechnet und welche Werte ihre Leistung bestimmen."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/grafikkarte-kaufen/
  - /grundlagen/leistung/vram/
  - /bauen/zusammenbau/grafikkarte-einbauen/
sources:
  - title: "Gamers Nexus: RTX 5090 an PCIe 5.0, 4.0 und 3.0 im Vergleich"
    url: "https://gamersnexus.net/index%2Ephp/gpus/nvidia-rtx-5090-pcie-50-vs-40-vs-30-x16-scaling-benchmarks"
---

<Model3d swap="card" caption="Vier Karten im selben PC: kurz und schlicht bis lang und schwer. Tausch sie durch und achte auf den Platz." />

<Facts items={[
["Anteil am Gaming-PC", "30 bis 45 %", "der größte Einzelposten"],
["Steckplatz", "PCIe x16", "der oberste lange Slot"],
["Strom", "bis über 300 W", "eigene Kabel vom Netzteil"],
["Bildausgänge", "DisplayPort und HDMI", "immer an der Karte, nicht am Board"]
]} />

## Aufgabe der GPU {#aufgabe-der-gpu}

Die Grafikkarte berechnet das Bild. Bei 4K sind das 8,3 Millionen Pixel, bei 100 FPS also über 800 Millionen Pixel pro Sekunde. Für jeden davon laufen kleine Programme, die Shader. Weil alle Pixel ähnlich berechnet werden, hat eine <GlossaryTooltip termKey="gpu">GPU</GlossaryTooltip> tausende einfache Recheneinheiten statt weniger schlauer Kerne.

Darum ist sie auch außerhalb von Spielen nützlich: beim Rendern in 3D, bei Effekten im Videoschnitt und bei lokaler KI. Feste Schaltkreise für Raytracing, Videokodierung und Matrixrechnung nehmen ihr dabei Arbeit ab.

## Raytracing, Upscaling und Zwischenbilder {#raytracing-upscaling-und-zwischenbilder}

Drei Begriffe tauchen in jedem Test auf. Sie beschreiben drei völlig verschiedene Dinge, werden aber gern in einen Topf geworfen.

<Tabs tabs={[
["Raytracing", ["Berechnet Licht, Schatten und Spiegelungen, indem es einzelne Lichtstrahlen verfolgt", "Sieht realistischer aus, kostet aber viel Leistung", "Pathtracing ist die Vollversion davon und nur mit sehr starken Karten flüssig", "Lässt sich in fast jedem Spiel abschalten"]],
["Upscaling", ["Das Spiel rechnet in niedrigerer Auflösung, ein Algorithmus rechnet das Bild hoch", "Heißt je nach Hersteller DLSS, FSR oder XeSS", "In der Stufe Qualität bei WQHD und 4K kaum vom Original zu unterscheiden", "Bringt echte zusätzliche Bilder und senkt die Reaktionszeit"]],
["Zwischenbilder", ["Auch Frame Generation genannt: Die Karte erfindet Bilder zwischen zwei echten", "Das Bild wirkt flüssiger, die Steuerung reagiert aber nicht schneller", "Sinnvoll erst, wenn ohne schon rund 60 FPS anliegen", "In Benchmarks getrennt ausweisen lassen, sonst vergleichst du Äpfel mit Birnen"]]
]} />

Die Feinheiten stehen unter [Auflösung und Upscaling](/grundlagen/leistung/aufloesung-und-upscaling/).

## Speichermenge und Bandbreite {#speichermenge-und-bandbreite}

Beim <GlossaryTooltip termKey="vram">VRAM</GlossaryTooltip> gibt es zwei Fragen:

- **Wie viel passt hinein?** Das entscheidet, ob hohe Texturen überhaupt gehen. Reicht es nicht, ruckelt es oder Texturen werden matschig.
- **Wie schnell kommt es heraus?** Die Bandbreite ergibt sich aus Speichertyp und Breite der Anbindung. Hohe Auflösungen brauchen viel davon.

Ein Trugschluss: Mehr VRAM macht eine Karte nicht schneller. Es verhindert nur, dass sie einbricht. Wie viel du brauchst, kannst du unter [Wie viel VRAM ist genug?](/grundlagen/leistung/vram/) selbst durchspielen.

## Referenzdesign und Herstellermodelle {#referenzdesign-und-herstellermodelle}

Nvidia, AMD und Intel entwickeln den Chip. Karten daraus bauen Firmen wie Asus, MSI, Sapphire oder Gigabyte. Der Chip ist derselbe, der Rest unterscheidet sich:

<Compare sides={[
["Günstiges Modell", ["Gleicher Chip, gleiche VRAM-Menge", "Oft kürzer und leichter", "Beim Preis pro FPS meist vorn"], ["Kleinerer Kühler, dadurch lauter", "Einfachere Lüfter"]],
["Teures Modell", ["Leiser und kühler unter Last", "Oft zwei BIOS-Varianten", "Wenige Prozent mehr Takt"], ["Braucht drei Slots und viel Länge", "Aufpreis reicht manchmal fast für die nächste Chipklasse"]]
]} />

Die Reihenfolge beim Kauf ist deshalb: erst Chip, dann Preis, dann Lautstärke im Test, dann Maße. Das Design kommt zum Schluss.

| Bezeichnung | Bedeutung |
| --- | --- |
| Board Power, TGP, TBP | Verbrauch der ganzen Karte, wichtig fürs Netzteil |
| Boost-Takt | Typischer Takt unter Last, kein Höchstwert |
| Shader, CUDA-Kerne, Xe-Kerne | Nur innerhalb einer Baureihe vergleichbar |
| PCIe 5.0 x8 oder x16 | Breite der Verbindung, meist unkritisch |

Ob die schmalere Anbindung kleiner Karten stört, klärt [PCIe: Generationen und Lanes](/grundlagen/kompatibilitaet/pcie-lanes/).

## Anschlüsse am Slotblech {#anschluesse-am-slotblech}

Die meisten Karten haben drei DisplayPort-Buchsen und einen HDMI-Anschluss. Für den Monitor am Schreibtisch ist DisplayPort die sichere Wahl, weil er hohe Bildraten ohne Tricks überträgt. HDMI brauchst du für Fernseher. Welche Version was schafft, steht unter [Stecker und Anschlüsse](/grundlagen/kompatibilitaet/stecker-und-anschluesse/).

Die Karte hängt nur am Slot und an zwei oder drei Schrauben am Slotblech. Schwere Modelle biegen sich mit der Zeit sichtbar nach unten. Eine kleine Stütze, die vielen Karten beiliegt, nimmt das Gewicht vom Slot.

<Myths items={[
["Werksübertaktete Modelle sind deutlich schneller", "falsch", "Der Vorsprung liegt meist bei ein bis drei Prozent. Du zahlst für den besseren Kühler, nicht für mehr Tempo."],
["Eine neue Karte braucht ein neues Mainboard", "falsch", "PCIe ist abwärtskompatibel. Eine aktuelle Karte läuft auch in einem Board mit PCIe 3.0, bei Modellen mit vollen 16 Lanes fast ohne Verlust."],
["Eine durchhängende Karte ist nur ein Schönheitsfehler", "teils", "Meist ja. Bei sehr schweren Karten kann über Jahre aber der Slot oder die Platine leiden. Eine Stütze kostet wenig."],
["Zwei Karten sind schneller als eine", "falsch", "Gespanne aus zwei Karten werden von Spielen seit Jahren nicht mehr unterstützt."]
]} />

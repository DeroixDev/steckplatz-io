---
title: "Grafikkarte (GPU)"
description: "Was die GPU berechnet und welche Werte ihre Leistung bestimmen."
updated: 2026-12-20
related:
  - /kaufen/kaufberatung/grafikkarte-kaufen/
  - /grundlagen/leistung/vram/
  - /bauen/zusammenbau/grafikkarte-einbauen/
---

<Model3d swap="card" caption="Vier Karten im selben PC: kurz und schlicht bis lang und schwer. Tausch sie durch und achte auf den Platz." />

## Aufgabe der GPU {#aufgabe-der-gpu}

Die Grafikkarte berechnet das Bild. Bei 4K sind das 8,3 Millionen Pixel, bei 100 FPS also über 800 Millionen Pixel pro Sekunde. Für jeden davon laufen kleine Programme, die Shader. Weil alle Pixel ähnlich berechnet werden, hat eine <GlossaryTooltip termKey="gpu">GPU</GlossaryTooltip> tausende einfache Recheneinheiten statt weniger schlauer Kerne.

Darum ist sie auch außerhalb von Spielen nützlich: beim Rendern in 3D, bei Effekten im Videoschnitt und bei lokaler KI. Feste Schaltkreise für Raytracing, Videokodierung und Matrixrechnung nehmen ihr dabei Arbeit ab.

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

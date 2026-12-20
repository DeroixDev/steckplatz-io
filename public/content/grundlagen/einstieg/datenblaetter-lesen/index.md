---
title: "Datenblätter richtig lesen"
description: "Welche Angaben zählen und welche nur Marketing sind."
updated: 2026-12-20
related:
  - /kaufen/planung/teileliste-erstellen/
  - /grundlagen/leistung/benchmarks-lesen/
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
---

Ein Datenblatt beantwortet zwei verschiedene Fragen: Passt das Teil in meinen PC? Und wie gut ist es? Für die erste Frage ist es perfekt. Für die zweite taugt es nur begrenzt, dafür gibt es Tests.

## Angaben, die wirklich zählen {#angaben-die-wirklich-zaehlen}

Das sind die Werte, an denen ein Build scheitert, wenn du sie übersiehst:

| Bauteil | Muss passen | Sagt etwas über Qualität |
| --- | --- | --- |
| Prozessor | <GlossaryTooltip termKey="sockel">Sockel</GlossaryTooltip>, höchste Leistungsaufnahme | Kerne, Cache, Grafikeinheit |
| Mainboard | Sockel, RAM-Typ, Format | Zahl der M.2-Slots, <GlossaryTooltip termKey="vrm">VRM</GlossaryTooltip>, Anschlüsse |
| RAM | DDR-Generation, Höhe | Datenrate und <GlossaryTooltip termKey="cl">CL</GlossaryTooltip> zusammen |
| Grafikkarte | Länge, Dicke in Slots, Stromstecker | VRAM, Chip, Board Power |
| SSD | M.2-Länge, <GlossaryTooltip termKey="nvme">NVMe</GlossaryTooltip> oder SATA | TBW, Speichertyp, Controller |
| Netzteil | Leistung, Stecker, Länge | Garantie, Schutzschaltungen |
| Gehäuse | Boardformat, Kartenlänge, Kühlerhöhe | Front, mitgelieferte Lüfter |
| Kühler | Sockel, Höhe | Größe des Lamellenpakets, Tests |

## Typische Marketingzahlen {#typische-marketingzahlen}

- **Bis zu 5,7 GHz.** Das ist der höchste Takt eines einzelnen Kerns für kurze Zeit. Unter Last auf allen Kernen liegt er niedriger.
- **Bis zu 14.000 MB/s.** Das schafft die SSD bei einer einzigen riesigen Datei, solange ihr Puffer reicht. Beim Starten von Windows spielt es kaum eine Rolle.
- **TDP 65 W.** Bei vielen Prozessoren ist das nicht der Höchstverbrauch. Was dahintersteckt, erklärt [TDP, Leistungsaufnahme und Stromkosten](/grundlagen/leistung/tdp-und-verbrauch/).
- **OC Edition.** Einige Prozent mehr Takt ab Werk. In Spielen sind das oft ein bis zwei FPS.
- **Bis zu 8-mal mehr FPS.** Solche Balken enthalten fast immer Frame Generation. Das ist nicht dieselbe Art FPS, siehe [Upscaling und Frame Generation](/grundlagen/leistung/aufloesung-und-upscaling/).
- **1 ms Reaktionszeit.** Bei Monitoren mit so starker Übersteuerung gemessen, dass das Bild dabei Geistersäume zeigt.

<Alert variant="update">
<AlertContent>
<AlertTitle>Die zwei Wörter "bis zu"</AlertTitle>

Steht "bis zu" davor, beschreibt die Zahl den günstigsten Moment. Frag dich immer: Wie lange hält das Teil diesen Wert, und unter welcher Bedingung?

</AlertContent>
</Alert>

## Ein Datenblatt Zeile für Zeile {#ein-datenblatt-zeile-fuer-zeile}

Nehmen wir eine Grafikkarte der Mittelklasse. So liest du die Zeilen:

<Flow title="Grafikkarte, von wichtig nach unwichtig" steps={[
["Länge 304 mm, 2,5 Slots", "Mit dem Gehäuse vergleichen. Ein Radiator oder Lüfter in der Front kostet dort Platz."],
["Board Power 250 W, 1 x 12V-2x6", "Bestimmt Netzteil und Kabel. Die Empfehlung des Herstellers steht eine Zeile tiefer."],
["12 GB GDDR7, 192 Bit", "Menge entscheidet, welche Texturen passen. Speichertyp und Breite ergeben zusammen die Bandbreite."],
["Boost-Takt 2.542 MHz", "Nur innerhalb derselben Chipfamilie vergleichbar."],
["RGB, Backplate, Designname", "Geschmackssache, keine Leistung."]
]} />

Miss nach, statt zu raten, wenn es eng wird. Wie Länge, Höhe und Radiator zusammenspielen, zeigt [Formfaktoren und Einbaumaße](/grundlagen/kompatibilitaet/formfaktoren-und-masse/).

<Checklist id="datenblatt" title="Vor dem Kauf im Datenblatt nachsehen" items={["Sockel und DDR-Generation von CPU, Board und RAM gleich?", "Kartenlänge kleiner als der Platz im Gehäuse, mit Frontlüfter gerechnet?", "Kühlerhöhe kleiner als erlaubt?", "Netzteil mit genug und den richtigen Steckern?", "M.2-Slots in der nötigen Länge und Zahl?"]} />

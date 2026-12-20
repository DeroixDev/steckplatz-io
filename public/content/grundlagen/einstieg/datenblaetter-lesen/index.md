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

Welche Zeilen du zuerst suchst, hängt vom Bauteil ab:

<Tabs title="Die drei Zeilen, die du zuerst liest" tabs={[
["Prozessor", ["Sockel: muss zum Mainboard passen, sonst geht gar nichts", "Leistungsaufnahme unter Last, nicht die TDP: danach richtet sich der Kühler", "Integrierte Grafik ja oder nein: ohne sie brauchst du zwingend eine Grafikkarte"]],
["Mainboard", ["Sockel und Chipsatz: legt fest, welche Prozessoren laufen", "Formfaktor: ATX, Micro-ATX oder Mini-ITX muss ins Gehäuse passen", "Anzahl der M.2-Slots und was sich mit ihnen eine Leitung teilt"]],
["Grafikkarte", ["Länge und Dicke in Millimetern und in Slots", "Stromstecker: Anzahl und Art", "Empfohlenes Netzteil als grober Anhaltspunkt"]],
["Netzteil", ["Leistung auf der 12-Volt-Schiene, nicht nur die Gesamtleistung", "Anzahl der Stecker für CPU und Grafikkarte", "Liste der Schutzschaltungen und die Länge der Garantie"]],
["Monitor", ["Auflösung und Bildwiederholrate zusammen, nicht einzeln", "Paneltyp: IPS, VA oder OLED", "Welcher Anschluss die volle Bildrate schafft"]]
]} />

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

## Das Handbuch schlägt die Produktseite {#das-handbuch-schlaegt-die-produktseite}

Die Produktseite ist Werbung, das Handbuch ist die Wahrheit. Beide stammen vom selben Hersteller, aber nur im Handbuch stehen die Einschränkungen. Du findest es als PDF auf der Support-Seite jedes Mainboards, auch ohne das Board zu besitzen.

Drei Stellen lohnen sich fast immer:

- **Die Tabelle zu den M.2-Slots.** Dort steht, welcher Slot an der CPU hängt, welcher am Chipsatz und welche anderen Anschlüsse sich abschalten, wenn er belegt ist.
- **Die Speicherliste, kurz QVL.** Sie nennt RAM-Kits, die der Hersteller getestet hat. Ein Kit außerhalb der Liste läuft meistens auch, aber bei vier Riegeln oder sehr hohem Takt ist die Liste Gold wert.
- **Die Fußnoten.** Ein Sternchen hinter „USB 20 Gbit/s“ oder „PCIe 5.0“ führt oft zu einem Satz wie „nur mit bestimmten Prozessoren“.

<Example title="Zwei SSDs eingebaut, zwei Festplatten verschwunden">

Ein PC bekommt eine zweite M.2-SSD. Danach tauchen zwei der vier SATA-Festplatten nicht mehr auf. Kabel und Platten sind in Ordnung.

Im Handbuch steht es in einer Fußnote: Der zweite M.2-Slot teilt sich seine Leitungen mit den SATA-Anschlüssen 5 und 6. Ist er belegt, sind sie abgeschaltet. Die Lösung war, die Platten auf freie Anschlüsse umzustecken. Mehr dazu unter [PCIe: Generationen und Lanes](/grundlagen/kompatibilitaet/pcie-lanes/).

</Example>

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

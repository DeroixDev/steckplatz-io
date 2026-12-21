---
title: "Datenblätter richtig lesen"
published: 2026-12-20
description: "Welche Angaben zählen und welche nur Marketing sind."
updated: 2026-12-21
related:
  - /kaufen/planung/teileliste-erstellen/
  - /grundlagen/leistung/benchmarks-lesen/
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
---

„Länge 304 mm, 2,5 Slots. Board Power 250 W, 1 x 12V-2x6. 12 GB GDDR7, 192 Bit. Boost-Takt 2.542 MHz.“ So sieht das Datenblatt einer Grafikkarte der Mittelklasse aus. Welche dieser Zeilen entscheidet, ob die Karte in deinen PC passt? Die ersten beiden. Welche sagt am wenigsten? Die mit der größten Zahl.

Ein Datenblatt beantwortet zwei verschiedene Fragen: Passt das Teil in meinen PC? Und wie gut ist es? Für die erste Frage ist es perfekt. Für die zweite taugt es nur begrenzt, dafür gibt es Tests.

## Ein Datenblatt Zeile für Zeile {#ein-datenblatt-zeile-fuer-zeile}

<Flow title="Grafikkarte, von wichtig nach unwichtig" steps={[
["Länge 304 mm, 2,5 Slots", "Mit dem Gehäuse vergleichen. Ein Radiator oder Lüfter in der Front kostet dort Platz."],
["Board Power 250 W, 1 x 12V-2x6", "Bestimmt Netzteil und Kabel. Die Empfehlung des Herstellers steht eine Zeile tiefer."],
["12 GB GDDR7, 192 Bit", "Menge entscheidet, welche Texturen passen. Speichertyp und Breite ergeben zusammen die Bandbreite."],
["Boost-Takt 2.542 MHz", "Nur innerhalb derselben Chipfamilie vergleichbar."],
["RGB, Backplate, Designname", "Geschmackssache, keine Leistung."]
]} />

Bei jedem anderen Bauteil gibt es ebenfalls drei Zeilen, die du zuerst liest:

<Tabs title="Die drei Zeilen, die du zuerst liest" tabs={[
["Prozessor", ["Sockel: muss zum Mainboard passen, sonst geht gar nichts", "Leistungsaufnahme unter Last, nicht die TDP: danach richtet sich der Kühler", "Integrierte Grafik ja oder nein: ohne sie brauchst du zwingend eine Grafikkarte"]],
["Mainboard", ["Sockel und Chipsatz: legt fest, welche Prozessoren laufen", "Formfaktor: ATX, Micro-ATX oder Mini-ITX muss ins Gehäuse passen", "Anzahl der M.2-Slots und was sich mit ihnen eine Leitung teilt"]],
["Netzteil", ["Leistung auf der 12-Volt-Schiene, nicht nur die Gesamtleistung", "Anzahl der Stecker für CPU und Grafikkarte", "Liste der Schutzschaltungen und die Länge der Garantie"]],
["Monitor", ["Auflösung und Bildwiederholrate zusammen, nicht einzeln", "Paneltyp: IPS, VA oder OLED", "Welcher Anschluss die volle Bildrate schafft"]]
]} />

Miss nach, statt zu raten, wenn es eng wird. Wie Länge, Höhe und Radiator zusammenspielen, zeigt [Formfaktoren und Einbaumaße](/grundlagen/kompatibilitaet/formfaktoren-und-masse/).

## Typische Marketingzahlen {#typische-marketingzahlen}

- **Bis zu 5,7 GHz.** Der höchste Takt eines einzelnen Kerns für kurze Zeit. Unter Last auf allen Kernen liegt er niedriger.
- **Bis zu 14.000 MB/s.** Das schafft die SSD bei einer einzigen riesigen Datei, solange ihr Puffer reicht. Beim Starten von Windows spielt es kaum eine Rolle.
- **TDP 65 W.** Bei vielen Prozessoren nicht der Höchstverbrauch, siehe [TDP, Leistungsaufnahme und Stromkosten](/grundlagen/leistung/tdp-und-verbrauch/).
- **OC Edition.** Einige Prozent mehr Takt ab Werk. In Spielen sind das oft ein bis zwei FPS.
- **Bis zu 8-mal mehr FPS.** Solche Balken enthalten fast immer Frame Generation, siehe [Upscaling und Frame Generation](/grundlagen/leistung/aufloesung-und-upscaling/).
- **1 ms Reaktionszeit.** Bei Monitoren mit so starker Übersteuerung gemessen, dass das Bild dabei Geistersäume zeigt.

Steht „bis zu“ davor, beschreibt die Zahl den günstigsten Moment. Frag immer: Wie lange hält das Teil diesen Wert, und unter welcher Bedingung?

## Das Handbuch schlägt die Produktseite {#das-handbuch-schlaegt-die-produktseite}

Die Produktseite ist Werbung, das Handbuch nennt die Einschränkungen. Du findest es als PDF auf der Support-Seite jedes Mainboards, auch ohne das Board zu besitzen. Lies dort die Tabelle zu den M.2-Slots, die Speicherliste (QVL) und vor allem die Fußnoten. Ein Sternchen hinter „USB 20 Gbit/s“ oder „PCIe 5.0“ führt oft zu einem Satz wie „nur mit bestimmten Prozessoren“.

<Example title="Zwei SSDs eingebaut, zwei Festplatten verschwunden">

Ein PC bekommt eine zweite M.2-SSD. Danach tauchen zwei der vier SATA-Festplatten nicht mehr auf. Kabel und Platten sind in Ordnung.

Im Handbuch steht es in einer Fußnote: Der zweite M.2-Slot teilt sich seine Leitungen mit den SATA-Anschlüssen 5 und 6. Ist er belegt, sind sie abgeschaltet. Die Lösung war, die Platten auf freie Anschlüsse umzustecken. Warum Boards so etwas tun, steht unter [PCIe: Generationen und Lanes](/grundlagen/kompatibilitaet/pcie-lanes/).

</Example>

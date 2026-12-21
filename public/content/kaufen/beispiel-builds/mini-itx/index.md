---
title: "Build: Mini-ITX"
published: 2026-12-20
pruefen_bis: 2026-12-28
description: "Viel Leistung auf wenig Platz und der Preis dafür."
updated: 2026-12-21
related:
  - /grundlagen/kompatibilitaet/formfaktoren-und-masse/
  - /bauen/optimieren/undervolting/
  - /bauen/zusammenbau/kabelmanagement/
sources:
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
  - title: "Caseking: Preisentwicklung RTX 5000 und RX 9000"
    url: "https://www.caseking.de/blog/rx-9000-und-rtx-5000-preisentwicklung"
  - title: "Wygant: Aufpreis von Mini-ITX 2026"
    url: "https://wygantsci.com/mini-itx-gaming-build-worth-it/"
---

<Diagram name="formate" />

<Facts items={[
["Ziel", "WQHD-Gaming", "in 10 bis 20 Litern"],
["Schwierigkeit", "Fortgeschritten", "Reihenfolge ist entscheidend"],
["Bauzeit", "Doppelt so lang", "wie im Tower"],
["Aufpreis", "Spürbar", "für Board, Netzteil, Gehäuse"]
]} />

## Anforderungen {#anforderungen}

WQHD-Gaming in einem Gehäuse mit 10 bis 20 Litern, das auf dem Tisch stehen oder in einen Rucksack passen darf. Dafür bezahlst du doppelt: mit einem Aufpreis für kleine Teile und mit Geduld beim Einbau. Als erster Selbstbau ist <GlossaryTooltip termKey="mini-itx">Mini-ITX</GlossaryTooltip> nicht zu empfehlen.

<Compare sides={[
["Mini-ITX", ["Ein Drittel bis die Hälfte des Volumens", "Leicht zu transportieren"], ["Board, Netzteil und Gehäuse kosten in den USA zusammen rund 110 bis 180 Dollar mehr, hier ist der Aufpreis ähnlich spürbar", "Ein Steckplatz, zwei RAM-Slots", "Lauter bei gleicher Leistung"]],
["Micro-ATX", ["Kaum Aufpreis", "Normale Kühler und Netzteile", "Viel einfacher zu bauen"], ["Immer noch ein Tower"]]
]} />

## Teileliste und Begründung {#teileliste-und-begruendung}

<PartsList note="Ohne Windows, Monitor und Versand. Für Board, Netzteil, Kühler und Gehäuse in kleinen Formaten lag uns kein Preis mit Datum für genau dieses Teil vor, dazu RAM und SSD. Die Teile stehen mit Herstellerangaben in der Teiledatenbank." prices={{ gs: ["GameStar", "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html", "2026-11-16"] }} plan={{ cpu: "r7-7800x3d", board: "msi-mpg-b650i-edge-wifi", ram: "kingston-kf560c30bbek2-32", grafik: "msi-5070-12g-ventus-2x", kuehler: "noctua-nh-l12s", gehaeuse: "cooler-master-nr200p", netzteil: "corsair-sf750" }} rows={[
["Grafikkarte", "MSI GeForce RTX 5070 12G Ventus 2X", "Zwei Lüfter, 236 mm lang. Länge, Höhe und Dicke mit dem Gehäuse abgleichen.", null],
["Arbeitsspeicher", "Kingston FURY Beast 32 GB (2 x 16 GB), DDR5-6000 CL30", "Nur zwei Slots, also gleich die Endmenge kaufen. Flache 35 mm.", null],
["SSD", "WD_BLACK SN7100 2 TB", "Oft ist nur ein M.2-Slot gut erreichbar.", null],
["Prozessor", "AMD Ryzen 7 7800X3D", "Sparsam in Spielen, das hilft im kleinen Gehäuse enorm.", 274, "gs"],
["Mainboard", "MSI MPG B650I Edge WiFi", "Auf die Lage der Stecker achten, nicht auf Extras.", null],
["Netzteil", "Corsair SF750, 750 W, SFX", "ATX-Netzteile passen meist nicht. Kurze Kabel sind Gold wert.", null],
["Kühler", "Noctua NH-L12S", "Flacher Luftkühler mit 86 mm. Das Gehäuse entscheidet, was geht.", null],
["Gehäuse", "Cooler Master NR200P", "Karten bis 330 mm, Kühler bis 155 mm, Netzteil im Format SFX.", null]
]} />

## Zwei Weggabelungen {#weggabelungen}

**RX 9070 XT statt RTX 5070.** Bei Caseking kostete am 8. Dezember eine RTX 5070 ab 827 €, eine RX 9070 XT ab 840 €. Für 13 € mehr gibt es 16 statt 12 GB. Im kleinen Gehäuse kommt es aber auf das Modell an: Die Gigabyte RX 9070 XT Gaming OC ist mit 288 mm kurz genug für das NR200P, braucht aber drei 8-Pin-Stecker. Das SF750 hat nur zwei. Mit der XT musst du also auch das Netzteil tauschen.

**Ryzen 5 7500X3D statt 7800X3D.** Bei GameStar am 16. November 229 € statt 274 €, also 45 € weniger. Sechs statt acht Kerne bei gleichem L3-Cache, und 65 statt 120 W TDP. Im kleinen Gehäuse ist die geringere Abwärme ein echter Vorteil.

## Besonderheiten beim Einbau {#besonderheiten-beim-einbau}

<Flow title="Andere Reihenfolge als beim Tower" steps={[
["Alles außerhalb testen", "Umbauen ist später mühsam. Ein Testlauf auf dem Karton spart Stunden."],
["SSD auf der Rückseite", "Viele kleine Boards haben dort einen Slot. Vor dem Einbau bestücken."],
["Kabel zuerst", "Stecke CPU- und Frontkabel an, bevor Kühler und Netzteil den Weg versperren."],
["Netzteil vor der Karte", "Kabel flach an die Wand legen, nichts darf in einen Lüfter ragen."],
["Grafikkarte zuletzt", "Bei Gehäusen mit Riser-Kabel im BIOS die PCIe-Generation fest einstellen, falls das Bild ausfällt."]
]} />

Wärme ist das eigentliche Thema. [Undervolting](/bauen/optimieren/undervolting/) von CPU und Grafikkarte bringt hier mehr als jeder zusätzliche Lüfter. Vorab solltest du jedes Maß zweimal prüfen: [Formfaktoren und Einbaumaße](/grundlagen/kompatibilitaet/formfaktoren-und-masse/). Der Testlauf ist unter [Testlauf außerhalb des Gehäuses](/bauen/zusammenbau/test-ausserhalb/) beschrieben.

<Causes title="Woran kleine Builds scheitern" items={[
["Grafikkarte zu dick oder zu lang", "oft", "Die Länge passt laut Datenblatt, die Karte ist aber einen halben Slot zu dick.", "Länge, Dicke und Höhe prüfen. Viele Kompaktgehäuse listen passende Modelle auf."],
["Kühler zu hoch", "oft", "Das Seitenteil schließt nicht. In kleinen Gehäusen sind oft nur 50 bis 70 mm frei.", "Flachkühler mit passender Höhe oder eine kompakte Wasserkühlung."],
["Kabel zu lang und zu steif", "manchmal", "Die Kabel eines normalen Netzteils lassen sich nicht unterbringen und drücken auf Lüfter.", "SFX-Netzteil mit kurzen, flexiblen Kabeln wählen."],
["Wärmestau", "manchmal", "Hohe Temperaturen und laute Lüfter, obwohl alles richtig sitzt.", "Lüfter so drehen, dass frische Luft direkt auf die Karte trifft. CPU und Karte untervolten."]
]} />

<Checklist id="build-itx" title="Vor dem Kauf eines Kompaktgehäuses" items={[
"Maximale Kartenlänge, Kartendicke in Slots und Kartenhöhe notiert",
"Maximale Kühlerhöhe notiert",
"Netzteilformat geklärt: SFX, SFX-L oder ATX",
"Board hat alle Anschlüsse, die du brauchst, nachrüsten geht kaum",
"Zwei M.2-Slots, einer liegt oft auf der Rückseite",
"Einbauvideo zum Gehäuse angesehen"
]} />

<Faq items={[
["Ist ein kleiner PC langsamer?", "Nein. Die Teile sind dieselben. Er wird nur wärmer und unter Last lauter, wenn man nicht gegensteuert."],
["Kann ich später aufrüsten?", "Eingeschränkt. Grafikkarte und SSD ja, solange die Maße passen. Für alles andere gibt es nur einen Slot."],
["Gibt es einen Mittelweg?", "Ja: Micro-ATX. Die Gehäuse sind deutlich kleiner als ein Tower, die Teile günstiger und der Bau viel entspannter."]
]} />

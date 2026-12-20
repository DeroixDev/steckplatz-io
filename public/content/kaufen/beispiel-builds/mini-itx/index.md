---
title: "Build: Mini-ITX"
description: "Viel Leistung auf wenig Platz und der Preis dafür."
updated: 2026-12-20
related:
  - /grundlagen/kompatibilitaet/formfaktoren-und-masse/
  - /bauen/optimieren/undervolting/
  - /bauen/zusammenbau/kabelmanagement/
sources:
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
  - title: "Caseking: Preisentwicklung RTX 5000 und RX 9000"
    url: "https://www.caseking.de/blog/rx-9000-und-rtx-5000-preisentwicklung"
  - title: "ComputerBase: Speicherpreise im Check, Dezember 2026"
    url: "https://www.computerbase.de/news/storage/speicherpreise-im-check-zum-jahresende-gibt-es-neue-hoechststaende.100831/"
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

<PartsList note="Preise laut GameStar, Caseking und ComputerBase zwischen Oktober und 15. Dezember 2026. Für Board, Netzteil, Kühler und Gehäuse in kleinen Formaten lagen uns keine belegten Euro-Preise vor." rows={[
["Grafikkarte", "GeForce RTX 5070, Modell mit zwei Lüftern", "Es gibt Ausführungen um 24 bis 26 cm. Länge, Höhe und Dicke mit dem Gehäuse abgleichen.", 827],
["Arbeitsspeicher", "32 GB DDR5-6000, flache Riegel", "Nur zwei Slots, also gleich die Endmenge kaufen.", 499],
["SSD", "2 TB NVMe", "Oft ist nur ein M.2-Slot gut erreichbar.", 349],
["Prozessor", "Ryzen 7 7800X3D", "Sparsam in Spielen, das hilft im kleinen Gehäuse enorm.", 274],
["Mainboard", "B850 in Mini-ITX mit WLAN", "Auf die Lage der Stecker achten, nicht auf Extras.", null],
["Netzteil", "750 W im Format SFX, modular", "ATX-Netzteile passen meist nicht. Kurze Kabel sind Gold wert.", null],
["Kühler", "Flacher Luftkühler oder 240er AiO", "Das Gehäuse entscheidet, was geht.", null],
["Gehäuse", "Mini-ITX mit 15 bis 18 Litern", "Die ersten Liter Unterschied machen den Bau viel leichter.", null]
]} />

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

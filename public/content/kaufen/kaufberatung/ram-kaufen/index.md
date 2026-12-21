---
title: "Arbeitsspeicher kaufen"
published: 2026-12-20
description: "Kapazität, Takt und Timing nach Preis pro Nutzen."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/arbeitsspeicher/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /kaufen/preise-und-deals/richtiger-kaufzeitpunkt/
sources:
  - title: "ComputerBase: Speicherpreise im Check, Dezember 2026"
    url: "https://www.computerbase.de/news/storage/speicherpreise-im-check-zum-jahresende-gibt-es-neue-hoechststaende.100831/"
  - title: "TechSpot: Lohnt sich DDR5-8000? Der Test auf AM5, April 2025"
    url: "https://www.techspot.com/review/2972-ddr5-8000-worth-it/"
  - title: "TweakTown: Ryzen 7 9800X3D gewinnt mit DDR5-8000 nur 2 Prozent, nach Messungen von TechPowerUp"
    url: "https://www.tweaktown.com/news/113687/tests-show-ryzen-7-9800x3d-gains-only-2-percent-more-performance-in-games-jumping-from-ddr5-4800-to-ddr5-8000/index.html"
---

Für einen Spiele-PC auf AM5 nimmst du 32 GB DDR5-6000 als Kit aus zwei Riegeln, mit einer Latenz zwischen CL30 und CL36, und davon das günstigste Kit, das unter deinen Kühler passt. Mehr musst du dir eigentlich nicht merken. Der Rest dieses Artikels erklärt, warum jeder Euro darüber Ende 2026 verschenkt ist und wo du nach unten abweichen kannst.

Denn RAM ist gerade das Teil mit dem schlechtesten Gegenwert:

<Bars title="32 GB DDR5, zwei Riegel" unit=" €" rows={[["September 2025, günstigstes Kit", 84], ["Dezember 2026, günstigstes Kit", 519], ["Dezember 2026, mit Beleuchtung", 679]]} note="Auswertung von ComputerBase, 15. Dezember 2026. Neun beobachtete Kits mit 32 GB DDR5." />

## Wie viel Kapazität? {#wie-viel-kapazitaet}

<Decide question="Was läuft bei dir gleichzeitig?" options={[
["Browser und Office", "16 GB reichen", "Auch mit vielen Tabs. Mehr macht den PC nicht schneller."],
["Ein Spiel, sonst wenig", "16 GB gehen, 32 GB sind entspannt", "Bei knappem Budget sind 2 × 8 GB vertretbar. Einzelne neue Spiele stoßen damit an die Grenze."],
["Spiel, Browser, Chat, Aufnahme", "32 GB", "Der sinnvolle Standard für Gaming-PCs. Damit hast du auf Jahre Ruhe."],
["Schnitt in 4K, 3D, virtuelle Maschinen", "64 GB", "Hier spart mehr RAM echte Wartezeit. Schau vorher im Task-Manager nach, wie viel du heute brauchst."]
]} />

Unsicher? Öffne bei typischer Arbeit den Task-Manager. Steht der Speicher dauerhaft über 85 Prozent, brauchst du mehr. Steht er bei 50 Prozent, brauchst du nicht mehr, egal was ein Forum sagt.

Wer nur spielt und das Geld nicht hat, fährt mit 2 × 8 GB besser als mit einer schwächeren Grafikkarte. Die Karte bestimmt jedes Bild, der Speicher nur, ob einzelne Spiele an die Grenze stoßen. Und bei knappem Budget lohnt sich ein Blick auf DDR4: 32 GB kosteten laut ComputerBase am 15. Dezember 2026 241 Euro, also weniger als die Hälfte. Wann diese Plattform sinnvoll ist, steht unter [Budget sinnvoll aufteilen](/kaufen/planung/budget-aufteilen/#ddr4-oder-ddr5).

## Takt und Latenz: wo die Prozente bleiben {#der-sinnvolle-taktbereich}

Auf der Packung sieht schnellerer Speicher nach viel aus: DDR5-8000 statt 6000, CL26 statt CL36. In Spielen kommt davon wenig an, und bei manchen Prozessoren fast nichts.

**Prozessoren mit X3D-Cache** sind kaum auf schnellen Speicher angewiesen. Der große Cache fängt die meisten Zugriffe ab, bevor sie den RAM erreichen. TechPowerUp hat den Ryzen 7 9800X3D mit acht Kits von DDR5-4800 bis DDR5-8000 getestet. Zwischen dem langsamsten und dem schnellsten lagen in Spielen im Schnitt rund 2 Prozent.

**Prozessoren ohne Zusatzcache** reagieren stärker, aber auch hier liegt der Gewinn im einstelligen Bereich, sobald ein ordentliches Profil läuft. TechSpot hat im April 2025 den Ryzen 7 9700X mit verschiedenen Kits getestet. CL40 statt CL30 bei DDR5-6000 machte in Cyberpunk 2077 fast keinen Unterschied, in Counter-Strike 2 einige Prozent. Erst DDR5-8000 setzte sich in einzelnen Spielen deutlicher ab. Die Empfehlung der Tester für AM5 bleibt trotzdem DDR5-6000 CL30. In 4K schrumpften alle Abstände, weil dort die Grafikkarte bremst.

| Plattform | Nimm | Mehr bringt |
| --- | --- | --- |
| AM5 mit X3D | DDR5-6000, CL30 bis CL36 | praktisch nichts |
| AM5 ohne X3D | DDR5-6000, CL30 | einige Prozent in einzelnen Spielen, oft weniger |
| LGA1851 | DDR5-6400 bis 7200 | wenige Prozent in einzelnen Spielen |
| AM4 | DDR4-3600, CL16 bis CL18 | nichts |

Wenn zwei Kits mit CL30 und CL36 um 50 Euro auseinanderliegen, nimm das günstigere und steck die Differenz in die Grafikkarte. Das bringt dir mehr Bilder.

## Kits statt Einzelriegel {#kits-statt-einzelriegel}

Riegel aus einem Kit sind zusammen getestet. Zwei einzeln gekaufte können verschiedene Chips enthalten, selbst bei gleicher Artikelnummer. Das Board muss dann einen gemeinsamen Nenner finden, und manchmal gibt es keinen. So liest du den Namen:

<Flow title="32GB (2x16GB) DDR5-6000 CL36 EXPO, entschlüsselt" steps={[
["2x16GB", "Zwei Riegel. Steht dort 1x32GB, ist es nur einer."],
["DDR5-6000", "Datenrate mit geladenem Profil, nicht ab Werk."],
["CL36", "Wartezeit in Takten."],
["EXPO oder XMP", "Profil für AMD oder Intel. Viele Kits haben beide."]
]} />

Denk an die Höhe. Riegel mit hohen Kühlblechen passen nicht unter jeden Turmkühler. Flache Modelle bis etwa 35 mm sind immer sicher.

<Example title="Später zwei Riegel dazugesteckt">

Ein PC läuft mit 2 × 16 GB DDR5-6000 einwandfrei. Für den Videoschnitt kommen zwei gleiche Riegel desselben Modells dazu. Seitdem stürzt der Rechner unter Last ab.

Vier Riegel belasten die Speicherleitungen doppelt so stark. Das Profil, das mit zwei Riegeln stabil war, ist es mit vier nicht mehr. Die Lösung war, den Takt auf 5200 zu senken. Brauchst du sicher 64 GB, kauf gleich 2 × 32 GB. Warum das so ist, erklärt [Vier Riegel als Sonderfall](/grundlagen/kompatibilitaet/ram-kompatibilitaet/#vier-riegel-als-sonderfall).

</Example>

<Myths items={[
["RGB-Riegel sind langsamer", "falsch", "Die Beleuchtung hat keinen Einfluss. Sie macht die Riegel nur höher und teurer."],
["Der teuerste Speicher ist der beste", "falsch", "Sehr hohe Datenraten laufen nur auf ausgewählten Boards stabil. Im Zweifel ist das Kit im Mittelfeld die bessere Wahl."],
["Lebenslange Garantie heißt, der RAM hält ewig", "teils", "Speicher fällt tatsächlich selten aus. Die Garantie gilt aber nur für den Erstkäufer und nur mit Rechnung."]
]} />

Wo die Riegel hingehören, zeigt [RAM einbauen](/bauen/zusammenbau/ram-einbauen/). Ohne geladenes Profil läuft der Speicher langsamer als auf der Packung, das schaltest du in den [BIOS-Grundeinstellungen](/bauen/erster-start/bios-grundeinstellungen/#speicherprofil-aktivieren) ein.

---
title: "Arbeitsspeicher kaufen"
description: "Kapazität, Takt und Timing nach Preis pro Nutzen."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/arbeitsspeicher/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /kaufen/preise-und-deals/richtiger-kaufzeitpunkt/
sources:
  - title: "ComputerBase: Speicherpreise im Check, Dezember 2026"
    url: "https://www.computerbase.de/news/storage/speicherpreise-im-check-zum-jahresende-gibt-es-neue-hoechststaende.100831/"
---

RAM ist Ende 2026 das Teil mit dem schlechtesten Gegenwert. Die Preise liegen im Schnitt beim Mehrfachen von Herbst 2025. Umso wichtiger ist es, genau das Richtige zu kaufen und nichts darüber hinaus.

<Bars title="32 GB DDR5, zwei Riegel" unit=" €" rows={[["September 2025, günstigstes Kit", 84], ["Dezember 2026, günstigstes Kit", 519], ["Dezember 2026, mit Beleuchtung", 679]]} note="Auswertung von ComputerBase, 15. Dezember 2026. Neun beobachtete Kits mit 32 GB DDR5." />

## Wie viel Kapazität? {#wie-viel-kapazitaet}

<Decide question="Was läuft bei dir gleichzeitig?" options={[
["Browser und Office", "16 GB reichen", "Auch mit vielen Tabs. Mehr macht den PC nicht schneller."],
["Ein Spiel, sonst wenig", "16 GB gehen, 32 GB sind entspannt", "Bei knappem Budget sind 2 x 8 GB vertretbar. Einzelne neue Spiele stoßen damit an die Grenze."],
["Spiel, Browser, Chat, Aufnahme", "32 GB", "Der sinnvolle Standard für Gaming-PCs. Damit hast du auf Jahre Ruhe."],
["Schnitt in 4K, 3D, virtuelle Maschinen", "64 GB", "Hier spart mehr RAM echte Wartezeit. Schau vorher im Task-Manager nach, wie viel du heute brauchst."]
]} />

Unsicher? Öffne bei typischer Arbeit den Task-Manager. Steht der Speicher dauerhaft über 85 Prozent, brauchst du mehr.

<Scale title="Kapazität einordnen" unit=" GB" max={128} zones={[
[16, "Büro und leichte Spiele, bei neuen Titeln knapp", "warn"],
[32, "der Normalfall für Spielen und Arbeiten", "good"],
[64, "Videoschnitt, große Projekte, viele virtuelle Maschinen", "ok"],
[128, "nur für Spezialfälle wie lokale KI-Modelle", "ok"]
]} />

## Der sinnvolle Taktbereich {#der-sinnvolle-taktbereich}

| Plattform | Nimm | Mehr bringt |
| --- | --- | --- |
| AM5 | DDR5-6000, CL30 bis CL36 | fast nichts, wird eher instabil |
| LGA1851 | DDR5-6400 bis 7200 | wenige Prozent in einzelnen Spielen |
| AM4 | DDR4-3600, CL16 bis CL18 | nichts |

CL36 statt CL30 kostet in Spielen meist ein bis drei Prozent. Bei Prozessoren mit großem Cache noch weniger. Nimm das günstigere Kit und steck die Differenz in die Grafikkarte.

## Kits statt Einzelriegel {#kits-statt-einzelriegel}

Riegel aus einem Kit sind zusammen getestet. Zwei einzeln gekaufte können verschiedene Chips enthalten, selbst bei gleicher Artikelnummer. Das Board muss dann einen gemeinsamen Nenner finden, und manchmal gibt es keinen.

Achte beim Kauf auf diese Angaben im Namen:

<Flow title="32GB (2x16GB) DDR5-6000 CL36 EXPO, entschlüsselt" steps={[
["2x16GB", "Zwei Riegel. Steht dort 1x32GB, ist es nur einer."],
["DDR5-6000", "Datenrate mit geladenem Profil, nicht ab Werk."],
["CL36", "Wartezeit in Takten."],
["EXPO oder XMP", "Profil für AMD oder Intel. Viele Kits haben beide."]
]} />

Denk an die Höhe. Riegel mit hohen Kühlblechen passen nicht unter jeden Turmkühler. Flache Modelle bis etwa 35 mm sind immer sicher. Wo die Riegel hingehören, zeigt [RAM einbauen](/bauen/zusammenbau/ram-einbauen/), und das Profil schaltest du in den [BIOS-Grundeinstellungen](/bauen/erster-start/bios-grundeinstellungen/#speicherprofil-aktivieren) ein.

<Example title="Später zwei Riegel dazugesteckt">

Ein PC läuft mit 2 × 16 GB DDR5-6000 einwandfrei. Für den Videoschnitt kommen zwei gleiche Riegel desselben Modells dazu. Seitdem stürzt der Rechner unter Last ab.

Vier Riegel belasten die Speicherleitungen doppelt so stark. Das Profil, das mit zwei Riegeln stabil war, ist es mit vier nicht mehr. Die Lösung war, den Takt auf 5200 zu senken. Wer weiß, dass er 64 GB braucht, kauft gleich 2 × 32 GB.

</Example>

<Myths items={[
["Schnellerer RAM bringt in Spielen viel", "teils", "Vom Schongang auf ein ordentliches Profil ja. Zwischen zwei guten Kits liegen meist nur ein bis drei Prozent."],
["RGB-Riegel sind langsamer", "falsch", "Die Beleuchtung hat keinen Einfluss. Sie macht die Riegel nur höher und teurer."],
["Der teuerste Speicher ist der beste", "falsch", "Sehr hohe Datenraten laufen nur auf ausgewählten Boards stabil. Im Zweifel ist das Kit im Mittelfeld die bessere Wahl."],
["Lebenslange Garantie heißt, der RAM hält ewig", "teils", "Speicher fällt tatsächlich selten aus. Die Garantie gilt aber nur für den Erstkäufer und nur mit Rechnung."]
]} />

Was du nach dem Einbau einstellen musst, steht unter [RAM einbauen](/bauen/zusammenbau/ram-einbauen/) und [BIOS: die wichtigsten Einstellungen](/bauen/erster-start/bios-grundeinstellungen/).

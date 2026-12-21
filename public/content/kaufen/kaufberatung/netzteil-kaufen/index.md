---
title: "Netzteil kaufen"
published: 2026-12-19
description: "Die richtige Wattzahl und Qualität ohne Angstzuschlag."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/netzteil/
  - /grundlagen/leistung/tdp-und-verbrauch/
  - /bauen/zusammenbau/netzteil-einbauen/
sources:
  - title: "Corsair: ATX 3.0 und ATX 3.1 im Vergleich"
    url: "https://corsair.com/explorer/diy-builder/power-supply-units/atx-30-vs-atx-31-whats-the-difference"
  - title: "Tom's Hardware: Intels Netzteilstandard ATX 3.0, Lastspitzen, März 2022"
    url: "https://www.tomshardware.com/news/intel-atx-v3-psu-standard/2"
  - title: "be quiet!: ATX 3.0, PCIe 5.0 und 12VHPWR erklärt, Januar 2023"
    url: "https://www.bequiet.com/de/insidebequiet/3953"
  - title: "Igor's Lab: Wer braucht Netzteile mit ATX 3.0 und PCIe 5.0?, November 2022"
    url: "https://www.igorslab.de/wer-braucht-schon-netzteile-mit-atx-3-0-und-pcie-5-0-arbeitsbeschaffungsmassnahme-oder-gewolltes-missverstaendnis/2/"
  - title: "PC-WELT: 80 Plus und Cybenetics, die Zertifizierungen für Netzteile, Januar 2025"
    url: "https://www.pcwelt.de/article/2549009/80-plus-cybenetics-eta-lamda-zertifizierung-von-pc-netzteil.html"
---

<Figure scene="netzteil" alt="Netzteil mit Lüfter, Typenschild und modularen Anschlüssen" />

Der typische Fehlkauf beim Netzteil sieht so aus: 1.000 Watt für eine Grafikkarte der Mittelklasse, weil man von Lastspitzen gehört hat, und weil das Budget dann knapp wird, ein Modell, zu dem es keinen einzigen Test gibt. Beides ist falsch herum. Die Wattzahl darf knapper sein, als die Angst sagt. Bei der Qualität dagegen solltest du nicht nachgeben, denn das Netzteil versorgt jedes andere Teil und bleibt oft zehn Jahre und zwei PCs lang im Einsatz.

## Warum Lastspitzen kein Grund für 1.000 Watt sind {#lastspitzen}

Grafikkarten ziehen für Sekundenbruchteile deutlich mehr Strom als im Mittel. Der Standard PCIe 5.0 erlaubt einer Karte laut be quiet! für bis zu 100 Mikrosekunden das Dreifache ihrer Durchschnittsleistung, über 10 Millisekunden das Doppelte. Daher kommt der Rat, „sicherheitshalber“ viel größer zu kaufen. In der Praxis fallen die Spitzen kleiner aus als erlaubt. Igor's Lab hat an einer RTX 4090 beim Spielen im Schnitt 415 Watt gemessen und in der Spitze 512 Watt. Die Grenzwerte der Spezifikation hält der Tester für weit übertrieben.

Netzteile nach **ATX 3.0 und 3.1** sind genau für diese Spitzen gebaut. Ab 450 Watt müssen sie laut Intels Spezifikation für 100 Mikrosekunden das Doppelte ihrer Nennleistung liefern können. Ein Gerät mit 750 Watt verkraftet also kurz 1.500 Watt. Die Reserve, die früher die Wattzahl liefern musste, steckt hier in der Bauart. Achte deshalb eher auf ATX 3.x im Datenblatt als auf eine große Zahl.

## Wattzahl bestimmen {#wattzahl-bestimmen}

Der einfachste Weg ist die Empfehlung des Chipherstellers. Sie gilt für den ganzen PC samt Prozessor und enthält schon einen Puffer:

| Grafikchip | Leistung der Karte | Empfohlenes Netzteil |
| --- | --- | --- |
| Radeon RX 9060 XT 16 GB | 160 W | 450 W |
| GeForce RTX 5060 Ti | 180 W | 600 W |
| Radeon RX 9070 und 9070 GRE | 220 W | 650 W |
| GeForce RTX 5070 | 250 W | 650 W |
| Radeon RX 9070 XT | 304 W | 750 W |
| GeForce RTX 5070 Ti | 300 W | 750 W |
| GeForce RTX 5080 | 360 W | 850 W |
| GeForce RTX 5090 | 575 W | 1.000 W |

Alle Werte stammen von den Herstellern und stehen mit Quelle in der [Teileübersicht](/teile/). Die Tabelle zeigt nebenbei, wie großzügig die Empfehlungen sind und wie wenig einheitlich: Für die RTX 5060 Ti mit 180 Watt empfiehlt Nvidia 600 Watt, für die RX 9060 XT mit 160 Watt nennt AMD 450.

Willst du selbst rechnen, etwa weil dein Prozessor viel Strom zieht:

1. Maximale Leistungsaufnahme der Grafikkarte laut Hersteller.
2. Plus maximale Leistungsaufnahme der CPU, nicht nur die <GlossaryTooltip termKey="tdp">TDP</GlossaryTooltip>.
3. Plus etwa 75 Watt für Board, RAM, Laufwerke und Lüfter.
4. Plus rund 30 Prozent Reserve für Lastspitzen und eine spätere, etwas stärkere Karte.

**Beispiel:** 300 W Grafikkarte, 140 W CPU und 75 W für den Rest ergeben 515 W. Mit Reserve landest du bei etwa 670 W, also bei einem Modell mit 750 W. Das deckt sich mit der Empfehlung für eine RTX 5070 Ti. Genauer rechnet der Netzteilrechner unter [Netzteil](/grundlagen/komponenten/netzteil/), und der [PC-Planer](/planer/) prüft es für deine ganze Liste.

<Tiers pick="750 bis 850 Watt" items={[
["550 bis 650 Watt", "Büro bis Full-HD-Gaming", ["Grafikkarten bis etwa 250 Watt", "Sechs- bis Achtkerner", "Leise, weil selten stark ausgelastet"]],
["750 bis 850 Watt", "WQHD, 4K und die meisten Spiele-PCs", ["Grafikkarten bis etwa 360 Watt", "Reserve für die nächste Kartengeneration", "Meist mit dem neuen Stecker als eigenem Kabel"]],
["1.000 Watt und mehr", "Spitzenkarten und Workstations", ["RTX 5090 und Karten ab 400 Watt", "Prozessoren mit sehr hoher Leistungsaufnahme", "Für alles darunter rausgeworfenes Geld"]]
]} />

## Qualität erkennen {#qualitaet-erkennen}

Auf der Packung steht fast nichts, was über Qualität Auskunft gibt. Die Wattzahl nicht, und das 80-PLUS-Logo auch nur zum Teil: Es bewertet laut PC-WELT lediglich den Wirkungsgrad. Die Prüfstelle Cybenetics misst zusätzlich die Lautstärke unter Last und vergibt dafür eine eigene Stufe von „Standard“ bis „A++“. Steht eine Cybenetics-Note im Datenblatt, ist sie aussagekräftiger.

Was wirklich zählt:

- **Unabhängige Tests.** Sie messen Spannungsstabilität, Restwelligkeit und Lautstärke. Ohne Test kaufst du blind.
- **Lange Garantie.** Sieben bis zehn Jahre sind bei guten Modellen üblich. Der Hersteller wettet damit auf sein eigenes Gerät.
- **Schutzschaltungen.** OCP, OVP, UVP, OPP, SCP und OTP sollten vollständig im Datenblatt stehen.
- **ATX 3.0 oder 3.1.** Wegen der Lastspitzen, siehe oben.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Finger weg</AlertTitle>

Von No-Name-Netzteilen ohne Testberichte und von gebrauchten Geräten unbekannter Herkunft. Ein Defekt kann den ganzen PC mitnehmen.

</AlertContent>
</Alert>

## Die passenden Stecker {#die-passenden-stecker}

Zähl vor dem Kauf nach: Wie viele 8-Pin-Stecker braucht deine Grafikkarte, oder verlangt sie einen <GlossaryTooltip termKey="12v-2x6">12V-2x6</GlossaryTooltip>-Anschluss? Die Radeon-Chips oben sehen laut AMD 8-Pin-Stecker vor, Nvidia setzt bei den Referenzkarten auf den 12V-2x6. Partnerkarten weichen teils ab. Was dein Modell braucht, steht in der Teileübersicht.

Der 12V-2x6 aus ATX 3.1 ist die überarbeitete Form des älteren 12VHPWR. Laut Corsair sind die Kontakte für Strom und Masse länger, die Fühlerkontakte kürzer. Sitzt der Stecker nicht ganz, schaltet die Karte ab, statt weiter bis zu 600 Watt über eine halbe Verbindung zu ziehen. Ein Netzteil mit eigenem Kabel für diesen Stecker ist sauberer als jeder Adapter.

<Example title="Der Adapter aus der Bastelkiste">

Für eine neue Grafikkarte fehlt am alten Netzteil ein Stecker. Ein Adapter von zwei Laufwerkssteckern auf den Grafikkartenstecker schafft Abhilfe. Nach einigen Wochen riecht es verschmort.

Die dünnen Leitungen der Laufwerksstränge sind für solche Ströme nicht gebaut. Der Adapter war heiß geworden und angeschmolzen. Fehlt ein Stecker, ist das Netzteil für diese Karte nicht gedacht. Dann gehört ein passendes Netzteil in den PC, kein Adapter.

</Example>

<Checklist id="netzteil-kauf" title="Vor dem Bestellen" items={[
"Leistung mindestens so hoch wie die Empfehlung für deine Grafikkarte",
"ATX 3.0 oder 3.1 im Datenblatt",
"Genug Stecker für CPU und Grafikkarte, als eigene Kabel",
"Unabhängiger Test liegt vor und bescheinigt saubere Spannungen",
"Garantie mindestens sieben Jahre",
"Länge passt ins Gehäuse, Kabel reichen bis zum CPU-Anschluss oben"
]} />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Lohnt sich Platin oder Titan gegenüber Gold?", "Nur bei sehr vielen Betriebsstunden unter Last. Für die meisten rechnet sich der Aufpreis über die Stromkosten nicht. Gold ist der vernünftige Punkt."],
["Modular, teilmodular oder fest?", "Vollmodular ist am bequemsten, teilmodular fast genauso gut, weil die fest angebrachten Kabel ohnehin jeder braucht. Feste Kabel sind in Ordnung, wenn der Preis stimmt und das Gehäuse Platz zum Verstauen hat."],
["Kann ein Netzteil zu stark sein?", "Schaden kann es nicht. Es kostet nur mehr und arbeitet im Leerlauf etwas weniger effizient."],
["Brauche ich für eine neue Grafikkarte unbedingt ATX 3?", "Nicht zwingend. Laut be quiet! laufen auch Karten mit 12VHPWR-Anschluss an älteren Netzteilen, wenn Leistung und Kabel passen. Bei einem Neukauf gibt es aber keinen Grund, auf ATX 3 zu verzichten."]
]} />

---
title: "Grafikkarte kaufen"
published: 2026-12-20
description: "Leistung, VRAM, Kühler und Preis gegeneinander abwägen."
updated: 2026-12-21
related:
  - /grundlagen/leistung/vram/
  - /kaufen/kaufberatung/netzteil-kaufen/
  - /kaufen/preise-und-deals/richtiger-kaufzeitpunkt/
sources:
  - title: "ComputerBase: Preis-Leistungs-Verhältnis von Grafikkarten"
    url: "https://www.computerbase.de/artikel/grafikkarten/grafikkarten-preis-leistungs-verhaeltnis.87048/"
  - title: "Caseking: Preisentwicklung RTX 5000 und RX 9000"
    url: "https://www.caseking.de/blog/rx-9000-und-rtx-5000-preisentwicklung"
---

Wer Ende 2026 eine Grafikkarte für WQHD kauft, ist mit einer Radeon RX 9070 oder RX 9070 XT am besten bedient. Das ist kein Bauchgefühl. In der Preis-Leistungs-Auswertung von ComputerBase vom 11.12.2026 liefern diese beiden unter allen Karten mit 16 GB die meisten Bilder pro Euro. Darunter, darüber und bei besonderen Wünschen sieht die Rechnung anders aus. Darum geht es hier.

## Nach Auflösung wählen {#nach-aufloesung-waehlen}

Die Auflösung deines Monitors legt die Klasse fest. Diese Chips empfiehlt ComputerBase im Dezember 2026 je Auflösung:

| Auflösung | Empfehlung | VRAM | Verbrauch laut Hersteller |
| --- | --- | --- | --- |
| Full HD | RX 9060 XT 16 GB, Arc B580 | 16 und 12 GB | 160 und 190 W |
| WQHD | RX 9070 GRE, RX 9070, RX 9070 XT | 12 bis 16 GB | 220 bis 304 W |
| 4K | RX 9070 XT | 16 GB | 304 W |

Nvidia taucht in dieser Liste kaum auf, und das liegt am Preis, nicht an der Technik. Die RTX 5070 Ti ist schneller als die RX 9070 XT, kostete am 11.12.2026 aber rund 500 Euro mehr. Die RTX 5070 ist etwas langsamer als die RX 9070, kostet ungefähr dasselbe und hat nur 12 GB. Brauchst du DLSS, CUDA oder bestimmte Kreativprogramme, zahlst du für Nvidia einen Aufschlag. Das kann sich lohnen, es sollte nur eine bewusste Entscheidung sein.

<Tabs note="Stand Dezember 2026. Die Abstände ändern sich mit jeder Generation und mit jedem Treiber." tabs={[
["Nvidia", ["Breiteste Unterstützung in Kreativprogrammen und bei KI-Anwendungen", "Upscaling in den meisten Spielen vorhanden", "In der Mittelklasse und darüber teurer pro Bild", "RTX 5070 mit nur 12 GB"]],
["AMD", ["Meist mehr Bilder pro Euro und mehr VRAM", "Beim Raytracing laut ComputerBase inzwischen praktisch gleichauf", "Treiber unter Linux sehr gut eingebunden", "Weniger verbreitet in professionellen Programmen"]],
["Intel", ["Arc B580 für Full HD eine echte Empfehlung", "Viel VRAM für den Preis", "Treiber deutlich gereift, bei älteren Spielen gelegentlich noch schwächer", "Braucht ein halbwegs aktuelles System, um die volle Leistung zu zeigen"]]
]} />

## FPS pro Euro {#fps-pro-euro}

Bilder pro Euro sind die ehrlichste Zahl beim Grafikkartenkauf. Sie fassen Leistung und Preis zusammen, und das Ergebnis widerspricht oft dem Bauchgefühl:

<Bars title="Bilder pro 100 Euro in WQHD, ohne Raytracing" focus="RX 9070 XT, 16 GB" rows={[["RX 9070 GRE, 12 GB", 9.5, "725 €"], ["RX 9070 XT, 16 GB", 9.4, "950 €"], ["RX 9070, 16 GB", 9.1, "870 €"], ["RTX 5070, 12 GB", 8.5, "884 €"], ["RX 9060 XT, 16 GB", 8.0, "672 €"], ["RTX 5060 Ti, 16 GB", 7.1, "772 €"], ["RTX 5070 Ti, 16 GB", 6.5, "1.449 €"], ["RTX 5080, 16 GB", 5.4, "1.939 €"]]} note="Messwerte und Preise laut ComputerBase, Stand 11.12.2026. Mit Raytracing ändert sich die Reihenfolge nur wenig." />

Interessanter als die Reihenfolge ist, was die Stufe darüber kostet. Rechnet man die Werte von ComputerBase auf Bilder pro Sekunde zurück, ergibt sich:

| Wechsel | Mehr Bilder in WQHD | Mehr Preis am 11.12.2026 |
| --- | --- | --- |
| RX 9070 GRE auf RX 9070 | rund 15 % | 20 % |
| RX 9070 auf RX 9070 XT | rund 13 % | 9 % |
| RX 9070 XT auf RTX 5070 Ti | rund 5 % | 53 % |
| RX 9070 XT auf RTX 5080 | rund 17 % | 104 % |

Bis zur RX 9070 XT steigt die Leistung ungefähr im Gleichschritt mit dem Preis. Danach kippt es. Für die RTX 5080 zahlst du das Doppelte und bekommst ein Sechstel mehr. Das kann trotzdem richtig sein, etwa für 4K mit hoher Bildrate. Aber es ist ein Luxusaufschlag, keine Preis-Leistungs-Entscheidung.

Mit eigenen Zahlen rechnest du hier. Nimm die FPS aus einem Test in deiner Auflösung und den Preis von heute:

<Calc kind="fps-euro" />

Beides ändert sich ständig, gerade jetzt. Die Kurve zeigt den günstigsten belegten Preis je Serie, die helle Fläche die Spanne, wo eine zweite Quelle vorliegt:

<GpuPriceChart />

Ob sich Abwarten lohnt, steht unter [Der richtige Kaufzeitpunkt](/kaufen/preise-und-deals/richtiger-kaufzeitpunkt/).

## Die Falle mit 8 GB {#die-falle-mit-8-gb}

In der Tabelle von ComputerBase steht ganz oben eine Karte, die oben fehlt: die RTX 5060 Ti mit 8 GB. Sie liefert in Full HD und WQHD die meisten Bilder pro Euro. ComputerBase rät trotzdem deutlich ab. Karten mit 8 GB solle man im Jahr 2026 nicht mehr kaufen, der Speicher sei schon in Full HD teilweise zu wenig.

Der Widerspruch löst sich so auf: Ein zu kleiner Grafikspeicher zeigt sich nicht unbedingt in der durchschnittlichen Bildrate. Das Spiel lädt Texturen dann verspätet oder in schlechterer Qualität nach, oder es ruckelt kurz, wenn Daten über den langsamen Umweg des Arbeitsspeichers kommen. Im Balkendiagramm eines Tests sieht die Karte gut aus, im Spiel nicht. Wie das genau abläuft, erklärt [VRAM](/grundlagen/leistung/vram/).

Dasselbe gilt eine Stufe höher abgeschwächt. Für WQHD sind 12 GB laut ComputerBase keine sichere Bank mehr, in 4K müssen Karten mit 12 GB immer häufiger bei der Texturqualität Abstriche machen. Wenn du zwischen RX 9070 GRE und RX 9070 schwankst: Die 145 Euro Aufpreis vom 11.12.2026 kaufen dir neben rund 15 Prozent mehr Bildern auch 4 GB mehr Speicher. Der zahlt sich aus, je älter die Karte wird.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Gleicher Name, anderer Speicher</AlertTitle>

RTX 5060 Ti und RX 9060 XT gibt es jeweils mit 8 und mit 16 GB. Im Shop unterscheiden sich die Namen oft nur in einer Zahl am Ende. Prüf vor dem Bestellen die Speichermenge im Datenblatt.

</AlertContent>
</Alert>

## Herstellermodelle unterscheiden {#herstellermodelle-unterscheiden}

Der Chip ist bei allen Herstellern gleich. Bezahlt wird beim teuren Modell ein größerer Kühler, meist mit weniger Lärm, und manchmal eine höhere Werkseinstellung, die du kaum merkst.

<Model3d swap="card" caption="Kurz, dick, lang: Was im Datenblatt nach Kleinigkeiten klingt, entscheidet im Gehäuse." />

Meine Faustregel: Ein Aufpreis von wenigen Prozent für ein nachweislich leises Modell ist gut angelegt. Kostet die Edelversion so viel wie die nächste Chipklasse, nimm lieber die. Wie laut eine Karte ist, steht nicht im Datenblatt. Such einen Test genau dieses Modells.

Länge, Dicke und Stromstecker der gängigen Modelle stehen in der [Teileübersicht](/teile/), mit den Angaben der Hersteller. Dort steht auch, welches Netzteil der Chiphersteller empfiehlt: 650 Watt für die RTX 5070, 750 Watt für die RX 9070 XT, 850 Watt für die RTX 5080. Ob deins reicht, klärt [Netzteil kaufen](/kaufen/kaufberatung/netzteil-kaufen/).

<Checklist id="gpu-kauf" title="Vor dem Bestellen" items={[
"Länge und Dicke passen ins Gehäuse",
"Netzteil schafft die empfohlene Leistung",
"Passender Stromstecker vorhanden, ohne Adapter",
"VRAM-Menge im Produktnamen geprüft, 8 und 16 GB heißen oft fast gleich",
"Test zu Lautstärke und Temperatur gelesen",
"Preisverlauf der letzten drei Monate angesehen"
]} />

<Rule text="Erst der Chip, dann der Preis, dann die Lautstärke im Test. Der Name des Kartenherstellers kommt zuletzt." />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Lohnt sich eine Karte der vorherigen Generation?", "Wenn sie neu deutlich günstiger ist und mindestens 12 GB hat, ja. Achte darauf, dass die aktuellen Upscaling-Techniken auf ihr laufen."],
["Was ist der Unterschied zwischen Ti, Super und XT?", "Zusätze für stärkere Varianten innerhalb einer Stufe. Wie groß der Abstand ist, sagt nur ein Test. Zwischen RX 9070 und RX 9070 XT sind es in WQHD rund 13 Prozent mehr Bilder."],
["Soll ich gebraucht kaufen?", "Bei Grafikkarten ist das Sparpotenzial am größten, das Risiko aber auch. Wie du eine Karte vor dem Kauf prüfst, steht unter Gebrauchte Grafikkarte prüfen."]
]} />

---
title: "Grafikkarte kaufen"
description: "Leistung, VRAM, Kühler und Preis gegeneinander abwägen."
updated: 2026-12-20
related:
  - /grundlagen/leistung/vram/
  - /kaufen/kaufberatung/netzteil-kaufen/
  - /kaufen/preise-und-deals/richtiger-kaufzeitpunkt/
sources:
  - title: "ComputerBase: Preis-Leistungs-Verhältnis von Grafikkarten"
    url: "https://www.computerbase.de/artikel/grafikkarten/grafikkarten-preis-leistungs-verhaeltnis.87048/"
  - title: "Caseking: Preisentwicklung RTX 5000 und RX 9000"
    url: "https://www.caseking.de/blog/rx-9000-und-rtx-5000-preisentwicklung"
  - title: "SetupKing: Die besten Grafikkarten fürs Gaming 2026"
    url: "https://www.setupking.de/blog/beste-grafikkarte-gaming"
---

Die Grafikkarte ist das teuerste Teil und das, bei dem sich Vergleichen am meisten lohnt. Geh in drei Schritten vor: Klasse nach Auflösung festlegen, Preis pro FPS ausrechnen, dann erst das genaue Modell wählen.

## Nach Auflösung wählen {#nach-aufloesung-waehlen}

Stand Dezember 2026 sind diese Chips die üblichen Kandidaten:

| Auflösung | Klasse | VRAM | Verbrauch |
| --- | --- | --- | --- |
| Full HD | RX 9060 XT 16 GB, RTX 5060 Ti 16 GB | 16 GB | 160 bis 180 W |
| WQHD | RTX 5070, RX 9070 GRE, RX 9070 | 12 bis 16 GB | 220 bis 250 W |
| 4K | RX 9070 XT, RTX 5070 Ti, RTX 5080 | 16 GB | 300 bis 360 W |

Nvidia liegt bei aufwendigem Raytracing, in vielen Kreativprogrammen und knapp auch beim Upscaling vorn. AMD bietet in der Mittelklasse oft mehr <GlossaryTooltip termKey="vram">VRAM</GlossaryTooltip> fürs Geld. Intel ist mit Arc in den unteren Klassen eine ernsthafte Option, wenn deine Spiele gut darauf laufen.

## Drei Hersteller, drei Schwerpunkte {#drei-hersteller-drei-schwerpunkte}

Alle drei bauen Karten, mit denen sich gut spielen lässt. Sie setzen aber unterschiedliche Schwerpunkte, und je nach Preisklasse hat mal der eine, mal der andere das bessere Angebot.

<Tabs note="Stand Dezember 2026. Die Abstände ändern sich mit jeder Generation und mit jedem Treiber." tabs={[
["Nvidia", ["Vorn bei aufwendigem Raytracing", "Breiteste Unterstützung in Kreativprogrammen und bei KI-Anwendungen", "Upscaling in den meisten Spielen vorhanden", "In vielen Klassen teurer pro Bild und knapper beim VRAM"]],
["AMD", ["Oft mehr VRAM und mehr Bildrate fürs Geld", "Stark in klassisch gerenderten Spielen", "Treiber unter Linux sehr gut eingebunden", "Bei sehr aufwendigem Raytracing meist dahinter"]],
["Intel", ["Angebote vor allem in der Einstiegs- und unteren Mittelklasse", "Viel VRAM für den Preis", "Treiber deutlich gereift, bei älteren Spielen gelegentlich noch schwächer", "Braucht ein halbwegs aktuelles System, um die volle Leistung zu zeigen"]]
]} />

Entscheide nach Tests in deinen Spielen und in deiner Auflösung, nicht nach der Farbe auf dem Karton.

## FPS pro Euro {#fps-pro-euro}

<Calc kind="fps-euro" />

Nimm die FPS aus einem Test mit deiner Auflösung und den Preis von heute. Beides ändert sich ständig, gerade jetzt:

<GpuPriceChart />

Die Kurve zeigt den günstigsten Preis je Serie bei einem Händler bis Anfang Dezember 2026. Ob sich Abwarten lohnt, steht unter [Der richtige Kaufzeitpunkt](/kaufen/preise-und-deals/richtiger-kaufzeitpunkt/).

## Herstellermodelle unterscheiden {#herstellermodelle-unterscheiden}

Der Chip ist bei allen gleich. Bezahlt wird beim teuren Modell ein größerer Kühler, meist mit weniger Lärm.

<Model3d swap="card" caption="Kurz, dick, lang: Was im Datenblatt nach Kleinigkeiten klingt, entscheidet im Gehäuse." />

- **Bis etwa 8 Prozent Aufpreis** für ein nachweislich leises Modell sind gut angelegt.
- **Darüber** bist du oft schon nah an der nächsten Chipklasse.
- **Lautstärke** steht nicht im Datenblatt. Such einen Test genau dieses Modells.

<Checklist id="gpu-kauf" title="Vor dem Bestellen" items={[
"Länge und Dicke passen ins Gehäuse",
"Netzteil schafft die empfohlene Leistung",
"Passender Stromstecker vorhanden, ohne Adapter",
"VRAM-Menge im Produktnamen geprüft, 8 und 16 GB heißen oft fast gleich",
"Test zu Lautstärke und Temperatur gelesen",
"Preisverlauf der letzten drei Monate angesehen"
]} />

Das Netzteil gehört in die Rechnung. Ob deins reicht, klärst du mit dem Rechner unter [Netzteil](/grundlagen/komponenten/netzteil/).

<Rule text="Erst der Chip, dann der Preis, dann die Lautstärke im Test. Der Name des Kartenherstellers kommt zuletzt." />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Lohnt sich eine Karte der vorherigen Generation?", "Wenn sie neu deutlich günstiger ist und genug VRAM hat, ja. Achte darauf, dass die aktuellen Upscaling-Techniken auf ihr laufen."],
["Wie lange hält eine Grafikkarte?", "Technisch viele Jahre. Bei der Leistung reicht eine Mittelklassekarte meist vier bis fünf Jahre, wenn du die Details nach und nach senkst."],
["Soll ich gebraucht kaufen?", "Bei Grafikkarten ist das Sparpotenzial am größten. Worauf du achten musst, steht unter Gebraucht kaufen."],
["Was ist der Unterschied zwischen Ti, Super und XT?", "Zusätze für stärkere Varianten innerhalb einer Stufe. Wie groß der Abstand ist, sagt nur ein Test. Manchmal ist es eine halbe Klasse, manchmal nur wenige Prozent."],
["Brauche ich für die neue Karte ein neues Netzteil?", "Prüf zwei Dinge: die Leistung auf der 12-Volt-Schiene und die passenden Stecker. Der Netzteilrechner im Artikel zum Netzteil hilft."]
]} />

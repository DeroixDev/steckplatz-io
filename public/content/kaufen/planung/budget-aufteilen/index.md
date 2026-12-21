---
title: "Budget sinnvoll aufteilen"
published: 2026-12-20
description: "Wie viel Anteil Grafikkarte, CPU und Rest je nach Zweck bekommen."
updated: 2026-12-21
related:
  - /kaufen/planung/teileliste-erstellen/
  - /kaufen/preise-und-deals/deals-erkennen/
  - /kaufen/beispiel-builds/gaming-wqhd/
sources:
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
  - title: "ComputerBase: Speicherpreise im Check, Dezember 2026"
    url: "https://www.computerbase.de/news/storage/speicherpreise-im-check-zum-jahresende-gibt-es-neue-hoechststaende.100831/"
  - title: "ComputerBase: Preis-Leistungs-Verhältnis von Grafikkarten, Stand 11.12.2026"
    url: "https://www.computerbase.de/artikel/grafikkarten/grafikkarten-preis-leistungs-verhaeltnis.87048/"
  - title: "AMD: AM5 wird bis 2029 unterstützt"
    url: "https://amd.com/en/blogs/2026/amd-computex-2026-10-years-of-am4-am5-support-through.html"
---

Bevor du Prozente verteilst, beantworte eine einzige Frage: DDR4 oder DDR5? Ende 2026 verschiebt diese Entscheidung mehr Geld als jede andere auf der Liste. Ein Kit mit 32 GB DDR5 kostete laut ComputerBase am 15. Dezember 2026 mindestens 519 Euro, dasselbe in DDR4 241 Euro. Im September 2025 lag das günstigste DDR5-Kit noch bei 84 Euro. Die alte Faustregel „die Hälfte für die Grafikkarte“ geht deshalb nicht mehr auf. Der Speicher frisst das Geld, das früher in die Grafikkarte floss.

## Wohin das Geld bei einem echten PC fließt {#aufteilung-nach-einsatzzweck}

So sieht das an einem konkreten Beispiel aus. GameStar hat im November einen Spiele-PC für WQHD zusammengestellt, den das Magazin als Preis-Leistungs-Tipp führt. Zusammen kostet er 2.332 Euro:

<Bars title="WQHD-PC laut GameStar, Stand November 2026" unit=" €" focus="Arbeitsspeicher" rows={[["Grafikkarte", 999, "Radeon RX 9070 XT, 43 % der Summe"], ["Arbeitsspeicher", 499, "32 GB DDR5-6000, 21 %"], ["SSD", 258, "2 TB, PCIe 4.0, 11 %"], ["Prozessor", 229, "Ryzen 5 7500X3D, 10 %"], ["Mainboard", 172, "B850, 7 %"], ["Netzteil", 73, "650 W, 3 %"], ["Gehäuse", 66, "3 %"], ["CPU-Kühler", 36, "2 %"]]} note="Einzelpreise laut GameStar vom 16.11.2026, Anteile selbst ausgerechnet." />

Zwei Dinge fallen auf. Der Arbeitsspeicher ist der zweitgrößte Posten und kostet mehr als doppelt so viel wie der Prozessor. Und Netzteil, Gehäuse und Kühler zusammen machen nicht einmal ein Zehntel aus. Dort zu knausern spart kaum etwas.

Mit dem Rechner unten kannst du dein eigenes Budget aufteilen. Die Werte sind ein Startpunkt. Weicht ein Teil um ein paar Prozentpunkte ab, ist das kein Problem. Weicht es um das Doppelte ab, solltest du wissen, warum.

<Diagram name="budget" />

Rechne außerdem ein, was gern vergessen wird: Windows, falls keine Lizenz da ist, ein WLAN-Adapter, wenn das Board keinen hat, Monitorkabel, Versand.

## Die Weggabelung: DDR4 oder DDR5 {#ddr4-oder-ddr5}

Dieselbe GameStar-Liste zeigt, wie stark die Plattform das Budget verschiebt. Der Full-HD-PC für 1.387 Euro steht auf AM4 mit DDR4. Dort kostet der Arbeitsspeicher mit 143 Euro nur rund ein Zehntel der Summe, und fast die Hälfte geht in die Grafikkarte. Ab dem WQHD-Build setzt GameStar auf AM5 mit DDR5, und der Speicheranteil verdoppelt sich.

<Compare sides={[
["AM4 mit DDR4", ["32 GB kosten weniger als die Hälfte", "Prozessoren wie der Ryzen 7 5700X reichen für Full HD", "Mehr Geld bleibt für die Grafikkarte"], ["Keine Zusage für künftige Prozessoren", "Der Speicher zieht beim nächsten Plattformwechsel nicht mit um"]],
["AM5 mit DDR5", ["AMD sagt neue Prozessoren für den Sockel bis 2029 zu", "Die schnellsten Spieleprozessoren gibt es nur hier", "Später reicht ein CPU-Tausch"], ["Der Speicher frisst heute ein Fünftel des Budgets", "Bei knappem Geld bleibt weniger für die Grafikkarte"]]
]} />

Meine Einschätzung: Für einen Full-HD-PC mit knappem Budget ist DDR4 im Moment die vernünftigere Wahl. Die Grafikkarte bringt dir mehr Bilder als die schnellere Plattform. AM4 bekommt zwar noch vereinzelt Prozessoren, AMD hat 2026 einen neu aufgelegten 5800X3D gebracht, eine Zusage für die Zukunft gibt es aber nur für AM5. Planst du WQHD oder willst du den Prozessor in drei Jahren tauschen, nimm AM5 und spar lieber beim Speicher an der Menge als an der Plattform.

<Bars title="32 GB RAM, Mitte Dezember 2026" unit=" €" rows={[["DDR4-Kit", 241, "G.Skill Aegis, September 2025: 69 €"], ["DDR5-Kit, günstig", 519, "Patriot Viper Venom, September 2025: 87 €"], ["DDR5-Kit, mit Beleuchtung", 679, "G.Skill Trident Z5 Neo RGB, September 2025: 122 €"]]} note="Preise laut ComputerBase vom 15. Dezember 2026. Dieselbe Reihe zeigt die Preisseite." />

Die laufende Entwicklung zeigt die [Preisseite](/preise/), wie ein solcher PC konkret aussieht, der [Build für Full HD](/kaufen/beispiel-builds/gaming-full-hd/).

## Wo Sparen nicht schadet {#wo-sparen-nicht-schadet}

<Matrix title="Was mehr Geld an welcher Stelle bringt" corner="Mehr Geld für" cols={["Mehr FPS", "Leiser", "Länger nutzbar"]} rows={[
["Grafikkarte", "ja", "teils", "ja"],
["Prozessor", "teils", "nein", "ja"],
["RAM über 32 GB", "nein", "nein", "teils"],
["Mainboard", "nein", "nein", "teils"],
["Schnellere SSD", "nein", "nein", "nein"],
["Netzteil", "nein", "ja", "ja"],
["Gehäuse und Lüfter", "nein", "ja", "ja"],
["CPU-Kühler", "nein", "ja", "teils"]
]} note="Gilt für einen Spiele-PC, bei dem die Grundausstattung schon stimmt." />

Die Tabelle zeigt, warum die Aufteilung von deinem Ziel abhängt. Wer vor allem Ruhe will, gibt an anderen Stellen Geld aus als jemand, der jedes Bild mitnehmen möchte. Ohne Folgen sparen kannst du hier:

- **Mainboard.** Ein solides Board der Mittelklasse liefert dieselben FPS wie eines für den doppelten Preis.
- **SSD-Generation.** PCIe 4.0 reicht für Spiele, PCIe 5.0 zahlst du dort fast immer umsonst, siehe [SSD kaufen](/kaufen/kaufberatung/ssd-kaufen/).
- **Beleuchtung.** Zwischen dem günstigen und dem beleuchteten DDR5-Kit oben liegen 160 Euro. Das Licht bringt kein einziges Bild mehr.
- **CPU-Kühler und Gehäuse.** In den GameStar-Builds kosten gute Turmkühler 35 bis 56 Euro, die Gehäuse liegen in fünf von sechs Zusammenstellungen zwischen 39 und 91 Euro.

<Example title="Board und SSD für die Vitrine">

Der High-End-Build bei GameStar kombiniert ein X870E-Board für 286 Euro mit einer PCIe-5.0-SSD für 399 Euro. Im WQHD-Build stecken ein B850-Board für 172 Euro und eine PCIe-4.0-SSD mit ebenfalls 2 TB für 258 Euro. Die Differenz: 255 Euro, ohne dass ein Spiel davon ein Bild mehr zeigt.

Das ist fast genau der Abstand zwischen zwei Grafikkarten. Laut ComputerBase kostete die RX 9070 GRE am 11.12.2026 725 Euro und die RX 9070 XT 950 Euro. Rechnet man die dort gemessenen Werte zurück, liefert die XT in WQHD rund 30 Prozent mehr Bilder. Dieselbe Summe, einmal unsichtbar und einmal auf dem Bildschirm.

</Example>

## Wo Sparen teuer wird {#wo-sparen-teuer-wird}

- **Netzteil.** Es versorgt alles andere und kostet trotzdem nur wenige Prozent der Summe. Nimm ein geprüftes Modell mit langer Garantie, siehe [Netzteil kaufen](/kaufen/kaufberatung/netzteil-kaufen/).
- **Grafikspeicher.** ComputerBase rät, Karten mit 8 GB im Jahr 2026 nicht mehr zu kaufen, weil der Speicher schon in Full HD teilweise nicht reicht.
- **RAM als Einzelriegel.** Ein Riegel statt zwei kostet in vielen Spielen spürbar Leistung. Lieber 2 × 8 GB als 1 × 16 GB, wenn 32 GB nicht drin sind.
- **SSD-Größe.** Windows, Programme und drei große Spiele füllen 500 GB. Nimm mindestens 1 TB.

## Wenn das Geld nicht reicht {#drei-budgets-drei-schwerpunkte}

Streich in dieser Reihenfolge, und zwar von oben nach unten:

<Flow steps={[
["Beleuchtung und Optik", "Glasfront, RGB-Lüfter, beleuchteter Speicher. Kostet Geld, bringt nichts außer Licht."],
["Speichermenge", "16 statt 32 GB, als zwei Riegel. Für reines Spielen vertretbar. Wenn die Preise fallen, tauschst du gegen ein größeres Kit."],
["Eine Stufe beim Prozessor", "In WQHD bremst ohnehin meist die Grafikkarte."],
["Eine Stufe bei der Grafikkarte", "Sie lässt sich später am einfachsten tauschen."],
["Nie beim Netzteil", "Board und Netzteil bleiben am längsten im PC. Ein Tausch bedeutet, fast alles neu zu verkabeln."]
]} />

Fertige Zusammenstellungen für drei Budgets findest du unter den Beispiel-Builds, etwa [Gaming in WQHD](/kaufen/beispiel-builds/gaming-wqhd/). Wie du daraus eine eigene Liste machst, zeigt [Teileliste erstellen und prüfen](/kaufen/planung/teileliste-erstellen/).

<Rule text="Kauf kein Teil, dessen Stärke ein anderes Teil in deinem PC nicht ausnutzen kann." />

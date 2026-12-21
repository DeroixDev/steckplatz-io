---
title: "Netzteil kaufen"
description: "Die richtige Wattzahl und Qualität ohne Angstzuschlag."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/netzteil/
  - /grundlagen/leistung/tdp-und-verbrauch/
  - /bauen/zusammenbau/netzteil-einbauen/
sources:
  - title: "Corsair: ATX 3.0 und ATX 3.1 im Vergleich"
    url: "https://corsair.com/explorer/diy-builder/power-supply-units/atx-30-vs-atx-31-whats-the-difference"
---

<Figure scene="netzteil" alt="Netzteil mit Lüfter, Typenschild und modularen Anschlüssen" />

<Facts items={[
["Anteil am Budget", "6 bis 10 %", "hier nicht knausern"],
["Lebensdauer", "10 Jahre und mehr", "überlebt zwei PCs"],
["Wichtigste Angabe", "Leistung auf 12 Volt", "nicht nur die Gesamtzahl"],
["Standard", "ATX 3.1", "mit 12V-2x6 für aktuelle Grafikkarten, ATX 3.0 geht auch"]
]} />

Das Netzteil bringt kein einziges FPS mehr, versorgt aber jedes andere Teil. Ein gutes hält zwei bis drei PC-Generationen. Hier lohnt sich Qualität, zu viel Leistung dagegen kaum.

## Wattzahl bestimmen {#wattzahl-bestimmen}

Rechne so:

1. Maximale Leistungsaufnahme der Grafikkarte laut Hersteller.
2. Plus maximale Leistungsaufnahme der CPU, nicht nur die <GlossaryTooltip termKey="tdp">TDP</GlossaryTooltip>.
3. Plus etwa 75 Watt für Board, RAM, Laufwerke und Lüfter.
4. Plus rund 30 Prozent Reserve für kurze Lastspitzen und spätere Aufrüstung.

**Beispiel:** 300 W Grafikkarte, 140 W CPU und 75 W für den Rest ergeben 515 W. Mit Reserve landest du bei etwa 670 W, also bei einem Modell mit 650 oder 750 W.

Nennt der Hersteller der Grafikkarte eine höhere Empfehlung, halte dich daran.

<Tiers pick="750 bis 850 Watt" items={[
["550 bis 650 Watt", "Büro bis Full-HD-Gaming", ["Grafikkarten bis etwa 200 Watt", "Sechs- bis Achtkerner", "Leise, weil selten stark ausgelastet"]],
["750 bis 850 Watt", "WQHD und die meisten Spiele-PCs", ["Grafikkarten bis etwa 320 Watt", "Reserve für die nächste Kartengeneration", "Meist mit dem neuen Stecker als eigenem Kabel"]],
["1000 Watt und mehr", "Spitzenkarten und Workstations", ["Grafikkarten ab 400 Watt", "Prozessoren mit sehr hoher Leistungsaufnahme", "Für alles darunter rausgeworfenes Geld"]]
]} />

Die Stufen sind Anhaltspunkte. Genauer rechnet der Netzteilrechner unter [Netzteil](/grundlagen/komponenten/netzteil/), und der [PC-Planer](/planer/) prüft es für deine Liste.

## Qualität erkennen {#qualitaet-erkennen}

- **Lange Garantie.** Sieben bis zehn Jahre sind bei guten Modellen üblich.
- **Schutzschaltungen.** OCP, OVP, UVP, OPP, SCP und OTP sollten im Datenblatt stehen.
- **Unabhängige Tests.** Sie messen Spannungsstabilität und Lautstärke, die Packung nicht.
- **80 PLUS.** Sagt etwas über die [Effizienz](/grundlagen/komponenten/netzteil/), aber nichts über die Verarbeitung.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Finger weg</AlertTitle>

Von No-Name-Netzteilen ohne Testberichte und von gebrauchten Geräten unbekannter Herkunft. Ein Defekt kann den ganzen PC mitnehmen.

</AlertContent>
</Alert>

<Example title="Der Adapter aus der Bastelkiste">

Für eine neue Grafikkarte fehlt am alten Netzteil ein Stecker. Ein Adapter von zwei Laufwerkssteckern auf den Grafikkartenstecker schafft Abhilfe. Nach einigen Wochen riecht es verschmort.

Die dünnen Leitungen der Laufwerksstränge sind für solche Ströme nicht gebaut. Der Adapter war heiß geworden und angeschmolzen. Fehlt ein Stecker, ist das Netzteil für diese Karte nicht gedacht. Dann gehört ein passendes Netzteil in den PC, kein Adapter.

</Example>

## Die passenden Stecker {#die-passenden-stecker}

Zähl vor dem Kauf nach: Wie viele 8-Pin-Stecker braucht deine Grafikkarte, oder verlangt sie einen <GlossaryTooltip termKey="12v-2x6">12V-2x6</GlossaryTooltip>-Anschluss? Ein Netzteil mit passendem Kabel ist sauberer als ein Adapter. Der 12V-2x6 aus ATX 3.1 ist die überarbeitete Form des älteren 12VHPWR: Die Kontakte für Strom und Masse sind länger, die beiden Fühlerkontakte kürzer. Sitzt der Stecker nicht ganz, schaltet die Karte ab, statt weiter bis zu 600 Watt über eine halbe Verbindung zu ziehen. Manche Mainboards haben außerdem zwei CPU-Anschlüsse, meist genügt einer.

<Checklist id="netzteil-kauf" title="Vor dem Bestellen" items={[
"Leistung passt zur Rechnung, mit 20 bis 30 Prozent Reserve",
"Genug Stecker für CPU und Grafikkarte, als eigene Kabel",
"Unabhängiger Test liegt vor und bescheinigt saubere Spannungen",
"Garantie mindestens sieben Jahre",
"Schutzschaltungen vollständig aufgeführt",
"Länge passt ins Gehäuse, Kabel reichen bis zum CPU-Anschluss oben"
]} />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Lohnt sich Platin oder Titan gegenüber Gold?", "Nur bei sehr vielen Betriebsstunden unter Last. Für die meisten rechnet sich der Aufpreis über die Stromkosten nicht. Gold ist der vernünftige Punkt."],
["Modular, teilmodular oder fest?", "Vollmodular ist am bequemsten, teilmodular fast genauso gut, weil die fest angebrachten Kabel ohnehin jeder braucht. Feste Kabel sind in Ordnung, wenn der Preis stimmt und das Gehäuse Platz zum Verstauen hat."],
["Kann ein Netzteil zu stark sein?", "Schaden kann es nicht. Es kostet nur mehr und arbeitet im Leerlauf minimal weniger effizient."],
["Was bedeutet die Zahl der Schienen?", "Sie beschreibt, wie die 12-Volt-Leistung intern aufgeteilt und abgesichert ist. Für die Auswahl ist das selten entscheidend, gute Modelle gibt es in beiden Bauarten."]
]} />

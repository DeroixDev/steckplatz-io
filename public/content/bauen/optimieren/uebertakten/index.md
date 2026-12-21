---
title: "Übertakten"
description: "Was heute noch drin ist und welche Risiken bleiben."
updated: 2026-12-21
related:
  - /bauen/optimieren/undervolting/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /kaufen/preise-und-deals/garantie-und-widerruf/
sources:
  - title: "AMD: EXPO und Hinweis zur Garantie beim Übertakten"
    url: "https://www.amd.com/en/products/processors/technologies/expo.html"
---

## Lohnt es sich noch? {#lohnt-es-sich-noch}

<Facts items={[
["Gewinn heute", "Wenige Prozent", "bei CPU und Grafikkarte"],
["Größter Hebel", "Speicherprofil", "ein Klick im BIOS"],
["Aufwand", "Stunden bis Tage", "das meiste ist Testen"],
["Risiko", "Instabilität", "Datenverlust möglich"]
]} />

Kaum. Früher blieben 20 bis 30 Prozent Reserve liegen. Heute takten Prozessoren und Grafikkarten von allein so hoch, wie Temperatur und Leistung es erlauben. Die Hersteller nutzen den Spielraum selbst aus.

<Bars title="Was von Hand noch drin ist" unit=" %" max={10} rows={[["Speicherprofil einschalten", 8, "Streng genommen Übertakten, gehört zum Pflichtprogramm"], ["RAM-Timings von Hand", 4, "Viele Stunden Arbeit"], ["Grafikkarte", 5, "20 bis 25 Prozent mehr Verbrauch"], ["CPU auf allen Kernen", 3, "In Spielen oft sogar langsamer"]]} note="Grobe Größenordnung in Spielen am jeweiligen Limit." />

Wenn du nur eins davon machst, dann das Speicherprofil. Wie das geht, steht unter [BIOS-Grundeinstellungen](/bauen/erster-start/bios-grundeinstellungen/#speicherprofil-aktivieren). Für alle anderen Ziele ist [Undervolting](/bauen/optimieren/undervolting/) heute der bessere Weg: gleiche Leistung, weniger Lärm.

Macht es dir Spaß, ist das Grund genug. Dann aber richtig.

<Tabs title="Begriffe, die dir begegnen" tabs={[
["Prozessor", ["Multiplikator: Faktor, mit dem der Grundtakt zum Kerntakt wird", "Kernspannung: mehr davon stabilisiert hohen Takt und erzeugt viel mehr Wärme", "Lastausgleich der Spannung, kurz LLC: verhindert, dass die Spannung unter Last absackt", "Automatik des Herstellers: hebt die Grenzen an, statt feste Werte zu setzen. Meist die bessere Wahl"]],
["Arbeitsspeicher", ["Datenrate: wie viele Übertragungen pro Sekunde", "Haupttimings: Wartezeiten in Takten, kleiner ist schneller", "Speicherspannung: bei DDR5 ab Werk 1,1 Volt, Profile nutzen bis etwa 1,4", "Training: das Board misst bei jedem geänderten Wert neu aus"]],
["Grafikkarte", ["Takt des Chips und Takt des Speichers als zwei getrennte Regler", "Leistungslimit: wie viel Watt die Karte ziehen darf", "Spannungskurve: welcher Takt bei welcher Spannung anliegt", "Lüfterkurve: gehört dazu, weil mehr Leistung mehr Wärme ist"]]
]} />

## RAM, GPU und CPU {#ram-gpu-und-cpu}

**Grafikkarte.** Der zugänglichste Einstieg, weil nichts dauerhaft verstellt wird.

<Flow title="Mit MSI Afterburner" steps={[
["Leistungslimit aufs Maximum", "Ohne das bremst die Karte sich selbst."],
["Kerntakt in Schritten von 25 MHz", "Nach jedem Schritt zehn Minuten testen."],
["Absturz? 50 MHz zurück", "Das ist dein Wert."],
["Speichertakt in Schritten von 100 MHz", "Achtung: GDDR korrigiert Fehler. Es stürzt nichts ab, es wird nur langsamer. Deshalb FPS messen."]
]} />

**RAM.** Der größte Hebel für CPU-lastige Spiele. Zuerst Datenrate, dann die Haupttimings, dann tRFC und tREFI. Nach jeder Änderung ein Speichertest, denn instabiler RAM beschädigt Dateien, ohne dass du es merkst. Wie du dabei Schritt für Schritt vorgehst und Stabilität nachweist, steht in der Vertiefung [Speicher-Timings von Hand einstellen und prüfen](/bauen/optimieren/speicher-timings/).

**CPU.** Bei AMD über Precision Boost Overdrive und Curve Optimizer, nicht mit festem Takt. Prozessoren mit X3D sind empfindlich bei der Spannung, deren Grenzen solltest du nicht anfassen. Bei Intel brauchst du ein Modell mit K und ein Z-Board.

## Risiken und Garantie {#risiken-und-garantie}

- **Datenverlust** ist das realistischste Risiko, ausgelöst durch instabilen RAM. Vorher sichern.
- **Alterung:** Zu viel Spannung schädigt Chips langsam und endgültig. Takt allein tut das nicht.
- **Wärme an Spannungswandlern** bei einfachen Boards.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Garantie</AlertTitle>

AMD und Intel schließen Schäden durch Übertakten von der Garantie aus, auch wenn sie die Funktion selbst anbieten. Kartenhersteller handhaben es unterschiedlich. Lies die Bedingungen, bevor du Spannungen erhöhst.

</AlertContent>
</Alert>

<Checklist id="oc" title="Bevor du anfängst" items={["Wichtige Daten gesichert", "Ausgangswerte gemessen: FPS, Takt, Temperatur, Verbrauch", "Weiß, wie man das BIOS zurücksetzt", "Nur eine Einstellung auf einmal", "Spannungsgrenzen für genau diesen Chip nachgelesen"]} />

Startet nach einer Änderung nichts mehr, hilft ein Zurücksetzen: [BIOS zurücksetzen](/fehler/startprobleme/kein-bild/#bios-zuruecksetzen).

<Example title="Schneller getaktet, langsamer gerechnet">

Ein Prozessor wird von Hand auf einen festen, hohen Takt für alle Kerne gestellt. Der Benchmark für alle Kerne steigt um vier Prozent. In Spielen sinkt die Bildrate.

Ab Werk durfte ein einzelner Kern kurzzeitig höher takten als der feste Wert. Spiele hängen oft an genau diesem einen Kern. Die Automatik des Herstellers war hier schlauer als die feste Einstellung. Miss nach jeder Änderung das, was du tatsächlich tust.

</Example>

<Rule text="Ändere immer nur einen Wert, teste, schreib auf. Wer drei Dinge gleichzeitig verstellt, weiß danach nichts." />

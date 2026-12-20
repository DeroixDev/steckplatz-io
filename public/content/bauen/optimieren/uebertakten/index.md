---
title: "Übertakten"
description: "Was heute noch drin ist und welche Risiken bleiben."
updated: 2026-12-20
related:
  - /bauen/optimieren/undervolting/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /kaufen/preise-und-deals/garantie-und-widerruf/
---

## Lohnt es sich noch? {#lohnt-es-sich-noch}

Kaum. Früher blieben 20 bis 30 Prozent Reserve liegen. Heute takten Prozessoren und Grafikkarten von allein so hoch, wie Temperatur und Leistung es erlauben. Die Hersteller nutzen den Spielraum selbst aus.

<Bars title="Was von Hand noch drin ist" unit=" %" max={10} rows={[["Speicherprofil einschalten", 8, "Streng genommen Übertakten, gehört zum Pflichtprogramm"], ["RAM-Timings von Hand", 4, "Viele Stunden Arbeit"], ["Grafikkarte", 5, "20 bis 25 Prozent mehr Verbrauch"], ["CPU auf allen Kernen", 3, "In Spielen oft sogar langsamer"]]} note="Grobe Größenordnung in Spielen am jeweiligen Limit." />

Wenn du nur eins davon machst, dann das Speicherprofil. Wie das geht, steht unter [BIOS-Grundeinstellungen](/bauen/erster-start/bios-grundeinstellungen/#speicherprofil-aktivieren). Für alle anderen Ziele ist [Undervolting](/bauen/optimieren/undervolting/) heute der bessere Weg: gleiche Leistung, weniger Lärm.

Macht es dir Spaß, ist das Grund genug. Dann aber richtig.

## RAM, GPU und CPU {#ram-gpu-und-cpu}

**Grafikkarte.** Der zugänglichste Einstieg, weil nichts dauerhaft verstellt wird.

<Flow title="Mit MSI Afterburner" steps={[
["Leistungslimit aufs Maximum", "Ohne das bremst die Karte sich selbst."],
["Kerntakt in Schritten von 25 MHz", "Nach jedem Schritt zehn Minuten testen."],
["Absturz? 50 MHz zurück", "Das ist dein Wert."],
["Speichertakt in Schritten von 100 MHz", "Achtung: GDDR korrigiert Fehler. Es stürzt nichts ab, es wird nur langsamer. Deshalb FPS messen."]
]} />

**RAM.** Der größte Hebel für CPU-lastige Spiele. Zuerst Datenrate, dann die Haupttimings, dann tRFC und tREFI. Nach jeder Änderung ein Speichertest, denn instabiler RAM beschädigt Dateien, ohne dass du es merkst.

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

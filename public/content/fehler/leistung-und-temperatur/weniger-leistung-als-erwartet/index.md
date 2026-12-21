---
title: "Weniger Leistung als erwartet"
description: "Speicherprofil, Anbindung und Energieplan prüfen."
updated: 2026-12-21
related:
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /grundlagen/kompatibilitaet/pcie-lanes/
  - /grundlagen/leistung/benchmarks-lesen/
sources:
  - title: "ComputerBase: 3DMark Steel Nomad im Test"
    url: "https://www.computerbase.de/2024-05/3dmark-steel-nomad-test/"
---

Dein neuer PC bringt 80 FPS, im Test sind es 120. Oft liegt es an einer Einstellung, die fünf Sekunden kostet. Manchmal ist auch die Erwartung falsch. Kläre das zuerst.

<Facts items={[
["Häufigste Ursache", "RAM im Schongang", "Profil nicht aktiv"],
["Zweithäufigste", "Falscher Vergleich", "andere Einstellungen als im Test"],
["Normal", "Bis 10 % Abweichung", "zwischen zwei Systemen"],
["Dauer", "5 bis 30 Minuten", "die Liste abarbeiten"]
]} />

## Vergleichswert finden {#vergleichswert-finden}

<Flow steps={[
["3DMark Steel Nomad laufen lassen", "Auch ohne bezahlte Lizenz nutzbar. Dein Ergebnis vergleichst du mit PCs, die dieselbe Grafikkarte haben, etwa in der Community-Liste von ComputerBase."],
["Abweichung ablesen", "Bis 5 Prozent darunter ist normale Streuung. Ab 10 Prozent lohnt die Suche."],
["Cinebench für die CPU", "Den Wert mit einem Test deiner CPU vergleichen."],
["Spiel vergleichen", "Gleiche Auflösung, gleiche Details, Upscaling gleich, gleiche Szene."]
]} />

Der letzte Punkt erklärt viele Enttäuschungen. In Testtabellen steht oft Upscaling oder Frame Generation im Kleingedruckten, siehe [Benchmarks richtig lesen](/grundlagen/leistung/benchmarks-lesen/).

<Causes items={[
["Speicherprofil nicht aktiv oder nur ein Kanal", "oft", "Im Task-Manager steht eine niedrige Geschwindigkeit oder nur ein belegter Steckplatz.", "Profil im BIOS einschalten, Riegel richtig stecken."],
["Vergleich mit anderen Einstellungen", "oft", "Der Test nutzte Upscaling, Zwischenbilder oder eine andere Szene.", "Exakt dieselben Einstellungen und denselben eingebauten Benchmark verwenden."],
["Monitor am Mainboard angeschlossen", "manchmal", "Die Grafikkarte ist kaum ausgelastet, das Bild kommt über die Prozessorgrafik.", "Kabel an die Grafikkarte stecken."],
["Drosselung durch Hitze oder Leistungslimit", "manchmal", "Die FPS starten hoch und sinken nach einigen Minuten.", "Temperaturen und Limits auslesen, Kühlung prüfen."],
["Karte im falschen Slot", "selten", "Die Anbindung zeigt x4 oder x8 statt x16.", "In den obersten langen Slot umstecken."],
["Stromsparmodus oder Treiberreste", "selten", "Leistung in allen Programmen gleichmäßig zu niedrig.", "Energiemodus prüfen, Grafiktreiber sauber neu installieren."]
]} />

## Speicherprofil und Dual Channel {#speicherprofil-und-dual-channel}

Die beiden häufigsten Ursachen bei neuen PCs:

| Prüfen | Wo | Soll |
| --- | --- | --- |
| Geschwindigkeit | Task-Manager, Leistung, Arbeitsspeicher | Wert auf der Packung |
| Kanäle | CPU-Z, Memory, Channel # | 2 x 64 oder 4 x 32 Bit |
| Steckplätze | Blick auf das Board | Zweiter und vierter Slot |

<Bars title="Was Fehler beim RAM kosten können" unit=" %" max={100} rows={[["Richtig eingerichtet", 100], ["Ohne Speicherprofil", 90, "5 bis 15 Prozent weniger"], ["Nur ein Riegel", 80, "10 bis 30 Prozent weniger"]]} note="Grobe Spanne in Spielen, die an der CPU hängen. Am GPU-Limit fällt es weniger auf." />

## PCIe-Anbindung und Drosselung {#pcie-anbindung-und-drosselung}

**Anbindung.** GPU-Z zeigt unter "Bus Interface" zum Beispiel `PCIe x16 5.0 @ x16 4.0`. Vorn steht, was die Karte kann, hinten, was gerade anliegt. Klick auf das Fragezeichen und starte den Test, sonst siehst du den Stromsparmodus. Steht hinten x4 oder x1, sitzt die Karte schief, im falschen Slot oder teilt sich Leitungen: [PCIe: Generationen und Lanes](/grundlagen/kompatibilitaet/pcie-lanes/).

**Drosselung.** In HWiNFO gibt es Zeilen wie "Thermal Throttling" und "Power Limit Exceeded". Ein Ja bei Temperatur heißt: erst kühlen. Das Leistungslimit zu erreichen ist bei Grafikkarten dagegen normal.

<Decide question="Wie ist die Auslastung der Grafikkarte im Spiel?" options={[
["95 bis 100 Prozent, aber wenig FPS", "Karte arbeitet, ist aber gebremst", "Takt und Temperatur ansehen. Liegt der Takt weit unter dem Datenblatt, drosselt sie.", "/fehler/leistung-und-temperatur/pc-zu-heiss/#grafikkarte-zu-heiss", "Grafikkarte zu heiß"],
["Deutlich unter 90 Prozent", "Etwas anderes bremst", "CPU, RAM, eine FPS-Grenze oder V-Sync.", "/grundlagen/leistung/flaschenhals/", "Limit erkennen"],
["Nahe null", "Falsche Grafikeinheit", "Das Monitorkabel steckt am Mainboard, oder Windows nimmt die Grafik der CPU. Unter Einstellungen, Bildschirm, Grafik umstellen."]
]} />

<Checklist id="leistung" title="Fünf-Minuten-Liste" items={["Monitorkabel an der Grafikkarte", "Speicherprofil aktiv", "Zwei Riegel in Slot 2 und 4", "Grafikkarte im obersten Slot mit x16", "Energieplan nicht auf 'Energiesparen'", "Keine vergessene FPS-Grenze im Treiber", "Chipsatztreiber installiert", "Bildrate des Monitors richtig eingestellt"]} />

<Example title="Die Grafikkarte, die nur zusah">

Ein neuer Rechner erreicht in Spielen kaum 30 FPS. Die Auslastung der Grafikkarte liegt bei null bis fünf Prozent, der Prozessor ist am Anschlag.

Das Monitorkabel steckte in einer Buchse des Mainboards. Das Bild wurde von der kleinen Grafikeinheit im Prozessor berechnet, die teure Karte hatte nichts zu tun. Ein Griff zum Kabel, und die Bildrate vervierfachte sich.

</Example>

<Rule text="Vergleich nie mit einer Zahl, deren Einstellungen du nicht kennst. Ohne gleiche Bedingungen gibt es kein „zu wenig“." />

---
title: "Auflösung, Upscaling und Frame Generation"
description: "Was DLSS, FSR und XeSS tun und was sie kosten."
updated: 2026-12-20
related:
  - /kaufen/kaufberatung/grafikkarte-kaufen/
  - /kaufen/kaufberatung/monitor-kaufen/
  - /grundlagen/leistung/vram/
sources:
  - title: "wccftech: DLSS, FSR und XeSS im Vergleich"
    url: "https://wccftech.com/roundup/nvidia-dlss-vs-amd-fsr-vs-intel-xess-everything-you-need-to-know/"
  - title: "Windows Forum: XeSS 3 mit vierfacher Frame Generation"
    url: "https://windowsforum.com/news/intel-xess-3-ships-4x-frame-generation-ahead-of-amd.445097/"
---

Die meisten aufwendigen Spiele werden heute nicht mehr in der Auflösung gerechnet, die dein Monitor zeigt. Das ist kein Trick zum Schummeln, sondern spart Arbeit an einer Stelle, an der man sie kaum sieht.

## Auflösung und GPU-Last {#aufloesung-und-gpu-last}

4K hat viermal so viele Pixel wie Full HD. Die Grafikkarte muss fast alle davon einzeln berechnen. Darum brechen die FPS ein, sobald die Auflösung steigt, während die CPU davon nichts mitbekommt.

| Auflösung | Pixel | Im Vergleich zu Full HD |
| --- | --- | --- |
| Full HD, 1920 x 1080 | 2,1 Mio. | 1,0-fach |
| WQHD, 2560 x 1440 | 3,7 Mio. | 1,8-fach |
| UWQHD, 3440 x 1440 | 5,0 Mio. | 2,4-fach |
| 4K, 3840 x 2160 | 8,3 Mio. | 4,0-fach |

## Upscaling {#upscaling}

Das Spiel rechnet intern kleiner. Eine Software setzt daraus mit Daten aus früheren Bildern und Bewegungsinformationen das große Bild zusammen.

<Diagram name="aufloesung" />

Alle drei Grafikhersteller haben eine Lösung. Stand Dezember 2026:

| Technik | Läuft am besten auf | Einordnung |
| --- | --- | --- |
| DLSS 4.5 | GeForce RTX, alle Generationen | In Vergleichen meist die schärfste Darstellung |
| FSR 4.1 | Radeon RX 9000, später auch auf ältere Karten erweitert | Großer Sprung gegenüber FSR 3, liegt nahe an DLSS |
| XeSS 3 | Intel Arc, mit Abstrichen auf allen Karten | Guter Ersatz, wenn die anderen nicht gehen |

**Quality** ist in 4K und WQHD fast immer eine gute Wahl. In Full HD bleibt intern nur noch 1280 x 720 übrig, dort siehst du den Verlust eher. Probier es an dünnen Linien wie Zäunen und Haaren aus, nicht am Standbild.

<Matrix title="In welcher Auflösung intern gerechnet wird" corner="Stufe" cols={["Full HD", "WQHD", "4K"]} rows={[
["Qualität, 67 %", "1280 × 720", "1707 × 960", "2560 × 1440"],
["Ausgewogen, 58 %", "1114 × 626", "1485 × 835", "2227 × 1253"],
["Leistung, 50 %", "960 × 540", "1280 × 720", "1920 × 1080"]
]} note="Übliche Faktoren je Achse. Einzelne Spiele und Techniken weichen leicht ab." />

Die Tabelle erklärt, warum Upscaling in 4K so gut aussieht und in Full HD oft enttäuscht. In 4K steht selbst in der Stufe Leistung noch ein volles Full-HD-Bild als Ausgangsmaterial bereit. In Full HD bleibt dafür nur etwa ein Viertel davon.

## Frame Generation und Latenz {#frame-generation-und-latenz}

Frame Generation erfindet zwischen zwei gerechneten Bildern zusätzliche. Das Bild wirkt flüssiger, aber das Spiel reagiert nicht schneller auf deine Maus. Im Gegenteil: Das neueste Bild muss kurz warten, bis die Zwischenbilder gezeigt wurden.

<Bars title="Anzeige und Gefühl sind zweierlei" unit=" FPS" focus="Wirklich gerechnet" note="Rechenbeispiel mit vierfacher Frame Generation. Auf Eingaben reagiert das Spiel wie bei knapp 60 FPS." rows={[["Anzeige", 240], ["Wirklich gerechnet", 60]]} />

Die Regel dazu ist einfach: Ab etwa 60 gerechneten FPS ist Frame Generation ein schönes Extra für schnelle Monitore. Darunter macht sie ein zähes Spiel nur optisch glatter. Für schnelle Shooter bleibt sie aus.

<Alert variant="info">
<AlertContent>
<AlertTitle>In Tests genau hinsehen</AlertTitle>

Ein Balken mit 240 FPS und ein Balken mit 80 FPS können dieselbe Karte zeigen, einmal mit und einmal ohne Frame Generation. Achte auf das Kleingedruckte, siehe [Benchmarks richtig lesen](/grundlagen/leistung/benchmarks-lesen/).

</AlertContent>
</Alert>

Upscaling spart auch etwas <GlossaryTooltip termKey="vram">VRAM</GlossaryTooltip>, Frame Generation kostet welchen. Bei Karten mit 8 GB kann das den Ausschlag geben. Mehr dazu unter [Wie viel VRAM ist genug?](/grundlagen/leistung/vram/).

## Welche Einstellung für wen {#welche-einstellung-fuer-wen}

<Tabs tabs={[
["Full HD", ["Wenn möglich nativ spielen", "Upscaling höchstens in der Stufe Qualität", "Die Kantenglättung des Upscalers bei voller Auflösung ist hier oft die schönste Lösung", "Zwischenbilder nur bei bereits flüssigem Bild"]],
["WQHD", ["Qualität ist fast immer ein Gewinn", "Ausgewogen, wenn Raytracing dazukommt", "Schärfe im Spielmenü nachregeln, falls das Bild weich wirkt"]],
["4K", ["Qualität oder Ausgewogen als Normalfall", "Leistung ist hier gut brauchbar", "Erst Upscaling einschalten, dann über Zwischenbilder nachdenken"]]
]} />

<Myths items={[
["Upscaling ist nur etwas für schwache Karten", "falsch", "Auch die schnellsten Karten nutzen es, um Raytracing in 4K flüssig darzustellen. Viele Spiele sind inzwischen darauf ausgelegt."],
["Natives Bild ist immer schärfer", "teils", "Gegen eine schlechte Kantenglättung gewinnt gutes Upscaling in der Stufe Qualität oft, vor allem bei feinen Linien wie Zäunen und Kabeln."],
["Zwischenbilder verdoppeln die Leistung", "falsch", "Sie verdoppeln die angezeigte Bildrate. Das Spiel reagiert weiter im Takt der echten Bilder."],
["Ein Monitor sollte immer in seiner eigenen Auflösung laufen", "stimmt", "Stell im Spiel die Auflösung des Monitors ein und regle die Last über das Upscaling. Eine niedrigere Ausgabeauflösung sieht deutlich schlechter aus."]
]} />

Wie Auflösung, Größe und Sitzabstand zusammenhängen, rechnet dir der Rechner unter [Monitor kaufen](/kaufen/kaufberatung/monitor-kaufen/) aus.

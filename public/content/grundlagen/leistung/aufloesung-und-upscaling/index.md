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

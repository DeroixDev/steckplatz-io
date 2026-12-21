---
title: "Auflösung, Upscaling und Frame Generation"
published: 2026-12-20
description: "Was DLSS, FSR und XeSS tun und was sie kosten."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/grafikkarte-kaufen/
  - /kaufen/kaufberatung/monitor-kaufen/
  - /grundlagen/leistung/vram/
sources:
  - title: "Nvidia: DLSS 4.5 mit zweiter Transformer-Generation"
    url: "https://www.nvidia.com/en-au/geforce/news/dlss-4-5-rtx-path-tracing-game-announcements-gdc-2026/"
  - title: "AMD: FSR Upscaling 4.1 für weitere Grafikkarten"
    url: "https://newsroom.amd.com/news/amd-fsr-upscaling-4-1-boosts-frames-image-quality/"
  - title: "wccftech: DLSS, FSR und XeSS im Vergleich"
    url: "https://wccftech.com/roundup/nvidia-dlss-vs-amd-fsr-vs-intel-xess-everything-you-need-to-know/"
  - title: "Windows Forum: XeSS 3 mit vierfacher Frame Generation"
    url: "https://windowsforum.com/news/intel-xess-3-ships-4x-frame-generation-ahead-of-amd.445097/"
  - title: "NVIDIA: Reflex für Entwickler"
    url: "https://developer.nvidia.com/reflex"
  - title: "NVIDIA: DLSS 3 mit Frame Generation und Reflex"
    url: "https://www.nvidia.com/en-eu/geforce/news/dlss3-ai-powered-neural-graphics-innovations/"
  - title: "AMD GPUOpen: Radeon Anti-Lag 2"
    url: "https://gpuopen.com/anti-lag-2/"
---

Die meisten aufwendigen Spiele werden heute nicht mehr in der Auflösung gerechnet, die dein Monitor zeigt. Und viele zeigen mehr Bilder, als sie berechnen. Das ist kein Trick zum Schummeln, sondern spart Arbeit an Stellen, an denen man sie kaum sieht. Damit du die Regler richtig setzt, musst du aber wissen, welcher Trick was kostet: Upscaling kostet ein wenig Schärfe, Frame Generation kostet Reaktionszeit.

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
| FSR 4.1 | Radeon RX 9000, inzwischen auch RX 7000 und RX 6000 | Großer Sprung gegenüber FSR 3, liegt nahe an DLSS |
| XeSS 3 | Intel Arc, mit Abstrichen auf allen Karten | Guter Ersatz, wenn die anderen nicht gehen |

Wie viel Ausgangsmaterial der Upscaler bekommt, hängt von der Stufe und deiner Auflösung ab:

<Matrix title="In welcher Auflösung intern gerechnet wird" corner="Stufe" cols={["Full HD", "WQHD", "4K"]} rows={[
["Qualität, 67 %", "1280 × 720", "1707 × 960", "2560 × 1440"],
["Ausgewogen, 58 %", "1114 × 626", "1485 × 835", "2227 × 1253"],
["Leistung, 50 %", "960 × 540", "1280 × 720", "1920 × 1080"]
]} note="Übliche Faktoren je Achse. Einzelne Spiele und Techniken weichen leicht ab." />

Die Tabelle erklärt, warum Upscaling in 4K so gut aussieht und in Full HD oft enttäuscht. In 4K steht selbst in der Stufe Leistung noch ein volles Full-HD-Bild als Ausgangsmaterial bereit. In Full HD bleibt in der Stufe Qualität nur noch 1280 x 720 übrig, dort siehst du den Verlust eher. Probier es an dünnen Linien wie Zäunen und Haaren aus, nicht am Standbild.

Upscaling bringt echte zusätzliche Bilder. Das Spiel rechnet schneller und reagiert deshalb auch schneller auf deine Eingaben. Nebenbei spart es etwas <GlossaryTooltip termKey="vram">VRAM</GlossaryTooltip>.

## Frame Generation und Latenz {#frame-generation-und-latenz}

Frame Generation erfindet zwischen zwei gerechneten Bildern zusätzliche. Das Bild wirkt flüssiger, aber das Spiel reagiert nicht schneller auf deine Maus. Im Gegenteil: Das neueste Bild muss kurz warten, bis die Zwischenbilder gezeigt wurden.

<Bars title="Anzeige und Gefühl sind zweierlei" unit=" FPS" focus="Wirklich gerechnet" note="Rechenbeispiel mit vierfacher Frame Generation. Auf Eingaben reagiert das Spiel wie bei knapp 60 FPS." rows={[["Anzeige", 240], ["Wirklich gerechnet", 60]]} />

Die Regel dazu ist einfach: Ab etwa 60 gerechneten FPS ist Frame Generation ein schönes Extra für schnelle Monitore. Darunter macht sie ein zähes Spiel nur optisch glatter. Für schnelle Shooter bleibt sie aus. Und sie kostet VRAM. Bei Karten mit 8 GB kann das den Ausschlag geben, siehe [Wie viel VRAM ist genug?](/grundlagen/leistung/vram/).

In Tests heißt das: Ein Balken mit 240 FPS und einer mit 80 FPS können dieselbe Karte zeigen, einmal mit und einmal ohne Frame Generation. Achte auf das Kleingedruckte, siehe [Benchmarks richtig lesen](/grundlagen/leistung/benchmarks-lesen/).

## Die Wartezeit wieder hereinholen {#reflex-und-anti-lag}

Die Verzögerung entsteht nicht nur durch Zwischenbilder. Sobald die Grafikkarte das Limit ist, rechnet die CPU ihr Bilder voraus. Diese Bilder stehen in einer Warteschlange. Deine Mausbewegung landet hinten an und erscheint erst, wenn die Schlange abgearbeitet ist.

Genau dort setzen Nvidia Reflex und AMD Anti-Lag 2 an. Nvidia beschreibt Reflex so: Es stimmt die Arbeit von CPU und Grafikkarte so ab, dass jedes Bild gerade rechtzeitig fertig wird. Die Warteschlange vor der Grafikkarte verschwindet. AMD beschreibt Anti-Lag 2 ähnlich als zeitliche Abstimmung zwischen CPU und Grafikkarte, eingesetzt im Spiel direkt bevor die Eingaben abgefragt werden. Beide wirken vor allem dann, wenn die Grafikkarte das Limit ist.

<Flow title="Warum die Maus manchmal träge wirkt" steps={[
["Grafikkarte ist das Limit", "Sie braucht für jedes Bild länger als die CPU."],
["CPU rechnet voraus", "Fertige Aufträge stapeln sich in einer Warteschlange vor der Grafikkarte."],
["Eingabe wartet", "Deine Mausbewegung steckt im neuesten Auftrag, ganz hinten in der Schlange."],
["Reflex oder Anti-Lag 2", "Die CPU fängt jedes Bild erst so spät an, dass es ohne Wartezeit drankommt. Die Eingabe ist frischer."]
]} />

Zwei Dinge musst du dazu wissen. Beide Techniken muss das Spiel selbst einbauen, ein Schalter im Treiber allein reicht nicht. Und sie gehören mit Frame Generation zusammen: Nvidia hat Reflex von Anfang an als festen Teil von DLSS 3 eingebaut. Bei AMD ist Anti-Lag 2 ein eigenes Paket, das laut AMD mit der Frame Generation von FSR zusammenarbeitet. Findest du im Spielmenü eine dieser Optionen, schalte sie ein, wenn du Frame Generation nutzt.

## Welche Einstellung für wen {#welche-einstellung-fuer-wen}

<Tabs tabs={[
["Full HD", ["Wenn möglich nativ spielen", "Upscaling höchstens in der Stufe Qualität", "Die Kantenglättung des Upscalers bei voller Auflösung ist hier oft die schönste Lösung", "Zwischenbilder nur bei bereits flüssigem Bild"]],
["WQHD", ["Qualität ist fast immer ein Gewinn", "Ausgewogen, wenn Raytracing dazukommt", "Schärfe im Spielmenü nachregeln, falls das Bild weich wirkt"]],
["4K", ["Qualität oder Ausgewogen als Normalfall", "Leistung ist hier gut brauchbar", "Erst Upscaling einschalten, dann über Zwischenbilder nachdenken"]]
]} />

Stell im Spiel immer die Auflösung des Monitors ein und regle die Last über das Upscaling. Eine niedrigere Ausgabeauflösung sieht deutlich schlechter aus.

<Myths items={[
["Upscaling ist nur etwas für schwache Karten", "falsch", "Auch die schnellsten Karten nutzen es, um Raytracing in 4K flüssig darzustellen. Viele Spiele sind inzwischen darauf ausgelegt."],
["Natives Bild ist immer schärfer", "teils", "Gegen eine schlechte Kantenglättung gewinnt gutes Upscaling in der Stufe Qualität oft, vor allem bei feinen Linien wie Zäunen und Kabeln."],
["Zwischenbilder verdoppeln die Leistung", "falsch", "Sie verdoppeln die angezeigte Bildrate. Das Spiel reagiert weiter im Takt der echten Bilder."]
]} />

Wie Auflösung, Größe und Sitzabstand zusammenhängen, rechnet dir der Rechner unter [Monitor kaufen](/kaufen/kaufberatung/monitor-kaufen/) aus.

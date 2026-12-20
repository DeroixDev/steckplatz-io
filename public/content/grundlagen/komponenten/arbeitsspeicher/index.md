---
title: "Arbeitsspeicher (RAM)"
description: "Kapazität, Takt, Latenz und Dual Channel verständlich gemacht."
updated: 2026-12-20
related:
  - /kaufen/kaufberatung/ram-kaufen/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /bauen/zusammenbau/ram-einbauen/
---

<Model3d part="ram" caption="Zwei Riegel DDR5 mit Kühlblech. Die Kerbe unten sitzt nicht in der Mitte, deshalb passt jeder Riegel nur in eine Richtung." />

## Wofür RAM da ist {#wofuer-ram-da-ist}

Im Arbeitsspeicher liegt alles, womit der PC gerade arbeitet: Windows, der Browser mit seinen Tabs, das Spiel, das Dokument. Er ist rund tausendmal reaktionsschneller als eine SSD, vergisst aber alles, sobald der Strom weg ist.

Wird er voll, schiebt Windows Teile auf die SSD. Der PC läuft weiter, fühlt sich aber an wie mit angezogener Handbremse. Mehr RAM als nötig macht dagegen nichts schneller.

## Kapazität, Takt und Latenz {#kapazitaet-takt-und-latenz}

| Menge | Reicht für |
| --- | --- |
| 16 GB | Büro, Surfen, ältere und viele aktuelle Spiele ohne viel nebenher |
| 32 GB | Gaming mit Browser und Chat im Hintergrund, der sinnvolle Standard |
| 64 GB | Videoschnitt, große Projekte, virtuelle Maschinen |

Bei der Geschwindigkeit gibt es zwei Zahlen. Die **Datenrate** in MT/s sagt, wie viel pro Sekunde durchpasst. Die <GlossaryTooltip termKey="cl">CL</GlossaryTooltip> sagt, wie viele Takte bis zur ersten Antwort vergehen. Erst zusammen ergeben sie eine Wartezeit:

<Calc kind="latenz" />

Probier DDR4-3200 mit CL16 und DDR5-6000 mit CL30: Beide warten 10 Nanosekunden, aber DDR5 liefert danach fast doppelt so viel. Darum ist ein hoher CL-Wert bei DDR5 kein Nachteil für sich.

Verkauft wird RAM mit MHz auf der Packung, gemeint sind MT/s. DDR5-6000 taktet mit 3.000 MHz und überträgt zweimal pro Takt. Zeigt ein Programm 3.000 an, ist alles in Ordnung.

## Warum zwei Riegel besser sind als einer {#warum-zwei-riegel-besser-sind-als-einer}

Übliche Desktop-Prozessoren haben zwei Speicherkanäle. Mit einem Riegel bleibt einer leer.

<Diagram name="kanaele" />

In Spielen, die an der CPU hängen, kostet ein einzelner Riegel spürbar FPS, vor allem bei den langsamsten Bildern. Bei einer Grafikeinheit im Prozessor ist der Unterschied noch größer, weil sie den Arbeitsspeicher als VRAM benutzt.

Die Riegel gehören in den zweiten und vierten Slot von der CPU aus. Wie du sie einsetzt, zeigt [RAM einbauen](/bauen/zusammenbau/ram-einbauen/). Damit sie mit vollem Tempo laufen, musst du danach einmal das [Speicherprofil](/grundlagen/kompatibilitaet/ram-kompatibilitaet/#xmp-und-expo) einschalten.

<Alert variant="info">
<AlertContent>
<AlertTitle>Preise Ende 2026</AlertTitle>

Arbeitsspeicher kostet derzeit ein Vielfaches des Preises von 2025. Den Verlauf zeigt die Seite [Preisentwicklung](/preise/).

</AlertContent>
</Alert>

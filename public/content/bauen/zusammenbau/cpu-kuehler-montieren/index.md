---
title: "CPU-Kühler und Wärmeleitpaste"
description: "Halterung, Paste und gleichmäßiger Anpressdruck."
updated: 2026-12-19
related:
  - /kaufen/kaufberatung/kuehler-kaufen/
  - /bauen/optimieren/luefterkurven/
  - /fehler/leistung-und-temperatur/pc-zu-heiss/
---

Der Kühler soll die Wärme der CPU möglichst ohne Umweg aufnehmen. Dafür braucht es drei Dinge: eine feste Halterung, eine dünne Schicht Paste und gleichmäßigen Druck. Die Bilder zeigen einen Turmkühler. Für eine Wasserkühlung gelten Halterung, Paste und Reihenfolge genauso.

## Halterung montieren {#halterung-montieren}

<BuildStep id="kuehler-halterung" />

Welche Teile du brauchst, hängt vom Sockel ab. Der Kühlerkarton enthält Material für mehrere Plattformen, es bleibt also immer etwas übrig.

| Sockel | Rückplatte |
| --- | --- |
| AMD AM5 | Die vorhandene bleibt am Board. Du löst nur die Kunststoffhalter auf der Vorderseite. |
| AMD AM4 | Wie AM5, aber die Rückplatte wird lose, sobald die Halter ab sind. Von hinten festhalten. |
| Intel LGA1700 und LGA1851 | Meist liegt eine eigene Rückplatte beim Kühler, sie kommt von hinten ans Board. |

Einzelne Kühler machen es anders. Im Zweifel gilt die Anleitung des Kühlers.

## Kühlerboden prüfen {#kuehlerboden-pruefen}

<BuildStep id="kuehler-unterseite" />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Folie ab?</AlertTitle>

Bleibt sie dran, überhitzt die CPU schon nach kurzer Zeit. Beim ersten Einbau passiert das erstaunlich oft.

</AlertContent>
</Alert>

## Wärmeleitpaste auftragen {#waermeleitpaste-auftragen}

<BuildStep id="waermeleitpaste" />

Metall auf Metall klingt nach perfektem Kontakt, ist es aber nicht. Beide Flächen sind unter dem Mikroskop rau, und in den Lücken sitzt Luft, die Wärme kaum leitet. Die <GlossaryTooltip termKey="waermeleitpaste">Wärmeleitpaste</GlossaryTooltip> verdrängt sie. Sie leitet aber schlechter als Metall, deshalb hilft viel nicht viel.

Statt eines Kleckses kannst du auch fünf Punkte setzen: einen mit 3 bis 4 mm in die Mitte und je einen kleinen Richtung Ecken. Auf großen CPUs verteilt sich die Paste damit sicherer bis an den Rand. Quillt am Ende ein wenig an der Seite heraus, schadet das bei üblicher Paste nicht, denn sie leitet keinen Strom. Flüssigmetall ist eine andere Sache und nichts für den ersten PC.

## Über Kreuz festziehen {#ueber-kreuz-festziehen}

<BuildStep id="kuehler-aufsetzen" />

Ziehst du eine Seite sofort ganz fest, kippt der Kühler und schiebt die Paste auf eine Seite. Deshalb immer abwechselnd, bis die Schrauben von selbst stoppen. Die Federn begrenzen den Druck, danach nicht weiter drehen.

Wackel am Ende vorsichtig am Kühler. Er darf sich nicht auf der CPU verdrehen lassen.

## Lüfter anschließen {#luefter-anschliessen}

<BuildStep id="kuehler-luefter" />

Die Richtung erkennst du am Rahmen: Auf der Seite mit den Streben kommt die Luft heraus. Oft ist zusätzlich ein Pfeil eingeprägt. Hat der Kühler zwei Lüfter, blasen beide in dieselbe Richtung. Ragt der vordere über den RAM, darf er ein Stück höher sitzen.

Bei einer Wasserkühlung kommt die Pumpe an den Anschluss, den ihr Handbuch nennt, meist AIO_PUMP oder CPU_FAN.

## Wenn die Temperatur nicht stimmt {#wenn-die-temperatur-nicht-stimmt}

Steigt die CPU im BIOS ohne Last schnell auf 80 Grad oder mehr, schalt aus und prüf Folie, Sitz und Lüfter. Alles Weitere steht unter [PC wird zu heiß](/fehler/leistung-und-temperatur/pc-zu-heiss/).

---
title: "CPU-Kühler kaufen"
description: "Wann ein günstiger Turmkühler reicht und wann eine AiO Sinn ergibt."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/kuehlung/
  - /bauen/zusammenbau/cpu-kuehler-montieren/
  - /bauen/optimieren/luefterkurven/
sources:
  - title: "Noctua: AMD AM5, alles was du wissen musst"
    url: "https://noctua.at/de/am5"
  - title: "Bayerisches Landesamt für Umwelt: Lärm, hören, messen und bewerten"
    url: "https://www.lfu.bayern.de/buerger/doc/uw_34_laerm_messen_bewerten.pdf"
  - title: "ComputerBase: Ryzen 7 9850X3D im Test, Leistungsaufnahme und Fazit"
    url: "https://www.computerbase.de/artikel/prozessoren/amd-ryzen-7-9850x3d-vs-9800x3d-vs-285k-test.95759/seite-4"
  - title: "GameStar: Gaming-PC selbst zusammenstellen, Stand November 2026"
    url: "https://www.gamestar.de/artikel/der-beste-gaming-pc-selbstbau-zusammenstellung-konfiguration-2026,1955515.html"
---

Wie viel Watt zieht dein Prozessor, während du spielst? Diese eine Zahl entscheidet, welcher Kühler reicht, und sie ist kleiner, als die meisten denken. ComputerBase hat Anfang 2026 gemessen, dass ein Ryzen 7 9800X3D in Spielen im Schnitt 98 Watt aufnimmt und der schnellere 9850X3D knapp 120. Das schafft ein guter Turmkühler mit einem 120er-Lüfter mühelos und leise.

Deshalb genügt für die allermeisten Spiele-PCs ein einfacher Turmkühler. In den Zusammenstellungen von GameStar vom November 2026 steckt in jedem Spiele-PC bis zur WQHD-Klasse ein Turm für 20 bis 56 Euro.

## Kühlleistung nach CPU {#kuehlleistung-nach-cpu}

Entscheidend ist die Leistungsaufnahme unter Last, also <GlossaryTooltip termKey="tdp">PPT</GlossaryTooltip> oder Maximum Turbo Power, nicht die TDP auf der Packung. Ein Kühler, der die Volllast schafft, ist beim Spielen unterfordert und läuft entsprechend langsam.

| Leistungsaufnahme unter Volllast | Beispiel | Reicht |
| --- | --- | --- |
| bis 90 W | Sechskerner mit 65 W TDP | flacher Kühler oder einfacher Turm |
| bis 160 W | Achtkerner, X3D-Modelle | guter Turm mit 120 oder 140 mm |
| bis 220 W | 12 und 16 Kerne | Doppelturm oder AiO mit 280 mm |
| über 220 W | Spitzenmodelle ohne Limit | AiO mit 360 mm |

Mehr Kühler als nötig schadet nicht, bringt aber auch nichts, außer dass die Lüfter noch etwas langsamer drehen. Ein Doppelturm über einem Sechskerner ist Optik.

## Luft oder AiO {#luft-oder-aio}

<Model3d swap="cooler" air caption="Schalte zwischen den drei Kühlern um und beobachte, wie sich CPU-Temperatur und Luftweg ändern." />

<Compare sides={[
["Luftkühler", ["Nichts, was auslaufen oder pumpen kann", "Hält zehn Jahre und länger", "Sehr gute Modelle ab etwa 35 Euro"], ["Groß, kann RAM und Sicht verdecken", "Schwer beim Transport"]],
["AiO", ["Viel freier Platz um den Sockel", "Stark bei sehr hoher Leistungsaufnahme", "Optisch aufgeräumt"], ["Pumpe verschleißt und kann surren", "Braucht Platz für den Radiator", "Teurer bei gleicher Leistung"]]
]} />

Im Zweifel nimm Luft. Eine AiO ergibt Sinn bei einer CPU mit über 200 Watt unter Volllast, in einem Gehäuse, in dem kein hoher Turm passt, oder wenn dir die Optik das Geld wert ist. Rechne bei einer AiO mit fünf bis sieben Jahren, bis die Pumpe nachlässt. Die Garantiedauer ist ein guter Hinweis darauf, was der Hersteller selbst erwartet.

## Lautstärke lesen {#lautstaerke-lesen}

Die Kühlleistung guter Modelle liegt näher beieinander, als die Preise vermuten lassen. Der eigentliche Unterschied ist, wie laut sie dabei sind. Gute Tests messen deshalb die Temperatur bei gleicher Lautstärke, und genau diesen Wert suchst du.

<Scale title="Lautstärke am Sitzplatz einordnen" unit=" dB(A)" min={15} max={55} note="Richtwerte. Messungen verschiedener Tester sind nicht direkt vergleichbar, weil Abstand und Raum abweichen." zones={[
[25, "in einem ruhigen Zimmer kaum wahrnehmbar", "good"],
[33, "leises Rauschen, mit Ton im Spiel nicht zu hören", "ok"],
[40, "deutlich hörbar", "warn"],
[55, "störend, auch mit Kopfhörern", "bad"]
]} />

Zehn Dezibel mehr empfindet man etwa als doppelt so laut. Zwischen 30 und 40 liegt also keine Kleinigkeit. Läuft ein neuer Kühler trotzdem laut, liegt es fast immer an der [Lüfterkurve](/bauen/optimieren/luefterkurven/), nicht am Kühler.

## Passt er? {#hoehe-und-ram-freiheit}

- **Höhe:** Datenblatt des Kühlers gegen die maximale Kühlerhöhe des Gehäuses, mit ein paar Millimetern Luft.
- **RAM:** Viele Türme ragen über die ersten Slots. Der vordere Lüfter lässt sich nach oben schieben, dann wächst aber die Gesamthöhe.
- **Sockel:** Die Befestigung für deinen Sockel muss beiliegen. Für ältere Kühler gibt es oft ein Nachrüstset, Noctua etwa verschickt es gegen Kaufbeleg kostenlos.
- **Backplate:** Bei <GlossaryTooltip termKey="am5">AM5</GlossaryTooltip> wird die vorhandene Platte auf der Rückseite weiterbenutzt. Nicht abschrauben und wegwerfen.

Höhen der gängigen Modelle stehen in der [Teileübersicht](/teile/). Den Einbau mit Paste und Anpressdruck zeigt [CPU-Kühler und Wärmeleitpaste](/bauen/zusammenbau/cpu-kuehler-montieren/).

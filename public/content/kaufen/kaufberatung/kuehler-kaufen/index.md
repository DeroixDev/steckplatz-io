---
title: "CPU-Kühler kaufen"
description: "Wann ein günstiger Turmkühler reicht und wann eine AiO Sinn ergibt."
updated: 2026-12-20
related:
  - /grundlagen/komponenten/kuehlung/
  - /bauen/zusammenbau/cpu-kuehler-montieren/
  - /bauen/optimieren/luefterkurven/
---

## Kühlleistung nach CPU {#kuehlleistung-nach-cpu}

Entscheidend ist, wie viel Watt die CPU unter Last zieht, also <GlossaryTooltip termKey="tdp">PPT</GlossaryTooltip> oder Maximum Turbo Power, nicht die TDP auf der Packung.

| Leistungsaufnahme | Beispiel | Reicht |
| --- | --- | --- |
| bis 90 W | Sechskerner mit 65 W TDP | flacher Kühler oder einfacher Turm |
| bis 160 W | Achtkerner, X3D-Modelle | guter Turm mit 120 oder 140 mm |
| bis 220 W | 12 und 16 Kerne | Doppelturm oder AiO mit 280 mm |
| über 220 W | Spitzenmodelle ohne Limit | AiO mit 360 mm |

In Spielen zieht die CPU meist nur die Hälfte ihres Maximums. Ein Turm für 35 bis 60 Euro genügt deshalb für die allermeisten Gaming-PCs.

## Luft oder AiO {#luft-oder-aio}

<Model3d swap="cooler" air caption="Schalte zwischen den drei Kühlern um und beobachte, wie sich CPU-Temperatur und Luftweg ändern." />

<Compare sides={[
["Luftkühler", ["Nichts, was auslaufen oder pumpen kann", "Hält zehn Jahre und länger", "Sehr gute Modelle ab etwa 35 Euro"], ["Groß, kann RAM und Sicht verdecken", "Schwer beim Transport"]],
["AiO", ["Viel freier Platz um den Sockel", "Stark bei sehr hoher Leistungsaufnahme", "Optisch aufgeräumt"], ["Pumpe verschleißt und kann surren", "Braucht Platz für den Radiator", "Teurer bei gleicher Leistung"]]
]} />

Im Zweifel nimm Luft, solange nichts dagegen spricht. Gründe dagegen sind ein enges Gehäuse, eine CPU mit über 200 Watt oder schlicht der Wunsch nach der Optik.

## Höhe und RAM-Freiheit {#hoehe-und-ram-freiheit}

- **Höhe:** Datenblatt des Kühlers gegen die maximale Kühlerhöhe des Gehäuses.
- **RAM:** Viele Türme ragen über die ersten Slots. Der vordere Lüfter lässt sich nach oben schieben, dann wächst aber die Gesamthöhe.
- **Sockel:** Befestigung für deinen Sockel muss beiliegen. Bei älteren Kühlern gibt es oft ein kostenloses Nachrüstset.
- **Backplate:** Bei <GlossaryTooltip termKey="am5">AM5</GlossaryTooltip> wird die vorhandene Platte auf der Rückseite weiterbenutzt. Nicht abschrauben und wegwerfen.

Der Einbau mit Paste und Anpressdruck steht unter [CPU-Kühler und Wärmeleitpaste](/bauen/zusammenbau/cpu-kuehler-montieren/). Läuft der neue Kühler zu laut, liegt es fast immer an der [Lüfterkurve](/bauen/optimieren/luefterkurven/).

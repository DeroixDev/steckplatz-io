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

<Tiers pick="Einzelturm" items={[
["Flachkühler", "Sehr kleine Gehäuse", ["Bläst von oben auf das Board", "Unter 70 mm hoch", "Nur für sparsame Prozessoren"]],
["Einzelturm", "Fast jeder Spiele-PC", ["Ein Lamellenturm, ein 120er-Lüfter", "Günstig, leise, lässt den RAM frei", "Genug für Sechs- und Achtkerner"]],
["Doppelturm", "Starke Prozessoren, leiser Betrieb", ["Zwei Türme, zwei Lüfter", "Auf dem Niveau guter Wasserkühlungen", "Groß und schwer, Höhe und RAM prüfen"]],
["Wasserkühlung", "Spitzen-CPU oder wenig Platz über dem Board", ["Radiator mit 240 bis 360 mm", "Hält auch lange Volllast in Schach", "Teurer, die Pumpe ist ein Verschleißteil"]]
]} />

## Luft oder AiO {#luft-oder-aio}

<Model3d swap="cooler" air caption="Schalte zwischen den drei Kühlern um und beobachte, wie sich CPU-Temperatur und Luftweg ändern." />

<Compare sides={[
["Luftkühler", ["Nichts, was auslaufen oder pumpen kann", "Hält zehn Jahre und länger", "Sehr gute Modelle ab etwa 35 Euro"], ["Groß, kann RAM und Sicht verdecken", "Schwer beim Transport"]],
["AiO", ["Viel freier Platz um den Sockel", "Stark bei sehr hoher Leistungsaufnahme", "Optisch aufgeräumt"], ["Pumpe verschleißt und kann surren", "Braucht Platz für den Radiator", "Teurer bei gleicher Leistung"]]
]} />

Im Zweifel nimm Luft, solange nichts dagegen spricht. Gründe dagegen sind ein enges Gehäuse, eine CPU mit über 200 Watt oder schlicht der Wunsch nach der Optik.

## Lautstärke lesen {#lautstaerke-lesen}

Die Kühlleistung der meisten Modelle liegt näher beieinander, als die Preise vermuten lassen. Der eigentliche Unterschied ist, wie laut sie dabei sind. Gute Tests messen deshalb die Temperatur bei gleicher Lautstärke.

<Scale title="Lautstärke am Sitzplatz einordnen" unit=" dB(A)" min={15} max={55} note="Richtwerte. Messungen verschiedener Tester sind nicht direkt vergleichbar, weil Abstand und Raum abweichen." zones={[
[25, "in einem ruhigen Zimmer kaum wahrnehmbar", "good"],
[33, "leises Rauschen, mit Ton im Spiel nicht zu hören", "ok"],
[40, "deutlich hörbar", "warn"],
[55, "störend, auch mit Kopfhörern", "bad"]
]} />

Zehn Dezibel mehr empfindet man etwa als doppelt so laut. Zwischen 30 und 40 liegt also keine Kleinigkeit.

## Höhe und RAM-Freiheit {#hoehe-und-ram-freiheit}

- **Höhe:** Datenblatt des Kühlers gegen die maximale Kühlerhöhe des Gehäuses.
- **RAM:** Viele Türme ragen über die ersten Slots. Der vordere Lüfter lässt sich nach oben schieben, dann wächst aber die Gesamthöhe.
- **Sockel:** Befestigung für deinen Sockel muss beiliegen. Bei älteren Kühlern gibt es oft ein Nachrüstset. Noctua etwa verschickt es gegen Kaufbeleg kostenlos.
- **Backplate:** Bei <GlossaryTooltip termKey="am5">AM5</GlossaryTooltip> wird die vorhandene Platte auf der Rückseite weiterbenutzt. Nicht abschrauben und wegwerfen.

Der Einbau mit Paste und Anpressdruck steht unter [CPU-Kühler und Wärmeleitpaste](/bauen/zusammenbau/cpu-kuehler-montieren/). Läuft der neue Kühler zu laut, liegt es fast immer an der [Lüfterkurve](/bauen/optimieren/luefterkurven/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Passt der Kühler auf meinen Sockel?", "Im Datenblatt steht die Liste der Sockel. Für neue Sockel liefern viele Hersteller den Montagesatz auf Anfrage kostenlos nach."],
["Wie lange hält eine Wasserkühlung?", "Rechne mit fünf bis sieben Jahren. Achte auf die Garantiedauer, sie ist ein guter Hinweis auf das Vertrauen des Herstellers."],
["Soll der Radiator vorn oder oben sitzen?", "Oben gibt er die Wärme direkt nach draußen ab, das ist für die Grafikkarte besser. Vorn bekommt die CPU die kühlste Luft. Beides funktioniert."],
["Bringt ein zweiter Lüfter am Turmkühler etwas?", "Ein bis drei Grad oder etwas weniger Drehzahl bei gleicher Temperatur. Nett, aber nicht nötig."]
]} />

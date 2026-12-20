---
title: "Aufrüsten statt neu kaufen"
description: "Welches Teil den größten Sprung bringt."
updated: 2026-12-20
related:
  - /grundlagen/leistung/flaschenhals/
  - /kaufen/preise-und-deals/gebraucht-kaufen/
  - /kaufen/planung/aufruestbar-planen/
---

Ein neues Teil für 300 Euro kann sich anfühlen wie ein neuer PC. Oder wie gar nichts. Der Unterschied ist, ob du vorher den Engpass gesucht hast.

<Facts items={[
["Größter Sprung", "Grafikkarte", "bei Spielen fast immer"],
["Günstigster Sprung", "SSD statt Festplatte", "falls noch nicht geschehen"],
["Vor dem Kauf", "Engpass messen", "nicht raten"],
["Alte Teile", "Verkaufen", "sie sind gerade viel wert"]
]} />

## Engpass finden {#engpass-finden}

<Decide question="Was stört dich am meisten?" options={[
["Zu wenig FPS", "Testen: Karte oder CPU?", "Auflösung auf Minimum stellen. Steigen die FPS stark, ist die Grafikkarte dran. Sonst die CPU.", "/grundlagen/leistung/flaschenhals/", "CPU- und GPU-Limit erkennen"],
["Ruckler und Nachladen", "RAM, VRAM oder Laufwerk", "Task-Manager offen lassen: Was steht am Anschlag, wenn es hakt?", "/fehler/leistung-und-temperatur/ruckler/", "Ruckler eingrenzen"],
["Alles dauert ewig", "SSD und RAM", "Liegt Windows noch auf einer Festplatte, ist das der größte Sprung, den es gibt.", "/kaufen/kaufberatung/ssd-kaufen/", "SSD kaufen"],
["Zu laut und heiß", "Kein neues Teil nötig", "Meist reichen Reinigung, Lüfterkurve und Undervolting.", "/fehler/leistung-und-temperatur/pc-zu-laut/", "PC ist zu laut"]
]} />

<Example title="Mehr RAM gegen niedrige FPS">

Ein Spiele-PC mit 16 GB bekommt 32 GB, weil die Bildrate zu niedrig ist. Es ändert sich nichts. Der Speicher war vorher zu 70 Prozent belegt, die Grafikkarte stand bei 99 Prozent.

Das Geld hätte in die Grafikkarte gehört. Zehn Minuten mit einem Überwachungsprogramm im Spiel zeigen, welches Teil am Anschlag ist. Wie du das liest, steht unter [Flaschenhals: CPU oder GPU?](/grundlagen/leistung/flaschenhals/).

</Example>

## Reihenfolge der Upgrades {#reihenfolge-der-upgrades}

<Bars title="Spürbarer Gewinn im Verhältnis zum Aufwand" max={10} unit=" von 10" rows={[["Festplatte durch SSD ersetzen", 10, "Jeder alte PC"], ["Zweiter RAM-Riegel statt einem", 8, "Doppelte Bandbreite"], ["Stärkere Grafikkarte", 8, "Wenn sie das Limit ist"], ["CPU auf demselben Sockel", 6, "AM4: 5700X3D oder 5800X3D gebraucht"], ["Besserer Kühler", 3, "Vor allem leiser"], ["CPU samt Board und RAM", 4, "Derzeit sehr teuer"], ["Schnellere SSD statt SSD", 1]]} note="Einschätzung, keine Messung." />

Vor dem Kauf einer Grafikkarte prüfst du drei Dinge: Länge, Netzteil, Stromstecker. Der [PC-Planer](/planer/) hilft auch bei bestehenden PCs, wenn du die vorhandenen Teile einträgst.

<Flow title="CPU-Tausch auf demselben Board" steps={[
["Supportliste prüfen", "Welche ist die stärkste CPU, die dein Board noch kann?"],
["BIOS mit der alten CPU aktualisieren", "Danach startet die neue ohne Umwege."],
["BitLocker anhalten", "Sonst fragt Windows nach dem Schlüssel."],
["Kühler lösen, tauschen, neue Paste", "Reicht der alte Kühler für die neue CPU?"],
["Im BIOS Speicherprofil neu setzen", "Es wird beim Wechsel meist zurückgesetzt."]
]} />

Die alten Teile haben gerade einen guten Wiederverkaufswert, RAM sogar einen sehr guten. Rechne das gegen.

<Matrix title="Was ein Upgrade nach sich zieht" corner="Du tauschst" cols={["Passt meist einfach", "Vorher prüfen"]} rows={[
["Grafikkarte", "teils", "Länge, Netzteilleistung, Stromstecker"],
["Arbeitsspeicher", "ja", "Typ, freie Slots, besser als Kit"],
["Zusätzliche SSD", "ja", "freier M.2-Slot und was er abschaltet"],
["Prozessor, gleicher Sockel", "teils", "BIOS-Version, Kühlleistung"],
["CPU-Kühler", "teils", "Höhe, Sockelhalterung, RAM-Freiheit"],
["Netzteil", "ja", "Länge und dass alle Kabel neu müssen"]
]} />

<Checklist id="gpu-upgrade" title="Vor dem Kauf einer neuen Grafikkarte" items={[
"Länge und Dicke der neuen Karte passen ins Gehäuse",
"Netzteil hat genug Leistung auf 12 Volt",
"Passende Stromstecker sind als eigene Kabel vorhanden",
"Der Prozessor bremst die neue Karte in meiner Auflösung nicht aus",
"Mein Monitor kann die zusätzliche Bildrate anzeigen",
"Alten Grafiktreiber deinstalliert, falls der Hersteller wechselt"
]} />

## Wann ein Neubau sinnvoller ist {#wann-ein-neubau-sinnvoller-ist}

- Du müsstest CPU, Board **und** RAM tauschen und die Grafikkarte ist ebenfalls zu schwach.
- Das Netzteil ist über zehn Jahre alt oder ein Sonderformat aus einem Fertig-PC.
- Dein PC kann kein Windows 11 und du willst bei Windows bleiben.

Selbst dann wandern Gehäuse, SSDs und oft der Kühler mit um. Wie du neu planst, beginnt bei [Bedarf klären](/kaufen/planung/bedarf-klaeren/). Teile aus zweiter Hand prüfst du nach [Gebraucht kaufen](/kaufen/preise-und-deals/gebraucht-kaufen/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Muss ich Windows nach einem Tausch neu installieren?", "Nach Grafikkarte, RAM oder SSD nicht. Nach einem neuen Mainboard startet Windows meist trotzdem, eine saubere Neuinstallation ist dann aber die stabilere Lösung."],
["Wie bekomme ich für die alten Teile einen guten Preis?", "Originalkarton, Rechnung, ehrliche Beschreibung und Fotos vom laufenden Betrieb. Reinige das Teil vorher."],
["Lohnt sich ein gebrauchter Prozessor für meinen alten Sockel?", "Oft sehr. Das schnellste Modell für einen alten Sockel kostet gebraucht wenig und erspart Board und RAM."]
]} />

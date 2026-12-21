---
title: "Aufrüsten statt neu kaufen"
published: 2026-12-20
description: "Welches Teil den größten Sprung bringt."
updated: 2026-12-21
related:
  - /grundlagen/leistung/flaschenhals/
  - /kaufen/preise-und-deals/gebraucht-kaufen/
  - /kaufen/planung/aufruestbar-planen/
---

Das Teil, das den größten Sprung bringt, ist das, an dem dein PC gerade hängt. Bei Spielen ist das meistens die Grafikkarte, im Alltag eines alten PCs oft noch die Festplatte. Ein neues Teil für 300 Euro kann sich deshalb anfühlen wie ein neuer PC oder wie gar nichts, und welches von beiden, entscheidet sich vor dem Kauf: beim Suchen des Engpasses.

<Example title="Mehr RAM gegen niedrige FPS">

Ein Spiele-PC mit 16 GB bekommt 32 GB, weil die Bildrate zu niedrig ist. Es ändert sich nichts. Der Speicher war vorher gar nicht voll, die Grafikkarte dagegen lief schon am Anschlag.

Das Geld hätte in die Grafikkarte gehört. Zehn Minuten mit einem Überwachungsprogramm im Spiel hätten gezeigt, welches Teil am Anschlag ist.

</Example>

## 1. Den Engpass finden {#engpass-finden}

Lass ein Überwachungsprogramm wie HWiNFO oder das Overlay deiner Grafiksoftware laufen und spiel oder arbeite so, wie es dich stört. Dann beantworte die erste Frage:

<Decide question="Was stört dich am meisten?" options={[
["Zu wenig FPS", "Testen: Karte oder CPU?", "Auflösung auf das Minimum stellen. Steigen die FPS stark, ist die Grafikkarte dran. Bleiben sie fast gleich, ist es die CPU.", "/grundlagen/leistung/flaschenhals/", "CPU- und GPU-Limit erkennen"],
["Ruckler und Nachladen", "RAM, VRAM oder Laufwerk", "Task-Manager offen lassen: Was steht am Anschlag, wenn es hakt?", "/fehler/leistung-und-temperatur/ruckler/", "Ruckler eingrenzen"],
["Alles dauert ewig", "SSD und RAM", "Liegt Windows noch auf einer Festplatte, ist das der größte Sprung, den es gibt.", "/kaufen/kaufberatung/ssd-kaufen/", "SSD kaufen"],
["Zu laut und heiß", "Kein neues Teil nötig", "Meist reichen Reinigung, Lüfterkurve und Undervolting.", "/bauen/optimieren/reinigen-und-warten/", "PC reinigen und warten"]
]} />

Die Logik dahinter: Ein PC ist so schnell wie sein langsamstes Glied für die jeweilige Aufgabe. Steht die Grafikkarte bei 99 Prozent Auslastung, wartet der Rest auf sie, und jedes andere Upgrade verpufft. Erst wenn du weißt, wer wartet und wer arbeitet, weißt du, wo dein Geld etwas bewirkt.

## 2. Die Weggabelungen {#reihenfolge-der-upgrades}

Je nach Antwort führt der Weg in eine andere Richtung, und jede hat eigene Fallstricke.

### Die Grafikkarte ist der Engpass {#grafikkarte}

Der häufigste Fall bei Spielen und meist der lohnendste. Bevor du kaufst, prüfst du, ob die neue Karte überhaupt passt und ob der Rest sie ausreizen kann:

<Checklist id="gpu-upgrade" title="Vor dem Kauf einer neuen Grafikkarte" items={[
"Länge und Dicke der neuen Karte passen ins Gehäuse",
"Das Netzteil hat genug Leistung auf 12 Volt",
"Passende Stromstecker sind als eigene Kabel vorhanden",
"Der Prozessor bremst die neue Karte in meiner Auflösung nicht aus",
"Mein Monitor kann die zusätzliche Bildrate anzeigen",
"Alten Grafiktreiber deinstalliert, falls der Hersteller wechselt"
]} />

Der [PC-Planer](/planer/) hilft auch bei bestehenden PCs, wenn du die vorhandenen Teile einträgst. Er meldet, wenn die Karte zu lang ist, das Netzteil zu schwach ist oder Stecker fehlen.

### Der Prozessor ist der Engpass {#prozessor}

Hier hängt alles an einer Frage: Gibt es für deinen Sockel noch eine stärkere CPU? Oft ja, und das schnellste Modell für einen älteren Sockel kostet gebraucht wenig. Auf AM4 sind das etwa der Ryzen 7 5700X3D oder 5800X3D. So ein Tausch erspart Board und RAM.

<Flow title="CPU-Tausch auf demselben Board" steps={[
["Supportliste prüfen", "Welche ist die stärkste CPU, die dein Board noch kann, und ab welcher BIOS-Version?"],
["BIOS mit der alten CPU aktualisieren", "Danach startet die neue ohne Umwege."],
["BitLocker anhalten", "Sonst fragt Windows nach dem Wiederherstellungsschlüssel."],
["Kühler lösen, tauschen, neue Paste", "Reicht der alte Kühler für die neue CPU?"],
["Im BIOS das Speicherprofil neu setzen", "Es wird beim Wechsel meist zurückgesetzt."]
]} />

Gibt es keine stärkere CPU für deinen Sockel, heißt das Upgrade Prozessor, Board und meist RAM zusammen. Das ist im Kern ein halber Neubau, und mit den derzeitigen Speicherpreisen ein teurer, schau vorher auf die [Preise](/preise/).

### Arbeitsspeicher oder Laufwerk {#ram-und-laufwerk}

Zwei Fälle, in denen ein kleines Upgrade viel bringt. Läuft dein PC mit nur einem RAM-Riegel, verdoppelt ein zweiter gleicher die Bandbreite, weil der Speicher dann im Dual Channel arbeitet, siehe [RAM einbauen](/bauen/zusammenbau/ram-einbauen/#die-richtigen-slots). Liegt Windows noch auf einer Festplatte, ist eine SSD das größte Upgrade, das es für wenig Geld gibt. Eine schnelle SSD statt einer normalen SSD merkst du dagegen im Alltag kaum.

## Was ein Upgrade nach sich zieht {#was-ein-upgrade-nach-sich-zieht}

<Matrix title="Was du vorher prüfst" corner="Du tauschst" cols={["Passt meist einfach", "Vorher prüfen"]} rows={[
["Grafikkarte", "teils", "Länge, Netzteilleistung, Stromstecker"],
["Arbeitsspeicher", "ja", "Typ, freie Slots, besser als Kit"],
["Zusätzliche SSD", "ja", "freier M.2-Slot und was er abschaltet"],
["Prozessor, gleicher Sockel", "teils", "BIOS-Version, Kühlleistung"],
["CPU-Kühler", "teils", "Höhe, Sockelhalterung, RAM-Freiheit"],
["Netzteil", "ja", "Länge und dass alle Kabel neu müssen"]
]} />

Nach Grafikkarte, RAM oder SSD musst du Windows nicht neu installieren. Nach einem neuen Mainboard startet Windows meist trotzdem, eine saubere Neuinstallation ist dann aber die stabilere Lösung.

Die alten Teile haben gerade einen guten Wiederverkaufswert, RAM sogar einen sehr guten. Rechne das gegen. Mit Originalkarton, Rechnung, ehrlicher Beschreibung und einem Foto vom laufenden Betrieb verkaufst du sie am besten.

## Wann ein Neubau sinnvoller ist {#wann-ein-neubau-sinnvoller-ist}

- Du müsstest CPU, Board **und** RAM tauschen, und die Grafikkarte ist ebenfalls zu schwach.
- Das Netzteil ist über zehn Jahre alt oder ein Sonderformat aus einem Fertig-PC.
- Dein PC kann kein Windows 11, und du willst bei Windows bleiben.

Selbst dann wandern Gehäuse, SSDs und oft der Kühler mit um. Wie du neu planst, beginnt bei [Bedarf klären](/kaufen/planung/bedarf-klaeren/). Teile aus zweiter Hand prüfst du nach [Gebraucht kaufen](/kaufen/preise-und-deals/gebraucht-kaufen/).

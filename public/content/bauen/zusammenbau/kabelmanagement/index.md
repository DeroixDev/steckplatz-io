---
title: "Kabelmanagement"
published: 2026-12-19
description: "Ordnung für Luftstrom und spätere Wartung."
updated: 2026-12-21
related:
  - /bauen/erster-start/erstes-einschalten/
  - /grundlagen/komponenten/gehaeuse/
  - /bauen/optimieren/reinigen-und-warten/
---

Ordentliche Kabel machen den PC nicht schneller und kaum kühler. Zwischen ordentlich und perfekt liegt kein messbarer Unterschied bei der Temperatur. Was zählt, sind drei Dinge: Kein Kabel hängt in einem Lüfter, die Seitenwand geht ohne Druck zu, und du findest in zwei Jahren noch, was wohin führt.

## Kabelwege {#kabelwege-planen}

Am wenigsten Arbeit macht es, jedes Kabel schon beim Anschließen durch die nächste Öffnung nach hinten zu führen. Die üblichen Wege:

| Kabel | Weg |
| --- | --- |
| CPU-Strom | hinten hoch, durch die Öffnung oben links |
| 24-Pin | durch die Öffnung rechts neben dem Board |
| Grafikkarte | durch die unterste Öffnung, von unten an die Karte |
| Frontpanel, USB, Audio | unter der Board-Kante entlang |
| Gehäuselüfter | am Rand entlang zum nächsten Lüfteranschluss |

## Hinter dem Tray {#hinter-dem-tray}

<BuildStep id="kabelmanagement" />

Fang mit den dicken Kabeln an und leg sie nebeneinander statt übereinander, sonst wölbt sich die Seitenwand. Die dünnen füllen danach die Lücken. Fixier erst alles locker, mach einen Testlauf und zieh dann fest. Klettband für alles, was du wieder öffnen willst. Kabelbinder nur locker, stramm gezogen quetschen sie die Isolierung, und die Enden schneidest du bündig ab, weil die Reste scharf sind.

Geht die Seitenwand nur mit Kraft zu, sortier um. Besonders das Kabel der Grafikkarte darf nicht unter Druck stehen und direkt am Stecker nicht eng geknickt werden, das gilt genauso für SATA-Stecker. Reicht das CPU-Kabel in einem großen Gehäuse nicht bis oben, ist eine Verlängerung die saubere Lösung, sonst brauchst du keine.

## Wie weit du gehst {#was-optisch-reicht}

<Tiers pick="Ordentlich" items={[
["Zweckmäßig", "Reicht für jeden PC ohne Fenster", ["Kein Kabel berührt einen Lüfter", "Seitenteil schließt ohne Druck", "Dicke Kabel grob gebündelt"]],
["Ordentlich", "Der vernünftige Normalfall", ["Jedes Kabel kommt durch die nächstgelegene Durchführung", "Überlängen liegen im Netzteilschacht", "Hinten mit Klettband in zwei, drei Strängen geführt", "Vorn ist kaum ein Kabel länger als nötig sichtbar"]],
["Schaustück", "Für Gehäuse mit viel Glas", ["Einzeln ummantelte Kabel mit Kämmen", "Alle Bögen parallel und gleich hoch", "Kostet Stunden und ändert an der Funktion nichts"]]
]} />

Fertig bist du, wenn vor den vorderen Lüftern der Weg frei ist und kein Stecker unter Zug steht. Dreh zum Schluss jeden Lüfter kurz mit dem Finger an, solange der PC vom Strom getrennt ist. Was er dabei streift, streift er auch im Betrieb.

Damit ist der PC gebaut. Weiter geht es mit dem [ersten Einschalten](/bauen/erster-start/erstes-einschalten/).

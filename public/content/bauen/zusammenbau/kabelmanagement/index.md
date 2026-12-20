---
title: "Kabelmanagement"
description: "Ordnung für Luftstrom und spätere Wartung."
updated: 2026-12-20
related:
  - /bauen/erster-start/erstes-einschalten/
  - /grundlagen/komponenten/gehaeuse/
  - /bauen/optimieren/reinigen-und-warten/
---

Ordentliche Kabel machen den PC nicht schneller. Sie sorgen dafür, dass kein Kabel einen Lüfter blockiert, die Seitenwand zugeht und du in zwei Jahren noch weißt, was wohin führt.

<Facts items={[
["Dauer", "20 bis 40 Minuten", "je nach Anspruch"],
["Werkzeug", "Klettband, Seitenschneider", "Kabelbinder gehen auch"],
["Nutzen", "Wartung und Luftweg", "keine zusätzlichen FPS"],
["Pflicht", "Nichts im Lüfter", "alles andere ist Kür"]
]} />

## Kabelwege planen {#kabelwege-planen}

Am einfachsten ist es, wenn du jedes Kabel schon beim Anschließen durch die nächste Öffnung nach hinten führst. Als Faustregel:

| Kabel | Weg |
| --- | --- |
| CPU-Strom | hinten hoch, durch die Öffnung oben links |
| 24-Pin | durch die Öffnung rechts neben dem Board |
| Grafikkarte | durch die unterste Öffnung, von unten an die Karte |
| Frontpanel, USB, Audio | unter der Board-Kante entlang |
| Gehäuselüfter | am Rand entlang zum nächsten Lüfteranschluss |

## Hinter dem Tray {#hinter-dem-tray}

<BuildStep id="kabelmanagement" />

Fang mit den dicken Kabeln an und leg sie nebeneinander statt übereinander, sonst wölbt sich die Seitenwand. Die dünnen füllen danach die Lücken. Befestige zuerst alles nur locker, mach einen Testlauf und zieh erst dann fest.

Nimm Klettband für alles, was du wieder öffnen willst. Bei Kabelbindern schneidest du die Enden bündig ab, die Reste sind scharf. Schneid nie in der Nähe anderer Kabel.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Nicht quetschen</AlertTitle>

Geht die Seitenwand nur mit Kraft zu, sortier noch einmal um. Besonders das Kabel der Grafikkarte darf nicht unter Druck stehen.

</AlertContent>
</Alert>

<Tiers pick="Ordentlich" items={[
["Zweckmäßig", "Reicht für jeden PC ohne Fenster", ["Kein Kabel berührt einen Lüfter", "Seitenteil schließt ohne Druck", "Dicke Kabel grob gebündelt"]],
["Ordentlich", "Der vernünftige Normalfall", ["Jedes Kabel kommt durch die nächstgelegene Durchführung", "Überlängen liegen im Netzteilschacht", "Hinten mit Klettband in zwei, drei Strängen geführt", "Vorn ist kaum ein Kabel länger als nötig sichtbar"]],
["Schaustück", "Für Gehäuse mit viel Glas", ["Einzeln ummantelte Kabel mit Kämmen", "Alle Bögen parallel und gleich hoch", "Kostet Stunden und ändert an der Funktion nichts"]]
]} />

## Was optisch reicht {#was-optisch-reicht}

Du bist fertig, wenn diese Punkte stimmen:

- Kein Kabel kann in einen Lüfter geraten. Dreh jeden kurz mit dem Finger an, solange der PC vom Strom getrennt ist.
- Vor den vorderen Lüftern ist der Weg frei.
- Kein Stecker steht unter Zug.
- Beide Seitenteile schließen ohne Druck.

Alles darüber hinaus ist Geschmackssache. Ob hinter dem Board Ordnung herrscht, hat auf die Temperatur kaum Einfluss.

Damit ist der PC fertig gebaut. Weiter geht es mit dem [ersten Einschalten](/bauen/erster-start/erstes-einschalten/).

<Myths items={[
["Sauber verlegte Kabel senken die Temperaturen deutlich", "teils", "Nur wenn vorher Kabel direkt vor Lüftern hingen. Zwischen ordentlich und perfekt liegt kein messbarer Unterschied."],
["Kabelbinder müssen stramm sitzen", "falsch", "Zu fest gezogene Binder quetschen die Isolierung. Locker fixieren genügt, Klettband ist schonender."],
["Kabel darf man beliebig eng knicken", "falsch", "Vor allem am Stromstecker der Grafikkarte und an SATA-Steckern sind enge Knicke direkt am Stecker eine Fehlerquelle."],
["Verlängerungen sind überflüssig", "teils", "Meist ja. In sehr großen Gehäusen reicht das CPU-Stromkabel manchmal nicht bis oben. Dann ist eine Verlängerung die saubere Lösung."]
]} />

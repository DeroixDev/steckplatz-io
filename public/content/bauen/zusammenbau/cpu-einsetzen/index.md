---
title: "CPU einsetzen"
published: 2026-12-19
description: "Ausrichten, einlegen, verriegeln, ganz ohne Kraft."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/cpu-kuehler-montieren/
  - /fehler/reparatur/verbogene-pins/
  - /grundlagen/komponenten/prozessor/
---

Dreieck auf Dreieck, senkrecht absenken, loslassen. Die CPU passt nur in einer Richtung und rutscht von selbst an ihren Platz. Was du dabei falsch machen kannst, ist genau eine Sache: drücken.

Fass sie nur an den Kanten an, und lass das Board dabei auf seinem Karton liegen.

## Sockel öffnen {#sockel-oeffnen}

<BuildStep id="sockel-oeffnen" />

Die schwarze Kunststoffkappe auf dem Rahmen bleibt dran. Sie löst sich beim Verriegeln von selbst.

## Markierung ausrichten {#markierung-ausrichten}

<BuildStep id="cpu-einsetzen" />

Neben dem Dreieck hat die CPU kleine Aussparungen an den Rändern, die auf Nasen im Sockel treffen. Passen Dreieck und Aussparungen, liegt sie richtig. Liegt sie schräg oder kippelt, heb sie senkrecht wieder heraus, statt nachzuhelfen. Ein schräg aufgedrückter Prozessor verbiegt die Federkontakte im Sockel, und das ist der einzige wirklich teure Fehler in diesem Schritt.

## Verriegeln {#verriegeln}

<BuildStep id="sockel-schliessen" />

Jetzt ist Kraft richtig. Der Rahmen presst die CPU auf weit über tausend Federkontakte gleichzeitig (bei LGA1700 steckt die Zahl im Namen), deshalb braucht der Hebel spürbar Druck, und manchmal knarzt es leise. Das ist normal.

<Tabs title="Besonderheiten je Sockel" tabs={[
["AMD AM5", ["Kontakte sitzen im Sockel, die CPU hat flache Flächen", "Zwei Kerben an der CPU passen zu zwei Nasen im Sockel", "Goldenes Dreieck an der CPU zeigt zum Dreieck am Sockel"]],
["Intel LGA 1851 und 1700", ["Kontakte sitzen im Sockel", "Die CPU ist rechteckig und passt schon deshalb nur in zwei Lagen", "Kerben an den Längsseiten verhindern die falsche", "Der Hebel braucht deutlich Kraft, das ist richtig so"]],
["AMD AM4", ["Hier hat die CPU die Stifte, der Sockel die Löcher", "Hebel öffnen, CPU fällt ohne Druck hinein, Hebel schließen", "Beim späteren Abnehmen des Kühlers kann die CPU am Kühler kleben bleiben und aus dem geschlossenen Sockel gerissen werden: Kühler vorher leicht hin und her drehen"]]
]} />

<Checklist id="cpu-fertig" title="Fertig, wenn" items={[
"Die CPU liegt plan und lässt sich nicht verschieben",
"Dreieck an CPU und Sockel zeigen in dieselbe Ecke",
"Der Hebel ist unter seiner Haltenase eingerastet",
"Die Schutzkappe ist abgesprungen und liegt im Karton des Boards",
"Auf dem Metalldeckel ist nichts außer vielleicht einem Fingerabdruck"
]} />

Die Kappe hebst du auf, für eine Reklamation des Boards muss sie wieder auf den Sockel. Einen Fingerabdruck auf dem Deckel wischst du vor dem Auftragen der Paste mit einem fusselfreien Tuch weg, kritisch ist nur die Unterseite. Und falls du die CPU wieder herausnehmen musst: beliebig oft möglich, Hebel öffnen, senkrecht anheben.

Glänzen die Kontakte im Sockel unter der Taschenlampe nicht gleichmäßig, hilft [Verbogene Pins](/fehler/reparatur/verbogene-pins/) weiter. Sonst geht es mit dem [RAM](/bauen/zusammenbau/ram-einbauen/) weiter.

---
title: "CPU einsetzen"
description: "Ausrichten, einlegen, verriegeln, ganz ohne Kraft."
updated: 2026-12-20
related:
  - /bauen/zusammenbau/cpu-kuehler-montieren/
  - /fehler/reparatur/verbogene-pins/
  - /grundlagen/komponenten/prozessor/
---

Das Einsetzen der CPU dauert keine zwei Minuten. Es ist der heikelste Schritt, weil die Kontakte im Sockel sehr fein sind, aber auch einer der einfachsten: Die CPU passt nur in einer Richtung und fällt von selbst an ihren Platz.

<Facts items={[
["Dauer", "2 Minuten", "ohne Eile"],
["Werkzeug", "Keines", "nur ruhige Hände"],
["Schwierigkeit", "Leicht", "aber volle Aufmerksamkeit"],
["Risiko", "Kontakte im Sockel", "nie berühren"]
]} />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Zwei Regeln</AlertTitle>

Fass die CPU nur an den Kanten an. Und drück nie auf eine CPU, die nicht von selbst plan liegt.

</AlertContent>
</Alert>

## Sockel öffnen {#sockel-oeffnen}

<BuildStep id="sockel-oeffnen" />

Auf dem Rahmen sitzt oft eine schwarze Kunststoffkappe. Lass sie dran, sie löst sich beim Verriegeln von selbst.

## Markierung ausrichten {#markierung-ausrichten}

<BuildStep id="cpu-einsetzen" />

Zusätzlich gibt es an den Rändern kleine Aussparungen, die auf Nasen im Sockel treffen. Wenn Dreieck und Aussparungen passen, kann nichts schiefgehen.

## Verriegeln {#verriegeln}

<BuildStep id="sockel-schliessen" />

Der Hebel braucht spürbar Kraft, manchmal knarzt es leise. Das ist normal, denn der Rahmen presst die CPU mit hohem Druck auf die Kontakte.

<Tabs title="Besonderheiten je Sockel" tabs={[
["AMD AM5", ["Kontakte sitzen im Sockel, die CPU hat flache Flächen", "Zwei Kerben an der CPU passen zu zwei Nasen im Sockel", "Goldenes Dreieck an der CPU zeigt zum Dreieck am Sockel", "Die Schutzkappe springt beim Schließen des Rahmens ab"]],
["Intel LGA 1851 und 1700", ["Kontakte sitzen im Sockel", "Die CPU ist rechteckig und passt schon deshalb nur in zwei Lagen", "Kerben an den Längsseiten verhindern die falsche", "Der Hebel braucht deutlich Kraft, das ist richtig so"]],
["AMD AM4", ["Hier hat die CPU die Stifte, der Sockel die Löcher", "Hebel öffnen, CPU fällt ohne Druck hinein, Hebel schließen", "Beim späteren Abnehmen des Kühlers kann die CPU am Kühler kleben bleiben: Kühler vorher leicht drehen"]]
]} />

## Wenn etwas nicht stimmt {#wenn-etwas-nicht-stimmt}

Liegt die CPU schräg, heb sie senkrecht wieder heraus und schau dir den Sockel mit einer Taschenlampe von der Seite an. Alle Kontakte müssen gleichmäßig glänzen. Ist einer verbogen, hilft der Artikel [Verbogene Pins](/fehler/reparatur/verbogene-pins/) weiter.

<Checklist id="cpu-fertig" title="Fertig, wenn" items={[
"Die CPU liegt plan und lässt sich nicht verschieben",
"Dreieck an CPU und Sockel zeigen in dieselbe Ecke",
"Der Hebel ist unter seiner Haltenase eingerastet",
"Die Schutzkappe ist abgesprungen und liegt beim Karton des Boards",
"Auf dem Metalldeckel sind keine Fremdkörper"
]} />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Ich habe die Oberseite der CPU angefasst. Schlimm?", "Nein. Wisch den Deckel vor dem Auftragen der Paste mit einem fusselfreien Tuch ab. Kritisch ist nur die Unterseite."],
["Es knirscht beim Schließen des Hebels.", "Bei Sockeln mit Federkontakten ist das normal. Viele kleine Federn werden gleichzeitig zusammengedrückt."],
["Was mache ich mit der Schutzkappe?", "Aufheben. Für eine Reklamation des Boards muss sie wieder auf den Sockel."],
["Kann ich die CPU wieder herausnehmen?", "Ja, beliebig oft. Hebel öffnen, senkrecht anheben, an den Kanten halten."]
]} />

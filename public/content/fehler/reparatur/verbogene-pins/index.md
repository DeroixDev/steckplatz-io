---
title: "Verbogene Pins"
published: 2026-12-20
description: "Was sich retten lässt und wann du aufhören solltest."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/cpu-einsetzen/
  - /bauen/vorbereitung/teile-pruefen/
  - /fehler/reparatur/rma/
sources:
  - title: "Intel: Physische Schäden an Desktop-Prozessoren durch äußere Einwirkung"
    url: "https://www.intel.com/content/www/us/en/support/processors/000007223.html"
---

Fehlt nach dem Einbau ein ganzer Speicherkanal, läuft die Grafikkarte nur mit x8 oder x4, oder bleibt die CPU-LED an, obwohl alle Stecker sitzen, lohnt ein Blick in den Sockel. Ein einzelner schiefer Kontakt reicht für jeden dieser Fehler. Er ist oft zu retten. Schlimm wird es meist erst durch hektisches Biegen.

## Schaden einschätzen {#schaden-einschaetzen}

Nimm den Prozessor heraus, leuchte flach von der Seite in den Sockel und mach mit dem Handy ein Foto mit maximalem Zoom. Auf dem Bildschirm siehst du mehr als mit bloßem Auge. Im schrägen Licht wirft jeder abweichende Kontakt einen Schatten, der das gleichmäßige Muster unterbricht. Sieh aus allen vier Richtungen hin.

<Diagram name="pins" />

Welche Kontakte betroffen sind, verrät oft das Symptom:

| Symptom | Betroffener Bereich |
| --- | --- |
| Ein Speicherkanal fehlt | Kontakte für den Arbeitsspeicher |
| Grafikkarte nur mit x8 oder x4 | Kontakte für PCIe |
| Kein Start, CPU-LED leuchtet | Strom oder wichtige Signale |
| Alles läuft | Masse oder unbenutzt, Glück gehabt |

Viele Kontakte führen Masse oder sind gar nicht belegt. Ein verbogener Kontakt bedeutet deshalb nicht automatisch ein kaputtes Board.

<Example title="Ein ganzer Speicherkanal fehlte">

Ein neu gebauter PC erkennt nur 16 von 32 GB. Beide Riegel funktionieren einzeln, aber nur in zwei der vier Slots. Der Verdacht fällt auf das Board.

Ein Foto des Sockels mit starkem Zoom zeigte zwei Kontakte am Rand, die leicht zur Seite geneigt waren. Sie gehörten zu den Leitungen des zweiten Speicherkanals. Mit einer feinen Nadel aufgerichtet, wurden alle vier Slots erkannt.

</Example>

<Alert variant="warning">
<AlertContent>
<AlertTitle>Neues Board? Erst reklamieren</AlertTitle>

Ist der Schaden schon beim Auspacken da, biege nichts. Mach Fotos und reklamiere. Nach deinem Versuch ist es dein Schaden. Hersteller werten verbogene Kontakte fast immer als Bedienfehler, nicht als Garantiefall. Einige bieten eine kostenpflichtige Reparatur an. Siehe [Teile auspacken und prüfen](/bauen/vorbereitung/teile-pruefen/).

</AlertContent>
</Alert>

## Pins richten {#pins-richten}

Wie du vorgehst, hängt davon ab, wo die Pins sitzen.

<Decide question="Wo sind die verbogenen Pins?" options={[
["Im Sockel des Mainboards (AM5, aktuelle Intel-Sockel)", "Sehr fein und federnd", "Machbar, aber heikel. Im Zweifel einen Fachbetrieb fragen, viele richten das zum Festpreis. Frag vorher nach dem Preis."],
["Am Prozessor (AM4 und älter)", "Dicker und gutmütiger", "Hier stehen die Chancen am besten. Eine Kreditkarte oder Klinge zwischen den Reihen richtet eine ganze Reihe gemeinsam aus, die leere Hülse eines 0,5-mm-Druckbleistifts passt genau über einen einzelnen Pin."],
["Am USB- oder Frontanschluss des Boards", "Meist unkritisch", "Mit einer Pinzette gerade biegen. Geht es schief, fällt nur die Frontbuchse aus."]
]} />

Für die feinen Federkontakte im Sockel:

<Flow steps={[
["Strom weg, Board flach auf den Tisch", "Dich vorher selbst an einem Heizkörper oder Gehäuse entladen."],
["Vergrößerung und Licht", "Lupe, Mikroskop oder Handy auf einem Stativ, Licht flach von der Seite."],
["Werkzeug", "Feine Nähnadel oder eine Pinzette mit gerader Spitze. Kein Schraubendreher, kein Messer, keine Kraft."],
["Vergleichen", "Wie stehen die Nachbarn? Das ist dein Ziel."],
["In winzigen Schritten", "Immer nur einen Kontakt anfassen, lieber zehnmal ein Haarbreit als einmal zu weit. Nicht hin und her biegen: Metall ermüdet und bricht."],
["Nichts berühren lassen", "Kein Kontakt darf an seinen Nachbarn kommen."],
["Prozessor einsetzen und testen", "Danach Speichermenge, Kanäle und PCIe-Anbindung prüfen und einen Stabilitätstest laufen lassen."]
]} />

Bei Pins am Prozessor gilt nach dem Richten: Er muss ohne jeden Druck in den Sockel fallen. Tut er das nicht, ist noch ein Pin schief.

## Wann Schluss ist {#wann-schluss-ist}

- Ein Kontakt ist abgebrochen.
- Mehrere nebeneinander liegen flach.
- Der Kunststoff des Sockels ist gerissen oder verfärbt.
- Deine Hände zittern. Morgen ist auch noch ein Tag.

Ein neues Board ist dann günstiger als ein beschädigter Prozessor. Ein fehlender Stift an einem älteren Prozessor ist nicht immer sein Ende: Manche sind doppelt vorhanden oder unbenutzt, ein Belegungsplan des Sockels zeigt es.

<Rule text="Der Prozessor wird senkrecht eingelegt und fällt von selbst an seinen Platz. Wer schiebt oder drückt, macht etwas falsch." />

Wie das ganz ohne Kraft geht, zeigt [CPU einsetzen](/bauen/zusammenbau/cpu-einsetzen/).

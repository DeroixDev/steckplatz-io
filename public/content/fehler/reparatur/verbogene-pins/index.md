---
title: "Verbogene Pins"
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

Ein Moment Unachtsamkeit, und im gleichmäßigen Muster des Sockels ist eine Lücke. Atme durch. Ein einzelner schiefer Kontakt ist oft zu retten. Schlimm wird es meist erst durch hektisches Biegen.

<Facts items={[
["Werkzeug", "Lupe und feine Spitze", "Handy mit Zoom genügt oft"],
["Dauer", "10 bis 30 Minuten", "ohne Eile"],
["Risiko", "Hoch", "ein Kontakt kann abbrechen"],
["Garantie", "Meist ausgeschlossen", "gilt als mechanischer Schaden"]
]} />

## Schaden einschätzen {#schaden-einschaetzen}

<Diagram name="pins" />

Leuchte schräg hinein und mach mit dem Handy ein Foto mit maximalem Zoom. Auf dem Bildschirm siehst du mehr als mit bloßem Auge.

| Symptom | Betroffener Bereich |
| --- | --- |
| Ein Speicherkanal fehlt | Kontakte für den RAM |
| Grafikkarte nur mit x8 oder x4 | PCIe-Kontakte |
| Kein Start, CPU-LED leuchtet | Strom oder wichtige Signale |
| Alles läuft | Masse oder unbenutzt, Glück gehabt |

<Decide question="Woran sind die Pins?" options={[
["Im Sockel des Mainboards (AM5, Intel)", "Sehr fein und federnd", "Im Zweifel reklamieren oder einen Fachbetrieb fragen. Viele bieten das Richten zum Festpreis an, frag vorher danach."],
["An der CPU (AM4 und älter)", "Dicker und gutmütiger", "Hier sind die Chancen am besten. Ein Druckbleistift ohne Mine passt genau über einen Pin."],
["Am USB-Anschluss des Boards", "Meist unkritisch", "Mit einer Pinzette gerade biegen. Geht es schief, fällt nur die Frontbuchse aus."]
]} />

<Example title="Ein ganzer Speicherkanal fehlte">

Ein neu gebauter PC erkennt nur 16 von 32 GB. Beide Riegel funktionieren einzeln, aber nur in zwei der vier Slots. Der Verdacht fällt auf das Board.

Ein Foto des Sockels mit starkem Zoom zeigte zwei Kontakte am Rand, die leicht zur Seite geneigt waren. Sie gehörten zu den Leitungen des zweiten Speicherkanals. Mit einer feinen Nadel aufgerichtet, wurden alle vier Slots erkannt. Fehlt genau ein Kanal, sieh dir zuerst den Sockel an.

</Example>

## Pins richten {#pins-richten}

<Alert variant="warning">
<AlertContent>
<AlertTitle>Vorher nachdenken</AlertTitle>

Ist das Board neu und der Schaden schon beim Auspacken da, biege nichts. Mach Fotos und reklamiere. Nach deinem Versuch ist es dein Schaden, siehe [Teile auspacken und prüfen](/bauen/vorbereitung/teile-pruefen/).

</AlertContent>
</Alert>

<Flow title="Sockel mit Federkontakten" steps={[
["Strom weg, Board auf den Tisch", "Batterie darf drinbleiben. Dich selbst entladen."],
["Vergrößerung und Licht", "Lupe, Mikroskop oder Handy auf einem Stativ."],
["Werkzeug", "Feine Nadel oder Pinzette mit gerader Spitze."],
["Vergleichen", "Wie stehen die Nachbarn? Das ist dein Ziel."],
["In winzigen Schritten", "Lieber zehnmal ein Haarbreit als einmal zu weit. Metall bricht beim Zurückbiegen."],
["Nichts berühren lassen", "Kein Kontakt darf an den Nachbarn kommen."],
["CPU einsetzen und testen", "Danach RAM-Menge, Kanäle und PCIe-Anbindung prüfen."]
]} />

Bei **Pins an der CPU** schiebst du eine Kreditkarte oder Klinge zwischen die Reihen und richtest sie gemeinsam auf. Die CPU muss danach ohne jeden Druck in den Sockel fallen. Tut sie das nicht, ist noch ein Pin schief.

<Tabs title="Womit du arbeitest" tabs={[
["Sehen", ["Handykamera mit höchstem Zoom und eingeschaltetem Licht", "Lupe oder Uhrmacherlupe, wenn vorhanden", "Licht flach von der Seite, dann wirft jeder abweichende Kontakt einen Schatten", "Aus allen vier Richtungen ansehen"]],
["Richten", ["Feine Nähnadel oder die Spitze einer spitzen Pinzette", "Leerer Druckbleistift mit 0,5 mm: Die Hülse passt bei CPU-Stiften genau über einen Pin", "Kreditkarte, um bei CPU-Stiften eine ganze Reihe auszurichten", "Kein Schraubendreher, kein Messer, keine Kraft"]],
["Vorgehen", ["Immer nur einen Kontakt anfassen", "In kleinen Schritten bewegen und nach jedem neu ansehen", "Nicht hin und her biegen, Metall ermüdet schnell", "Aufhören, wenn das Muster wieder gleichmäßig aussieht"]]
]} />

## Wann Schluss ist {#wann-schluss-ist}

- Ein Kontakt ist abgebrochen.
- Mehrere nebeneinander liegen flach.
- Der Kunststoff des Sockels ist gerissen oder verfärbt.
- Deine Hände zittern. Morgen ist auch noch ein Tag.

Ein neues Board ist dann günstiger als eine beschädigte CPU. Damit es nicht wieder passiert, zeigt [CPU einsetzen](/bauen/zusammenbau/cpu-einsetzen/), wie der Prozessor ganz ohne Kraft an seinen Platz kommt.

<Myths items={[
["Ein verbogener Kontakt bedeutet ein kaputtes Board", "falsch", "Viele Kontakte führen Masse oder sind gar nicht belegt. Leicht verbogene lassen sich oft richten, und das Board läuft danach jahrelang."],
["Das ist ein Fall für die Garantie", "falsch", "Hersteller werten verbogene Kontakte fast immer als Bedienfehler. Einige bieten eine kostenpflichtige Reparatur an."],
["Ein fehlender Stift an einer älteren CPU ist ihr Ende", "teils", "Das hängt davon ab, welcher es ist. Manche sind doppelt vorhanden oder unbenutzt. Ein Belegungsplan des Sockels zeigt es."],
["Wenn der PC startet, ist alles in Ordnung", "teils", "Prüf danach, ob aller Speicher erkannt wird, alle Slots funktionieren und ein Stabilitätstest durchläuft."]
]} />

<Rule text="Die CPU wird senkrecht eingelegt und fällt von selbst an ihren Platz. Wer schiebt oder drückt, macht etwas falsch." />

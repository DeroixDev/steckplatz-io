---
title: "Verbogene Pins"
description: "Was sich retten lässt und wann du aufhören solltest."
updated: 2026-12-20
related:
  - /bauen/zusammenbau/cpu-einsetzen/
  - /bauen/vorbereitung/teile-pruefen/
  - /fehler/reparatur/rma/
---

Ein Moment Unachtsamkeit, und im gleichmäßigen Muster des Sockels ist eine Lücke. Atme durch. Ein einzelner schiefer Kontakt ist oft zu retten. Schlimm wird es meist erst durch hektisches Biegen.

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

## Wann Schluss ist {#wann-schluss-ist}

- Ein Kontakt ist abgebrochen.
- Mehrere nebeneinander liegen flach.
- Der Kunststoff des Sockels ist gerissen oder verfärbt.
- Deine Hände zittern. Morgen ist auch noch ein Tag.

Ein neues Board ist dann günstiger als eine beschädigte CPU. Damit es nicht wieder passiert, zeigt [CPU einsetzen](/bauen/zusammenbau/cpu-einsetzen/), wie der Prozessor ganz ohne Kraft an seinen Platz kommt.

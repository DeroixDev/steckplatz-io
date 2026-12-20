---
title: "Welches Werkzeug du brauchst"
description: "Ein guter Schraubendreher und ein paar Kleinigkeiten reichen."
updated: 2026-12-20
related:
  - /bauen/vorbereitung/arbeitsplatz-und-esd/
  - /bauen/vorbereitung/bauplan/
  - /bauen/vorbereitung/teile-pruefen/
---

<Figure scene="werkzeug" alt="Schraubendreher und Kleinteile für den PC-Bau" />

<Facts items={[
["Pflicht", "1 Schraubendreher", "Kreuzschlitz PH2"],
["Kosten", "Unter 15 Euro", "für alles Nötige"],
["Nicht nötig", "Akkuschrauber", "zu viel Kraft"],
["Oft vergessen", "USB-Stick", "8 GB für Windows"]
]} />

## Das Minimum {#das-minimum}

Ein Kreuzschlitz-Schraubendreher der Größe **PH2**, am besten magnetisch und mit einem Schaft von mindestens 15 cm. Damit baust du den ganzen PC. Der Magnet ist für moderne Bauteile ungefährlich, SSDs stört er nicht.

Dazu ein kleiner **PH1 oder PH0** für die winzige Schraube der M.2-SSD. Viele Boards haben dafür inzwischen einen Drehverschluss, dann brauchst du ihn nicht.

| Schraube | Wo | Größe |
| --- | --- | --- |
| 6-32, grobes Gewinde | Netzteil, Grafikkarte, Seitenteile | PH2 |
| M3, feines Gewinde | Mainboard, 2,5-Zoll-SSD | PH2 |
| M2 | M.2-SSD | PH0 oder PH1 |
| Grobe Blechschrauben | Gehäuselüfter | PH2 |

Die ersten beiden sehen sich ähnlich. Merkregel: Geht eine Schraube nach der ersten Umdrehung schwer, ist es die falsche. Dreh sie wieder heraus, statt Gewalt anzuwenden.

## Nützliche Extras {#nuetzliche-extras}

<Checklist id="werkzeug" title="Leg bereit" items={[
"Schraubendreher PH2, magnetisch",
"Schraubendreher PH1 oder PH0",
"Kabelbinder und Klettband",
"Seitenschneider für überstehende Kabelbinder",
"Kleine Schale für Schrauben, ein Muffinblech sortiert gleich mit",
"Taschenlampe oder Stirnlampe",
"Fusselfreies Tuch und Isopropanol mit mindestens 90 Prozent",
"USB-Stick mit mindestens 8 GB für Windows",
"Handy für Fotos, bevor du etwas löst"
]} />

Wärmeleitpaste liegt fast jedem Kühler bei, oft schon aufgetragen. Eine eigene Tube lohnt sich, wenn du den Kühler später noch einmal abnimmst.

<Tiers pick="Bequem" items={[
["Minimum", "Damit geht jeder Bau", ["PH2-Schraubendreher", "Kleiner PH0 oder PH1 für die M.2-Schraube", "Schere für die Verpackung"]],
["Bequem", "Macht den ersten Bau entspannter", ["Magnetischer Schraubendreher mit langem Schaft", "Schälchen für Schrauben", "Kabelbinder oder Klettband", "Taschenlampe oder Stirnlampe", "Seitenschneider für die Kabelbinder"]],
["Für Vielschrauber", "Lohnt sich ab dem dritten PC", ["Bitsatz mit Feinmechanik-Einsätzen", "Pinzette für heruntergefallene Schrauben", "Elektro-Gebläse zur Reinigung", "Eigene Tube Wärmeleitpaste"]]
]} />

## Was du nicht brauchst {#was-du-nicht-brauchst}

- **Akkuschrauber.** Er hat zu viel Kraft und überdreht Gewinde. Elektrische Feinschrauber mit kleiner Kraft sind in Ordnung.
- **Antistatikmatte.** Ein paar Gewohnheiten ersetzen sie, siehe [Arbeitsplatz und Schutz vor Entladung](/bauen/vorbereitung/arbeitsplatz-und-esd/).
- **Werkzeugkoffer mit 120 Bits.** Neun davon benutzt du nie.
- **Druckluft aus der Dose.** Erst später beim [Reinigen](/bauen/optimieren/reinigen-und-warten/) nützlich.

<Alert variant="update">
<AlertContent>
<AlertTitle>Schrauben verwechseln vermeiden</AlertTitle>

Lass die Schrauben in ihren Tütchen und öffne immer nur eins. Welche wohin gehört, steht in der Anleitung des Gehäuses, meist auf der ersten Seite.

</AlertContent>
</Alert>

Alles da? Dann schau dir den [Bauplan](/bauen/vorbereitung/bauplan/) an, bevor du loslegst.

<Myths items={[
["Ein magnetischer Schraubendreher beschädigt Bauteile", "falsch", "Der schwache Magnet an der Spitze stört weder SSDs noch Chips. Er verhindert, dass Schrauben ins Gehäuse fallen."],
["Ohne Antistatikarmband geht es nicht", "falsch", "Es schadet nicht, nötig ist es nicht. Wer regelmäßig blankes Metall am Gehäuse berührt, ist ausreichend entladen."],
["Schrauben müssen richtig fest sitzen", "falsch", "Handfest genügt überall. Zu fest angezogene Schrauben verziehen Platinen und zerstören Gewinde im dünnen Blech."],
["Für die M.2-SSD brauche ich Spezialwerkzeug", "teils", "Die Schraube ist winzig, ein kleiner Kreuzschlitz reicht. Viele neue Boards haben stattdessen einen Drehriegel ganz ohne Werkzeug."]
]} />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Welche Schrauben liegen bei?", "Das Gehäuse bringt alle Schrauben für Board, Netzteil und Laufwerke mit, meist in einem kleinen Beutel oder Kästchen. Lüfter und Radiatoren haben ihre eigenen."],
["Mir ist eine Schraube ins Gehäuse gefallen. Schlimm?", "Nur, wenn sie drinbleibt. Eine lose Schraube kann einen Kurzschluss auslösen. Gehäuse kippen und schütteln, bis sie herausfällt, bevor du Strom anschließt."],
["Brauche ich Handschuhe?", "Nein. Saubere, trockene Hände sind besser, weil du mehr Gefühl hast. Fass Platinen an den Rändern an."]
]} />

---
title: "Lüfter im Detail"
published: 2026-12-21
description: "Statischer Druck, Fördermenge und Kennlinien: wie Lüfter, Gehäuse und Kühler zusammenspielen."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/luefter-kaufen/
  - /bauen/optimieren/luefterkurven/
  - /grundlagen/komponenten/gehaeuse/
sources:
  - title: "Same Sky: Grundlagen der Luftströmung für die Auswahl von Lüftern"
    url: "https://www.sameskydevices.com/blog/understanding-airflow-fundamentals-for-proper-dc-fan-selection"
  - title: "DigiKey und Same Sky: Lüfter für Zwangskühlung auswählen, Kennlinie und Arbeitspunkt"
    url: "https://www.digikey.com/en/ptm/c/cui-inc/how-to-select-a-fan-for-forced-air-cooling/tutorial?slide=6"
  - title: "Noctua: PWM-Spezifikation für Lüfter"
    url: "https://cdn.noctua.at/preview/media/Noctua_PWM_specifications_white_paper.pdf"
  - title: "Corsair: Statischer Druck oder Luftdurchsatz"
    url: "https://corsair.com/explorer/diy-builder/fans/pc-fans-static-pressure-vs-airflow"
  - title: "Bayerisches Landesamt für Umwelt: Lärm, hören, messen und bewerten"
    url: "https://www.lfu.bayern.de/buerger/doc/uw_34_laerm_messen_bewerten.pdf"
---

Der Artikel [Gehäuselüfter kaufen](/kaufen/kaufberatung/luefter-kaufen/) unterscheidet zwei Arten von Lüftern: solche für Druck und solche für Durchsatz. Das reicht für den Kauf. Wer verstehen will, warum ein Lüfter vor einem Radiator so viel weniger schafft als im Datenblatt, warum halbe Drehzahl so viel leiser ist und warum zwei Lüfter nicht doppelt so viel bringen, braucht einen Schritt mehr: die Kennlinie.

Die Regeln dazu stammen aus der Lüftertechnik, die auch für Server, Netzteile und Lüftungsanlagen gilt. Sie sind einfach und erklären fast alles, was im Gehäuse passiert.

<Facts items={[
["Kennlinie", "Druck gegen Luftmenge", "zeigt, was ein Lüfter kann"],
["Arbeitspunkt", "Kreuzung mit dem System", "zeigt, was er wirklich liefert"],
["Halbe Drehzahl", "halbe Luftmenge", "ein Viertel des Drucks"],
["Doppelte Drehzahl", "etwa 15 dB lauter", "laut Same Sky"]
]} />

## Kennlinie des Lüfters {#kennlinie-des-luefters}

Ein Lüfter hat nicht eine Leistung, sondern viele. Wie viel Luft er bewegt, hängt davon ab, wie stark sie gebremst wird. Hersteller tragen das als Kurve auf: auf der einen Achse die Luftmenge, auf der anderen den statischen Druck. Diese Kurve heißt Kennlinie.

An ihren beiden Enden liegen die zwei Zahlen, die im Datenblatt stehen.

- **Größte Luftmenge:** Der Lüfter bläst ins Freie, nichts bremst ihn. Der Druck ist null.
- **Größter statischer Druck:** Der Lüfter bläst gegen eine geschlossene Wand. Es bewegt sich keine Luft, aber der Druck ist am höchsten.

Beides kommt im PC nie vor. Ein echter Lüfter arbeitet immer irgendwo dazwischen. Zwei Lüfter mit gleicher Luftmenge im Datenblatt können sich deshalb im Gehäuse ganz unterschiedlich verhalten, je nachdem, wie ihre Kurve zwischen den Enden verläuft. Lüfter für Radiatoren sind darauf ausgelegt, auch gegen einen Widerstand noch Luft zu bewegen. Corsair empfiehlt deshalb hohen statischen Druck für Radiatoren und dichte Kühler und hohen Durchsatz für freie Öffnungen im Gehäuse.

## Widerstand des Systems {#widerstand-des-systems}

Auch das Gehäuse hat eine Kurve. Je mehr Luft du durch ein Hindernis drücken willst, desto mehr Druck braucht es dafür. Staubfilter, Gitter, Lamellen eines Kühlers und die Teile im Gehäuse bilden zusammen diesen Widerstand.

Legt man beide Kurven übereinander, kreuzen sie sich an einem Punkt. Das ist der **Arbeitspunkt**. Er gibt an, wie viel Luft der Lüfter in genau diesem System tatsächlich bewegt. So beschreiben es sowohl DigiKey als auch Same Sky, die selbst Lüfter herstellen.

<Tabs tabs={[
["Offene Rückwand", ["Kaum Widerstand, die Systemkurve ist flach", "Der Arbeitspunkt liegt nah an der größten Luftmenge", "Hier zählt der Durchsatz aus dem Datenblatt", "Fast jeder Lüfter ist hier gut"]],
["Front mit Gitter und Filter", ["Mittlerer Widerstand", "Der Arbeitspunkt rutscht ein Stück Richtung Druck", "Ein Allrounder passt meist", "Ein feiner Filter verschiebt mehr, als man denkt"]],
["Radiator oder dichter Turmkühler", ["Hoher Widerstand, die Systemkurve ist steil", "Der Arbeitspunkt liegt weit unten bei der Luftmenge", "Lüfter mit flacher Kennlinie verlieren hier weniger", "Hier zählt der statische Druck"]]
]} />

Daraus folgt eine Regel, die DigiKey für die Entwicklung von Geräten nennt: Wer den Widerstand klein hält, kommt mit kleineren und schwächeren Lüftern aus. Im PC heißt das: Ein offenes Frontgitter und saubere Filter bringen oft mehr als stärkere Lüfter. Wie verschiedene Fronten wirken, steht unter [Gehäuse](/grundlagen/komponenten/gehaeuse/).

## Drehzahl, Druck und Lärm {#drehzahl-druck-und-laerm}

Wie sich ein Lüfter bei anderer Drehzahl verhält, beschreiben drei einfache Gesetze. Same Sky fasst sie so zusammen:

- Die **Luftmenge** steigt im gleichen Verhältnis wie die Drehzahl.
- Der **Druck** steigt mit dem Quadrat der Drehzahl.
- Die **Leistung**, die der Lüfter braucht, steigt mit der dritten Potenz der Drehzahl.

<Bars title="Ein Lüfter auf halber Drehzahl, verglichen mit voller" unit=" %" max={100} rows={[["Drehzahl", 50], ["Luftmenge", 50], ["Druck", 25], ["Leistungsaufnahme", 12.5]]} note="Gerechnet mit den Gesetzen oben. Reale Lüfter weichen etwas ab, die Richtung stimmt." />

Für Radiatoren ist die zweite Zeile wichtig. Halbe Drehzahl bedeutet nur ein Viertel des Drucks. Ein Lüfter, der auf voller Drehzahl gut durch einen Radiator kommt, kann bei niedriger Drehzahl deutlich mehr an Luftmenge verlieren als ein Lüfter an der offenen Rückwand.

Beim Lärm wird es noch deutlicher. Laut Same Sky steigt das Geräusch eines Lüfters um 15 dB, wenn sich seine Drehzahl verdoppelt. Das Bayerische Landesamt für Umwelt schreibt, dass wir 10 dB mehr als doppelt so laut empfinden. Zusammen heißt das: Ein Lüfter auf halber Drehzahl ist nicht halb so laut, sondern klingt deutlich leiser als die Hälfte. Er bewegt dabei aber immer noch die Hälfte der Luft.

Das ist der Grund, warum leise PCs mit vielen langsam drehenden Lüftern arbeiten und nicht mit wenigen schnellen.

Ein Rechenbeispiel mit diesen Regeln: Ein Lüfter dreht mit 1.500 Umdrehungen pro Minute. Zwei gleiche Lüfter mit je 750 Umdrehungen bewegen zusammen dieselbe Luftmenge, zumindest ohne großen Widerstand davor. Jeder von ihnen ist nach der Faustregel von Same Sky etwa 15 dB leiser als der schnelle. Zwei gleich laute Quellen addieren sich zu 3 dB mehr. Unterm Strich bleiben die beiden langsamen Lüfter also rund 12 dB leiser als der eine schnelle. Das ist mehr als eine Halbierung der empfundenen Lautstärke.

## Mehrere Lüfter {#mehrere-luefter}

Zwei Lüfter verhalten sich anders, je nachdem, ob sie nebeneinander oder hintereinander sitzen. Same Sky beschreibt beide Fälle:

<Compare sides={[
["Nebeneinander, parallel", ["Mehr größte Luftmenge", "Gut bei wenig Widerstand, etwa zwei Lüfter in einer offenen Front", "Typischer Aufbau im Gehäuse"], ["Der größte Druck steigt nicht", "Vor einem dichten Hindernis bringt der zweite Lüfter weniger als erwartet"]],
["Hintereinander, in Reihe", ["Mehr größter Druck", "Gut bei hohem Widerstand, etwa je ein Lüfter vor und hinter einem dicken Radiator", "Bekannt als Push-Pull"], ["Die größte Luftmenge steigt nicht", "Bei wenig Widerstand kaum Gewinn"]]
]} />

Auch beim Lärm addieren sich Lüfter nicht einfach. Zwei gleich laute Geräuschquellen ergeben laut dem Landesamt für Umwelt nur 3 dB mehr als eine. Das ist weit weg von doppelt so laut. Drei Lüfter auf niedriger Drehzahl sind deshalb fast immer leiser als einer auf hoher, wenn sie zusammen dieselbe Luftmenge bewegen.

<Myths items={[
["Mehr Lüfter machen den PC lauter", "teils", "Nur wenn sie gleich schnell drehen. Weil mehrere Lüfter die Arbeit teilen, können alle langsamer laufen. Das ist meist leiser als wenige schnelle."],
["Ein Lüfter mit hohem Druck ist immer besser", "falsch", "An einer offenen Rückwand nützt hoher Druck nichts. Dort zählt die Luftmenge."],
["Die Luftmenge im Datenblatt kommt im Gehäuse an", "falsch", "Sie gilt für freies Blasen ohne Widerstand. Im Gehäuse liegt der Arbeitspunkt immer darunter, vor einem Radiator deutlich."]
]} />

## Steuerung {#steuerung}

Damit Lüfter langsam laufen können, wenn wenig zu tun ist, regelt das Board ihre Drehzahl. Bei Lüftern mit vier Pins geschieht das über ein Steuersignal. Die PWM-Spezifikation, die Noctua veröffentlicht, nennt dafür 25 kHz. Zwischen 20 und 100 Prozent folgt die Drehzahl dem Signal ungefähr gleichmäßig. Unter 20 Prozent ist das Verhalten nicht festgelegt. Die meisten Lüfter von Noctua bleiben bei 0 Prozent stehen. Fehlt das Signal ganz, drehen sie voll.

Die Drehzahl misst das Board über ein Rückmeldesignal. Es liefert zwei Impulse pro Umdrehung. Die Drehzahl in Umdrehungen pro Minute ist deshalb die Frequenz dieses Signals mal 60 geteilt durch 2.

Wie du eine Kurve so baust, dass Lüfter nicht ständig hoch und runter drehen, steht unter [Lüfterkurven einstellen](/bauen/optimieren/luefterkurven/).

## Was Datenblätter verschweigen {#was-datenblaetter-verschweigen}

Datenblätter nennen Luftmenge, Druck und Lautstärke bei voller Drehzahl. Wie die Kennlinie dazwischen aussieht, fehlt meist. Wie die Lautstärke gemessen wurde, auch. Verschiedene Hersteller messen in verschiedenen Abständen und Räumen, ihre Dezibelangaben sind nicht vergleichbar.

<Checklist id="luefter-datenblatt" title="Was ein guter Lüftertest zeigt" items={[
"Temperatur eines Kühlers oder Radiators bei gleicher Lautstärke, nicht bei gleicher Drehzahl",
"Lautstärke über den ganzen Drehzahlbereich, nicht nur am Anschlag",
"Niedrigste Drehzahl, bei der der Lüfter noch sauber anläuft",
"Verhalten bei 0 Prozent Steuersignal: steht er oder dreht er weiter",
"Geräuschcharakter: Brummen, Klackern oder Schleifen bei niedriger Drehzahl"
]} />

Corsair rät zusätzlich, auf ein leises Lager zu achten. Gerade bei niedriger Drehzahl, wo das Rauschen der Luft kaum noch zu hören ist, fallen Lagergeräusche und Brummen des Motors am ehesten auf.

<Example title="Zwei starke Lüfter, kein Gewinn">

Ein Radiator mit 360 mm bekommt drei neue Lüfter, die im Datenblatt mehr Luftmenge haben als die alten. Die Temperatur der Flüssigkeit sinkt kaum, die Lüfter sind aber lauter.

Die neuen Lüfter waren für freie Öffnungen gebaut. Ihre Kennlinie fällt steil ab, sobald Widerstand dazukommt. Vor dem dichten Radiator lag ihr Arbeitspunkt kaum höher als bei den alten. Mit Lüftern für hohen Druck und etwas niedrigerer Drehzahl wurde es kühler und leiser zugleich.

</Example>

<Rule text="Die Zahl im Datenblatt ist das Ende der Kennlinie. Was im PC ankommt, entscheidet der Arbeitspunkt, und den bestimmt der Widerstand davor." />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Lohnt sich Push-Pull am Radiator?", "Zwei Lüfter in Reihe erhöhen den größten Druck, nicht die größte Luftmenge. Das hilft vor allem bei dicken Radiatoren mit hohem Widerstand. Bei dünnen Radiatoren ist der Gewinn klein, und du hast zwei Lüfter mehr, die Geräusche machen können."],
["Soll mehr Luft hinein als hinaus?", "Viele bauen mit etwas mehr Lüftern vorn als hinten. Dann entweicht überschüssige Luft durch Ritzen nach außen, statt ungefiltert hereingezogen zu werden. Das hält Staub eher draußen. Ein großer Unterschied in den Temperaturen entsteht dadurch meist nicht."],
["Warum laufen meine Lüfter ständig hoch und wieder runter?", "Weil die Kurve direkt der Temperatur des Prozessors folgt, und die springt bei jedem kurzen Lastwechsel. Eine Verzögerung oder Hysterese in der Lüftersteuerung glättet das. Wie das geht, steht unter Lüfterkurven einstellen."],
["Darf der Lüfter des CPU-Kühlers stehen bleiben?", "Besser nicht. Er sitzt direkt auf den Lamellen, über die die gesamte Wärme des Prozessors abfließt. Gehäuselüfter dürfen im Leerlauf stehen, wenn das Board es anbietet, der Lüfter am Kühler sollte langsam mitdrehen."],
["Sind größere Lüfter immer leiser?", "Ein größerer Lüfter muss für dieselbe Luftmenge meist langsamer drehen. Weil der Lärm stark mit der Drehzahl steigt, ist er dann oft leiser. Ob er in dein Gehäuse und auf deinen Kühler passt, ist die erste Frage."]
]} />


---
title: "Gehäuselüfter kaufen"
published: 2026-12-21
description: "Größe, Anschluss und Bauart: welche Lüfter wohin gehören."
updated: 2026-12-21
related:
  - /bauen/optimieren/luefterkurven/
  - /kaufen/kaufberatung/gehaeuse-kaufen/
  - /fehler/leistung-und-temperatur/pc-zu-laut/
sources:
  - title: "Corsair: Statischer Druck oder Luftdurchsatz"
    url: "https://corsair.com/explorer/diy-builder/fans/pc-fans-static-pressure-vs-airflow"
  - title: "Noctua: PWM-Spezifikation für Lüfter"
    url: "https://cdn.noctua.at/preview/media/Noctua_PWM_specifications_white_paper.pdf"
  - title: "Bayerisches Landesamt für Umwelt: Lärm, hören, messen und bewerten"
    url: "https://www.lfu.bayern.de/buerger/doc/uw_34_laerm_messen_bewerten.pdf"
---

Ein Lüfter kostet wenig und entscheidet doch, ob dein PC beim Spielen rauscht oder flüstert. Die meisten Fehlkäufe passieren nicht beim Hersteller, sondern bei der Frage, wofür der Lüfter gedacht ist. Ein Lüfter für einen Radiator ist ein anderes Werkzeug als einer für die Rückwand.

<Facts items={[
["Erste Frage", "Wohin kommt er?", "Radiator, Kühler oder freie Öffnung"],
["Anschluss", "4 Pins", "PWM, feiner regelbar"],
["Größe", "Was das Gehäuse trägt", "120 oder 140 mm"],
["Lautstärke", "Drehzahl zählt", "nicht die Zahl der Lüfter"]
]} />

## Druck oder Durchsatz {#druck-oder-durchsatz}

Hersteller geben zwei Werte an, und beide messen etwas anderes. Der **Luftdurchsatz** sagt, wie viel Luft der Lüfter im freien Raum bewegt. Er steht in CFM oder Kubikmetern pro Stunde im Datenblatt. Der **statische Druck** sagt, wie kräftig er Luft gegen einen Widerstand drückt. Er steht in mmH₂O.

Warum das wichtig ist: Hinter einem Radiator oder zwischen dichten Kühlerlamellen staut sich die Luft. Ein Lüfter, der nur auf Durchsatz gebaut ist, schiebt dort weniger durch, als seine Zahl verspricht. An einer offenen Rückwand gibt es keinen Widerstand. Dort zählt der Durchsatz.

<Decide question="Wohin soll der Lüfter?" options={[
["Auf einen Radiator", "Hoher statischer Druck", "Die Lamellen sind dicht. Achte auf einen hohen Wert in mmH₂O.", "/kaufen/kaufberatung/kuehler-kaufen/", "CPU-Kühler kaufen"],
["Auf einen Turmkühler", "Hoher statischer Druck", "Auch hier muss die Luft durch enge Lamellen. Oft liegt ein passender Lüfter schon bei."],
["Vorn hinter eine offene Gitterfront", "Durchsatz, mit etwas Druck", "Viel Luft hinein ist das Ziel. Ein Allrounder passt hier gut."],
["Hinten oder oben als Auslass", "Durchsatz", "Kaum Widerstand. Ein leiser Lüfter mit viel Durchsatz reicht."]
]} />

Ein Wert ohne Drehzahl ist wenig wert. Datenblätter nennen beide Zahlen bei voller Drehzahl. Im Alltag läuft ein Lüfter aber selten am Anschlag. Vergleiche deshalb Tests, die bei gleicher Lautstärke messen.

## Anschluss und Steuerung {#anschluss-und-steuerung}

Am Board gibt es Anschlüsse mit vier Pins. Lüfter gibt es mit drei oder vier.

**Vier Pins (PWM):** Der vierte Pin trägt ein Steuersignal. Der Lüfter bekommt dauerhaft seine Spannung und regelt die Drehzahl selbst nach diesem Signal. Laut der Spezifikation, die Noctua veröffentlicht, liegt es bei 25 kHz. Zwischen 20 und 100 Prozent folgt die Drehzahl dem Signal ungefähr gleichmäßig. Viele Modelle, etwa die meisten von Noctua, bleiben bei 0 Prozent ganz stehen. Das ist praktisch für einen leisen Leerlauf.

**Drei Pins (DC):** Das Board regelt die Drehzahl über die Spannung. Das geht auch, aber gröber, und unten herum laufen manche Lüfter nicht sauber an.

Fehlt das Steuersignal, dreht ein PWM-Lüfter laut Noctua mit voller Drehzahl. Ein dreipoliger Lüfter hat gar keinen Eingang für das Signal. An einem Anschluss im PWM-Modus bekommt er dauerhaft die volle Spannung. Daraus entstehen die häufigsten Fehler:

<Causes items={[
["Dreipoliger Lüfter an einem Anschluss im PWM-Modus", "oft", "Der Lüfter läuft immer voll, egal wie die Kurve aussieht.", "Den Modus des Anschlusses im BIOS auf DC oder Auto stellen."],
["PWM-Lüfter ohne Steuersignal", "manchmal", "Er hängt direkt am Netzteil oder an einem einfachen Adapter und läuft voll.", "An einen Anschluss am Board oder an einen geregelten Verteiler hängen."],
["Zu viele Lüfter an einem Anschluss", "selten", "Nicht alle drehen an, oder einer bleibt bei niedriger Last stehen.", "Wie viel Strom ein Anschluss verträgt, steht im Handbuch. Sonst einen Verteiler mit eigenem Strom nehmen."]
]} />

Ein vierpoliger Stecker passt auch auf einen dreipoligen Anschluss, wenn daneben Platz ist. Er wird dann über die Spannung geregelt. Wie du die Kurve danach einstellst, steht unter [Lüfterkurven einstellen](/bauen/optimieren/luefterkurven/).

## Wie viele und wohin {#wie-viele-und-wohin}

Die Grundregel ist einfach: vorn und unten hinein, hinten und oben hinaus. Kühle Luft kommt durch die Front, warme Luft steigt nach oben und geht hinten raus. Bei den meisten Gehäusen reichen zwei Lüfter vorn und einer hinten.

<Flow title="Bevor du bestellst" steps={[
["Halterungen zählen", "Im Datenblatt des Gehäuses steht, wo 120 und wo 140 mm passen."],
["Dicke prüfen", "Hinter einem Radiator oder neben hohen RAM-Riegeln kann es eng werden."],
["Anschlüsse am Board zählen", "Jeder Lüfter braucht einen Platz oder einen Verteiler."],
["Gleiche Modelle nehmen", "Dann laufen sie mit derselben Kurve gleich schnell."]
]} />

Mehr Lüfter heißt nicht mehr Lärm, wenn sie langsamer drehen. Das liegt an der Art, wie wir Lautstärke hören. Zwei gleich laute Geräuschquellen ergeben zusammen nur 3 dB mehr als eine. Als doppelt so laut empfinden wir erst 10 dB mehr. Drei Lüfter auf halber Drehzahl sind deshalb oft angenehmer als einer, der am Anschlag kämpft.

Größere Lüfter helfen aus demselben Grund. Ein 140er muss für dieselbe Luftmenge meist langsamer drehen als ein 120er. Passt beides, nimm die größere Größe. Warum halbe Drehzahl so viel leiser ist und was vor einem Radiator wirklich ankommt, erklärt die Vertiefung [Lüfter im Detail](/grundlagen/komponenten/luefter-im-detail/).

<Example title="Der neue Lüfter, der nie leiser wird">

Ein Gehäuse bekommt zwei neue, günstige Lüfter mit drei Pins. Seitdem rauscht der PC schon auf dem Desktop. Die Lüfterkurve im BIOS ist flach eingestellt und ändert nichts.

Der Anschluss am Board stand auf PWM, weil vorher ein vierpoliger Lüfter dort hing. Die neuen Lüfter haben keinen Eingang für das Steuersignal und bekamen dauerhaft volle Spannung. Nach dem Umstellen auf DC folgten sie der Kurve und waren im Leerlauf kaum zu hören.

</Example>

<Rule text="Erst klären, ob der Lüfter gegen einen Widerstand arbeitet. Dann die Größe, dann den Anschluss. Die Marke kommt zuletzt." />

Wenn dein PC trotz neuer Lüfter laut bleibt, hilft die Suche nach der Quelle unter [PC ist zu laut](/fehler/leistung-und-temperatur/pc-zu-laut/). Welche Front dafür die beste Grundlage ist, steht unter [Gehäuse kaufen](/kaufen/kaufberatung/gehaeuse-kaufen/).

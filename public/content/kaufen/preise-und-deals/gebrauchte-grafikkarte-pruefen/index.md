---
title: "Gebrauchte Grafikkarte prüfen"
published: 2026-12-21
description: "Die Prüfliste für Abholung, Versand und die ersten Tage danach."
updated: 2026-12-21
related:
  - /kaufen/preise-und-deals/gebraucht-kaufen/
  - /kaufen/preise-und-deals/garantie-und-widerruf/
  - /bauen/erster-start/stabilitaetstest/
sources:
  - title: "Verbraucherzentrale: Der Kauf aus zweiter Hand"
    url: "https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/kundenrechte/der-kauf-aus-zweiter-hand-5120"
  - title: "Verbraucherzentrale: Kein Käuferschutz mit PayPal-Freunde"
    url: "https://www.verbraucherzentrale.de/wissen/digitale-welt/onlinehandel/kein-kaeuferschutz-mit-paypalfreunde-worauf-sie-achten-sollten-33139"
  - title: "Microsoft: Timeout Detection and Recovery für Grafiktreiber"
    url: "https://learn.microsoft.com/windows-hardware/drivers/display/timeout-detection-and-recovery"
---

Eine gebrauchte Grafikkarte kann ein sehr guter Kauf sein. Sie kann auch ein teurer Fehler sein, den du erst nach Wochen bemerkst. Der Unterschied liegt fast immer in der Prüfung. Von einem Privatverkäufer hast du später meist keine Rechte mehr, denn er darf die Gewährleistung fast vollständig ausschließen. Was du beim Kauf nicht prüfst, prüfst du also auf eigenes Risiko.

Wann sich gebraucht überhaupt lohnt, steht unter [Gebraucht kaufen](/kaufen/preise-und-deals/gebraucht-kaufen/). Hier geht es um die eine Karte, die du dir ansehen willst.

## Vor dem Treffen {#vor-dem-treffen}

Die besten Hinweise bekommst du, bevor du losfährst. Ein ehrlicher Verkäufer beantwortet diese Fragen gern. Weicht jemand aus, ist das schon eine Antwort.

<Flow title="Fragen per Nachricht" steps={[
["Gibt es eine Rechnung?", "Ohne Rechnung kannst du eine Herstellergarantie meist nicht nutzen."],
["Wie lange lief die Karte, und wofür?", "Spielen, Arbeit oder Dauerbetrieb rund um die Uhr."],
["Wurde sie geöffnet oder verändert?", "Neue Paste, anderer Kühler, verändertes BIOS."],
["Kann ich sie unter Last laufen sehen?", "Im PC des Verkäufers oder in deinem eigenen."],
["Wie soll bezahlt werden?", "Bei Versand nur mit Käuferschutz."]
]} />

Die Zahlungsart ist beim Versand der wichtigste Punkt. Eine Zahlung über PayPal an „Freunde und Familie“ ist nicht für Käufe gedacht, deshalb entfällt dabei der Käuferschutz. Verkäufer fragen oft danach, um Gebühren zu sparen. Betrüger fragen danach, weil das Geld dann weg ist. Zahl einen kleinen Aufpreis für den geschützten Weg.

<Compare sides={[
["Abholung", ["Du siehst die Karte unter Last, bevor du zahlst", "Kein Transportschaden", "Barzahlung gegen Ware"], ["Anfahrt kostet Zeit", "Ein Test von zwanzig Minuten findet nicht jeden Fehler"]],
["Versand", ["Größere Auswahl, auch weit entfernt", "Bezahlung mit Käuferschutz möglich"], ["Kein Test vor dem Kauf", "Transportschäden möglich, gut verpacken lassen", "Bei Streit steht Aussage gegen Aussage"]]
]} />

## Prüfung vor Ort {#pruefung-vor-ort}

Nimm dir Zeit und lass dich nicht drängen. Zuerst schaust du, dann hörst du, dann testest du.

<Checklist id="gpu-gebraucht-vor-ort" title="An der Karte selbst" items={[
"Stromanschlüsse: keine verfärbten, geschmolzenen oder verbogenen Kontakte",
"PCIe-Kontakte: sauber, ohne Kratzer bis aufs Kupfer",
"Lüfter: drehen frei und gleichmäßig, wenn du sie mit dem Finger anstößt",
"Platine: keine Brandflecken, keine abgerissenen Bauteile",
"Schrauben: unbeschädigt, Siegel des Herstellers vorhanden, falls es eines gab",
"Seriennummer auf der Karte passt zur Rechnung"
]} />

Dann der Test. Die Karte soll mindestens fünfzehn bis zwanzig Minuten unter voller Last laufen, etwa in einem Spiel oder einem Belastungstest. Achte auf drei Dinge:

- **Bildfehler:** bunte Punkte, Streifen, flackernde Flächen.
- **Kurze schwarze Bildschirme:** Windows setzt den Grafiktreiber zurück, wenn die Karte länger als zwei Sekunden nicht reagiert. Du siehst dann ein Flackern oder Schwarz und manchmal die Meldung, dass der Treiber wiederhergestellt wurde. Passiert das unter Last, ist die Karte verdächtig.
- **Geräusche:** Schleifen oder Klackern der Lüfter. Hohes Fiepen bei sehr vielen Bildern pro Sekunde ist dagegen meist harmlos.

<Matrix title="Was du siehst und was es bedeutet" corner="Beobachtung" cols={["Kaufen?", "Warum"]} rows={[
["Staub im Kühler", "ja", "Lässt sich reinigen und senkt den Preis"],
["Lüfter schleift", "teils", "Ersatzlüfter gibt es oft, verhandle den Preis"],
["Leicht durchgebogen ohne Bildfehler", "teils", "Meist harmlos, künftig abstützen"],
["Bildfehler unter Last", "nein", "Oft Speicher oder Chip, das lässt sich nicht reparieren"],
["Treiber setzt sich unter Last zurück", "nein", "Die Karte hält die Last nicht stabil"],
["Verschmorter Stromstecker", "nein", "Auch die Buchse auf der Karte ist dann beschädigt"]
]} />

## Nach dem Kauf {#nach-dem-kauf}

Die ersten Tage sind deine zweite Prüfung. Installier den Treiber sauber neu und lass die Karte in deinem PC unter Last laufen. Wie du das machst, steht unter [Stabilität und Temperaturen testen](/bauen/erster-start/stabilitaetstest/).

Taucht jetzt ein Fehler auf, kommt es darauf an, bei wem du gekauft hast. Ein Händler muss auch bei gebrauchter Ware mindestens ein Jahr für Mängel einstehen. Ein Privatverkäufer haftet nur, wenn er einen Mangel arglistig verschwiegen hat. Das musst du dann beweisen. Heb deshalb die Nachrichten mit dem Verkäufer auf. Gibt es noch Herstellergarantie, brauchst du die Rechnung. Was dir zusteht, steht unter [Garantie, Gewährleistung und Widerruf](/kaufen/preise-und-deals/garantie-und-widerruf/).

<Example title="Zwanzig Minuten, die sich gelohnt haben">

Eine Karte wird zur Abholung angeboten, mit Rechnung und günstigem Preis. Im PC des Verkäufers läuft ein Spiel zehn Minuten lang einwandfrei. Nach fünfzehn Minuten wird das Bild zweimal kurz schwarz und kommt zurück.

Der Verkäufer spricht von einem Treiberfehler. Der Käufer bricht ab. Ob Treiber oder Karte schuld sind, lässt sich vor Ort nicht klären, und das Risiko trüge er allein. Ohne den längeren Test wären die Aussetzer erst zu Hause aufgefallen, ohne Gewährleistung.

</Example>

<Rule text="Kein Test unter Last, kein Kauf. Und beim Versand nie ohne Käuferschutz zahlen." />

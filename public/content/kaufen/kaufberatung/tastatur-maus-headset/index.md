---
title: "Tastatur, Maus und Headset"
published: 2026-12-21
description: "Worauf es bei Eingabegeräten ankommt und welche Zahlen nur Werbung sind."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/monitor-kaufen/
  - /fehler/anschluesse-und-netzwerk/usb-probleme/
  - /fehler/anschluesse-und-netzwerk/kein-ton/
sources:
  - title: "Cherry: Datenblatt des Schalters MX2A Red"
    url: "https://www.cherry.de/en-us/product/mx2a-red"
  - title: "Corsair: Höhere Abfrageraten bei Tastaturen und Mäusen"
    url: "https://help.corsair.com/hc/en-us/articles/4405984374157-Higher-polling-rates-for-keyboards-and-mice"
  - title: "Microsoft: Audioprobleme in Windows beheben"
    url: "https://support.microsoft.com/en-us/windows/troubleshoot-audio-problems-in-windows-73025246-b61c-40fb-671a-2535c7cd56c8"
---

Tastatur, Maus und Headset fasst du jeden Tag stundenlang an. Trotzdem werden sie oft nach der größten Zahl auf der Packung gekauft. Die wichtigsten Eigenschaften stehen dort gar nicht: wie die Maus in deiner Hand liegt, wie sich ein Tastenanschlag anfühlt, ob das Headset nach zwei Stunden drückt. Die Technik dahinter ist schnell erklärt. Den Rest musst du ausprobieren.

## Tastatur {#tastatur}

Die erste Entscheidung ist der Schalter unter der Taste. Bei mechanischen Tastaturen sitzt unter jeder Taste ein eigener Schalter mit Feder. Membrantastaturen haben stattdessen eine durchgehende Gummimatte. Sie sind leiser und billiger, fühlen sich aber weicher und weniger genau an.

Mechanische Schalter gibt es in drei Arten:

<Tabs tabs={[
["Linear", ["Gleichmäßiger Widerstand von oben bis unten", "Kein spürbarer Druckpunkt, kein Klick", "Beliebt zum Spielen, weil schnelle Wiederholungen leicht fallen", "Beispiel: Cherry MX2A Red mit 45 cN Betätigungskraft, Auslösung nach 2 mm, 4 mm Gesamtweg"]],
["Taktil", ["Ein kleiner Widerstand, wenn die Taste auslöst", "Du spürst den Anschlag, ohne ganz durchzudrücken", "Guter Kompromiss für Schreiben und Spielen"]],
["Klickend", ["Druckpunkt plus hörbarer Klick", "Sehr deutliche Rückmeldung", "Laut. Im Großraumbüro und im Sprachchat stört das andere"]]
]} />

Die Zahlen im Datenblatt helfen beim Vergleich. Die Betätigungskraft sagt, wie schwer eine Taste geht. Der Vorweg sagt, nach wie vielen Millimetern sie auslöst. Probier beides, bevor du dich festlegst. Viele Händler haben Testtafeln mit einzelnen Schaltern.

Zwei Punkte werden oft übersehen. Das **Layout:** Deutsche Tastaturen haben ein großes, zweizeiliges Enter und die Taste mit den spitzen Klammern links unten. Viele günstige Importe haben das amerikanische Layout. Und **Wechselsockel:** Bei manchen Tastaturen kannst du die Schalter ohne Löten tauschen. Das ist praktisch, wenn dir das Gefühl später nicht mehr gefällt.

## Maus {#maus}

Bei der Maus zählt zuerst die Form. Sie muss zu deiner Hand und zu deinem Griff passen. Ein Sensor, der auf dem Papier doppelt so genau ist, hilft nichts, wenn die Hand nach einer Stunde verkrampft.

Die zweite Zahl auf vielen Packungen ist die **Abfragerate**. Sie sagt, wie oft die Maus pro Sekunde ihre Position an den PC meldet. 1000 Hz bedeutet eine Meldung pro Millisekunde und ist seit Jahren Standard. Neuere Mäuse schaffen 8000 Hz, also acht Meldungen in derselben Zeit. Das ist messbar, hat aber einen Preis:

<Compare sides={[
["1000 Hz", ["Läuft an jedem PC und jedem Betriebssystem", "Kaum Last für den Prozessor", "Für die allermeisten Spiele mehr als genug"], []],
["8000 Hz", [], ["Mehr Last für den Prozessor, bei Mäusen spürbarer als bei Tastaturen", "Corsair nennt als Untergrenze einen Intel Core i7 der 9. Generation oder Ryzen 7 der 2. Generation", "Braucht einen USB-Anschluss direkt am Board, keinen Hub", "Wird deshalb meist mit 1000 Hz ausgeliefert"]]
]} />

Für Funkmäuse gilt: Stell den Empfänger nicht direkt neben eine USB-3-Buchse. Deren Signale stören im Bereich von 2,4 GHz, in dem auch die Maus funkt. Eine kurze Verlängerung auf den Tisch hilft. Mehr dazu unter [USB-Geräte fallen aus](/fehler/anschluesse-und-netzwerk/usb-probleme/).

<Myths items={[
["Mehr DPI macht dich treffsicherer", "falsch", "DPI legt nur fest, wie weit sich der Zeiger pro Zentimeter Mausweg bewegt. Das stellst du nach Gefühl ein. Ein höherer Maximalwert ändert daran nichts."],
["Eine schwere Maus ist hochwertiger", "falsch", "Gewicht ist Geschmack. Wer viel aus dem Arm zielt, mag es oft leicht, andere wollen etwas in der Hand."],
["Funkmäuse sind zum Spielen zu langsam", "teils", "Mäuse mit eigenem Funkempfänger sind heute auch für schnelle Spiele gemacht. Über Bluetooth ist das oft anders, das lohnt sich eher fürs Büro."]
]} />

## Headset und Mikrofon {#headset-und-mikrofon}

Ein Headset hängt entweder mit Klinke oder über USB am PC. Mit Klinke nutzt es den Soundchip des Boards. Bei der üblichen Belegung ist die grüne Buchse der Ausgang und die rosa Buchse das Mikrofon. Über USB bringt das Headset seinen eigenen Wandler mit und taucht in Windows als eigenes Gerät auf.

Beides funktioniert. USB hat den Vorteil, dass Störgeräusche aus dem Gehäuse nicht ins Mikrofon kommen. Klinke hat den Vorteil, dass das Headset auch am Handy oder Controller läuft.

<Checklist id="headset-kauf" title="Vor dem Kauf prüfen" items={[
"Sitz: Bügel und Polster mindestens eine Stunde tragbar, gern im Laden probieren",
"Bauart: geschlossen dämmt nach außen, offen klingt luftiger, lässt aber Ton durch",
"Mikrofon: abnehmbar oder hochklappbar, wenn du es nicht immer brauchst",
"Anschluss: Klinke für viele Geräte, USB für ein sauberes Mikrofon am PC",
"Virtueller Raumklang ist Software und kein Grund für einen Aufpreis",
"Ersatzpolster erhältlich, sie nutzen sich als Erstes ab"
]} />

Ist nach dem Anschließen nichts zu hören, spielt Windows den Ton meist auf einem anderen Gerät ab, oft auf dem Monitor. Wie du das umstellst, steht unter [Kein Ton](/fehler/anschluesse-und-netzwerk/kein-ton/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Lohnt sich ein teures Set aus einer Hand?", "Nur wenn dir jedes Teil einzeln gefällt. Tastatur, Maus und Headset vom selben Hersteller arbeiten nicht besser zusammen. Der Vorteil ist eine gemeinsame Software, der Nachteil oft eine Software mehr im Hintergrund."],
["Brauche ich die Software des Herstellers?", "Für Grundfunktionen nicht. Viele Mäuse speichern DPI und Abfragerate im Gerät selbst. Für Makros und Beleuchtung brauchst du sie meist."],
["Ist eine kabellose Tastatur sinnvoll?", "Für einen aufgeräumten Tisch ja. Achte auf eine Akkulaufzeit, die zu dir passt, und darauf, dass sie auch per Kabel läuft, wenn der Akku leer ist."]
]} />

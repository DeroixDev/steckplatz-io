---
title: "Teileliste erstellen und prüfen"
published: 2026-12-20
description: "Von der leeren Liste zur geprüften Konfiguration."
updated: 2026-12-21
related:
  - /grundlagen/kompatibilitaet/formfaktoren-und-masse/
  - /kaufen/preise-und-deals/preisvergleich-nutzen/
  - /bauen/vorbereitung/bauplan/
sources:
  - title: "Intel: Prozessornummern und Endungen erklärt"
    url: "https://www.intel.com/content/www/us/en/processors/processor-numbers.html"
---

Fang mit der Grafikkarte an und hör mit dem Gehäuse auf. In dieser Reihenfolge legt jede Entscheidung die nächste fest, und du musst am seltensten zurückspringen. Wer mit dem hübschen Gehäuse beginnt, stellt oft erst beim Netzteil fest, dass die Karte nicht hineinpasst.

## Reihenfolge der Auswahl {#reihenfolge-der-auswahl}

<Flow steps={[
["Grafikkarte", "Folgt aus Auflösung und Budget. Beim Office-PC entfällt sie."],
["Prozessor", "So stark, dass er die Karte in deinen Spielen nicht ausbremst."],
["Mainboard", "Passender Sockel, genug M.2-Slots, WLAN ja oder nein."],
["RAM", "Zwei Riegel der richtigen Generation."],
["SSD", "Ein großes Laufwerk ist besser als zwei kleine."],
["Netzteil", "Leistung aus Karte und CPU, dazu die passenden Stecker."],
["Kühler", "Nach Leistungsaufnahme der CPU."],
["Gehäuse", "Zum Schluss, weil jetzt alle Maße feststehen."]
]} />

Die einzige Ausnahme: Du hast dich in ein bestimmtes Gehäuse verliebt, oder es soll ein kleines werden. Dann dreh die Liste um, und die Maße des Gehäuses geben alles andere vor.

Eine fertige Liste aus dem Netz taugt als Ausgangspunkt, aber schau aufs Datum. Bei den Preissprüngen von Ende 2026 stimmt eine Liste, die älter als drei Monate ist, bei den Preisen fast sicher nicht mehr und bei den Modellen oft auch nicht.

## Kompatibilität gegenprüfen {#kompatibilitaet-gegenpruefen}

Trag die Teile in den [PC-Planer](/planer/) ein. Er prüft Sockel, RAM-Typ, Format, Kartenlänge, Kühlerhöhe, Leistung und Stecker mit den Herstellerangaben aus der [Teileübersicht](/teile/). Einige Dinge kann er nicht wissen. Die siehst du selbst nach:

<Checklist id="teileliste" title="Von Hand prüfen" items={[
"BIOS-Version: Steht deine CPU auf der Supportliste des Boards, und ab welcher Version?",
"M.2-Slots: Schaltet ein belegter Slot SATA-Ports oder Lanes ab?",
"RAM-Höhe: Passen die Riegel unter den Kühler?",
"Radiator: Ist der Platz oben oder vorn wirklich für die volle Länge frei?",
"Front-USB-C: Hat das Board den passenden Anschluss für dein Gehäuse?",
"Lüfter: Wie viele liegen dem Gehäuse bei?",
"Zubehör: Paste liegt meist dem Kühler bei, SATA-Kabel dem Board. Ein USB-Stick für Windows fehlt oft."
]} />

Was hinter den einzelnen Punkten steckt, steht unter [Sockel und Chipsatz](/grundlagen/kompatibilitaet/sockel-und-chipsatz/) und [Formfaktoren und Einbaumaße](/grundlagen/kompatibilitaet/formfaktoren-und-masse/). Diese Fehler stehen in fast jeder ersten Liste:

<Causes title="Schnitzer, die in fast jeder ersten Liste stehen" items={[
["Board kennt die CPU erst nach einem Update", "oft", "Der Prozessor ist neuer als das Board. In der Supportliste steht eine BIOS-Version, die höher ist als die ab Werk.", "Board mit Update-Funktion ohne CPU wählen oder beim Händler nach dem BIOS-Stand fragen."],
["Kühler stößt an RAM oder Seitenteil", "oft", "Hoher RAM mit Kühlblech unter einem breiten Turmkühler, oder Kühlerhöhe gleich Gehäusemaß.", "Flachen RAM nehmen und bei der Höhe einige Millimeter Luft lassen."],
["Zu wenig Stecker am Netzteil", "manchmal", "Die Grafikkarte braucht drei Stecker oder den neuen 16-poligen, das Netzteil hat weniger.", "Datenblatt des Netzteils nach der Anzahl der PCIe-Stecker durchsuchen."],
["Kein Bild ohne Grafikkarte möglich", "manchmal", "CPU mit F im Namen, die Grafikkarte kommt später.", "CPU ohne F nehmen oder die Karte gleich mitbestellen."],
["Lüfter vergessen", "manchmal", "Das Gehäuse wird ohne oder nur mit einem Lüfter geliefert.", "Lieferumfang lesen und fehlende Lüfter in die Liste aufnehmen."]
]} />

## Liste gegenlesen lassen {#liste-gegenlesen-lassen}

Ein zweites Paar Augen findet fast immer etwas. In Foren wie ComputerBase, PC Games Hardware oder auf Reddit schauen erfahrene Leute gern drüber, wenn du ihnen das Nötige mitgibst: Budget und was darin enthalten ist, wichtigste Spiele oder Programme, Monitor mit Auflösung und Bildrate, vorhandene Teile und die Liste als Link zum Preisvergleich.

Du bekommst mehrere Meinungen. Frag bei jeder Änderung nach dem **Warum**. „Nimm lieber Marke X“ ist Geschmack. „Dein Board hat nur einen M.2-Slot“ ist ein Grund.

<Alert variant="info">
<AlertContent>
<AlertTitle>Wann ist die Liste fertig?</AlertTitle>

Wenn du zu jedem Teil in einem Satz sagen kannst, warum es drin ist. Danach ist weiteres Optimieren meist nur noch Aufschieben.

</AlertContent>
</Alert>

## Ein Händler oder mehrere? {#ein-haendler-oder-mehrere}

Alles bei einem Händler ist bequem: ein Paket, eine Rechnung, ein Ansprechpartner für Rücksendungen. Über mehrere Händler verteilt sparst du oft einen zweistelligen Betrag, zahlst aber mehrfach Versand und hast unterschiedliche Fristen.

Ein brauchbarer Mittelweg: die drei teuersten Teile dort kaufen, wo sie am günstigsten sind, den Rest gesammelt bei einem Händler. Bestell alles innerhalb weniger Tage. Erst wenn alles da ist, kannst du testen, und sonst läuft die Widerrufsfrist für das erste Teil ab, bevor es überhaupt im PC steckt. Die Fristen erklärt [Garantie, Gewährleistung, Widerruf](/kaufen/preise-und-deals/garantie-und-widerruf/).

Ist ein Teil nicht lieferbar, such ein gleichwertiges Modell und prüf die drei Dinge neu, die sich dabei ändern können: Maße, Stecker und Kompatibilität. Mit der fertigen Liste geht es an die Preise: [Preisvergleiche richtig nutzen](/kaufen/preise-und-deals/preisvergleich-nutzen/).

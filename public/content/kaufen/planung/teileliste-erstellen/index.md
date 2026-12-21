---
title: "Teileliste erstellen und prüfen"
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

## Reihenfolge der Auswahl {#reihenfolge-der-auswahl}

Jede Entscheidung engt die nächste ein. In dieser Reihenfolge musst du am seltensten zurückspringen:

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

Hast du dich in ein Gehäuse verliebt, dreh die Liste um. Dann geben dessen Maße alles andere vor.

## Kompatibilität gegenprüfen {#kompatibilitaet-gegenpruefen}

Trag die Daten aus den Datenblättern in den [PC-Planer](/planer/) ein. Er prüft Sockel, RAM-Typ, Format, Kartenlänge, Kühlerhöhe, Leistung und Stecker. Drei Dinge kann er nicht wissen, die musst du selbst nachsehen:

<Checklist id="teileliste" title="Von Hand prüfen" items={[
"BIOS-Version: Ist deine CPU auf der Supportliste des Boards, und ab welcher Version?",
"M.2-Slots: Schaltet ein belegter Slot SATA-Ports oder Lanes ab?",
"RAM-Höhe: Passen die Riegel unter den Kühler?",
"Radiator: Ist der Platz oben oder vorn wirklich für die volle Länge frei?",
"Front-USB-C: Hat das Board den passenden Anschluss für dein Gehäuse?",
"Zubehör: Wärmeleitpaste, Kühlerbefestigung für deinen Sockel, SATA-Kabel dabei?"
]} />

Was hinter den einzelnen Punkten steckt, steht unter [Sockel und Chipsatz](/grundlagen/kompatibilitaet/sockel-und-chipsatz/) und [Formfaktoren und Einbaumaße](/grundlagen/kompatibilitaet/formfaktoren-und-masse/).

<Causes title="Schnitzer, die in fast jeder ersten Liste stehen" items={[
["Board kennt die CPU erst nach einem Update", "oft", "Der Prozessor ist neuer als das Board. In der Supportliste steht eine BIOS-Version, die höher ist als die ab Werk.", "Board mit Update-Funktion ohne CPU wählen oder beim Händler nach dem BIOS-Stand fragen."],
["Kühler stößt an RAM oder Seitenteil", "oft", "Hoher RAM mit Kühlblech unter einem breiten Turmkühler, oder Kühlerhöhe gleich Gehäusemaß.", "Flachen RAM nehmen und bei der Höhe einige Millimeter Luft lassen."],
["Zu wenig Stecker am Netzteil", "manchmal", "Die Grafikkarte braucht drei Stecker oder den neuen 16-poligen, das Netzteil hat weniger.", "Datenblatt des Netzteils nach der Anzahl der PCIe-Stecker durchsuchen."],
["Kein Bild ohne Grafikkarte möglich", "manchmal", "CPU mit F im Namen, die Grafikkarte kommt später.", "CPU ohne F nehmen oder die Karte gleich mitbestellen."],
["Lüfter vergessen", "manchmal", "Das Gehäuse wird ohne oder nur mit einem Lüfter geliefert.", "Lieferumfang lesen und fehlende Lüfter in die Liste aufnehmen."]
]} />

## Liste gegenlesen lassen {#liste-gegenlesen-lassen}

Ein zweites Paar Augen findet fast immer etwas. In Foren wie ComputerBase, PC Games Hardware oder auf Reddit schauen erfahrene Leute gern drüber, wenn du ihnen die richtigen Angaben gibst:

1. Budget und was darin enthalten ist
2. Wichtigste Spiele oder Programme
3. Monitor mit Auflösung und Bildrate
4. Vorhandene Teile
5. Liste als Link zum Preisvergleich

Du wirst mehrere Meinungen bekommen. Frag bei jeder Änderung nach dem **Warum**. "Nimm lieber Marke X" ist Geschmack. "Dein Board hat nur einen M.2-Slot" ist ein Grund.

<Alert variant="info">
<AlertContent>
<AlertTitle>Wann ist die Liste fertig?</AlertTitle>

Wenn du zu jedem Teil in einem Satz sagen kannst, warum es drin ist. Danach ist weiteres Optimieren meist nur noch Aufschieben.

</AlertContent>
</Alert>

Mit der fertigen Liste gehst du auf die Suche nach Preisen: [Preisvergleiche richtig nutzen](/kaufen/preise-und-deals/preisvergleich-nutzen/).

## Ein Händler oder mehrere? {#ein-haendler-oder-mehrere}

Alles bei einem Händler zu bestellen ist bequem: ein Paket, eine Rechnung, ein Ansprechpartner für Rücksendungen. Über mehrere Händler verteilt sparst du oft einen zweistelligen Betrag, zahlst aber mehrfach Versand und hast unterschiedliche Fristen.

Ein brauchbarer Mittelweg: Die drei teuersten Teile dort kaufen, wo sie am günstigsten sind, den Rest gesammelt bei einem Händler. Bestell alles innerhalb weniger Tage. Sonst läuft das Widerrufsrecht für das erste Teil ab, bevor du es überhaupt testen konntest. Die Fristen erklärt [Garantie, Gewährleistung, Widerruf](/kaufen/preise-und-deals/garantie-und-widerruf/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Muss ich die Liste auf einmal bestellen?", "Am besten ja. Erst wenn alles da ist, kannst du testen, und nur innerhalb der Frist kannst du ein fehlerhaftes Teil unkompliziert zurückgeben."],
["Was, wenn ein Teil nicht lieferbar ist?", "Such ein gleichwertiges Modell und prüf die drei Dinge neu, die sich ändern können: Maße, Stecker und Kompatibilität."],
["Taugen fertige Listen aus dem Netz?", "Als Ausgangspunkt ja. Prüf das Datum. Eine Liste, die älter als drei Monate ist, stimmt bei Preisen und oft auch bei Modellen nicht mehr."],
["Brauche ich Wärmeleitpaste, Kabel oder Schrauben extra?", "In der Regel nicht. Paste liegt dem Kühler bei, SATA-Kabel dem Board, Schrauben dem Gehäuse. Nur Kabelbinder und ein USB-Stick für Windows fehlen oft."]
]} />

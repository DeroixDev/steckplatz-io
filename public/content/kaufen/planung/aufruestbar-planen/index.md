---
title: "Aufrüstbar planen"
published: 2026-12-20
description: "Welche Reserven sich lohnen und welche verschenktes Geld sind."
updated: 2026-12-21
related:
  - /bauen/optimieren/aufruesten/
  - /grundlagen/kompatibilitaet/sockel-und-chipsatz/
  - /kaufen/preise-und-deals/gebraucht-kaufen/
sources:
  - title: "AMD: AM5 wird bis 2029 unterstützt"
    url: "https://amd.com/en/blogs/2026/amd-computex-2026-10-years-of-am4-am5-support-through.html"
  - title: "Tom's Hardware: AM5 bis 2029"
    url: "https://www.tomshardware.com/pc-components/cpus/amd-confirms-am5-support-through-2029-zen-4-and-5-platform-will-likely-see-two-more-generations-at-least"
---

„Zukunftssicher“ gibt es bei PCs nicht. Es gibt Reserven, die sich später auszahlen, und solche, die du nie benutzt. Welche das sind, lässt sich erstaunlich gut vorhersagen, wenn du dir eine Frage ehrlich beantwortest: Tauschst du in drei Jahren einzelne Teile, oder baust du dann komplett neu?

Wer alle fünf bis sechs Jahre einen neuen PC baut, braucht fast keine Reserve. Dann zählt nur ein freier M.2-Slot, denn die SSD wird immer zu klein. Wer schrittweise aufrüstet, sollte bei drei Teilen vorausdenken: Sockel, Netzteil und Gehäuse.

## Sockel mit Zukunft {#sockel-mit-zukunft}

Ein CPU-Tausch ohne neues Board und neuen RAM spart gerade bei den aktuellen Speicherpreisen viel Geld. AMD hat im Mai 2026 angekündigt, den Sockel <GlossaryTooltip termKey="am5">AM5</GlossaryTooltip> bis 2029 zu unterstützen. Intel wechselt den Sockel traditionell häufiger, für die nächste Generation wird LGA1954 erwartet.

Das spricht für AM5, wenn du vorhast, die CPU irgendwann zu tauschen. Viele tun es nie. Dann ist der Sockel egal, und ein günstigerer Prozessor auf einer älteren Plattform kann die bessere Wahl sein, siehe [Budget sinnvoll aufteilen](/kaufen/planung/budget-aufteilen/#ddr4-oder-ddr5).

<Timeline title="So kann ein Leben mit demselben PC aussehen" note="Ein Beispiel. Die Abstände hängen von deinen Ansprüchen ab." items={[
["Heute", "Der Bau", "Solides Board, Netzteil mit Reserve, 32 GB RAM, Grafikkarte passend zum Monitor."],
["Nach 1 bis 2 Jahren", "Zweite SSD", "Die Spielesammlung wächst. Ein freier M.2-Slot und fünf Minuten Arbeit."],
["Nach 3 bis 4 Jahren", "Neue Grafikkarte", "Der größte Sprung. Gehäuse und Netzteil wurden dafür von Anfang an passend gewählt."],
["Nach 4 bis 6 Jahren", "Neuer Prozessor", "Nur ein BIOS-Update und ein Tausch, wenn der Sockel noch bedient wird."],
["Nach 7 Jahren und mehr", "Neue Plattform", "Board, CPU und RAM gehen gemeinsam. Gehäuse, Netzteil, Laufwerke und Lüfter ziehen in den nächsten Rechner um."]
]} />

## Netzteilreserve {#netzteilreserve}

Nimm das Netzteil eine Stufe größer, als du heute brauchst: 750 statt 650 Watt. Innerhalb derselben Serie ist der Aufpreis meist klein, schau im Preisvergleich nach. Dafür reicht das Gerät auch noch für die nächste Grafikkarte. Zwei Stufen größer bringt nichts mehr. Achte auf einen eigenen <GlossaryTooltip termKey="12v-2x6">12V-2x6</GlossaryTooltip>-Anschluss, den brauchen immer mehr Karten.

## Freie Steckplätze {#freie-steckplaetze}

- **Zwei M.2-Slots** sind das Minimum, drei sind bequem.
- **RAM:** Kauf gleich die Menge, die du brauchst, in zwei Riegeln. Später zwei dazuzustecken klappt bei DDR5 oft nur mit weniger Takt, siehe [Vier Riegel als Sonderfall](/grundlagen/kompatibilitaet/ram-kompatibilitaet/#vier-riegel-als-sonderfall).
- **Lüfteranschlüsse:** Vier oder mehr auf dem Board sparen dir später einen Verteiler.

<Compare sides={[
["Lohnt sich", ["750 statt 650 W Netzteil", "Gehäuse mit 20 mm mehr Kartenlänge", "Board mit drittem M.2-Slot", "1 oder 2 TB in einem Laufwerk, damit der zweite Slot frei bleibt"], []],
["Verschenktes Geld", [], ["X870E-Board für einen Sechskerner", "1.000 W für eine Mittelklassekarte", "64 GB RAM fürs Spielen, vorsichtshalber", "PCIe-5.0-SSD für später"]]
]} />

Den größten Sprung bringt später fast immer die Grafikkarte. Sie braucht nur Platz, Strom und eine ausreichend schnelle CPU. Welches Teil wann dran ist, steht unter [Aufrüsten statt neu kaufen](/bauen/optimieren/aufruesten/).

<Matrix title="Wie aufwendig ein Tausch ist" corner="Teil" cols={["Aufwand", "Zieht nach sich"]} rows={[
["SSD dazu", "5 Minuten", "nichts"],
["RAM", "5 Minuten", "nichts, wenn derselbe Typ"],
["Grafikkarte", "15 Minuten", "eventuell Netzteil"],
["CPU, gleicher Sockel", "30 Minuten", "BIOS-Update, eventuell Kühler"],
["Netzteil", "45 Minuten", "alle Kabel neu verlegen"],
["CPU, neuer Sockel", "halber Tag", "Board, oft RAM, Windows prüfen"]
]} />

<Myths items={[
["Mit dem teuersten Prozessor bin ich zukunftssicher", "falsch", "Die Spitze von heute ist in vier Jahren Mittelklasse. Das Geld ist in einer Plattform besser angelegt, auf der du später günstig tauschen kannst."],
["Lieber jetzt 64 GB, falls ich sie mal brauche", "teils", "RAM lässt sich nachrüsten. Sinnvoller sind zwei Riegel mit je 16 oder 32 GB und zwei freie Slots."],
["PCIe 5.0 überall macht das Board langlebig", "falsch", "Bis Grafikkarten und SSDs das im Alltag ausnutzen, ist das Board aus anderen Gründen veraltet."],
["Ein gutes Netzteil überlebt zwei Rechner", "stimmt", "Modelle mit zehn Jahren Garantie sind genau dafür gebaut. Hier lohnt sich die Reserve wirklich."]
]} />

Wie du den Tausch dann durchführst, zeigt [PC aufrüsten](/bauen/optimieren/aufruesten/).

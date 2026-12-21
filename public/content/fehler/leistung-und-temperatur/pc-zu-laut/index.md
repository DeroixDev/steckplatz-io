---
title: "PC ist zu laut"
published: 2026-12-20
description: "Geräuschquelle finden: Lüfter, Pumpe, Spulen."
updated: 2026-12-21
related:
  - /bauen/optimieren/luefterkurven/
  - /bauen/optimieren/reinigen-und-warten/
  - /bauen/optimieren/undervolting/
sources:
  - title: "Bayerisches Landesamt für Umwelt: Lärm, hören, messen und bewerten"
    url: "https://www.lfu.bayern.de/buerger/doc/uw_34_laerm_messen_bewerten.pdf"
  - title: "Corsair: Wie du eine Wasserkühlung richtig montierst"
    url: "https://www.corsair.com/explorer/diy-builder/cpu-coolers/how-should-you-mount-your-aio/"
---

Nimm das Seitenteil ab und halte die Lüfter nacheinander für einen Moment an, mit einem Finger in der Mitte, nie an den Blättern und nie bei der Grafikkarte unter Last. Wird es still, hast du die Quelle. Alternativ rollst du ein Blatt Papier zum Hörrohr und gehst damit die Teile ab. Erst wenn du weißt, was du hörst, lohnt es sich, etwas einzustellen.

<Decide question="Wie klingt es?" options={[
["Rauschen, wird unter Last lauter", "Lüfter, ganz normal", "Drehzahl senken und Wärme reduzieren, siehe unten.", "#luefter-zaehmen", "Lüfter zähmen"],
["Rauschen schon im Leerlauf", "Eine Einstellung", "Laut ohne Last ist fast immer eine zu steile Lüfterkurve oder ein Programm, das den Prozessor im Hintergrund beschäftigt.", "/bauen/optimieren/luefterkurven/", "Lüfterkurven einstellen"],
["Heult kurz auf und beruhigt sich", "Zu nervöse Regelung", "Hysterese und Verzögerung im BIOS setzen.", "/bauen/optimieren/luefterkurven/#hysterese-gegen-aufheulen", "Hysterese einstellen"],
["Rattern oder Schleifen", "Kabel im Lüfter oder Lager defekt", "Kabel wegbinden. Bleibt es, ist das Lager hinüber, und der Lüfter muss getauscht werden."],
["Brummen, das beim Anfassen aufhört", "Vibration", "Ein loses Blech, eine Festplatte oder ein schief sitzender Lüfter. Schrauben nachziehen, Gummipuffer nutzen."],
["Gluckern oder Surren", "Pumpe der Wasserkühlung", "Luft ist in die Pumpe geraten. Die Luft steigt nach oben, deshalb gehört der Radiator höher als die Pumpe: oben im Gehäuse, oder vorn mit den Schläuchen nach unten."],
["Hohes Fiepen, ändert sich mit den FPS", "Spulenfiepen", "Kommt meist aus Grafikkarte oder Netzteil.", "#spulenfiepen", "Spulenfiepen"]
]} />

## Lüfter zähmen {#luefter-zaehmen}

Die Dezibel-Skala täuscht: Zehn Dezibel mehr klingen etwa doppelt so laut. Kleine Änderungen an der Drehzahl machen deshalb viel aus. Von kostenlos zu teuer:

1. **Staub entfernen.** Freie Filter und Lamellen senken die nötige Drehzahl.
2. **Lüfterkurve anpassen.** Unten flach, mit Verzögerung, damit kurze Spitzen sie nicht hochjagen. Gehäuselüfter an die Temperatur der Grafikkarte koppeln statt an die des Prozessors, wenn dein Board das kann.
3. **FPS begrenzen und undervolten.** Weniger Wärme heißt weniger Luft. Das wirkt am stärksten, weil die Grafikkarte beim Spielen meist das lauteste Teil ist.
4. **PC umstellen.** Weg aus Ecken und Fächern, die den Schall verstärken.
5. **Lüfter tauschen.** Größere statt schnellere: Sie bewegen dieselbe Luft bei weniger Drehzahl.
6. **Kühler oder Gehäuse tauschen,** erst wenn der Rest ausgereizt ist. Sitzt noch der kleine Beipackkühler auf dem Prozessor, ist ein Turmkühler die wirksamste Einzelmaßnahme.

Alle Einzelheiten stehen unter [Lüfterkurven einstellen](/bauen/optimieren/luefterkurven/) und [Undervolting](/bauen/optimieren/undervolting/).

## Spulenfiepen {#spulenfiepen}

<GlossaryTooltip termKey="spulenfiepen">Spulenfiepen</GlossaryTooltip> entsteht, wenn Spulen auf der Platine im Rhythmus des Stroms schwingen. Es ist harmlos für die Technik und nervig für dich. Der Ton ändert sich mit der Bildrate.

- **FPS begrenzen,** am besten allgemein im Treiber knapp unter der Bildrate des Monitors. Bei mehreren hundert FPS im Menü fiept fast jede Karte.
- **Undervolting** verschiebt oder dämpft den Ton oft deutlich.
- **Anderes Netzteil oder andere Steckdose** als Test. Manchmal entsteht es erst im Zusammenspiel.

Als Garantiefall erkennen Hersteller es selten an. Stört es dich stark, nutze bei einem Onlinekauf die 14 Tage [Widerrufsrecht](/kaufen/preise-und-deals/garantie-und-widerruf/#widerruf-bei-onlinekauf).

<Example title="Leise im Spiel, laut im Menü">

Ein PC ist beim Spielen angenehm ruhig. Im Hauptmenü desselben Spiels dreht die Grafikkarte auf und beginnt zu fiepen.

Das Menü lief ohne Begrenzung mit über tausend Bildern pro Sekunde. Die Karte arbeitete unter Volllast, um ein fast stehendes Bild zu zeichnen. Ein allgemeines FPS-Limit im Treiber behob beides.

</Example>

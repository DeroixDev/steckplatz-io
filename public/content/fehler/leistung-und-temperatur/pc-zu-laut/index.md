---
title: "PC ist zu laut"
description: "Geräuschquelle finden: Lüfter, Pumpe, Spulen."
updated: 2026-12-21
related:
  - /bauen/optimieren/luefterkurven/
  - /bauen/optimieren/reinigen-und-warten/
  - /bauen/optimieren/undervolting/
sources:
  - title: "Bayerisches Landesamt für Umwelt: Lärm, hören, messen und bewerten"
    url: "https://www.lfu.bayern.de/buerger/doc/uw_34_laerm_messen_bewerten.pdf"
---

## Quelle finden {#quelle-finden}

<Facts items={[
["Erster Schritt", "Quelle orten", "Seitenteil ab, hinhören"],
["Günstigste Lösung", "Lüfterkurve", "kostet nichts"],
["Größter Hebel", "Weniger Abwärme", "FPS-Limit, Undervolting"],
["Dauer", "30 Minuten", "für die kostenlosen Schritte"]
]} />

Bevor du etwas einstellst, musst du wissen, was du hörst. Öffne die Seitenwand und halte Lüfter nacheinander **kurz in der Mitte** mit einem Finger an, nie an den Blättern und nie bei der Grafikkarte unter Last. Oder roll ein Blatt Papier zum Hörrohr.

<Decide question="Wie klingt es?" options={[
["Rauschen, wird unter Last lauter", "Lüfter, ganz normal", "Drehzahl senken und Wärme reduzieren.", "/bauen/optimieren/luefterkurven/", "Lüfterkurven einstellen"],
["Rattern oder Schleifen", "Kabel im Lüfter oder Lager defekt", "Kabel wegbinden. Bleibt es, ist das Lager hinüber und der Lüfter muss getauscht werden."],
["Brummen, das beim Anfassen aufhört", "Vibration", "Ein loses Blech, eine Festplatte oder ein schief sitzender Lüfter. Schrauben nachziehen, Gummipuffer nutzen."],
["Hohes Fiepen, ändert sich mit den FPS", "Spulenfiepen", "Kommt aus Grafikkarte oder Netzteil. Siehe unten."],
["Gluckern oder Surren", "Pumpe der AiO", "Luft im Kreislauf. Radiator so drehen, dass die Schläuche nicht am höchsten Punkt sitzen."],
["Heult kurz auf und beruhigt sich", "Zu nervöse Regelung", "Hysterese und Verzögerung im BIOS setzen.", "/bauen/optimieren/luefterkurven/#hysterese-gegen-aufheulen", "Hysterese einstellen"]
]} />

## Lüfter zähmen {#luefter-zaehmen}

Lautstärke wird in Dezibel gemessen, und die Skala täuscht: Zehn Dezibel mehr klingen etwa doppelt so laut.

<Bars title="Zur Einordnung" unit=" dB(A)" max={60} rows={[["Ruhiger Raum nachts", 25], ["Leiser PC im Leerlauf", 30], ["Guter PC beim Spielen", 36], ["Lauter PC beim Spielen", 45], ["Normales Gespräch", 55]]} note="Grobe Werte in einem Meter Abstand." />

<Flow title="Von kostenlos zu teuer" steps={[
["Staub entfernen", "Freie Filter und Lamellen senken die nötige Drehzahl."],
["Lüfterkurve anpassen", "Unten flach, träge reagieren lassen."],
["FPS begrenzen und undervolten", "Weniger Wärme heißt weniger Luft. Das wirkt am stärksten, weil die Grafikkarte meist am lautesten ist."],
["PC umstellen", "Unter den Tisch und weg von der Wand. Ecken verstärken Geräusche."],
["Lüfter tauschen", "Größere statt schnellere. Ein guter 140er kostet 15 bis 25 Euro."],
["Kühler oder Gehäuse tauschen", "Erst, wenn der Rest ausgereizt ist."]
]} />

Alle Einzelheiten zur Regelung stehen unter [Lüfterkurven einstellen](/bauen/optimieren/luefterkurven/), zur Wärme an der Quelle unter [Undervolting](/bauen/optimieren/undervolting/).

<Tabs title="Was bei welchem Bauteil hilft" tabs={[
["CPU-Kühler", ["Kurve flacher einstellen und Verzögerung einschalten", "Staub aus den Lamellen blasen", "Sitzt der kleine Beipackkühler drauf: ein Turmkühler ist die wirksamste Einzelmaßnahme", "Sparmodus des Prozessors im BIOS testen"]],
["Grafikkarte", ["FPS auf die Bildrate des Monitors begrenzen", "Leicht untervolten", "Eigene Lüfterkurve im Programm des Herstellers", "Für frische Luft von vorn oder unten sorgen"]],
["Gehäuselüfter", ["Drehzahl an die Temperatur der Grafikkarte koppeln statt an die CPU", "Lüfter mit drei Pins im BIOS auf Spannungsregelung stellen", "Kleine, schnelle Lüfter durch größere ersetzen", "Vibrierende Lüfter mit Gummistiften entkoppeln"]],
["Netzteil", ["Lüfter nach unten zu einem freien Lufteinlass ausrichten", "Staubfilter darunter reinigen", "Läuft es dauerhaft nahe der Volllast, ist es zu klein", "Rattern oder Schleifen: reklamieren, niemals öffnen"]],
["Festplatte", ["Klackern beim Zugriff ist normal", "Entkoppelt einbauen, mit Gummipuffern", "Daten auf eine SSD umziehen und die Platte nur noch fürs Archiv nutzen"]]
]} />

## Spulenfiepen {#spulenfiepen}

<GlossaryTooltip termKey="spulenfiepen">Spulenfiepen</GlossaryTooltip> entsteht, wenn Spulen auf der Platine im Rhythmus des Stroms schwingen. Es ist harmlos für die Technik und nervig für dich.

- **FPS begrenzen.** Bei 900 FPS im Menü fiept fast jede Karte.
- **Undervolting** verschiebt oder dämpft den Ton oft deutlich.
- **Anderes Netzteil oder andere Steckdose** als Test. Manchmal entsteht es erst im Zusammenspiel.
- **Ein paar Wochen abwarten.** Manche Karten werden leiser.

Als Garantiefall erkennen Hersteller es selten an. Stört es dich stark, nutze die 14 Tage [Widerrufsrecht](/kaufen/preise-und-deals/garantie-und-widerruf/#widerruf-bei-onlinekauf).

<Example title="Leise im Spiel, laut im Menü">

Ein PC ist beim Spielen angenehm ruhig, im Hauptmenü desselben Spiels dreht die Grafikkarte auf und beginnt zu fiepen.

Das Menü lief ohne Begrenzung mit über tausend Bildern pro Sekunde. Die Karte arbeitete unter Volllast, um ein Standbild zu zeichnen. Ein allgemeines FPS-Limit im Treiber knapp unter der Bildrate des Monitors behob beides.

</Example>

<Myths items={[
["Dämmmatten machen jeden PC leiser", "teils", "Sie schlucken hohe Töne. Stauen sie die Wärme, drehen die Lüfter schneller, und der PC wird unter Last lauter als vorher."],
["Mehr Lüfter bedeuten mehr Lärm", "falsch", "Drei langsame Lüfter sind leiser als einer, der rasen muss, um dieselbe Luft zu bewegen."],
["Eine Wasserkühlung ist lautlos", "falsch", "Sie hat ebenfalls Lüfter und zusätzlich eine Pumpe. Leise ist sie nur mit großem Radiator und guter Regelung."],
["Spulenfiepen ist ein Defekt", "falsch", "Es ist lästig, aber technisch harmlos, und nimmt mit der Zeit manchmal ab."]
]} />

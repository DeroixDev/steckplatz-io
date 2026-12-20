---
title: "Teile auspacken und prüfen"
description: "Vollständigkeit, Schäden und Seriennummern vor dem Einbau."
updated: 2026-12-20
related:
  - /kaufen/preise-und-deals/garantie-und-widerruf/
  - /bauen/vorbereitung/bauplan/
  - /fehler/reparatur/rma/
---

Zwanzig Minuten vor dem Bau sparen dir die Diskussion danach. Ein Transportschaden, den du beim Auspacken fotografierst, wird ersetzt. Einer, den du nach dem Einbau bemerkst, sieht aus wie dein Fehler.

<Facts items={[
["Dauer", "20 Minuten", "vor dem ersten Handgriff"],
["Wichtigster Blick", "In den CPU-Sockel", "mit Licht, ohne Berühren"],
["Frist", "14 Tage", "für den Widerruf beim Onlinekauf"],
["Aufheben", "Alle Kartons", "bis der PC stabil läuft"]
]} />

<Figure scene="pakete" alt="Gelieferte Pakete mit PC-Teilen" />

## Lieferung abgleichen {#lieferung-abgleichen}

Vergleich jede Modellnummer auf dem Karton mit deiner Bestellung, Zeichen für Zeichen. Verwechslungen passieren vor allem hier:

- RAM mit 5.600 statt 6.000 MT/s, oder einer statt zwei Riegeln
- Grafikkarte mit 8 statt 16 GB
- Mainboard mit und ohne WiFi
- SSD mit 1 statt 2 TB

<Checklist id="zubehoer" title="Liegt das Zubehör bei?" items={[
"Mainboard: Anschlussblende (oder fest montiert), M.2-Schrauben, WLAN-Antennen, SATA-Kabel",
"CPU-Kühler: Halterung für deinen Sockel, Paste, Lüfterklammern",
"Gehäuse: Tüte mit Schrauben und Abstandshaltern",
"Netzteil: alle modularen Kabel und das Netzkabel",
"Grafikkarte: Adapter und Stütze, falls angegeben",
"Siegel an CPU und SSD unbeschädigt"
]} />

## Sichtprüfung {#sichtpruefung}

<Flow title="Worauf du bei jedem Teil achtest" steps={[
["Sockel am Mainboard", "Abdeckung anheben, schräg hineinleuchten. Die Federn müssen ein gleichmäßiges Muster bilden. Danach Abdeckung wieder drauf."],
["Prozessor", "Kontakte sauber, keine Kerben an den Kanten."],
["Grafikkarte", "Lüfter drehen frei, Platine nicht verbogen, nichts klappert."],
["Netzteil", "Beim vorsichtigen Kippen darf nichts rasseln."],
["Gehäuse", "Glas ohne Sprünge, Rahmen nicht verzogen."]
]} />

Verbogene Federn im Sockel sind ein Reklamationsgrund, aber nur, wenn du sie **vor** dem Einsetzen der CPU fotografierst. Mehr dazu unter [Verbogene Pins](/fehler/reparatur/verbogene-pins/).

<Causes title="Was bei Lieferungen tatsächlich vorkommt" items={[
["Falsche Variante geliefert", "manchmal", "Die Modellnummer weicht in einem Zeichen ab: anderer Takt, andere Kapazität, Version ohne WLAN.", "Nicht einbauen. Sofort beim Händler melden und umtauschen."],
["Zubehör fehlt", "manchmal", "Kein Montagesatz für deinen Sockel, keine Schrauben, kein Stromkabel.", "Händler oder Hersteller schicken Kleinteile meist kostenlos nach."],
["Ware war schon geöffnet", "manchmal", "Siegel durchtrennt, Folien fehlen, Fingerabdrücke.", "Besonders gründlich prüfen. Bei Kontakten im Sockel im Zweifel zurückgeben."],
["Transportschaden", "selten", "Eingedrückter Karton, gesprungenes Glas, verbogenes Blech.", "Fotos von Karton und Schaden machen, bevor du weiter auspackst."],
["Verbogene Kontakte im Sockel", "selten", "Im schrägen Licht tanzt ein Kontakt aus der Reihe.", "Foto machen und reklamieren, solange noch keine CPU eingesetzt war."]
]} />

## Belege und Seriennummern sichern {#belege-und-seriennummern-sichern}

1. Alle Rechnungen als PDF in einen Ordner legen.
2. Aufkleber mit Seriennummern fotografieren. Später sind sie verdeckt.
3. Kartons von Grafikkarte, Mainboard und Netzteil aufheben, mindestens bis zum Ende der [Widerrufsfrist](/kaufen/preise-und-deals/garantie-und-widerruf/#widerruf-bei-onlinekauf).
4. Bei der Grafikkarte und beim Netzteil nachsehen, ob der Hersteller für volle Garantie eine Registrierung verlangt. Manche setzen dafür eine Frist von wenigen Wochen.

Fehlt etwas oder ist etwas beschädigt, melde es sofort und baue das Teil nicht ein.

<Rule text="Fotografier alles, was dir komisch vorkommt, bevor du es anfasst. Ein Foto mit Datum beendet jede Diskussion." />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Darf ich die Teile auspacken und trotzdem zurückschicken?", "Ja. Beim Onlinekauf darfst du Ware so prüfen, wie es im Laden möglich wäre. Pack sorgfältig aus und heb alles auf."],
["Soll ich die Schutzkappe vom Sockel abnehmen?", "Nur zum Hineinsehen, wenn sie sich leicht lösen lässt. Bei vielen Boards springt sie beim Schließen des Sockels von selbst ab. Heb sie für eine spätere Reklamation auf."],
["Wie lange soll ich die Kartons aufbewahren?", "Mindestens bis der Stabilitätstest durch ist. Den Karton des Mainboards und der Grafikkarte am besten für die ganze Garantiezeit."]
]} />

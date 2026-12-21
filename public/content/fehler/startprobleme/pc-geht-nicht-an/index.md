---
title: "PC geht nicht an"
published: 2026-12-19
description: "Keine LED, kein Lüfter, kein Geräusch."
updated: 2026-12-21
related:
  - /fehler/startprobleme/kein-bild/
  - /bauen/zusammenbau/frontpanel-anschliessen/
  - /fehler/diagnose/minimalsystem/
sources:
  - title: "ASUS: Fehlersuche bei kein Strom, kein Start, kein Bild"
    url: "https://www.asus.com/us/support/FAQ/1042632/"
---

Bevor du den Einschalter noch einmal drückst, schau ins Gehäuse. Viele Mainboards haben eine kleine LED, die leuchtet, sobald das Netzteil eingeschaltet ist, auch wenn der PC selbst aus ist. Ob sie leuchtet, teilt die Suche in zwei Hälften: Strom, der nicht ankommt, oder ein Startsignal, das fehlt. Lies im Handbuch nach, ob dein Board so eine LED hat. Wenn nicht, beginnst du beim Strom.

## Nichts leuchtet: Der Strom kommt nicht an {#strom-bis-zum-netzteil}

Dann endet die Suche meist vor dem Mainboard. Geh den Weg von der Wand nach innen ab:

1. **Steckdose.** Steck eine Lampe in genau die Dose, an der der PC hängt. Eine Steckdosenleiste mit eigenem Schalter hinter dem Tisch ist ein Klassiker, besonders nach einem Umzug.
2. **Netzkabel.** Es rutscht gern ein Stück aus dem Netzteil. Fest eindrücken, oder ein anderes Kabel probieren. Viele Monitore nutzen dasselbe.
3. **Schalter am Netzteil.** Er muss auf I stehen, nicht auf 0.
4. **Ging der PC mitten im Betrieb aus und nicht wieder an?** Zieh das Netzkabel für eine Minute. Manche Schutzschaltungen bleiben ausgelöst, bis das Netzteil ganz stromlos war.

### Stecker am Board {#stecker-am-board}

Schalt das Netzteil aus und zieh das Netzkabel. Nimm dann den breiten 24-Pin-Stecker und den Stecker für den Prozessor oben links ab und steck beide neu ein, bis sie hörbar einrasten. Hat das Board oben zwei Buchsen für den Prozessor, empfiehlt ASUS, beide zu belegen. Bei modularen Netzteilen prüfst du auch das andere Ende des Kabels.

### Netzteil prüfen {#netzteil-pruefen}

Bleibt nach all dem alles dunkel, ist das Netzteil verdächtig. Am sichersten testest du mit einem zweiten, passenden Netzteil und dessen eigenen Kabeln. Manche Netzteile bringen einen Prüfstecker oder eine Testtaste mit. Dreht ihr Lüfter dann an, liefert es zumindest Spannung. Ob sie unter Last stabil bleibt, zeigt so ein Test nicht.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Netzteil nie öffnen</AlertTitle>

Die Kondensatoren halten auch ohne Netzkabel eine gefährliche Spannung. Ein defektes Netzteil wird getauscht, nicht repariert. Hat es geknallt oder riecht es verbrannt: Netzkabel ziehen, nicht wieder einschalten, Netzteil reklamieren und die übrigen Teile danach einzeln prüfen.

</AlertContent>
</Alert>

## Das Board leuchtet: Das Startsignal fehlt {#taster-und-frontpanel}

Dann liegt Bereitschaftsstrom an, und das Netzteil ist wahrscheinlich in Ordnung. Der Einschalter am Gehäuse verbindet nur kurz zwei Pins auf dem Board. Ob er das tut, prüfst du ohne Werkzeug außer einem Schraubendreher:

1. Zieh den Stecker PWR_SW vom Frontpanel-Anschluss des Boards. Die Position steht im Handbuch.
2. Berühr mit der Spitze des Schraubendrehers die beiden freien Pins für eine halbe Sekunde gleichzeitig.
3. Startet der PC jetzt, ist der Taster oder sein Kabel das Problem. Startet er nicht, sitzt der Fehler auf dem Board oder an seinen Stromsteckern.

<Figure step="frontpanel" caption="Punkt 1 ist der Einschalter. Die Belegung deines Boards steht im Handbuch." />

Ist der Taster defekt, kannst du übergangsweise den Stecker des Reset-Tasters auf die Pins des Einschalters setzen und mit ihm starten. Nach einem Umbau lohnt der Blick, ob der Stecker wirklich auf den Pins sitzt, die das Handbuch nennt. Wie die Leiste belegt ist, zeigt [Frontpanel anschließen](/bauen/zusammenbau/frontpanel-anschliessen/).

## Lüfter zucken kurz und stehen wieder {#kurzschluss-suchen}

Ein kurzes Anlaufen und sofortiges Abschalten ist ein Zeichen dafür, dass das Netzteil zum Schutz abschaltet. Es findet einen Kurzschluss oder eine Überlast. Was dahintersteckt, hängt davon ab, ob der PC gerade erst gebaut wurde.

**Neu gebaut oder gerade umgebaut.** Meist berührt etwas das Board, das es nicht berühren sollte:

- eine lose Schraube hinter oder auf dem Board,
- ein Abstandshalter an einer Stelle, an der das Board kein Loch hat,
- ein eingeklemmtes Kabel oder ein verbogener Pin im USB-Anschluss der Front,
- ein Stromstecker, der nicht ganz sitzt.

Bau das Board aus und teste es [auf dem Karton](/bauen/zusammenbau/test-ausserhalb/), nur mit Prozessor, Kühler, einem Speicherriegel und Netzteil. Läuft es dort, steckt der Fehler im Gehäuse.

**Er lief lange problemlos.** Dann ist oft das Netzteil am Ende, oder ein Teil zieht es mit in den Kurzschluss. Zieh alle Laufwerke, USB-Geräte und die Grafikkarte ab und versuch es erneut. Startet er so, schließt du die Teile einzeln wieder an, bis er wieder zuckt. Zuckt er auch ohne alles, teste ein anderes Netzteil.

Bleibt auch das ergebnislos, hilft das [Minimalsystem](/fehler/diagnose/minimalsystem/) mit Kreuztest weiter.

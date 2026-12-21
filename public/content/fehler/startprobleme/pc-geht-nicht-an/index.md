---
title: "PC geht nicht an"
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

Kein Lüfter, kein Licht, kein Geräusch. Das klingt nach Totalschaden, ist aber oft der einfachste Fall: Irgendwo auf dem Weg von der Steckdose zum Board fehlt der Strom. Geh diesen Weg der Reihe nach ab.

<Facts items={[
["Meistens", "Strom oder Taster", "kein Totalschaden"],
["Erste Prüfung", "Schalter am Netzteil", "und die Steckdosenleiste"],
["Hinweis", "Leuchtet am Board etwas?", "dann kommt Strom an"],
["Dauer", "15 Minuten", "vom Einfachen zum Aufwendigen"]
]} />

## Strom bis zum Netzteil {#strom-bis-zum-netzteil}

1. Steht der Schalter am Netzteil auf I?
2. Sitzt das Netzkabel fest? Es rutscht gern ein Stück heraus.
3. Funktioniert die Steckdose? Probier eine Lampe und umgeh die Steckdosenleiste.
4. Hast du ein zweites Kabel? Viele Monitore nutzen das gleiche.

Leuchtet am Board irgendetwas, kommt der Standby-Strom an. Dann liegt es eher am Taster als am Netzteil.

<Causes items={[
["Schalter am Netzteil oder an der Leiste aus", "oft", "Nichts leuchtet, auch nicht auf dem Board.", "Beide Schalter prüfen, andere Steckdose testen."],
["Stecker des Einschalters sitzt falsch", "oft", "Das Board leuchtet, der Taster am Gehäuse bewirkt nichts.", "Pins mit dem Schraubendreher überbrücken, Stecker neu setzen."],
["Stromstecker am Board nicht eingerastet", "manchmal", "Lüfter zucken kurz oder gar nicht.", "Breiten Stecker und CPU-Stecker lösen und neu eindrücken."],
["Kurzschluss im Gehäuse", "manchmal", "Lüfter zucken und stoppen sofort. Außerhalb des Gehäuses läuft das Board.", "Lose Schraube, überzähligen Abstandshalter oder eingeklemmtes Kabel suchen."],
["Netzteil defekt", "selten", "Auch mit überbrückten Pins und als Minimalsystem keine Reaktion.", "Mit einem zweiten Netzteil testen, reklamieren."]
]} />

## Taster und Frontpanel {#taster-und-frontpanel}

Der Einschalter verbindet nur kurz zwei Pins. So findest du heraus, ob er schuld ist:

1. Zieh den Stecker PWR_SW vom Board.
2. Berühr mit einem Schraubendreher die beiden freien Pins für eine halbe Sekunde.
3. Startet der PC, ist der Taster oder sein Kabel das Problem.

<Figure step="frontpanel" caption="Punkt 1 ist der Einschalter. Die Belegung deines Boards steht im Handbuch." />

Als Übergang kannst du den Stecker des Reset-Tasters auf die Pins des Einschalters setzen und damit starten.

## Stecker am Board {#stecker-am-board}

Schalt das Netzteil aus und zieh das Netzkabel. Nimm dann den 24-Pin- und den CPU-Stecker ab und steck beide neu ein, bis sie einrasten. Bei modularen Netzteilen prüfst du auch das andere Ende.

## Kurzschluss suchen {#kurzschluss-suchen}

Zucken die Lüfter kurz und bleiben dann stehen, schaltet das Netzteil vermutlich zum Schutz ab. Typische Ursachen:

- Eine lose Schraube hinter oder auf dem Board.
- Ein Abstandshalter an einer Stelle ohne Loch.
- Ein verbogener Pin in einem USB-Anschluss.
- Eine defekte Komponente.

Bau das Board aus und teste es [auf dem Karton](/bauen/zusammenbau/test-ausserhalb/). Läuft es dort, steckt der Fehler im Gehäuse.

## Netzteil prüfen {#netzteil-pruefen}

Bleibt alles tot, ist das Netzteil verdächtig. Am sichersten testest du mit einem zweiten, passenden Netzteil und dessen eigenen Kabeln. Ein einfacher Netzteiltester zeigt, ob Spannung anliegt, aber nicht, ob sie unter Last stabil bleibt.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Netzteil nie öffnen</AlertTitle>

Die Kondensatoren halten auch ohne Netzkabel eine gefährliche Spannung. Ein defektes Netzteil wird getauscht, nicht repariert.

</AlertContent>
</Alert>

<Example title="Die Steckdosenleiste mit Schalter">

Nach dem Umzug an einen neuen Schreibtisch bleibt ein PC tot. Das Netzteil wird verdächtigt und schon ein neues bestellt.

Der Rechner hing an einer Leiste mit eigenem Schalter, die hinter dem Tisch lag und ausgeschaltet war. Monitor und Lampe steckten an einer anderen Dose und liefen. Bevor du schraubst, steck etwas anderes in genau die Dose, an der der PC hängt.

</Example>

<Rule text="Vom Stecker in der Wand nach innen arbeiten: Dose, Leiste, Kabel, Netzteilschalter, Taster, Board. In dieser Reihenfolge." />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Kann ich das Netzteil allein testen?", "Viele Netzteile bringen dafür einen kleinen Prüfstecker oder eine Testtaste mit. Dreht der Lüfter dann an, liefert es zumindest Spannung. Ein vollständiger Test ist das nicht."],
["Der PC ging mitten im Betrieb aus und nicht wieder an.", "Zieh das Netzkabel für eine Minute. Manche Schutzschaltungen bleiben ausgelöst, bis das Netzteil ganz stromlos war."],
["Am Board leuchtet eine LED, sonst passiert nichts.", "Dann liegt Bereitschaftsstrom an. Der Verdacht verschiebt sich auf Taster, Frontpanel-Stecker und die Stromstecker am Board."],
["Es hat geknallt oder gerochen.", "Netzkabel ziehen und nicht wieder einschalten. Das Netzteil reklamieren und die übrigen Teile danach einzeln prüfen."]
]} />

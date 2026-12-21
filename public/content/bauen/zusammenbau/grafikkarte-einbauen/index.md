---
title: "Grafikkarte einbauen"
published: 2026-12-19
description: "Slotblenden, Einrasten und der sichere Sitz des Stromsteckers."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/grafikkarte/
  - /fehler/startprobleme/kein-bild/
  - /bauen/optimieren/undervolting/
sources:
  - title: "Corsair: ATX 3.0 und ATX 3.1 im Vergleich"
    url: "https://corsair.com/explorer/diy-builder/power-supply-units/atx-30-vs-atx-31-whats-the-difference"
  - title: "Corsair: Schadet es, ein 12V-2x6-Kabel zu biegen?"
    url: "https://www.corsair.com/explorer/diy-builder/power-supply-units/is-bending-a-12v-2x6-cable-bad/"
---

Durch den kleinen 12V-2x6-Stecker einer starken Grafikkarte dürfen bis zu 600 Watt fließen, verteilt auf sechs kleine Kontaktpaare. Sitzt der Stecker einen Millimeter zu locker, wird aus einem Kontakt eine Heizung. Die Karte einzusetzen ist leicht. Der Teil dieses Schritts, der Aufmerksamkeit verdient, ist das Stromkabel.

Schalt vorher das Netzteil aus und zieh das Netzkabel.

## Blenden entfernen {#blenden-entfernen}

Halt die Karte vor das Gehäuse und schau, auf welcher Höhe ihr Slotblech sitzt. Meist musst du zwei oder drei Blenden entfernen. Heb die Schrauben auf, die brauchst du gleich wieder.

Zieh danach alle Schutzkappen von der Karte: von den goldenen Kontakten, den Bildausgängen und die Folie vom Gehäuse der Karte.

## Einsetzen und verschrauben {#einsetzen-und-verschrauben}

<BuildStep id="grafikkarte-einbauen" />

Das Slotblech muss neben der Kante des Mainboards in den Spalt gleiten, nicht auf ihr aufsetzen. Sitzt die Karte richtig, verläuft sie parallel zum Board, und von den goldenen Kontakten ist nichts mehr zu sehen.

Große Karten wiegen weit über ein Kilo. Ziehst du die Schrauben am Slotblech fest, während du die Karte vorn leicht anhebst, hängt sie später weniger durch. Liegt eine Stütze bei, nutz sie, sie nimmt die Last vom Slot.

Für später: Beim Ausbauen drückst du zuerst die Raste am Slotende herunter und ziehst erst dann. Ist sie hinter der Karte verdeckt, hilft ein Holzstäbchen. Wer ohne Entriegeln zieht, kann den Slot abreißen.

## Stromstecker vollständig einstecken {#stromstecker-vollstaendig-einstecken}

<BuildStep id="grafikkarte-strom" />

Warum der Sitz beim <GlossaryTooltip termKey="12v-2x6">12V-2x6</GlossaryTooltip> so wichtig ist, zeigt eine kurze Rechnung: 600 Watt bei 12 Volt sind 50 Ampere, verteilt auf sechs Kontakte also gut 8 Ampere pro Kontakt. Haben einige davon schlechten Kontakt, müssen die übrigen ihren Anteil mittragen und werden heiß. Genau das passiert bei einem Stecker, der nicht ganz drin ist oder direkt hinter der Buchse seitlich weggebogen wird.

Seit ATX 3.1 sind die kleinen Signalkontakte im Stecker kürzer als die Stromkontakte. Rutscht der Stecker ein Stück heraus, verlieren sie zuerst den Kontakt, und die Karte kann abschalten. Das ist eine Absicherung, keine Erlaubnis zur Nachlässigkeit.

<Flow title="Den Stecker richtig setzen" steps={[
["Gerade ansetzen und fest eindrücken", "Bis der Clip einrastet. Das Klicken ist manchmal kaum zu hören, also nicht darauf verlassen."],
["Von der Seite prüfen", "Zwischen Stecker und Buchse ist kein Spalt, auch nicht an einer Ecke."],
["Leicht am Stecker ziehen", "Er darf sich nicht bewegen."],
["Erst nach etwa drei Zentimetern biegen", "Corsair empfiehlt rund 30 mm gerades Kabel hinter dem Stecker. Drückt die Seitenwand auf das Kabel, hilft ein gewinkeltes Kabel des Netzteilherstellers."]
]} />

Bei klassischen 8-Pin-Steckern setzt du den 6er- und den 2er-Teil zusammen und steckst beide gemeinsam ein. Alle Buchsen der Karte müssen belegt sein, jede mit einem eigenen Kabel vom Netzteil. Rastet ein Stecker nicht ein, prüf die Aufschrift: CPU- und Grafikkartenstecker sehen ähnlich aus und passen mit Gewalt halb.

Den Adapter aus dem Karton der Karte brauchst du nur, wenn dein Netzteil kein eigenes 12V-2x6-Kabel mitbringt. Dann gehört jeder Arm des Adapters an ein eigenes Kabel vom Netzteil.

## Monitor anschließen {#monitor-anschliessen}

Das Bildkabel gehört ab jetzt an die Grafikkarte, nicht mehr ans Mainboard. Bleibt das Bild trotzdem schwarz, hilft [PC läuft, aber kein Bild](/fehler/startprobleme/kein-bild/).

<Checklist id="gpu-fertig" title="Fertig, wenn" items={[
"Die Karte steckt im obersten langen Slot",
"Der Riegel am Slotende ist eingerastet",
"Das Slotblech ist mit allen Schrauben befestigt",
"Jeder Stromanschluss der Karte hat sein eigenes Kabel",
"Alle Stromstecker sitzen bündig, ohne sichtbaren Spalt",
"Das Kabel läuft die ersten Zentimeter gerade",
"Eine Stütze trägt die Karte, falls sie durchhängt",
"Das Monitorkabel steckt an der Karte"
]} />

Eine senkrecht eingebaute Karte sieht gut aus, lohnt sich aber nur, wenn das Gehäuse dafür gebaut ist und genug Abstand zur Scheibe bleibt. Sitzen die Lüfter dicht am Glas, wird die Karte heißer.

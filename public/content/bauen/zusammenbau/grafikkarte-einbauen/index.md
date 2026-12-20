---
title: "Grafikkarte einbauen"
description: "Slotblenden, Einrasten und der sichere Sitz des Stromsteckers."
updated: 2026-12-19
related:
  - /grundlagen/komponenten/grafikkarte/
  - /fehler/startprobleme/kein-bild/
  - /bauen/optimieren/undervolting/
---

Die Grafikkarte kommt fast zum Schluss, weil sie viele Anschlüsse verdeckt. Schalt vorher das Netzteil aus und zieh das Netzkabel.

## Blenden entfernen {#blenden-entfernen}

Halt die Karte vor das Gehäuse und schau, auf welcher Höhe ihr Slotblech sitzt. Meist musst du zwei oder drei Blenden entfernen. Heb die Schrauben auf, die brauchst du gleich wieder.

Zieh danach alle Schutzkappen von der Karte: von den goldenen Kontakten, den Bildausgängen und die Folie vom Gehäuse der Karte.

## Einsetzen und verschrauben {#einsetzen-und-verschrauben}

<BuildStep id="grafikkarte-einbauen" />

Achte darauf, dass das Slotblech nicht auf der Kante des Mainboards aufsetzt, sondern daneben in den Spalt gleitet. Sitzt die Karte richtig, verläuft sie parallel zum Board und die goldenen Kontakte sind verschwunden.

Große Karten wiegen weit über ein Kilo. Ziehst du die Schrauben am Slotblech fest, während du die Karte vorne leicht anhebst, hängt sie später weniger durch. Liegt eine Stütze bei, nutz sie.

<Alert variant="info">
<AlertContent>
<AlertTitle>Später wieder ausbauen</AlertTitle>

Drück zuerst die Raste am Slot herunter und zieh erst dann. Ist sie verdeckt, hilft ein Holzstäbchen. Wer ohne Entriegeln zieht, kann den Slot abreißen.

</AlertContent>
</Alert>

## Stromstecker vollständig einstecken {#stromstecker-vollstaendig-einstecken}

<BuildStep id="grafikkarte-strom" />

Warum der Sitz beim <GlossaryTooltip termKey="12v-2x6">12V-2x6</GlossaryTooltip> so wichtig ist: Über sechs kleine Kontaktpaare fließen bei starken Karten mehrere Hundert Watt. Haben einige schlechten Kontakt, tragen die übrigen mehr Strom und werden heiß.

Geh deshalb so vor:

1. Stecker gerade ansetzen und fest eindrücken, bis der Clip einrastet. Das Klicken ist manchmal kaum zu hören.
2. Von der Seite prüfen: Zwischen Stecker und Buchse ist kein Spalt.
3. Leicht am Stecker ziehen. Er darf sich nicht bewegen.
4. Das Kabel auf den ersten 35 mm gerade lassen und erst danach biegen.

Drückt die Seitenwand auf das Kabel, ist zu wenig Platz. Dann hilft ein gewinkeltes Kabel des Netzteilherstellers.

Bei klassischen 8-Pin-Steckern setzt du den 6er- und den 2er-Teil zusammen und steckst beide gemeinsam ein. Alle Buchsen der Karte müssen belegt sein.

## Monitor anschließen {#monitor-anschliessen}

Das Bildkabel gehört ab jetzt an die Grafikkarte, nicht mehr ans Mainboard. Bleibt das Bild trotzdem schwarz, hilft [PC läuft, aber kein Bild](/fehler/startprobleme/kein-bild/).

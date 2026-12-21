---
title: "Monitor läuft nur mit 60 Hz"
description: "Kabel, Anschluss und Windows-Einstellung."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/monitor-kaufen/
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
  - /grundlagen/leistung/fps-und-frametimes/
sources:
  - title: "Microsoft: Bildwiederholfrequenz in Windows ändern"
    url: "https://support.microsoft.com/de-DE/Windows/hardware/display-graphics/change-the-refresh-rate-on-your-monitor-in-windows"
---

Ein neuer Monitor mit 165 Hz läuft nach dem Anschließen fast immer mit 60. Windows nimmt den sicheren Wert. Dreißig Sekunden, dann ist es erledigt.

<Facts items={[
["Häufigste Ursache", "Windows steht auf 60 Hz", "ab Werk"],
["Zweithäufigste", "Kabel oder Eingang", "schafft die Datenrate nicht"],
["Sicherste Verbindung", "DisplayPort", "mit dem beiliegenden Kabel"],
["Dauer", "2 Minuten", "wenn es nur die Einstellung ist"]
]} />

## Einstellung in Windows {#einstellung-in-windows}

<Flow steps={[
["Rechtsklick auf den Desktop, Anzeigeeinstellungen", "Bei mehreren Monitoren oben den richtigen auswählen."],
["Ganz unten: Erweiterte Anzeige", "Unter Windows 11 im selben Fenster."],
["Aktualisierungsrate wählen", "Den höchsten Wert nehmen und bestätigen."],
["Im Spiel nachsehen", "Manche Spiele haben eine eigene Einstellung oder stehen auf Fensterbetrieb."]
]} />

Prüf das Ergebnis auf testufo.com. Dort siehst du nebeneinander, wie 60 und 165 Hz aussehen.

<Decide question="Der hohe Wert fehlt in der Liste?" options={[
["Auch im Menü des Monitors nicht zu finden", "Monitor-Einstellung", "Viele Monitore haben einen Schalter für Übertaktung oder die DisplayPort-Version. Dort nachsehen."],
["Mit anderem Kabel da", "Altes Kabel war schuld", "Nimm das Kabel, das dem Monitor beilag, oder ein zertifiziertes."],
["Nur bis 120 oder 144 Hz", "Bandbreite reicht nicht", "Rechne unten nach, was dein Anschluss schafft."],
["Überhaupt nur 60 Hz", "Falscher Anschluss oder Treiber", "Steckt das Kabel an der Grafikkarte? Ist der richtige Grafiktreiber installiert?", "/bauen/erster-start/treiber-und-updates/", "Treiber und Updates"]
]} />

<Causes items={[
["In Windows ist die niedrige Bildrate gewählt", "oft", "Der hohe Wert steht in der Liste, ist aber nicht ausgewählt.", "Höchsten Wert einstellen."],
["Kabel schafft die Datenrate nicht", "oft", "Der hohe Wert fehlt in der Liste oder das Bild fällt kurz aus.", "Beiliegendes DisplayPort-Kabel oder ein zertifiziertes HDMI-Kabel nehmen."],
["Falscher Eingang am Monitor", "manchmal", "Einer der HDMI-Eingänge ist langsamer als der andere.", "Im Handbuch des Monitors nachsehen, welcher Eingang die volle Bildrate kann."],
["Einstellung im Menü des Monitors", "manchmal", "Die hohe Bildrate oder die neuere Anschlussversion muss am Monitor erst freigeschaltet werden.", "Im Bildschirmmenü nach Übertaktung, Bildrate oder Version des Anschlusses suchen."],
["Monitor hängt am Mainboard oder an einer Dockingstation", "selten", "Die Liste endet bei 60 oder 120 Hz.", "Direkt an die Grafikkarte anschließen."]
]} />

## Kabel und Standard {#kabel-und-standard}

<Calc kind="kabel" />

Die Versionsnummer auf der Verpackung hilft wenig. Achte auf diese Bezeichnungen:

| Du brauchst | Kabel | Aufdruck |
| --- | --- | --- |
| WQHD mit 144 bis 240 Hz | DisplayPort 1.4 | HBR3 oder DP8K |
| 4K mit 120 bis 144 Hz | HDMI 2.1 | Ultra High Speed |
| 4K mit 240 Hz | DisplayPort 2.1 | DP80 |

DisplayPort-Kabel sollten für hohe Bildraten höchstens zwei Meter lang sein. Wird das Bild zwischendurch kurz schwarz, ist das Kabel der erste Verdächtige.

## Adapter vermeiden {#adapter-vermeiden}

Von DisplayPort auf HDMI klappt es nur mit einem **aktiven** Adapter, und auch der ist oft bei 4K mit 60 Hz am Ende. In die andere Richtung, von HDMI an der Karte zu DisplayPort am Monitor, brauchst du ebenfalls ein aktives Gerät mit eigener Stromversorgung. Ein passendes Kabel ohne Adapter ist billiger und zuverlässiger.

Auch Dockingstationen, KVM-Umschalter und der Anschluss am Mainboard begrenzen die Bildrate. Teste immer einmal direkt mit einem Kabel an der [Grafikkarte](/grundlagen/kompatibilitaet/stecker-und-anschluesse/#externe-anschluesse).

<Alert variant="update">
<AlertContent>
<AlertTitle>Alles eingestellt, wirkt aber nicht flüssig?</AlertTitle>

165 Hz nützen nur, wenn der PC auch so viele Bilder liefert. Wie FPS und Bildrate zusammenspielen, zeigt [FPS und Frametimes](/grundlagen/leistung/fps-und-frametimes/).

</AlertContent>
</Alert>

<Myths items={[
["Das Spiel zeigt 165 FPS, also laufen 165 Hertz", "falsch", "Die FPS-Anzeige sagt, was die Grafikkarte rechnet. Was der Monitor anzeigt, bestimmt die Einstellung in Windows."],
["Ein teures Kabel bringt ein besseres Bild", "falsch", "Es bringt entweder die nötige Datenrate oder nicht. Entscheidend ist die Zertifizierung, nicht der Preis."],
["HDMI kann grundsätzlich weniger als DisplayPort", "teils", "Aktuelle Versionen beider Anschlüsse schaffen hohe Bildraten. An Monitoren ist der DisplayPort-Eingang aber oft der besser ausgestattete."],
["Zwei Monitore mit verschiedenen Bildraten vertragen sich nicht", "falsch", "Windows und aktuelle Treiber kommen damit zurecht. Jeder Monitor wird einzeln eingestellt."]
]} />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Wo stelle ich es im Spiel ein?", "In den Grafikeinstellungen unter Bildwiederholrate oder Anzeigemodus. Manche Spiele übernehmen im Vollbildmodus eine eigene, niedrigere Einstellung."],
["Der Bildschirm flackert mit variabler Bildrate.", "Das tritt vor allem bei stark schwankender Bildrate und in Ladebildschirmen auf. Ein FPS-Limit knapp unter der Bildrate des Monitors hilft meist."],
["Gilt das auch für Fernseher?", "Ja, und dort muss oft zusätzlich am Fernseher der Eingang für hohe Datenraten und der Spielemodus eingeschaltet werden."]
]} />

---
title: "Monitor läuft nur mit 60 Hz"
published: 2026-12-20
description: "Kabel, Anschluss und Windows-Einstellung."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/monitor-kaufen/
  - /grundlagen/kompatibilitaet/stecker-und-anschluesse/
  - /grundlagen/leistung/fps-und-frametimes/
sources:
  - title: "VESA: DisplayPort 2.1, Kabel DP40 und DP80"
    url: "https://www.displayport.org/pr/vesa-releases-displayport-2-1-specification/"
  - title: "Microsoft: Bildwiederholfrequenz in Windows ändern"
    url: "https://support.microsoft.com/de-DE/Windows/hardware/display-graphics/change-the-refresh-rate-on-your-monitor-in-windows"
---

Öffne die Anzeigeeinstellungen und sieh nach, welche Bildrate dort gewählt ist. Windows startet einen neuen Monitor oft mit dem sicheren Wert von 60 Hz, auch wenn er 165 kann. Steht der hohe Wert in der Liste, wählst du ihn aus, und nach dreißig Sekunden ist die Sache erledigt.

## Einstellung in Windows {#einstellung-in-windows}

<Path title="Bildrate einstellen" steps={["Rechtsklick auf den Desktop", "Anzeigeeinstellungen", "Erweiterte Anzeige", "Aktualisierungsrate"]} value="Höchsten Wert wählen" note="Bei mehreren Monitoren oben zuerst den richtigen auswählen." />

Die FPS-Anzeige im Spiel hilft hier übrigens nicht weiter. Sie zeigt, wie viele Bilder die Grafikkarte rechnet. Wie viele der Monitor davon zeigt, bestimmt allein diese Einstellung.

**Windows kann mehr, das Spiel bleibt bei 60?** Dann liegt die Grenze im Spiel oder im Treiber. Stell im Spiel die Bildwiederholrate und den Vollbildmodus ein, prüf eine eingebaute Bildratenbegrenzung und V-Sync, und sieh im Programm der Grafikkarte nach, ob dort eine Grenze für dieses Spiel gesetzt ist.

## Der hohe Wert fehlt in der Liste {#kabel-und-standard}

Dann kommt die Datenrate nicht durch, oder der Monitor bietet sie gar nicht an. Prüf in dieser Reihenfolge:

1. **Steckt das Kabel an der Grafikkarte?** Am Mainboard, an einer Dockingstation oder einem Umschalter endet die Liste oft früher.
2. **Ist es das richtige Kabel?** Nimm das, das dem Monitor beilag. Die Tabelle unten zeigt, worauf du bei einem neuen achtest.
3. **Ist es der richtige Eingang?** Bei manchen Monitoren ist einer der HDMI-Eingänge langsamer als der andere. Das Handbuch nennt, welcher die volle Bildrate kann.
4. **Muss der Monitor freigeschaltet werden?** Manche haben im Bildschirmmenü einen Schalter für Übertaktung oder für die Version des DisplayPort-Anschlusses.
5. **Ist der Grafiktreiber installiert?** Ohne den Treiber des Kartenherstellers fehlen manchmal die hohen Werte, siehe [Treiber und Updates](/bauen/erster-start/treiber-und-updates/).

<Calc kind="kabel" />

Die Versionsnummer auf der Verpackung hilft wenig. Achte auf diese Bezeichnungen:

| Du brauchst | Kabel | Aufdruck |
| --- | --- | --- |
| WQHD mit 144 bis 240 Hz | DisplayPort 1.4 | HBR3 oder DP8K |
| 4K mit 120 bis 144 Hz | HDMI 2.1 | Ultra High Speed |
| 4K mit 240 Hz | DisplayPort 2.1 | DP80 |

Für hohe Bildraten zählt ein zertifiziertes Kabel. Seit DisplayPort 2.1 hält ein DP40-Kabel laut VESA auch über zwei Meter sein volles Tempo, ein DP80-Kabel über einen Meter. Längere oder namenlose Kabel sind bei hohen Bildraten oft der Engpass. Wird das Bild zwischendurch kurz schwarz, ist das Kabel der erste Verdächtige.

## Adapter vermeiden {#adapter-vermeiden}

Von DisplayPort an der Karte zu HDMI am Monitor klappt es nur mit einem **aktiven** Adapter, und auch der ist oft bei 4K mit 60 Hz am Ende. In die andere Richtung brauchst du ebenfalls ein aktives Gerät mit eigener Stromversorgung. Ein passendes Kabel ohne Adapter ist billiger und zuverlässiger. Bei einem Fernseher muss zusätzlich am Fernseher selbst der Eingang für hohe Datenraten und meist der Spielemodus eingeschaltet sein.

Läuft der Monitor jetzt mit voller Bildrate, wirkt aber nicht flüssig, liefert der PC vermutlich nicht genug Bilder. Wie FPS und Bildrate zusammenspielen, zeigt [FPS und Frametimes](/grundlagen/leistung/fps-und-frametimes/).

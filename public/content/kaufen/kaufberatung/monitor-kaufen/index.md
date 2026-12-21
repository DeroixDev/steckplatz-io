---
title: "Monitor kaufen"
description: "Panel, Auflösung, Hertz und Sync passend zum PC."
updated: 2026-12-21
related:
  - /grundlagen/leistung/fps-und-frametimes/
  - /fehler/anschluesse-und-netzwerk/monitor-hertz/
  - /kaufen/planung/bedarf-klaeren/
sources:
  - title: "VESA: Anforderungen der DisplayHDR-Stufen"
    url: "https://displayhdr.org/?p=3181"
---

Der Monitor ist das Teil, das du acht Stunden am Tag ansiehst und das mehrere PCs überlebt. Trotzdem landet er oft am Ende der Liste. Setz ihn an den Anfang.

## Auflösung und Größe {#aufloesung-und-groesse}

<Calc kind="ppi" />

| Größe | Passt gut | Anmerkung |
| --- | --- | --- |
| 24 Zoll | Full HD | Günstig, schnell, gut für E-Sport |
| 27 Zoll | WQHD | Der beste Kompromiss für die meisten |
| 32 Zoll | 4K | Scharf, fordert die Grafikkarte |
| 34 Zoll, 21:9 | UWQHD | Viel Platz nebeneinander |

Full HD auf 27 Zoll wirkt grob, 4K auf 27 Zoll braucht Skalierung. Und die Auflösung entscheidet mit, welche [Grafikkarte](/kaufen/kaufberatung/grafikkarte-kaufen/) du brauchst.

## Paneltypen {#paneltypen}

| | IPS | VA | OLED |
| --- | --- | --- | --- |
| Kontrast | mittel, um 1.000:1 | hoch, um 3.000:1 | praktisch unendlich |
| Farben | sehr gut | gut | hervorragend |
| Tempo | schnell | in dunklen Szenen oft Schlieren | am schnellsten |
| Blickwinkel | sehr gut | mittel | sehr gut |
| Schwäche | Schwarz wirkt grau | Schlieren | Einbrennen möglich, Preis |

**IPS** ist der Allrounder. **VA** eignet sich für dunkle Räume und Filme. **OLED** hat das beste Bild, ist aber keine gute Wahl, wenn täglich viele Stunden dieselbe Taskleiste und Tabelle stehen. Bei OLED lohnt ein Blick in die Garantie: Ist Einbrennen abgedeckt?

## Nach Einsatz wählen {#nach-einsatz-waehlen}

<Tabs tabs={[
["Schnelle Shooter", ["Bildrate vor Auflösung: 240 Hz und mehr", "24 bis 27 Zoll, damit das ganze Bild im Blick bleibt", "Schnelles IPS oder OLED", "Full HD oder WQHD, damit die Grafikkarte die Bildrate schafft"]],
["Rollenspiele und Filme", ["Kontrast und Farben vor Bildrate", "27 bis 34 Zoll, gern im Breitformat", "OLED oder gutes VA", "120 bis 165 Hz reichen völlig"]],
["Text und Tabellen", ["Schärfe vor allem anderen", "27 Zoll mit WQHD oder 4K", "IPS wegen der sauberen Schrift", "Höhenverstellbarer Fuß ist wichtiger als jede Zahl"]],
["Foto und Video", ["Farbraum und gleichmäßige Ausleuchtung", "IPS mit Werkskalibrierung oder OLED", "4K ab 27 Zoll", "Angaben zur Abdeckung von sRGB und DCI-P3 prüfen"]]
]} />

## Bildrate und Sync {#bildrate-und-sync}

Von 60 auf 144 Hz ist der Unterschied sofort zu sehen, schon beim Bewegen der Maus. Danach wird er kleiner. 144 bis 180 Hz sind für die meisten der richtige Punkt.

**Adaptive Sync** gleicht den Monitor an die Grafikkarte an, sodass keine Risse im Bild entstehen. FreeSync und G-Sync Compatible arbeiten praktisch mit jeder aktuellen Karte. Ein teures Modul im Monitor brauchst du nicht.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Was im Datenblatt gern täuscht</AlertTitle>

"1 ms" wird unter unrealistischen Bedingungen gemessen. "HDR" bedeutet bei DisplayHDR 400 wenig, denn diese Stufe verlangt kein Local Dimming. Erst ab DisplayHDR 500 schreibt die Norm es vor. Beides klärt am Ende nur ein Test mit Messungen.

</AlertContent>
</Alert>

<Checklist id="monitor" title="Vor dem Kauf" items={["Pixeldichte zwischen 90 und 140 ppi", "Höhenverstellbarer Fuß oder VESA-Halterung", "DisplayPort vorhanden und Kabel liegt bei", "Adaptive Sync in einem breiten Bereich, zum Beispiel 48 bis 165 Hz", "Test mit gemessener Reaktionszeit gelesen", "Rückgabe bei Pixelfehlern geklärt"]} />

Vergiss nach dem Anschließen nicht, die Bildrate in Windows einzustellen. Sonst läuft auch der beste Monitor mit 60 Hz: [Monitor läuft nur mit 60 Hz](/fehler/anschluesse-und-netzwerk/monitor-hertz/).

<Example title="165 Hertz gekauft, 60 bekommen">

Ein neuer Monitor mit 165 Hz hängt am alten HDMI-Kabel aus der Schublade. In Windows lässt sich nur 60 Hz auswählen.

Das Kabel und der HDMI-Eingang des Monitors schafften bei WQHD nicht mehr. Mit dem beiliegenden DisplayPort-Kabel stand sofort die volle Bildrate zur Auswahl. Welche Verbindung was überträgt, rechnet der Rechner unter [Monitor zeigt nicht die volle Hertz-Zahl](/fehler/anschluesse-und-netzwerk/monitor-hertz/) aus.

</Example>

<Myths items={[
["1 ms Reaktionszeit auf dem Karton heißt schnell", "falsch", "Der Wert stammt aus der schärfsten Einstellung, die sichtbare Bildfehler erzeugt. Verlässlich sind nur gemessene Werte aus Tests."],
["HDR400 ist echtes HDR", "falsch", "Es bedeutet nur etwas mehr Helligkeit. Sichtbares HDR braucht OLED oder viele einzeln dimmbare Zonen."],
["Ein gebogener Bildschirm ist nur Mode", "teils", "Bei breiten Formaten ab 34 Zoll hilft die Krümmung wirklich, weil die Ränder sonst schräg zum Auge stehen. Bei 27 Zoll ist sie Geschmackssache."],
["OLED brennt nach kurzer Zeit ein", "teils", "Aktuelle Geräte schützen sich gut und haben mehrere Jahre Garantie. Wer täglich viele Stunden dieselbe starre Oberfläche zeigt, ist mit IPS trotzdem besser bedient."]
]} />

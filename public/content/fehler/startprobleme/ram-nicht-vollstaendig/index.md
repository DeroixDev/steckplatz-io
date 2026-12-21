---
title: "RAM wird nicht vollständig erkannt"
published: 2026-12-20
description: "Es fehlt die Hälfte oder der Takt stimmt nicht."
updated: 2026-12-21
related:
  - /bauen/zusammenbau/ram-einbauen/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /fehler/diagnose/debug-leds-und-pieptoene/
sources:
  - title: "AMD: Größe des UMA-Framebuffers für integrierte Grafik einstellen"
    url: "https://www.amd.com/en/resources/support-articles/faqs/PA-280.html"
---

Fehlt die Hälfte, sitzt fast immer ein Riegel nicht ganz im Slot. Bevor du schraubst, lies aber genau ab, was fehlt. Drei Fälle sehen ähnlich aus und haben ganz verschiedene Ursachen.

<Path title="Hier steht alles auf einen Blick" steps={["Strg + Umschalt + Esc", "Leistung", "Arbeitsspeicher"]} note="Oben rechts die Gesamtmenge. Unten Geschwindigkeit, belegte Steckplätze und die Zeile „Für Hardware reserviert“." />

## Die Hälfte fehlt {#sitz-und-slots}

Ein Riegel wird nicht erkannt. Er braucht beim Einsetzen mehr Druck, als man sich traut, und eine Seite bleibt gern einen Millimeter zu hoch stehen.

1. PC ausschalten, Netzteil auf 0.
2. Beide Riegel herausnehmen, Kontakte ansehen, Slots ausblasen.
3. Gerade einsetzen und an beiden Enden drücken, bis die Klammern zuschnappen. Viele Boards haben nur oben eine.
4. Belegt werden bei zwei Riegeln der zweite und vierte Slot von der CPU aus, außer das Handbuch sagt etwas anderes.

<Figure step="ram-einbauen" caption="Beide Riegel gehören in den zweiten und vierten Slot. Es muss auf jeder Seite klicken." />

Fehlt danach immer noch ein ganzer Speicherkanal, denk an den Kühler. Ist er einseitig zu fest angezogen, verlieren einzelne Kontakte im Sockel die Verbindung. Löse alle Schrauben und zieh sie gleichmäßig über Kreuz an.

### Riegel einzeln testen {#riegel-einzeln-testen}

Hilft das nicht, bringen vier Starts Klarheit. Slot A2 und B2 sind der zweite und vierte von der CPU aus.

| Test | Riegel | Slot |
| --- | --- | --- |
| 1 | A | A2 |
| 2 | B | A2 |
| 3 | A | B2 |
| 4 | B | B2 |

- **Ein Riegel fällt in beiden Slots aus:** Er ist defekt. Tausch das ganze Kit um, nicht den einzelnen Riegel.
- **Ein Slot fällt mit beiden Riegeln aus:** Board, Sockel oder CPU. Sieh im Sockel nach [verbogenen Pins](/fehler/reparatur/verbogene-pins/).
- **Einzeln geht alles, zusammen nicht:** Profil oder Verträglichkeit. BIOS aktualisieren, Profil testweise aus.

## Ein bis zwei Gigabyte fehlen {#was-hardwarereserviert-bedeutet}

Dann steht die Differenz in der Zeile „Für Hardware reserviert“. Wenige hundert Megabyte sind dort bei jedem PC normal, deshalb zeigt Windows etwa 31,9 statt 32 GB.

Hat dein Prozessor eine eigene Grafikeinheit, zweigt sie sich zusätzlich Arbeitsspeicher als Grafikspeicher ab. Ab Werk steht die Größe im BIOS auf Auto und richtet sich nach dem eingebauten Speicher. AMD empfiehlt ab 8 GB einen Wert von 1 oder 2 GB. Nutzt du nur die Grafikkarte, kannst du die Grafik des Prozessors im BIOS abschalten und bekommst den Speicher zurück.

Steht in der Zeile die Hälfte deines Speichers, erkennt das Board einen Riegel zwar, kann ihn aber nicht ansprechen. Dann gilt der Abschnitt oben.

## Die Menge stimmt, der Takt nicht {#takt-pruefen}

Steht im Task-Manager 4.800 statt 6.000, ist nichts kaputt. Ab Werk läuft jeder Speicher mit einem langsamen Standardwert. Die Geschwindigkeit auf der Packung gibt es erst mit dem Profil aus XMP oder EXPO: [Speicherprofil aktivieren](/bauen/erster-start/bios-grundeinstellungen/#speicherprofil-aktivieren).

Zwei Stolperfallen dabei. CPU-Z zeigt unter „Memory“ nur die Hälfte an, weil dort der Takt steht und nicht die Datenrate: 3.000 MHz sind DDR5-6000. Und ist das Profil eingeschaltet, der Wert aber trotzdem niedrig, hat das Board es nach einem Fehlstart vermutlich selbst wieder abgeschaltet. Das passiert vor allem mit vier Riegeln oder sehr schnellen Kits. Wo die Grenzen liegen, erklärt [RAM-Kompatibilität, XMP und EXPO](/grundlagen/kompatibilitaet/ram-kompatibilitaet/).

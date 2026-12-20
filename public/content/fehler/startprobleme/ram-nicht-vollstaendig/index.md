---
title: "RAM wird nicht vollständig erkannt"
description: "Es fehlt die Hälfte oder der Takt stimmt nicht."
updated: 2026-12-20
related:
  - /bauen/zusammenbau/ram-einbauen/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /fehler/diagnose/debug-leds-und-pieptoene/
---

Windows zeigt 16 statt 32 GB, oder der RAM läuft mit 4.800 statt 6.000. Das sind zwei verschiedene Fälle, und der zweite ist meist gar kein Fehler.

<Decide question="Was genau stimmt nicht?" options={[
["Die Hälfte fehlt", "Ein Riegel wird nicht erkannt", "Sitz prüfen, dann jeden Riegel einzeln testen. Alles dazu steht unten."],
["Ein paar GB sind 'für Hardware reserviert'", "Meist normal", "Eine Grafikeinheit in der CPU zweigt sich Speicher ab. Je nach Einstellung 0,5 bis 4 GB, regelbar im BIOS."],
["Menge stimmt, Takt ist zu niedrig", "Profil fehlt", "Ab Werk läuft jeder RAM mit dem langsamen Standard. XMP oder EXPO einschalten.", "/bauen/erster-start/bios-grundeinstellungen/#speicherprofil-aktivieren", "Speicherprofil aktivieren"]
]} />

## Sitz und Slots {#sitz-und-slots}

RAM ist das Teil, das am häufigsten nicht ganz drinsteckt. Es braucht mehr Druck, als man sich traut.

<Figure step="ram-einbauen" caption="Beide Riegel gehören in den zweiten und vierten Slot. Es muss auf jeder Seite klicken." />

1. PC ausschalten, Netzteil auf 0.
2. Riegel herausnehmen, Kontakte ansehen, bei Schmutz mit Isopropanol abwischen.
3. Slot mit Druckluft ausblasen.
4. Gerade einsetzen und an beiden Enden drücken, bis die Klammern zuschnappen. Viele Boards haben nur oben eine.

Auch der **CPU-Kühler** kann schuld sein. Ist er einseitig zu fest angezogen, verlieren einzelne Kontakte im Sockel die Verbindung, und ein Speicherkanal verschwindet. Löse alle Schrauben und zieh sie gleichmäßig über Kreuz an.

## Riegel einzeln testen {#riegel-einzeln-testen}

Vier Starts bringen Klarheit. Nimm immer den zweiten Slot von der CPU aus (A2).

| Test | Riegel | Slot | Ergebnis |
| --- | --- | --- | --- |
| 1 | A | A2 | startet? |
| 2 | B | A2 | startet? |
| 3 | A | B2 | startet? |
| 4 | B | B2 | startet? |

- **Riegel B fällt in beiden Slots aus:** Riegel defekt. Kit umtauschen, immer beide zusammen.
- **Slot B2 fällt mit beiden Riegeln aus:** Board, Sockelkontakte oder CPU. Sockel auf [verbogene Pins](/fehler/reparatur/verbogene-pins/) prüfen.
- **Einzeln geht alles, zusammen nicht:** Profil oder Verträglichkeit. BIOS aktualisieren.

## Takt prüfen {#takt-pruefen}

Im Task-Manager unter Leistung, Arbeitsspeicher steht die Geschwindigkeit. CPU-Z zeigt unter "Memory" die Hälfte davon an, weil dort der Takt steht und nicht die Datenrate. 3.000 MHz sind also DDR5-6000.

Stimmt der Wert nicht, obwohl das Profil an ist, hat das Board es vermutlich nach einem Fehlstart abgeschaltet. Das passiert mit vier Riegeln oder sehr schnellen Kits. Wo die Grenzen liegen, erklärt [RAM-Kompatibilität, XMP und EXPO](/grundlagen/kompatibilitaet/ram-kompatibilitaet/).

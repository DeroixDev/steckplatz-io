---
title: "RAM wird nicht vollständig erkannt"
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

Windows zeigt 16 statt 32 GB, oder der RAM läuft mit 4.800 statt 6.000. Das sind zwei verschiedene Fälle, und der zweite ist meist gar kein Fehler.

<Facts items={[
["Häufigste Ursache", "Riegel sitzt nicht", "eine Seite nicht eingerastet"],
["Nachsehen", "Task-Manager", "Leistung, Arbeitsspeicher"],
["Dauer", "15 Minuten", "mit Einzeltest"],
["Kosten", "Keine", "bis auf einen defekten Riegel"]
]} />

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

<Causes items={[
["Riegel nicht ganz eingerastet", "oft", "Ein Riegel fehlt in der Anzeige. Eine Seite steht einen Millimeter höher.", "Herausnehmen und mit Nachdruck einsetzen, bis beide Seiten klicken."],
["Falsche Slots belegt", "oft", "Der volle Speicher wird angezeigt, im Task-Manager steht aber nur ein belegter Kanal, oder das Profil läuft nicht.", "Zweiten und vierten Slot von der CPU aus nehmen."],
["Profil nicht aktiviert", "oft", "Die Menge stimmt, die Geschwindigkeit steht auf dem Grundwert.", "XMP oder EXPO im BIOS einschalten."],
["Speicher für die Prozessorgrafik reserviert", "manchmal", "Es fehlen genau 0,5 bis 2 GB, der Rest ist da.", "Normal. Im BIOS lässt sich die Menge für die integrierte Grafik verkleinern."],
["Verbogener Kontakt im Sockel", "selten", "Ein ganzer Kanal fehlt, egal welcher Riegel in den Slots steckt.", "CPU herausnehmen und den Sockel prüfen."]
]} />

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

## Was „Hardwarereserviert“ bedeutet {#was-hardwarereserviert-bedeutet}

Im Task-Manager steht unten rechts eine Zeile, die oft übersehen wird. Sie zeigt, wie viel Speicher Windows nicht nutzen darf.

<Path title="Dort steht es" steps={["Strg + Umschalt + Esc", "Leistung", "Arbeitsspeicher", "Hardwarereserviert"]} note="Daneben stehen Geschwindigkeit, Zahl der belegten Steckplätze und Bauform." />

Wenige hundert Megabyte sind normal. Hat dein Prozessor eine Grafikeinheit, kommen je nach Einstellung bis zu zwei Gigabyte dazu, die als ihr Grafikspeicher dienen. Steht dort die Hälfte deines Speichers, erkennt das Board einen Riegel zwar, kann ihn aber nicht ansprechen. Dann beginnt die Suche beim Sitz der Riegel.

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Windows zeigt 31,9 statt 32 GB. Fehlt etwas?", "Nein. Der kleine Rest ist für Hardware reserviert. Das ist bei jedem PC so."],
["Der Riegel funktioniert nur in einem bestimmten Slot.", "Dann ist der andere Slot verdächtig, oder ein Kontakt im Sockel. Sieh dir den Slot mit einer Lampe an, manchmal steckt Staub oder ein Fremdkörper darin."],
["Kann ich mit einem Riegel weiterarbeiten, bis Ersatz da ist?", "Ja. Der PC läuft, nur langsamer. Schick aber immer das komplette Kit ein, nicht den einzelnen Riegel."]
]} />

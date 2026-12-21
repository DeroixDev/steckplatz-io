---
title: "Abstürze unter Last"
description: "Der PC geht beim Spielen oder Rendern aus."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/netzteil-kaufen/
  - /fehler/leistung-und-temperatur/pc-zu-heiss/
  - /bauen/erster-start/stabilitaetstest/
sources:
  - title: "Microsoft: Fehlerprüfung 0x124 WHEA_UNCORRECTABLE_ERROR"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0x124---whea-uncorrectable-error"
---

Am Desktop läuft alles, beim Spielen geht der PC aus. Unter Last steigen genau zwei Dinge: Temperatur und Stromverbrauch. Eins von beiden ist fast immer schuld.

<Facts items={[
["Zwei Verdächtige", "Hitze oder Strom", "selten etwas anderes"],
["Hitze", "Wird vorher laut", "und langsamer"],
["Strom", "Schlagartig aus", "ohne Vorwarnung"],
["Beweis", "Leihnetzteil", "oder gezielter Lasttest"]
]} />

## Temperatur oder Strom? {#temperatur-oder-strom}

<Decide question="Wie geht er aus?" options={[
["Sofort schwarz und aus, als hätte jemand den Stecker gezogen", "Strom", "Das Netzteil hat seine Schutzschaltung ausgelöst. Manchmal startet der PC erst wieder, wenn du den Schalter kurz aus- und einschaltest."],
["Erst langsamer, Lüfter laut, dann aus", "Temperatur", "CPU oder Grafikkarte haben gedrosselt und am Ende abgeschaltet.", "/fehler/leistung-und-temperatur/pc-zu-heiss/", "PC wird zu heiß"],
["Bild schwarz, Lüfter der Karte auf voller Drehzahl, Ton läuft", "Grafikkarte", "Verbindung zur Karte verloren: Stromstecker, Treiber oder defekte Karte."],
["Bluescreen", "Meist RAM, CPU oder Treiber", "Der Stoppcode führt weiter.", "/fehler/abstuerze/bluescreen/", "Bluescreen verstehen"],
["Nur das Spiel schließt sich", "Software", "Windows läuft weiter, also ist die Hardware eher unschuldig.", "/fehler/abstuerze/spiele-stuerzen-ab/", "Spiele stürzen ab"]
]} />

<Matrix title="So unterscheiden sie sich" corner="Beobachtung" cols={["Hitze", "Strom"]} rows={[
["Lüfter drehen vorher voll auf", "ja", "nein"],
["FPS sinken, bevor es passiert", "ja", "nein"],
["Zeit bis zum Absturz", "nach Minuten", "oft sofort bei Lastwechsel"],
["PC lässt sich sofort wieder einschalten", "teils", "teils"],
["Passiert auch mit FPS-Limit", "teils", "nein"],
["Passiert mit offenem Seitenteil", "nein", "ja"]
]} note="Kein einzelnes Zeichen ist ein Beweis. Zwei oder drei zusammen zeigen die Richtung." />

## Netzteil und Lastspitzen {#netzteil-und-lastspitzen}

Ein Netzteil kann im Durchschnitt völlig reichen und trotzdem abschalten. Moderne Grafikkarten springen für Millisekunden weit über ihren Normalverbrauch:

<Diagram name="lastspitzen" />

Prüf in dieser Reihenfolge, alles davon ist kostenlos:

1. **Stecker an der Grafikkarte.** Ganz eingesteckt, kein Spalt? Bei Verfärbung oder Geruch sofort aufhören.
2. **Ein Kabel pro Buchse.** Braucht die Karte zwei 8-Pin-Stecker, nimm zwei getrennte Kabel vom Netzteil statt eines mit Doppelende.
3. **Steckdose.** Direkt in die Wand, ohne Mehrfachleiste.
4. **Leistungslimit auf 70 Prozent.** Läuft es dann stabil, ist der Strom das Problem oder die Karte angeschlagen.

<Alert variant="error">
<AlertContent>
<AlertTitle>Geschmolzener Stecker</AlertTitle>

Riecht es verbrannt oder ist der Stecker braun, schalte den PC aus und benutze weder Kabel noch Karte weiter. Mach Fotos und reklamiere beides.

</AlertContent>
</Alert>

<Example title="Das Kabel mit den zwei Köpfen">

Eine neue Grafikkarte braucht zwei Stromstecker. Angeschlossen wird sie mit einem einzigen Kabel vom Netzteil, an dessen Ende zwei Stecker hängen. Beim Laden neuer Spielszenen geht der PC aus.

Beide Anschlüsse der Karte hingen an einer einzigen Leitung, die damit überlastet war. Mit zwei getrennten Kabeln vom Netzteil lief der Rechner stabil. Als Regel gilt: ein eigenes Kabel je Anschluss an der Karte.

</Example>

## Gezielt Last erzeugen {#gezielt-last-erzeugen}

<Flow title="So trennst du die Verdächtigen" steps={[
["Nur CPU belasten", "Cinebench, 10 Minuten. Absturz: CPU, Kühlung, RAM oder Board."],
["Nur Grafikkarte belasten", "3DMark Steel Nomad in Schleife. Absturz: Karte, ihr Kabel oder Treiber."],
["Beides zusammen", "OCCT, Test 'Power'. Stürzt er nur hier ab, ist es sehr wahrscheinlich das Netzteil."],
["Mitschreiben lassen", "HWiNFO zeichnet auf. Die letzte Zeile zeigt Temperatur und Verbrauch kurz vor dem Ende."]
]} />

Der sicherste Beweis ist ein geliehenes Netzteil. Läuft der PC damit, hast du es. Wie viel Leistung du brauchst, rechnet [Netzteil](/grundlagen/komponenten/netzteil/) aus. Ist das alte noch jünger als zwei Jahre oder in Garantie, hilft [Defektes Teil reklamieren](/fehler/reparatur/rma/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Der PC geht aus und startet von selbst neu. Was sagt mir das?", "Meist eine Schutzabschaltung des Netzteils oder ein schwerer Fehler von Prozessor oder Speicher. In der Ereignisanzeige nach WHEA-Einträgen suchen."],
["Kann eine Mehrfachsteckdose schuld sein?", "Ja. Billige oder überlastete Leisten und lange Verlängerungen führen zu Spannungseinbrüchen. Teste direkt an der Wandsteckdose."],
["Hilft ein FPS-Limit als Dauerlösung?", "Es senkt Last und Spitzen und kann ein knappes Netzteil entlasten. Geht der PC ohne Limit aus, ist die Versorgung aber zu knapp bemessen."],
["Wie alt darf ein Netzteil für eine neue Grafikkarte sein?", "Entscheidend sind Leistung, Stecker und Zustand. Bei Modellen über acht Jahren und starken Karten lohnt ein neues nach aktuellem Standard."]
]} />

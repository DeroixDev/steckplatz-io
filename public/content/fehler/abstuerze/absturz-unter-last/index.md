---
title: "Abstürze unter Last"
published: 2026-12-20
description: "Der PC geht beim Spielen oder Rendern aus."
updated: 2026-12-21
related:
  - /kaufen/kaufberatung/netzteil-kaufen/
  - /fehler/leistung-und-temperatur/pc-zu-heiss/
  - /bauen/erster-start/stabilitaetstest/
sources:
  - title: "Microsoft: Fehlerprüfung 0x124 WHEA_UNCORRECTABLE_ERROR"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0x124---whea-uncorrectable-error"
  - title: "Microsoft: Ereignis 41, Neustart ohne sauberes Herunterfahren"
    url: "https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/event-id-41-restart"
  - title: "Seasonic: Lastspitzen von Grafikkarten erklärt (September 2026)"
    url: "https://seasonic.com/insights/gpu-power-spikes-explained/"
---

Geht der PC beim Spielen schlagartig aus, ohne Bluescreen und ohne Vorwarnung, kommt meistens der Strom nicht hinterher. Wird er vorher laut und langsamer, ist es die Hitze. Unter Last steigen genau diese zwei Dinge, Leistungsaufnahme und Temperatur, und eins von beiden ist fast immer schuld. Die Frage ist nur, welches.

## Wie geht er aus? {#temperatur-oder-strom}

Das Wort „Absturz“ deckt sehr verschiedene Dinge ab. Bevor du nach Strom oder Hitze suchst, schließ die Fälle aus, die woanders hingehören.

<Decide question="Was passiert genau?" options={[
["Sofort schwarz und aus, als hätte jemand den Stecker gezogen", "Strom", "Das Netzteil hat abgeschaltet oder die Spannung ist eingebrochen. Manchmal startet der PC erst wieder, wenn du den Schalter am Netzteil kurz aus- und einschaltest.", "#netzteil-und-lastspitzen", "Weiter beim Strom"],
["Erst langsamer, Lüfter laut, dann aus", "Hitze", "Prozessor oder Grafikkarte haben gedrosselt und am Ende zum Schutz abgeschaltet.", "#hitze", "Weiter bei der Hitze"],
["Bild schwarz, Lüfter der Karte drehen voll, Ton läuft", "Grafikkarte", "Windows hat die Verbindung zur Karte verloren: Stromstecker, Treiber oder die Karte selbst.", "/fehler/abstuerze/grafikfehler/", "Grafikfehler und Artefakte"],
["Bluescreen", "Meist Speicher, Prozessor oder Treiber", "Der Stoppcode führt weiter.", "/fehler/abstuerze/bluescreen/", "Bluescreen verstehen"],
["Nur das Spiel schließt sich", "Eher Software", "Windows läuft weiter, also ist die Hardware eher unschuldig.", "/fehler/abstuerze/spiele-stuerzen-ab/", "Spiele stürzen ab"]
]} />

Ist er einfach aus, hilft ein Blick in die Ereignisanzeige nach dem Neustart. Dort steht ein Eintrag Kernel-Power 41: Windows wurde nicht sauber beendet. Mehr sagt er für sich nicht, er steht nach jedem Stromausfall genauso da. Interessant ist das Feld BugcheckCode in den Details. Steht dort 0, hat der PC vermutlich ohne Bluescreen den Strom verloren. Das spricht für das Netzteil oder die Versorgung davor. Steht dort eine andere Zahl, gab es einen Stoppcode. Er ist dezimal angegeben und muss für die Suche erst in eine Hexzahl umgerechnet werden, der Taschenrechner von Windows kann das in der Ansicht für Programmierer.

## Hitze oder Strom: die Zeichen {#zeichen}

<Matrix title="So unterscheiden sie sich" corner="Beobachtung" cols={["Hitze", "Strom"]} rows={[
["Lüfter drehen vorher voll auf", "ja", "nein"],
["FPS sinken, bevor es passiert", "ja", "nein"],
["Zeit bis zum Absturz", "nach Minuten", "oft sofort bei einem Lastwechsel"],
["Passiert auch mit FPS-Limit", "teils", "nein"],
["Passiert mit offenem Seitenteil", "nein", "ja"]
]} note="Kein einzelnes Zeichen ist ein Beweis. Zwei oder drei zusammen zeigen die Richtung." />

Am sichersten entscheidet eine Aufzeichnung. Lass HWiNFO im Sensormodus mitschreiben, das Symbol mit dem Plus legt eine Tabelle an. Nach dem Absturz zeigt die letzte Zeile, wie heiß die Teile waren und was sie verbraucht haben, kurz bevor es dunkel wurde.

## Strom: warum ein ausreichendes Netzteil trotzdem abschaltet {#netzteil-und-lastspitzen}

Ein Netzteil kann im Durchschnitt völlig reichen und trotzdem aussteigen. Grafikkarten ziehen nicht gleichmäßig Strom, sondern in Spitzen von Mikro- bis Millisekunden, etwa wenn eine aufwendige Szene beginnt oder der Takt hochspringt. Der Durchschnitt, den Programme anzeigen, ändert sich dabei kaum.

<Diagram name="lastspitzen" />

Netzteile nach ATX 3.0 und 3.1 müssen solche Spitzen abfangen: bei manchen Leistungsklassen das Doppelte ihrer Nennleistung für 100 Mikrosekunden, 160 Prozent für 10 Millisekunden. Schafft ein Netzteil eine Spitze nicht, bricht die Spannung kurz ein, und der PC wird instabil, startet neu oder geht aus. Mehr Watt auf dem Etikett garantieren diese Reserve nicht, Seasonic rät, sie getrennt von der Nennleistung zu bewerten. Das erklärt, warum ein PC, dessen Netzteil auf dem Papier reicht, ausgerechnet beim Szenenwechsel ausgeht.

Prüf in dieser Reihenfolge, alles davon ist kostenlos:

1. **Stecker an der Grafikkarte.** Ganz eingesteckt, ohne Spalt? Bei Verfärbung oder Geruch sofort aufhören.
2. **Ein Kabel pro Buchse.** Braucht die Karte zwei 8-Pin-Stecker, nimm zwei getrennte Kabel vom Netzteil statt eines mit zwei Enden.
3. **Steckdose.** Direkt in die Wand, ohne Mehrfachleiste und ohne lange Verlängerung. Billige oder überlastete Leisten lassen die Spannung einbrechen.
4. **Leistungslimit der Karte auf 70 Prozent.** Im Programm des Kartenherstellers oder in MSI Afterburner. Läuft es dann stabil, ist die Versorgung das Problem oder die Karte angeschlagen.

<Alert variant="error">
<AlertContent>
<AlertTitle>Geschmolzener Stecker</AlertTitle>

Riecht es verbrannt oder ist der Stecker braun verfärbt, schalte den PC aus und benutze weder Kabel noch Karte weiter. Mach Fotos und reklamiere beides.

</AlertContent>
</Alert>

<Example title="Das Kabel mit den zwei Köpfen">

Eine neue Grafikkarte braucht zwei Stromstecker. Angeschlossen ist sie mit einem einzigen Kabel vom Netzteil, an dessen Ende zwei Stecker hängen. Beim Laden neuer Spielszenen geht der PC aus.

Beide Anschlüsse der Karte hingen an einer einzigen Leitung, die damit überlastet war. Mit zwei getrennten Kabeln vom Netzteil lief der Rechner stabil.

</Example>

Ein FPS-Limit senkt Last und Spitzen und kann ein knappes Netzteil entlasten. Als Dauerlösung taugt es nur bedingt: Geht der PC ohne Limit aus, ist die Versorgung zu knapp, und das bleibt sie auch.

## Hitze: Abschalten als Schutz {#hitze}

Prozessoren und Grafikkarten schützen sich selbst. Wird es zu heiß, senken sie erst den Takt, und reicht das nicht, schalten sie ab, bevor sie Schaden nehmen. Das Problem ist dann die Kühlung, nicht der Absturz.

Die Aufzeichnung zeigt es deutlich: Die Temperatur klettert über Minuten, der Takt fällt, dann ist Schluss. Wie du die Kühlung wieder in Ordnung bringst, vom Staub über die Schutzfolie am Kühler bis zum Luftstrom im Gehäuse, steht unter [PC wird zu heiß](/fehler/leistung-und-temperatur/pc-zu-heiss/).

## Gezielt Last erzeugen {#gezielt-last-erzeugen}

Spiele belasten alles gleichzeitig und unregelmäßig. Mit gezielten Tests trennst du die Verdächtigen voneinander.

<Flow title="So trennst du die Verdächtigen" steps={[
["Nur den Prozessor belasten", "Cinebench, 10 Minuten. Absturz: Prozessor, Kühlung, Speicher oder Board."],
["Nur die Grafikkarte belasten", "3DMark Steel Nomad in Schleife. Absturz: Karte, ihr Kabel oder Treiber."],
["Beides zusammen", "OCCT, Test Power. Stürzt er nur hier ab, ist es sehr wahrscheinlich das Netzteil."],
["Mitschreiben lassen", "HWiNFO zeichnet im Hintergrund auf. Die letzte Zeile zeigt Temperatur und Verbrauch kurz vor dem Ende."]
]} />

Der sicherste Beweis bleibt ein geliehenes Netzteil. Läuft der PC damit, hast du es. Wie viel Leistung du brauchst, rechnet [Netzteil](/grundlagen/komponenten/netzteil/) aus. Ist das alte noch in Garantie, hilft [Defektes Teil reklamieren](/fehler/reparatur/rma/).

## Und wenn er auch ohne Last ausgeht? {#ohne-last}

Dann ist es kein Lastproblem. Geht der PC auch im Leerlauf ohne Muster aus, liegt die Ursache oft vor dem Mainboard: an der Steckdose, an einer Leiste mit Überspannungsschutz oder am Netzteil selbst. Teste direkt an der Wandsteckdose und, wenn möglich, mit einem anderen Netzteil. Gibt es dabei Bluescreens mit wechselnden Codes, geht es eher um Speicher oder Undervolting: [Bluescreen verstehen](/fehler/abstuerze/bluescreen/).

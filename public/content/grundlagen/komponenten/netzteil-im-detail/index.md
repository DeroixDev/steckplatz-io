---
title: "Netzteil im Detail"
published: 2026-12-21
description: "Schutzschaltungen, Lastspitzen, ATX 3.1 und was Tests messen, das die Packung nicht sagt."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/netzteil/
  - /kaufen/kaufberatung/netzteil-kaufen/
  - /fehler/abstuerze/absturz-unter-last/
sources:
  - title: "Tom's Hardware: Intels Standard ATX 3.0 für Netzteile"
    url: "https://www.tomshardware.com/news/intel-atx-v3-psu-standard/2"
  - title: "Seasonic: Lastspitzen von Grafikkarten erklärt"
    url: "https://seasonic.com/insights/gpu-power-spikes-explained/"
  - title: "Corsair: ATX 3.0 und ATX 3.1 im Vergleich"
    url: "https://corsair.com/explorer/diy-builder/power-supply-units/atx-30-vs-atx-31-whats-the-difference"
  - title: "Tom's Hardware: Schutzschaltungen in Netzteilen"
    url: "https://www.tomshardware.com/reviews/power-supplies-101,4193-21.html"
  - title: "Tom's Hardware: Was die Stufen von 80 PLUS bedeuten"
    url: "https://www.tomshardware.com/news/what-80-plus-levels-mean,36721.html"
---

Der Grundartikel [Netzteil](/grundlagen/komponenten/netzteil/) erklärt, was ein Netzteil tut und worauf du achten solltest. Diese Vertiefung schaut hinein: warum moderne Grafikkarten Netzteile so fordern, was hinter ATX 3.0 und 3.1 steckt, wie die Schutzschaltungen arbeiten und welche Messwerte in einem guten Test stehen. Danach liest du ein Datenblatt und einen Testbericht mit anderen Augen.

<Facts items={[
["Lastspitzen", "Mikro- bis Millisekunden", "nicht im Durchschnitt sichtbar"],
["ATX 3.x", "bis 200 Prozent", "für 100 Mikrosekunden"],
["12V-2x6", "bis 600 Watt", "über einen Stecker"],
["80 PLUS", "misst Wirkungsgrad", "sonst nichts"]
]} />

## Was im Netzteil passiert {#was-im-netzteil-passiert}

Aus der Steckdose kommen 230 Volt Wechselspannung. Der PC braucht Gleichspannung, vor allem 12 Volt für Prozessor und Grafikkarte, dazu 5 und 3,3 Volt für kleinere Verbraucher und eine eigene Standby-Leitung. Dazwischen arbeitet das Netzteil in mehreren Stufen: Es richtet die Spannung gleich, glättet sie, wandelt sie mit hoher Frequenz herunter und regelt die Ausgänge so, dass sie auch bei wechselnder Last stabil bleiben.

Das Wort **stabil** ist der Kern der Sache. Ein Netzteil, das im Durchschnitt 500 Watt liefert, aber bei einem plötzlichen Sprung der Last kurz einbricht, ist schlechter als eines, das dabei ruhig bleibt. Genau diese Sprünge sind mit modernen Grafikkarten häufiger und heftiger geworden.

<Flow title="Der Weg des Stroms" steps={[
["Eingangsfilter", "Hält Störungen aus dem Stromnetz fern und umgekehrt."],
["Gleichrichter und Leistungsfaktorkorrektur", "Macht aus Wechsel- eine Gleichspannung und sorgt für sauberen Strombezug aus dem Netz."],
["Hauptwandler", "Schaltet mit hoher Frequenz und setzt die Spannung über einen Transformator herunter."],
["Ausgangsstufe", "Erzeugt 12 Volt, oft daraus abgeleitet auch 5 und 3,3 Volt, und glättet sie."],
["Überwachung", "Ein eigener Baustein misst Spannungen, Ströme und Temperatur und schaltet im Fehlerfall ab."]
]} />

## Lastspitzen und ATX 3 {#lastspitzen-und-atx-3}

Grafikkarten ändern ihre Leistungsaufnahme blitzschnell. Seasonic beschreibt diese Spitzen als kurze Lastsprünge, die Mikrosekunden bis Millisekunden dauern, ausgelöst durch plötzliche Wechsel von Last, Takt oder Spannung. Die durchschnittliche Leistung bleibt dabei fast gleich. Deshalb siehst du sie in keinem Messprogramm, das einmal pro Sekunde abfragt.

Kann ein Netzteil einer solchen Spitze nicht folgen, sackt die Spannung kurz ab. Die Folge sind Instabilität, ein Neustart oder ein schlagartiges Abschalten. Für dich sieht das aus wie ein Defekt der Grafikkarte, obwohl die Karte nur das tut, wofür sie gebaut ist.

Mit **ATX 3.0** hat Intel deshalb erstmals festgelegt, wie viel ein Netzteil kurzzeitig über seiner Nennleistung liefern muss. Seasonic nennt diese Stufen für die geprüften Geräte:

<Bars title="Kurzzeitige Überlast nach ATX 3.x" unit=" %" max={220} rows={[["100 Mikrosekunden", 200], ["1 Millisekunde", 180], ["10 Millisekunden", 160], ["100 Millisekunden", 120]]} note="Anteil der Nennleistung, den das Netzteil unter festgelegten Prüfbedingungen kurz liefern können soll. Laut Seasonic heißt das nicht, dass eine Grafikkarte das Doppelte ihrer Angabe zieht." />

Ein Netzteil mit 1.000 Watt soll also für 100 Mikrosekunden 2.000 Watt abgeben können. Tom's Hardware beschreibt das Prüfmuster so: 100 Mikrosekunden Spitze, dann 900 Mikrosekunden niedrigere Last, und das im Wechsel. Für Geräte bis 450 Watt gelten niedrigere Grenzen.

Zwei weitere Änderungen aus ATX 3.0 betreffen die Grafikkarte direkt. Der Strom am neuen Grafikkartenstecker darf nicht schneller ansteigen als 5 Ampere pro Mikrosekunde. Und die erlaubte Untergrenze der 12 Volt an den PCIe-Steckern wurde von minus 5 auf minus 8 Prozent erweitert.

**ATX 3.1** hat die Vorgaben überarbeitet. Laut Corsair sinkt die geforderte Überbrückungszeit von 17 auf 12 Millisekunden. Das ist die Zeit, die das Netzteil bei einem kurzen Stromausfall die Ausgänge noch hält. Die kürzere Zeit bringt laut Corsair einen kleinen Gewinn beim Wirkungsgrad. Die zweite Neuerung ist der überarbeitete Grafikkartenstecker.

<Myths items={[
["Ein Netzteil mit doppelter Reserve fängt jede Spitze ab", "falsch", "Reserve hilft, ersetzt aber nicht die Fähigkeit, schnell zu reagieren. Seasonic schreibt ausdrücklich, dass mehr Watt allein das nicht garantiert. Achte auf ATX 3.0 oder 3.1 und auf Tests."],
["Bei Lastspitzen schaltet die Schutzschaltung ab, das ist normal", "falsch", "Normale Spitzen innerhalb der Auslegung sollen die Schutzschaltungen nicht auslösen. Schaltet ein Netzteil bei Spitzen ab, ist es für die Karte zu schwach oder nicht dafür gebaut."],
["ATX 3 ist nur für Spitzenkarten wichtig", "teils", "Die großen Sprünge machen vor allem starke Karten. Aber auch Mittelklassekarten haben Spitzen, und ein Netzteil nach ATX 3 ist heute in jeder Klasse erhältlich."]
]} />

## Der Stecker 12V-2x6 {#der-stecker-12v-2x6}

Mit ATX 3.0 kam der 16-polige Stecker für Grafikkarten. Er liefert über ein einziges Kabel bis zu 600 Watt. Zwölf Kontakte tragen den Strom, vier kleine Kontakte daneben dienen der Verständigung zwischen Netzteil und Karte.

Die wichtigsten sind die beiden **Fühlerkontakte**. Über ihre Belegung erfährt die Karte, wie viel sie ziehen darf. Liegen beide auf Masse, sind es 600 Watt, andere Belegungen stehen für weniger. Spitzen für Karten zwischen 300 und 600 Watt sind laut Tom's Hardware nur mit diesem Stecker vorgesehen, nicht über die alten Stecker mit sechs oder acht Polen.

Die erste Fassung hieß 12VHPWR. Nach Berichten über geschmolzene Stecker wurde sie überarbeitet. Die neue Fassung heißt **12V-2x6** und gehört zu ATX 3.1. Laut Corsair sind die Kontakte für Strom und Masse länger, die Fühlerkontakte kürzer. Steckt der Stecker nicht ganz, verlieren zuerst die Fühlerkontakte die Verbindung, und die Karte schaltet ab, statt weiter hohe Ströme über eine halbe Verbindung zu ziehen.

<Checklist id="12v2x6" title="Beim Anschließen" items={[
"Stecker gerade und bis zum hörbaren oder fühlbaren Einrasten eindrücken",
"Kein Spalt zwischen Stecker und Buchse, von der Seite prüfen",
"Kabel direkt am Stecker nicht scharf abknicken",
"Nach Möglichkeit das native Kabel des Netzteils statt eines Adapters nutzen",
"Bei einem Umbau den Sitz erneut prüfen, nicht nur beim ersten Einbau"
]} />

Wie die Karte selbst richtig sitzt, zeigt [Grafikkarte einbauen](/bauen/zusammenbau/grafikkarte-einbauen/).

## Schutzschaltungen {#schutzschaltungen}

Jedes Netzteil nach ATX braucht eine eigene, unabhängige Schutzschaltung. Welche Schutzfunktionen im Einzelnen vorhanden sind, steht im Datenblatt als Kürzel. Tom's Hardware beschreibt sie so:

<Matrix title="Die Kürzel im Datenblatt" corner="Kürzel" cols={["Schützt vor", "Löst aus, wenn"]} rows={[
["OCP", "Überstrom", "der Strom auf einer Schiene eine Grenze überschreitet"],
["OVP", "Überspannung", "eine Spannung über eine Schwelle steigt"],
["UVP", "Unterspannung", "eine Spannung unter eine Schwelle fällt"],
["OPP", "Überlast", "die abgegebene Leistung die Nennleistung übersteigt"],
["SCP", "Kurzschluss", "der Widerstand am Ausgang unter etwa 0,1 Ohm fällt"],
["OTP", "Übertemperatur", "die Temperatur im Netzteil eine Grenze überschreitet"]
]} note="Laut Tom's Hardware schreibt der ATX-Standard UVP nicht vor. Gute Netzteile haben sie trotzdem." />

Wichtig ist nicht nur, ob eine Schutzschaltung da ist, sondern wo sie auslöst. Eine Überlastsicherung, die erst bei doppelter Nennleistung greift, steht zwar im Datenblatt, schützt aber spät. Eine, die zu knapp eingestellt ist, schaltet bei harmlosen Spitzen ab. Diese Schwellen findest du nur in Tests, die sie gezielt ausreizen.

Für die Fehlersuche heißt das: Geht ein PC unter Last schlagartig aus, ohne Bluescreen und ohne Vorwarnung, hat oft eine Schutzschaltung ausgelöst. Das ist ein Hinweis, keine Diagnose. Wie du die Ursache eingrenzt, steht unter [Abstürze unter Last](/fehler/abstuerze/absturz-unter-last/).

## Wirkungsgrad richtig lesen {#wirkungsgrad-richtig-lesen}

Das Siegel 80 PLUS ist die bekannteste Angabe auf der Packung. Es misst den Wirkungsgrad bei festgelegten Lastpunkten. Für Netzteile in Europa gelten bei 230 Volt diese Mindestwerte:

<Tabs tabs={[
["Bronze", ["20 Prozent Last: 85 Prozent", "50 Prozent Last: 88 Prozent", "Volle Last: 85 Prozent"]],
["Gold", ["20 Prozent Last: 90 Prozent", "50 Prozent Last: 92 Prozent", "Volle Last: 89 Prozent"]],
["Platinum", ["20 Prozent Last: 92 Prozent", "50 Prozent Last: 94 Prozent", "Volle Last: 90 Prozent"]],
["Titanium", ["10 Prozent Last: 90 Prozent", "20 Prozent Last: 94 Prozent", "50 Prozent Last: 96 Prozent", "Volle Last: 94 Prozent"]]
]} />

Zwei Dinge fallen auf. Erstens wird nur bei Titanium eine Last von 10 Prozent geprüft. Ein Spiele-PC verbringt aber viel Zeit im Leerlauf oder beim Surfen, also weit unter 20 Prozent der Nennleistung. Wie effizient ein Netzteil dort ist, verrät das Siegel bei den anderen Stufen nicht. Zweitens prüft 80 PLUS nur den Wirkungsgrad. Über Lautstärke, Spannungsstabilität, Restwelligkeit oder Schutzschaltungen sagt es nichts.

Daraus folgt eine einfache Regel: Ein Netzteil mit sehr viel mehr Leistung, als du brauchst, läuft fast immer im unteren Bereich, in dem keine Stufe einen Mindestwert garantiert. Reserve ist gut. Das Dreifache der tatsächlichen Last ist es nicht.

## Was ein guter Test misst {#was-ein-guter-test-misst}

Weil die Packung so wenig verrät, sind Tests beim Netzteil wichtiger als bei fast jedem anderen Teil. Ein guter Test misst mit Lastgeräten im Labor, nicht mit einem Spiel und einem Steckdosenmessgerät. Das solltest du darin finden:

<Compare sides={[
["Aussagekräftig", ["Spannungsabweichung unter verschiedenen Lasten", "Reaktion auf plötzliche Lastsprünge, gemessen in Millivolt", "Restwelligkeit auf den Ausgängen", "Auslösepunkte der Schutzschaltungen", "Wirkungsgrad auch bei sehr niedriger Last", "Lautstärke über den ganzen Lastbereich"], []],
["Wenig aussagekräftig", [], ["Nur die Nennleistung auf dem Etikett", "Das 80-PLUS-Siegel allein", "Ein Spiel lief eine Stunde ohne Absturz", "Die Zahl der modularen Stecker"]]
]} />

Gute Tests zeigen außerdem, aus welchen Bauteilen das Netzteil besteht und wer es tatsächlich gefertigt hat. Viele Marken lassen bei Auftragsfertigern bauen. Zwei Netzteile verschiedener Marken können dieselbe Plattform haben, zwei Modelle derselben Marke ganz verschiedene.

<Example title="Neue Karte, alter PC geht aus">

Nach dem Einbau einer stärkeren Grafikkarte schaltet sich ein PC in manchen Spielen nach wenigen Minuten schlagartig aus. Im Leerlauf und in Belastungstests für den Prozessor läuft er stabil. Das Netzteil hat auf dem Papier genug Leistung, ist aber mehrere Jahre alt und vor ATX 3.0 entwickelt.

Die Karte erzeugt kurze Spitzen, die über der Nennleistung des Netzteils liegen. Dessen Überlastsicherung ist darauf nicht ausgelegt und schaltet ab. Ein Netzteil nach ATX 3.1 mit gleicher Nennleistung lief mit derselben Karte stabil. Die Leistung auf dem Etikett war nie das Problem, die Reaktion auf Spitzen schon.

</Example>

<Rule text="Die Nennleistung sagt, wie viel ein Netzteil auf Dauer kann. Wie es mit Spitzen umgeht und wann es abschaltet, steht erst im Test." />

Wie du die passende Leistung berechnest und welche Stecker du brauchst, steht unter [Netzteil kaufen](/kaufen/kaufberatung/netzteil-kaufen/).

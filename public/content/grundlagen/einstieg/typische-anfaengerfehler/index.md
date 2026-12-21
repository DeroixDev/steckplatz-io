---
title: "Typische Anfängerfehler"
description: "Die häufigsten Denkfehler bei Planung, Kauf und Zusammenbau."
updated: 2026-12-21
related:
  - /kaufen/planung/teileliste-erstellen/
  - /bauen/erster-start/erstes-einschalten/
  - /fehler/startprobleme/kein-bild/
sources:
  - title: "Intel: Prozessornummern und Endungen erklärt"
    url: "https://www.intel.com/content/www/us/en/processors/processor-numbers.html"
---

Die meisten Pannen beim ersten PC sind harmlos und in fünf Minuten behoben. Einige wenige kosten richtig Geld. Hier stehen beide, mit dem Trick, wie du sie vermeidest.

<Figure scene="pakete" alt="Kartons mit PC-Teilen" />

## Fehler bei der Planung {#fehler-bei-der-planung}

**Bei den FPS anfangen, beim Monitor aufhören.** Andersherum ist es richtig: Auflösung und Bildrate deines Monitors legen fest, welche Grafikkarte Sinn ergibt. Eine 4K-Karte an einem alten Full-HD-Monitor langweilt sich.

**Alles Geld in die CPU stecken.** In Spielen bringt eine CPU für 200 Euro mit einer guten Karte mehr als umgekehrt. Wie die Verteilung aussehen kann, zeigt [Budget sinnvoll aufteilen](/kaufen/planung/budget-aufteilen/).

**Die drei Maße vergessen.** Kartenlänge, Kühlerhöhe und Platz für den Radiator stehen im Datenblatt des Gehäuses. Wer sie nicht vergleicht, schickt später etwas zurück.

## Fehler beim Kauf {#fehler-beim-kauf}

- **Ein einzelner RAM-Riegel.** Damit halbierst du die Speicherbandbreite. Kauf immer ein Kit aus zwei Riegeln.
- **Vier Riegel, weil vier Plätze da sind.** Mit DDR5 läuft das oft nur mit deutlich weniger Takt.
- **CPU ohne Grafikeinheit und keine Grafikkarte.** Dann bleibt der Bildschirm schwarz.
- **Netzteil nach Watt pro Euro.** Ein billiges Gerät mit großer Zahl ist schlechter als ein gutes mit kleiner.
- **Modulare Kabel eines anderen Netzteils weiterverwenden.** Die Stecker passen, die Belegung nicht. Das zerstört Laufwerke und im schlimmsten Fall das Board.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Der teuerste Fehler auf dieser Seite</AlertTitle>

Kabel modularer Netzteile sind nicht genormt. Nimm ausschließlich die Kabel, die deinem Netzteil beilagen oder die der Hersteller ausdrücklich für dein Modell freigibt.

</AlertContent>
</Alert>

## Fehler beim Zusammenbau {#fehler-beim-zusammenbau}

<Checklist id="anfaengerfehler" title="Passiert fast jedem einmal" items={[
"Folie am Kühlerboden abgezogen?",
"CPU-Stecker oben links eingesteckt, nicht nur der große am rechten Rand?",
"RAM in Slot 2 und 4 von der CPU aus gezählt?",
"RAM auf beiden Seiten eingerastet?",
"Monitorkabel an der Grafikkarte und nicht am Mainboard?",
"Schalter hinten am Netzteil auf I?",
"Anschlussblende vor dem Board eingesetzt?",
"Nur Abstandshalter dort, wo das Board Löcher hat?",
"Speicherprofil im BIOS eingeschaltet?"
]} />

Der zweite Punkt ist der Klassiker. Ohne Strom für die CPU drehen die Lüfter, aber es kommt kein Bild. Passiert dir das, hilft [PC läuft, aber kein Bild](/fehler/startprobleme/kein-bild/) weiter.

**Zu viel Kraft.** Beim Sockelhebel und beim 24-poligen Stecker ist etwas Druck normal. Überall sonst gilt: Klemmt es, ist etwas falsch herum.

**Zu viel Angst.** Eine winzige Menge Paste daneben, ein Fingerabdruck auf dem Metalldeckel, ein Kratzer am Gehäuse: alles egal. Wie du dich gegen Entladung schützt, steht unter [Arbeitsplatz und Schutz vor Entladung](/bauen/vorbereitung/arbeitsplatz-und-esd/).

<Causes title="Der neue PC bleibt schwarz: die üblichen Verdächtigen" items={[
["Stromstecker für die CPU fehlt", "oft", "Lüfter drehen, Beleuchtung an, aber kein Bild. Der Stecker sitzt oben links am Board und wird leicht übersehen.", "4+4-poliges Kabel mit der Aufschrift CPU einstecken, bis die Nase einrastet."],
["RAM nicht ganz eingerastet", "oft", "Die RAM-LED auf dem Board leuchtet dauerhaft. Eine Seite des Riegels steht minimal höher.", "Riegel herausnehmen und mit beiden Daumen drücken, bis es deutlich klickt."],
["Monitor am Mainboard statt an der Grafikkarte", "oft", "Alles läuft, das Bild bleibt schwarz oder zeigt nur das BIOS.", "Kabel in eine der waagerechten Buchsen weiter unten stecken."],
["Schalter am Netzteil steht auf 0", "manchmal", "Es passiert überhaupt nichts, keine LED, kein Lüfter.", "Wippschalter auf der Rückseite auf I stellen."],
["Frontpanel-Stecker falsch gesetzt", "manchmal", "Der Taster am Gehäuse tut nichts, das Board selbst hat Strom.", "Im Handbuch die beiden Stifte für den Power-Taster suchen. Die Polung ist beim Taster egal."]
]} />

## Fehler nach dem ersten Start {#fehler-nach-dem-ersten-start}

Der PC läuft, Windows ist drauf, alles scheint fertig. Genau hier bleiben die meisten Rechner unter ihren Möglichkeiten, weil drei Einstellungen ab Werk falsch stehen.

**Der RAM läuft im Schongang.** Ohne aktiviertes Profil taktet ein DDR5-6000-Kit mit 4800. Das kostet in Spielen spürbar Leistung. Ein Klick im BIOS behebt es, siehe [BIOS: die wichtigsten Einstellungen](/bauen/erster-start/bios-grundeinstellungen/).

**Der Monitor läuft mit 60 Hertz.** Windows wählt beim ersten Anschließen oft die niedrigste Bildrate. Dein 144-Hertz-Monitor zeigt dann weniger als die Hälfte von dem, was er kann.

<Path title="Bildwiederholrate in Windows 11 prüfen" steps={["Einstellungen", "System", "Bildschirm", "Erweiterte Anzeige", "Aktualisierungsrate auswählen"]} value="höchster angebotener Wert" note="Steht der Wert nicht zur Auswahl, liegt es meist am Kabel oder am Anschluss." />

**Der Grafiktreiber fehlt.** Windows installiert einen Basistreiber, der ein Bild liefert, aber kaum Leistung. Den richtigen holst du direkt beim Hersteller des Chips. Die Reihenfolge steht unter [Treiber und Updates](/bauen/erster-start/treiber-und-updates/).

<Rule text="Wenn etwas nicht passt, drück nicht fester. Schau nach, warum es nicht passt." />

Die allermeisten Anfängerfehler kosten Zeit und kein Geld. Teuer wird es fast nur an zwei Stellen: bei verbogenen Kontakten im Sockel und bei vertauschten Netzteilkabeln. Beides vermeidest du, indem du dir für diese zwei Handgriffe bewusst Zeit nimmst.

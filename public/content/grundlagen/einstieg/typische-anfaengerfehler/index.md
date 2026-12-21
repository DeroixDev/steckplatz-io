---
title: "Typische Anfängerfehler"
published: 2026-12-20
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

Fast alle Pannen beim ersten PC kosten Zeit und kein Geld. Teuer wird es nur an zwei Stellen: bei verbogenen Kontakten im Sockel und bei vertauschten Netzteilkabeln. Fang deshalb mit diesen beiden an. Der Rest ist meist in fünf Minuten behoben.

<Alert variant="warning">
<AlertContent>
<AlertTitle>Der teuerste Fehler auf dieser Seite</AlertTitle>

Kabel modularer Netzteile sind nicht genormt. Die Stecker passen auch an ein anderes Netzteil, die Belegung nicht. Das zerstört Laufwerke und im schlimmsten Fall das Board. Nimm ausschließlich die Kabel, die deinem Netzteil beilagen oder die der Hersteller ausdrücklich für dein Modell freigibt.

</AlertContent>
</Alert>

Den zweiten teuren Fehler vermeidest du mit Geduld. Beim Sockelhebel und beim 24-poligen Stecker ist etwas Druck normal. Überall sonst gilt: Klemmt es, ist etwas falsch herum. Wenn etwas nicht passt, drück nicht fester, sondern schau nach, warum.

<Figure scene="pakete" alt="Kartons mit PC-Teilen" />

## Fehler bei der Planung {#fehler-bei-der-planung}

**Bei den FPS anfangen, beim Monitor aufhören.** Andersherum ist es richtig: Auflösung und Bildrate deines Monitors legen fest, welche Grafikkarte Sinn ergibt. Eine 4K-Karte an einem alten Full-HD-Monitor langweilt sich.

**Alles Geld in die CPU stecken.** In Spielen bringt eine CPU für 200 Euro mit einer guten Karte mehr als umgekehrt. Wie die Verteilung aussehen kann, zeigt [Budget sinnvoll aufteilen](/kaufen/planung/budget-aufteilen/).

**Die drei Maße vergessen.** Kartenlänge, Kühlerhöhe und Platz für den Radiator stehen im Datenblatt des Gehäuses. Wer sie nicht vergleicht, schickt später etwas zurück.

## Fehler beim Kauf {#fehler-beim-kauf}

Ein einzelner RAM-Riegel halbiert die Speicherbandbreite. Kauf immer ein Kit aus zwei Riegeln. Vier Riegel, nur weil vier Plätze da sind, laufen mit DDR5 oft nur mit deutlich weniger Takt. Eine CPU ohne Grafikeinheit und keine Grafikkarte dazu ergibt einen schwarzen Bildschirm. Und ein Netzteil nach Watt pro Euro auszusuchen, geht selten gut: Ein billiges Gerät mit großer Zahl ist schlechter als ein gutes mit kleiner.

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

Das Gegenteil von zu viel Kraft ist zu viel Angst. Eine winzige Menge Paste daneben, ein Fingerabdruck auf dem Metalldeckel, ein Kratzer am Gehäuse: alles egal. Wie du dich gegen Entladung schützt, steht unter [Arbeitsplatz und Schutz vor Entladung](/bauen/vorbereitung/arbeitsplatz-und-esd/).

Bleibt der neue PC beim ersten Start schwarz, liegt es fast immer an einem Punkt der Liste oben:

<Causes title="Der neue PC bleibt schwarz" items={[
["Stromstecker für die CPU fehlt", "oft", "Lüfter drehen, Beleuchtung an, aber kein Bild. Der Stecker sitzt oben links am Board und wird leicht übersehen.", "4+4-poliges Kabel mit der Aufschrift CPU einstecken, bis die Nase einrastet."],
["RAM nicht ganz eingerastet", "oft", "Die RAM-LED auf dem Board leuchtet dauerhaft. Eine Seite des Riegels steht minimal höher.", "Riegel herausnehmen und mit beiden Daumen drücken, bis es deutlich klickt."],
["Monitor am Mainboard statt an der Grafikkarte", "oft", "Alles läuft, das Bild bleibt schwarz oder zeigt nur das BIOS.", "Kabel in eine der waagerechten Buchsen weiter unten stecken."],
["Schalter am Netzteil steht auf 0", "manchmal", "Es passiert überhaupt nichts, keine LED, kein Lüfter.", "Wippschalter auf der Rückseite auf I stellen."],
["Frontpanel-Stecker falsch gesetzt", "manchmal", "Der Taster am Gehäuse tut nichts, das Board selbst hat Strom.", "Im Handbuch die beiden Stifte für den Power-Taster suchen. Die Polung ist beim Taster egal."]
]} />

Hilft keiner davon, geht es unter [PC läuft, aber kein Bild](/fehler/startprobleme/kein-bild/) weiter.

## Fehler nach dem ersten Start {#fehler-nach-dem-ersten-start}

Der PC läuft, Windows ist drauf, alles scheint fertig. Genau hier bleiben die meisten Rechner unter ihren Möglichkeiten, weil drei Einstellungen ab Werk falsch stehen.

**Der RAM läuft im Schongang.** Ohne aktiviertes Profil taktet ein DDR5-6000-Kit mit 4800. Das kostet in Spielen spürbar Leistung. Ein Klick im BIOS behebt es, siehe [BIOS: die wichtigsten Einstellungen](/bauen/erster-start/bios-grundeinstellungen/).

**Der Monitor läuft mit 60 Hertz.** Windows wählt beim ersten Anschließen oft die niedrigste Bildrate. Dein 144-Hertz-Monitor zeigt dann weniger als die Hälfte von dem, was er kann.

<Path title="Bildwiederholrate in Windows 11 prüfen" steps={["Einstellungen", "System", "Bildschirm", "Erweiterte Anzeige", "Aktualisierungsrate auswählen"]} value="höchster angebotener Wert" note="Steht der Wert nicht zur Auswahl, liegt es meist am Kabel oder am Anschluss." />

**Der Grafiktreiber fehlt.** Windows installiert einen Basistreiber, der ein Bild liefert, aber kaum Leistung. Den richtigen holst du direkt beim Hersteller des Chips. Die Reihenfolge steht unter [Treiber und Updates](/bauen/erster-start/treiber-und-updates/).

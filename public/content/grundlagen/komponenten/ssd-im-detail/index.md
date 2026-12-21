---
title: "SSD im Detail"
published: 2026-12-21
description: "Zellen, Controller, Zwischenspeicher und warum eine SSD beim Kopieren plötzlich langsam wird."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/ssd-und-hdd/
  - /kaufen/kaufberatung/ssd-kaufen/
  - /fehler/reparatur/daten-retten/
sources:
  - title: "Kingston: Garbage Collection und TRIM erklärt"
    url: "https://www.kingston.com/en/blog/pc-performance/ssd-garbage-collection-trim-explained"
  - title: "Synology: TLC und QLC im Vergleich"
    url: "https://blog.synology.com/tlc-vs-qlc-ssds-what-are-the-differences"
  - title: "Hardware Busters: SLC-Caching hat günstige SSDs möglich gemacht"
    url: "https://hwbusters.com/news/slc-caching-made-cheap-ssds-possible/"
  - title: "Phison: Host Memory Buffer erklärt"
    url: "https://phisonblog.com/host-memory-buffer"
  - title: "PCWorld: Das Problem von TLC-SSDs, über das Hersteller nicht sprechen (2015)"
    url: "https://www.pcworld.com/article/2998497/tlc-nand-ssds-the-crippling-problem-storage-makers-dont-advertise.html"
---

Der Grundartikel [SSD und Festplatte](/grundlagen/komponenten/ssd-und-hdd/) nennt drei Dinge, die zwei SSDs mit gleicher Zahl auf der Packung unterscheiden: die Zellen, den Zwischenspeicher und den DRAM. Diese Vertiefung erklärt, was dahinter passiert. Danach verstehst du, warum eine SSD beim Kopieren eines großen Spiels nach einigen Gigabyte einbricht, warum eine fast volle SSD langsamer wird und welche Angaben in einem Test wirklich etwas über den Alltag sagen.

<Facts items={[
["Speichern", "Ladung in Zellen", "bis zu vier Bit pro Zelle"],
["Schreiben und Löschen", "verschieden groß", "Seiten schreiben, Blöcke löschen"],
["Tempo auf der Packung", "im Zwischenspeicher gemessen", "nicht dauerhaft"],
["Wichtigster Test", "lange Schreiblast", "zeigt das wahre Tempo"]
]} />

## Wie Flash speichert {#wie-flash-speichert}

Eine SSD speichert Daten als elektrische Ladung in winzigen Zellen. Wie viel Ladung in einer Zelle steckt, bestimmt, welchen Wert sie darstellt. Anders als eine Festplatte hat eine SSD keine beweglichen Teile. Deshalb findet sie jede Datei gleich schnell, egal wo sie liegt.

Zwei Eigenheiten von Flash bestimmen fast alles, was danach kommt. Kingston beschreibt sie so: Daten werden in **Seiten** geschrieben, gelöscht wird aber nur in ganzen **Blöcken**, und ein Block besteht aus vielen Seiten. Und Flash kann vorhandene Daten nicht einfach überschreiben. Eine Zelle muss erst gelöscht werden, bevor sie neu beschrieben werden kann.

Was das bedeutet, zeigt ein einfacher Fall. Du änderst eine kleine Datei. Die SSD kann die alte Seite nicht überschreiben. Also schreibt sie die neue Fassung in eine freie Seite und merkt sich, dass die alte ungültig ist. Mit der Zeit sammeln sich in vielen Blöcken ungültige Seiten neben gültigen.

<Flow title="So schafft die SSD Platz" steps={[
["Block mit vielen ungültigen Seiten suchen", "Der Controller führt Buch, welche Seiten noch gebraucht werden."],
["Gültige Seiten umkopieren", "Die noch gebrauchten Daten wandern in einen anderen, freien Bereich."],
["Ganzen Block löschen", "Erst jetzt ist er wieder vollständig beschreibbar."],
["Block als frei melden", "Beim nächsten Schreiben steht er sofort bereit."]
]} />

Kingston nennt diesen Vorgang **Garbage Collection**. Er läuft im Hintergrund, damit beim Schreiben immer leere Blöcke bereitstehen und die SSD nicht erst löschen muss.

Damit das gut funktioniert, muss die SSD wissen, welche Daten du gelöscht hast. Dafür gibt es den Befehl **TRIM**. Über ihn teilt das Betriebssystem der SSD mit, welche Dateien gelöscht wurden. So kann die SSD diese Bereiche früher aufräumen. Windows erledigt das von selbst, du musst nichts einstellen.

Jetzt wird auch klar, warum eine fast volle SSD langsamer wird. Je weniger freie Blöcke es gibt, desto öfter muss die SSD beim Schreiben erst umkopieren und löschen. Deshalb rät der Grundartikel, 10 bis 20 Prozent frei zu lassen.

## Zellarten {#zellarten}

Wie viele Bit in einer Zelle stecken, unterscheidet die Bauarten. Synology fasst sie zusammen: SLC speichert ein Bit pro Zelle, MLC zwei, TLC drei und QLC vier.

Mehr Bit pro Zelle heißt mehr Kapazität auf derselben Fläche und damit niedrigere Kosten. Der Preis dafür: Die Zelle muss mehr Ladungsstufen sicher auseinanderhalten. Eine Zelle mit einem Bit braucht zwei Zustände, eine mit vier Bit sechzehn. Das Lesen und vor allem das Schreiben wird dadurch aufwendiger.

<Matrix title="Zellarten im Vergleich" corner="Bauart" cols={["Bit pro Zelle", "Tempo", "Haltbarkeit", "Heute verbreitet in"]} rows={[
["SLC", "1", "am schnellsten", "am höchsten", "Zwischenspeicher, Spezialgeräte"],
["MLC", "2", "schnell", "hoch", "älteren und teuren SSDs"],
["TLC", "3", "gut", "gut", "den meisten SSDs für Spiele-PCs"],
["QLC", "4", "langsamer beim Schreiben", "geringer", "günstigen SSDs mit viel Kapazität"]
]} note="Laut Synology gilt grob: MLC ist schneller als TLC, TLC schneller als QLC, und dichtere Zellen halten weniger Schreibzyklen aus. Optimierungen der Hersteller können das teilweise ausgleichen." />

Jede Zelle hält nur eine begrenzte Zahl von Schreib- und Löschzyklen aus. Daher kommt die Angabe TBW im Datenblatt, die der Grundartikel erklärt. Für einen normalen PC reicht sie fast immer.

## Der SLC-Zwischenspeicher {#der-slc-zwischenspeicher}

Wenn TLC und QLC beim Schreiben langsamer sind, wie schaffen günstige SSDs dann die hohen Zahlen auf der Packung? Mit einem Trick. Die SSD behandelt einen Teil ihrer Zellen vorübergehend so, als wären sie SLC, und speichert dort nur ein Bit pro Zelle. Das geht schnell. Später, wenn Ruhe ist, ordnet sie die Daten im Hintergrund in die dichteren Zellen um. So beschreibt es Hardware Busters.

Synology ergänzt: Ungenutzte Bereiche der SSD dienen dabei als SLC. Daraus folgen zwei Dinge, die du im Alltag merkst.

- **Der Zwischenspeicher ist endlich.** Ist er voll, schreibt die SSD direkt in die TLC- oder QLC-Zellen. Laut Hardware Busters kann die Schreibrate dann von mehreren tausend auf zweistellige Megabyte pro Sekunde fallen, vor allem bei QLC.
- **Er hängt vom freien Platz ab.** Größere SSDs haben laut Hardware Busters oft größere Zwischenspeicher und schneiden deshalb besser ab. Eine volle SSD hat weniger Platz für den Trick.

Das Muster ist nicht neu. PCWorld hat es schon 2015 an einer der ersten TLC-SSDs gemessen: Die Crucial BX200 fiel nach dem Zwischenspeicher beim Schreiben von 400 auf 80 MB/s. Der Zwischenspeicher war bei 240 GB 3 GB groß, bei 480 GB 6 GB und bei 960 GB 12 GB. Die Zahlen sind alt, das Prinzip gilt bis heute.

<Bars title="Crucial BX200, Schreiben vor und nach dem Zwischenspeicher" unit=" MB/s" rows={[["Im Zwischenspeicher", 400], ["Danach, direkt in TLC", 80]]} note="Messung von PCWorld aus dem Jahr 2015. Heutige SSDs sind schneller, der Einbruch nach dem Zwischenspeicher folgt demselben Muster." />

Für dich heißt das: Die Zahl auf der Packung gilt, solange der Zwischenspeicher reicht. Hardware Busters schreibt, dass Herstellerangaben zur sequenziellen Geschwindigkeit fast immer innerhalb des Zwischenspeichers gemessen werden. Beim Start von Windows, beim Laden eines Spiels und beim Speichern normaler Dateien reicht er meist. Beim Kopieren eines Spiels mit hundert Gigabyte oder beim Schnitt großer Videos oft nicht.

<Example title="Die schnelle SSD, die beim Kopieren schlappmacht">

Eine günstige QLC-SSD mit 2 TB wird als zweites Laufwerk für Spiele gekauft. Der Umzug der Spielebibliothek von der alten Festplatte beginnt flott. Nach einigen Minuten sinkt die Anzeige auf ein Tempo, das kaum schneller ist als die Festplatte selbst.

Die SSD ist nicht defekt. Der Zwischenspeicher war voll, danach schrieb sie direkt in die QLC-Zellen. Für das spätere Laden der Spiele spielt das keine Rolle, denn Lesen ist davon nicht betroffen. Nur der einmalige Umzug dauerte länger als erwartet.

</Example>

## Controller und DRAM {#controller-und-dram}

Der Controller ist das Gehirn der SSD. Er verteilt Schreibvorgänge, sammelt Müll, verwaltet den Zwischenspeicher und führt eine Tabelle, die jede logische Adresse einer physischen Stelle im Flash zuordnet. Diese Zuordnungstabelle wird bei jedem Zugriff gebraucht.

Phison, ein großer Hersteller von SSD-Controllern, erklärt, wo sie liegt:

- **SSD mit DRAM:** Ein eigener kleiner Arbeitsspeicher auf der SSD hält die Tabelle. Beim Ausschalten wird sie in den Flash gesichert.
- **SSD ohne DRAM:** Die Tabelle liegt im Flash und wird in den sehr kleinen internen Speicher des Controllers geladen, meist nur wenige Megabyte. Das bremst laut Phison vor allem zufällige Lesezugriffe.
- **Host Memory Buffer:** Die SSD leiht sich einen Teil des Arbeitsspeichers deines PCs und legt die Tabelle dort ab. Die Funktion kam mit NVMe 1.2, Windows unterstützt sie seit Windows 10 Version 1703. Laut Phison verbessert das die zufälligen Lesezugriffe deutlich.

Für ein Systemlaufwerk im Spiele-PC ist eine SSD ohne DRAM mit Host Memory Buffer deshalb brauchbar. Bei sehr vielen kleinen, zufälligen Zugriffen über große Datenmengen hat eine SSD mit eigenem DRAM Vorteile.

## Haltbarkeit {#haltbarkeit}

Weil jede Zelle nur begrenzt oft beschrieben werden kann, verteilt der Controller die Schreibvorgänge gleichmäßig über alle Zellen. Garbage Collection und der Zwischenspeicher erzeugen dabei zusätzliche Schreibvorgänge im Inneren, die du nie angestoßen hast. Auch das ist ein Grund, die SSD nicht randvoll zu machen: Mit mehr freiem Platz muss sie seltener umkopieren.

Für einen normalen PC bleibt das theoretisch. Der Grundartikel rechnet vor, dass 40 GB am Tag in zehn Jahren rund 146 TB ergeben. Das liegt weit unter den Werten, die Hersteller für übliche SSDs angeben. Eine Sicherung brauchst du trotzdem, denn eine SSD kann auch aus anderen Gründen ausfallen, und dann oft ohne Vorwarnung.

## Was Tests messen sollten {#was-tests-messen-sollten}

Weil die Packung im Zwischenspeicher misst, sagt sie wenig über lange Schreiblast. Ein guter Test zeigt deshalb mehr als zwei Balken mit Lese- und Schreibrate.

<Checklist id="ssd-test" title="Darauf achten im Test" items={[
"Schreiben über die ganze Kapazität: Wie groß ist der Zwischenspeicher, wie schnell danach",
"Verhalten bei teilweise gefüllter SSD, nicht nur leer",
"Zufällige Zugriffe mit kleinen Blöcken, sie prägen das Gefühl im Alltag",
"Kopieren großer Ordner und Laden von Spielen, nicht nur synthetische Werte",
"Temperatur unter Last und ob die SSD dabei drosselt",
"Bauart der Zellen, Controller und ob DRAM oder Host Memory Buffer"
]} />

Hardware Busters rät, TLC dem QLC vorzuziehen, wenn gleichmäßiges Tempo wichtig ist, gezielt nach Tests mit langer Schreiblast zu suchen und DRAM als hilfreich, aber nicht als Wundermittel zu sehen.

<Rule text="Die Zahl auf der Packung beschreibt den Sprint. Wie lange die SSD ihn durchhält und was danach kommt, steht nur in einem Test mit langer Schreiblast." />

Was du beim Kauf sonst beachten solltest, steht unter [SSD kaufen](/kaufen/kaufberatung/ssd-kaufen/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Muss ich TRIM einschalten?", "Nein. Windows erkennt SSDs und schickt den Befehl von selbst. Er sorgt dafür, dass die SSD gelöschte Bereiche früh aufräumen kann und beim Schreiben freie Blöcke bereitstehen."],
["Hilft es, die SSD zu defragmentieren?", "Nein. Eine SSD findet jede Stelle gleich schnell, die Lage einer Datei spielt keine Rolle. Defragmentieren würde nur zusätzlich schreiben."],
["Ist QLC für Spiele schlecht?", "Für das Laden von Spielen nicht, denn das ist Lesen. Langsamer wird QLC beim Schreiben großer Datenmengen, also beim Installieren, Kopieren oder Aufnehmen von Videos. Wer das oft macht, nimmt besser TLC."],
["Warum wird meine SSD langsamer, je voller sie ist?", "Weil weniger freie Blöcke und weniger Platz für den Zwischenspeicher bleiben. Die SSD muss beim Schreiben öfter erst umkopieren und löschen. Ein Rest von 10 bis 20 Prozent freiem Platz hält sie flott."]
]} />


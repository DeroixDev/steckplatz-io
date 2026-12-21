---
title: "Curve Optimizer je Kern"
published: 2026-12-21
description: "Die Spannungskurve von Ryzen-Prozessoren gezielt absenken und Instabilität bei wenig Last richtig deuten."
updated: 2026-12-21
related:
  - /bauen/optimieren/undervolting/
  - /bauen/erster-start/stabilitaetstest/
  - /fehler/abstuerze/bluescreen/
sources:
  - title: "AMD: Häufige Fragen zu Curve Optimizer"
    url: "https://www.amd.com/content/dam/amd/en/documents/products/software-tools/faq-curve-optimizer.pdf"
  - title: "Tom's Hardware: Precision Boost Overdrive und Curve Optimizer nutzen"
    url: "https://www.tomshardware.com/pc-components/cpus/how-to-use-precision-boost-overdrive-and-curve-optimizer-to-improve-ryzen-cpu-performance"
  - title: "MSI: Curve Optimizer am Ryzen 9 9950X3D"
    url: "https://www.msi.com/blog/how-to-use-curve-optimizer-to-lower-ryzen-9-9950x3d-temperatures-and-boost-performance"
  - title: "AMD: EXPO und Hinweis zur Garantie beim Übertakten"
    url: "https://www.amd.com/en/products/processors/technologies/expo.html"
  - title: "AMD: Ryzen 7 9700X, technische Daten"
    url: "https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9700X.html"
  - title: "Microsoft: Fehlerprüfung 0x124 WHEA_UNCORRECTABLE_ERROR"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0x124---whea-uncorrectable-error"
---

Der Grundartikel [Undervolting](/bauen/optimieren/undervolting/) empfiehlt für Ryzen einen gemeinsamen Wert für alle Kerne und einen vorsichtigen Start. Das ist der richtige Einstieg. Diese Vertiefung geht weiter: was Curve Optimizer im Prozessor eigentlich verändert, warum jeder Kern einen eigenen Wert verträgt, wie du dich herantastest, und warum ein PC mit zu viel Absenkung oft nicht im Stresstest abstürzt, sondern auf dem Desktop.

<Facts items={[
["Wo", "BIOS oder Ryzen Master", "unter Precision Boost Overdrive"],
["Richtung", "Negativ", "senkt die Spannung"],
["Einstieg", "-10 für alle Kerne", "dann in kleinen Schritten"],
["Typisches Warnzeichen", "Absturz bei wenig Last", "nicht unter Volllast"]
]} />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Garantie</AlertTitle>

AMD schreibt ausdrücklich, dass Übertakten und Undervolting außerhalb der veröffentlichten Spezifikation die Garantie von AMD erlöschen lassen, auch wenn du dafür Funktionen von AMD nutzt. Das Risiko trägst du.

</AlertContent>
</Alert>

## Was die Kurve ist {#was-die-kurve-ist}

Ein Ryzen arbeitet nicht mit einem festen Takt. Er wählt den Takt laufend selbst, abhängig von Last, Temperatur und Strombedarf. Ein Ryzen 7 9700X etwa hat laut AMD einen Basistakt von 3,8 GHz und taktet bis 5,5 GHz hoch. Zu jedem Takt gehört eine Spannung. Höherer Takt braucht mehr Spannung, weil die Transistoren schneller schalten müssen.

Diese Zuordnung von Takt zu Spannung ist eine Kurve. AMD nennt das Verfahren dahinter AVFS, kurz für eine adaptive Regelung von Spannung und Frequenz. Ab Werk ist die Kurve für jeden Prozessor fest eingebrannt. Sie enthält eine Sicherheitsreserve, damit auch das schwächste Exemplar einer Serie in jeder Lage stabil läuft.

Diese Reserve ist der Spielraum für Curve Optimizer. Laut der Hilfe von AMD überschreibt das Werkzeug die fest hinterlegte Kurve für den ganzen Prozessor oder für einzelne Kerne.

## Was Curve Optimizer verändert {#was-curve-optimizer-veraendert}

Curve Optimizer verschiebt die Kurve um eine Zahl von Stufen. Ein **negativer** Wert senkt die Spannung bei gleichem Takt, ein **positiver** hebt sie an. So beschreibt es auch MSI. Der Takt selbst wird nicht festgelegt. Den wählt der Prozessor weiter selbst.

Daraus folgen zwei Effekte, die zusammen den Reiz ausmachen:

- **Weniger Wärme und Strom bei gleichem Takt.** Weniger Spannung heißt weniger Leistungsaufnahme.
- **Oft sogar mehr Takt.** Weil der Prozessor seine Grenzen für Temperatur und Strom später erreicht, kann er höher boosten. MSI hat bei einem Ryzen 9 9950X3D mit Werten von -31 und -25 je Chiplet in Cinebench R23 rund 6 Prozent mehr Leistung gemessen als ab Werk.

Die Einstellung gibt es in drei Formen. Für **alle Kerne** gleich, je **Chiplet** oder je **einzelnem Kern**. Tom's Hardware rät für den Anfang zum gemeinsamen Wert. Das ist einfach und findet schnell einen sicheren Bereich. Der Wert je Kern lohnt sich danach, denn nicht jeder Kern ist gleich gut. Der schwächste Kern begrenzt den gemeinsamen Wert. Die besseren könnten mehr.

<Compare sides={[
["Ein Wert für alle Kerne", ["Schnell eingestellt und getestet", "Wenig Fehlerquellen", "Guter erster Schritt"], ["Der schwächste Kern bestimmt den Wert", "Spielraum der guten Kerne bleibt ungenutzt"]],
["Ein Wert je Kern", ["Jeder Kern bekommt so viel Absenkung, wie er verträgt", "Mehr Effizienz und Takt möglich"], ["Jeder Kern muss einzeln getestet werden", "Dauert Stunden bis Tage", "Ein instabiler Kern fällt nur auf, wenn genau er belastet wird"]]
]} />

Neben dem Wert von Hand bietet Ryzen Master laut AMD einen automatischen Modus. Er misst mit einem Belastungstest und schlägt Werte vor. AMD warnt dabei selbst: Die Werte beruhen nur auf diesem Test und seiner Dauer. Sie unverändert zu übernehmen, kann zu Instabilität führen. Behandle sie als Startpunkt und prüf sie mit deinen eigenen Anwendungen.

## Vorbereitung {#vorbereitung}

Bevor du anfängst, braucht es eine saubere Ausgangslage. Jede Änderung, die du sonst noch machst, macht die Fehlersuche schwerer.

<Checklist id="co-start" title="Vor dem ersten Wert" items={[
"BIOS aktuell, damit Fehler im Boost-Verhalten des Herstellers behoben sind",
"Speicher läuft mit dem Profil stabil, getestet mit MemTest86",
"Keine anderen Übertaktungen aktiv, auch kein manueller Takt",
"Temperaturen und Taktraten ab Werk notiert, als Vergleich",
"Ein Benchmark und ein Spiel ausgesucht, mit denen du vorher und nachher misst",
"Du weißt, wie du das BIOS zurücksetzt, falls der PC nicht mehr startet"
]} />

Wie du das BIOS zurücksetzt, steht unter [Kein Bild](/fehler/startprobleme/kein-bild/). Wie du die Speicherbasis prüfst, unter [Speicher-Timings von Hand einstellen und prüfen](/bauen/optimieren/speicher-timings/).

## Schritt für Schritt {#schritt-fuer-schritt}

Der Weg ist zweistufig. Erst ein gemeinsamer Wert, der sicher läuft. Dann, wenn du Zeit hast, die einzelnen Kerne.

<Flow title="Erst alle Kerne, dann einzeln" steps={[
["Mit -10 für alle Kerne beginnen", "So empfiehlt es auch Tom's Hardware. Starten, kurzer Test unter Last und im Leerlauf."],
["In kleinen Schritten weiter", "Jeweils ein paar Stufen mehr. Nach jedem Schritt testen, bei Fehlern eine Stufe zurück."],
["Sicheren gemeinsamen Wert festhalten", "Das ist die Basis. Mit ihr läuft jeder Kern."],
["Kerne einzeln ausreizen", "Nur einen Kern verändern, den Rest auf der Basis lassen. Dann diesen Kern gezielt belasten."],
["Am Ende lang testen", "Volllast, wenig Last und Leerlauf, über mehrere Tage im Alltag."]
]} />

Führ ein Protokoll mit Kern, Wert und Ergebnis. Nach einem BIOS-Update gehen die Werte oft verloren, und ohne Protokoll fängst du von vorn an.

Beim Testen je Kern ist entscheidend, dass genau dieser Kern belastet wird. Ein Test, der alle Kerne gleichzeitig auslastet, zeigt einen schwachen Kern nicht unbedingt. Programme, die eine Last nacheinander auf jeden einzelnen Kern legen, sind dafür besser geeignet. Achte bei jedem Test auf die Taktrate: Ein einzelner Kern unter Last taktet höher als alle zusammen.

## Instabilität bei wenig Last {#instabilitaet-bei-wenig-last}

Hier liegt die häufigste Falle. Viele prüfen ihre Einstellung mit einem langen Belastungstest auf allen Kernen. Der läuft fehlerfrei durch, und trotzdem stürzt der PC später ab, beim Surfen, beim Starten eines Programms oder sogar im Leerlauf.

Der Grund folgt aus der Kurve. Unter Volllast auf allen Kernen begrenzen Strom und Temperatur den Takt. Der Prozessor arbeitet dann im mittleren Teil seiner Kurve. Bei wenig Last ist das anders. Ein oder zwei Kerne bekommen dann den vollen Spielraum und takten bis an die Spitze, beim 9700X bis 5,5 GHz. Genau dort, am oberen Ende der Kurve, braucht der Kern die meiste Spannung. Eine Absenkung, die im mittleren Teil harmlos ist, kann dort zu viel sein.

Dazu kommen schnelle Wechsel. Bei wenig Last springen Kerne ständig zwischen Ruhe und hohem Takt. Auch diese Übergänge muss die abgesenkte Kurve sauber tragen. Ein Belastungstest, der die Kerne dauerhaft gleichmäßig auslastet, prüft das kaum.

<Causes title="Zeichen für zu viel Absenkung" items={[
["Absturz oder Neustart im Leerlauf oder beim Surfen", "oft", "Unter Volllast läuft alles, auf dem Desktop nicht.", "Werte der einzelnen Kerne lockern, mit Last auf einzelnen Kernen testen."],
["Bluescreen mit Hardwarefehler", "oft", "WHEA_UNCORRECTABLE_ERROR oder Einträge mit WHEA in der Ereignisanzeige.", "Microsoft nennt Übertakten als möglichen Auslöser und rät, es abzuschalten. Werte zurücknehmen."],
["Programme stürzen beim Start ab", "manchmal", "Einzelne Anwendungen schließen sich, ohne dass Windows abstürzt.", "Den Kern finden, auf dem es passiert, und dort lockern."],
["Freeze unter Volllast", "manchmal", "Bei Rendering oder Belastungstests friert das Bild ein.", "Gemeinsamen Wert zurücknehmen. Tom's Hardware nennt Freezes und Bluescreens unter hoher Last als typisches Bild."]
]} />

Microsoft beschreibt WHEA_UNCORRECTABLE_ERROR als meist hardwarebedingt, etwa durch Wärme, Speicher oder einen Prozessor mit Fehlern. Als erste Maßnahme nennt Microsoft, eine Übertaktung abzuschalten. Siehst du diesen Bluescreen nach dem Einstellen von Curve Optimizer, ist das der naheliegende Verdacht. Mehr zu diesem Bluescreen steht unter [Bluescreen](/fehler/abstuerze/bluescreen/).

<Example title="Stabil im Test, Absturz beim Lesen">

Ein Ryzen läuft mit -25 auf allen Kernen eine Stunde lang fehlerfrei durch einen Belastungstest. Zwei Tage später startet der PC beim Lesen einer Webseite neu. Die Ereignisanzeige zeigt einen WHEA-Eintrag.

Ein Test, der die Last nacheinander auf jeden einzelnen Kern legt, findet den Schuldigen nach kurzer Zeit: Ein Kern hält bei Einzellast nur -15. Mit diesem Wert für diesen Kern und -25 für den Rest läuft der PC seitdem ohne Absturz. Der lange Test auf allen Kernen hatte den Fehler nie zu sehen bekommen, weil dabei kein Kern so hoch taktete.

</Example>

## Wann es sich lohnt {#wann-es-sich-lohnt}

Curve Optimizer ist kein Pflichtprogramm. Ein Ryzen ab Werk ist stabil, effizient genug und für die meisten Spiele nicht das Limit. Es lohnt sich vor allem in drei Fällen:

- **Der Kühler ist knapp.** Weniger Spannung heißt weniger Wärme. Der Prozessor erreicht seine Temperaturgrenze später.
- **Du willst einen leisen PC.** Weniger Wärme heißt langsamere Lüfter bei gleicher Leistung.
- **Lange Volllast.** Bei Rendering oder Kompilieren bringt der höhere Takt unter gleicher Temperatur messbar etwas, wie das Beispiel von MSI zeigt.

Weniger lohnt es sich, wenn dein PC hauptsächlich Spiele in hoher Auflösung rechnet. Dort hängt die Bildrate an der Grafikkarte. Ob sich bei dir etwas geändert hat, zeigt nur eine Messung vorher und nachher, gemacht wie in [Frametimes selbst messen und auswerten](/grundlagen/leistung/frametimes-messen/).

<Rule text="Ein stabiler Belastungstest auf allen Kernen ist bei Curve Optimizer nur die halbe Prüfung. Die andere Hälfte ist der einzelne Kern bei wenig Last, und die bekommt man nur mit eigenem Test und ein paar Tagen Alltag zu sehen." />

Ist dir das zu viel Aufwand, bleibt der einfache Weg aus dem Grundartikel: ein vorsichtiger gemeinsamer Wert oder der Eco-Modus. Beides steht unter [Undervolting](/bauen/optimieren/undervolting/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Wie weit kann ich gehen?", "Das hängt vom einzelnen Prozessor ab, sogar von Kern zu Kern. Werte aus Foren sind nur ein Hinweis, was möglich sein kann. Verlass dich auf deine eigenen Tests, nicht auf die Zahl eines anderen."],
["Kann ich den Prozessor damit beschädigen?", "Weniger Spannung ist für den Chip eher schonend. Das reale Risiko sind Abstürze und Daten, die dabei verloren gehen, etwa ein nicht gespeichertes Dokument oder eine beschädigte Datei. Deshalb erst sichern, dann testen."],
["Brauche ich dafür Ryzen Master?", "Nein. Die Einstellung findest du auch im BIOS unter Precision Boost Overdrive. Ryzen Master ist bequem, um Werte unter Windows auszuprobieren. Für den Alltag trägst du die gefundenen Werte am besten fest im BIOS ein."]
]} />


---
title: "Frametimes selbst messen und auswerten"
published: 2026-12-21
description: "Werkzeuge, saubere Messläufe und was 1%-Lows wirklich bedeuten."
updated: 2026-12-21
related:
  - /grundlagen/leistung/fps-und-frametimes/
  - /fehler/leistung-und-temperatur/ruckler/
  - /grundlagen/leistung/benchmarks-lesen/
sources:
  - title: "NVIDIA: Benutzerhandbuch FrameView 1.1"
    url: "https://www.nvidia.com/content/dam/en-zz/Solutions/GeForce/technologies/frameview/frameview-user-guide-1-1-web.pdf"
  - title: "CapFrameX: Erklärung der Leistungskennzahlen"
    url: "https://www.capframex.com/blog/post/Explanation%20of%20different%20performance%20metrics"
  - title: "Intel: PresentMon"
    url: "https://game.intel.com/intel-presentmon/"
  - title: "Epic Games: Shader-Ruckler und wie Unreal Engine sie vermeidet"
    url: "https://www.unrealengine.com/en-US/tech-blog/game-engines-and-shader-stuttering-unreal-engines-solution-to-the-problem"
---

Der Grundartikel [FPS und Frametimes](/grundlagen/leistung/fps-und-frametimes/) erklärt, warum der Durchschnitt allein lügt. Hier geht es einen Schritt weiter: wie du selbst misst, was die Programme dabei eigentlich aufzeichnen, und wie du aus einer Datei mit zehntausend Zeilen eine Aussage machst, auf die du dich verlassen kannst.

Das lohnt sich in drei Fällen. Du willst wissen, ob eine Einstellung wirklich etwas bringt. Du suchst die Ursache für Ruckler. Oder du hast aufgerüstet und willst sehen, ob sich das Geld gelohnt hat. In allen drei Fällen ist eine eigene Messung mehr wert als jeder fremde Test, weil sie dein Spiel, deine Einstellungen und deinen PC zeigt.

<Facts items={[
["Werkzeuge", "PresentMon, FrameView, CapFrameX", "alle kostenlos"],
["Länge je Lauf", "30 bis 60 Sekunden", "immer dieselbe Strecke"],
["Läufe", "mindestens drei", "den ersten zum Aufwärmen"],
["Wichtigste Regel", "Nur Gleiches vergleichen", "gleiches Werkzeug, gleiche Methode"]
]} />

## Was ein Messprogramm sieht {#was-ein-messprogramm-sieht}

Ein Spiel rechnet ein Bild und übergibt es dann an Windows mit einem Aufruf namens **Present**. Messprogramme wie PresentMon hängen sich an genau diese Stelle. Sie schreiben für jedes einzelne Bild auf, wann der Aufruf kam. Aus den Abständen zwischen zwei Aufrufen entsteht die Frametime.

Dabei gibt es zwei Zeitpunkte, die nicht dasselbe sind. Das Handbuch von NVIDIA zu FrameView beschreibt sie so:

- **Abstand zwischen zwei Present-Aufrufen,** in den Dateien meist `MsBetweenPresents`. Er wird am Anfang der Kette gemessen und beschreibt, wie schnell das Spiel Bilder fertig rechnet.
- **Abstand zwischen zwei Bildwechseln am Bildschirm,** meist `MsBetweenDisplayChange`. Er wird am Ende der Kette gemessen und beschreibt, wann die Bilder tatsächlich angezeigt wurden.

Ohne Begrenzung und ohne Synchronisation liegen beide Werte dicht beieinander. Mit VSync, einem FPS-Limit oder Frame Generation können sie auseinanderlaufen. Dann ist der zweite Wert näher an dem, was du siehst. Der erste ist näher an dem, was das Spiel leistet. Für die Frage „fühlt es sich rund an“ schau auf die angezeigten Bilder. Für die Frage „ist die neue Karte schneller“ auf die gerechneten.

Aus jeder Frametime lässt sich eine Bildrate rechnen: 1.000 geteilt durch die Millisekunden. 8,3 ms entsprechen 120 FPS, 25 ms entsprechen 40 FPS. Viele Programme zeigen beides. Rechne im Kopf lieber in Millisekunden, denn dort addieren sich Verzögerungen ehrlich. Ein Hänger von 50 ms ist ein Hänger von 50 ms, egal wie hoch der Durchschnitt war.

## Werkzeuge {#werkzeuge}

Die verbreiteten Programme bauen auf demselben Grundprinzip auf, unterscheiden sich aber in Bedienung und Auswertung.

<Matrix title="Drei Werkzeuge im Vergleich" corner="Programm" cols={["Aufzeichnung als Datei", "Auswertung eingebaut", "Besonderheit"]} rows={[
["Intel PresentMon", "ja", "teils", "Kennzahl GPU Busy, offener Quelltext, auch für Karten anderer Hersteller"],
["NVIDIA FrameView", "ja", "teils", "Start und Stopp per Taste, Zusammenfassung und Einzelbilder als zwei Dateien"],
["CapFrameX", "ja", "ja", "Ausführliche Auswertung, mehrere Methoden für 1%-Lows wählbar"]
]} note="PresentMon unterstützt laut Intel DirectX 9 bis 12, OpenGL und Vulkan unter Windows 10 und 11. Für eigene Auswertungen kannst du die Dateien auch in eine Tabelle laden." />

**PresentMon** stammt von Intel und ist quelloffen. Neben Frametimes zeigt es eine Kennzahl namens GPU Busy. Laut Intel zeigt sie das Verhältnis zwischen CPU und GPU in Echtzeit und hilft so, den Engpass zu finden. PresentMon funktioniert auch mit Grafikkarten anderer Hersteller.

**FrameView** stammt von NVIDIA. Eine Aufnahme startest und stoppst du mit Rollen oder F10. Du kannst auch eine feste Dauer einstellen, dann endet die Aufnahme nach dieser Zeit von selbst. FrameView schreibt zwei Dateien: eine Zusammenfassung und ein Protokoll mit jedem einzelnen Bild.

**CapFrameX** ist auf die Auswertung spezialisiert. Es rechnet Kennzahlen nach mehreren Methoden und zeigt Kurven und Verteilungen. Gerade für den Vergleich mehrerer Läufe ist das bequem.

Welches du nimmst, ist zweitrangig. Wichtig ist, dass du für einen Vergleich immer dasselbe Programm mit derselben Einstellung nutzt. Warum, steht unten bei den 1%-Lows.

## Eine saubere Messung {#eine-saubere-messung}

Die häufigste Fehlerquelle ist nicht das Programm, sondern der Ablauf. Zwei Läufe, die sich in Kleinigkeiten unterscheiden, liefern verschiedene Zahlen, auch wenn sich am PC nichts geändert hat.

<Flow title="Ablauf für einen Messlauf" steps={[
["Strecke festlegen", "30 bis 60 Sekunden, die du jedes Mal gleich laufen kannst. Ein eingebauter Benchmark ist am einfachsten, eine feste Route im Spiel realistischer."],
["Umgebung festhalten", "Auflösung, Details, Upscaling, Treiberversion, Hintergrundprogramme. Schreib es auf oder benenn die Datei danach."],
["Aufwärmen", "Einen Lauf machen und verwerfen. Dabei werden Shader übersetzt und Daten geladen."],
["Drei Läufe aufnehmen", "Ohne Pause dazwischen, ohne andere Programme zu öffnen."],
["Ladebildschirme und Menüs ausschließen", "Sie gehören nicht zur Szene und verfälschen die Kennzahlen."]
]} />

Der Aufwärmlauf hat einen guten Grund. Viele Spiele übersetzen Shader erst, wenn ein Effekt zum ersten Mal auftaucht. Epic beschreibt das für die Unreal Engine: Der erste Einsatz eines Shaders kann zu sehr langen Einzelbildern führen, spätere nicht mehr. Der Treiber speichert die übersetzten Shader auf der Festplatte. Nach einem Treiberupdate wird dieser Speicher geleert. Wer direkt nach einem Update misst, misst also teilweise das Übersetzen.

Auch das Handbuch zu FrameView rät, Ladebildschirme, Menüs und große Ausreißer aus den Daten für Perzentile herauszunehmen. Ein Hänger beim Laden eines neuen Gebiets ist ein echtes Problem, aber ein anderes als die Frage, wie flüssig eine Szene läuft. Miss beides getrennt.

<Checklist id="messlauf" title="Vor jeder Messreihe" items={[
"Gleiche Auflösung, Details und Upscaling wie im Vergleichslauf",
"Gleiche Treiberversion, sonst zuerst aufwärmen",
"Browser, Startprogramme und Aufnahmesoftware geschlossen",
"PC hat sich nach dem Start einige Minuten beruhigt",
"Gleiche Raumtemperatur, Seitenteil so wie im Alltag",
"Dateiname mit Grafikkarte, Spiel und Einstellung"
]} />

## Kennzahlen richtig lesen {#kennzahlen-richtig-lesen}

Aus den Frametimes rechnen die Programme ein paar wenige Zahlen. Jede beantwortet eine andere Frage.

**Durchschnitt.** Wie viele Bilder pro Sekunde im Mittel. Er sagt nichts über Gleichmäßigkeit.

**Perzentile.** Das 99. Perzentil der Frametimes ist der Wert, unter dem 99 von 100 Bildern liegen. Ein Bild von 100 ist langsamer. In FPS umgerechnet heißt das oft P1. FrameView beschreibt es so: 99 Prozent der Bilder erreichen mindestens diese Bildrate. Perzentile zählen Bilder, nicht Zeit.

**1%-Lows.** Hier wird es unübersichtlich, denn der Begriff wird verschieden berechnet. CapFrameX beschreibt zwei Methoden:

<Compare sides={[
["Durchschnitt des langsamsten Prozents", ["Leicht zu verstehen: die langsamsten 10 von 1.000 Bildern, gemittelt", "Jeder einzelne Ausreißer fließt voll ein"], ["Ein einziger Hänger kann den Wert stark drücken"]],
["Integral über die Zeit", ["Frametimes von langsam nach schnell aufaddieren, bis 1 Prozent der Messzeit erreicht ist", "Gewichtet nach Zeit statt nach Zahl der Bilder"], ["Schwerer nachzurechnen", "Ergibt andere Zahlen als die erste Methode"]]
]} />

Beide Methoden sind vertretbar. Sie liefern aber für dieselbe Messung verschiedene Werte. Deshalb sind 1%-Lows aus zwei verschiedenen Programmen oder zwei Tests verschiedener Redaktionen nicht direkt vergleichbar. Innerhalb deiner eigenen Messreihe, mit einem Programm und einer Methode, sind sie es.

**0,1%-Lows.** Sie schauen auf das langsamste Tausendstel. Das klingt genauer, ist aber wackliger. CapFrameX weist darauf hin, dass ein einzelner zufälliger Ausreißer den Wert zwischen zwei Läufen verändern kann. Für Hardwarevergleiche taugt er deshalb wenig. Und es braucht genug Bilder: Ein Lauf von 60 Sekunden mit 120 FPS hat rund 7.200 Bilder. Das langsamste Tausendstel sind dann gerade sieben Bilder.

<Myths items={[
["Höhere 1%-Lows heißen immer weniger Ruckler", "teils", "Meist ja. Aber zwei Programme rechnen sie verschieden, und ein einzelner Ausreißer kann den Wert bewegen. Schau dir zusätzlich die Kurve an."],
["Das Minimum ist die ehrlichste Zahl", "falsch", "Das Minimum ist ein einziges Bild. Es hängt vom Zufall ab, etwa vom Moment, in dem Windows im Hintergrund etwas tut. Perzentile sind stabiler."],
["Mehr Nachkommastellen bedeuten mehr Genauigkeit", "falsch", "Die Messung schwankt von Lauf zu Lauf stärker als die zweite Nachkommastelle. Runde auf ganze FPS und vergleiche nur, was über die Schwankung hinausgeht."]
]} />

## Die Kurve deuten {#die-kurve-deuten}

Zahlen fassen zusammen, die Kurve zeigt, was passiert ist. Trag die Frametimes über die Zeit auf. Eine ruhige, flache Linie ist das Ziel. Abweichungen haben typische Formen, und jede deutet auf eine andere Ursache.

<Tabs tabs={[
["Einzelne Nadeln an neuen Orten", ["Hohe Spitzen, wenn ein neuer Bereich oder Effekt auftaucht", "Beim zweiten Lauf an derselben Stelle kleiner oder weg", "Typisch für Shader, die erst beim ersten Einsatz übersetzt werden, oder für Daten, die nachgeladen werden", "Aufwärmlauf prüfen, Shader-Vorbereitung im Spiel abwarten"]],
["Nadeln in festen Abständen", ["Spitzen alle paar Sekunden, unabhängig von der Szene", "Oft ein Programm im Hintergrund, etwa Überwachung, Beleuchtungssoftware oder Sicherung", "Alles beenden und einzeln wieder zuschalten"]],
["Breites, unruhiges Band", ["Die Linie zittert dauerhaft zwischen zwei Werten", "Häufig in vollen Szenen mit vielen Figuren", "Spricht eher für einen Engpass beim Prozessor, prüf GPU Busy oder die Auslastung der Karte"]],
["Treppe nach oben", ["Die Frametimes werden über Minuten langsam schlechter", "Typisch für Wärme, die die Leistung drosselt, oder einen volllaufenden Grafikspeicher", "Temperaturen mitschreiben, Texturen eine Stufe senken"]]
]} />

Die Kennzahl **GPU Busy** aus PresentMon hilft bei der Frage, wer bremst. Sie gibt an, wie lange die Grafikkarte an einem Bild beschäftigt war. Liegt dieser Wert dicht an der Frametime, ist die Karte ausgelastet. Liegt er deutlich darunter, wartet die Karte auf etwas anderes, meist auf den Prozessor. Das ist dieselbe Frage wie im Artikel [Flaschenhals](/grundlagen/leistung/flaschenhals/), nur Bild für Bild beantwortet.

## Zwei Messungen vergleichen {#zwei-messungen-vergleichen}

Am Ende willst du meist wissen: Ist A besser als B? Dafür brauchst du eine Vorstellung davon, wie stark deine Messung schwankt, auch wenn sich nichts ändert.

Die Methode ist einfach. Miss denselben Zustand dreimal. Der Abstand zwischen dem besten und dem schlechtesten Lauf ist deine Streuung. Ein Unterschied zwischen A und B, der kleiner ist als diese Streuung, ist kein Unterschied. Er ist Rauschen. Erst was deutlich darüber liegt, kannst du einer Änderung zuschreiben.

<Example title="Neues Speicherprofil, drei Prozent besser?">

Nach dem Einschalten eines schnelleren Speicherprofils zeigt ein Lauf 3 Prozent mehr Durchschnitt und deutlich bessere 1%-Lows. Die Freude ist groß.

Drei Läufe je Zustand zeigen ein anderes Bild. Beim Durchschnitt liegen die Läufe ohne und mit Profil so weit auseinander, dass sie sich überschneiden. Bei den 1%-Lows liegen dagegen alle drei Läufe mit Profil über allen drei Läufen ohne. Das Ergebnis: Der Durchschnitt hat sich nicht messbar verändert, die Gleichmäßigkeit schon. Das Profil hat sich trotzdem gelohnt, nur an anderer Stelle als gedacht.

</Example>

Noch drei Hinweise für saubere Vergleiche:

- **Nur eine Sache ändern.** Wer Treiber, Einstellung und Speicherprofil gleichzeitig ändert, weiß hinterher nicht, was gewirkt hat.
- **Reihenfolge wechseln.** Miss A, B, A, B statt A, A, A, B, B, B. Dann fällt auf, ob sich der PC über die Zeit verändert, etwa durch Wärme.
- **Die Kurve neben die Zahl legen.** Zwei Läufe mit gleichen 1%-Lows können ganz verschieden aussehen: einmal viele kleine Unruhen, einmal ein einziger großer Hänger.

<Rule text="Eine Messung ohne Wiederholung ist eine Anekdote. Erst wenn der Unterschied größer ist als die Schwankung zwischen deinen eigenen Läufen, hast du ein Ergebnis." />

Findest du regelmäßige Nadeln und weißt nicht, woher sie kommen, hilft die Ursachensuche unter [Ruckler trotz hoher FPS](/fehler/leistung-und-temperatur/ruckler/). Wie fremde Tests mit denselben Kennzahlen arbeiten, steht unter [Benchmarks richtig lesen](/grundlagen/leistung/benchmarks-lesen/).

---
title: "PC für lokale KI"
published: 2026-12-21
description: "Sprachmodelle auf dem eigenen Rechner: warum der Grafikspeicher alles entscheidet."
updated: 2026-12-21
related:
  - /grundlagen/leistung/vram/
  - /kaufen/kaufberatung/grafikkarte-kaufen/
  - /kaufen/planung/aufruestbar-planen/
sources:
  - title: "Hugging Face: Grundlagen der Quantisierung"
    url: "https://huggingface.co/docs/transformers/quantization/concept_guide"
  - title: "Ollama: Häufige Fragen, Abschnitt GPU und Speicher"
    url: "https://docs.ollama.com/faq"
---

Ein Sprachmodell auf dem eigenen PC hat Vorteile: Deine Texte verlassen den Rechner nicht, und es kostet nach dem Kauf nichts mehr. Ob es flüssig läuft, entscheidet fast nur ein Wert: wie viel Grafikspeicher deine Karte hat. Rechenleistung ist zweitrangig. Wer für KI einen PC plant, plant deshalb rückwärts vom VRAM.

## Was ein Modell im Speicher braucht {#was-ein-modell-im-speicher-braucht}

Ein Modell besteht aus Milliarden Zahlen, den Gewichten. Jede davon muss beim Antworten aus dem Speicher gelesen werden, immer wieder. Wie viel Platz ein Modell braucht, ergibt sich deshalb aus zwei Angaben: der Zahl der Parameter und der Genauigkeit, mit der jede Zahl gespeichert ist.

- Mit 16 Bit, etwa im Format bf16, belegt jede Zahl 2 Byte.
- Mit 8 Bit ist es 1 Byte.
- Mit 4 Bit passen zwei Zahlen in ein Byte.

Dieses Verkleinern heißt **Quantisierung**. Es kostet etwas Genauigkeit, bei 4 Bit mehr als bei 8 Bit. Gute Verfahren gleichen das teilweise aus. Für den Hausgebrauch sind 4-Bit-Fassungen der übliche Kompromiss.

<Bars title="Gewichte eines Modells mit 8 Milliarden Parametern" unit=" GB" rows={[["16 Bit", 16], ["8 Bit", 8], ["4 Bit", 4]]} note="Rechnung: Parameter mal Byte pro Zahl. Dazu kommt Speicher für den Gesprächsverlauf, den Kontext. Der Wert ist also eine Untergrenze." />

Zu den Gewichten kommt der **Kontext**, also alles, was das Modell sich aus dem laufenden Gespräch merkt. Je länger der Kontext, desto mehr Speicher. Bei Ollama steht der Kontext ab Werk auf 4.096 Token. Stellst du ihn höher, wächst der Bedarf mit.

## Grafikspeicher zuerst {#grafikspeicher-zuerst}

Beim Erzeugen von Text ist oft der Speicher der Engpass und nicht die Rechenleistung. Der Chip wartet dann darauf, dass die Gewichte ankommen. Deshalb hilft Quantisierung doppelt: Ein 4-Bit-Modell muss nur ein Viertel der Daten eines 16-Bit-Modells lesen. Und deshalb ist es so wichtig, wo die Gewichte liegen.

Passt ein Modell nicht ganz in den Grafikspeicher, legen Programme wie Ollama einen Teil in den normalen Arbeitsspeicher. Das funktioniert, aber der Teil im Arbeitsspeicher wird vom Prozessor über den viel langsameren Weg verarbeitet. Die Antwort kommt dann spürbar zäher.

<Compare sides={[
["Ganz im Grafikspeicher", ["Antworten kommen flüssig", "Die Karte arbeitet ohne Wartezeit auf den Arbeitsspeicher", "In Ollama steht dann 100% GPU"], []],
["Aufgeteilt auf GPU und CPU", [], ["Läuft, aber deutlich langsamer", "Ein Teil der Arbeit hängt am Prozessor und am Arbeitsspeicher", "In Ollama steht dann etwa 48%/52% CPU/GPU"]]
]} />

Daraus folgt die wichtigste Kaufregel: Für KI ist eine Karte mit mehr Grafikspeicher oft die bessere Wahl als eine schnellere mit weniger. Das ist das Gegenteil der Regel für Spiele, wo erst der Chip und dann der Speicher kommt. Warum VRAM sich nicht nachrüsten lässt, steht unter [Wie viel VRAM ist genug?](/grundlagen/leistung/vram/).

<Flow title="So prüfst du, ob ein Modell passt" steps={[
["Modell laden", "Zum Beispiel mit ollama run und dem Namen des Modells."],
["Im zweiten Fenster ollama ps aufrufen", "Die Spalte PROCESSOR zeigt, wo das Modell liegt."],
["100% GPU ablesen", "Dann passt es. Steht dort ein Anteil CPU, ist es zu groß."],
["Kleiner wählen", "Eine kleinere Größe oder eine stärkere Quantisierung probieren."]
]} />

Teste das, bevor du kaufst, wenn du kannst. Viele Modelle gibt es in mehreren Größen. Die Rechnung oben zeigt, in welcher Größenordnung du landest. Wie viel der Kontext tatsächlich dazu braucht, siehst du erst im Betrieb.

## Was der Rest beiträgt {#was-der-rest-beitraegt}

Der Prozessor spielt eine kleine Rolle, solange das Modell ganz in der Grafikkarte liegt. Wichtig wird er erst, wenn Teile ausgelagert werden. Dann zählt auch der Arbeitsspeicher: Er muss das ausgelagerte Stück aufnehmen können, zusätzlich zu Windows und den offenen Programmen.

<Decide question="Was willst du mit dem Modell machen?" options={[
["Ausprobieren, kurze Fragen, Texte zusammenfassen", "Kleine Modelle in 4 Bit", "Eine Grafikkarte, die schon im PC steckt, reicht oft. Prüf mit ollama ps, ob das Modell ganz hineinpasst."],
["Regelmäßig arbeiten, längere Texte, Programmieren", "So viel Grafikspeicher wie das Budget erlaubt", "Größere Modelle und längerer Kontext wollen Platz. Hier entscheidet der VRAM über den Kauf.", "/kaufen/kaufberatung/grafikkarte-kaufen/", "Grafikkarte kaufen"],
["Sehr große Modelle", "Grenzen eines Spiele-PCs beachten", "Was nicht in eine Karte passt, läuft geteilt und langsam. Plane genug Arbeitsspeicher und Geduld ein."]
]} />

Dazu ein paar Punkte, die bei der Planung helfen:

- **SSD:** Modelle sind große Dateien, schnell mehrere Gigabyte pro Stück. Wer mehrere behalten will, braucht Platz.
- **Netzteil:** Eine Grafikkarte unter Dauerlast zieht lange viel Strom. Die Reserve aus [Netzteil kaufen](/kaufen/kaufberatung/netzteil-kaufen/) gilt hier erst recht.
- **Software:** Prüf vor dem Kauf in der Dokumentation deines Programms, ob es deine Grafikkarte unterstützt.

<Faq items={[
["Brauche ich eine Grafikkarte überhaupt?", "Nein, Modelle laufen auch nur auf dem Prozessor. Für kurze Antworten mit kleinen Modellen kann das reichen. Flüssig wird es mit einer Grafikkarte, in die das Modell ganz hineinpasst."],
["Hilft eine zweite Grafikkarte?", "Ollama verteilt ein Modell auf mehrere Karten, wenn es nicht in eine passt. Das ist eine Lösung für Fortgeschrittene, mit eigenen Anforderungen an Board, Netzteil und Gehäuse."],
["Bleibt das Modell im Speicher, wenn ich nichts frage?", "Bei Ollama ab Werk fünf Minuten lang. Danach wird es entladen und der Grafikspeicher ist wieder frei für Spiele."]
]} />

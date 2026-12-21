---
title: "Sockel und Chipsatz"
published: 2026-12-20
description: "Welche CPU auf welches Mainboard passt und wann ein BIOS-Update nötig ist."
updated: 2026-12-21
related:
  - /grundlagen/komponenten/prozessor/
  - /kaufen/kaufberatung/mainboard-kaufen/
  - /bauen/erster-start/bios-update/
sources:
  - title: "AMD: AM5 wird bis 2029 unterstützt"
    url: "https://amd.com/en/blogs/2026/amd-computex-2026-10-years-of-am4-am5-support-through.html"
  - title: "heise: Neue Desktop-Prozessoren kommen erst 2027"
    url: "https://www.heise.de/news/Durststrecke-Neue-Desktop-Prozessoren-kommen-erst-2027-11316246.html"
  - title: "AMD: Chipsätze für Sockel AM5"
    url: "https://www.amd.com/en/products/processors/chipsets/am5.html"
  - title: "Intel: Core Ultra 200S und Chipsätze der 800er-Serie, Übersicht"
    url: "https://cdrdv2-public.intel.com/874110/intel-core-ultra-200s-series-processors-800-series-chipset-brief-public.pdf"
---

Der neue Prozessor sitzt im Sockel, der Hebel ist unten, alles passt mechanisch. Trotzdem bleibt der Bildschirm schwarz. Defekt ist nichts. Das Board kennt die CPU nur noch nicht, weil auf ihm ein BIOS von vor ihrer Zeit läuft. Das ist der häufigste Grund, warum eine CPU „passt“ und trotzdem nicht läuft.

Ob eine CPU auf ein Mainboard passt, entscheiden drei Dinge. Alle drei müssen stimmen:

<Flow title="Die drei Prüfungen" steps={[
["Sockel: passt sie mechanisch?", "Steht bei CPU und Board im Datenblatt und muss exakt gleich heißen."],
["Chipsatz: ist sie vorgesehen?", "Gleicher Sockel heißt nicht automatisch gleiche Unterstützung."],
["BIOS: kennt das Board sie schon?", "Neue Prozessoren brauchen oft eine neuere Version als die, mit der das Board geliefert wurde."]
]} />

## Sockel bestimmen {#sockel-bestimmen}

| Sockel | Prozessoren | RAM | Lage Ende 2026 |
| --- | --- | --- | --- |
| <GlossaryTooltip termKey="am5">AM5</GlossaryTooltip> | Ryzen 7000, 8000G, 9000 | DDR5 | Aktuell, AMD sagt neue CPUs bis 2029 zu |
| AM4 | Ryzen 1000 bis 5000 | DDR4 | Ausgereift, wegen billigerem DDR4 wieder gefragt |
| LGA1851 | Core Ultra 200S | DDR5 | Aktuell, für den Nachfolger wird ein neuer Sockel erwartet |
| LGA1700 | Core 12. bis 14. Generation | DDR4 oder DDR5 | Auslaufend |

Deinen eigenen Sockel findest du ohne Aufschrauben heraus. Öffne den Task-Manager mit <kbd>Strg</kbd> + <kbd>Umschalt</kbd> + <kbd>Esc</kbd>, geh auf Leistung und lies den Namen der CPU ab. Mit dem Namen findest du den Sockel auf der Herstellerseite.

<Figure scene="cpu-unterseite" alt="Unterseite eines Prozessors mit Kontaktflächen" caption="Bei AM5 und Intel sitzen die Federn im Mainboard. Die CPU hat nur flache Kontakte. Bei AM4 war es umgekehrt, dort hat die CPU die Stifte." />

Mit Gewalt geht übrigens nichts: Kerben und Markierung verhindern, dass eine CPU in den falschen Sockel passt. Wer trotzdem drückt, verbiegt Kontakte.

### Wie lange ein Sockel lebt {#wie-lange-ein-sockel-lebt}

Ein Sockel bestimmt nicht nur, was heute passt, sondern auch, was du in drei Jahren noch einsetzen kannst. Die beiden Hersteller gehen damit sehr unterschiedlich um.

<Timeline title="Desktop-Sockel der letzten Jahre" note="Jahr der ersten Prozessoren für den Sockel." items={[
["2017", "AMD AM4", "Lief über fünf Prozessorgenerationen. Viele Boards von damals nehmen nach einem BIOS-Update noch Prozessoren von 2022 auf."],
["2021", "Intel LGA 1700", "Drei Generationen, DDR4 oder DDR5 je nach Board. Seit 2024 ohne Nachfolger auf diesem Sockel."],
["2022", "AMD AM5", "Nur DDR5. AMD hat neue Prozessoren für diesen Sockel über mehrere Jahre zugesagt."],
["2024", "Intel LGA 1851", "Sockel der Core-Ultra-Prozessoren, nur DDR5. Kühler für LGA 1700 passen weiter."]
]} />

Für die Planung heißt das: Bei AMD ist ein späterer Prozessortausch auf demselben Board realistisch. Bei Intel solltest du davon ausgehen, dass mit dem nächsten Prozessor auch ein neues Board fällig wird. Den Kühler kannst du oft mitnehmen: AM5 nutzt dieselben Halterungen wie AM4, LGA 1851 dieselben wie LGA 1700. Für ältere Sockel bieten viele Kühlerhersteller Umrüstsätze an. Wie du das in die Kaufentscheidung einbeziehst, steht unter [Aufrüstbar planen](/kaufen/planung/aufruestbar-planen/).

## Was der Chipsatz festlegt {#was-der-chipsatz-festlegt}

Der <GlossaryTooltip termKey="chipsatz">Chipsatz</GlossaryTooltip> bestimmt Zahl und Tempo der Anschlüsse und was du verstellen darfst. Der Buchstabe sagt dabei mehr als die Zahl dahinter. Die Zahl nennt die Generation, der Buchstabe die Klasse.

| | Einstieg | Mittelklasse | Oberklasse |
| --- | --- | --- | --- |
| AMD AM5 | A620, B840 | B650, B850 | X870, X870E |
| Intel LGA1851 | H810 | B860 | Z890 |
| CPU übertakten | nein | AMD ja, Intel nein | ja |
| RAM-Profil nutzen | teilweise | ja | ja |

Bei Intel braucht das Übertakten der CPU zusätzlich einen Prozessor mit K im Namen. Für die meisten PCs ist die Mittelklasse richtig. Die Oberklasse lohnt sich, wenn du viele schnelle SSDs, USB4 oder bei Intel das Übertakten brauchst.

Wer genauer hinschaut, sieht, dass die Grenzen innerhalb der aktuellen Generation feiner verlaufen. So beschreiben AMD und Intel ihre Chipsätze:

<Tabs title="Aktuelle Chipsätze laut Hersteller" note="Angaben von AMD und Intel. Was ein einzelnes Board davon tatsächlich verbaut, steht in dessen Datenblatt." tabs={[
["AMD AM5", ["X870 und X870E: Grafikkarte und eine M.2-SSD mit PCIe 5.0, USB4 ist Pflicht", "B850: M.2-SSD mit PCIe 5.0, Grafikkarte mit PCIe 4.0, USB4 freiwillig, CPU-Übertakten erlaubt", "B840: Grafikkarte und M.2 mit PCIe 4.0, CPU-Übertakten nicht erlaubt, RAM-Übertakten schon", "A620: Grafikkarte und M.2 mit PCIe 4.0, CPU-Übertakten nicht erlaubt, RAM-Übertakten schon"]],
["Intel LGA1851", ["Z890: CPU und RAM übertaktbar, bis zu 24 PCIe-4.0-Lanes am Chipsatz, Verbindung zur CPU mit acht Lanes", "B860: RAM übertaktbar, CPU nicht, bis zu 14 Lanes am Chipsatz, Verbindung zur CPU mit vier Lanes", "H810: weder CPU noch RAM übertaktbar, 8 Lanes am Chipsatz, Verbindung zur CPU mit vier Lanes", "Grafikkarte bei allen dreien mit PCIe 5.0 x16, eine M.2-SSD mit PCIe 5.0 an der CPU ab B860"]]
]} />

Zwei Dinge fallen auf. Bei AMD heißt B nicht automatisch Übertakten, der B840 erlaubt es nicht. Und bei Intel schaltet erst der B860 das Speicherprofil frei, das beim H810 fehlt. Wer ein günstiges Board mit Speicherprofil will, schaut deshalb auf diese Zeile.

Ein Board mit älterem Chipsatz ist trotzdem kein schlechter Kauf. Sitzt derselbe Sockel darauf und ist das BIOS aktuell, läuft die neue CPU genauso schnell. Du verzichtest höchstens auf neuere Anschlüsse. Zwei Boards mit demselben Chipsatz können sich übrigens stark unterscheiden, denn der Hersteller entscheidet, wie viele der möglichen Anschlüsse er tatsächlich verbaut. Welche Extras ihr Geld wert sind, steht unter [Mainboard kaufen](/kaufen/kaufberatung/mainboard-kaufen/).

## CPU-Supportliste prüfen {#cpu-supportliste-pruefen}

Bleibt die dritte Prüfung, an der der Fall vom Anfang gescheitert ist. Jeder Hersteller führt für jedes Board eine Liste. So liest du sie:

1. Produktseite des Boards öffnen, exakte Bezeichnung samt Revision beachten.
2. Unter Support den Punkt "CPU Support" wählen.
3. Deine CPU suchen und in der Spalte "BIOS" oder "Since Version" nachsehen.
4. Mit der Version vergleichen, die auf dem Karton oder dem Aufkleber am BIOS-Chip steht.

<Decide question="Das Board ist älter als die nötige BIOS-Version. Und jetzt?" options={[
["Das Board hat BIOS Flashback", "Kein Problem", "Damit spielst du das Update per USB-Stick auf, ganz ohne CPU. Achte auf eine Taste an der Rückseite.", "/bauen/erster-start/bios-update/#bios-flashback", "BIOS Flashback"],
["Ich habe noch eine alte CPU", "Erst updaten, dann tauschen", "Starte den PC mit der alten CPU, aktualisiere das BIOS und bau danach um.", "/bauen/erster-start/bios-update/", "BIOS aktualisieren"],
["Weder noch", "Händler fragen", "Viele Händler aktualisieren das Board vor dem Versand, manche kostenlos. Oder du nimmst ein Board mit Flashback.", "/kaufen/kaufberatung/mainboard-kaufen/", "Mainboard kaufen"]
]} />

Der [PC-Planer](/planer/) prüft Sockel und RAM-Typ für dich. Die BIOS-Version musst du selbst nachsehen, weil sie sich laufend ändert.

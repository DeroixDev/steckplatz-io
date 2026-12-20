---
title: "Sockel und Chipsatz"
description: "Welche CPU auf welches Mainboard passt und wann ein BIOS-Update nötig ist."
updated: 2026-12-20
related:
  - /grundlagen/komponenten/prozessor/
  - /kaufen/kaufberatung/mainboard-kaufen/
  - /bauen/erster-start/bios-update/
sources:
  - title: "AMD: AM5 wird bis 2029 unterstützt"
    url: "https://amd.com/en/blogs/2026/amd-computex-2026-10-years-of-am4-am5-support-through.html"
  - title: "heise: Neue Desktop-Prozessoren kommen erst 2027"
    url: "https://www.heise.de/news/Durststrecke-Neue-Desktop-Prozessoren-kommen-erst-2027-11316246.html"
---

Ob eine CPU auf ein Mainboard passt, entscheiden drei Dinge in dieser Reihenfolge: der Sockel, der Chipsatz und die BIOS-Version. Alle drei müssen stimmen.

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

<Figure scene="cpu-unterseite" alt="Unterseite eines Prozessors mit Kontaktflächen" caption="Bei AM5 und Intel sitzen die Federn im Mainboard. Die CPU hat nur flache Kontakte." />

## Was der Chipsatz festlegt {#was-der-chipsatz-festlegt}

Der <GlossaryTooltip termKey="chipsatz">Chipsatz</GlossaryTooltip> bestimmt Zahl und Tempo der Anschlüsse und was du verstellen darfst.

| | Einstieg | Mittelklasse | Oberklasse |
| --- | --- | --- | --- |
| AMD AM5 | A620 | B650, B850 | X870, X870E |
| Intel LGA1851 | H810 | B860 | Z890 |
| CPU übertakten | nein | AMD ja, Intel nein | ja |
| RAM-Profil nutzen | teilweise | ja | ja |

Für die meisten PCs ist die Mittelklasse richtig. Die Oberklasse lohnt sich, wenn du viele schnelle SSDs, USB4 oder bei Intel das Übertakten brauchst. Welche Extras ihr Geld wert sind, steht unter [Mainboard kaufen](/kaufen/kaufberatung/mainboard-kaufen/).

## CPU-Supportliste prüfen {#cpu-supportliste-pruefen}

Jeder Hersteller führt für jedes Board eine Liste. So liest du sie:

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

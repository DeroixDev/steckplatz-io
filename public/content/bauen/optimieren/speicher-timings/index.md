---
title: "Speicher-Timings von Hand einstellen und prüfen"
published: 2026-12-21
description: "Was die Zahlen bedeuten, in welcher Reihenfolge du vorgehst und wie du Stabilität wirklich nachweist."
updated: 2026-12-21
related:
  - /bauen/optimieren/uebertakten/
  - /grundlagen/komponenten/arbeitsspeicher/
  - /bauen/erster-start/stabilitaetstest/
sources:
  - title: "Kingston: CAS-Latenz und RAM-Timings erklärt"
    url: "https://www.kingston.com/en/blog/gaming/cas-latency-cl-ram-timing-explained"
  - title: "AMD: Ryzen 7 9700X, technische Daten mit Speichertakt je Bestückung"
    url: "https://www.amd.com/en/products/processors/desktops/ryzen/9000-series/amd-ryzen-7-9700X.html"
  - title: "AMD: EXPO und Hinweis zur Garantie beim Übertakten"
    url: "https://www.amd.com/en/products/processors/technologies/expo.html"
  - title: "Tom's Hardware: AMD begrenzt die SoC-Spannung bei Ryzen 7000"
    url: "https://www.tomshardware.com/news/amd-issues-follow-up-statement-on-ryzen-burnout-issues-limits-soc-voltages"
  - title: "PassMark: MemTest86, Laufzeit und Zahl der Durchgänge"
    url: "https://memtest86.com/tech_execution-time.html"
  - title: "Microsoft: Fehlerprüfung 0x124 WHEA_UNCORRECTABLE_ERROR"
    url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/bug-check-0x124---whea-uncorrectable-error"
---

Das Speicherprofil im BIOS einzuschalten ist der erste und wichtigste Schritt. Alles danach ist Feinarbeit: einzelne Werte von Hand straffen, testen, wieder straffen. Das kann in Spielen, die am Prozessor hängen, noch etwas bringen. Es kostet aber Stunden, und ein Fehler bleibt oft lange unbemerkt. Diese Vertiefung erklärt, was die Zahlen bedeuten, wie du vorgehst und vor allem, wie du nachweist, dass das Ergebnis stabil ist.

Die Grundlagen zu Profilen und Kanälen stehen unter [Arbeitsspeicher](/grundlagen/komponenten/arbeitsspeicher/). Die Einordnung, ob sich Übertakten überhaupt lohnt, unter [Übertakten](/bauen/optimieren/uebertakten/).

<Alert variant="warning">
<AlertContent>
<AlertTitle>Erst sichern</AlertTitle>

Instabiler Arbeitsspeicher kann Dateien beschädigen, ohne dass eine Fehlermeldung erscheint. Mach vor dem ersten Versuch eine Sicherung deiner wichtigen Daten.

</AlertContent>
</Alert>

## Was Timings sind {#was-timings-sind}

Arbeitsspeicher ist in Bänke, Zeilen und Spalten organisiert. Bevor der Speicher Daten liefern kann, muss er die richtige Zeile öffnen, die richtige Spalte ansprechen und danach die Zeile wieder schließen. Jeder dieser Schritte braucht eine Mindestzahl an Takten. Diese Mindestzahlen sind die Timings.

Auf der Packung stehen meist drei oder vier Zahlen, etwa 36-38-38-80. Kingston erklärt sie so:

<Matrix title="Die Haupttimings" corner="Kürzel" cols={["Steht für", "Bedeutung"]} rows={[
["CL", "CAS-Latenz", "Takte vom Lesebefehl bis zu den ersten Daten"],
["tRCD", "RAS to CAS Delay", "Wartezeit zwischen dem Öffnen einer Zeile und dem Zugriff auf eine Spalte darin"],
["tRP", "Row Precharge", "Zeit, um eine Zeile zu schließen, bevor die nächste geöffnet wird"],
["tRAS", "Row Active Time", "Mindestzeit, die eine Zeile geöffnet bleiben muss"]
]} note="Produktseiten nennen oft nur die ersten drei. tRAS findest du im BIOS oder im ausführlichen Datenblatt." />

Dazu kommen Dutzende weitere Werte, die das BIOS als sekundäre und tertiäre Timings führt. Zwei davon sind beim Feintuning besonders bekannt. **tRFC** ist die Zeit, die ein Auffrischen des Speichers dauert. Während dieser Zeit kann der betroffene Speicher nicht antworten. **tREFI** ist der Abstand zwischen zwei Auffrischungen. Speicherzellen verlieren ihre Ladung langsam und müssen deshalb regelmäßig aufgefrischt werden.

Bei allen Timings gilt: Kleiner ist schneller, außer bei tREFI, wo ein größerer Abstand weniger Unterbrechungen bedeutet. Und jeder Wert hat eine Grenze, unter der dein Speicher nicht mehr fehlerfrei arbeitet. Wo die liegt, unterscheidet sich von Kit zu Kit, sogar zwischen zwei Kits desselben Modells.

## Takt gegen Latenz {#takt-gegen-latenz}

Timings werden in Takten gezählt, nicht in Zeit. Bei höherer Datenrate ist jeder Takt kürzer. Deshalb haben schnelle Kits höhere CL-Werte, ohne langsamer zu antworten. Kingston nennt die Formel für die tatsächliche Wartezeit:

**CL mal 2.000 geteilt durch die Datenrate in MT/s ergibt die Latenz in Nanosekunden.**

<Bars title="Wartezeit bis zu den ersten Daten" unit=" ns" rows={[["DDR5-4800 CL40", 16.7], ["DDR5-6000 CL30", 10], ["DDR5-7600 CL38", 10]]} note="Gerechnet mit der Formel oben. Die beiden unteren Beispiele nennt Kingston, beide liegen bei etwa 10 Nanosekunden." />

DDR5-6000 mit CL30 und DDR5-7600 mit CL38 antworten also gleich schnell. Das schnellere Kit liefert danach aber mehr Daten pro Sekunde. Für die Wahl zwischen zwei Einstellungen heißt das: Rechne beide in Nanosekunden um, bevor du sie vergleichst. Eine kleinere CL bei deutlich niedrigerem Takt kann schlechter sein als eine größere bei höherem.

Die CL ist nur das erste Timing. In der Praxis bestimmen tRCD und tRP mit, wie schnell ein Zugriff auf eine neue Zeile ist. Wer nur die CL senkt und den Rest lässt, gewinnt wenig.

## Bevor du anfängst {#bevor-du-anfaengst}

Feintuning setzt eine stabile Grundlage voraus. Fang nie bei einem System an, das schon mit dem Profil gelegentlich abstürzt.

Wichtig ist auch, was dein Prozessor offiziell kann. AMD nennt für den Ryzen 7 9700X zum Beispiel DDR5-5600 mit zwei Riegeln. Mit vier Riegeln sind es nur DDR5-3600. Alles darüber, auch ein Profil mit 6000 MT/s, liegt außerhalb der Spezifikation. AMD schreibt ausdrücklich, dass Einstellungen an Takt, Timings oder Spannung außerhalb der veröffentlichten Spezifikation die Garantie von AMD erlöschen lassen. Das gilt auch, wenn du sie über AMD-eigene Funktionen wie EXPO setzt.

Eine Spannung verdient besondere Vorsicht. 2023 sind einzelne Prozessoren der Serie Ryzen 7000 durchgebrannt. AMD hat daraufhin per BIOS-Update unter anderem die SoC-Spannung auf 1,3 Volt begrenzt. Speicherprofile mit EXPO und XMP funktionieren laut AMD weiterhin. Halte dein BIOS aktuell und versuch nicht, diese Grenze zu umgehen.

<Checklist id="timings-start" title="Bevor du den ersten Wert änderst" items={[
"Sicherung der wichtigen Daten gemacht",
"BIOS auf aktuellem Stand",
"Speicherprofil läuft und hat MemTest86 mit allen vier Durchgängen ohne Fehler bestanden",
"Alle Werte des Profils fotografiert oder abgeschrieben, auch die sekundären",
"Profil im BIOS als eigenes Profil gespeichert, um jederzeit zurückzukommen",
"Wissen, wie du das BIOS zurücksetzt, falls kein Bild mehr kommt"
]} />

Wie du das BIOS zurücksetzt, wenn nach einer Änderung kein Bild mehr kommt, steht unter [Kein Bild](/fehler/startprobleme/kein-bild/). Bei DDR5 kann das Speichertraining nach jeder Änderung länger dauern. Warte also etwas, bevor du von einem Fehlstart ausgehst.

## Schritt für Schritt {#schritt-fuer-schritt}

Die wichtigste Regel ist so einfach, dass sie gern übergangen wird: **ein Wert pro Durchgang.** Änderst du drei Werte gleichzeitig und das System wird instabil, weißt du nicht, welcher es war.

<Flow title="Ein Durchgang" steps={[
["Einen Wert ändern", "In kleinen Schritten, etwa um einen oder zwei Takte bei den Haupttimings."],
["Starten und abwarten", "Das Training kann länger dauern. Kommt kein Bild, zurück auf den letzten guten Wert."],
["Kurzer Test", "Ein schneller Speichertest unter Windows oder ein Durchgang MemTest86 findet grobe Fehler."],
["Notieren", "Wert, Ergebnis, Datum. Auch Fehlschläge gehören ins Protokoll."],
["Nächster Schritt oder zurück", "Läuft es, weiter mit demselben Wert. Gibt es Fehler, eine Stufe zurück und beim nächsten Wert weitermachen."]
]} />

Die übliche Reihenfolge, die auch der Artikel [Übertakten](/bauen/optimieren/uebertakten/) nennt: zuerst die Datenrate, dann die Haupttimings, dann tRFC und tREFI. Die Datenrate zuerst, weil sie alle anderen Werte beeinflusst. Ein höherer Takt verlangt oft größere Timings. Wer erst die Timings straff zieht und dann den Takt erhöht, fängt von vorn an.

Ein Protokoll könnte so aussehen:

| Durchgang | Änderung | Ergebnis |
| --- | --- | --- |
| 1 | Profil, unverändert | MemTest86 vier Durchgänge, keine Fehler |
| 2 | CL eine Stufe kleiner | startet, kurzer Test ohne Fehler |
| 3 | CL noch eine Stufe kleiner | Fehler im kurzen Test, zurück auf Durchgang 2 |
| 4 | tRCD eine Stufe kleiner | startet, kurzer Test ohne Fehler |

Erst wenn du mit allen Werten fertig bist, kommt der lange Test. Den kurzen Test machst du nach jeder Änderung, den langen am Ende und vor jeder Entscheidung, dass ein Stand der neue Alltag wird.

## Stabilität nachweisen {#stabilitaet-nachweisen}

Hier scheitern die meisten Versuche. Ein System, das eine Stunde spielt und nicht abstürzt, ist nicht stabil. Es ist nur noch nicht abgestürzt.

MemTest86 macht ab Werk vier Durchgänge. PassMark schreibt dazu: Ein einzelner Durchgang genügt, um Fehler zu finden, die immer auftreten. Gelegentliche Fehler sind schwieriger, und für sie rät PassMark ausdrücklich zu längeren Tests. Genau solche Fehler entstehen beim Feintuning: ein Timing, das fast reicht, aber bei warmen Riegeln oder einem bestimmten Zugriffsmuster ab und zu kippt.

Für einen Stand, den du dauerhaft nutzen willst, heißt das:

- **MemTest86 mit allen vier Durchgängen,** besser über Nacht mit mehr.
- **Ein langer Speichertest unter Windows,** weil dort auch Prozessor und Speichercontroller warm werden.
- **Ein paar Tage normaler Betrieb,** in denen du auf die Zeichen unten achtest.

<Causes title="Zeichen für instabilen Speicher" items={[
["Fehler im Speichertest", "oft", "MemTest86 oder ein Test unter Windows meldet Fehler, auch nur einen einzigen.", "Letzte Änderung zurücknehmen. Ein einziger Fehler ist ein Fehler."],
["Abstürze ohne Muster", "oft", "Bluescreens mit wechselnden Meldungen, Spiele stürzen ab, mal hier, mal dort.", "Zurück auf den letzten getesteten Stand."],
["Einträge zu Hardwarefehlern", "manchmal", "In der Ereignisanzeige tauchen Einträge mit WHEA auf, oft ohne dass etwas abstürzt.", "Als Warnzeichen werten und Werte lockern."],
["Beschädigte Dateien", "selten", "Ein Spiel muss ständig Dateien reparieren, ein Archiv lässt sich nicht mehr öffnen.", "Sofort zurück auf das Profil, Daten prüfen, Sicherung bereithalten."]
]} />

Microsoft beschreibt die Fehlerprüfung WHEA_UNCORRECTABLE_ERROR als meist hardwarebedingt und nennt fehlerhaften Speicher ausdrücklich als mögliche Ursache. Mehr dazu unter [Bluescreen](/fehler/abstuerze/bluescreen/).

## Wann du aufhören solltest {#wann-du-aufhoeren-solltest}

Der Ertrag wird mit jedem Schritt kleiner, der Aufwand größer. Die ersten Schritte nach dem Profil bringen am meisten, die letzten fast nichts. Ob sich ein Schritt gelohnt hat, zeigt nur eine Messung in deinem Spiel, gemacht wie in [Frametimes selbst messen und auswerten](/grundlagen/leistung/frametimes-messen/). Liegt der Unterschied innerhalb der Schwankung deiner Messläufe, war es keiner.

<Example title="Drei Abende für nichts">

Jemand strafft über drei Abende die Timings eines DDR5-Kits. Am Ende stehen deutlich kleinere Werte im BIOS, und ein Speichertest unter Windows läuft eine Stunde ohne Fehler. Zwei Wochen später lässt sich ein Spielstand nicht mehr laden.

MemTest86 über Nacht findet einen einzigen Fehler im dritten Durchgang. Ein Timing war eine Stufe zu straff. Mit dem lockereren Wert lief der Test fehlerfrei. Der Vergleich in zwei Spielen zeigte zwischen diesem Stand und dem reinen Profil keinen Unterschied, der über die Schwankung der Messläufe hinausging.

</Example>

Hör auf, wenn eins davon zutrifft:

- Der nächste Schritt bringt in deiner Messung nichts mehr, das über die Schwankung hinausgeht.
- Du müsstest dafür Spannungen erhöhen, deren Grenzen du nicht kennst.
- Du nutzt den PC für Arbeit, bei der beschädigte Dateien teuer wären.

<Rule text="Ein schneller Stand, der einmal im Monat einen Fehler macht, ist schlechter als das Profil ab Werk. Stabilität ist keine Eigenschaft, die man nach einer Stunde Spielen bescheinigt bekommt." />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Kann ich den Speicher dabei beschädigen?", "Mit Timings allein kaum. Das größere Risiko sind Spannungen, deren Grenzen du nicht kennst, und Dateien, die ein instabiler Stand still beschädigt. Deshalb Sicherung zuerst und Spannungen nur in den Bereichen, die Board- und Speicherhersteller nennen."],
["Mein Profil läuft mit vier Riegeln nicht. Liegt es an mir?", "Nein. Vier Riegel belasten den Speichercontroller deutlich stärker. AMD nennt für den Ryzen 7 9700X mit vier Riegeln offiziell nur DDR5-3600, mit zwei dagegen DDR5-5600. Ein Profil, das für zwei Riegel gedacht ist, muss mit vier nicht laufen."],
["Muss ich nach einem BIOS-Update von vorn anfangen?", "Oft ja. Ein Update setzt die Einstellungen meist zurück, und gespeicherte Profile überstehen es nicht immer. Trag die Werte aus deinem Protokoll neu ein und mach den langen Test noch einmal, denn auch das Speichertraining kann sich mit dem Update ändern."],
["Gilt das alles auch für Intel?", "Das Vorgehen ist dasselbe: ein Wert pro Durchgang, kurz testen, am Ende lang testen. Das Profil heißt dort XMP, und die erlaubten Datenraten und Spannungen stehen in den Angaben von Intel und dem Handbuch deines Boards."]
]} />


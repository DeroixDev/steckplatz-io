---
title: "Daten retten"
description: "Erst sichern, dann reparieren."
updated: 2026-12-21
related:
  - /fehler/startprobleme/laufwerk-nicht-erkannt/
  - /fehler/diagnose/diagnose-tools/
  - /grundlagen/komponenten/ssd-und-hdd/
sources:
  - title: "GNU ddrescue: Datenrettungswerkzeug"
    url: "https://www.gnu.org/software/ddrescue/ddrescue.html"
---

<Alert variant="error">
<AlertContent>
<AlertTitle>Als Erstes: Hände weg</AlertTitle>

Schalte den PC aus oder zieh das Laufwerk ab. Jede Minute, die Windows weiterläuft, kann genau die Stellen überschreiben, die du retten willst.

</AlertContent>
</Alert>

<Decide question="Was ist passiert?" options={[
["Dateien versehentlich gelöscht", "Gute Chancen auf Festplatten, schlechte auf SSDs", "SSDs löschen freigegebene Bereiche im Hintergrund endgültig (TRIM). Schnell ausschalten ist hier alles. Zuerst Papierkorb, Cloud und Dateiversionsverlauf prüfen."],
["Windows startet nicht", "Daten sind meist noch da", "Laufwerk an einen anderen PC anschließen oder von einem Linux-Stick starten und kopieren."],
["Laufwerk klickt, kratzt oder brummt", "Sofort aus, nicht noch einmal einschalten", "Mechanischer Schaden. Jeder weitere Versuch zerkratzt die Scheiben.", "#wann-ein-profi-ran-muss", "Wann ein Profi ran muss"],
["SSD wird gar nicht mehr erkannt", "Erst Anschluss ausschließen", "Anderer Slot, anderer PC, USB-Gehäuse. Bleibt sie stumm, ist der Controller tot.", "/fehler/startprobleme/laufwerk-nicht-erkannt/", "SSD wird nicht erkannt"],
["BitLocker fragt nach einem Schlüssel", "Kein Defekt", "Der Schlüssel liegt meist in deinem Microsoft-Konto unter Geräte."]
]} />

## Nicht weiter schreiben {#nicht-weiter-schreiben}

- Kein Rettungsprogramm auf dem betroffenen Laufwerk installieren.
- Kein `chkdsk /f`. Es macht das Dateisystem wieder gültig, nicht die Dateien wieder ganz.
- Nicht formatieren, auch wenn Windows es vorschlägt.
- Gerettetes immer auf ein **anderes** Laufwerk speichern.

<Matrix title="Wie die Aussichten stehen" corner="Was passiert ist" cols={["Selbst machbar", "Aussicht"]} rows={[
["Windows startet nicht, Laufwerk ist gesund", "ja", "sehr gut"],
["Versehentlich gelöscht, Festplatte", "ja", "gut, wenn sofort gestoppt"],
["Versehentlich gelöscht, SSD", "teils", "schlecht, oft nach Minuten weg"],
["Schnell formatiert, Festplatte", "ja", "gut"],
["Laufwerk meldet Fehler, wird aber erkannt", "teils", "mittel, zuerst ein Abbild ziehen"],
["Festplatte klackert oder läuft nicht an", "nein", "nur im Labor"],
["SSD wird gar nicht mehr erkannt", "nein", "schwierig, auch im Labor"]
]} />

SSDs sind hier der Sonderfall. Sie räumen gelöschte Bereiche von selbst auf, damit sie schnell bleiben. Was auf einer Festplatte noch tagelang wiederherstellbar wäre, ist auf einer SSD oft nach Minuten endgültig überschrieben.

## Abbild erstellen {#abbild-erstellen}

Profis arbeiten nie am Original. Sie kopieren das ganze Laufwerk Bit für Bit und suchen danach in der Kopie. Das kannst du auch.

<Flow title="Mit einem Linux-Stick und ddrescue" steps={[
["Zweites Laufwerk besorgen", "Mindestens so groß wie das kaputte."],
["Linux vom USB-Stick starten", "Zum Beispiel SystemRescue, dort ist alles dabei."],
["Laufwerke eindeutig bestimmen", "Mit lsblk nach Größe und Modell. Verwechslung bedeutet Totalverlust."],
["Abbild ziehen", "Erst alles Lesbare, danach die schwierigen Stellen."],
["Im Abbild suchen", "Mit TestDisk für Partitionen, mit PhotoRec für einzelne Dateien."]
]} />

```bash
lsblk -o NAME,SIZE,MODEL                     # Quelle sicher bestimmen
ddrescue -n /dev/sdX /mnt/ziel/platte.img /mnt/ziel/platte.log
ddrescue -r3 /dev/sdX /mnt/ziel/platte.img /mnt/ziel/platte.log
```

`sdX` ist das kaputte Laufwerk, `/mnt/ziel` der Ordner auf dem gesunden. Die Protokolldatei sorgt dafür, dass du jederzeit abbrechen und weitermachen kannst.

Startet nur Windows nicht und das Laufwerk ist gesund, geht es einfacher: ausbauen, in ein USB-Gehäuse stecken und an einem anderen PC die Ordner unter `Benutzer` kopieren.

## Wann ein Profi ran muss {#wann-ein-profi-ran-muss}

Bei mechanischen Geräuschen, nach Wasser oder Sturz und wenn das Laufwerk gar nicht mehr erkannt wird, aber etwas Unersetzliches darauf ist. Rechne mit einigen hundert bis über tausend Euro. Achte auf kostenlose Diagnose, einen festen Preis vorab und Zahlung nur bei Erfolg. Ein Anbieter, der das Laufwerk erst nach Vorkasse ansieht, ist der falsche.

<Compare sides={[
["Selbst versuchen", ["Versehentlich gelöscht", "Windows defekt, Laufwerk gesund", "Einzelne Lesefehler, Verlust wäre verkraftbar"], []],
["Zum Profi", [], ["Klicken oder Kratzen", "SSD ohne jede Reaktion", "Einzige Kopie der Hochzeitsfotos oder der Abschlussarbeit"]]
]} />

### Damit es nie wieder nötig ist {#damit-es-nie-wieder-noetig-ist}

<Checklist id="backup" title="Die 3-2-1-Regel" items={["Drei Kopien: das Original und zwei Sicherungen", "Zwei verschiedene Geräte, zum Beispiel SSD und externe Festplatte", "Eine davon außer Haus oder in der Cloud", "Externe Platte nach der Sicherung abgezogen, schützt vor Verschlüsselungstrojanern", "Einmal ausprobiert, ob sich die Sicherung wirklich zurückspielen lässt"]} />

Wie du den Zustand eines Laufwerks rechtzeitig erkennst, steht unter [SSD prüfen](/fehler/diagnose/diagnose-tools/#ssd-pruefen). Ist nur der Anschluss schuld, hilft [SSD wird nicht erkannt](/fehler/startprobleme/laufwerk-nicht-erkannt/).

<Example title="Der zweite Versuch war einer zu viel">

Eine Festplatte mit Familienfotos wird plötzlich sehr langsam und klickt leise. Ein Rettungsprogramm läuft die ganze Nacht direkt auf der Platte, bricht ab und wird neu gestartet. Am nächsten Morgen wird die Platte nicht mehr erkannt.

Jede Stunde Betrieb hatte den Schaden vergrößert. Ein Labor konnte noch einen Teil retten. Mit sofortigem Ausschalten wären es fast alle Daten gewesen. Bei Geräuschen gilt: Strom weg, und zwar gleich.

</Example>

<Myths items={[
["Die Festplatte ins Gefrierfach legen hilft", "falsch", "Kondenswasser im Inneren richtet beim nächsten Start weiteren Schaden an. Der Trick stammt aus einer Zeit ganz anderer Technik."],
["Die Datenträgerprüfung von Windows repariert das Laufwerk", "falsch", "Sie repariert das Dateisystem und überschreibt dabei, was noch zu retten wäre. Bei einem kranken Laufwerk ist sie das Falsche."],
["Ein Spiegel aus zwei Laufwerken ist eine Sicherung", "falsch", "Er schützt vor dem Ausfall eines Laufwerks. Gelöschte Dateien, Schadsoftware und Überspannung treffen beide gleichzeitig."],
["Daten in der Cloud sind automatisch gesichert", "teils", "Ein Abgleich überträgt auch das Löschen. Erst ein Dienst mit Versionen oder Papierkorb über Wochen ist eine Sicherung."]
]} />

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Was kostet eine professionelle Rettung?", "Seriöse Labore nennen nach einer Diagnose einen Festpreis. Rechne mit einem dreistelligen Betrag, bei mechanischen Schäden mit deutlich mehr. Bezahlt wird üblicherweise nur bei Erfolg."],
["Woran erkenne ich ein seriöses Labor?", "Eigener Reinraum, schriftliches Angebot nach der Diagnose, keine Vorkasse für die Rettung selbst, vollständige Liste der geretteten Dateien vor der Zahlung."],
["Kann ich das Laufwerk danach weiter benutzen?", "Nein. Ein Laufwerk, das einmal Daten verloren hat, bekommt keine zweite Chance."]
]} />

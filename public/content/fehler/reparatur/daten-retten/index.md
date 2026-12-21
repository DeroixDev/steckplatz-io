---
title: "Daten retten"
published: 2026-12-20
description: "Erst sichern, dann reparieren."
updated: 2026-12-21
related:
  - /fehler/startprobleme/laufwerk-nicht-erkannt/
  - /fehler/diagnose/diagnose-tools/
  - /grundlagen/komponenten/ssd-und-hdd/
sources:
  - title: "GNU ddrescue: Datenrettungswerkzeug"
    url: "https://www.gnu.org/software/ddrescue/ddrescue.html"
  - title: "Microsoft: Gelöschte Dateien mit Windows File Recovery wiederherstellen"
    url: "https://support.microsoft.com/de-de/windows/wiederherstellen-von-gel%C3%B6schten-dateien-mit-windows-file-recovery-61f5b28a-f5b8-3cc2-0f8e-a63cb4e1d4c4"
  - title: "Microsoft: BitLocker-Wiederherstellungsschlüssel finden"
    url: "https://support.microsoft.com/de-de/windows/suchen-des-bitlocker-wiederherstellungsschl%C3%BCssels-6b71ad27-0b89-ea08-f143-056f5ab347d6"
---

<Alert variant="error">
<AlertContent>
<AlertTitle>Als Erstes: Hände weg</AlertTitle>

Schalte den PC aus oder zieh das betroffene Laufwerk ab. Jede Minute, die Windows weiterläuft, kann genau die Stellen überschreiben, die du retten willst. Klickt, kratzt oder brummt das Laufwerk, schalte sofort ab und nicht wieder ein.

</AlertContent>
</Alert>

Bei der Datenrettung entscheidet weniger das Werkzeug als das, was du in der ersten Viertelstunde **nicht** tust. Danach hängt alles davon ab, was passiert ist.

<Decide question="Was ist passiert?" options={[
["Dateien versehentlich gelöscht", "Schnell handeln", "Auf Festplatten stehen die Chancen gut, auf SSDs schlecht. Zuerst Papierkorb, Cloud und Dateiversionsverlauf prüfen.", "#geloescht", "Gelöschte Dateien"],
["Windows startet nicht", "Die Daten sind meist noch da", "Laufwerk ausbauen und an einem anderen PC auslesen. Das ist der einfachste Fall.", "#windows-startet-nicht", "Windows startet nicht"],
["Das Laufwerk meldet Fehler, wird aber erkannt", "Erst ein Abbild ziehen", "Jeder Zugriff kann der letzte sein. Kopiere das ganze Laufwerk einmal und arbeite danach nur noch mit der Kopie.", "#abbild-erstellen", "Abbild erstellen"],
["Laufwerk klickt, kratzt oder brummt", "Sofort aus, nicht noch einmal einschalten", "Mechanischer Schaden. Jeder weitere Versuch kann die Scheiben zerkratzen.", "#wann-ein-profi-ran-muss", "Wann ein Profi ran muss"],
["SSD wird gar nicht mehr erkannt", "Erst den Anschluss ausschließen", "Anderer Slot, anderer PC, USB-Gehäuse. Bleibt sie stumm, ist es ein Fall fürs Labor.", "/fehler/startprobleme/laufwerk-nicht-erkannt/", "SSD wird nicht erkannt"],
["BitLocker fragt nach einem Schlüssel", "Kein Defekt", "Der 48-stellige Schlüssel liegt meist im Microsoft-Konto, abrufbar unter aka.ms/myrecoverykey."]
]} />

## Was du nicht tun solltest {#nicht-weiter-schreiben}

- Kein Rettungsprogramm auf dem betroffenen Laufwerk installieren, und nichts dort speichern.
- Kein `chkdsk /f`. Es macht das Dateisystem wieder gültig, nicht die Dateien wieder ganz, und überschreibt dabei, was noch zu retten wäre.
- Nicht formatieren und nicht initialisieren, auch wenn Windows es vorschlägt.
- Gerettetes immer auf ein **anderes** Laufwerk speichern.

<Matrix title="Wie die Aussichten stehen" corner="Was passiert ist" cols={["Selbst machbar", "Aussicht"]} rows={[
["Windows startet nicht, Laufwerk ist gesund", "ja", "sehr gut"],
["Versehentlich gelöscht, Festplatte", "ja", "gut, wenn sofort gestoppt"],
["Versehentlich gelöscht, SSD", "teils", "schlecht, oft nach kurzer Zeit weg"],
["Schnell formatiert, Festplatte", "ja", "gut"],
["Laufwerk meldet Fehler, wird aber erkannt", "teils", "mittel, zuerst ein Abbild ziehen"],
["Festplatte klackert oder läuft nicht an", "nein", "nur im Labor"],
["SSD wird gar nicht mehr erkannt", "nein", "schwierig, auch im Labor"]
]} />

## Windows startet nicht {#windows-startet-nicht}

Ist nur Windows kaputt und das Laufwerk gesund, ist die Rettung eine Sache von Minuten. Bau die SSD aus, steck sie in ein USB-Gehäuse für M.2 oder SATA und schließ sie an einen anderen PC an. Deine Dateien liegen unter `Benutzer` im Ordner mit deinem Namen. Kopier sie, bevor du Windows reparierst oder neu installierst.

Ohne zweiten PC geht es auch mit einem Linux-Stick: Davon starten, die SSD im Dateimanager öffnen, auf eine externe Platte kopieren. Ist die SSD mit BitLocker verschlüsselt, brauchst du in beiden Fällen den Wiederherstellungsschlüssel.

## Gelöschte Dateien {#geloescht}

Prüf zuerst die Orte, an denen Gelöschtes noch eine Weile liegt: den Papierkorb, den Papierkorb deines Cloud-Dienstes und frühere Versionen im Dateiversionsverlauf, falls er eingeschaltet war.

Auf einer **Festplatte** bleibt eine gelöschte Datei physisch erhalten, bis zufällig etwas Neues an dieselbe Stelle geschrieben wird. Mit sofortigem Stopp stehen die Chancen gut. Auf einer **SSD** ist es anders. Sie räumt freigegebene Bereiche von selbst auf, damit sie schnell bleibt. Was auf einer Festplatte noch tagelang wiederherstellbar wäre, ist auf einer SSD oft nach kurzer Zeit endgültig weg. Auch Microsoft weist darauf hin, dass der freie Platz gerade auf SSDs schnell überschrieben ist.

Microsoft bietet für Windows 10 und 11 ein eigenes Werkzeug an, Windows File Recovery aus dem Microsoft Store. Es arbeitet in der Eingabeaufforderung und schreibt Gefundenes auf ein anderes Laufwerk als das, von dem gerettet wird. Installier es, wenn möglich, nicht auf das betroffene Laufwerk, sondern nutze einen anderen PC und schließ das Laufwerk dort an. Für Festplatten und Speicherkarten ist PhotoRec eine kostenlose Alternative.

## Abbild erstellen {#abbild-erstellen}

Meldet das Laufwerk Lesefehler, wird es langsam oder zeigt CrystalDiskInfo schlechte Werte, arbeiten Profis nie am Original. Sie kopieren das ganze Laufwerk Stück für Stück und suchen danach in der Kopie. Das kannst du auch, mit einem Linux-Stick und dem Programm ddrescue. Es liest erst alles, was sich leicht lesen lässt, und versucht sich danach an den schwierigen Stellen, statt an der ersten defekten Stelle hängen zu bleiben.

<Flow title="Mit einem Linux-Stick und ddrescue" steps={[
["Zweites Laufwerk besorgen", "Mindestens so groß wie das kaputte."],
["Linux vom USB-Stick starten", "Zum Beispiel SystemRescue, dort ist alles dabei."],
["Laufwerke eindeutig bestimmen", "Mit lsblk nach Größe und Modell. Eine Verwechslung bedeutet Totalverlust."],
["Abbild ziehen", "Erst alles Lesbare, danach die schwierigen Stellen."],
["Im Abbild suchen", "Mit TestDisk für verlorene Partitionen, mit PhotoRec für einzelne Dateien."]
]} />

```bash
lsblk -o NAME,SIZE,MODEL                     # Quelle sicher bestimmen
ddrescue -n /dev/sdX /mnt/ziel/platte.img /mnt/ziel/platte.log
ddrescue -r3 /dev/sdX /mnt/ziel/platte.img /mnt/ziel/platte.log
```

`sdX` ist das kaputte Laufwerk, `/mnt/ziel` ein Ordner auf dem gesunden. Der erste Lauf überspringt schwierige Stellen, der zweite versucht sie dreimal. Die Protokolldatei sorgt dafür, dass du jederzeit abbrechen und weitermachen kannst.

<Example title="Der zweite Versuch war einer zu viel">

Eine Festplatte mit Familienfotos wird plötzlich sehr langsam und klickt leise. Ein Rettungsprogramm läuft die ganze Nacht direkt auf der Platte, bricht ab und wird neu gestartet. Am nächsten Morgen wird die Platte nicht mehr erkannt.

Jede Stunde Betrieb hatte den Schaden vergrößert. Ein Labor konnte noch einen Teil retten. Mit sofortigem Ausschalten wären es fast alle Daten gewesen.

</Example>

## Wann ein Profi ran muss {#wann-ein-profi-ran-muss}

Bei mechanischen Geräuschen, nach Wasser oder einem Sturz, und wenn das Laufwerk gar nicht mehr erkannt wird, aber etwas Unersetzliches darauf liegt. Rechne mit einem dreistelligen Betrag, bei mechanischen Schäden mit deutlich mehr.

Ein seriöses Labor hat einen eigenen Reinraum, diagnostiziert kostenlos oder zum festen Preis, nennt danach schriftlich einen Festpreis und verlangt keine Vorkasse für die Rettung selbst. Bezahlt wird üblicherweise nur bei Erfolg, und vorher bekommst du eine Liste der geretteten Dateien. Ein Laufwerk, das einmal Daten verloren hat, bekommt danach keine zweite Chance.

<Myths items={[
["Die Festplatte ins Gefrierfach legen hilft", "falsch", "Kondenswasser im Inneren richtet beim nächsten Start weiteren Schaden an. Der Trick stammt aus einer Zeit ganz anderer Technik."],
["Ein Spiegel aus zwei Laufwerken ist eine Sicherung", "falsch", "Er schützt vor dem Ausfall eines Laufwerks. Gelöschte Dateien, Schadsoftware und Überspannung treffen beide gleichzeitig."],
["Daten in der Cloud sind automatisch gesichert", "teils", "Ein Abgleich überträgt auch das Löschen. Erst ein Dienst mit Versionen oder einem Papierkorb über Wochen ist eine Sicherung."]
]} />

## Damit es nie wieder nötig ist {#damit-es-nie-wieder-noetig-ist}

<Checklist id="backup" title="Die 3-2-1-Regel" items={["Drei Kopien: das Original und zwei Sicherungen", "Zwei verschiedene Geräte, zum Beispiel SSD und externe Festplatte", "Eine davon außer Haus oder in der Cloud", "Externe Platte nach der Sicherung abgezogen, das schützt vor Verschlüsselungstrojanern", "Einmal ausprobiert, ob sich die Sicherung wirklich zurückspielen lässt"]} />

Wie du den Zustand eines Laufwerks rechtzeitig erkennst, steht unter [SSD prüfen](/fehler/diagnose/diagnose-tools/#ssd-pruefen).

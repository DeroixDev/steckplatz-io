---
title: "BIOS-Grundeinstellungen"
published: 2026-12-19
description: "Die wenigen Optionen, die du wirklich anfassen solltest."
updated: 2026-12-21
related:
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /bauen/erster-start/windows-installieren/
  - /bauen/optimieren/luefterkurven/
sources:
  - title: "AMD: EXPO und Hinweis zur Garantie beim Übertakten"
    url: "https://www.amd.com/en/products/processors/technologies/expo.html"
  - title: "Intel: Hohe Temperaturen mit Multi-Core Enhancement"
    url: "https://intel.com/content/www/us/en/support/articles/000089453.html"
  - title: "ASRock-Forum, Antwort des Herstellers: CPU-Temperatur im BIOS höher als im Betriebssystem"
    url: "https://forum.asrock.com/cpu-temp-bios-52c-windows-41c_topic18742.html"
  - title: "Microsoft: Trusted Platform Module, Überblick"
    url: "https://learn.microsoft.com/de-de/windows/security/hardware-security/tpm/trusted-platform-module-overview"
  - title: "Microsoft: Sicherer Start"
    url: "https://learn.microsoft.com/de-de/windows-hardware/design/device-experiences/oem-secure-boot"
  - title: "Kingston: MT/s und MHz"
    url: "https://kingston.com/en/blog/pc-performance/mts-vs-mhz"
---

Vier Einstellungen: das Speicherprofil, Secure Boot mit TPM, die Bootreihenfolge und bei Bedarf die Lüfter. Mehr braucht ein normaler PC im <GlossaryTooltip termKey="bios">BIOS</GlossaryTooltip> nicht, alles andere bleibt auf Auto. Der Rest dieses Artikels erklärt, wo die vier stecken, was sie im System verändern und welche Schalter du besser nicht anfasst, obwohl sie verlockend klingen.

## Ins BIOS kommen {#ins-bios-kommen}

Drück direkt nach dem Einschalten mehrmals <kbd>Entf</kbd> oder <kbd>F2</kbd>. Viele Boards starten in einer vereinfachten Ansicht, oft Easy Mode genannt. Dort findest du fast alles aus diesem Artikel. Hast du dich verklickt, stellt Load Optimized Defaults die Werkseinstellungen wieder her. Kaputt machen kannst du mit den üblichen Einstellungen nichts. Vorsicht ist nur bei Spannungen angebracht, die du von Hand einträgst.

<Tabs title="Je Hersteller etwas anders" tabs={[
["ASUS", ["Start im EZ Mode, mit F7 in den erweiterten Modus", "Speicherprofil heißt DOCP, EXPO oder XMP", "Lüfter unter Q-Fan Control"]],
["MSI", ["Start im EZ Mode, mit F7 in den erweiterten Modus", "Speicherprofil als Schalter oben links: XMP oder EXPO", "Lüfter unter Hardware Monitor"]],
["Gigabyte", ["Start im Easy Mode, mit F2 in den erweiterten Modus", "Speicherprofil unter Tweaker", "Lüfter unter Smart Fan, erreichbar mit F6"]],
["ASRock", ["Start im Easy Mode, mit F6 in den erweiterten Modus", "Speicherprofil unter OC Tweaker", "Lüfter unter H/W Monitor"]]
]} />

## Erst prüfen: Was das BIOS anzeigt {#erst-pruefen}

Bevor du etwas verstellst, lies die Startseite. Richtige CPU, volle Speichermenge, SSD in der Laufwerksliste, Datum und Uhrzeit. Fehlt dort etwas, ist das ein Hardwarethema, das keine Einstellung behebt.

Dann die Temperatur. Sie liegt im BIOS oft höher, als du es später vom Windows-Desktop kennst, und das hat einen einfachen Grund: Im BIOS-Menü läuft die CPU mit ihrem Grundtakt durch, die Stromsparzustände, die das Betriebssystem im Leerlauf nutzt, greifen hier nicht. ASRock erklärt so den Unterschied in einem Fall mit 52 Grad im BIOS gegenüber 41 Grad unter Windows. Wichtig ist deshalb nicht ein bestimmter Wert, sondern der Verlauf: Pendelt sich die Temperatur nach ein, zwei Minuten ein, ist alles gut. Steigt sie stetig weiter, Richtung 80 Grad und mehr, sitzt der Kühler nicht richtig, siehe [CPU-Kühler](/bauen/zusammenbau/cpu-kuehler-montieren/#wenn-die-temperatur-nicht-stimmt).

## 1. Speicherprofil aktivieren {#speicherprofil-aktivieren}

Das ist die wichtigste Einstellung. Ohne sie läuft dein RAM mit einem niedrigen Standardtakt, der weit unter dem auf der Packung liegt.

Was dabei passiert: Auf jedem Riegel sitzt ein kleiner Chip mit gespeicherten Werten für Takt, Zeiten und Spannung. Darin stehen immer zwei Sorten. Die vorsichtigen Standardwerte, mit denen jedes Board startet, und das Profil des Herstellers mit den schnellen Werten, für die das Kit geprüft wurde. Das Board liest beim Start nur die vorsichtigen, bis du ihm sagst, dass es das Profil nehmen soll.

<Path title="Der Weg zum Speicherprofil" steps={["Entf", "Erweiterter Modus", "Tweaker / OC / Ai Tweaker", "XMP, EXPO oder DOCP"]} value="Profil 1" note="Danach mit F10 speichern. Der erste Start dauert länger, weil das Board den Speicher neu ausmisst." />

1. Such nach <GlossaryTooltip termKey="expo-xmp">EXPO oder XMP</GlossaryTooltip>, bei manchen Boards heißt es DOCP.
2. Wähl das Profil mit dem Takt, der auf der Packung steht.
3. Speichern und neu starten. Der Bildschirm kann wieder einige Minuten schwarz bleiben.

**Prüfpunkt:** Auf der Startseite steht danach die Datenrate von der Packung, etwa 6000 MT/s. Manche Programme und Boards zeigen stattdessen den halben Wert als Takt in MHz, also 3000. Das ist dasselbe: DDR-Speicher überträgt zwei Mal pro Taktzyklus.

<Alert variant="info">
<AlertContent>
<AlertTitle>Streng genommen ist das Übertakten</AlertTitle>

Das Profil liegt oft über dem, was der CPU-Hersteller offiziell zusichert. AMD schreibt ausdrücklich, dass Speichereinstellungen außerhalb der veröffentlichten Spezifikation die Garantie von AMD erlöschen lassen, auch wenn du sie über EXPO setzt. In der Praxis läuft es meist problemlos. Stürzt der PC danach ab oder findet der [Stabilitätstest](/bauen/erster-start/stabilitaetstest/) Speicherfehler, nimm eine Stufe weniger.

</AlertContent>
</Alert>

## 2. Secure Boot und TPM {#secure-boot-und-tpm}

Windows 11 verlangt ein TPM 2.0 und ein System, das Secure Boot beherrscht. Das TPM ist ein kleiner Kryptografieprozessor, der Schlüssel erzeugt und so verwahrt, dass sie das System nicht verlassen. Bei aktuellen CPUs steckt er im Prozessor selbst und heißt bei AMD fTPM, bei Intel PTT. Secure Boot prüft beim Start die Signatur jedes Bausteins, vom Firmwaretreiber bis zum Betriebssystem, und startet nur, wenn alle gültig sind.

Auf neuen Boards ist beides meist schon aktiv. Manche Spiele mit Anti-Cheat bestehen außerdem darauf, dass Secure Boot eingeschaltet ist. Prüf es deshalb vor der Installation.

## 3. Bootreihenfolge {#luefter-und-boot-reihenfolge}

Für die Installation muss der PC einmal vom USB-Stick starten. Dafür änderst du die Reihenfolge nicht, sondern drückst beim Start die Taste für das Bootmenü, je nach Board <kbd>F8</kbd>, <kbd>F11</kbd> oder <kbd>F12</kbd>. Nach der Installation stellst du nur sicher, dass die SSD vorn steht:

<Path title="Startreihenfolge festlegen" steps={["Entf", "Boot", "Boot Option #1"]} value="Windows Boot Manager auf deiner SSD" />

## 4. Lüfter, wenn nötig {#luefter}

Die voreingestellten Lüfterkurven sind brauchbar. Ist dir der PC zu laut, hilft oft schon das Profil Silent. Eigene Kurven erklärt [Lüfterkurven](/bauen/optimieren/luefterkurven/).

## Was du nicht einschaltest {#was-du-nicht-einschaltest}

Im erweiterten Modus warten Schalter, die nach kostenloser Leistung klingen. Die meisten davon sind automatische Übertaktungen des Boardherstellers.

Das bekannteste Beispiel bei Intel heißt Multi-Core Enhancement, bei Gigabyte Enhanced Multi-Core Performance. Es lässt alle Kerne mit höherem Takt und mehr Strom laufen, als Intel vorsieht. Intel selbst nennt das als Ursache für hohe Temperaturen und hohen Verbrauch unter Last und empfiehlt, es abzuschalten. Intel beschreibt dafür den Weg, den Punkt von Auto auf Disabled zu stellen. Schau einmal nach, wo er bei dir steht.

<Path title="Multi-Core Enhancement prüfen, Beispiel ASUS" steps={["Entf", "Advanced Mode", "Ai Tweaker", "ASUS MultiCore Enhancement"]} value="Disabled" note="Bei Gigabyte heißt der Punkt Enhanced Multi-Core Performance. Andere Boards nennen es ähnlich." />

Dazu kommen Einstellungen, die wenig bringen: Der schnelle Systemstart spart ein, zwei Sekunden und macht es schwerer, mit der Tastatur ins BIOS zu kommen. Und alles, wo du Spannungen von Hand einträgst, gehört in die Artikel zu [Undervolting](/bauen/optimieren/undervolting/) und [Übertakten](/bauen/optimieren/uebertakten/), nicht in die Grundeinstellung.

## Speichern {#speichern}

Mit <kbd>F10</kbd> speicherst du und startest neu. Das BIOS zeigt vorher oft eine Liste aller Änderungen. Steht dort etwas, das du nicht kennst, brich ab. Einmal eingestellt, bleibt alles so, bis du das BIOS aktualisierst oder die Batterie auf dem Board leer ist. Dann stehen die Werte wieder auf Werk und das Speicherprofil muss neu gesetzt werden.

<Checklist id="bios-grund" title="Vor dem Speichern prüfen" items={[
"Prozessor und Speichermenge werden richtig angezeigt",
"Speicherprofil ist aktiv, die Datenrate stimmt mit der Packung überein",
"Secure Boot und fTPM oder PTT sind an",
"Die SSD taucht in der Laufwerksliste auf",
"Datum und Uhrzeit stimmen",
"Die CPU-Temperatur pendelt sich ein, statt stetig zu steigen"
]} />

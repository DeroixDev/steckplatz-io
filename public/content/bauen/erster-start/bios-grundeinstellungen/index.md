---
title: "BIOS-Grundeinstellungen"
description: "Die wenigen Optionen, die du wirklich anfassen solltest."
updated: 2026-12-21
related:
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /bauen/erster-start/windows-installieren/
  - /bauen/optimieren/luefterkurven/
sources:
  - title: "AMD: EXPO und Hinweis zur Garantie beim Übertakten"
    url: "https://www.amd.com/en/products/processors/technologies/expo.html"
---

Im <GlossaryTooltip termKey="bios">BIOS</GlossaryTooltip> gibt es Hunderte Optionen. Für einen normalen PC brauchst du vier davon. Alles andere darf auf Auto stehen bleiben.

<Facts items={[
["Dauer", "10 Minuten", "vier Einstellungen"],
["Taste", "Entf", "direkt nach dem Einschalten"],
["Wichtigste Einstellung", "Speicherprofil", "sonst läuft der RAM gebremst"],
["Rückweg", "Standardwerte laden", "macht alles rückgängig"]
]} />

## Ins BIOS kommen {#ins-bios-kommen}

Drück direkt nach dem Einschalten mehrmals <kbd>Entf</kbd> oder <kbd>F2</kbd>. Viele Boards starten in einer vereinfachten Ansicht, oft Easy Mode genannt. Dort findest du fast alles aus diesem Artikel.

Verstellt? Die Option Load Optimized Defaults stellt die Werkseinstellungen wieder her.

<Tabs title="Je Hersteller etwas anders" tabs={[
["ASUS", ["Start im EZ Mode, mit F7 in den erweiterten Modus", "Speicherprofil heißt DOCP, EXPO oder XMP", "Lüfter unter Q-Fan Control"]],
["MSI", ["Start im EZ Mode, mit F7 in den erweiterten Modus", "Speicherprofil als Schalter oben links: XMP oder EXPO", "Lüfter unter Hardware Monitor"]],
["Gigabyte", ["Start im Easy Mode, mit F2 in den erweiterten Modus", "Speicherprofil unter Tweaker", "Lüfter unter Smart Fan, erreichbar mit F6"]],
["ASRock", ["Start im Easy Mode, mit F6 in den erweiterten Modus", "Speicherprofil unter OC Tweaker", "Lüfter unter H/W Monitor"]]
]} />

## Speicherprofil aktivieren {#speicherprofil-aktivieren}

Das ist die wichtigste Einstellung. Ohne sie läuft dein RAM nur mit einem niedrigen Standardtakt.

1. Such nach <GlossaryTooltip termKey="expo-xmp">EXPO oder XMP</GlossaryTooltip>, bei manchen Boards heißt es DOCP.
2. Wähl das Profil mit dem Takt, der auf der RAM-Packung steht.
3. Speichern und neu starten. Danach kann der Bildschirm wieder einige Minuten schwarz bleiben.

Was passiert dabei? Auf jedem Riegel sitzt ein kleiner Chip mit geprüften Werten für Takt, Zeiten und Spannung. Standardmäßig nimmt das Board die vorsichtigen. Mit dem Profil übernimmt es die schnellen.

<Alert variant="info">
<AlertContent>
<AlertTitle>Streng genommen ist das Übertakten</AlertTitle>

Das Profil liegt oft über dem, was der CPU-Hersteller offiziell zusichert. AMD schreibt ausdrücklich, dass Speichereinstellungen außerhalb der veröffentlichten Spezifikation die Garantie von AMD erlöschen lassen, auch wenn du sie über EXPO setzt. In der Praxis läuft es meist problemlos. Stürzt der PC danach ab, nimm eine Stufe weniger.

</AlertContent>
</Alert>

<Path title="Der Weg zum Speicherprofil" steps={["Entf", "Erweiterter Modus", "Tweaker / OC / Ai Tweaker", "XMP, EXPO oder DOCP"]} value="Profil 1" note="Danach mit F10 speichern. Der erste Start dauert länger, weil das Board den Speicher neu ausmisst." />

## Secure Boot und TPM {#secure-boot-und-tpm}

Windows 11 verlangt ein TPM 2.0 und ein System, das Secure Boot beherrscht. Das TPM steckt bei aktuellen CPUs im Prozessor und heißt bei AMD fTPM, bei Intel PTT. Auf neuen Boards ist es meist schon aktiv.

Manche Spiele mit Anti-Cheat bestehen außerdem darauf, dass Secure Boot eingeschaltet ist. Aktivier es am besten vor der Installation.

## Lüfter und Boot-Reihenfolge {#luefter-und-boot-reihenfolge}

Die voreingestellten Lüfterkurven sind brauchbar. Ist dir der PC zu laut, hilft oft schon das Profil Silent. Mehr dazu steht unter [Lüfterkurven](/bauen/optimieren/luefterkurven/).

Für die Installation muss der PC einmal vom USB-Stick starten. Dafür brauchst du die Reihenfolge nicht zu ändern: Drück beim Start die Taste für das Boot-Menü, je nach Board <kbd>F8</kbd>, <kbd>F11</kbd> oder <kbd>F12</kbd>.

<Path title="Startreihenfolge festlegen" steps={["Entf", "Boot", "Boot Option #1"]} value="Windows Boot Manager auf deiner SSD" note="Für einen einmaligen Start vom USB-Stick brauchst du das nicht. Dafür gibt es das Bootmenü." />

## Speichern {#speichern}

Mit <kbd>F10</kbd> speicherst du und startest neu. Das BIOS zeigt vorher oft eine Liste aller Änderungen. Steht dort etwas, das du nicht kennst, brich ab.

<Checklist id="bios-grund" title="Vor dem Speichern prüfen" items={[
"Prozessor und Speichermenge werden richtig angezeigt",
"Speicherprofil ist aktiv, die angezeigte Datenrate stimmt mit der Packung überein",
"Die SSD taucht in der Laufwerksliste auf",
"Datum und Uhrzeit stimmen",
"CPU-Temperatur im BIOS pendelt sich ein und bleibt unter etwa 65 Grad"
]} />

<Myths items={[
["Im BIOS kann man mit einem falschen Klick etwas zerstören", "falsch", "Die üblichen Einstellungen sind ungefährlich. Startet der PC nicht mehr, setzt ein Zurücksetzen alles auf Werk. Vorsicht ist nur bei von Hand eingetragenen Spannungen nötig."],
["Je mehr Optionen man einschaltet, desto schneller", "falsch", "Automatische Übertaktungsstufen der Boardhersteller erhöhen oft nur Spannung und Wärme. Das Speicherprofil genügt."],
["Das BIOS muss man regelmäßig neu einstellen", "falsch", "Einmal eingestellt, bleibt es so. Nur nach einem BIOS-Update oder leerer Batterie stehen die Werte wieder auf Werk."],
["Der schnelle Systemstart im BIOS bringt viel", "teils", "Er spart ein, zwei Sekunden und macht es schwerer, mit der Tastatur ins BIOS zu kommen. Für die meisten lohnt er nicht."]
]} />

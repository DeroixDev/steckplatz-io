---
title: "BIOS-Grundeinstellungen"
description: "Die wenigen Optionen, die du wirklich anfassen solltest."
updated: 2026-12-19
related:
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /bauen/erster-start/windows-installieren/
  - /bauen/optimieren/luefterkurven/
---

Im <GlossaryTooltip termKey="bios">BIOS</GlossaryTooltip> gibt es Hunderte Optionen. Für einen normalen PC brauchst du vier davon. Alles andere darf auf Auto stehen bleiben.

## Ins BIOS kommen {#ins-bios-kommen}

Drück direkt nach dem Einschalten mehrmals <kbd>Entf</kbd> oder <kbd>F2</kbd>. Viele Boards starten in einer vereinfachten Ansicht, oft Easy Mode genannt. Dort findest du fast alles aus diesem Artikel.

Verstellt? Die Option Load Optimized Defaults stellt die Werkseinstellungen wieder her.

## Speicherprofil aktivieren {#speicherprofil-aktivieren}

Das ist die wichtigste Einstellung. Ohne sie läuft dein RAM nur mit einem niedrigen Standardtakt.

1. Such nach <GlossaryTooltip termKey="expo-xmp">EXPO oder XMP</GlossaryTooltip>, bei manchen Boards heißt es DOCP.
2. Wähl das Profil mit dem Takt, der auf der RAM-Packung steht.
3. Speichern und neu starten. Danach kann der Bildschirm wieder einige Minuten schwarz bleiben.

Was passiert dabei? Auf jedem Riegel sitzt ein kleiner Chip mit geprüften Werten für Takt, Zeiten und Spannung. Standardmäßig nimmt das Board die vorsichtigen. Mit dem Profil übernimmt es die schnellen.

<Alert variant="info">
<AlertContent>
<AlertTitle>Streng genommen ist das Übertakten</AlertTitle>

Das Profil liegt oft über dem, was der CPU-Hersteller offiziell zusichert. In der Praxis läuft es meist problemlos. Stürzt der PC danach ab, nimm eine Stufe weniger.

</AlertContent>
</Alert>

## Secure Boot und TPM {#secure-boot-und-tpm}

Windows 11 verlangt ein TPM 2.0 und ein System, das Secure Boot beherrscht. Das TPM steckt bei aktuellen CPUs im Prozessor und heißt bei AMD fTPM, bei Intel PTT. Auf neuen Boards ist es meist schon aktiv.

Manche Spiele mit Anti-Cheat bestehen außerdem darauf, dass Secure Boot eingeschaltet ist. Aktivier es am besten vor der Installation.

## Lüfter und Boot-Reihenfolge {#luefter-und-boot-reihenfolge}

Die voreingestellten Lüfterkurven sind brauchbar. Ist dir der PC zu laut, hilft oft schon das Profil Silent. Mehr dazu steht unter [Lüfterkurven](/bauen/optimieren/luefterkurven/).

Für die Installation muss der PC einmal vom USB-Stick starten. Dafür brauchst du die Reihenfolge nicht zu ändern: Drück beim Start die Taste für das Boot-Menü, je nach Board <kbd>F8</kbd>, <kbd>F11</kbd> oder <kbd>F12</kbd>.

## Speichern {#speichern}

Mit <kbd>F10</kbd> speicherst du und startest neu. Das BIOS zeigt vorher oft eine Liste aller Änderungen. Steht dort etwas, das du nicht kennst, brich ab.

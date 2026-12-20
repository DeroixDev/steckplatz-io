---
title: "RAM einbauen"
description: "Die richtigen Slots und das Klicken, auf das du wartest."
updated: 2026-12-19
related:
  - /grundlagen/komponenten/arbeitsspeicher/
  - /grundlagen/kompatibilitaet/ram-kompatibilitaet/
  - /fehler/startprobleme/ram-nicht-vollstaendig/
---

Arbeitsspeicher ist schnell eingebaut. Zwei Fehler passieren dabei besonders oft: die falschen Slots und ein Riegel, der nicht ganz eingerastet ist.

## Die richtigen Slots {#die-richtigen-slots}

<BuildStep id="ram-slots" />

Der Grund liegt in der Verdrahtung: Je zwei Slots teilen sich einen Speicherkanal. Stecken beide Riegel im selben Kanal, arbeitet nur einer davon und die Bandbreite halbiert sich. Das heißt <GlossaryTooltip termKey="dual-channel">Dual Channel</GlossaryTooltip>. Der jeweils hintere Slot eines Kanals liegt elektrisch am Ende der Leitung und läuft mit hohem Takt am stabilsten, deshalb 2 und 4 statt 1 und 3.

## Einsetzen {#einsetzen}

<BuildStep id="ram-einbauen" />

## Sitz prüfen {#sitz-pruefen}

Schau von der Seite auf die Riegel. Beide müssen gleich hoch stehen, alle Klammern geschlossen sein und von den goldenen Kontakten darf fast nichts mehr zu sehen sein.

<Alert variant="info">
<AlertContent>
<AlertTitle>Nach dem ersten Start</AlertTitle>

Der Speicher läuft zunächst mit niedrigem Standardtakt. Den beworbenen Takt bekommst du erst, wenn du im BIOS das Profil <GlossaryTooltip termKey="expo-xmp">EXPO oder XMP</GlossaryTooltip> aktivierst.

</AlertContent>
</Alert>

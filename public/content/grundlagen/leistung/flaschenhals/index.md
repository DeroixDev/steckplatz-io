---
title: "Flaschenhals: Mythos und Realität"
description: "Warum jeder PC ein Limit hat und wann es dich stören sollte."
updated: 2026-12-20
related:
  - /bauen/optimieren/aufruesten/
  - /grundlagen/leistung/benchmarks-lesen/
  - /kaufen/planung/budget-aufteilen/
---

Jeder PC hat einen Flaschenhals. Immer. Gäbe es keinen, würde er unendlich viele Bilder pro Sekunde liefern. Die Frage ist also nicht, ob dein PC ein Limit hat, sondern ob es an einer Stelle sitzt, die dich stört.

## Was Limit bedeutet {#was-limit-bedeutet}

CPU und Grafikkarte arbeiten an jedem Bild nacheinander. Schafft die CPU 140 Bilder pro Sekunde und die Karte 90, siehst du 90. Die CPU wartet dann einen Teil der Zeit. Das ist kein Schaden und verschwendet auch nichts Wichtiges.

<Diagram name="limit" />

Merk dir daraus eine Sache: **Die Auflösung belastet nur die Grafikkarte.** Die CPU hat bei Full HD und 4K fast dieselbe Arbeit. Deshalb kann derselbe PC in Full HD an der CPU hängen und in 4K an der Karte.

## CPU-Limit erkennen {#cpu-limit-erkennen}

- Die Auslastung der Grafikkarte liegt deutlich unter 95 Prozent.
- Die FPS ändern sich kaum, wenn du Auflösung oder Details senkst.
- Es ruckelt in Städten, bei vielen Spielern oder großen Schlachten.

Die Gesamtauslastung der CPU hilft dabei wenig. Steht sie bei 30 Prozent, kann trotzdem ein einzelner Kern voll ausgelastet sein, und an genau dem hängt das Spiel.

## GPU-Limit erkennen {#gpu-limit-erkennen}

- Die Grafikkarte steht bei 95 bis 100 Prozent.
- Weniger Auflösung oder Details bringt sofort mehr FPS.

In Spielen mit hoher Grafik ist das der gewünschte Zustand. Das teuerste Teil arbeitet, und die Bildabstände sind meist gleichmäßiger als am CPU-Limit.

<Flow title="Test in zwei Minuten" steps={[
["FPS anzeigen", "Mit dem Overlay von Steam oder der Software deiner Grafikkarte."],
["Stelle suchen, an der es hakt", "Stehen bleiben und FPS merken."],
["Auflösung auf das Minimum", "Oder Upscaling auf Performance stellen."],
["Vergleichen", "Deutlich mehr FPS: Grafikkarte war das Limit. Fast gleich: CPU."]
]} />

## Was Online-Rechner taugen {#was-online-rechner-taugen}

Rechner, die "12 Prozent Bottleneck" ausspucken, kennen weder dein Spiel noch deine Auflösung noch deine Einstellungen. Wie du oben siehst, verschiebt ein einziger Regler das Ergebnis komplett. Eine Prozentzahl ohne diese Angaben bedeutet nichts.

Besser: zwei Tests heranziehen. Einen CPU-Test in niedriger Auflösung und einen Grafikkartentest in deiner Auflösung. Die kleinere FPS-Zahl ist ungefähr das, was du bekommst. Wie du solche Tests liest, steht unter [Benchmarks richtig lesen](/grundlagen/leistung/benchmarks-lesen/). Und ob sich der Tausch lohnt, klärt [Aufrüsten statt neu kaufen](/bauen/optimieren/aufruesten/).

/**
 * Bildschirminhalte der Illustrationen. Alles ist echte Oberfläche zum Thema:
 * lesbare Beschriftung, plausible Werte, keine Füllbalken.
 */
import { type Decal, type Plane, poly, type V2, wordmark } from "./engine"
import { C } from "./parts"

const none = { stroke: "none" } as const

/** Zeichenfläche mit Ursprung oben links, y nach unten, Maße in cm */
export type Pad = {
  w: number
  h: number
  r: (x: number, y: number, w: number, h: number, color: string) => void
  /** Linksbündiger Text, y ist die Mitte der Zeile */
  t: (x: number, y: number, text: string, size: number, color?: string) => void
  /** Mittiger Text */
  m: (x: number, y: number, text: string, size: number, color?: string) => void
  l: (points: V2[], color: string, width?: number) => void
  p: (points: V2[], color: string) => void
  c: (x: number, y: number, r: number, color: string) => void
  brand: (
    x: number,
    y: number,
    width: number,
    color: string,
    second?: string
  ) => void
}
export type Draw = (pad: Pad) => void

/** Legt eine Zeichnung auf eine Fläche. `u`, `v` ist deren untere linke Ecke. */
export const paint = (
  plane: Plane,
  c: number,
  [u, v]: V2,
  [w, h]: V2,
  draw: Draw,
  /** Maßstab der Zeichnung, etwa für kleinere Bildschirme */
  k = 1
): Decal[] => {
  const out: Decal[] = []
  const flat = plane[1] === "z"
  const mirror = plane === "+x" || plane === "-y"
  const at = (x: number, y: number): V2 => [
    mirror ? u + w - x * k : u + x * k,
    flat ? v + y * k : v + h - y * k,
  ]
  const write = (
    x: number,
    y: number,
    text: string,
    size: number,
    color: string,
    start: boolean
  ) => {
    const [a, b] = at(x, y)
    const axes: Record<
      string,
      [
        [number, number, number],
        [number, number, number],
        [number, number, number],
      ]
    > = {
      "+z": [
        [a, b, c],
        [1, 0, 0],
        [0, -1, 0],
      ],
      "+y": [
        [a, c, b],
        [1, 0, 0],
        [0, 0, 1],
      ],
      "+x": [
        [c, a, b],
        [0, -1, 0],
        [0, 0, 1],
      ],
      "-y": [
        [a, c, b],
        [-1, 0, 0],
        [0, 0, 1],
      ],
    }
    const [point, right, up] = axes[plane]
    const n: [number, number, number] =
      plane === "+z"
        ? [0, 0, 1]
        : plane === "+y"
          ? [0, 1, 0]
          : plane === "+x"
            ? [1, 0, 0]
            : [0, -1, 0]
    out.push({
      t: "text",
      n,
      at: point,
      u: right,
      up,
      size: size * k,
      text,
      fill: color,
      start,
    })
  }
  const ring = (x: number, y: number, r: number): V2[] =>
    Array.from({ length: 20 }, (_, i) =>
      at(
        x + Math.cos((i / 20) * Math.PI * 2) * r,
        y + Math.sin((i / 20) * Math.PI * 2) * r
      )
    )
  draw({
    w: w / k,
    h: h / k,
    r: (x, y, rw, rh, color) =>
      out.push(
        poly(
          plane,
          c,
          [at(x, y), at(x + rw, y), at(x + rw, y + rh), at(x, y + rh)],
          color,
          none
        )
      ),
    t: (x, y, text, size, color = C.white) =>
      write(x, y, text, size, color, true),
    m: (x, y, text, size, color = C.white) =>
      write(x, y, text, size, color, false),
    l: (points, color, width = 2.4) =>
      out.push({
        ...poly(
          plane,
          c,
          points.map(([x, y]) => at(x, y)),
          "none",
          { stroke: color, sw: width }
        ),
        open: true,
      } as Decal),
    p: (points, color) =>
      out.push(
        poly(
          plane,
          c,
          points.map(([x, y]) => at(x, y)),
          color,
          none
        )
      ),
    c: (x, y, r, color) => out.push(poly(plane, c, ring(x, y, r), color, none)),
    brand: (x, y, width, color, second) =>
      out.push(wordmark(plane, c, at(x, y), width * k, color, second)),
  })
  return out
}

const INKY = "#12383e"
const MUTED = "#6d8c91"
const PANEL = "#1b464d"
const PAPER = "#f3f8f7"
const GREEN = "#2f9e73"

/** Fenster mit Titelzeile auf ruhigem Schreibtisch */
const windowed =
  (title: string, body: (pad: Pad) => void, dark = false): Draw =>
  (s) => {
    s.r(0, 0, s.w, s.h, "#2f8577")
    s.r(0, s.h - 2, s.w, 2, INKY)
    ;[C.sky, C.gold, C.copper, C.white].forEach((color, i) =>
      s.r(s.w / 2 - 5 + i * 2.8, s.h - 1.6, 1.2, 1.2, color)
    )
    s.r(3, 2, s.w - 6, s.h - 6, dark ? INKY : PAPER)
    s.r(3, 2, s.w - 6, 2.8, dark ? PANEL : "#d8e8e5")
    s.t(4.2, 3.45, title, 1.5, dark ? C.white : INKY)
    s.c(s.w - 4.8, 3.4, 0.55, C.red)
    body(s)
  }

const row = (
  s: Pad,
  y: number,
  name: string,
  value: string,
  color = INKY,
  size = 1.5
) => {
  s.t(5, y, name, size, MUTED)
  s.t(25, y, value, size, color)
}

/** Einfaches Liniendiagramm mit Achsen */
const graph = (
  s: Pad,
  [x, y, w, h]: [number, number, number, number],
  series: [color: string, values: number[], width?: number][],
  grid = "#2a6068"
) => {
  for (let i = 0; i <= 4; i++)
    s.l(
      [
        [x, y + (h * i) / 4],
        [x + w, y + (h * i) / 4],
      ],
      grid,
      0.8
    )
  for (const [color, values, width] of series)
    s.l(
      values.map((v, i): V2 => [
        x + (w * i) / (values.length - 1),
        y + h - h * v,
      ]),
      color,
      width ?? 3
    )
}

const meter = (
  s: Pad,
  x: number,
  y: number,
  w: number,
  share: number,
  color: string,
  back = "#d3e2df",
  h = 1.3
) => {
  s.r(x, y, w, h, back)
  s.r(x, y, w * share, h, color)
}

// ---------- BIOS
const bios =
  (page: string, body: (pad: Pad) => void): Draw =>
  (s) => {
    s.r(0, 0, s.w, s.h, INKY)
    s.r(0, 0, s.w, 3.4, "#0f6c64")
    s.brand(8.4, 1.7, 13, C.white)
    s.t(17.5, 1.75, "UEFI BIOS", 1.5)
    s.t(27, 1.75, page, 1.5, "#bfe3dc")
    body(s)
    s.t(2, s.h - 1.4, "F10 Speichern   Esc Zurück", 1.15, "#8fb9b6")
  }

export const S = {
  biosHaupt: bios("Übersicht", (s) => {
    s.r(2, 5, 22.5, 9.4, PANEL)
    s.t(3.4, 6.8, "Prozessor", 1.3, C.trace)
    s.t(3.4, 9.2, "8 Kerne, 4,7 GHz", 1.7)
    s.t(3.4, 12.2, "38 °C", 2.8)
    s.r(26.5, 5, 22.7, 9.4, PANEL)
    s.t(27.9, 6.8, "Arbeitsspeicher", 1.3, C.trace)
    s.t(27.9, 9.2, "2 x 16 GB DDR5", 1.7)
    s.t(27.9, 12.2, "4800 MT/s", 2.4, C.gold)
    s.r(2, 15.8, 22.5, 8.6, PANEL)
    s.t(3.4, 17.6, "Laufwerke", 1.3, C.trace)
    s.t(3.4, 20, "M.2_1   SSD 2 TB", 1.6)
    s.t(3.4, 22.4, "SATA   leer", 1.4, "#8fb9b6")
    s.r(26.5, 15.8, 22.7, 8.6, PANEL)
    s.t(27.9, 17.6, "Lüfter", 1.3, C.trace)
    s.t(27.9, 20, "CPU_FAN   840 U/min", 1.6)
    s.t(27.9, 22.4, "Hinten   610 U/min", 1.6)
  }),
  biosExpo: bios("Speicherprofil", (s) => {
    s.t(3, 6.6, "EXPO / XMP", 2.2)
    s.r(3, 9, 45, 4.2, PANEL)
    s.t(4.4, 11.1, "Aus", 1.8, "#8fb9b6")
    s.t(16, 11.1, "DDR5-4800   1,10 V", 1.8, "#8fb9b6")
    s.r(3, 14, 45, 5, C.copper)
    s.t(4.4, 16.5, "Profil 1", 2, INKY)
    s.t(16, 16.5, "DDR5-6000   1,35 V", 2, INKY)
    s.l(
      [
        [43, 16.4],
        [44.2, 17.6],
        [46.4, 15],
      ],
      INKY,
      5
    )
    s.t(3, 22.4, "Neustart nötig, danach kurz warten", 1.4, "#bfe3dc")
  }),
  biosLuefter: bios("Lüfterkurve CPU_FAN", (s) => {
    graph(s, [7, 6, 40, 16], [[C.trace, [0.2, 0.2, 0.24, 0.34, 0.52, 0.78, 1]]])
    ;[0.2, 0.24, 0.52, 1].forEach((v, i) =>
      s.c(7 + [0, 13.3, 26.7, 40][i], 22 - 16 * v, 0.8, C.copper)
    )
    s.t(2, 6.4, "100 %", 1.2, "#bfe3dc")
    s.t(2, 21.6, "0 %", 1.2, "#bfe3dc")
    ;["30 °C", "50 °C", "70 °C", "90 °C"].forEach((t, i) =>
      s.m(8 + i * 12.8, 24, t, 1.2, "#bfe3dc")
    )
  }),
  biosBoot: bios("Startreihenfolge", (s) => {
    ;[
      ["1", "Windows Boot Manager", "M.2_1"],
      ["2", "USB-Stick", "UEFI"],
      ["3", "Netzwerk", "PXE"],
    ].forEach(([n, a, b], i) => {
      s.r(3, 6 + i * 5.4, 45, 4.4, i ? PANEL : "#0f6c64")
      s.t(4.6, 8.3 + i * 5.4, n, 2, C.gold)
      s.t(8, 8.3 + i * 5.4, a, 1.8)
      s.t(38, 8.3 + i * 5.4, b, 1.5, "#bfe3dc")
    })
  }),
  biosLeer: bios("Laufwerke", (s) => {
    ;[
      ["M.2_1", "Nicht belegt", C.red],
      ["M.2_2", "SSD 1 TB", C.leaf],
      ["SATA_1", "Abgeschaltet", C.gold],
      ["SATA_2", "Abgeschaltet", C.gold],
    ].forEach(([a, b, color], i) => {
      s.r(3, 5.6 + i * 4.8, 45, 4, PANEL)
      s.t(4.6, 7.7 + i * 4.8, a, 1.8)
      s.c(20, 7.6 + i * 4.8, 0.8, color)
      s.t(22, 7.7 + i * 4.8, b, 1.8, color)
    })
  }),
  biosFlash: bios("BIOS-Update", (s) => {
    s.m(25.6, 9, "Neue Version wird geschrieben", 2)
    meter(s, 8, 12.4, 35, 0.62, C.copper, PANEL, 3)
    s.m(25.6, 18.4, "62 %", 3.2, C.gold)
    s.m(25.6, 22.6, "PC nicht ausschalten", 1.7, "#bfe3dc")
  }),

  // ---------- Windows und Programme
  absturz: ((s) => {
    s.r(0, 0, s.w, s.h, "#2c6fb5")
    s.t(5, 6, ":(", 6)
    s.t(5, 12, "Auf dem PC ist ein Problem aufgetreten.", 1.6)
    s.t(5, 14.4, "Er wird neu gestartet. 35 % abgeschlossen", 1.6)
    s.t(5, 20, "Stillstandcode:", 1.4, "#cfe2f5")
    s.t(5, 22.6, "WHEA_UNCORRECTABLE_ERROR", 1.8)
  }) as Draw,
  reparatur: ((s) => {
    s.r(0, 0, s.w, s.h, "#0b2125")
    for (let i = 0; i < 8; i++)
      s.c(
        25.6 + Math.cos((i / 8) * 6.28) * 3,
        10 + Math.sin((i / 8) * 6.28) * 3,
        0.35 + i * 0.06,
        C.white
      )
    s.m(25.6, 18, "Automatische Reparatur", 2)
    s.m(25.6, 21.4, "wird vorbereitet", 1.6, "#8fb9b6")
  }) as Draw,
  keinSignal: ((s) => {
    s.r(0, 0, s.w, s.h, "#091a1d")
    s.r(14, 9.4, 23.2, 9.6, "#15383f")
    s.m(25.6, 13, "Kein Signal", 2.6)
    s.m(25.6, 16.4, "DisplayPort 1", 1.5, "#8fb9b6")
  }) as Draw,
  schwarz: ((s) => s.r(0, 0, s.w, s.h, "#091a1d")) as Draw,
  temperaturen: windowed("Sensoren", (s) => {
    ;[
      ["CPU", 0.72, "72 °C", C.copper],
      ["GPU", 0.64, "64 °C", C.pcb],
      ["GPU-Speicher", 0.78, "78 °C", C.copper],
      ["SSD", 0.46, "46 °C", C.pcb],
      ["Gehäuse", 0.33, "33 °C", C.pcb],
    ].forEach(([n, v, t, color], i) => {
      s.t(5, 7.4 + i * 3.3, n as string, 1.6, INKY)
      meter(s, 17, 6.7 + i * 3.3, 20, v as number, color as string)
      s.t(39, 7.4 + i * 3.3, t as string, 1.7, INKY)
    })
  }),
  ueberhitzt: windowed("Sensoren", (s) => {
    s.r(4, 6, 20, 15.4, "#fbe0da")
    s.t(5.4, 8, "CPU", 1.6, INKY)
    s.t(5.4, 13, "97 °C", 5, "#c8321f")
    s.t(5.4, 18.6, "Takt gedrosselt", 1.5, "#c8321f")
    graph(
      s,
      [27, 7, 18.6, 13],
      [
        ["#c8321f", [0.2, 0.5, 0.82, 0.93, 0.95, 0.95, 0.95], 4],
        [C.pcb, [0.9, 0.9, 0.86, 0.6, 0.5, 0.46, 0.44], 3],
      ],
      "#cfdedb"
    )
    s.t(27, 5.9, "Temperatur", 1.2, "#c8321f")
    s.t(37.6, 5.9, "Takt", 1.2, "#1f7f6d")
  }),
  stresstest: windowed("Belastungstest", (s) => {
    s.t(5, 7.2, "Läuft seit 30:00 min", 1.8, INKY)
    s.t(33, 7.2, "0 Fehler", 1.8, GREEN)
    graph(
      s,
      [5, 9.6, 40, 8],
      [[C.copper, [0.3, 0.66, 0.74, 0.76, 0.77, 0.77, 0.77, 0.77], 4]],
      "#cfdedb"
    )
    s.t(5, 20.4, "CPU 100 %   78 °C   4,9 GHz", 1.6, INKY)
  }),
  frametimes: windowed("Frametimes", (s) => {
    graph(
      s,
      [5, 7, 40, 9],
      [
        [
          C.copper,
          [
            0.2, 0.22, 0.2, 0.88, 0.22, 0.2, 0.24, 0.2, 0.96, 0.2, 0.22, 0.2,
            0.7, 0.2,
          ],
          3,
        ],
      ],
      "#cfdedb"
    )
    s.t(5, 19.4, "Schnitt 118 FPS", 1.8, INKY)
    s.t(25, 19.4, "1 % Low 41 FPS", 1.8, "#c8321f")
  }),
  fps: windowed("FPS-Messung", (s) => {
    graph(
      s,
      [5, 7, 40, 8.6],
      [[C.pcb, [0.7, 0.74, 0.66, 0.72, 0.78, 0.7, 0.73, 0.68, 0.75, 0.71], 4]],
      "#cfdedb"
    )
    ;[
      ["Schnitt", "124"],
      ["1 % Low", "96"],
      ["0,1 % Low", "78"],
    ].forEach(([a, b], i) => {
      s.t(5 + i * 14, 18, a, 1.3, MUTED)
      s.t(5 + i * 14, 20.4, b, 2.6, INKY)
    })
  }),
  benchmark: windowed("Vergleich, WQHD, FPS im Schnitt", (s) => {
    ;[
      ["Karte A", 142],
      ["Karte B", 121],
      ["Karte C", 98],
      ["Karte D", 74],
    ].forEach(([n, v], i) => {
      s.t(5, 7.8 + i * 3.9, n as string, 1.6, INKY)
      meter(
        s,
        14,
        6.6 + i * 3.9,
        26,
        (v as number) / 150,
        i ? C.pcb : C.copper,
        "#e4eeec",
        2.4
      )
      s.t(41, 7.8 + i * 3.9, String(v), 1.8, INKY)
    })
  }),
  limit: windowed("Auslastung im Spiel", (s) => {
    ;[
      ["CPU", 0.98, "98 %", C.copper],
      ["Grafikkarte", 0.61, "61 %", C.pcb],
    ].forEach(([n, v, t, color], i) => {
      s.t(5, 8 + i * 6, n as string, 1.8, INKY)
      meter(s, 17, 6.6 + i * 6, 22, v as number, color as string, "#d3e2df", 3)
      s.t(40.4, 8.2 + i * 6, t as string, 1.9, INKY)
    })
    s.t(5, 19.6, "Die CPU bremst, die Karte wartet", 1.6, "#b4541c")
  }),
  vram: windowed("Grafikspeicher", (s) => {
    s.t(5, 8, "Belegt", 1.6, MUTED)
    s.t(5, 11.4, "11,6 von 12 GB", 3, INKY)
    meter(s, 5, 14.2, 40, 0.97, C.copper, "#d3e2df", 3)
    s.t(5, 20, "Texturen  8,1      Puffer  2,3      System  1,2", 1.35, INKY)
  }),
  ramBericht: windowed("Systeminfo", (s) => {
    row(s, 8, "Eingebaut", "32 GB", INKY, 1.8)
    row(s, 11.4, "Verwendbar", "16 GB", "#c8321f", 1.8)
    row(s, 14.8, "Geschwindigkeit", "4800 MT/s", INKY, 1.8)
    row(s, 18.2, "Steckplätze", "1 von 4", "#c8321f", 1.8)
  }),
  speichertest: ((s) => {
    s.r(0, 0, s.w, s.h, "#123a7a")
    s.r(0, 0, s.w, 3.2, C.copper)
    s.t(2, 1.7, "Speichertest", 1.7, INKY)
    s.t(2, 6, "Durchlauf 2 von 4      Test 7      64 %", 1.6)
    meter(s, 2, 8, 47, 0.64, C.leaf, "#0b2858", 1.6)
    s.t(2, 13, "RAM  32 GB  DDR5-6000", 1.6)
    s.t(2, 17, "Fehler", 1.8, "#cfe2f5")
    s.t(12, 17, "3", 4, "#ff9d86")
    s.t(2, 22.6, "0x0007A3C410  Bit 14", 1.5, "#ff9d86")
  }) as Draw,
  ereignisse: windowed("Ereignisanzeige, System", (s) => {
    ;[
      ["Fehler", "WHEA-Logger", "18", "14:02", "#c8321f"],
      ["Kritisch", "Kernel-Power", "41", "14:03", "#c8321f"],
      ["Warnung", "Disk", "51", "13:40", "#b4761c"],
      ["Info", "Windows Update", "19", "12:11", "#1f7f6d"],
      ["Fehler", "WHEA-Logger", "18", "11:27", "#c8321f"],
    ].forEach(([a, b, c, d, color], i) => {
      if (i % 2) s.r(3.6, 5.6 + i * 3.2, s.w - 7.2, 3.2, "#e6f0ee")
      s.c(5.4, 7.2 + i * 3.2, 0.6, color)
      s.t(7, 7.25 + i * 3.2, a, 1.4, color)
      s.t(16, 7.25 + i * 3.2, b, 1.4, INKY)
      s.t(32, 7.25 + i * 3.2, c, 1.4, INKY)
      s.t(39, 7.25 + i * 3.2, d, 1.4, MUTED)
    })
  }),
  datentraeger: windowed("Datenträgerverwaltung", (s) => {
    s.t(5, 7, "Datenträger 0   1 TB", 1.4, INKY)
    s.r(5, 8.4, 40, 4, C.pcb)
    s.t(6, 10.4, "C:  Windows  NTFS", 1.5)
    s.t(5, 14.6, "Datenträger 1   2 TB", 1.4, INKY)
    s.r(5, 16, 40, 4, "#2b3a3d")
    s.t(6, 18, "Nicht zugeordnet", 1.5, C.gold)
  }),
  kopieren: windowed("Abbild erstellen", (s) => {
    s.t(5, 7.6, "Alte Festplatte  >  Neues Laufwerk", 1.6, INKY)
    meter(s, 5, 10, 40, 0.48, C.pcb, "#d3e2df", 3)
    s.t(5, 16, "482 von 1000 GB gelesen", 1.6, INKY)
    s.t(5, 19.2, "Lesefehler: 12, übersprungen", 1.5, "#b4541c")
  }),
  installation: ((s) => {
    s.r(0, 0, s.w, s.h, "#2c6fb5")
    s.r(9, 4, 33.2, 20.8, PAPER)
    s.t(11, 7, "Wo soll Windows installiert werden?", 1.5, INKY)
    ;[
      ["Laufwerk 0", "2 TB frei", true],
      ["Laufwerk 1", "1 TB Daten", false],
    ].forEach(([a, b, on], i) => {
      s.r(11, 9.4 + i * 3.8, 29.2, 3.2, on ? "#cfe2f5" : "#e6f0ee")
      s.t(12, 11 + i * 3.8, a as string, 1.4, INKY)
      s.t(28, 11 + i * 3.8, b as string, 1.4, INKY)
    })
    s.r(32, 20, 8.2, 3, "#2c6fb5")
    s.m(36.1, 21.5, "Weiter", 1.4)
  }) as Draw,
  linux: ((s) => {
    s.r(0, 0, s.w, s.h, "#3a2a4d")
    s.r(3, 2.4, 45.2, 22.4, "#17131f")
    s.t(4.4, 5, "~ $ lsblk", 1.6, C.leaf)
    s.t(4.4, 7.6, "nvme0n1      1,8T  disk", 1.5)
    s.t(4.4, 10, "  nvme0n1p1  512M  /boot", 1.5)
    s.t(4.4, 12.4, "  nvme0n1p2  1,8T  /", 1.5)
    s.t(4.4, 15.6, "~ $ sudo apt upgrade", 1.6, C.leaf)
    s.t(4.4, 18.2, "Grafiktreiber wird eingerichtet", 1.5)
    s.t(4.4, 21.4, "~ $ _", 1.6, C.leaf)
  }) as Draw,
  treiber: windowed("Updates", (s) => {
    ;[
      ["Chipsatz", "Aktuell"],
      ["Grafiktreiber", "Aktuell"],
      ["Netzwerk", "Aktuell"],
      ["Audio", "Neu"],
    ].forEach(([a, b], i) => {
      s.r(5, 6 + i * 3.9, 40, 3.2, "#e6f0ee")
      s.t(6.2, 7.6 + i * 3.9, a, 1.6, INKY)
      s.t(35, 7.6 + i * 3.9, b, 1.5, b === "Neu" ? "#b4541c" : GREEN)
    })
  }),
  ton: windowed("Tonausgabe", (s) => {
    ;[
      ["Monitor (HDMI)", true],
      ["Lautsprecher", false],
      ["Kopfhörer, vorn", false],
    ].forEach(([a, on], i) => {
      s.c(6.4, 8.4 + i * 4, 1.1, on ? C.copper : "#c5d6d3")
      if (on) s.c(6.4, 8.4, 0.5, PAPER)
      s.t(9, 8.5 + i * 4, a as string, 1.8, INKY)
    })
    s.t(34, 8.5, "aktiv", 1.5, "#b4541c")
  }),
  hertz: windowed("Erweiterte Anzeige", (s) => {
    s.t(5, 7.6, "Aktualisierungsrate", 1.7, INKY)
    ;["60 Hz", "120 Hz", "165 Hz"].forEach((t, i) => {
      s.r(5, 9.6 + i * 3.8, 22, 3.3, i === 2 ? C.copper : "#e6f0ee")
      s.t(6.4, 11.3 + i * 3.8, t, 1.7, INKY)
    })
    s.t(30, 11.3, "war eingestellt", 1.3, MUTED)
    s.t(30, 18.9, "kann der Monitor", 1.3, INKY)
  }),
  tempo: windowed("Netzwerktest", (s) => {
    s.t(5, 8, "Download", 1.5, MUTED)
    s.t(5, 11.6, "94 Mbit/s", 3.6, INKY)
    s.t(5, 16, "Verbunden mit 100 Mbit/s", 1.5, "#b4541c")
    s.t(5, 19, "Möglich wären 2500", 1.5, GREEN)
    s.l(
      [
        [33, 19],
        [36, 13],
        [39, 16],
        [42, 9],
        [45, 12],
      ],
      C.pcb,
      4
    )
  }),
  geraete: windowed("Geräte-Manager", (s) => {
    ;[
      ["USB-Controller", INKY, 5],
      ["USB-Hub", INKY, 7.4],
      ["Unbekanntes Gerät", "#b4541c", 7.4],
      ["Maus", INKY, 7.4],
      ["Tastatur", INKY, 7.4],
    ].forEach(([t, color, x], i) =>
      s.t(x as number, 7.4 + i * 3, t as string, 1.6, color as string)
    )
    s.p(
      [
        [30, 14.6],
        [32.4, 14.6],
        [31.2, 12.4],
      ],
      C.gold
    )
    s.m(31.2, 13.9, "!", 1.2, INKY)
  }),
  spannung: windowed("Spannungskurve Grafikkarte", (s) => {
    graph(
      s,
      [6, 6.6, 39, 13],
      [
        ["#b7c9c6", [0.2, 0.34, 0.5, 0.66, 0.8, 0.92], 3],
        [C.copper, [0.2, 0.4, 0.66, 0.78, 0.78, 0.78], 4.5],
      ],
      "#dbe7e4"
    )
    s.c(6 + 39 * 0.6, 19.6 - 13 * 0.78, 0.9, "#b4541c")
    s.t(31, 11.4, "2700 MHz bei 0,95 V", 1.2, "#b4541c")
    s.t(6, 21.2, "0,70 V", 1.2, MUTED)
    s.t(40.6, 21.2, "1,10 V", 1.2, MUTED)
  }),
  uebertakten: windowed("Übertakten", (s) => {
    ;[
      ["GPU-Takt", "+120 MHz", 0.62],
      ["Speicher", "+800 MHz", 0.7],
      ["Power-Limit", "110 %", 0.85],
    ].forEach(([a, b, v], i) => {
      s.t(5, 8 + i * 4.8, a as string, 1.6, INKY)
      meter(s, 16, 7.4 + i * 4.8, 18, v as number, C.copper, "#d3e2df", 0.9)
      s.c(16 + 18 * (v as number), 7.85 + i * 4.8, 1.1, INKY)
      s.t(36.4, 8 + i * 4.8, b as string, 1.5, INKY)
    })
  }),

  // ---------- Kaufen und Planen
  preisverlauf: windowed("Preisverlauf, 12 Monate", (s) => {
    graph(
      s,
      [6, 7, 39, 11],
      [
        [
          C.copper,
          [0.1, 0.06, 0.04, 0.06, 0.12, 0.14, 0.24, 0.44, 0.74, 1],
          4.5,
        ],
      ],
      "#dbe7e4"
    )
    s.t(6, 20.2, "Jan", 1.3, MUTED)
    s.t(41.6, 20.2, "Dez", 1.3, MUTED)
    s.t(35, 6.4, "Höchststand", 1.3, "#b4541c")
  }),
  preiswelle: windowed("Preis seit Verkaufsstart", (s) => {
    graph(
      s,
      [6, 7, 39, 11],
      [[C.pcb, [1, 0.9, 0.78, 0.7, 0.62, 0.58, 0.34, 0.5, 0.5, 0.48], 4.5]],
      "#dbe7e4"
    )
    s.c(6 + (39 * 6) / 9, 7 + 11 * 0.66, 1, C.copper)
    s.t(27, 17.2, "Aktionswoche", 1.3, "#b4541c")
    s.t(6, 20.2, "Start", 1.3, MUTED)
    s.t(38, 20.2, "Nachfolger", 1.3, MUTED)
  }),
  vergleich: windowed("Preisvergleich  Lüfter 120 mm", (s) => {
    ;[
      ["Laden A", "15,90 €", "+ 0,00 €", "auf Lager"],
      ["Laden B", "13,90 €", "+ 5,90 €", "3 Tage"],
      ["Laden C", "12,50 €", "+ 4,90 €", "unbekannt"],
    ].forEach(([a, b, c, d], i) => {
      s.r(5, 6.2 + i * 5, 40, 4.2, i ? "#e6f0ee" : "#d2ebe5")
      s.t(6.2, 8.3 + i * 5, a, 1.6, INKY)
      s.t(17, 8.3 + i * 5, b, 2.1, INKY)
      s.t(26.4, 8.3 + i * 5, c, 1.3, MUTED)
      s.t(35, 8.3 + i * 5, d, 1.3, i === 2 ? "#b4541c" : GREEN)
    })
  }),
  deal: ((s) => {
    s.r(0, 0, s.w, s.h, PAPER)
    s.r(0, 0, s.w, 4, C.red)
    s.t(2, 2.1, "NUR HEUTE  -40 %", 2)
    s.t(4, 8.4, "Netzteil 750 W", 2, INKY)
    s.t(4, 13, "199 €", 2.6, MUTED)
    s.l(
      [
        [3.6, 13.2],
        [12, 12.6],
      ],
      C.red,
      3.4
    )
    s.t(16, 13, "119 €", 4, "#c8321f")
    s.r(4, 17.6, 43, 6.4, "#fff0d4")
    s.t(5.4, 19.6, "Üblicher Preis der letzten 90 Tage:", 1.4, INKY)
    s.t(5.4, 22.2, "124 €", 2, INKY)
  }) as Draw,
  anzeige: ((s) => {
    s.r(0, 0, s.w, s.h, PAPER)
    s.r(0, 0, s.w, 3.6, C.leaf)
    s.t(2, 1.9, "Kleinanzeige", 1.7, INKY)
    s.r(3, 6, 18, 12, C.ice)
    s.r(5, 9.4, 14, 5, C.night)
    s.c(8.6, 11.9, 2, C.trace)
    s.c(15.2, 11.9, 2, C.trace)
    s.t(24, 8, "Grafikkarte, 2 Jahre alt", 1.7, INKY)
    s.t(24, 12, "240 €  VB", 2.8, INKY)
    s.t(24, 16, "Rechnung vorhanden", 1.5, GREEN)
    s.t(24, 18.6, "Test vor Ort möglich", 1.5, GREEN)
    s.r(24, 21.4, 16, 3.6, C.pcb)
    s.m(32, 23.2, "Nachricht", 1.5)
  }) as Draw,
  teileliste: windowed("Teileliste", (s) => {
    ;[
      ["CPU", "AM5, 8 Kerne", "passt"],
      ["Mainboard", "AM5, ATX", "passt"],
      ["RAM", "2 x 16 GB", "passt"],
      ["Grafikkarte", "16 GB", "passt"],
      ["Netzteil", "750 W", "passt"],
    ].forEach(([a, b, c], i) => {
      if (i % 2 === 0) s.r(4, 6 + i * 2.9, s.w - 8, 2.9, "#e6f0ee")
      s.l(
        [
          [5, 7.4 + i * 2.9],
          [5.7, 8.1 + i * 2.9],
          [7, 6.5 + i * 2.9],
        ],
        GREEN,
        3.4
      )
      s.t(8.4, 7.4 + i * 2.9, a, 1.5, INKY)
      s.t(20, 7.4 + i * 2.9, b, 1.4, MUTED)
      s.t(39, 7.4 + i * 2.9, c, 1.5, INKY)
    })
  }),
  datenblatt: windowed("Datenblatt Arbeitsspeicher", (s) => {
    row(s, 7.4, "Typ", "DDR5")
    s.r(4, 8.9, s.w - 8, 2.6, "#ffe2bd")
    row(s, 10.3, "Takt", "6000 MT/s")
    s.r(4, 11.8, s.w - 8, 2.6, "#ffe2bd")
    row(s, 13.2, "Latenz", "CL30, also 10 ns")
    row(s, 16.1, "Spannung", "1,35 V")
    row(s, 19, "Kapazität", "2 x 16 GB")
  }),

  // ---------- Alltag und Spiele
  spiel: ((s) => game(s)) as Draw,
  spielHud: ((s) => {
    game(s)
    s.r(1.4, 1.4, 13, 4.2, INKY)
    s.t(2.4, 3.5, "144 FPS", 2.4, C.gold)
  }) as Draw,
  artefakte: ((s) => {
    game(s)
    ;[
      [8, 9, 6, 1],
      [20, 14, 9, 1.4],
      [31, 5, 5, 1],
      [14, 20, 12, 1.2],
      [38, 17, 8, 1.4],
      [27, 23, 6, 1],
    ].forEach(([x, y, w, h], i) =>
      s.r(x, y, w, h, ["#ff3ec8", "#3effa8", "#ffe93e"][i % 3])
    )
    for (let i = 0; i < 14; i++)
      s.r(
        4 + ((i * 17) % 43),
        3 + ((i * 11) % 22),
        1.2,
        1.2,
        i % 2 ? "#ff3ec8" : "#3effa8"
      )
  }) as Draw,
  spielAbsturz: ((s) => {
    game(s)
    s.r(11, 8, 29, 12.6, PAPER)
    s.r(11, 8, 29, 2.8, "#d8e8e5")
    s.t(12.2, 9.45, "spiel.exe", 1.4, INKY)
    s.t(12.6, 13.4, "Das Programm reagiert nicht mehr.", 1.35, INKY)
    s.r(29.6, 16.4, 8.8, 2.8, C.copper)
    s.m(34, 17.8, "Schließen", 1.3, INKY)
  }) as Draw,
  eingefroren: ((s) => {
    windowed("Video, 12:07", (pad) => {
      pad.r(4, 6, 43.2, 15.4, "#274f57")
      pad.p(
        [
          [22.6, 10],
          [22.6, 17.6],
          [29.4, 13.8],
        ],
        C.white
      )
    })(s)
    s.p(
      [
        [32, 12],
        [32, 18],
        [33.5, 16.6],
        [34.6, 19],
        [35.6, 18.5],
        [34.5, 16.2],
        [36.4, 16],
      ],
      C.white
    )
    for (let i = 0; i < 8; i++)
      s.c(
        40 + Math.cos((i / 8) * 6.28) * 1.6,
        17 + Math.sin((i / 8) * 6.28) * 1.6,
        0.3,
        C.sky
      )
  }) as Draw,
  aufloesung: ((s) => {
    game(s)
    s.r(s.w / 2, 0, s.w / 2, s.h, "#4f7f8f")
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 7; j++)
        s.r(
          s.w / 2 + i * 4.27,
          j * 4.12,
          4.27,
          4.12,
          ["#7cc0dd", "#5aa58f", "#3d8c79", "#8fc9ea"][
            (i * 3 + j * (j > 3 ? 2 : 1)) % 4
          ]
        )
    s.l(
      [
        [s.w / 2, 0],
        [s.w / 2, s.h],
      ],
      C.white,
      5
    )
    s.r(2, 2, 9, 3, INKY)
    s.t(2.9, 3.55, "2160p", 1.9)
    s.r(s.w - 11, 2, 9, 3, INKY)
    s.t(s.w - 10, 3.55, "1080p", 1.9)
  }) as Draw,
  tabelle: windowed("Haushalt 2026", (s) => {
    ;["Monat", "Miete", "Strom", "Rest"].forEach((t, i) => {
      s.r(4 + i * 10.8, 5.4, 10.4, 2.6, "#c9e2dc")
      s.t(4.8 + i * 10.8, 6.75, t, 1.35, INKY)
    })
    ;[
      ["Januar", "720", "84", "610"],
      ["Februar", "720", "81", "588"],
      ["März", "720", "76", "634"],
      ["April", "720", "70", "652"],
    ].forEach((cells, r) =>
      cells.forEach((t, i) => s.t(4.8 + i * 10.8, 9.9 + r * 3, t, 1.4, INKY))
    )
  }),
  schnitt: ((s) => {
    s.r(0, 0, s.w, s.h, "#16292d")
    s.r(2, 2, 14, 13, "#21414a")
    s.t(3, 4, "Clips", 1.3, "#8fb9b6")
    ;[0, 1, 2, 3].forEach((i) =>
      s.r(
        3 + (i % 2) * 6.2,
        5.6 + Math.floor(i / 2) * 4.4,
        5.4,
        3.6,
        [C.sky, C.copper, C.leaf, C.gold][i]
      )
    )
    s.r(18, 2, 31, 13, C.sky)
    s.p(
      [
        [18, 15],
        [28, 6],
        [36, 12],
        [41, 8],
        [49, 15],
      ],
      C.pcb
    )
    s.c(43, 5, 1.6, C.gold)
    ;[
      [2, 17.4, 18, C.copper],
      [21, 17.4, 15, C.sky],
      [37, 17.4, 12, C.leaf],
      [2, 21, 30, C.trace],
      [33, 21, 16, C.trace],
    ].forEach(([x, y, w, color]) =>
      s.r(x as number, y as number, w as number, 3, color as string)
    )
    s.l(
      [
        [24, 16.4],
        [24, 26],
      ],
      C.white,
      3
    )
  }) as Draw,
  foto: ((s) => {
    s.r(0, 0, s.w, s.h, "#16292d")
    s.r(2, 2, 34, 22, C.sky)
    s.c(29, 6.4, 2.2, C.gold)
    s.p(
      [
        [2, 24],
        [2, 17],
        [11, 9],
        [18, 16],
        [26, 7],
        [36, 18],
        [36, 24],
      ],
      C.pcb
    )
    s.p(
      [
        [2, 24],
        [14, 18],
        [26, 21],
        [36, 19],
        [36, 24],
      ],
      C.leaf
    )
    s.t(38, 3.6, "Belichtung", 1.4)
    s.t(38, 8.6, "Kontrast", 1.4)
    s.t(38, 13.6, "Wärme", 1.4)
    ;[0.6, 0.4, 0.7].forEach((v, i) => {
      s.r(38, 5.4 + i * 5, 11, 0.5, "#8fb9b6")
      s.c(38 + 11 * v, 5.65 + i * 5, 0.8, C.copper)
    })
    s.r(38, 20.4, 11, 3.4, C.copper)
    s.m(43.5, 22.2, "Export", 1.5, INKY)
  }) as Draw,
  datenfluss: ((s) => {
    s.r(0, 0, s.w, s.h, PAPER)
    ;[
      ["SSD", 2, C.sky],
      ["RAM", 14.6, C.leaf],
      ["CPU", 27.2, C.copper],
      ["GPU", 39.8, C.gold],
    ].forEach(([t, x, color], i) => {
      s.r(x as number, 9, 9.4, 7, color as string)
      s.m((x as number) + 4.7, 12.6, t as string, 2.4, INKY)
      if (i < 3)
        s.p(
          [
            [(x as number) + 9.9, 11.6],
            [(x as number) + 11.9, 12.6],
            [(x as number) + 9.9, 13.6],
          ],
          INKY
        )
    })
    s.t(2, 5, "Doppelklick", 1.8, INKY)
    s.t(42, 20.6, "Bild", 1.8, INKY)
  }) as Draw,
  news: ((s) => {
    s.r(0, 0, s.w, s.h, PAPER)
    s.r(0, 0, s.w, 3.6, C.white)
    s.brand(8, 1.8, 12.6, INKY, "#0f6c64")
    s.t(38, 1.9, "News", 1.6, INKY)
    s.r(2, 5.2, 23, 12.4, "#ffe2bd")
    graph(
      s,
      [4, 7, 19, 8.6],
      [[C.copper, [0.05, 0.08, 0.2, 0.5, 1], 4.5]],
      "#f2cfa2"
    )
    s.t(2, 20, "RAM-Preise steigen weiter", 1.8, INKY)
    s.t(2, 23, "Was das für deinen PC heißt", 1.4, MUTED)
    ;["Neue Grafikkarten", "BIOS-Update AM5", "SSD-Prognose 2027"].forEach(
      (t, i) => {
        s.r(27.4, 5.2 + i * 6.6, 21.6, 5.6, "#e3efec")
        s.t(28.6, 8 + i * 6.6, t, 1.5, INKY)
      }
    )
  }) as Draw,
  prognose: windowed("Speicherpreise, Prognose", (s) => {
    graph(s, [6, 6.8, 39, 11.4], [], "#dbe7e4")
    s.r(26, 6.4, 19.6, 12.2, "#fff0dc")
    s.l(
      [
        [6, 17.4],
        [12, 17],
        [19, 14.8],
        [26, 11.4],
      ],
      C.copper,
      4.5
    )
    ;[0, 1, 2, 3].forEach((i) =>
      s.l(
        [
          [27.6 + i * 4.4, 10.8 - i * 1],
          [30 + i * 4.4, 10.2 - i * 1],
        ],
        "#b4541c",
        4.5
      )
    )
    s.t(29, 16.6, "Schätzung", 1.4, "#b4541c")
    s.t(6, 20.2, "2026", 1.4, MUTED)
    s.t(41, 20.2, "2027", 1.4, MUTED)
  }),
} satisfies Record<string, Draw>

function game(s: Pad) {
  s.r(0, 0, s.w, s.h, "#8fc9ea")
  s.c(41, 6, 2.6, C.gold)
  s.p(
    [
      [0, 18],
      [9, 8],
      [16, 15],
      [25, 5],
      [36, 16],
      [43, 10],
      [51.2, 17],
      [51.2, 22],
      [0, 22],
    ],
    "#5f9fb5"
  )
  s.p(
    [
      [0, 22],
      [12, 15.6],
      [26, 20],
      [40, 15],
      [51.2, 19],
      [51.2, 28.8],
      [0, 28.8],
    ],
    C.pcb
  )
  // Burg, Weg und Spielfigur
  s.r(22, 10.6, 8, 8, "#e9d8c0")
  s.r(20.6, 8.4, 3, 10.2, "#d9c3a6")
  s.r(28.4, 8.4, 3, 10.2, "#d9c3a6")
  s.p(
    [
      [20.2, 8.4],
      [24, 8.4],
      [22.1, 5.6],
    ],
    C.copper
  )
  s.p(
    [
      [28, 8.4],
      [31.8, 8.4],
      [29.9, 5.6],
    ],
    C.copper
  )
  s.p(
    [
      [24.6, 18.6],
      [27.4, 18.6],
      [33, 28.8],
      [17, 28.8],
    ],
    "#f0dcb8"
  )
  s.r(24.6, 20.6, 2.6, 3.6, C.red)
  s.c(25.9, 19.6, 1.1, "#f6cfb4")
  s.r(24.4, 24.2, 1.2, 2.4, INKY)
  s.r(26.2, 24.2, 1.2, 2.4, INKY)
  s.r(2, 25.4, 11, 1.4, INKY)
  s.r(2.2, 25.6, 8, 1, C.red)
}

export type ScreenName = keyof typeof S

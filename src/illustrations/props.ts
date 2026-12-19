/** Requisiten der Illustrationen, Maße in cm */
import {
  box,
  chamfer,
  cylinder,
  dark,
  disc,
  extrude,
  light,
  type Model,
  move,
  path,
  pill,
  rect,
  ring,
  text,
  type V,
  type V2,
  wire,
  wordmark,
} from "./engine"
import { C, caseFan, keyboard, socketFrame } from "./parts"
import { type Draw, paint, S } from "./screens"

const thin = { sw: 0.7 }
const none = { stroke: "none" } as const
const INKY = "#12383e"

// ---------- Bildschirme
export const monitor = (draw: Draw = S.biosHaupt): Model => [
  box([17, -7, 0], [20, 16, 0.9], C.steel),
  box([25, -1.6, 0.9], [4, 1.4, 12], C.steel),
  box([0, 0, 9.6], [54, 2, 32], C.night, [
    ...paint("+y", 2, [1.4, 11.4], [51.2, 28.8], draw),
    rect("+y", 2, [1.4, 11.4], [51.2, 28.8], "none"),
    wordmark("+y", 2, [27, 10.5], 6, "#8fb9b6"),
    rect("-y", 0, [20, 18], [14, 12], C.slate),
  ]),
]

export const laptop = (draw: Draw): Model => [
  box([0, 0, 0], [35, 23, 1.5], C.steel, [
    ...Array.from({ length: 5 }, (_, r) =>
      Array.from({ length: 13 }, (_, i) =>
        r === 4 && i > 2 && i < 9
          ? []
          : [
              pill(
                "+z",
                1.5,
                [1.4 + i * 2.5, 1.6 + r * 2.4],
                [2.1, 2],
                0.3,
                C.night,
                thin
              ),
            ]
      ).flat()
    ).flat(),
    pill("+z", 1.5, [8.9, 11.2], [14.6, 2], 0.3, C.night, thin),
    pill("+z", 1.5, [11, 15], [13, 6.6], 0.4, C.ice, thin),
  ]),
  box([0, -0.9, 0.6], [35, 0.9, 21.6], C.night, [
    ...paint("+y", 0, [1.2, 2.2], [32.6, 18.34], draw, 32.6 / 51.2),
    rect("+y", 0, [1.2, 2.2], [32.6, 18.34], "none"),
  ]),
]

// ---------- Papier und Schilder
/** Blatt, liegt flach, Schrift zum Betrachter */
export const sheet = (w: number, d: number, draw: Draw): Model => [
  box(
    [0, 0, 0],
    [w, d, 0.2],
    "#ffffff",
    paint("+z", 0.2, [0, 0], [w, d], draw),
    { sides: { "+z": "#fbfdfc" } }
  ),
]

export const clipboard = (draw: Draw): Model => [
  box([0, 0, 0], [24, 31, 0.5], C.card),
  box(
    [1.2, 2.4, 0.5],
    [21.6, 27.6, 0.2],
    "#ffffff",
    paint("+z", 0.7, [1.2, 2.4], [21.6, 27.6], draw),
    { sides: { "+z": "#fbfdfc" } }
  ),
  box([7.5, 0.5, 0.7], [9, 2.6, 0.9], C.steel),
]

/** Aufsteller mit Beschriftung */
export const plate = (
  label: string,
  color: string = C.white,
  size = 2.2
): Model => {
  const w = label.length * size * 0.66 + 2
  return [
    box(
      [0, 0, 0],
      [w, 1, size * 1.9],
      color,
      [
        text(
          "+y",
          1,
          [w / 2, size * 0.95],
          label,
          size,
          color === C.night ? C.white : INKY
        ),
      ],
      { sides: { "+y": color } }
    ),
  ]
}

/** Preisschild mit Öse, aufgestellt */
export const tag = (
  label: string,
  color: string = C.gold,
  size = 3.4
): Model => {
  const w = label.length * size * 0.62 + 5
  const h = size * 1.9
  return [
    extrude(
      "y",
      0,
      [
        [0, h / 2],
        [2.4, 0],
        [w, 0],
        [w, h],
        [2.4, h],
      ],
      0.8,
      color,
      [
        disc("+y", 0.8, [2.6, h / 2], 0.7, C.white, thin),
        text("+y", 0.8, [w / 2 + 1.3, h / 2], label, size, INKY),
      ],
      { sides: { "+y": color } }
    ),
  ]
}

export const calendar = (month: string, day: string, note = ""): Model => [
  box(
    [0, 0, 0],
    [19, 2, 19],
    C.white,
    [
      rect("+y", 2, [0, 14], [19, 5], C.red),
      text("+y", 2, [9.5, 16.5], month, 2.8, C.white),
      text("+y", 2, [9.5, note ? 8.4 : 7], day, day.length > 2 ? 6 : 8, INKY),
      ...(note ? [text("+y", 2, [9.5, 2.4], note, 1.9, "#b4541c")] : []),
    ],
    { sides: { "+y": "#ffffff" } }
  ),
  ...[4, 9.5, 15].map((x) => cylinder("z", 18.4, [x, 1], 0.5, 1.6, C.steel)),
]

// ---------- Kartons
type Icon =
  | "gpu"
  | "cpu"
  | "board"
  | "ram"
  | "ssd"
  | "psu"
  | "cooler"
  | "case"
  | "monitor"

/** Kleine Produktzeichnung auf dem Karton */
const icon =
  (kind: Icon, x: number, y: number, k: number): Draw =>
  (s) => {
    const r = (a: number, b: number, w: number, h: number, color: string) =>
      s.r(x + a * k, y + b * k, w * k, h * k, color)
    const c = (a: number, b: number, q: number, color: string) =>
      s.c(x + a * k, y + b * k, q * k, color)
    if (kind === "gpu") {
      r(0, 1, 10, 4.4, C.white)
      r(0, 0.4, 0.5, 6, C.slate)
      r(2, 5.4, 5, 0.7, C.gold)
      ;[1.9, 5, 8.1].forEach((a) => {
        c(a, 3.2, 1.35, C.night)
        c(a, 3.2, 0.45, C.copper)
      })
    } else if (kind === "cpu") {
      r(1.6, 0, 6.4, 6.4, C.pcb)
      r(2.5, 0.9, 4.6, 4.6, C.white)
      r(3.3, 2.8, 3, 0.7, C.slate)
    } else if (kind === "board") {
      r(1.6, 0, 6.6, 6.6, C.pcb)
      r(2, 0.4, 1, 3, C.slate)
      r(3.6, 1, 2, 2, C.white)
      r(6.4, 0.6, 0.4, 3, C.night)
      r(7.1, 0.6, 0.4, 3, C.night)
      r(2.4, 4.4, 4.2, 0.5, C.night)
    } else if (kind === "ram") {
      ;[0, 3.2].forEach((d) => {
        r(0, d, 10, 2.2, C.night)
        r(0, d, 3, 0.8, C.copper)
        r(0.4, d + 2.2, 9.2, 0.4, C.gold)
      })
    } else if (kind === "ssd") {
      r(0, 1.8, 10, 2.6, C.slate)
      r(1, 2.3, 1.7, 1.6, C.night)
      r(3.2, 2.2, 2.6, 1.8, C.night)
      r(6.3, 2.2, 2.6, 1.8, C.night)
      r(-0.3, 2, 0.4, 2.2, C.gold)
    } else if (kind === "psu") {
      r(1.2, 0.4, 7.4, 5.6, C.slate)
      c(4.9, 3.2, 2.4, C.night)
      c(4.9, 3.2, 0.7, C.copper)
    } else if (kind === "cooler") {
      r(2, 0, 6, 6, C.night)
      c(5, 3, 2.6, C.trace)
      c(5, 3, 0.8, C.copper)
      r(3.4, 6, 3.2, 0.6, C.copper)
    } else if (kind === "case") {
      r(2, -0.4, 5.6, 7, C.white)
      r(2.4, 0, 3.6, 6.2, C.night)
      r(6.4, 0.2, 0.9, 6, C.slate)
      c(6.85, 1.6, 0.4, C.copper)
      c(6.85, 3.2, 0.4, C.copper)
      c(6.85, 4.8, 0.4, C.copper)
    } else {
      r(0, 0, 10, 5.6, C.night)
      r(0.4, 0.4, 9.2, 4.8, C.sky)
      r(4.2, 5.6, 1.6, 1.2, C.steel)
    }
  }

export const carton = (
  kind: Icon,
  name: string,
  [w, d, h]: V = [32, 26, 12],
  color: string = C.card
): Model => {
  const face =
    (len: number): Draw =>
    (s) => {
      const k = Math.min((h * 0.56) / 6.6, (len * 0.34) / 10)
      const size = Math.min(h * 0.2, (len * 0.5) / (name.length * 0.62))
      s.r(0, h * 0.84, len, h * 0.16, "#0f6c64")
      icon(kind, len * 0.07, h * 0.14, k)(s)
      s.brand(len * 0.7, h * 0.24, len * 0.46, INKY, "#0f6c64")
      s.m(len * 0.7, h * 0.55, name, size, dark(color, 0.75))
    }
  return [
    box([0, 0, 0], [w, d, h], color, [
      ...paint("+y", d, [0, 0], [w, h], face(w)),
      ...paint("+x", w, [0, 0], [d, h], face(d)),
      rect("+z", h, [w / 2 - 1.6, 0], [3.2, d], light(color, 0.6), thin),
    ]),
  ]
}

/** Offener Karton mit Polster, `content` steht darin */
export const openCarton = (
  [w, d, h]: V,
  content: Model = [],
  color: string = C.card
): Model => [
  box([0, 0, 0], [w, d, 0.5], color),
  box([0, 0, 0.5], [w, 0.5, h], color),
  box([0, 0.5, 0.5], [0.5, d - 1, h], color),
  box([0.5, 0.5, 0.5], [w - 1, d - 1, h * 0.35], "#b9d9e6", [
    ...Array.from({ length: Math.floor((w - 2) / 2.2) }, (_, i) =>
      Array.from({ length: Math.floor((d - 2) / 2.2) }, (_, j) =>
        disc(
          "+z",
          0.5 + h * 0.35,
          [1.8 + i * 2.2, 1.8 + j * 2.2],
          0.8,
          "#dceef5",
          thin
        )
      )
    ).flat(),
  ]),
  ...move(content, [0, 0, 0.5 + h * 0.35]),
  box([w - 0.5, 0.5, 0.5], [0.5, d - 1, h], color),
  box([0, d - 0.5, 0.5], [w, 0.5, h], color, [
    wordmark("+y", d, [w / 2, h / 2], w * 0.5, INKY, "#0f6c64"),
  ]),
  box([0, -h * 0.6, h + 0.5], [w, h * 0.6, 0.3], light(color, 0.3)),
  box([w, 0, h + 0.5], [h * 0.6, d, 0.3], light(color, 0.3)),
]

export const tape = (): Model => [
  cylinder("z", 0, [0, 0], 5, 4.6, "#d9a05f", [
    disc("+z", 4.6, [0, 0], 3.8, "#f4dcb8"),
    disc("+z", 4.6, [0, 0], 3.2, INKY),
  ]),
]

// ---------- Speicher
export const usbStick = (label = "WINDOWS"): Model => [
  box([0, 0.5, 0.3], [3.4, 3, 1], C.steel, [
    rect("+z", 1.3, [0.7, 1], [0.8, 0.8], C.deep, thin),
    rect("+z", 1.3, [0.7, 2.2], [0.8, 0.8], C.deep, thin),
  ]),
  box([3.4, 0, 0], [10, 4, 1.6], C.copper, [
    text(
      "+z",
      1.6,
      [8.2, 2],
      label,
      Math.min(1.5, 9 / (label.length * 0.66)),
      INKY
    ),
  ]),
]

export const ssd25 = (): Model => [
  box(
    [0, 0, 0],
    [10, 7, 0.8],
    C.night,
    paint("+z", 0.8, [0, 0], [10, 7], (s) => {
      s.r(0.7, 0.7, 8.6, 5.6, C.slate)
      s.brand(4.2, 2, 5.6, C.white, C.trace)
      s.t(1.4, 4, "SSD 1 TB", 1.1)
      s.t(1.4, 5.4, "SATA 6 Gbit/s", 0.6, C.trace)
    })
  ),
]

/** Geöffnete Festplatte mit Scheibe und Lesearm */
export const hdd = (open = true): Model => [
  box(
    [0, 0, 0],
    [10.2, 14.7, 2.4],
    C.steel,
    open
      ? [
          pill("+z", 2.4, [0.6, 0.6], [9, 13.5], 1, C.slate, thin),
          disc("+z", 2.4, [5.1, 5.4], 4.3, C.ice),
          disc("+z", 2.4, [5.1, 5.4], 3.1, "none", { stroke: C.steel, sw: 1 }),
          disc("+z", 2.4, [5.1, 5.4], 1.1, C.night),
          path(
            "+z",
            2.4,
            [
              [8, 12.2],
              [7.2, 8.6],
              [6.2, 6.6],
            ],
            { stroke: C.copper, sw: 7 }
          ),
          disc("+z", 2.4, [8, 12.2], 1, C.gold),
        ]
      : paint("+z", 2.4, [0, 0], [10.2, 14.7], (s) => {
          s.r(0.8, 1.4, 8.6, 8, C.white)
          s.brand(5.1, 2.8, 6.4, INKY, "#0f6c64")
          s.t(1.4, 5.2, "HDD 1 TB", 1.2, INKY)
          s.t(1.4, 7.2, "7200 U/min", 0.9, "#456f79")
        })
  ),
]

// ---------- Kühlung
export const fan = (color: string = C.night, blade?: string): Model =>
  caseFan("y", 0, [6, 6], color, blade)

export const aio = (): Model => [
  box(
    [0, 0, 0],
    [28, 2.8, 12.4],
    C.night,
    Array.from({ length: 11 }, (_, i) =>
      path(
        "+y",
        2.8,
        [
          [1, 1 + i],
          [27, 1 + i],
        ],
        { stroke: C.slate, sw: 1 }
      )
    )
  ),
  ...caseFan("y", 2.85, [7.4, 6.2], C.night),
  ...caseFan("y", 2.85, [20.2, 6.2], C.night),
  wire(
    [
      [28, 1.4, 4],
      [36, 1.4, 4],
      [39, 8, 10],
      [36, 17, 12],
      [33, 19, 4.4],
    ],
    C.deep,
    1.1,
    0
  ),
  wire(
    [
      [28, 1.4, 8],
      [40, 1.4, 9],
      [45, 9, 14],
      [42, 18, 12],
      [37, 20, 4.4],
    ],
    C.deep,
    1.1,
    0
  ),
  box([31, 16, 0], [8, 8, 0.6], C.copper),
  cylinder("z", 0.6, [35, 20], 3.9, 4, C.night, [
    disc("+z", 4.6, [35, 20], 3, C.deep),
    disc("+z", 4.6, [35, 20], 2.4, "none", { stroke: C.trace, sw: 2.4 }),
    text("+z", 4.6, [35, 20], "31°", 1.9, C.white),
  ]),
]

export const dustFilter = (): Model => [
  box([0, 0, 0], [13, 30, 0.8], C.night, [
    rect("+z", 0.8, [1, 1], [11, 28], "#9db4b6"),
    ...Array.from({ length: 10 }, (_, i) =>
      path(
        "+z",
        0.8,
        [
          [1, 2.6 + i * 2.7],
          [12, 2.6 + i * 2.7],
        ],
        { stroke: C.slate, sw: 0.8 }
      )
    ),
    ...Array.from({ length: 26 }, (_, i) =>
      disc(
        "+z",
        0.8,
        [2 + ((i * 37) % 91) / 10, 2 + ((i * 53) % 260) / 10],
        0.35 + (i % 3) * 0.16,
        "#d9cfc0",
        none
      )
    ),
  ]),
]

export const airCan = (): Model => [
  cylinder("z", 0, [0, 0], 3.3, 17, C.sky),
  cylinder("z", 17, [0, 0], 2.4, 1.4, C.steel),
  cylinder("z", 18.4, [0, 0], 1.2, 2.4, C.red),
  cylinder("x", 1.2, [0, 19.6], 0.24, 9, C.red),
]

export const brush = (): Model => [
  box([0, 0.7, 0], [13, 2.2, 1], C.copper),
  box([13, 0.3, 0], [2.4, 3, 1.1], C.steel),
  box(
    [15.4, 0.3, 0.1],
    [4.6, 3, 0.9],
    "#f1dfbd",
    [0, 1, 2, 3, 4].map((i) =>
      path(
        "+z",
        1,
        [
          [15.4, 0.8 + i * 0.5],
          [20, 0.8 + i * 0.5],
        ],
        { sw: 0.6 }
      )
    )
  ),
]

// ---------- Messen
/** Handmessgerät: Anzeige und Titel sind lesbar */
export const meter = (
  value: string,
  unit: string,
  title: string,
  color: string = C.gold
): Model => [
  box(
    [0, 0, 0],
    [11, 21, 3],
    color,
    paint("+z", 3, [0, 0], [11, 21], (s) => {
      s.r(1, 1.4, 9, 7.6, "#cfe9d6")
      s.m(5.5, 4.6, value, Math.min(4, 12 / value.length), INKY)
      s.m(5.5, 7.8, unit, 1.3, INKY)
      s.m(5.5, 11, title, Math.min(1.5, 14 / title.length), INKY)
      s.c(3, 14.4, 1, C.night)
      s.c(5.5, 14.4, 1, C.night)
      s.c(8, 14.4, 1, C.red)
    })
  ),
]

export const ruler = (length = 34): Model => [
  box([0, 0, 0], [length + 1, 4, 0.3], C.gold, [
    ...Array.from({ length: length * 2 + 1 }, (_, i) =>
      path(
        "+z",
        0.3,
        [
          [0.5 + i / 2, 4],
          [0.5 + i / 2, i % 10 === 0 ? 2.2 : i % 2 ? 3.4 : 3],
        ],
        { sw: 0.9 }
      )
    ),
    ...Array.from({ length: Math.floor(length / 5) }, (_, i) =>
      text("+z", 0.3, [0.5 + (i + 1) * 5, 1.3], String((i + 1) * 5), 1.3, INKY)
    ),
  ]),
]

export const magnifier = (): Model => [
  cylinder("z", 0, [0, 0], 6.4, 1, C.night, [
    disc("+z", 1, [0, 0], 5.5, "#cfeaf2"),
    path(
      "+z",
      1,
      [
        [-3.4, 1.4],
        [-1.2, -3.4],
      ],
      { stroke: C.white, sw: 5 }
    ),
  ]),
  cylinder("y", 6.3, [0, 0.8], 0.8, 2, C.steel),
  cylinder("y", 8.3, [0, 1], 1.15, 10, C.copper),
]

export const tweezers = (): Model => [
  extrude(
    "z",
    0,
    [
      [0, 1.4],
      [13, 0.2],
      [16, 1],
      [13, 0.8],
      [0, 2],
    ],
    0.5,
    C.steel
  ),
  extrude(
    "z",
    0,
    [
      [0, 2],
      [13, 2.6],
      [16, 1.8],
      [13, 3.2],
      [0, 2.6],
    ],
    0.5,
    C.steel
  ),
]

// ---------- Strom, Netzwerk, Ton
export const powerStrip = (): Model => [
  box([0, 0, 0], [34, 6.4, 4], C.white, [
    ...[4.4, 11.4, 18.4, 25.4].flatMap((x) => [
      disc("+z", 4, [x, 3.2], 2.5, C.ice),
      disc("+z", 4, [x - 0.95, 3.2], 0.38, C.deep, none),
      disc("+z", 4, [x + 0.95, 3.2], 0.38, C.deep, none),
    ]),
    rect("+z", 4, [29.6, 1.6], [2.6, 3.2], C.red),
    path(
      "+z",
      4,
      [
        [30.9, 2.2],
        [30.9, 3.2],
      ],
      { stroke: C.white, sw: 2.6 }
    ),
  ]),
  cylinder("z", 4, [4.4, 3.2], 2.2, 3, C.night),
  wire(
    [
      [4.4, 3.2, 7],
      [4.4, 3.2, 12],
      [-6, 2, 12],
      [-12, 6, 0.4],
      [-24, 10, 0.4],
    ],
    C.night,
    0.9,
    0
  ),
]

export const router = (): Model => [
  ...[2.4, 12, 21.6].map((x) =>
    box([x - 0.6, 0.2, 3.4], [1.2, 0.8, 14], C.night)
  ),
  box([0, 0, 0], [24, 15, 3.4], C.white, [
    wordmark("+z", 3.4, [12, 7], 12, INKY, "#0f6c64"),
    ...["Strom", "WLAN", "LAN 1"].flatMap((t, i) => [
      disc(
        "+y",
        15,
        [3.4 + i * 7, 2.3],
        0.42,
        i === 2 ? C.copper : C.leaf,
        thin
      ),
      text("+y", 15, [3.4 + i * 7, 1], t, 1, INKY),
    ]),
  ]),
]

/** Netzwerkkabel mit Stecker, Spitze bei x = 0 */
export const lanCable = (color: string = C.sky): Model => [
  box(
    [0, 0, 0],
    [3.4, 2.4, 1.8],
    C.glass,
    [0, 1, 2, 3, 4, 5].map((i) =>
      rect("+z", 1.8, [0.1, 0.3 + i * 0.32], [1.4, 0.18], C.gold, none)
    )
  ),
  box([3.4, 0.3, 0.2], [2, 1.8, 1.4], color),
  wire(
    [
      [5.4, 1.2, 0.9],
      [10, 1.2, 0.9],
      [16, -1, 0.6],
      [22, 4, 0.6],
      [30, 2, 0.6],
    ],
    color,
    0.9,
    0
  ),
]

export const speaker = (): Model => [
  box([0, 0, 0], [11, 13, 19], C.night, [
    disc("+y", 13, [5.5, 6.4], 4.2, C.slate),
    disc("+y", 13, [5.5, 6.4], 3.1, C.deep),
    disc("+y", 13, [5.5, 6.4], 1.2, C.copper),
    disc("+y", 13, [5.5, 14.6], 2, C.slate),
    disc("+y", 13, [5.5, 14.6], 0.9, C.copper),
  ]),
]

export const headphones = (): Model => {
  const arc: V[] = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 8) * Math.PI
    return [9 - Math.cos(a) * 8.6, 0, 5 + Math.sin(a) * 11]
  })
  return [
    wire(arc, C.slate, 1.6, 0),
    cylinder("x", -0.6, [0, 4.6], 4.4, 2.6, C.night),
    cylinder("x", 16, [0, 4.6], 4.4, 2.6, C.night, [
      disc("+x", 18.6, [0, 4.6], 3, C.copper),
    ]),
  ]
}

/** Klinkenstecker, liegt entlang x */
export const jack = (color: string = C.leaf): Model => [
  cylinder("x", 0, [0, 1], 0.35, 3, C.gold),
  cylinder("x", 3, [0, 1], 0.9, 4, color),
  wire(
    [
      [7, 0, 1],
      [12, 0, 1],
      [17, 4, 0.5],
      [24, 3, 0.5],
    ],
    C.night,
    0.6,
    0
  ),
]

/** Antistatik-Armband mit Spiralkabel und Klemme */
export const wristStrap = (): Model => [
  cylinder("z", 0, [0, 0], 4, 2.2, "#3d7fc4", [
    disc("+z", 2.2, [0, 0], 3.5, "#24588c"),
    disc("+z", 2.2, [0, 0], 3.1, C.ice),
  ]),
  box([3.6, -1, 0.2], [1.6, 2, 1.8], C.steel),
  wire(
    [
      [5.2, 0, 1],
      ...Array.from({ length: 12 }, (_, i): V => [
        7 + i * 1.3,
        i % 2 ? 1.3 : -1.3,
        0.6,
      ]),
      [24, 2, 0.6],
    ],
    C.night,
    0.45,
    0
  ),
  box([23.6, 1, 0], [5, 2, 1], C.copper, [
    path(
      "+z",
      1,
      [
        [24.6, 2],
        [28.6, 2],
      ],
      { sw: 1 }
    ),
  ]),
]

export const cableTies = (): Model =>
  [C.night, C.copper, C.night, C.leaf, C.night].flatMap((color, i) => [
    box([0, i * 1.5, 0], [15, 0.5, 0.2], color),
    box([15, i * 1.5 - 0.2, 0], [1, 0.9, 0.6], color),
  ])

/** Kabelbund mit Bindern */
export const loom = (): Model => [
  ...[0, 1, 2, 3].map((i) =>
    wire(
      [
        [0, i * 0.9, 0.6],
        [8, i * 0.9, 0.6],
        [18, i * 0.9 + 3, 0.6],
        [30, i * 0.9 + 1, 0.6],
        [40, i * 0.9 + 1, 0.6],
      ],
      [C.night, C.slate, C.copper, C.night][i],
      0.75,
      0
    )
  ),
  box([4, -0.6, 0], [0.8, 4.2, 1.3], C.white),
  box([35, 0.4, 0], [0.8, 4.2, 1.3], C.white),
]

// ---------- Große Ausschnitte der Platine
const SLAB = { pcb: C.pcb }

/** Status-LEDs und Code-Anzeige, vergrößert */
export const debugPanel = (active = 1, code = "55"): Model => {
  const names = ["CPU", "DRAM", "VGA", "BOOT"]
  return [
    box([0, 0, 0], [40, 17, 1], SLAB.pcb, [
      ...names.flatMap((name, i) => {
        const x = 4.4 + i * 6
        return [
          ...(i === active
            ? [disc("+z", 1, [x, 5.6], 3, "#ffd9a8", none)]
            : []),
          text("+z", 1, [x, 11.6], name, 1.9, C.white),
        ]
      }),
      wordmark("+z", 1, [12.6, 14.9], 10, C.white, C.white),
    ]),
    ...names.map((_, i) =>
      box(
        [3.2 + i * 6, 4.6, 1],
        [2.4, 2, 0.9],
        i === active ? "#ff7a2f" : C.ice,
        [],
        i === active ? { sides: { "+z": "#ffb36b" } } : {}
      )
    ),
    box([27, 2.4, 1], [11, 12, 2], C.night, [
      rect("+z", 3, [28, 3.4], [9, 10], "#2a0f0a"),
      text("+z", 3, [32.5, 8.4], code, 6.6, "#ff6a3c"),
    ]),
  ]
}

/** Frontpanel-Anschluss, vergrößert, mit aufgesteckten oder schwebenden Steckern */
export const panelHeader = (): Model => {
  const pin = (x: number, y: number) => box([x, y, 3], [1, 1, 4.4], C.gold)
  const plugs: [number, number, string, string][] = [
    [2.4, 2.6, "LED", C.leaf],
    [10.4, 2.6, "POWER", C.copper],
    [2.4, 8.2, "HDD", C.red],
    [10.4, 8.2, "RESET", C.sky],
  ]
  return [
    box([-3, -2, 0], [28, 20, 1], SLAB.pcb, [
      text("+z", 1, [11, 15.8], "F_PANEL", 2, C.white),
      text("+z", 1, [-1.4, 4], "+", 2.4, C.white),
    ]),
    box([0, 0, 1], [22, 13.4, 2], C.night),
    ...[2.8, 6.8, 11, 15, 19].flatMap((x, i) =>
      i === 4 ? [pin(x, 8.6)] : [pin(x, 3)]
    ),
    // Hintere Reihe schwebt, vordere sitzt schon
    ...plugs.flatMap(([x, y, label, color], i): Model => {
      const seated = i > 1
      const z = seated ? 3 : 12
      const out = i % 2 ? 1 : -1
      return [
        box([x, y, z], [6.2, 2, 5.4], C.night, [
          text("+y", y + 2, [x + 3.1, z + 2.7], label, 1.6, C.white),
        ]),
        ...[1.6, 4.6].map((d, k) =>
          wire(
            seated
              ? [
                  [x + d, y + 1, z + 5.4],
                  [x + d + out, y + 1, z + 8],
                  [x + d + out * 12, y + 1, z + 8],
                  [x + d + out * 15, y + 1 + k, 0.6],
                  [x + d + out * 24, y + 3 + k, 0.6],
                ]
              : [
                  [x + d, y + 1, z + 5.4],
                  [x + d, y + 1, z + 8],
                  [x + d + out * 2, y - 1, z + 12],
                ],
            k ? C.white : color,
            0.7,
            0
          )
        ),
      ]
    }),
  ]
}

/** Steckplätze in voller Länge nebeneinander */
export const pcieSlots = (): Model => {
  const slots: [string, number, string][] = [
    ["x16", 17.8, C.copper],
    ["x8", 11.2, C.slate],
    ["x4", 7.8, C.slate],
    ["x1", 5, C.slate],
  ]
  return [
    box(
      [0, 0, 0],
      [40, 25, 0.8],
      SLAB.pcb,
      slots.map(([label], i) =>
        text("+z", 0.8, [4.4, 4 + i * 6], label, 3, C.white)
      )
    ),
    ...slots.flatMap(([, len, color], i): Model => {
      const y = 3 + i * 6
      const k = 1.5
      return [
        box(
          [9, y, 0.8],
          [len * k, 2, 2.4],
          color === C.copper ? C.copper : C.night,
          [
            rect("+z", 3.2, [9.6, y + 0.7], [1.5 * k, 0.6], C.deep, thin),
            rect(
              "+z",
              3.2,
              [10 + 1.5 * k, y + 0.7],
              [len * k - 1.4 - 1.5 * k, 0.6],
              C.deep,
              thin
            ),
          ]
        ),
      ]
    }),
  ]
}

/** Sockel mit stehenden Kontakten, zwei davon verbogen */
export const pinSocket = (bent = true): Model => [
  box([0, 0, 0], [26, 26, 1], SLAB.pcb),
  box([2, 2, 1], [22, 2, 2.6], C.slate),
  box([2, 22, 1], [22, 2, 1.4], C.slate),
  box([2, 4, 1], [2, 18, 2], C.slate),
  box([22, 4, 1], [2, 18, 2], C.slate),
  box([4, 4, 1], [18, 18, 0.4], C.night),
  ...Array.from({ length: 64 }, (_, i): Model[number] => {
    const [x, y] = [5.4 + (i % 8) * 2.17, 5.4 + Math.floor(i / 8) * 2.17]
    const off = bent && (i === 36 || i === 37 || i === 45)
    return wire(
      off
        ? [
            [x, y, 1.4],
            [x + 0.2, y + 0.2, 2.4],
            [x + 1.7, y + 1, 2],
          ]
        : [
            [x, y, 1.4],
            [x, y, 3.2],
          ],
      off ? C.copper : C.gold,
      0.5,
      0
    )
  }),
]

/** USB-Programmer mit Klammer auf dem BIOS-Chip */
export const programmer = (): Model => [
  box([0, 0, 0], [24, 18, 0.8], SLAB.pcb, [
    text("+z", 0.8, [12, 15.4], "BIOS", 2.2, C.white),
  ]),
  box([8, 5, 0.8], [8, 6, 1.6], C.deep, [
    text("+z", 2.4, [12, 8], "FLASH", 1.5, C.white),
  ]),
  ...[0, 1, 2, 3].flatMap((i) => [
    box([8.6 + i * 1.8, 4, 0.8], [0.8, 1, 0.5], C.steel),
    box([8.6 + i * 1.8, 11, 0.8], [0.8, 1, 0.5], C.steel),
  ]),
  box([7.6, 3.8, 2.6], [8.8, 8.4, 4.4], C.copper, [
    text("+y", 12.2, [12, 4.8], "KLEMME", 1.5, INKY),
  ]),
  ...[0, 1, 2, 3].map((i) =>
    wire(
      [
        [10 + i * 1.3, 8, 7],
        [10 + i * 1.3, 8, 13],
        [24, 8 + i, 15],
        [33, 8 + i, 4],
        [38, 6.4 + i, 1.4],
      ],
      [C.red, C.gold, C.leaf, C.sky][i],
      0.6,
      0
    )
  ),
  box([38, 5, 0], [12, 7, 1.2], "#2c6fb5", [
    text("+z", 1.2, [44, 8.5], "USB", 2, C.white),
  ]),
  box([50, 6.8, 0.1], [3.6, 3.4, 1], C.steel),
]

/** Vereinfachte Platine für den Größenvergleich */
export const formBoard = (w: number, d: number, label: string): Model => [
  box([0, 0, 0], [w, d, 0.4], C.pcb, [
    text("+z", 0.4, [w / 2, d - 1.6], label, 1.7, C.white),
  ]),
  box([0, 1, 0.4], [3, 10, 3], C.slate),
  box([4, 0.8, 0.4], [7, 2, 2], C.steel),
  box([4.6, 4, 0.4], [5, 5, 0.6], C.steel, [
    rect("+z", 1, [5.4, 4.8], [3.4, 3.4], C.gold, thin),
  ]),
  ...[0, 1].map((i) =>
    box([12 + i * 1.3, 1, 0.4], [0.7, 12, 0.9], i ? C.copper : C.night)
  ),
  ...(d > 18 ? [13.6, 17.4, ...(d > 26 ? [21.2, 25] : [])] : [13.4]).map(
    (y, i) =>
      box([3.6, y, 0.4], [i % 2 ? 4 : 8.2, 0.8, 0.9], i ? C.slate : C.night)
  ),
  ...(w > 20
    ? [0, 1].map((i) =>
        box([15 + i * 1.3, 1, 0.4], [0.7, 12, 0.9], i ? C.copper : C.night)
      )
    : []),
]

/** Kompaktes Mini-ITX-Gehäuse */
export const miniCase = (): Model => [
  ...[
    [1, 1],
    [31, 1],
    [1, 16],
    [31, 16],
  ].map(([x, y]) => cylinder("z", 0, [x + 1, y + 1], 0.9, 1, C.night)),
  box([0, 0, 1], [34, 19, 26], C.white, [
    ...Array.from({ length: 9 }, (_, i) =>
      pill("+y", 19, [2 + i * 3.4, 10], [2, 14.4], 0.8, C.night, thin)
    ),
    wordmark("+y", 19, [17, 5], 14, INKY, "#0f6c64"),
    ...Array.from({ length: 7 }, (_, i) =>
      pill("+z", 27, [3 + i * 4.2, 3], [2.4, 13], 0.8, C.night, thin)
    ),
    disc("+x", 34, [15, 22], 1, C.copper),
    rect("+x", 34, [9.6, 21.2], [2.8, 1.5], C.deep, thin),
    ...Array.from({ length: 5 }, (_, i) =>
      pill("+x", 34, [2.6, 4 + i * 2.8], [13.6, 1.4], 0.5, C.night, thin)
    ),
  ]),
]

// ---------- Sonstiges
/** Pfeil in der Luft: entlang x, Spitze rechts (oder links) */
export const arrow = (
  length = 16,
  color: string = C.sky,
  left = false,
  wide = 2.6
): Model => {
  const pts: V2[] = [
    [0, -wide / 2],
    [length - wide * 1.6, -wide / 2],
    [length - wide * 1.6, -wide * 1.15],
    [length, 0],
    [length - wide * 1.6, wide * 1.15],
    [length - wide * 1.6, wide / 2],
    [0, wide / 2],
  ]
  return [
    extrude(
      "y",
      0,
      pts.map(([u, v]): V2 => [left ? length - u : u, v + wide * 1.15]),
      1,
      color,
      [],
      { sides: { "+y": color } }
    ),
  ]
}

export const gamepad = (): Model => [
  extrude(
    "z",
    0,
    [
      [0, 3],
      [3, 0],
      [15, 0],
      [18, 3],
      [19, 11],
      [16, 12],
      [12.6, 8],
      [5.4, 8],
      [2, 12],
      [-1, 11],
    ],
    2.6,
    C.white,
    [
      disc("+z", 2.6, [6.6, 6], 1.5, C.night),
      disc("+z", 2.6, [11.4, 6], 1.5, C.night),
      rect("+z", 2.6, [3.1, 1.7], [0.8, 2.6], C.slate, thin),
      rect("+z", 2.6, [2.2, 2.6], [2.6, 0.8], C.slate, thin),
      ...(
        [
          [14.6, 1.5, C.copper],
          [15.9, 2.8, C.red],
          [13.3, 2.8, C.leaf],
          [14.6, 4.1, C.sky],
        ] as const
      ).map(([x, y, color]) => disc("+z", 2.6, [x, y], 0.6, color, thin)),
    ]
  ),
]

export const pen = (color: string = C.red): Model => [
  cylinder("x", 0, [0, 0.5], 0.5, 11, color),
  cylinder("x", 11, [0, 0.5], 0.28, 1.6, C.steel),
]

/** Stapel beschrifteter Blöcke, unten zuerst */
export const blocks = (
  rows: [label: string, color: string][],
  width = 22,
  h = 4.6
): Model =>
  rows.map(([label, color], i) =>
    box(
      [0, 0, i * h],
      [width, 9, h],
      color,
      [
        text(
          "+y",
          9,
          [width / 2, i * h + h / 2],
          label,
          Math.min(h * 0.5, (width * 0.86) / (label.length * 0.62)),
          INKY
        ),
      ],
      { sides: { "+y": color } }
    )
  )

/** Säulen mit Beschriftung vorn und Wert oben */
export const columns = (
  rows: [label: string, height: number, color: string, value?: string][],
  w = 8
): Model =>
  rows.map(([label, h, color, value], i) =>
    box(
      [i * (w + 1.4), 0, 0],
      [w, 7, h],
      color,
      [
        text(
          "+y",
          7,
          [i * (w + 1.4) + w / 2, 1.8],
          label,
          Math.min(2, (w * 0.86) / (label.length * 0.6)),
          INKY
        ),
        ...(value
          ? [
              text(
                "+y",
                7,
                [i * (w + 1.4) + w / 2, h - 1.8],
                value,
                Math.min(2.2, (w * 0.86) / (value.length * 0.6)),
                INKY
              ),
            ]
          : []),
      ],
      { sides: { "+y": color } }
    )
  )

/** Gehäuse-Taster mit leuchtendem Ring, groß */
export const powerButton = (on = true): Model => [
  box([0, 0, 0], [18, 14, 3], C.white),
  cylinder("z", 3, [9, 7], 4.6, 1.4, on ? C.leaf : C.slate, [
    disc("+z", 4.4, [9, 7], 3.9, C.night),
    path(
      "+z",
      4.4,
      ring([9, 7], 2, 20)
        .slice(0, 20)
        .filter(([, y]) => y > 5.4),
      { stroke: on ? C.leaf : C.steel, sw: 5 }
    ),
    path(
      "+z",
      4.4,
      [
        [9, 4.2],
        [9, 6.8],
      ],
      { stroke: on ? C.leaf : C.steel, sw: 5 }
    ),
  ]),
]

export { chamfer, keyboard, socketFrame }

/**
 * Bauteile in Originalproportionen (cm). Board-Koordinaten gelten überall:
 * Anschlussblende links (x = 0), Oberkante hinten (y = 0). Was aufs Board
 * gehört, ist schon an seiner Einbauposition modelliert, `z` zählt ab Platine.
 */
import {
  box,
  chamfer,
  cylinder,
  dark,
  type Decal,
  disc,
  extrude,
  INK,
  light,
  type Model,
  move,
  path,
  pill,
  type Plane,
  poly,
  rect,
  text,
  type V,
  type V2,
  wire,
} from "./engine"

export const C = {
  pcb: "#3fae98",
  pcbDark: "#2b8f7e",
  trace: "#7fd0bf",
  steel: "#c2d6da",
  ice: "#ddf1f1",
  white: "#f7fbfa",
  copper: "#ee9358",
  peach: "#ffd3b0",
  gold: "#f8cf6a",
  red: "#e8604f",
  slate: "#456f79",
  night: "#1d4a52",
  deep: "#12383e",
  sky: "#8fc9ea",
  card: "#e9b980",
  leaf: "#66c08a",
  glass: "#bfe6ea",
} as const

const none: { stroke: "none" } = { stroke: "none" }
const thin = { sw: 0.6 }

// ---------- Kleinteile
export const screw = (
  axis: "x" | "y" | "z",
  c: number,
  center: V2,
  r = 0.35,
  h = 0.25
) => {
  const top = `+${axis}` as Plane
  const [u, v] = center
  return cylinder(axis, c, center, r, h, C.steel, [
    path(
      top,
      c + h,
      [
        [u - r * 0.6, v],
        [u + r * 0.6, v],
      ],
      { sw: 1.2 }
    ),
    path(
      top,
      c + h,
      [
        [u, v - r * 0.6],
        [u, v + r * 0.6],
      ],
      { sw: 1.2 }
    ),
  ])
}

/** Lüfterseite mit geschwungenen Blättern */
export const fanFace = (
  plane: Plane,
  c: number,
  [u, v]: V2,
  r: number,
  {
    blade = "#8fd8cf",
    hub = "#f3a15f",
    ring = C.deep,
    blades = 9,
    label = "",
  } = {}
): Decal[] => {
  const at = (rad: number, a: number): V2 => [
    u + Math.cos(a) * rad,
    v + Math.sin(a) * rad,
  ]
  return [
    disc(plane, c, [u, v], r, ring),
    ...Array.from({ length: blades }, (_, i) => {
      const a = (i / blades) * Math.PI * 2
      return poly(
        plane,
        c,
        [
          at(r * 0.3, a),
          at(r * 0.6, a + 0.1),
          at(r * 0.92, a + 0.36),
          at(r * 0.95, a + 0.6),
          at(r * 0.9, a + 0.76),
          at(r * 0.6, a + 0.58),
          at(r * 0.3, a + 0.52),
        ],
        blade,
        { sw: 0.6 }
      )
    }),
    disc(plane, c, [u, v], r * 0.34, hub),
    disc(plane, c, [u, v], r * 0.2, light(hub, 0.4), thin),
    ...(label ? [text(plane, c, [u, v], label, r * 0.16, INK)] : []),
  ]
}

/** 120-mm-Rahmenlüfter, Achse wählbar, Mitte und vordere Ebene angeben */
export const caseFan = (
  axis: "x" | "y",
  c: number,
  [u, v]: V2,
  color: string = C.night,
  blade?: string
): Model => {
  const s = 6
  const faces = ([`+${axis}`, `-${axis}`] as Plane[]).flatMap((plane) => {
    const at = plane[0] === "+" ? c + 2.5 : c
    return [
      ...fanFace(plane, at, [u, v], 5.5, { blade }),
      ...[-5.2, 5.2].flatMap((a) =>
        [-5.2, 5.2].map((b) =>
          disc(plane, at, [u + a, v + b], 0.35, C.steel, thin)
        )
      ),
    ]
  })
  return [
    extrude(axis, c, chamfer([u - s, v - s], [12, 12], 0.8), 2.5, color, faces),
  ]
}

// ---------- Mainboard, 24.4 × 30.5
export const T = 0.35
export const HOLES: V2[] = [0.9, 15.6, 23.3].flatMap((x) =>
  [0.9, 16.6, 29.6].map((y): V2 => [x, y])
)
export const SOCKET: V2 = [7.2, 4.6]
export const RAM_X = [17.1, 18.1, 19.1, 20.1]
export const SLOT_Y = 18

type BoardOptions = {
  /** Sockel: Hebel und Rahmen offen oder geschlossen */
  socket?: "open" | "closed"
  clips?: "open" | "closed"
  /** Kühlkörper der M.2-SSD montiert */
  m2Cover?: boolean
  latch?: "open" | "closed"
}

const socketModel = (state: "open" | "closed"): Model => {
  const [x, y] = SOCKET
  const pins = Array.from({ length: 8 }, (_, i) => [
    path(
      "+z",
      T + 0.35,
      [
        [x + 1.3 + i * 0.6, y + 1.2],
        [x + 1.3 + i * 0.6, y + 5.6],
      ],
      { sw: 0.5, o: 0.55 }
    ),
    path(
      "+z",
      T + 0.35,
      [
        [x + 1.2, y + 1.3 + i * 0.6],
        [x + 5.6, y + 1.3 + i * 0.6],
      ],
      { sw: 0.5, o: 0.55 }
    ),
  ]).flat()
  const base = extrude(
    "z",
    T,
    chamfer([x, y], [6.8, 6.8], 0.3),
    0.35,
    C.night,
    [
      pill("+z", T + 0.35, [x + 0.9, y + 0.9], [5, 5], 0.2, C.gold),
      ...pins,
      rect("+z", T + 0.35, [x + 2.7, y + 2.7], [1.4, 1.4], C.night),
      // Dreieck: markiert Pin 1
      poly(
        "+z",
        T + 0.35,
        [
          [x + 0.15, y + 6.65],
          [x + 0.85, y + 6.65],
          [x + 0.15, y + 5.95],
        ],
        C.white,
        thin
      ),
    ]
  )
  const post = box([x + 6.9, y + 0.3, T], [0.5, 0.6, 0.6], C.steel)
  const hook = box([x + 6.9, y + 6, T], [0.7, 0.5, 0.5], C.steel)
  if (state === "open")
    return [
      base,
      hook,
      // Rahmen hochgeklappt, Scharnier an der Oberkante
      extrude(
        "y",
        y - 0.35,
        [
          [x + 0.1, T + 0.3],
          [x + 6.7, T + 0.3],
          [x + 6.7, T + 6.9],
          [x + 0.1, T + 6.9],
        ],
        0.15,
        C.steel,
        (["+y", "-y"] as const).map((p) =>
          pill(
            p,
            p === "+y" ? y - 0.2 : y - 0.35,
            [x + 1, T + 1.2],
            [4.8, 4.8],
            0.4,
            C.ice
          )
        )
      ),
      box([x + 2.6, y - 0.4, T + 6.9], [1.6, 0.25, 0.6], C.steel),
      post,
      // Hebel steht senkrecht
      cylinder("z", T + 0.4, [x + 7.25, y + 0.6], 0.13, 6.6, C.steel),
      box([x + 7.1, y + 0.45, T + 7], [0.9, 0.3, 0.3], C.steel),
    ]
  return [base, post, hook, ...lever()]
}

const lever = (): Model => {
  const [x, y] = SOCKET
  return [
    cylinder("y", y + 0.5, [x + 7.25, T + 0.72], 0.13, 6.4, C.steel),
    box([x + 7.1, y + 6.8, T + 0.55], [0.9, 0.35, 0.3], C.steel),
  ]
}

/** Geschlossener Rahmen, liegt über der CPU */
export const socketFrame = (): Model => {
  const [x, y] = SOCKET
  const z = T + 0.75
  const strip = (at: V2, size: V2) =>
    box([at[0], at[1], z], [size[0], size[1], 0.15], C.steel)
  return [
    strip([x + 0.1, y + 0.1], [6.6, 0.9]),
    strip([x + 0.1, y + 1], [0.9, 4.8]),
    strip([x + 5.8, y + 1], [0.9, 4.8]),
    strip([x + 0.1, y + 5.8], [6.6, 0.9]),
  ]
}

const ramSlot = (i: number, clips: "open" | "closed"): Model => {
  const x = RAM_X[i]
  const color = i % 2 ? C.copper : C.slate
  const clip = (y: number, dir: number): Model =>
    clips === "closed"
      ? [box([x - 0.02, y, T], [0.74, 0.6, 1.9], C.white)]
      : [
          box([x - 0.02, y, T], [0.74, 0.6, 1], C.white),
          box([x - 0.02, y + dir * 0.5, T + 1], [0.74, 0.6, 0.9], C.white),
        ]
  return [
    ...clip(1.1, -1),
    box([x, 1.7, T], [0.7, 13, 0.9], color, [
      rect("+z", T + 0.9, [x + 0.25, 1.9], [0.2, 12.6], C.deep, none),
      rect("+z", T + 0.9, [x + 0.15, 8], [0.4, 0.25], color, none),
    ]),
    ...clip(14.7, 1),
  ]
}

const pcieSlot = (
  y: number,
  length: number,
  color: string,
  latch: "open" | "closed" = "closed"
): Model => [
  box([4.6, y - 0.4, T], [length, 0.8, 1.1], color, [
    rect("+z", T + 1.1, [4.8, y - 0.12], [1.1, 0.24], C.deep, none),
    rect("+z", T + 1.1, [6.1, y - 0.12], [length - 1.7, 0.24], C.deep, none),
  ]),
  ...(length > 6
    ? [
        box(
          latch === "closed"
            ? [4.6 + length, y - 0.45, T]
            : [4.9 + length, y - 0.2, T],
          [0.5, 0.9, latch === "closed" ? 1.5 : 0.9],
          C.copper
        ),
      ]
    : []),
]

/** Stiftleiste mit einzeln sichtbaren Pins */
export const header = (
  at: V2,
  cols: number,
  rows: number,
  color: string = C.night,
  pitch = 0.3
): Model => {
  const [x, y] = at
  const [w, d] = [cols * pitch + 0.1, rows * pitch + 0.1]
  return [
    box([x, y, T], [w, d, 0.3], color),
    ...Array.from({ length: cols * rows }, (_, i) =>
      box(
        [
          x + 0.12 + (i % cols) * pitch,
          y + 0.12 + Math.floor(i / cols) * pitch,
          T + 0.3,
        ],
        [0.1, 0.1, 0.5],
        C.gold,
        [],
        { style: { sw: 0.5 } }
      )
    ),
  ]
}

export const mainboard = ({
  socket = "closed",
  clips = "closed",
  m2Cover = true,
  latch = "closed",
}: BoardOptions = {}): Model => {
  const z = T
  const trace = (...pts: V2[]) =>
    path("+z", z, pts, { stroke: C.trace, sw: 1.1 })
  const label = (at: V2, content: string, size = 0.62, turn = 0) =>
    text("+z", z, at, content, size, C.white, turn)
  return [
    box([0, 0, 0], [24.4, 30.5, T], C.pcb, [
      ...[0, 1, 2, 3, 4].flatMap((i) => [
        trace([14.2, 6 + i * 0.5], [16, 6 + i * 0.5], [16.8, 5 + i * 0.5]),
        trace([9 + i * 0.5, 11.6], [9 + i * 0.5, 13.4]),
      ]),
      trace([13.6, 22], [12, 22], [11, 23.6], [4, 23.6]),
      trace([13.6, 22.5], [12.4, 22.5], [11, 24.2], [4, 24.2]),
      trace([21.6, 24], [23, 25.4], [23, 28.6]),
      trace([21, 25.2], [22.4, 26.6], [22.4, 28.8]),
      ...HOLES.flatMap(([x, y]) => [
        disc("+z", z, [x, y], 0.55, C.gold, thin),
        disc("+z", z, [x, y], 0.26, C.deep, thin),
      ]),
      label([18.9, 16.1], "DDR5", 0.6),
      label([10, 28.6], "ATX MAINBOARD", 0.75),
      label([19.4, 28.1], "F_PANEL", 0.5),
      label([14, 1.75], "CPU_FAN", 0.42),
    ]),
    // Rückseitige Anschlüsse: Abdeckung und Buchsen
    box([0.2, 2.2, z], [3, 15.4, 3.6], C.slate, [
      path(
        "+z",
        z + 3.6,
        [
          [0.8, 3],
          [0.8, 16.8],
        ],
        { sw: 0.8 }
      ),
      path(
        "+z",
        z + 3.6,
        [
          [1.3, 3],
          [1.3, 16.8],
        ],
        { sw: 0.8 }
      ),
      text("+z", z + 3.6, [2.3, 9.8], "STECKPLATZ", 0.95, C.white, 3),
      ...ioPorts(0.2, z),
    ]),
    // Spannungswandler: Kühler links und oben, Spulen daneben
    box([3.7, 3, z], [2.2, 9.8, 2.2], C.steel, [
      ...[0, 1, 2, 3, 4, 5].map((i) =>
        path(
          "+z",
          z + 2.2,
          [
            [3.7, 4.2 + i * 1.5],
            [5.9, 4.2 + i * 1.5],
          ],
          { sw: 0.9 }
        )
      ),
      ...[0, 1, 2, 3, 4, 5].map((i) =>
        path(
          "+x",
          5.9,
          [
            [4.2 + i * 1.5, z],
            [4.2 + i * 1.5, z + 2.2],
          ],
          { sw: 0.7 }
        )
      ),
    ]),
    box([7, 0.9, z], [6.2, 1.7, 2.2], C.steel, [
      ...[0, 1, 2, 3].map((i) =>
        path(
          "+z",
          z + 2.2,
          [
            [8.2 + i * 1.25, 0.9],
            [8.2 + i * 1.25, 2.6],
          ],
          { sw: 0.9 }
        )
      ),
      ...[0, 1, 2, 3].map((i) =>
        path(
          "+y",
          2.6,
          [
            [8.2 + i * 1.25, z],
            [8.2 + i * 1.25, z + 2.2],
          ],
          { sw: 0.7 }
        )
      ),
    ]),
    ...[0, 1, 2, 3, 4].map((i) =>
      box([7.2 + i * 1.25, 3, z], [0.9, 0.9, 0.5], C.night)
    ),
    // 8-Pin CPU-Strom
    box(
      [3.9, 0.5, z],
      [2, 1.1, 1.1],
      C.white,
      pinGrid([3.9, 0.5], 4, 2, 0.5, z + 1.1)
    ),
    ...header([13.4, 0.8], 4, 1, C.white),
    ...socketModel(socket),
    ...[0, 1, 2, 3].flatMap((i) => ramSlot(i, clips)),
    // 24-Pin ATX-Strom
    box(
      [22.6, 5.4, z],
      [1.2, 6.2, 1.2],
      C.white,
      pinGrid([22.6, 5.4], 2, 12, 0.5, z + 1.2, [0.6, 0.516])
    ),
    box([23.8, 8, z], [0.25, 1, 1], C.white),
    // M.2-Slot
    box([6.2, 14.4, z], [0.7, 2.4, 0.5], C.night, [
      rect("+x", 6.9, [14.6, z + 0.12], [2, 0.2], C.gold, thin),
    ]),
    cylinder("z", z, [15, 15.6], 0.28, 0.35, C.gold),
    ...(m2Cover ? m2Heatsink() : []),
    ...pcieSlot(SLOT_Y, 9, C.night, latch),
    ...pcieSlot(21.4, 2.6, C.night),
    ...pcieSlot(25.6, 9, C.slate),
    // Chipsatz
    extrude(
      "z",
      z,
      [
        [15.2, 19.6],
        [21.4, 19.6],
        [21.4, 24],
        [20, 26],
        [15.2, 26],
      ],
      0.9,
      C.slate,
      [
        path(
          "+z",
          z + 0.9,
          [
            [15.8, 25.4],
            [20.6, 20.2],
          ],
          { stroke: C.copper, sw: 3 }
        ),
        path(
          "+z",
          z + 0.9,
          [
            [17, 25.4],
            [20.8, 21.3],
          ],
          { stroke: C.copper, sw: 3 }
        ),
      ]
    ),
    // SATA, USB 3, Knopfzelle, Audio
    ...[0, 1].map((i) =>
      box([22.4, 20 + i * 2.3, z], [2, 1.9, 1.4], C.night, [
        rect(
          "+x",
          24.4,
          [20.25 + i * 2.3, z + 0.35],
          [1.4, 0.25],
          C.steel,
          thin
        ),
        rect(
          "+x",
          24.4,
          [20.25 + i * 2.3, z + 0.85],
          [1.4, 0.25],
          C.steel,
          thin
        ),
      ])
    ),
    box([22.5, 13.6, z], [1.1, 2.2, 1], C.sky),
    cylinder("z", z, [12.4, 23.2], 1, 0.35, C.steel, [
      text("+z", z + 0.35, [12.4, 23.2], "3V", 0.8, INK),
    ]),
    ...[0, 1, 2, 3].map((i) =>
      cylinder("z", z, [1.6, 21 + i * 1.5], 0.45, 1, C.gold)
    ),
    box([3, 25, z], [1.2, 1.2, 0.25], C.night),
    // Untere Kante
    ...header([2.2, 29.3], 5, 2),
    ...header([12, 29.3], 5, 2),
    ...header([14.4, 29.3], 5, 2),
    ...header([18.6, 29.3], 5, 2, C.copper),
  ]
}

const pinGrid = (
  [x, y]: V2,
  cols: number,
  rows: number,
  pitch: number,
  z: number,
  step: V2 = [pitch, pitch]
): Decal[] =>
  Array.from({ length: cols * rows }, (_, i) =>
    rect(
      "+z",
      z,
      [
        x + 0.1 + (i % cols) * step[0],
        y + 0.08 + Math.floor(i / cols) * step[1],
      ],
      [pitch * 0.72, pitch * 0.72],
      C.night,
      thin
    )
  )

/** Anschlüsse der Blende auf der Außenseite (x = c), Höhen ab Platine */
export const ioPorts = (c: number, z: number): Decal[] => {
  const p = "-x" as const
  const usb = (y: number, h: number, color: string) => [
    rect(p, c, [y, z + h], [1.3, 0.55], C.steel, thin),
    rect(p, c, [y + 0.12, z + h + 0.1], [1.06, 0.18], color, none),
  ]
  return [
    // HDMI, DisplayPort des Boards
    poly(
      p,
      c,
      [
        [3, z + 0.5],
        [4.4, z + 0.5],
        [4.4, z + 0.95],
        [4.2, z + 1.15],
        [3.2, z + 1.15],
        [3, z + 0.95],
      ],
      C.deep,
      thin
    ),
    rect(p, c, [3, z + 1.8], [1.5, 0.6], C.deep, thin),
    ...usb(5.4, 0.4, C.sky),
    ...usb(5.4, 1.4, C.sky),
    ...usb(7.4, 0.4, C.copper),
    ...usb(7.4, 1.4, C.copper),
    pill(p, c, [5.6, z + 2.5], [0.9, 0.35], 0.14, C.deep, thin),
    // LAN
    rect(p, c, [9.4, z + 1.2], [1.6, 1.4], C.steel, thin),
    rect(p, c, [9.65, z + 1.35], [1.1, 0.85], C.deep, thin),
    ...usb(9.5, 0.35, C.sky),
    // WLAN-Antennen
    disc(p, c, [12.2, z + 0.9], 0.4, C.gold, thin),
    disc(p, c, [12.2, z + 2.1], 0.4, C.gold, thin),
    // Audio
    ...[C.leaf, C.sky, C.peach].map((color, i) =>
      disc(p, c, [13.8 + i * 1.1, z + 0.9], 0.4, color, thin)
    ),
    ...[0, 1, 2].map((i) =>
      disc(p, c, [13.8 + i * 1.1, z + 0.9], 0.16, C.deep, none)
    ),
  ]
}

// ---------- CPU, 4 × 4 im Sockel
export const cpu = (): Model => {
  const [x, y] = [SOCKET[0] + 1, SOCKET[1] + 1]
  const z = T + 0.4
  const n = 0.42
  const s = 4.8
  // Umriss des Heatspreaders mit den typischen Aussparungen
  const a = 0.45
  const b = s - 0.45
  const ihs: V2[] = [
    [a, a],
    [1.3, a],
    [1.3, a + n],
    [1.9, a + n],
    [1.9, a],
    [2.9, a],
    [2.9, a + n],
    [3.5, a + n],
    [3.5, a],
    [b, a],
    [b, 1.3],
    [b - n, 1.3],
    [b - n, 1.9],
    [b, 1.9],
    [b, 2.9],
    [b - n, 2.9],
    [b - n, 3.5],
    [b, 3.5],
    [b, b],
    [3.5, b],
    [3.5, b - n],
    [2.9, b - n],
    [2.9, b],
    [1.9, b],
    [1.9, b - n],
    [1.3, b - n],
    [1.3, b],
    [a, b],
    [a, 3.5],
    [a + n, 3.5],
    [a + n, 2.9],
    [a, 2.9],
    [a, 1.9],
    [a + n, 1.9],
    [a + n, 1.3],
    [a, 1.3],
  ]
  const caps: V2[] = [
    [1.45, 0.5],
    [3.05, 0.5],
    [1.45, 4],
    [3.05, 4],
    [0.5, 1.5],
    [0.5, 3.1],
    [4.02, 1.5],
    [4.02, 3.1],
  ]
  return [
    box([x, y, z], [s, s, 0.14], C.pcb, [
      ...caps.map(([u, v]) =>
        rect("+z", z + 0.14, [x + u, y + v], [0.26, 0.26], C.copper, thin)
      ),
      poly(
        "+z",
        z + 0.14,
        [
          [x + 0.08, y + s - 0.08],
          [x + 0.42, y + s - 0.08],
          [x + 0.08, y + s - 0.42],
        ],
        C.gold,
        thin
      ),
      // Unterseite: Kontaktflächen statt Pins
      pill("-z", z, [x + 0.3, y + 0.3], [s - 0.6, s - 0.6], 0.15, C.gold, thin),
      ...Array.from({ length: 9 }, (_, i) =>
        path(
          "-z",
          z,
          [
            [x + 0.6 + i * 0.45, y + 0.3],
            [x + 0.6 + i * 0.45, y + s - 0.3],
          ],
          { sw: 0.5, o: 0.5 }
        )
      ),
      ...Array.from({ length: 9 }, (_, i) =>
        path(
          "-z",
          z,
          [
            [x + 0.3, y + 0.6 + i * 0.45],
            [x + s - 0.3, y + 0.6 + i * 0.45],
          ],
          { sw: 0.5, o: 0.5 }
        )
      ),
      rect("-z", z, [x + 1.7, y + 1.7], [1.4, 1.4], C.pcb, thin),
    ]),
    extrude(
      "z",
      z + 0.14,
      ihs.map(([u, v]): V2 => [x + u, y + v]),
      0.24,
      C.steel,
      [
        text("+z", z + 0.38, [x + s / 2, y + 2], "CPU", 0.95, C.slate),
        path(
          "+z",
          z + 0.38,
          [
            [x + 1.4, y + 2.9],
            [x + 3.4, y + 2.9],
          ],
          { stroke: C.slate, sw: 1.2 }
        ),
        path(
          "+z",
          z + 0.38,
          [
            [x + 1.4, y + 3.3],
            [x + 2.8, y + 3.3],
          ],
          { stroke: C.slate, sw: 1.2 }
        ),
      ],
      { sides: { "+z": "#edf5f5" } }
    ),
  ]
}

// ---------- RAM-Riegel im Slot `i`
/** `loose` zeigt die Kontakte, eingesteckt verschwinden sie im Slot */
export const ram = (
  i: number,
  { color = C.night, loose = false }: { color?: string; loose?: boolean } = {}
): Model => {
  const x = RAM_X[i]
  const z = T + 0.4
  const side = (p: "+x" | "-x"): Decal[] => {
    const c = p === "+x" ? x + 0.7 : x
    return [
      poly(
        p,
        c,
        [
          [2.2, z + 1],
          [13.8, z + 1],
          [14.4, z + 1.8],
          [14.4, z + 3.2],
          [2, z + 3.2],
        ],
        light(color, 0.14),
        thin
      ),
      poly(
        p,
        c,
        [
          [2, z + 2.2],
          [6, z + 2.2],
          [7, z + 3.2],
          [2, z + 3.2],
        ],
        C.copper,
        thin
      ),
      text(p, c, [10, z + 2.1], "DDR5 32GB", 0.95, C.white),
    ]
  }
  return [
    // Kontakte mit Kerbe
    ...(loose
      ? [
          box(
            [x + 0.25, 1.9, z],
            [0.2, 6.1, 0.5],
            C.gold,
            contacts(x + 0.45, x + 0.25, 1.9, 6.1, z)
          ),
          box(
            [x + 0.25, 8.25, z],
            [0.2, 6.2, 0.5],
            C.gold,
            contacts(x + 0.45, x + 0.25, 8.25, 6.2, z)
          ),
        ]
      : []),
    box([x + 0.22, 1.75, z + 0.5], [0.26, 12.9, 0.35], C.pcb),
    box([x, 1.75, z + 0.85], [0.7, 12.9, 2.75], color, [
      ...side("+x"),
      ...side("-x"),
    ]),
    // Kühlrippen oben
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) =>
      box([x, 1.95 + k * 1.6, z + 3.6], [0.7, 1.15, 0.45], color)
    ),
  ]
}

const contacts = (hi: number, lo: number, y: number, l: number, z: number) =>
  (["+x", "-x"] as const).flatMap((p) =>
    Array.from({ length: Math.floor(l / 0.35) }, (_, i) =>
      path(
        p,
        p === "+x" ? hi : lo,
        [
          [y + 0.2 + i * 0.35, z],
          [y + 0.2 + i * 0.35, z + 0.45],
        ],
        { sw: 0.5 }
      )
    )
  )

// ---------- M.2-SSD 2280 und ihr Kühlkörper
export const m2 = (): Model => {
  const [x, y, z] = [6.9, 14.5, T + 0.35]
  return [
    box([x, y, z], [8.1, 2.2, 0.12], C.night, [
      ...Array.from({ length: 6 }, (_, i) =>
        rect(
          "+z",
          z + 0.12,
          [x + 0.05, y + 0.15 + i * 0.32],
          [0.45, 0.18],
          C.gold,
          thin
        )
      ),
      rect("+z", z + 0.12, [x - 0.01, y + 1.5], [0.4, 0.14], C.pcb, none),
      disc("+z", z + 0.12, [x + 7.7, y + 1.1], 0.26, C.gold, thin),
    ]),
    box([x + 0.9, y + 0.5, z + 0.12], [1.2, 1.2, 0.12], C.slate, [
      text("+z", z + 0.24, [x + 1.5, y + 1.1], "CTRL", 0.4, C.white),
    ]),
    box([x + 2.4, y + 0.3, z + 0.12], [2, 1.6, 0.12], C.deep, [
      text("+z", z + 0.24, [x + 3.4, y + 1.1], "NAND", 0.5, C.white),
    ]),
    box([x + 4.7, y + 0.3, z + 0.12], [2, 1.6, 0.12], C.deep, [
      text("+z", z + 0.24, [x + 5.7, y + 1.1], "NAND", 0.5, C.white),
    ]),
  ]
}

export const m2Heatsink = (): Model => {
  const z = T + 0.65
  return [
    extrude("z", z, chamfer([6.4, 14.1], [9.2, 2.9], 0.3), 0.7, C.slate, [
      ...[0, 1, 2, 3, 4, 5].map((i) =>
        path(
          "+z",
          z + 0.7,
          [
            [8 + i * 1, 14.4],
            [8 + i * 1, 16.7],
          ],
          { sw: 1 }
        )
      ),
      text("+z", z + 0.7, [7.2, 15.55], "M.2", 0.6, C.white, 3),
      disc("+z", z + 0.7, [15, 15.55], 0.3, C.steel, thin),
      rect("-z", z, [6.9, 14.6], [8, 1.9], C.sky, thin),
    ]),
  ]
}

// ---------- CPU-Kühler: Turm mit Heatpipes und 120-mm-Lüfter
const CX = SOCKET[0] + 3.4
const CY = SOCKET[1] + 3.4

export const coolerBrackets = (): Model => [
  ...[CX - 4.5, CX + 3.7].flatMap((x) => [
    cylinder("z", T, [x + 0.4, CY - 3.6], 0.4, 0.9, C.night),
    cylinder("z", T, [x + 0.4, CY + 3.6], 0.4, 0.9, C.night),
    box([x, CY - 4.2, T + 0.9], [0.8, 8.4, 0.2], C.steel, [
      disc("+z", T + 1.1, [x + 0.4, CY], 0.2, C.deep, thin),
    ]),
    screw("z", T + 1.1, [x + 0.4, CY - 3.6], 0.32, 0.2),
    screw("z", T + 1.1, [x + 0.4, CY + 3.6], 0.32, 0.2),
    cylinder("z", T + 1.1, [x + 0.4, CY], 0.2, 0.7, C.gold),
  ]),
]

export const coolerTower = (): Model => {
  const [x, y] = [CX - 2.6, CY - 6]
  const z = T + 0.9
  const fin = 0.62
  const ribs = (p: Plane, c: number, from: number, to: number) =>
    Array.from({ length: 16 }, (_, i) =>
      path(
        p,
        c,
        [
          [from, z + 4 + i * fin],
          [to, z + 4 + i * fin],
        ],
        { sw: 0.8 }
      )
    )
  return [
    box([CX - 2, CY - 2, z - 0.1], [4, 4, 0.9], C.copper, [
      rect(
        "-z",
        z - 0.1,
        [CX - 1.8, CY - 1.8],
        [3.6, 3.6],
        light(C.copper, 0.35),
        thin
      ),
      ...[0, 1, 2, 3].map((i) =>
        rect(
          "-z",
          z - 0.1,
          [CX - 1.5 + i * 0.8, CY - 1.8],
          [0.5, 3.6],
          C.copper,
          thin
        )
      ),
    ]),
    // Montagebügel
    box([CX - 4.4, CY - 0.4, z + 0.8], [8.8, 0.8, 0.25], C.steel),
    ...[CX - 4.1, CX + 4.1].flatMap((u) => [
      screw("z", z + 1.05, [u, CY], 0.36, 0.5),
    ]),
    ...[-4.4, -2.2, 2.2, 4.4].map((d) =>
      cylinder("z", z + 1, [CX, CY + d], 0.3, 2.6, C.copper)
    ),
    box([CX - 0.4, CY - 4.7, z + 0.85], [0.8, 9.4, 0.5], C.copper),
    box([x, y, z + 3.6], [5.2, 12, 10.6], C.ice, [
      ...ribs("+y", y + 12, x, x + 5.2),
      ...ribs("-y", y, x, x + 5.2),
      ...ribs("-x", x, y, y + 12),
      ...ribs("+x", x + 5.2, y, y + 12),
    ]),
    ...[-4.4, -2.2, 2.2, 4.4].map((d) =>
      cylinder("z", z + 14.2, [CX, CY + d], 0.3, 0.35, C.copper)
    ),
  ]
}

export const coolerFan = (): Model =>
  caseFan("x", CX + 2.62, [CY, T + 0.9 + 8.9], C.night)

export const cooler = (): Model => [...coolerTower(), ...coolerFan()]

export const paste = (): Model => [
  cylinder("z", T + 0.78, [CX, CY], 0.5, 0.18, C.steel, [], {
    sides: { "+z": "#aebfc4" },
  }),
]

/** Spritze mit Wärmeleitpaste, Spitze bei (0,0,0), senkrecht */
export const syringe = (): Model => [
  cylinder("z", 0, [0, 0], 0.16, 1, C.white),
  cylinder("z", 1, [0, 0], 0.4, 0.4, C.white),
  cylinder("z", 1.4, [0, 0], 0.7, 5, C.glass),
  cylinder("z", 1.6, [0, 0], 0.55, 2.4, C.steel),
  box([-1.3, -0.5, 6.4], [2.6, 1, 0.25], C.white),
  cylinder("z", 6.65, [0, 0], 0.3, 2.6, C.copper),
  cylinder("z", 9.2, [0, 0], 0.85, 0.25, C.copper),
]

// ---------- Grafikkarte im ersten PCIe-Slot
export const gpu = ({
  accent = C.copper,
  loose = false,
}: { accent?: string; loose?: boolean } = {}): Model => {
  const z = T + 0.75
  const y = SLOT_Y
  return [
    // Slotblech mit Anschlüssen
    box([-1.5, y - 0.6, z - 1.6], [0.15, 4, 13.2], C.steel, [
      rect("-x", -1.5, [y - 0.2, z + 1.2], [0.8, 1.7], C.deep, thin),
      rect("-x", -1.5, [y - 0.2, z + 3.4], [0.8, 1.7], C.deep, thin),
      rect("-x", -1.5, [y - 0.2, z + 5.6], [0.8, 1.7], C.deep, thin),
      poly(
        "-x",
        -1.5,
        [
          [y - 0.2, z + 7.8],
          [y + 0.5, z + 7.8],
          [y + 0.65, z + 8],
          [y + 0.65, z + 9],
          [y + 0.5, z + 9.2],
          [y - 0.2, z + 9.2],
        ],
        C.deep,
        thin
      ),
      ...Array.from({ length: 5 }, (_, i) =>
        rect(
          "-x",
          -1.5,
          [y + 1.7, z + 1.2 + i * 1.8],
          [1.3, 0.9],
          C.slate,
          thin
        )
      ),
    ]),
    box([-1.5, y - 0.6, z + 11.6], [1.4, 4, 0.15], C.steel, [
      disc("+z", z + 11.75, [-0.7, y + 0.4], 0.3, C.deep, thin),
      disc("+z", z + 11.75, [-0.7, y + 2.4], 0.3, C.deep, thin),
    ]),
    // PCIe-Kontakte
    ...(loose
      ? [
          box(
            [4.8, y - 0.1, z - 0.4],
            [1.1, 0.2, 0.9],
            C.gold,
            fingers(4.8, 1.1, y, z)
          ),
          box(
            [6.1, y - 0.1, z - 0.4],
            [7.3, 0.2, 0.9],
            C.gold,
            fingers(6.1, 7.3, y, z)
          ),
        ]
      : []),
    // Platine und Backplate
    box([-1.3, y - 0.12, z + 0.5], [27, 0.24, 10.6], C.pcb),
    box([-1.3, y - 0.42, z + 0.8], [30, 0.28, 10.4], C.slate, [
      text(
        "-y",
        y - 0.42,
        [14, z + 6],
        "GRAFIKKARTE",
        2.4,
        light(C.slate, 0.35)
      ),
      ...[0, 1, 2, 3, 4].map((i) =>
        poly(
          "-y",
          y - 0.42,
          [
            [25 + i * 0.7, z + 2],
            [25.35 + i * 0.7, z + 2],
            [23.9 + i * 0.7, z + 9.6],
            [23.55 + i * 0.7, z + 9.6],
          ],
          C.deep,
          thin
        )
      ),
    ]),
    // Kühler mit drei Lüftern
    box([-0.6, y + 0.14, z + 1], [29.3, 2.3, 9.9], C.steel, [
      ...Array.from({ length: 48 }, (_, i) =>
        path(
          "+z",
          z + 10.9,
          [
            [i * 0.6, y + 0.14],
            [i * 0.6, y + 2.44],
          ],
          { sw: 0.5 }
        )
      ),
    ]),
    extrude(
      "y",
      y + 2.44,
      [
        [-1.2, z + 1.6],
        [0, z + 0.7],
        [27.6, z + 0.7],
        [28.8, z + 1.6],
        [28.8, z + 10.2],
        [27.6, z + 11.2],
        [18, z + 11.2],
        [17, z + 10.8],
        [10, z + 10.8],
        [9, z + 11.2],
        [0, z + 11.2],
        [-1.2, z + 10.2],
      ],
      1.7,
      C.white,
      [
        poly(
          "+y",
          y + 4.14,
          [
            [8.2, z + 0.9],
            [9.6, z + 0.9],
            [11.4, z + 10.6],
            [10, z + 10.6],
          ],
          accent,
          thin
        ),
        poly(
          "+y",
          y + 4.14,
          [
            [17.2, z + 10.6],
            [18.6, z + 10.6],
            [20, z + 0.9],
            [18.6, z + 0.9],
          ],
          accent,
          thin
        ),
        ...[4.3, 13.8, 23.3].flatMap((x) =>
          fanFace("+y", y + 4.14, [x, z + 5.9], 4.3, { blades: 11 })
        ),
      ],
      { sides: { "+z": "#e3eeee" } }
    ),
    // 12V-2x6-Buchse
    box([20.4, y + 0.3, z + 10.9], [2, 0.9, 0.45], C.deep, [
      ...Array.from({ length: 12 }, (_, i) =>
        rect(
          "+z",
          z + 11.35,
          [20.52 + (i % 6) * 0.3, y + 0.38 + Math.floor(i / 6) * 0.38],
          [0.2, 0.26],
          C.gold,
          thin
        )
      ),
    ]),
  ]
}

const fingers = (x: number, w: number, y: number, z: number) =>
  Array.from({ length: Math.floor(w / 0.3) }, (_, i) =>
    path(
      "+y",
      y + 0.1,
      [
        [x + 0.15 + i * 0.3, z - 0.4],
        [x + 0.15 + i * 0.3, z + 0.3],
      ],
      { sw: 0.5 }
    )
  )

// ---------- Netzteil: Rückseite x = 0, Lüfter nach oben
export const psu = (): Model => [
  box([0, 0, 0], [15, 15, 8.6], C.slate, [
    // Lüftergitter
    ...fanFace("+z", 8.6, [7.5, 7.5], 6.2, { blades: 9 }),
    ...[2, 3.4, 4.8, 6.2].map((r) =>
      disc("+z", 8.6, [7.5, 7.5], r, "none", { stroke: C.steel, sw: 1.2 })
    ),
    path(
      "+z",
      8.6,
      [
        [3.1, 3.1],
        [11.9, 11.9],
      ],
      { stroke: C.steel, sw: 1.4 }
    ),
    path(
      "+z",
      8.6,
      [
        [3.1, 11.9],
        [11.9, 3.1],
      ],
      { stroke: C.steel, sw: 1.4 }
    ),
    ...[0.7, 14.3].flatMap((u) =>
      [0.7, 14.3].map((v) => disc("+z", 8.6, [u, v], 0.3, C.steel, thin))
    ),
    // Typenschild
    rect("+y", 15, [1.2, 1.2], [12.6, 6.2], C.white, thin),
    text("+y", 15, [4.6, 5.9], "750 W", 1.7, INK),
    rect("+y", 15, [9.6, 5.1], [3.6, 1.6], C.gold, thin),
    text("+y", 15, [11.4, 5.9], "GOLD", 0.95, INK),
    ...[0, 1, 2].map((i) =>
      path(
        "+y",
        15,
        [
          [1.8, 4.3 - i * 1],
          [13.2, 4.3 - i * 1],
        ],
        { sw: 0.8 }
      )
    ),
    ...[4.6, 7.4, 10.2].map((x) =>
      path(
        "+y",
        15,
        [
          [x, 1.7],
          [x, 4.7],
        ],
        { sw: 0.8 }
      )
    ),
    rect("-y", 0, [1.2, 1.2], [12.6, 6.2], light(C.slate, 0.15), thin),
    text("-y", 0, [7.5, 4.3], "NETZTEIL", 1.9, C.white),
    // Rückseite: Kaltgerätebuchse, Schalter, Wabengitter
    ...psuRear(0),
    // Modulare Anschlüsse
    ...[0, 1, 2, 3].flatMap((i) => [
      rect("+x", 15, [1 + i * 3.4, 1.2], [2.6, 1.5], C.deep, thin),
      rect("+x", 15, [1 + i * 3.4, 3.6], [2.6, 1.5], C.deep, thin),
      ...[0, 1, 2, 3].flatMap((k) => [
        rect(
          "+x",
          15,
          [1.2 + i * 3.4 + k * 0.58, 1.4],
          [0.4, 0.45],
          C.steel,
          none
        ),
        rect(
          "+x",
          15,
          [1.2 + i * 3.4 + k * 0.58, 2.05],
          [0.4, 0.45],
          C.steel,
          none
        ),
      ]),
    ]),
    text("+x", 15, [7.5, 6.6], "MB   CPU   PCIe   SATA", 0.85, C.white),
  ]),
]

const psuRear = (c: number): Decal[] => [
  ...Array.from({ length: 24 }, (_, i) =>
    disc(
      "-x",
      c,
      [
        1.4 + (i % 6) * 1.25 + (Math.floor(i / 6) % 2) * 0.6,
        1.6 + Math.floor(i / 6) * 1.6,
      ],
      0.5,
      C.deep,
      none
    )
  ),
  poly(
    "-x",
    c,
    [
      [10.2, 1.6],
      [13.4, 1.6],
      [13.4, 3.4],
      [12.9, 3.9],
      [10.7, 3.9],
      [10.2, 3.4],
    ],
    C.deep
  ),
  ...[10.9, 11.7, 12.5].map((v) =>
    rect("-x", c, [v, 2.4], [0.24, 0.7], C.steel, none)
  ),
  rect("-x", c, [10.6, 5.2], [2.4, 1.9], C.red, thin),
  path(
    "-x",
    c,
    [
      [11.3, 5.8],
      [11.3, 6.5],
    ],
    { stroke: C.white, sw: 2.4 }
  ),
  disc("-x", c, [12.3, 6.15], 0.34, "none", { stroke: C.white, sw: 2 }),
]

// ---------- Gehäuse, liegend: Rückwand x = 0, Oberkante y = 0, offen nach oben
export const CASE = { x: 45, y: 46, z: 22 } as const
export const BOARD_AT: V = [1.6, 3.6, 3.4]
export const PSU_AT: V = [0.7, 45.2, 17.2]

const TRAY_HOLES = [
  [27.4, 6, 2.2, 9],
  [27.4, 18, 2.2, 9],
  [4, 0.9, 8, 1.8],
  [8, 34.1, 16, 1.1],
] as const

type CaseOptions = {
  /** Rechte Seitenwand abgenommen, gibt den Blick hinters Board frei */
  openBack?: boolean
  /** Diese Wände durchscheinend zeigen */
  clear?: ("top" | "front" | "bottom" | "rear")[]
  standoffs?: boolean
  /** Entfernte Slotblenden */
  openSlots?: boolean
  ioShield?: boolean
  fans?: boolean
}

const wall = (solid: ReturnType<typeof box>, clear: boolean) =>
  clear ? { ...solid, style: { o: 0.16 }, layer: 3 } : solid

export const tower = ({
  clear = [],
  standoffs = true,
  openSlots = false,
  ioShield = true,
  fans = true,
  openBack = false,
}: CaseOptions = {}): Model => {
  const { x: X, y: Y, z: Z } = CASE
  const io: V2 = [BOARD_AT[1] + 1.9, BOARD_AT[2] + T]
  const slotY = (i: number) => BOARD_AT[1] + SLOT_Y - 0.9 + i * 2.05
  const rear = (p: "-x" | "+x"): Decal[] => {
    const c = p === "-x" ? 0 : 0.4
    return [
      rect(p, c, [io[0], io[1] - 0.1], [16, 4.2], ioShield ? C.steel : C.deep),
      ...(ioShield && p === "-x" ? ioPorts(0, 0).map((d) => shiftIo(d)) : []),
      ...fanFace(p, c, [10, 14.6], 5.6, { blade: C.sky }),
      ...[4.8, 15.2].flatMap((v) =>
        [9.4, 19.8].map((w) => disc(p, c, [v, w], 0.3, C.steel, thin))
      ),
      ...Array.from({ length: 6 }, (_, i) =>
        rect(
          p,
          c,
          [slotY(i), 3.6],
          [1.5, 11.6],
          openSlots && i < 2 ? C.deep : C.steel,
          thin
        )
      ),
      ...Array.from({ length: 6 }, (_, i) =>
        openSlots && i < 2
          ? []
          : [0, 1, 2, 3, 4].map((k) =>
              rect(
                p,
                c,
                [slotY(i) + 0.45, 4.4 + k * 2.1],
                [0.6, 1.4],
                C.slate,
                none
              )
            )
      ).flat(),
      rect(p, c, [36.4, 2], [8.8, 15.4], C.deep),
    ]
  }
  return [
    // Rechte Seitenwand (liegt auf dem Tisch) und Mainboard-Träger
    ...(openBack ? [] : [box([0, 0, 0], [X, Y, 0.4], C.white)]),
    box([0.4, 0.4, 2.2], [33, 35, 0.35], C.steel, [
      ...TRAY_HOLES.flatMap(([u, v, w, d]) => [
        pill("+z", 2.55, [u, v], [w, d], 0.6, C.deep),
        pill("-z", 2.2, [u, v], [w, d], 0.6, C.deep),
      ]),
      pill(
        "-z",
        2.2,
        [BOARD_AT[0] + 5.6, BOARD_AT[1] + 3.2],
        [10, 9.6],
        0.8,
        C.pcb,
        thin
      ),
      pill(
        "+z",
        2.55,
        [BOARD_AT[0] + 5.6, BOARD_AT[1] + 3.2],
        [10, 9.6],
        0.8,
        C.deep,
        thin
      ),
      ...(standoffs
        ? []
        : HOLES.map(([u, v]) =>
            disc(
              "+z",
              2.55,
              [BOARD_AT[0] + u, BOARD_AT[1] + v],
              0.3,
              C.deep,
              thin
            )
          )),
    ]),
    ...(standoffs
      ? HOLES.map(([u, v]) =>
          cylinder(
            "z",
            2.55,
            [BOARD_AT[0] + u, BOARD_AT[1] + v],
            0.42,
            0.8,
            C.gold,
            [
              disc(
                "+z",
                3.35,
                [BOARD_AT[0] + u, BOARD_AT[1] + v],
                0.18,
                C.deep,
                thin
              ),
            ]
          )
        )
      : []),
    // Laufwerksblech vorne
    box([34, 4, 0.4], [0.4, 26, 14], C.ice, [
      ...[0, 1, 2, 3].map((i) =>
        pill("-x", 34, [6 + i * 6, 5], [3.6, 6], 0.6, C.steel, thin)
      ),
    ]),
    // Wände
    wall(
      box([0, 0.4, 0.4], [0.4, Y - 0.8, Z - 0.4], C.white, [
        ...rear("-x"),
        ...rear("+x"),
      ]),
      clear.includes("rear")
    ),
    wall(
      box([0, 0, 0.4], [X, 0.4, Z - 0.4], C.white, [
        pill("-y", 0, [6, 4], [26, 14], 0.8, C.ice),
        ...Array.from({ length: 12 }, (_, i) =>
          path(
            "-y",
            0,
            [
              [8 + i * 2, 4.4],
              [8 + i * 2, 17.6],
            ],
            { sw: 0.8 }
          )
        ),
        // Frontanschlüsse und Einschalter
        disc("-y", 0, [40.6, 17], 1.1, C.leaf),
        disc("-y", 0, [40.6, 17], 0.6, light(C.leaf, 0.5), thin),
        rect("-y", 0, [40, 11.8], [1.3, 2], C.deep, thin),
        rect("-y", 0, [40, 8.6], [1.3, 2], C.deep, thin),
        pill("-y", 0, [40.25, 6], [0.8, 1.4], 0.3, C.deep, thin),
        disc("-y", 0, [40.6, 4], 0.5, C.deep, thin),
      ]),
      clear.includes("top")
    ),
    wall(
      box([0, Y - 0.4, 0.4], [X, 0.4, Z - 0.4], C.white, [
        pill("+y", Y, [2.4, 3], [13, 13], 0.8, C.ice),
        ...Array.from({ length: 6 }, (_, i) =>
          path(
            "+y",
            Y,
            [
              [4 + i * 2, 3.4],
              [4 + i * 2, 15.6],
            ],
            { sw: 0.8 }
          )
        ),
      ]),
      clear.includes("bottom")
    ),
    wall(
      box([X - 0.4, 0.4, 0.4], [0.4, Y - 0.8, Z - 0.4], C.white, [
        pill("+x", X, [1.6, 2.2], [Y - 3.2, Z - 4], 1, C.slate),
        ...(clear.includes("front")
          ? []
          : [8, 21, 34].flatMap((v) =>
              fanFace("+x", X, [v, 11], 5.8, { blade: C.sky })
            )),
      ]),
      clear.includes("front")
    ),
    // Kammer fürs Netzteil
    box([0.4, 35.6, 2.2], [33.6, 0.35, 16], C.slate, [
      ...[0, 1, 2].map((i) =>
        pill("-y", 35.6, [19 + i * 4.6, 5], [3, 8], 0.6, C.deep, thin)
      ),
    ]),
    ...(fans
      ? [
          ...caseFan("x", 0.42, [10, 14.6], C.night, C.sky),
          ...[8, 21, 34].flatMap((v) =>
            caseFan("x", 41.9, [v, 11], C.night, C.sky)
          ),
        ]
      : []),
    // Standfüße
    ...[3, 36].flatMap((x) =>
      [2, 16].map((z) => box([x, Y, z], [5, 1, 3.4], C.night))
    ),
  ]
}

/** Blendenanschlüsse vom Board-System auf die Gehäuserückwand verschieben */
const shiftIo = (d: Decal): Decal => {
  const s: V = [0, BOARD_AT[1], BOARD_AT[2] + T]
  const p = ([x, y, z]: V): V => [x + s[0], y + s[1], z + s[2]]
  if (d.t === "poly") return { ...d, pts: d.pts.map(p) }
  if (d.t === "disc") return { ...d, c: p(d.c) }
  return { ...d, at: p(d.at) }
}

export const glassPanel = (): Model => [
  box(
    [0, 0, CASE.z],
    [CASE.x, CASE.y, 0.35],
    C.glass,
    [
      ...[2, 43].flatMap((u) =>
        [2, 44].map((v) => disc("+z", CASE.z + 0.35, [u, v], 0.7, C.night))
      ),
      poly(
        "+z",
        CASE.z + 0.35,
        [
          [9, 0.6],
          [13, 0.6],
          [5, 45.4],
          [1, 45.4],
        ],
        "#ffffff",
        { stroke: "none", o: 0.5 }
      ),
      poly(
        "+z",
        CASE.z + 0.35,
        [
          [15, 0.6],
          [16.4, 0.6],
          [8.4, 45.4],
          [7, 45.4],
        ],
        "#ffffff",
        { stroke: "none", o: 0.5 }
      ),
    ],
    { style: { o: 0.45 }, layer: 4 }
  ),
]

/** Netzteil in Einbaulage: Lüfter zum Gehäuseboden */
export const psuMounted = (): Model => {
  const model = psu()
  const turn = ([x, y, z]: V): V => [x, z, -y]
  const at: V = [PSU_AT[0], PSU_AT[1] - 8.6, PSU_AT[2]]
  const p = (v: V): V => {
    const t = turn(v)
    return [t[0] + at[0], t[1] + at[1], t[2] + at[2]]
  }
  return model.map((solid) => ({
    ...solid,
    faces: solid.faces.map((face) => ({
      ...face,
      pts: face.pts.map(p),
      n: turn(face.n),
      decals: face.decals.map((d): Decal => {
        const n = turn(d.n)
        if (d.t === "poly") return { ...d, n, pts: d.pts.map(p) }
        if (d.t === "disc")
          return { ...d, n, c: p(d.c), a: turn(d.a), b: turn(d.b) }
        return { ...d, n, at: p(d.at), u: turn(d.u), up: turn(d.up) }
      }),
    })),
  }))
}

// ---------- Stecker, jeweils über ihrer Buchse
/** Kammstecker mit Rastnase, `lift` hebt ihn zum Einstecken an */
export const plug = (
  [x, y]: V2,
  [w, d]: V2,
  [cols, rows]: V2,
  clip: Plane,
  z: number,
  color: string = C.night
): Model => {
  const step: V2 = [w / cols, d / rows]
  const clipBox: Record<string, [V, V]> = {
    "+x": [
      [x + w, y + d / 2 - 0.5, z + 0.1],
      [0.25, 1, 1.5],
    ],
    "-x": [
      [x - 0.25, y + d / 2 - 0.5, z + 0.1],
      [0.25, 1, 1.5],
    ],
    "+y": [
      [x + w / 2 - 0.5, y + d, z + 0.1],
      [1, 0.25, 1.5],
    ],
    "-y": [
      [x + w / 2 - 0.5, y - 0.25, z + 0.1],
      [1, 0.25, 1.5],
    ],
  }
  const cables = Array.from({ length: cols * rows }, (_, i): V2 => [
    x + step[0] * ((i % cols) + 0.5),
    y + step[1] * (Math.floor(i / cols) + 0.5),
  ])
  return [
    box([x, y, z], [w, d, 1.7], color, [
      ...Array.from({ length: rows - 1 }, (_, i) =>
        path(
          "+x",
          x + w,
          [
            [y + step[1] * (i + 1), z],
            [y + step[1] * (i + 1), z + 1.7],
          ],
          { sw: 0.7 }
        )
      ),
      ...Array.from({ length: cols - 1 }, (_, i) =>
        path(
          "+y",
          y + d,
          [
            [x + step[0] * (i + 1), z],
            [x + step[0] * (i + 1), z + 1.7],
          ],
          { sw: 0.7 }
        )
      ),
    ]),
    box(...clipBox[clip], C.copper),
    ...cables.map(([u, v]) =>
      cylinder(
        "z",
        z + 1.7,
        [u, v],
        Math.min(...step) * 0.3,
        2.6,
        C.white,
        [],
        { sides: { "+z": C.gold } }
      )
    ),
  ]
}

/** Zweipoliger Frontpanel-Stecker mit Beschriftung */
export const panelPlug = (
  [x, y]: V2,
  label: string,
  color: string,
  z: number
): Model => [
  box([x, y, z], [0.6, 0.3, 1.5], C.night),
  ...[0, 1].map((i) =>
    cylinder(
      "z",
      z + 1.5,
      [x + 0.16 + i * 0.29, y + 0.15],
      0.09,
      1.3,
      i ? C.white : color
    )
  ),
  ...(label ? [] : []),
]

// ---------- Werkzeug und Umfeld
/** Schraubendreher, liegt entlang x, Spitze rechts */
export const screwdriver = (color: string = C.copper): Model => [
  cylinder("x", 0, [0, 1.1], 1.1, 8.5, color),
  cylinder("x", 8.5, [0, 1.1], 0.7, 1, dark(color)),
  cylinder("x", 9.5, [0, 1.1], 0.28, 9, C.steel),
]

/** Schraubendreher senkrecht, Spitze bei z = 0 */
export const screwdriverUp = (color: string = C.copper): Model => [
  cylinder("z", 0, [0, 0], 0.26, 8, C.steel),
  cylinder("z", 8, [0, 0], 0.65, 1, dark(color)),
  cylinder("z", 9, [0, 0], 1.05, 7.5, color),
]

export const screwTray = (): Model => [
  box([0, 0, 0], [9, 7, 0.4], C.white),
  box([0, 0, 0.4], [9, 0.3, 0.8], C.white),
  box([0, 0.3, 0.4], [0.3, 6.4, 0.8], C.white),
  box([8.7, 0.3, 0.4], [0.3, 6.4, 0.8], C.white),
  box([0, 6.7, 0.4], [9, 0.3, 0.8], C.white),
  ...(
    [
      [1.6, 1.6],
      [3, 2.6],
      [2, 4.2],
      [4.6, 1.8],
      [5.4, 4.6],
      [3.6, 5.2],
      [7, 2.8],
      [6.8, 5.2],
    ] as V2[]
  ).map((p, i) =>
    i % 3 === 2
      ? cylinder("z", 0.4, p, 0.42, 0.8, C.gold)
      : screw("z", 0.4, p, 0.42, 0.35)
  ),
]

export const carton = (
  [w, d, h]: V = [32, 26, 7],
  label = "MAINBOARD",
  color: string = C.card
): Model => [
  box([0, 0, 0], [w, d, h], color, [
    text(
      "+y",
      d,
      [w / 2, h / 2],
      label,
      Math.min(h * 0.42, w / (label.length * 0.72)),
      dark(color, 0.75)
    ),
    text(
      "+x",
      w,
      [d / 2, h / 2],
      label,
      Math.min(h * 0.36, d / (label.length * 0.75)),
      dark(color, 0.75)
    ),
    rect("+z", h, [w / 2 - 1.6, 0], [3.2, d], light(color, 0.6), thin),
  ]),
]

export type Screen = "bios" | "game" | "error" | "chart" | "news" | "desktop"

export const monitor = (screen: Screen = "bios"): Model => {
  const p = "+y" as const
  const c = 2
  const bar = (
    x: number,
    z: number,
    w: number,
    color: string = C.white,
    h = 1.3
  ) => rect(p, c, [x, z], [w, h], color, none)
  const fill = (color: string) =>
    rect(p, c, [1.4, 11.4], [51.2, 28.8], color, none)
  const contents: Record<Screen, Decal[]> = {
    bios: [
      fill(C.night),
      bar(4, 35.4, 26, C.gold, 2.2),
      text(p, c, [14, 36.5], "UEFI BIOS", 1.7, INK),
      ...[0, 1, 2, 3, 4].flatMap((i) => [
        bar(4, 31 - i * 3.6, 11 + (i % 3) * 2),
        bar(20, 31 - i * 3.6, 7 + ((i + 1) % 2) * 3, C.leaf),
      ]),
      rect(p, c, [34, 14], [16, 18], "#2a656b", none),
      text(p, c, [42, 29], "CPU 41°C", 2.2, C.white),
      text(p, c, [42, 24], "RAM 32 GB", 2.2, C.white),
      text(p, c, [42, 19], "6000 MT/s", 2.2, C.gold),
    ],
    game: [
      fill(C.sky),
      disc(p, c, [41, 33], 4, C.gold, none),
      poly(
        p,
        c,
        [
          [1.4, 11.4],
          [24, 11.4],
          [12, 27],
        ],
        C.leaf,
        none
      ),
      poly(
        p,
        c,
        [
          [12, 11.4],
          [36, 11.4],
          [24, 33],
        ],
        C.pcb,
        none
      ),
      poly(
        p,
        c,
        [
          [28, 11.4],
          [52.6, 11.4],
          [52.6, 18],
          [42, 27],
        ],
        C.pcbDark,
        none
      ),
    ],
    error: [
      fill("#3d7fc4"),
      text(p, c, [8, 33], ":(", 8, C.white),
      bar(5, 25, 32),
      bar(5, 21.6, 26),
      bar(5, 18.2, 15),
      rect(p, c, [42, 13.4], [8, 8], C.white, none),
      ...(
        [
          [43, 14.4],
          [46.6, 14.4],
          [43, 18],
          [47.4, 18.6],
          [45, 16.4],
        ] as V2[]
      ).map((at) => rect(p, c, at, [1.9, 1.9], "#3d7fc4", none)),
    ],
    chart: [
      fill(C.night),
      ...[5, 7, 6.4, 10, 14, 19].map((h, i) =>
        bar(6 + i * 7.6, 14, 4.8, i > 3 ? C.copper : C.pcb, h)
      ),
      path(
        p,
        c,
        [
          [8.4, 21],
          [16, 23.4],
          [23.6, 22.6],
          [31, 27],
          [38.6, 31.4],
          [46.4, 36.6],
        ],
        { stroke: C.gold, sw: 3.4 }
      ),
    ],
    news: [
      fill(C.white),
      bar(4, 34.6, 30, C.night, 3),
      rect(p, c, [4, 14], [21, 17.6], C.copper, none),
      poly(
        p,
        c,
        [
          [4, 14],
          [16, 14],
          [10, 23],
        ],
        C.peach,
        none
      ),
      ...[0, 1, 2, 3, 4, 5].map((i) =>
        bar(28, 29.4 - i * 3, i % 3 ? 20 : 15, C.steel)
      ),
    ],
    desktop: [
      fill(C.pcb),
      disc(p, c, [27, 26], 7, C.trace, none),
      rect(p, c, [1.4, 11.4], [51.2, 2.6], C.night, none),
      ...[0, 1, 2, 3].map((i) =>
        rect(
          p,
          c,
          [21 + i * 3, 11.9],
          [1.6, 1.6],
          [C.sky, C.gold, C.copper, C.white][i],
          none
        )
      ),
    ],
  }
  return [
    box([17, -7, 0], [20, 16, 0.9], C.steel),
    box([25, -1.6, 0.9], [4, 1.4, 12], C.steel),
    box([0, 0, 10], [54, 2, 31.6], C.night, [
      ...contents[screen],
      rect(p, c, [1.4, 11.4], [51.2, 28.8], "none"),
      rect("-y", 0, [20, 18], [14, 12], C.slate),
    ]),
  ]
}

export const keyboard = (): Model => [
  box([0, 0, 0], [36, 13, 1.6], C.white, [
    ...Array.from({ length: 5 }, (_, r) =>
      Array.from({ length: 14 }, (_, k) =>
        r === 4 && k > 2 && k < 9
          ? []
          : [
              pill(
                "+z",
                1.6,
                [1 + k * 2.45, 0.9 + r * 2.35],
                [2, 1.9],
                0.3,
                r === 0 && k === 0 ? C.copper : C.ice,
                thin
              ),
            ]
      ).flat()
    ).flat(),
    pill(
      "+z",
      1.6,
      [1 + 3 * 2.45, 0.9 + 4 * 2.35],
      [14.2, 1.9],
      0.3,
      C.ice,
      thin
    ),
  ]),
]

export const mouse = (): Model => [
  extrude("z", 0, chamfer([0, 0], [6.4, 11], 2), 2.6, C.white, [
    path("+z", 2.6, [
      [3.2, 0],
      [3.2, 4.6],
    ]),
    pill("+z", 2.6, [2.7, 1.4], [1, 2], 0.3, C.copper, thin),
  ]),
]

export const mug = (): Model => [
  cylinder("z", 0, [0, 0], 4, 9, C.copper, [
    disc("+z", 9, [0, 0], 3.3, "#6b3f2a"),
  ]),
  box([4, -0.6, 2.2], [1.8, 1.2, 1.1], C.copper),
  box([4.8, -0.6, 3.3], [1, 1.2, 2.4], C.copper),
  box([4, -0.6, 5.7], [1.8, 1.2, 1.1], C.copper),
]

export const multimeter = (): Model => [
  box([0, 0, 0], [9, 18, 3.4], C.gold, [
    rect("+z", 3.4, [1, 1.2], [7, 4.8], "#cfe9d6"),
    text("+z", 3.4, [4.5, 3.6], "12.04", 2.4, INK),
    disc("+z", 3.4, [4.5, 10.4], 2.9, C.slate),
    path(
      "+z",
      3.4,
      [
        [4.5, 10.4],
        [6.3, 8.6],
      ],
      { stroke: C.white, sw: 3 }
    ),
    text("+z", 3.4, [1.3, 8], "V", 1.2, INK),
    text("+z", 3.4, [7.8, 8], "Ω", 1.2, INK),
    disc("+z", 3.4, [2.6, 15.8], 0.8, C.night),
    disc("+z", 3.4, [6.4, 15.8], 0.8, C.red),
  ]),
]

export const coins = (count: number): Model =>
  Array.from({ length: count }, (_, i) =>
    cylinder(
      "z",
      i * 0.6,
      [(i % 2) * 0.25, 0],
      2.2,
      0.6,
      C.gold,
      i === count - 1
        ? [
            text(
              "+z",
              count * 0.6,
              [((count - 1) % 2) * 0.25, 0],
              "€",
              2.2,
              dark(C.gold, 0.5)
            ),
          ]
        : []
    )
  )

export const bars = (heights: number[], hot = 2): Model =>
  heights.map((h, i) =>
    box(
      [i * 4.6, 0, 0],
      [3.4, 3.4, h],
      i >= heights.length - hot ? C.copper : C.pcb
    )
  )

/** Antistatische Matte */
export const mat = (w: number, d: number): Model => [
  box([0, 0, -0.4], [w, d, 0.4], "#5fadc4", [
    ...Array.from({ length: Math.floor(w / 4) }, (_, i) =>
      path(
        "+z",
        0,
        [
          [2 + i * 4, 1],
          [2 + i * 4, d - 1],
        ],
        { stroke: "#a9dbe8", sw: 0.8 }
      )
    ),
    ...Array.from({ length: Math.floor(d / 4) }, (_, i) =>
      path(
        "+z",
        0,
        [
          [1, 2 + i * 4],
          [w - 1, 2 + i * 4],
        ],
        { stroke: "#a9dbe8", sw: 0.8 }
      )
    ),
  ]),
]

export { move, wire }

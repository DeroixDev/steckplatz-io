import {
  type Camera,
  fit,
  type Mark,
  type Model,
  move,
  rect,
  type Scene,
  stand,
  type V,
  type V2,
  wire,
} from "./engine"
import {
  bars,
  BOARD_AT,
  C,
  carton,
  CASE,
  coins,
  cooler,
  coolerBrackets,
  coolerFan,
  coolerTower,
  cpu,
  glassPanel,
  gpu,
  HOLES,
  keyboard,
  m2,
  m2Heatsink,
  mainboard,
  mat,
  monitor,
  mouse,
  mug,
  multimeter,
  panelPlug,
  paste,
  plug,
  psu,
  psuMounted,
  ram,
  RAM_X,
  screw,
  screwdriver,
  screwdriverUp,
  screwTray,
  SLOT_Y,
  SOCKET,
  socketFrame,
  syringe,
  T,
  tower,
} from "./parts"

const DAY = { floor: "#d5efec", grid: "#b4ddd9" }
const COOL = { floor: "#dcedf6", grid: "#bdd9e6" }
const WARM = { floor: "#ffecd6", grid: "#f3d3b0" }
const DUSK = { floor: "#fbe1d1", grid: "#efc4ad" }

const up = (model: Model, z: number) => move(model, [0, 0, z])

// ---------- Baugruppen
type Stage = { m2Cover?: boolean; fan?: boolean; card?: boolean }

/** Bestücktes Board ohne Gehäuse */
const assembled = ({ m2Cover = true, fan = true, card }: Stage = {}): Model => [
  ...mainboard({ m2Cover }),
  ...cpu(),
  ...socketFrame(),
  ...coolerBrackets(),
  ...coolerTower(),
  ...(fan ? coolerFan() : []),
  ...ram(1),
  ...ram(3),
  ...(card ? gpu() : []),
]

/** Fertiger PC, stehend, Glasseite nach vorn, Rückseite links */
const finished = (glass = true, at: V = [0, 0, 0]): Model =>
  stand(
    [
      ...tower({ openSlots: true }),
      ...psuMounted(),
      ...move(assembled({ card: true }), BOARD_AT),
      ...(glass ? glassPanel() : []),
    ],
    [at[0], at[1], at[2] + CASE.y + 1]
  )

// ---------- Bauanleitung: jede Szene mit eigener Kamera
const SIZE: [number, number] = [1200, 800]

const step = (
  camera: Camera,
  model: Model,
  marks: Mark[] = [],
  backdrop = DAY
): Scene => ({ camera, size: SIZE, model, marks, backdrop })

const dot = (label: number, at: V, dx = 0, dy = 0): Mark => ({
  t: "dot",
  at,
  label: String(label),
  dx,
  dy,
})
const arrow = (from: V, to: V): Mark => ({ t: "arrow", from, to })
const guide = (from: V, to: V): Mark => ({ t: "guide", from, to })

const [SX, SY] = SOCKET
const CPU_MID: V = [SX + 3.4, SY + 3.4, T]
const inCase = ([x, y, z]: V): V => [
  x + BOARD_AT[0],
  y + BOARD_AT[1],
  z + BOARD_AT[2],
]

const partsOverview = (): Scene => {
  const at = (model: Model, x: number, y: number) => move(model, [x, y, 0])
  return step(
    { yaw: 24, pitch: 42, target: [-8, 0, 12], width: 142 },
    [
      ...at(stand(tower(), [0, 0, CASE.y + 1]), -62, -34),
      ...at(psu(), -62, 12),
      ...at(mainboard({ m2Cover: false }), -10, -26),
      ...move(cooler(), [16, -22, -1.2]),
      ...move(gpu({ loose: true }), [-2, 2, 0.9]),
      ...move(ram(1, { loose: true }), [22, 8, -0.6]),
      ...move(ram(3, { loose: true }), [23.5, 8, -0.6]),
      ...move(cpu(), [-34, 14, -0.75]),
      ...move(m2(), [-36, 30, -0.7]),
      ...at(screwTray(), -14, 36),
      ...at(screwdriver(), 2, 40),
    ],
    [
      dot(1, [-40, -14, 30]),
      dot(2, [2, -22, 1], -30, -60),
      dot(3, [-23, 22, 0.5], 0, -62),
      dot(4, [28, -14, 16], 0, -70),
      dot(5, [41, 16, 4], 56, -40),
      dot(6, [-24, 45.6, 0], -70, 30),
      dot(7, [16, 22, 12], 0, -56),
      dot(8, [-54, 20, 8.6], -80, 0),
      dot(9, [12, 41, 2], 60, 40),
    ]
  )
}

export const BUILD_SCENES = {
  teile: partsOverview,

  "board-auf-karton": () =>
    step(
      { yaw: 38, pitch: 38, target: [14, 14, 4], width: 62 },
      [
        ...carton([31, 37, 7], "MAINBOARD"),
        ...move(mainboard({ socket: "closed", m2Cover: true }), [3.3, 3.2, 7]),
      ],
      [
        dot(1, [5, 12, 11], -80, -60),
        dot(2, [22, 14.7, 8.3], 70, -70),
        dot(3, [16, 36.9, 3], -60, 60),
      ]
    ),

  "sockel-oeffnen": () =>
    step(
      { yaw: 34, pitch: 38, target: [11.2, 8, 2.6], width: 21 },
      mainboard({ socket: "open" }),
      [
        arrow([SX + 8.6, SY + 5.4, 1.6], [SX + 8.6, SY + 2, 5]),
        dot(1, [SX + 7.25, SY + 0.6, 5.2], 66, -70),
        dot(2, [SX + 1.6, SY - 0.2, 6.2], -70, -40),
        dot(3, [SX + 2.4, SY + 3.6, 0.8], -90, 70),
      ],
      COOL
    ),

  "cpu-einsetzen": () =>
    step(
      { yaw: 18, pitch: 50, target: [10.6, 9.1, 2.6], width: 17 },
      [...mainboard({ socket: "open" }), ...up(cpu(), 4.6)],
      [
        guide([SX + 1, SY + 5.8, 5.4], [SX + 1, SY + 5.8, 0.8]),
        guide([SX + 5.8, SY + 5.8, 5.4], [SX + 5.8, SY + 5.8, 0.8]),
        arrow([SX + 3.4, SY + 7.3, 4.4], [SX + 3.4, SY + 7.3, 1.2]),
        dot(1, [SX + 1.18, SY + 5.62, 5.5], -120, -10),
        dot(2, [SX + 0.35, SY + 6.45, 0.7], -90, 40),
      ],
      COOL
    ),

  "sockel-schliessen": () =>
    step(
      { yaw: 62, pitch: 36, target: [11.4, 8.4, 1.2], width: 18 },
      [...mainboard({ socket: "closed" }), ...cpu(), ...socketFrame()],
      [
        arrow([SX + 8.6, SY + 3.6, 5], [SX + 8.2, SY + 6.6, 1.5]),
        dot(1, [SX + 7.5, SY + 6.95, 1], 80, 60),
        dot(2, [SX + 3.4, SY + 6.4, 1.25], -120, 30),
      ],
      COOL
    ),

  "ram-slots": () =>
    step(
      { yaw: 0, pitch: 90, target: [15.4, 8.4, 0], width: 23 },
      mainboard({ clips: "open" }),
      [
        dot(1, [RAM_X[1] + 0.35, 8, 1.3], -62, -60),
        dot(2, [RAM_X[3] + 0.35, 8, 1.3], 62, -60),
        dot(3, [RAM_X[0] + 0.35, 0.9, 1.5], -90, 0),
      ],
      COOL
    ),

  "ram-einbauen": () =>
    step(
      { yaw: 66, pitch: 26, target: [18.6, 8.4, 3.4], width: 25 },
      [
        ...mainboard({ clips: "open" }),
        ...ram(1),
        ...up(ram(3, { loose: true }), 4.4),
      ],
      [
        arrow([RAM_X[3] + 0.7, 3.2, 11.4], [RAM_X[3] + 0.7, 3.2, 9.2]),
        arrow([RAM_X[3] + 0.7, 13.2, 11.4], [RAM_X[3] + 0.7, 13.2, 9.2]),
        dot(1, [RAM_X[3] + 0.45, 8.1, 5.4], 110, 34),
        dot(2, [RAM_X[3] + 0.6, 15.4, 2], -50, 70),
      ],
      COOL
    ),

  "ssd-einbauen": () =>
    step(
      { yaw: 26, pitch: 36, target: [11, 15.4, 3], width: 21 },
      [
        ...mainboard({ m2Cover: false }),
        ...up(m2(), 2.6),
        ...up(m2Heatsink(), 6),
        ...move(screwdriverUp(), [15, 15.6, 9.6]),
      ],
      [
        guide([6.6, 16.8, 6.4], [6.6, 16.8, 0.9]),
        dot(1, [7.2, 16.6, 3.2], -90, 50),
        dot(2, [9.4, 17, 6.8], -110, -50),
        dot(3, [15, 15.8, 0.7], 100, 60),
      ],
      COOL
    ),

  "kuehler-halterung": () =>
    step(
      { yaw: 8, pitch: 68, target: [10.8, 8, 0], width: 21 },
      [...mainboard(), ...cpu(), ...socketFrame(), ...coolerBrackets()],
      [
        dot(1, [CPU_MID[0] - 4.1, CPU_MID[1] - 3.6, 1.6], -70, -60),
        dot(2, [CPU_MID[0] + 4.1, CPU_MID[1] + 3.6, 1.6], 70, 70),
        dot(3, [CPU_MID[0] + 4.1, CPU_MID[1], 2], 90, -50),
      ],
      COOL
    ),

  "kuehler-unterseite": () => {
    const base = coolerTower().map((solid) => solid)
    return step(
      { yaw: 40, pitch: -32, target: [CPU_MID[0], CPU_MID[1], 5.4], width: 24 },
      base,
      [
        dot(1, [CPU_MID[0], CPU_MID[1], 1.15], -120, 50),
        dot(2, [CPU_MID[0], CPU_MID[1] + 4.4, 3], 110, 40),
      ],
      WARM
    )
  },

  waermeleitpaste: () =>
    step(
      { yaw: 30, pitch: 38, target: [CPU_MID[0], CPU_MID[1], 3], width: 15 },
      [
        ...mainboard(),
        ...cpu(),
        ...socketFrame(),
        ...coolerBrackets(),
        ...paste(),
        ...move(syringe(), [CPU_MID[0], CPU_MID[1], 1.7]),
      ],
      [
        dot(1, [CPU_MID[0] + 0.4, CPU_MID[1] + 0.3, 1], 120, 90),
        dot(2, [CPU_MID[0] - 0.7, CPU_MID[1], 5], -110, 0),
      ],
      WARM
    ),

  "kuehler-aufsetzen": () =>
    step(
      { yaw: 48, pitch: 20, target: [11, 8.6, 9], width: 39 },
      [
        ...mainboard(),
        ...cpu(),
        ...socketFrame(),
        ...coolerBrackets(),
        ...paste(),
        ...ram(1),
        ...ram(3),
        ...up(coolerTower(), 6.5),
      ],
      [
        guide(
          [CPU_MID[0] - 4.1, CPU_MID[1], 8.2],
          [CPU_MID[0] - 4.1, CPU_MID[1], 2]
        ),
        guide(
          [CPU_MID[0] + 4.1, CPU_MID[1], 8.2],
          [CPU_MID[0] + 4.1, CPU_MID[1], 2]
        ),
        arrow(
          [CPU_MID[0] + 6.4, CPU_MID[1] + 6, 11],
          [CPU_MID[0] + 6.4, CPU_MID[1] + 6, 5]
        ),
        dot(1, [CPU_MID[0] + 4.1, CPU_MID[1], 8.8], 90, 50),
      ],
      WARM
    ),

  "kuehler-luefter": () =>
    step(
      { yaw: 142, pitch: 40, target: [11.6, 5, 5.4], width: 32 },
      [
        ...assembled(),
        wire(
          [
            [14.6, 2.6, 8],
            [15.6, 0.6, 6],
            [15.4, -0.6, 3],
            [14.1, 1, 1.4],
          ],
          C.night,
          0.35
        ),
        ...plug([13.4, 0.8], [1.3, 0.4], [4, 1], "-y", 0.95, C.white).slice(
          0,
          1
        ),
      ],
      [dot(1, [14, 1, 1.9], -80, 80), dot(2, [14.6, 2, 13], 100, -40)],
      WARM
    ),

  "gehaeuse-vorbereiten": () =>
    step(
      { yaw: 0, pitch: 90, target: [22.5, 23, 0], width: 76 },
      tower({ ioShield: false }),
      [
        ...HOLES.map(([x, y]): Mark => ({ t: "ring", at: inCase([x, y, 0]) })),
        dot(1, inCase([23.3, 16.6, 0]), 200, 60),
        dot(2, [0.2, 13.5, 8], -100, 0),
        dot(3, [28.5, 9, 3], 130, -50),
      ]
    ),

  "io-blende": () =>
    step(
      { yaw: 58, pitch: 34, target: [5, 15, 8], width: 46 },
      [...tower({ ioShield: false, clear: ["front", "bottom"] }), ...shield(8)],
      [
        arrow([7.2, 21.6, 6], [1.6, 21.6, 6]),
        dot(1, [8, 13, 8], 0, -90),
        dot(2, [0.5, 20.4, 6.6], -60, -110),
      ]
    ),

  "mainboard-einsetzen": () =>
    step(
      { yaw: 30, pitch: 44, target: [19, 20, 11], width: 82 },
      [
        ...tower({ clear: ["front", "bottom"] }),
        ...up(move(assembled(), BOARD_AT), 17),
      ],
      [
        ...(
          [
            [0.9, 29.6],
            [23.3, 29.6],
            [23.3, 0.9],
          ] as V2[]
        ).map(([x, y]) => guide(inCase([x, y, 17]), inCase([x, y, 0]))),
        arrow([30, 36, 22], [30, 36, 9]),
        dot(1, [1.6, 14, 22], -80, 10),
        dot(2, inCase([23.3, 29.6, 0]), 70, 60),
      ]
    ),

  "mainboard-verschrauben": () =>
    step(
      { yaw: 0, pitch: 90, target: [14.6, 18.6, 0], width: 50 },
      [
        ...tower(),
        ...move(
          [
            ...assembled(),
            ...HOLES.map(([x, y]) => screw("z", T, [x, y], 0.5, 0.25)),
          ],
          BOARD_AT
        ),
      ],
      [4, 0, 8, 2, 6, 1, 3, 5, 7].map((hole, i) =>
        dot(i + 1, inCase([HOLES[hole][0], HOLES[hole][1], 1]), 0, 0)
      )
    ),

  "netzteil-einbauen": () =>
    step(
      { yaw: 22, pitch: 40, target: [18, 34, 12], width: 74 },
      [
        ...tower({ clear: ["front", "bottom"] }),
        ...move(assembled(), BOARD_AT),
        ...up(psuMounted(), 17),
      ],
      [
        arrow([18.6, 45, 27], [18.6, 45, 14]),
        dot(1, [8, 45.2, 27], -90, 50),
        dot(2, [14, 36.6, 34], 80, -50),
      ],
      DAY
    ),

  "netzteil-verschrauben": () =>
    step(
      { yaw: -58, pitch: 24, target: [2, 33, 9], width: 50 },
      [
        ...tower(),
        ...psuMounted(),
        ...move(assembled(), BOARD_AT),
        ...psuRearPlate(),
        ...(
          [
            [37.2, 2.8],
            [44.5, 2.8],
            [37.2, 16.6],
            [44.5, 16.6],
          ] as V2[]
        ).map(([y, z]) => rearScrew(y, z)),
      ],
      [dot(1, [-0.5, 37.2, 16.6], -40, -80), dot(2, [-0.1, 39, 5], 20, 110)]
    ),

  "strom-mainboard": () =>
    step(
      { yaw: 58, pitch: 32, target: [22.6, 9, 3], width: 18 },
      [
        ...mainboard(),
        ...ram(1),
        ...ram(3),
        ...plug([22.6, 5.4], [1.2, 6.2], [2, 12], "+x", 4.6),
      ],
      [
        arrow([24.6, 12.6, 6.4], [24.6, 12.6, 2.6]),
        dot(1, [24.05, 8.5, 5.6], 100, -30),
        dot(2, [24.05, 8.5, 1.2], 90, 80),
      ],
      COOL
    ),

  "strom-cpu": () =>
    step(
      { yaw: 150, pitch: 40, target: [6.4, 2.4, 2.4], width: 19 },
      [
        ...mainboard(),
        ...cpu(),
        ...socketFrame(),
        ...plug([3.9, 0.5], [2, 1.1], [4, 2], "-y", 4.4),
      ],
      [
        arrow([3, 0.2, 7], [3, 0.2, 2.6]),
        dot(1, [4.9, 0.4, 1.4], -60, 120),
        dot(2, [4.9, 0.2, 5.2], -110, -30),
      ],
      COOL
    ),

  frontpanel: () => {
    const [x, y] = [18.6, 29.3]
    const z = T + 2
    return step(
      { yaw: 14, pitch: 42, target: [x + 0.9, y + 0.3, 2.5], width: 8.6 },
      [
        ...mainboard(),
        ...panelPlug([x + 0.08, y + 0.02], "", C.gold, z),
        ...panelPlug([x + 0.72, y + 0.02], "", C.leaf, z),
        ...panelPlug([x + 0.08, y + 0.38], "", C.red, z),
        ...panelPlug([x + 0.72, y + 0.38], "", C.sky, z),
      ],
      [
        arrow([x + 1.9, y + 0.7, 3.4], [x + 1.9, y + 0.7, 1.2]),
        dot(1, [x + 1, y + 0.1, z + 2.6], 130, -40),
        dot(2, [x + 1.2, y + 0.68, z + 0.7], 150, 10),
        dot(3, [x + 0.3, y + 0.68, z + 0.7], -150, 10),
        dot(4, [x + 0.3, y + 0.1, z + 2.6], -120, -40),
      ],
      COOL
    )
  },

  "grafikkarte-einbauen": () =>
    step(
      { yaw: 24, pitch: 54, target: [17, 23, 10], width: 62 },
      [
        ...tower({ clear: ["front", "bottom"], openSlots: true }),
        ...psuMounted(),
        ...move([...assembled(), ...up(gpu({ loose: true }), 15)], BOARD_AT),
      ],
      [
        guide(inCase([4.8, SLOT_Y, 15.6]), inCase([4.8, SLOT_Y, 1.2])),
        guide(inCase([13.4, SLOT_Y, 15.6]), inCase([13.4, SLOT_Y, 1.2])),
        arrow([35.6, 24, 24], [35.6, 24, 13]),
        dot(1, [0.6, 22, 10], -60, 70),
        dot(2, inCase([13.9, SLOT_Y, 1.5]), 110, 60),
      ]
    ),

  "grafikkarte-strom": () => {
    const top = T + 0.75 + 11.35
    return step(
      { yaw: 24, pitch: 42, target: [20.6, 20, top + 0.6], width: 17 },
      [
        ...mainboard(),
        ...gpu(),
        ...plug([20.4, SLOT_Y + 0.3], [2, 0.9], [6, 2], "+y", top + 2.6),
      ],
      [
        arrow([23.4, SLOT_Y + 1, top + 4.4], [23.4, SLOT_Y + 1, top + 0.8]),
        dot(1, [21.4, SLOT_Y + 1.2, top + 0.1], -130, 70),
        dot(2, [21.4, SLOT_Y + 1.4, top + 3.6], -130, -20),
      ],
      COOL
    )
  },

  kabelmanagement: () => {
    const model = [
      ...tower({ openBack: true }),
      ...psuMounted(),
      ...cablesBehind(),
    ]
    return step(
      { yaw: 205, pitch: 14, target: [21, 10, 22], width: 84 },
      stand(model, [0, 0, CASE.y + 1]),
      [
        dot(1, [28.5, 2, CASE.y - 10], -90, -40),
        dot(2, [14, 2, 20], 120, 30),
        dot(3, [16, 2, 5], -60, 70),
      ],
      WARM
    )
  },

  anschliessen: () =>
    step(
      { yaw: -62, pitch: 16, target: [4, 8, 23], width: 74 },
      [
        ...finished(),
        ...stand([...psuRearPlate(), ...gpuRearPlate()], [0, 0, CASE.y + 1]),
        wire(
          [
            [-0.3, 6.5, 25.6],
            [-14, 10, 23],
            [-20, 26, 8],
            [-34, 34, 0.4],
          ],
          C.leaf,
          0.9,
          5
        ),
        wire(
          [
            [-0.4, 5, 7.2],
            [-10, 4, 6],
            [-18, -4, 2],
            [-34, -12, 0.4],
          ],
          C.night,
          1,
          5
        ),
      ],
      [
        dot(1, [-0.3, 6.5, 25.6], -110, -30),
        dot(2, [-0.1, 4.6, 39.8], -110, -40),
        dot(3, [-0.4, 5, 7.2], 90, 60),
      ],
      WARM
    ),

  einschalten: () =>
    step(
      { yaw: 34, pitch: 20, target: [38, 14, 20], width: 142 },
      [
        ...finished(true, [-26, -4, 0]),
        ...move(monitor("bios"), [32, -6, 0]),
        ...move(keyboard(), [36, 30, 0]),
        ...move(mouse(), [78, 30, 0]),
        ...move(mug(), [98, 12, 0]),
      ],
      [
        dot(1, [14.6, 13, CASE.y + 1], 60, -60),
        dot(2, [50, -4, 36.5], 0, -110),
      ],
      DAY
    ),
} satisfies Record<string, () => Scene>

/** Lose I/O-Blende vor der Öffnung, `x` ist der Abstand zur Rückwand */
function shield(x: number): Model {
  const [whole] = tower({ ioShield: true }).filter(({ faces }) =>
    faces.some(({ decals }) => decals.length > 40)
  )
  const face = whole.faces.find(({ n }) => n[0] === -1)!
  const ports = face.decals
    .filter((d) => d.t !== "text")
    // Die große Grundfläche der Öffnung gehört nicht zur Blende
    .filter((d) => d.t !== "poly" || Math.abs(d.pts[1][1] - d.pts[0][1]) < 10)
    .filter((d) => {
      const [, y, z] =
        d.t === "poly" ? d.pts[0] : d.t === "disc" ? d.c : [0, 0, 99]
      return y > 5 && y < 21.6 && z < 7.9 && z > 3.6
    })
  return [
    {
      faces: [
        ...box5([x, 5.5, 3.6], [0.15, 16, 4.4]).map((f) =>
          f.n[0] === 1
            ? {
                ...f,
                decals: ports.map((d) => {
                  const p = ([, y, z]: V): V => [x + 0.15, y, z]
                  const n: V = [1, 0, 0]
                  if (d.t === "poly")
                    return { ...d, n, pts: d.pts.map(p), fill: C.deep }
                  if (d.t === "disc")
                    return { ...d, n, c: p(d.c), fill: C.deep }
                  return d
                }),
              }
            : f
        ),
      ],
    },
  ]
}

function box5([x, y, z]: V, [w, d, h]: V) {
  const [X, Y, Z] = [x + w, y + d, z + h]
  const face = (n: V, pts: V[]) => ({ n, pts, fill: C.steel, decals: [] })
  return [
    face(
      [1, 0, 0],
      [
        [X, y, z],
        [X, Y, z],
        [X, Y, Z],
        [X, y, Z],
      ]
    ),
    face(
      [-1, 0, 0],
      [
        [x, y, z],
        [x, Y, z],
        [x, Y, Z],
        [x, y, Z],
      ]
    ),
    face(
      [0, 1, 0],
      [
        [x, Y, z],
        [X, Y, z],
        [X, Y, Z],
        [x, Y, Z],
      ]
    ),
    face(
      [0, -1, 0],
      [
        [x, y, z],
        [X, y, z],
        [X, y, Z],
        [x, y, Z],
      ]
    ),
    face(
      [0, 0, 1],
      [
        [x, y, Z],
        [X, y, Z],
        [X, Y, Z],
        [x, Y, Z],
      ]
    ),
  ]
}

function rearScrew(y: number, z: number) {
  const solid = screw("x", -0.4, [y, z], 0.45, 0.3)
  return {
    ...solid,
    faces: solid.faces.map((f) => (f.n[0] === -1 ? { ...f, fill: C.gold } : f)),
  }
}

/** Netzteilrückseite, die durch die Gehäuseöffnung sichtbar ist */
function psuRearPlate(): Model {
  const [solid] = psuMounted()
  const rear = solid.faces.find(({ n }) => n[0] === -1)!
  const shiftX = ([, y, z]: V): V => [-0.06, y, z]
  return [
    {
      faces: [
        {
          ...rear,
          pts: rear.pts.map(shiftX),
          decals: rear.decals.map((d) =>
            d.t === "poly"
              ? { ...d, pts: d.pts.map(shiftX) }
              : d.t === "disc"
                ? { ...d, c: shiftX(d.c) }
                : { ...d, at: shiftX(d.at) }
          ),
        },
      ],
      layer: 0,
    },
  ]
}

/** Slotblech der Grafikkarte mit Monitoranschlüssen, außen an der Rückwand */
function gpuRearPlate(): Model {
  const y = BOARD_AT[1] + SLOT_Y - 0.7
  const [plate] = [
    box5([-0.1, y, 3.6], [0.04, 3.8, 11.6]).map((face) =>
      face.n[0] === -1
        ? {
            ...face,
            decals: [
              ...[0, 1, 2].map((i) =>
                rect("-x", -0.1, [y + 0.4, 5.6 + i * 2.2], [0.9, 1.7], C.deep, {
                  sw: 0.8,
                })
              ),
              rect("-x", -0.1, [y + 0.4, 12.2], [0.8, 1.6], C.night, {
                sw: 0.8,
              }),
              ...[0, 1, 2, 3, 4].map((i) =>
                rect("-x", -0.1, [y + 2.2, 5.4 + i * 1.8], [1.2, 1], C.slate, {
                  sw: 0.8,
                })
              ),
            ],
          }
        : face
    ),
  ]
  return [{ faces: plate }]
}

function cablesBehind(): Model {
  const z = 1
  const run = (pts: V2[], color: string, width: number) =>
    wire(
      pts.map(([x, y]): V => [x, y, z]),
      color,
      width,
      0
    )
  return [
    run(
      [
        [16, 38],
        [24, 33],
        [28.5, 28],
        [28.5, 11],
      ],
      C.night,
      2
    ),
    run(
      [
        [12, 38],
        [8, 30],
        [3, 18],
        [5, 1.8],
      ],
      C.slate,
      1.2
    ),
    run(
      [
        [18, 40],
        [26, 36],
        [30.5, 30],
        [28.5, 22],
      ],
      C.copper,
      1.2
    ),
    run(
      [
        [40, 2],
        [34, 12],
        [31, 28],
        [18, 34],
      ],
      C.sky,
      0.6
    ),
    run(
      [
        [40, 3],
        [35, 14],
        [32, 30],
        [20, 34],
      ],
      C.gold,
      0.5
    ),
    ...[14, 20, 26].map((y): Model[number] => ({
      ...cableTie([27.2, y, z]),
    })),
  ]
}

function cableTie([x, y, z]: V) {
  const solid = { faces: box5([x, y, z - 1.2], [4.4, 0.6, 0.1]), layer: 1 }
  return {
    ...solid,
    faces: [
      {
        n: [0, 0, -1] as V,
        pts: [
          [x, y, 0],
          [x + 4.4, y, 0],
          [x + 4.4, y + 0.6, 0],
          [x, y + 0.6, 0],
        ] as V[],
        fill: C.white,
        raw: true,
        decals: [],
      },
    ],
  }
}

// ---------- Breite Szenen für Kopfbereiche
const HERO: [number, number] = [1600, 700]
const hero = (camera: Camera, model: Model, backdrop = DAY): Scene => ({
  camera,
  size: HERO,
  model,
  backdrop,
})
const iso = { yaw: 40, pitch: 33 }

const heroScenes = {
  home: () =>
    hero({ ...iso, target: [8, 2, 22], width: 212 }, [
      ...move(finished(), [34, -46, 0]),
      ...move(monitor("bios"), [-38, -50, 0]),
      ...move(keyboard(), [-28, -14, 0]),
      ...move(mouse(), [14, -14, 0]),
      ...move(mat(50, 42), [-30, 8, 0.4]),
      ...move(assembled({ card: true }), [-19, 13, 0.4]),
      ...move(screwdriver(), [-62, 26, 0]),
      ...move(screwTray(), [-50, 36, 0]),
      ...move(mug(), [-54, 4, 0]),
      ...move(carton([30, 24, 12], "GRAFIKKARTE"), [-104, 14, 0]),
      ...move(carton([22, 18, 14], "NETZTEIL", C.peach), [-100, 17, 12]),
      ...move(psu(), [44, 18, 0]),
      ...move(multimeter(), [34, 46, 0]),
      ...move(cooler(), [66, -8, -1.2]),
      ...move(carton([26, 24, 14], "RAM + SSD", C.peach), [100, -40, 0]),
      ...move(carton([18, 16, 10], "CPU"), [104, -36, 14]),
    ]),
  grundlagen: () =>
    hero(
      { yaw: 34, pitch: 36, target: [4, 2, 16], width: 158 },
      [
        ...move(mainboard({ m2Cover: false }), [0, 0, 0.4]),
        ...move(mat(46, 42), [-12, -5, 0.4]),
        ...move(up(cpu(), 9), [0, 0, 0.4]),
        ...move(up(ram(1, { loose: true }), 8), [0, 0, 0.4]),
        ...move(up(ram(3, { loose: true }), 8), [0, 0, 0.4]),
        ...move(up(m2(), 5), [0, 0, 0.4]),
        ...move(up(cooler(), 17), [0, 0, 0.4]),
        ...move(stand(tower(), [0, 0, CASE.y + 1]), [34, -56, 0]),
        ...move(gpu({ loose: true }), [36, 0, 0.9]),
        ...move(psu(), [-40, -18, 0]),
        ...move(screwdriver(C.sky), [-30, 22, 0]),
      ],
      COOL
    ),
  kaufen: () =>
    hero(
      { ...iso, target: [-10, 4, 19], width: 182 },
      [
        ...move(monitor("chart"), [-30, -44, 0]),
        ...move(keyboard(), [-20, -10, 0]),
        ...move(bars([6, 8, 11, 14, 20, 28]), [4, 24, 0]),
        ...move(gpu({ loose: true }), [-24, 22, 0.9]),
        ...move(carton([30, 24, 14], "GRAFIKKARTE"), [36, -46, 0]),
        ...move(carton([22, 18, 12], "CPU", C.peach), [40, -43, 14]),
        ...move(carton([26, 22, 18], "NETZTEIL"), [74, -30, 0]),
        ...move(carton([26, 24, 12], "MAINBOARD", C.peach), [-74, 2, 0]),
        ...move(coins(11), [-44, 34, 0]),
        ...move(coins(7), [-37, 38, 0]),
        ...move(coins(4), [-46, 42, 0]),
        ...move(coins(9), [50, 8, 0]),
        ...move(coins(5), [57, 10, 0]),
        ...move(ram(1, { loose: true }), [34, 22, -0.9]),
        ...move(ram(3, { loose: true }), [36, 22, -0.9]),
      ],
      WARM
    ),
  bauen: () =>
    hero({ yaw: 32, pitch: 42, target: [-2, 14, 14], width: 160 }, [
      ...tower({ clear: ["front", "bottom"] }),
      ...up(move(assembled(), BOARD_AT), 16),
      ...move(psu(), [60, 10, 0]),
      ...move(gpu({ loose: true }), [52, 24, 0.9]),
      ...move(screwdriver(), [-30, 30, 0]),
      ...move(screwdriver(C.leaf), [-32, 35, 0]),
      ...move(screwTray(), [-24, 12, 0]),
      ...move(mug(), [-20, 46, 0]),
      ...move(carton([30, 24, 10], "MAINBOARD"), [-44, -30, 0]),
      ...move(carton([24, 20, 14], "KÜHLER", C.peach), [56, -34, 0]),
    ]),
  fehler: () =>
    hero(
      { ...iso, target: [-6, 4, 18], width: 184 },
      [
        ...move(monitor("error"), [-36, -42, 0]),
        ...move(keyboard(), [-26, -8, 0]),
        ...move(mouse(), [16, -8, 0]),
        ...move(finished(false), [38, -42, 0]),
        ...move(mat(44, 40), [-30, 14, 0.4]),
        ...move(
          [
            ...mainboard({ m2Cover: false }),
            ...cpu(),
            ...socketFrame(),
            ...ram(1),
          ],
          [-20, 18, 0.4]
        ),
        ...move(multimeter(), [32, 22, 0]),
        wire(
          [
            [34.6, 38, 3.6],
            [30, 48, 1],
            [18, 44, 2],
            [3.4, 27, 2],
          ],
          C.night,
          0.7
        ),
        wire(
          [
            [38.4, 38, 3.6],
            [34, 54, 1],
            [18, 50, 2],
            [3.8, 29.5, 2],
          ],
          C.red,
          0.7
        ),
        ...move(ram(3, { loose: true }), [-72, 10, -0.9]),
        ...move(screwdriver(), [-58, 12, 0]),
        ...move(mug(), [60, 30, 0]),
      ],
      DUSK
    ),
  news: () =>
    hero(
      { ...iso, target: [-14, -2, 19], width: 178 },
      [
        ...move(monitor("news"), [-52, -30, 0]),
        ...move(monitor("chart"), [14, -50, 0]),
        ...move(keyboard(), [-34, 4, 0]),
        ...move(mouse(), [8, 4, 0]),
        ...move(mug(), [-52, 18, 0]),
        ...move(gpu({ loose: true }), [14, 8, 0.9]),
        ...move(bars([5, 6, 8, 10, 14, 19, 24], 3), [-18, 36, 0]),
        ...move(cooler(), [52, -20, -1.2]),
        ...move(ram(1, { loose: true }), [42, 26, -0.9]),
        ...move(ram(3, { loose: true }), [44, 26, -0.9]),
        ...move(coins(8), [-34, 44, 0]),
      ],
      COOL
    ),
}

// ---------- Freigestellte Einzelbilder
const spot = (
  model: Model,
  view: Pick<Camera, "yaw" | "pitch"> = { yaw: 38, pitch: 32 },
  pad?: number
): Scene => ({ ...fit(model, view, pad), model })

const spotScenes = {
  cpu: () => spot(cpu(), { yaw: 30, pitch: 45 }),
  "cpu-unterseite": () => spot(cpu(), { yaw: 30, pitch: -45 }),
  gpu: () => spot(gpu({ loose: true }), { yaw: 30, pitch: 28 }),
  "gpu-rueckseite": () => spot(gpu({ loose: true }), { yaw: -140, pitch: 26 }),
  ram: () =>
    spot(
      [
        ...ram(1, { loose: true }),
        ...move(ram(3, { color: C.slate, loose: true }), [3, 0, 0]),
      ],
      { yaw: 58, pitch: 30 }
    ),
  mainboard: () => spot(mainboard(), { yaw: 36, pitch: 42 }),
  "mainboard-oben": () =>
    spot(mainboard({ m2Cover: false }), { yaw: 0, pitch: 90 }),
  ssd: () =>
    spot([...m2(), ...move(m2(), [1.5, 4.6, 0])], { yaw: 34, pitch: 40 }),
  netzteil: () => spot(psu(), { yaw: 38, pitch: 34 }),
  "netzteil-rueckseite": () => spot(psu(), { yaw: -46, pitch: 30 }),
  gehaeuse: () => spot(finished(), { yaw: 38, pitch: 22 }),
  "gehaeuse-leer": () =>
    spot(stand(tower(), [0, 0, CASE.y + 1]), { yaw: 34, pitch: 24 }),
  "gehaeuse-rueckseite": () =>
    spot(
      [
        ...finished(),
        ...stand([...psuRearPlate(), ...gpuRearPlate()], [0, 0, CASE.y + 1]),
      ],
      { yaw: -52, pitch: 20 }
    ),
  kuehler: () => spot(cooler(), { yaw: 50, pitch: 28 }),
  board: () => spot(assembled({ card: true }), { yaw: 36, pitch: 36 }),
  monitor: () => spot(monitor("game"), { yaw: 32, pitch: 20 }),
  bios: () => spot(monitor("bios"), { yaw: 32, pitch: 20 }),
  bluescreen: () => spot(monitor("error"), { yaw: 32, pitch: 20 }),
  chart: () => spot(monitor("chart"), { yaw: 32, pitch: 20 }),
  werkzeug: () =>
    spot(
      [
        ...multimeter(),
        ...move(screwdriver(), [13, 4, 0]),
        ...move(screwdriver(C.leaf), [13, 9, 0]),
        ...move(screwTray(), [13, 14, 0]),
      ],
      { yaw: 34, pitch: 44 }
    ),
  pakete: () =>
    spot([
      ...carton([32, 26, 12], "MAINBOARD"),
      ...move(carton([22, 18, 12], "CPU", C.peach), [4, 3, 12]),
      ...move(coins(8), [40, 20, 0]),
    ]),
  preise: () =>
    spot([...bars([5, 7, 9, 12, 17, 24]), ...move(coins(6), [8, 10, 0])], {
      yaw: 20,
      pitch: 24,
    }),
  peripherie: () =>
    spot([...keyboard(), ...move(mouse(), [42, 1, 0])], { yaw: 30, pitch: 42 }),
}

export const SCENES = {
  ...heroScenes,
  ...spotScenes,
  ...(Object.fromEntries(
    Object.entries(BUILD_SCENES).map(([name, scene]) => [`bau-${name}`, scene])
  ) as Record<`bau-${keyof typeof BUILD_SCENES}`, () => Scene>),
}

export type SceneName = keyof typeof SCENES
export type BuildSceneName = keyof typeof BUILD_SCENES

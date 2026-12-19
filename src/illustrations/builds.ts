/** Bestückte Baugruppen aus den Einzelteilen */
import { type Model, move, rect, stand, turnMarks, type V } from "./engine"
import {
  BOARD_AT,
  C,
  CASE,
  coolerBrackets,
  coolerFan,
  coolerTower,
  cpu,
  glassPanel,
  gpu,
  mainboard,
  psuMounted,
  ram,
  SLOT_Y,
  socketFrame,
  tower,
} from "./parts"

// ---------- Baugruppen
export type Stage = { m2Cover?: boolean; fan?: boolean; card?: boolean }

/** Bestücktes Board ohne Gehäuse */
export const assembled = ({
  m2Cover = true,
  fan = true,
  card,
}: Stage = {}): Model => [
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
export const finished = (glass = true, at: V = [0, 0, 0]): Model =>
  stand(
    [
      ...tower({ openSlots: true }),
      ...turnMarks(psuMounted()),
      ...move([...assembled(), ...turnMarks(gpu())], BOARD_AT),
      ...(glass ? glassPanel() : []),
    ],
    [at[0], at[1], at[2] + CASE.y + 1]
  )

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

/** Netzteilrückseite, die durch die Gehäuseöffnung sichtbar ist */
export function psuRearPlate(): Model {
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
export function gpuRearPlate(): Model {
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

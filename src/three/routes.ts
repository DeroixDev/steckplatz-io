import type { Stop } from "./cable"
import type { CardPlug } from "./cards"
import { type CaseSpec, MOUNT, mountOf } from "./case"
import { type CableId, type Plan, PLANS } from "./parts"

type P3 = [number, number, number]

/** Die Kabelwege der Anleitung gelten für dieses Gehäuse und diese Karte */
const BASE = { height: 46, pass: 25.9, card: [17.3, -18.95, 14.6] as P3 }
/** Board-Maße der Karte: Slotmitte und Abstand der Platine vom Board */
const CARD_AT: P3 = [-0.1, -18, 1.1]

/** Passt die Kabelwege an Gehäuse, Boardbreite und Karte an */
export const routesFor = (
  spec: CaseSpec,
  plug: CardPlug,
  /** Senkrecht stehende Karte: Slotblech, Unterkante und Platine, vom Board aus */
  upright?: { x: number; y: number; z: number }
): Record<CableId, Plan> => {
  const wide = spec.pass - BASE.pass
  const drop = BASE.height - spec.size.y
  const split = spec.behind > 8
  /** Tiefe des Netzteils, gemessen vom Board */
  const deep = MOUNT[2] - mountOf(spec)[2]
  const rear = (id: CableId, shift: number): Stop[] => {
    const stops = PLANS[id].rear
    const hole = stops[stops.length - 1]
    const last = hole.at
    if (split)
      // Das Netzteil sitzt dahinter: kurzer Weg direkt zur Durchführung
      return [9, 6, 3, 0].map((k) => ({
        ...hole,
        at: [last[0] + shift, last[1] - k * 0.5, last[2] - k * 0.35],
      }))
    // Was in der Netzteilkammer liegt, rückt mit ihr, der Rest bleibt am Board
    return stops.map((stop, i) => {
      const low = stop.at[1] < -28.5
      return {
        ...stop,
        at: [
          stop.at[0] + (i > 2 ? shift : 0),
          stop.at[1] + (low ? drop : 0) - (wide > 4 && i === 3 ? 1.1 : 0),
          stop.at[2] + (low && stop.at[2] > 0 ? deep : 0),
        ],
      }
    })
  }
  const move = (stops: Stop[], shift: number): Stop[] =>
    stops.map((stop) => ({
      ...stop,
      at: [stop.at[0] + shift, stop.at[1], stop.at[2]],
    }))

  // Karte: Anfang an der Durchführung, Ende an der Buchse, dazwischen gestreckt
  const goal: P3 = [
    CARD_AT[0] + plug.x,
    CARD_AT[1] - plug.z,
    CARD_AT[2] + plug.y + 0.9,
  ]
  const { front } = PLANS.gpu
  const start = front[0].at
  const wideEnd = plug.cols === 8 ? 1.15 : 1
  // Senkrecht kommt das Kabel von oben an die Buchse auf der Oberkante
  const top: Stop[] | null = upright
    ? (() => {
        const end: P3 = [
          upright.x + plug.x,
          upright.y + plug.y + 0.9,
          upright.z + plug.z,
        ]
        const from = front[0]
        return [
          { ...from, at: [from.at[0] + wide, from.at[1], from.at[2]] },
          { at: [26.3 + wide, -13.7, 4], side: [0, 1, 0], wide: 0.85 },
          {
            at: [end[0] + 4.5, end[1] + 4.5, (end[2] + 4) / 2 + 2],
            side: [-0.5, 0.85, 0],
            wide: 0.9,
          },
          {
            at: [end[0] + 1.2, end[1] + 2.6, end[2]],
            side: [-1, 0.1, 0],
            wide: wideEnd,
          },
          {
            at: [end[0] + 0.1, end[1] + 1.2, end[2]],
            side: [-1, 0, 0],
            wide: wideEnd,
          },
          { at: end, side: [-1, 0, 0], wide: wideEnd },
        ]
      })()
    : null
  const gpu: Stop[] =
    top ??
    front.map((stop, i) => {
      const part = (axis: 0 | 1 | 2) =>
        (stop.at[axis] - start[axis]) / (BASE.card[axis] - start[axis])
      const from: P3 = [start[0] + wide, start[1], start[2]]
      const at = ([0, 1, 2] as const).map(
        (axis) => from[axis] + part(axis) * (goal[axis] - from[axis])
      ) as P3
      const end = i === front.length - 1
      return {
        ...stop,
        at,
        wide:
          end || i === front.length - 2 ? (plug.cols === 8 ? 1.15 : 1) : 0.85,
      }
    })
  const pins = plug.cols
  return {
    atx: {
      ...PLANS.atx,
      rear: rear("atx", wide),
      front: move(PLANS.atx.front, wide),
      hidden: split,
    },
    eps: { ...PLANS.eps, rear: rear("eps", 0), hidden: split },
    gpu: {
      ...PLANS.gpu,
      cols: pins,
      rear: rear("gpu", wide),
      front: gpu,
      plug: [pins === 6 ? 2.3 : pins === 4 ? 1.95 : 3.85, 1.2, 1.2],
      hidden: split,
      text:
        pins === 6 ? undefined : pins === 4 ? "PCIe 8-PIN" : "PCIe 2x 8-PIN",
    },
  }
}

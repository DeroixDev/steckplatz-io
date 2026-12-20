import type { Stop } from "./cable"
import type { CardPlug } from "./cards"
import { type CaseSpec, MOUNT, mountOf } from "./case"
import { type CableId, type Plan, PLANS } from "./parts"

type P3 = [number, number, number]

/** Die Kabelwege der Anleitung gelten für dieses Gehäuse und diese Karte */
const BASE = { height: 46, pass: 25.9 }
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
  const from: Stop = {
    ...front[0],
    at: [start[0] + wide, start[1], start[2]],
  }
  // Raus aus der Durchführung Richtung Scheibe, quer zur Buchse und
  // zuletzt gerade hinein. Die Ecken rundet `bundle` mit festem Radius ab.
  // Ein flaches Bündel biegt sauber nur über seine flache Seite. Deshalb
  // dreht es sich auf jeder Geraden so, dass die nächste Ecke flach liegt,
  // und an der Buchse liegen die Adern quer zur Steckrichtung.
  const gpu: Stop[] = upright
    ? (() => {
        const end: P3 = [
          upright.x + plug.x,
          upright.y + plug.y + 0.9,
          upright.z + plug.z,
        ]
        const above = end[1] + 4
        const back = end[2] - 3.5
        return [
          from,
          { at: [from.at[0], from.at[1], back], side: [1, 0, 0], wide: 0.9 },
          { at: [from.at[0], above, back], side: [0, 0, 1], wide: 0.9 },
          { at: [end[0], above, back], side: [0, 1, 0], wide: wideEnd },
          { at: [end[0], above, end[2]], side: [-1, 0, 0], wide: wideEnd },
          { at: end, side: [-1, 0, 0], wide: wideEnd },
        ]
      })()
    : (() => {
        const out = goal[2] + 2.8
        return [
          from,
          { at: [from.at[0], from.at[1], out], side: [0, 1, 0], wide: 0.9 },
          { at: [goal[0], from.at[1], out], side: [0, 0, 1], wide: 0.95 },
          { at: [goal[0], goal[1], out], side: [-1, 0, 0], wide: wideEnd },
          { at: goal, side: [-1, 0, 0], wide: wideEnd },
        ]
      })()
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
      entry: upright ? [0, 1, 0] : [0, 0, 1],
      hidden: split,
      text:
        pins === 6 ? undefined : pins === 4 ? "PCIe 8-PIN" : "PCIe 2x 8-PIN",
    },
  }
}

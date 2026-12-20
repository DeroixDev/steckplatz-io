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
  // Bei einer senkrechten Karte kommt das Kabel aus einer tieferen
  // Durchführung neben der Karte, sonst müsste es erst weit nach oben
  const plugTop = upright ? upright.y + plug.y + 0.9 : 0
  const lower = upright
    ? Math.min(0, Math.max(plugTop + 3 - start[1], -5.6))
    : 0
  const from: Stop = {
    ...front[0],
    at: [start[0] + wide, start[1] + lower, start[2]],
  }
  // Aus der Buchse ein Stück gerade heraus, dann in einem weiten Bogen zur
  // Durchführung, so wie ein Kabel von selbst fällt. Der Bogen ist eine
  // kubische Kurve: an beiden Enden zeigt sie in die Richtung, in der das
  // Kabel Buchse und Durchführung verlässt.
  const sweep = (
    end: P3,
    entry: P3,
    lead: number,
    /** Wie weit der Bogen an der Durchführung ausholt, Anteil am Abstand */
    reach: number,
    /** Wie weit er an der Buchse noch in Steckrichtung weiterläuft, in cm */
    rise: number
  ): Stop[] => {
    const h = from.at
    const q: P3 = [
      end[0] + entry[0] * lead,
      end[1] + entry[1] * lead,
      end[2] + entry[2] * lead,
    ]
    const gap = Math.hypot(q[0] - h[0], q[1] - h[1], q[2] - h[2])
    const pull = gap * reach
    const sag = Math.min(2.2, gap * 0.1)
    const c1: P3 = [h[0], h[1], h[2] + pull]
    const c2: P3 = [
      q[0] + entry[0] * rise,
      q[1] + entry[1] * rise,
      q[2] + entry[2] * rise,
    ]
    const count = 14
    const stops: Stop[] = []
    for (let i = 0; i <= count; i++) {
      const t = i / count
      const [a, b, c, d] = [
        (1 - t) ** 3,
        3 * (1 - t) ** 2 * t,
        3 * (1 - t) * t * t,
        t ** 3,
      ]
      const at = [0, 1, 2].map(
        (k) => a * h[k] + b * c1[k] + c * c2[k] + d * q[k]
      ) as P3
      // Ein freies Kabel hängt in der Mitte etwas durch
      at[1] -= sag * Math.sin(Math.PI * t) * (1 - t)
      // Die Adern drehen sich auf dem Weg langsam von der Lage in der
      // Durchführung in die Lage an der Buchse
      const k = t * t * (3 - 2 * t)
      stops.push({
        at,
        side: [-k, 1 - k, 0],
        wide: 0.85 + (wideEnd - 0.85) * k,
      })
    }
    return [
      { ...from, at: h },
      ...stops.slice(1),
      { at: end, side: [-1, 0, 0], wide: wideEnd },
    ]
  }
  const gpu: Stop[] = upright
    ? sweep(
        [upright.x + plug.x, plugTop, upright.z + plug.z],
        [0, 1, 0],
        2.6,
        0.4,
        // Über einer senkrechten Karte hängt das Kabel gleich wieder durch
        2.4
      )
    : sweep(goal, [0, 0, 1], 2.6, 0.42, 5)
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
      // Das obere Ende hinter dem Träger rückt mit der Durchführung nach unten
      rear: rear("gpu", wide).map((stop) =>
        stop.at[1] > -16.5
          ? { ...stop, at: [stop.at[0], stop.at[1] + lower, stop.at[2]] }
          : stop
      ),
      front: gpu,
      plug: [pins === 6 ? 2.3 : pins === 4 ? 1.95 : 3.85, 1.2, 1.2],
      entry: upright ? [0, 1, 0] : [0, 0, 1],
      hidden: split,
      text:
        pins === 6 ? undefined : pins === 4 ? "PCIe 8-PIN" : "PCIe 2x 8-PIN",
    },
  }
}

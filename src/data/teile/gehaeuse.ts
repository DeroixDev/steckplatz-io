import type { Belegt } from "./stand"

/**
 * Gehäuse mit den Grenzen laut Hersteller, alles in mm. Außenmaße stehen nur
 * dort, wo der Hersteller sie nennt: Länge (Tiefe) x Breite x Höhe.
 */
export type Brett = "eatx" | "atx" | "matx" | "itx"

export type Gehaeuse = Belegt & {
  id: string
  name: string
  brand: string
  /** Größtes Board zuerst */
  boards: Brett[]
  gpuMax: number
  /** Einschränkung, etwa mit Radiator vorn */
  gpuHinweis?: string
  coolerMax: number
  psuMax?: number
  radiator?: { vorn?: number; oben?: number; seite?: number; unten?: number }
  /** Zwei Kammern: Netzteil hinter dem Mainboard-Träger */
  zweiKammern?: boolean
  size?: { l: number; w: number; h: number }
}

export const GEHAEUSE: Gehaeuse[] = [
  {
    id: "fractal-north",
    name: "North",
    brand: "Fractal Design",
    boards: ["atx", "matx", "itx"],
    gpuMax: 355,
    gpuHinweis: "300 mm mit 360er Radiator vorn",
    coolerMax: 170,
    psuMax: 255,
    radiator: { vorn: 360, oben: 240 },
    size: { l: 447, w: 215, h: 469 },
    src: "https://assets.fractal-design.com/files/uxzbxy2o/production/23a01a08f4b1cecd7b3efda20f85d8dcee09d891.pdf",
  },
  {
    id: "fractal-pop-air",
    name: "Pop Air",
    brand: "Fractal Design",
    boards: ["atx", "matx", "itx"],
    gpuMax: 405,
    coolerMax: 170,
    psuMax: 170,
    src: "https://fractal-design.com/products/cases/pop/pop-air/rgb-orange-core",
  },
  {
    id: "fractal-torrent",
    name: "Torrent",
    brand: "Fractal Design",
    boards: ["eatx", "atx", "matx", "itx"],
    gpuMax: 461,
    gpuHinweis: "423 mm mit Frontlüfter",
    coolerMax: 188,
    psuMax: 230,
    radiator: { vorn: 420, unten: 420 },
    size: { l: 544, w: 242, h: 530 },
    src: "https://www.fractal-design.com/products/cases/torrent/torrent/black-tg-light-tint/",
  },
  {
    id: "lianli-o11-evo",
    name: "O11 Dynamic EVO",
    brand: "Lian Li",
    boards: ["eatx", "atx", "matx", "itx"],
    gpuMax: 426,
    coolerMax: 167,
    radiator: { oben: 360, seite: 360, unten: 360 },
    zweiKammern: true,
    size: { l: 465, w: 285, h: 459 },
    src: "https://lian-li.com/product/o11-dynamic-evo/",
  },
  {
    id: "lianli-lancool-217",
    name: "Lancool 217",
    brand: "Lian Li",
    boards: ["eatx", "atx", "matx", "itx"],
    gpuMax: 380,
    coolerMax: 180,
    psuMax: 220,
    src: "https://lian-li.com/product/lancool-217/",
  },
  {
    id: "lianli-a3-matx",
    name: "A3-mATX",
    brand: "Lian Li",
    boards: ["matx", "itx"],
    gpuMax: 415,
    coolerMax: 165,
    radiator: { oben: 360 },
    src: "https://lian-li.com/product/a3-matx/",
  },
]

export const caseLabel = (item: Gehaeuse) => `${item.brand} ${item.name}`

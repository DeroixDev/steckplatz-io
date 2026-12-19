/** Alle Illustrationen: Köpfe der Bereiche, Banner und Einzelbilder */
import { BANNERS, HEROES } from "./banners"
import { assembled, finished, gpuRearPlate, psuRearPlate } from "./builds"
import { type Camera, fit, type Model, move, type Scene, stand } from "./engine"
import {
  bars,
  C,
  CASE,
  coins,
  cooler,
  cpu,
  gpu,
  keyboard,
  m2,
  mainboard,
  mouse,
  multimeter,
  psu,
  ram,
  screwdriver,
  screwTray,
  tower,
} from "./parts"
import { carton, monitor } from "./props"
import { S } from "./screens"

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
  monitor: () => spot(monitor(S.spiel), { yaw: 32, pitch: 20 }),
  bios: () => spot(monitor(S.biosHaupt), { yaw: 32, pitch: 20 }),
  bluescreen: () => spot(monitor(S.absturz), { yaw: 32, pitch: 20 }),
  chart: () => spot(monitor(S.prognose), { yaw: 32, pitch: 20 }),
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
      ...carton("board", "MAINBOARD", [32, 26, 12]),
      ...move(carton("cpu", "PROZESSOR", [22, 18, 12], C.peach), [4, 3, 12]),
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

export const SCENES = { ...HEROES, ...spotScenes, ...BANNERS }

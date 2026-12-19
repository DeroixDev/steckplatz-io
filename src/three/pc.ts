import * as THREE from "three"

import { cpu, mainboard, ram, RAM_X, SLOT_Y, SOCKET, ssd } from "./board"
import {
  applyTheme,
  createMaterials,
  type Rotor,
  type Theme,
  tileable,
} from "./kit"
import { cables, CASE, cooler, gpu, psu, tower } from "./parts"

export type PartId =
  | "gehaeuse"
  | "mainboard"
  | "cpu"
  | "kuehler"
  | "ram"
  | "ssd"
  | "grafikkarte"
  | "netzteil"

type Part = {
  group: THREE.Group
  home: THREE.Vector3
  /** Weg beim Auseinanderziehen */
  away: THREE.Vector3
}

const [HX, HY, HZ] = [CASE.x / 2, CASE.y / 2, CASE.z / 2]
/** Board-Ursprung im Gehäuse */
const at = (x: number, y: number, z: number) =>
  new THREE.Vector3(-HX + 1.6 + x, HY - 3.6 + y, -HZ + 3.4 + z)

export const createPc = (theme: Theme) => {
  const m = createMaterials()
  tileable(m)
  applyTheme(m, theme)
  const root = new THREE.Group()
  const rotors: Rotor[] = []
  const parts = {} as Record<PartId, Part>

  const place = (
    id: PartId,
    group: THREE.Group,
    home: THREE.Vector3,
    away: [number, number, number]
  ) => {
    group.userData.part = id
    group.position.copy(home)
    root.add(group)
    parts[id] = { group, home, away: new THREE.Vector3(...away) }
  }

  const shell = tower(m)
  rotors.push(...shell.rotors)
  const { glass, cover } = shell
  const wires = cables(m).group
  glass.userData.part = cover.userData.part = wires.userData.part = "gehaeuse"
  root.add(glass, cover, wires)
  place("gehaeuse", shell.group, new THREE.Vector3(), [0, 0, 0])

  place("mainboard", mainboard(m).group, at(0, 0, 0), [0, 0, 15])
  place("cpu", cpu(m), at(SOCKET[0], SOCKET[1], 0.5), [0, 0, 22])

  const tall = cooler(m)
  rotors.push(...tall.rotors)
  place("kuehler", tall.group, at(SOCKET[0], SOCKET[1], 0.93), [-3, 9, 33])

  const kit = new THREE.Group()
  for (const i of [1, 3]) {
    const stick = ram(m)
    stick.position.set(RAM_X[i] - RAM_X[2], 0, 0)
    kit.add(stick)
  }
  place("ram", kit, at(RAM_X[2], -8.9, 0.45), [7, 7, 26])

  const drive = ssd(m)
  place("ssd", drive.group, at(9.7, -15.4, 0.6), [-9, -1, 24])

  const card = gpu(m)
  rotors.push(...card.rotors)
  card.group.rotation.x = Math.PI / 2
  place("grafikkarte", card.group, at(-1.2, SLOT_Y, 1.1), [2, -6, 36])

  const power = psu(m)
  rotors.push(...power.rotors)
  place(
    "netzteil",
    power.group,
    new THREE.Vector3(-HX + 7.8, -HY + 5.3, -0.9),
    [-2, -8, 34]
  )

  // Schein der Beleuchtung auf Board und Wände
  const shine = (
    [
      [HX - 6, 12, 2],
      [HX - 6, -2, 2],
      [-2, 14, 6],
    ] as const
  ).map(([x, y, z]) => {
    const light = new THREE.PointLight(theme.glow ?? "#000", 0, 46, 1.4)
    light.position.set(x, y, z)
    root.add(light)
    return light
  })
  let glow = theme.glow

  let explode = 0
  let solo: PartId | null = null

  const layout = () => {
    const e = explode
    for (const part of Object.values(parts))
      part.group.position.copy(part.home).addScaledVector(part.away, e)
    // Scheibe und Abdeckung gleiten weg, Kabel sind nur gesteckt zu sehen
    glass.position.set(0, 0, e * 60)
    cover.position.set(0, 0, e * 46)
    // Einzeln gezeigt liegt der Kühlkörper versetzt, sonst verdeckt er die SSD
    if (solo === "ssd") drive.sink.position.set(0.8, 3, 0.4)
    else drive.sink.position.set(0, 0, 0.28 + e * 3.5)
    for (const [id, { group }] of Object.entries(parts))
      group.visible = !solo || solo === id
    wires.visible = !solo && e < 0.02
    glass.visible = (!solo || solo === "gehaeuse") && e < 0.75
    for (const light of shine) {
      light.intensity =
        glow && !solo ? (m.shell.metalness < 0.1 ? 60 : 150) * (1 - e * 0.7) : 0
      if (glow) light.color.set(glow)
    }
    cover.visible = (!solo || solo === "gehaeuse") && e < 0.6
  }
  layout()

  return {
    root,
    parts,
    setTheme: (next: Theme) => {
      applyTheme(m, next)
      glow = next.glow
      layout()
    },
    setExplode: (value: number) => {
      explode = value
      layout()
    },
    setSolo: (id: PartId | null) => {
      solo = id
      layout()
    },
    spin: (seconds: number) => {
      for (const { item, speed } of rotors) item.rotation.z += speed * seconds
    },
    dispose: () => {
      root.traverse((item) => {
        if (item instanceof THREE.Mesh) {
          item.geometry.dispose()
          for (const material of [item.material].flat()) {
            material.map?.dispose()
            material.dispose()
          }
        }
      })
    },
  }
}

export type Pc = ReturnType<typeof createPc>

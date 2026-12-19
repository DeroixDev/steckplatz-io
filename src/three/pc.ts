import * as THREE from "three"

import {
  airArrow,
  createWorkshopMaterials,
  fanLead,
  LEADS,
} from "./guide/props"
import { cpu, mainboard, ram, RAM_X, SLOT_Y, SOCKET, ssd } from "./board"
import type { Rotor } from "./fans"
import {
  applyTheme,
  createMaterials,
  setGlow,
  type Theme,
  tileable,
} from "./kit"
import { cables, CASE, cooler, gpu, MOUNT, psu, tower } from "./parts"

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

const [HX, HY] = [CASE.x / 2, CASE.y / 2]
/** Board-Ursprung im Gehäuse */
const at = (x: number, y: number, z: number) =>
  new THREE.Vector3(MOUNT[0] + x, MOUNT[1] + y, MOUNT[2] + z)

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
  // Hat seinen Ursprung an der Board-Ecke, wie das Mainboard selbst
  const wires = cables(m).group
  glass.userData.part = cover.userData.part = wires.userData.part = "gehaeuse"
  root.add(glass, cover, wires)
  place("gehaeuse", shell.group, new THREE.Vector3(), [0, 0, 0])

  const board = mainboard(m)
  place("mainboard", board.group, at(0, 0, 0), [0, 0, 15])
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
  place(
    "grafikkarte",
    card.group,
    new THREE.Vector3(-HX + 0.4, MOUNT[1] + SLOT_Y, MOUNT[2] + 1.1),
    [2, -6, 36]
  )

  const power = psu(m)
  rotors.push(...power.rotors)
  place(
    "netzteil",
    power.group,
    new THREE.Vector3(-HX + 7.8, -HY + 5.3, -0.9),
    [-2, -8, 34]
  )

  for (const { at: plug, way } of LEADS) {
    const lead = fanLead(m, way)
    lead.position.set(...plug)
    wires.add(lead)
  }

  // Licht, das die Ringe, die Karte und der RAM auf ihre Umgebung werfen.
  // Es sitzt dort, wo etwas leuchtet, und nirgends sonst.
  const shine = (
    [
      ...shell.rotors.map(({ item }): [THREE.Vector3, number] => {
        item.updateWorldMatrix(true, false)
        const spot = item.getWorldPosition(new THREE.Vector3())
        spot.x += spot.x > 0 ? -3.5 : 3.5
        return [spot, 1]
      }),
      [at(SOCKET[0] + 8, SOCKET[1], 10), 0.9],
      [new THREE.Vector3(6, MOUNT[1] + SLOT_Y + 3, 8), 0.5],
    ] as [THREE.Vector3, number][]
  ).map(([spot, share]) => {
    const light = new THREE.PointLight(theme.glow ?? "#000", 0, 34, 1.6)
    light.position.copy(spot)
    root.add(light)
    return { light, share }
  })
  let glow = theme.glow
  /** 0 Studiolicht an, 1 nur noch die Beleuchtung des PCs */
  let dark = 0

  // Luftstrom: vorn kühl hinein, hinten warm hinaus
  const paint = createWorkshopMaterials()
  const front = shell.rotors
    .map(({ item }) => {
      item.updateWorldMatrix(true, false)
      return item.getWorldPosition(new THREE.Vector3())
    })
    .filter(({ x }) => x > 0)
  const back = new THREE.Vector3(-HX, MOUNT[1] + SOCKET[1], MOUNT[2] + 8)
  const lanes = [
    ...front.flatMap(({ y, z }) =>
      [-3, 3].map((off) => ({ warm: false, x: HX + 17, y: y + off, z }))
    ),
    ...[-3, 3].map((off) => ({
      warm: true,
      x: -HX - 1,
      y: back.y + off,
      z: back.z,
    })),
  ].flatMap((lane) =>
    [0, 1, 2].map((i) => {
      const item = airArrow(paint, lane.warm)
      // Aufrecht, damit die Pfeile von der Seite gut zu sehen sind
      item.rotation.x = -Math.PI / 2
      item.visible = false
      root.add(item)
      return { ...lane, item, phase: i / 3 + (lane.y % 3) * 0.09 }
    })
  )
  let windy = 0
  let clock = 0
  const blow = () => {
    for (const { item, x, y, z, phase } of lanes) {
      item.visible = windy > 0.04 && !solo && explode < 0.02
      const run = (((clock * 0.45 + phase) % 1) + 1) % 1
      item.position.set(x - run * 16, y, z)
      item.scale.setScalar(
        1.7 * Math.max(0.01, windy * Math.min(1, run * 4, (1 - run) * 4))
      )
    }
  }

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
    setGlow(m, glow ? 1 : 0, dark)
    for (const { light, share } of shine) {
      const base = m.shell.metalness < 0.1 ? 26 : 70
      light.intensity =
        glow && !solo ? share * base * (1 + dark * 1.1) * (1 - e * 0.7) : 0
      if (glow) light.color.set(glow)
    }
    cover.visible = (!solo || solo === "gehaeuse") && e < 0.6
    blow()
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
    /** Drehzahl von 0 bis 1 und Zeit seit dem letzten Bild */
    run: (rate: number, seconds: number) => {
      windy = rate
      for (const { item, speed } of rotors)
        item.rotation.z += speed * 2.2 * rate * seconds
      clock += seconds * rate
      blow()
    },
    /** Selbsttest auf dem Board: 0 aus, 1 bis 4 Prüfstufe, 5 läuft */
    setPost: board.post,
    setDark: (value: number) => {
      dark = value
      layout()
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

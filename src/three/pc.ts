import * as THREE from "three"

import { fanLead, LEADS } from "./guide/props"
import {
  type Build,
  type Climate,
  climateOf,
  type CoolerId,
  createFlow,
  type FanTier,
} from "./airflow"
import { cpu, ram, RAM_X, SLOT_Y, SOCKET, ssd } from "./board"
import { board } from "./boards"
import { type Card, type CardId, CARDS } from "./cards"
import { mountOf, psuAt, tower } from "./case"
import { type BoardFormat, type CaseId, CASES } from "./cases"
import { flatCooler, liquidCooler } from "./coolers"
import { fan, type Rotor } from "./fans"
import {
  applyTheme,
  createMaterials,
  setGlow,
  type Theme,
  tileable,
} from "./kit"
import { cables, cooler, psu } from "./parts"
import { routesFor } from "./routes"

export type PartId =
  | "gehaeuse"
  | "mainboard"
  | "cpu"
  | "kuehler"
  | "ram"
  | "ssd"
  | "grafikkarte"
  | "netzteil"

type P3 = [number, number, number]
type Part = {
  group: THREE.Group
  home: THREE.Vector3
  /** Weg beim Auseinanderziehen */
  away: THREE.Vector3
  /** Rest des Wegs, auf dem ein neues Teil hereingleitet */
  enter: number
}

/** Was im Viewer zur Auswahl steht */
export type PcBuild = {
  case: CaseId
  cooler: CoolerId
  card: CardId
  fans: FanTier
}

const MAX_LIGHTS = 7

export const createPc = (theme: Theme, first: PcBuild) => {
  const m = createMaterials()
  tileable(m)
  applyTheme(m, theme)
  const root = new THREE.Group()
  const parts = {} as Record<PartId, Part>
  const own = new Set<unknown>(Object.values(m))

  /** Gibt Geometrie und eigene Texturen eines ausgetauschten Teils frei */
  const drop = (item?: THREE.Object3D) => {
    if (!item) return
    item.removeFromParent()
    item.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return
      child.geometry.dispose()
      for (const material of [child.material].flat()) {
        if (own.has(material)) continue
        material.map?.dispose()
        material.dispose()
      }
    })
  }
  const place = (
    id: PartId,
    group: THREE.Group,
    home: THREE.Vector3,
    away: P3,
    fresh = false
  ) => {
    group.userData.part = id
    root.add(group)
    parts[id] = {
      group,
      home,
      away: new THREE.Vector3(...away),
      enter: fresh ? 1 : 0,
    }
  }
  const blow = (tier: FanTier) => (materials: typeof m, size: number) =>
    fan(materials, size, undefined, { plain: tier === "budget" })

  // ---------- Teile, die in jedem PC gleich bleiben
  const chip = cpu(m)
  const kit = new THREE.Group()
  for (const i of [1, 3]) {
    const stick = ram(m)
    stick.position.set(RAM_X[i] - RAM_X[2], 0, 0)
    kit.add(stick)
  }
  const drive = ssd(m)
  const power = psu(m)

  // ---------- Teile nach Auswahl
  let build = first
  let shell: ReturnType<typeof tower>
  let plate: ReturnType<typeof board>
  let cooling: { group: THREE.Group; rotors: Rotor[] }
  let card: Card
  let wires: THREE.Group
  let rotors: Rotor[] = []
  let climate: Climate
  const keys: Record<string, string> = {}
  const changed = (name: string, value: string) => {
    const old = keys[name]
    keys[name] = value
    return old !== value
  }
  const flow = createFlow()
  root.add(flow.mesh)

  const lamps = Array.from({ length: MAX_LIGHTS }, () => {
    const light = new THREE.PointLight("#000", 0, 34, 1.6)
    root.add(light)
    return { light, share: 0 }
  })

  const assemble = (next: PcBuild) => {
    build = next
    const initial = !keys.case
    const {
      spec,
      format,
    }: { spec: (typeof CASES)[CaseId]["spec"]; format: BoardFormat } =
      CASES[next.case]
    const mount = mountOf(spec)
    const at = (x: number, y: number, z: number) =>
      new THREE.Vector3(mount[0] + x, mount[1] + y, mount[2] + z)
    const liquid = next.cooler === "aio"
    const split = spec.behind > 8

    if (changed("case", [next.case, next.fans, liquid].join())) {
      drop(shell?.group)
      drop(shell?.glass)
      drop(shell?.cover)
      shell = tower(m, spec, {
        blow: blow(next.fans),
        without: liquid ? spec.radiator.place : undefined,
      })
      shell.glass.userData.part = shell.cover.userData.part = "gehaeuse"
      root.add(shell.glass, shell.cover)
      place("gehaeuse", shell.group, new THREE.Vector3(), [0, 0, 0])
    }
    const newBoard = changed("board", format)
    if (newBoard) {
      drop(plate?.group)
      plate = board(m, format)
    }
    place("mainboard", plate.group, at(0, 0, 0), [0, 0, 15])
    place("cpu", chip, at(SOCKET[0], SOCKET[1], 0.5), [0, 0, 22])
    const newCooler = changed(
      "cooler",
      liquid ? [next.case, next.fans].join() : next.cooler
    )
    if (newCooler) {
      drop(cooling?.group)
      cooling = liquid
        ? liquidCooler(m, spec, blow(next.fans))
        : next.cooler === "flach"
          ? flatCooler(m)
          : cooler(m)
    }
    place(
      "kuehler",
      cooling.group,
      at(SOCKET[0], SOCKET[1], 0.93),
      liquid ? [0, 10, 36] : [-3, 9, 33],
      newCooler && !initial
    )
    place("ram", kit, at(RAM_X[2], -8.9, 0.45), [7, 7, 26])
    place("ssd", drive.group, at(9.7, -15.4, 0.6), [-9, -1, 24])

    const newCard = changed("card", next.card)
    if (newCard) {
      drop(card?.group)
      card = CARDS[next.card](m)
      card.group.rotation.x = Math.PI / 2
    }
    place(
      "grafikkarte",
      card.group,
      new THREE.Vector3(
        -spec.size.x / 2 + 0.4,
        mount[1] + SLOT_Y,
        mount[2] + 1.1
      ),
      [2, -6, 36],
      newCard && !initial
    )
    // Hochkant steht das Netzteil mit dem Lüfter nach hinten
    power.group.rotation.x = split ? Math.PI / 2 : 0
    place(
      "netzteil",
      power.group,
      new THREE.Vector3(...psuAt(spec)),
      split ? [-2, -4, -34] : [-2, -8, 34]
    )

    if (changed("wires", [next.case, next.card, next.cooler].join())) {
      drop(wires)
      wires = cables(m, routesFor(spec, card.plug), mount).group
      wires.userData.part = "gehaeuse"
      const leads =
        next.cooler === "turm"
          ? LEADS
          : next.cooler === "flach"
            ? [LEADS[0]]
            : [
                {
                  at: LEADS[0].at,
                  way: [
                    [-0.4, -1.2, 2.8],
                    [-1.2, -2.8, 3],
                    [-2.4, -4.6, 2.6],
                  ] as P3[],
                },
              ]
      for (const { at: plug, way } of leads) {
        const lead = fanLead(m, way)
        lead.position.set(...plug)
        wires.add(lead)
      }
      root.add(wires)
    }

    rotors = [
      ...shell.rotors,
      ...cooling.rotors,
      ...card.rotors,
      ...power.rotors,
    ]
    const state: Build = {
      spec,
      cooler: next.cooler,
      fans: next.fans,
      card,
      cardId: next.card,
    }
    climate = climateOf(state)
    flow.lay(state, climate)

    // Licht sitzt dort, wo etwas leuchtet, und nirgends sonst
    const spots: [THREE.Vector3, number][] = []
    const bright = next.fans === "premium"
    if (bright) {
      const inner = spec.fans.filter(
        ({ role }) => !(liquid && role === spec.radiator.place)
      )
      const step = Math.max(1, inner.length / 4)
      for (let i = 0; i < inner.length && spots.length < 4; i += step) {
        const { at: spot, way } = inner[Math.floor(i)]
        const s = inner[Math.floor(i)].role === "rear" ? -3.5 : 3.5
        spots.push([
          new THREE.Vector3(
            spot[0] + (way === "-x" ? -s : 0),
            spot[1] + (way === "+y" ? s : 0),
            spot[2] + (way === "+z" ? s : 0)
          ),
          1,
        ])
      }
    }
    if (next.cooler === "turm")
      spots.push([at(SOCKET[0] + 8, SOCKET[1], 10), 0.9])
    if (liquid) {
      spots.push([at(SOCKET[0], SOCKET[1], 8), 0.5])
      if (bright)
        spots.push([
          spec.radiator.place === "top"
            ? new THREE.Vector3(0, spec.size.y / 2 - 8.5, spec.size.z / 2 - 7)
            : new THREE.Vector3(spec.size.x / 2 - 10, 6, 0),
          0.9,
        ])
    }
    if (next.card.startsWith("premium"))
      spots.push([at(20, SLOT_Y + 3, 15.5), 0.5])
    lamps.forEach((lamp, i) => {
      const spot = spots[i]
      lamp.share = spot ? spot[1] : 0
      if (spot) lamp.light.position.copy(spot[0])
    })
  }

  let glow = theme.glow
  /** 0 Studiolicht an, 1 nur noch die Beleuchtung des PCs */
  let dark = 0
  let explode = 0
  let solo: PartId | null = null
  let stage = 0
  let windy = 0
  let airy = true

  const layout = () => {
    const e = explode
    for (const { group, home, away, enter } of Object.values(parts)) {
      group.position.copy(home).addScaledVector(away, e)
      if (!solo) group.position.z += enter * 22
    }
    // Scheibe und Abdeckung gleiten weg, Kabel sind nur gesteckt zu sehen
    shell.glass.position.set(0, 0, e * 60)
    shell.cover.position.set(0, 0, e * 46)
    // Einzeln gezeigt liegt der Kühlkörper versetzt, sonst verdeckt er die SSD
    if (solo === "ssd") drive.sink.position.set(0.8, 3, 0.4)
    else drive.sink.position.set(0, 0, 0.28 + e * 3.5)
    const arriving = Object.values(parts).some(({ enter }) => enter > 0.02)
    for (const [id, { group }] of Object.entries(parts))
      group.visible = !solo || solo === id
    wires.visible = !solo && e < 0.02 && parts.grafikkarte.enter < 0.02
    shell.glass.visible =
      (!solo || solo === "gehaeuse") && e < 0.75 && !arriving
    setGlow(m, glow ? 1 : 0, dark)
    for (const { light, share } of lamps) {
      const base = m.shell.metalness < 0.1 ? 26 : 70
      light.intensity =
        glow && !solo ? share * base * (1 + dark * 1.1) * (1 - e * 0.7) : 0
      if (glow) light.color.set(glow)
    }
    shell.cover.visible = (!solo || solo === "gehaeuse") && e < 0.6
    flow.tick(0, airy && !solo && e < 0.02 ? windy : 0)
  }
  assemble(first)
  layout()

  return {
    root,
    parts,
    setBuild: (next: PcBuild) => {
      assemble(next)
      plate.post(stage)
      layout()
    },
    /** Schätzwerte zur aktuellen Zusammenstellung */
    climate: () => climate,
    /** Halbmesser der Kugel, in die das Gehäuse passt */
    reach: () => {
      const { x, y, z } = CASES[build.case].spec.size
      return Math.hypot(x, y, z) * 0.46
    },
    /** Neue Teile gleiten herein. Liefert, ob noch etwas unterwegs ist. */
    settle: (seconds: number) => {
      let moving = false
      for (const part of Object.values(parts))
        if (part.enter) {
          part.enter *= Math.exp(-seconds * 5.5)
          if (part.enter < 0.01) part.enter = 0
          moving = true
        }
      if (moving) layout()
      return moving
    },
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
    setAir: (on: boolean) => {
      airy = on
    },
    /** Drehzahl von 0 bis 1 und Zeit seit dem letzten Bild */
    run: (rate: number, seconds: number) => {
      windy = rate
      for (const { item, speed } of rotors)
        item.rotation.z += speed * 2.2 * rate * seconds
      flow.tick(
        seconds * (0.25 + 0.75 * rate),
        airy && !solo && explode < 0.02 ? rate : 0
      )
    },
    /** Selbsttest auf dem Board: 0 aus, 1 bis 4 Prüfstufe, 5 läuft */
    setPost: (value: number) => {
      stage = value
      plate.post(value)
    },
    setDark: (value: number) => {
      dark = value
      layout()
    },
    dispose: () => {
      drop(root)
      for (const material of Object.values(m)) {
        ;(material as THREE.MeshStandardMaterial).map?.dispose()
        material.dispose()
      }
    },
  }
}

export type Pc = ReturnType<typeof createPc>

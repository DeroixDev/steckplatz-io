import * as THREE from "three"

import { fanLead, LEADS } from "./guide/props"
import {
  type Build,
  type Climate,
  climateOf,
  createFlow,
  type FanTier,
} from "./airflow"
import { cpu, ram, RAM_X, SLOT_Y, SOCKET, ssd } from "./board"
import { board } from "./boards"
import { type Card, cardOf, resistanceOf } from "./cards"
import { type CaseSpec, mountOf, psuAt, tower } from "./case"
import { specOf } from "./cases"

/** Größe der Vorlagen in cm, gemessen am Modell: Tiefe, Breite, Höhe */
const TOWER_SIZE = [11.05, 12.81, 15.6] as const
const FLAT_SIZE = [10.12, 9.45, 7.9] as const
/** Bauhöhe eines Riegels der Vorlage ab Sockel, cm */
const RAM_HEIGHT = 4.36
import { flatCooler, liquidCooler } from "./coolers"
import { ramp, setFade } from "./fade"
import { fan, type Rotor } from "./fans"
import { type Check, fitOf } from "./fit"
import {
  add,
  applyTheme,
  box,
  createMaterials,
  type Theme,
  tileable,
} from "./kit"
import { cables, cooler, psu } from "./parts"
import { colorAt, createZones, haloMaterial, zoneMaterial } from "./rgb"
import { FINGERS, riser, riserPath } from "./riser"
import { routesFor } from "./routes"

import {
  type Lighting,
  LIGHTING_DEFAULT,
  lightingMoves,
  radiatorOf,
  realParts,
  type Rig,
  SLEEVES,
  ZONE_IDS,
  type ZoneId,
  zoneOf,
} from "@/lib/sandbox"

export type { Lighting, PcBuild, Rig } from "@/lib/sandbox"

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

const MAX_LIGHTS = 7
/** Abstand der Platine einer senkrechten Karte von der Scheibe, ohne Kartendicke */
const UPRIGHT = 6.9

export const createPc = (theme: Theme, first: Rig) => {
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
    fan(materials, size, undefined, {
      kind:
        tier === "budget"
          ? "schlicht"
          : tier === "blatt"
            ? "blatt"
            : tier === "spiegel"
              ? "spiegel"
              : "ring",
    })

  // ---------- Licht je Zone, wie an einem RGB-Controller
  const rgb = createZones(ZONE_IDS)
  /** Milchige Lichtleiter über den Adern eines Leuchtkabels */
  const frost = new THREE.MeshStandardMaterial({
    color: "#2e3739",
    roughness: 0.3,
    emissive: "#ffffff",
    emissiveIntensity: 1.5,
  })
  const lit = Object.fromEntries(
    ZONE_IDS.map((id) => {
      const zone = rgb.zones[id]
      return [
        id,
        {
          glow: zoneMaterial(m.glow, zone),
          blade: zoneMaterial(m.blade, zone, "winkel", true),
          bladeGlow: zoneMaterial(m.bladeGlow, zone, "winkel", true),
          halo: haloMaterial(zone),
          cable: zoneMaterial(frost, zone),
        },
      ]
    })
  ) as Record<
    ZoneId,
    {
      glow: THREE.MeshStandardMaterial
      blade: THREE.MeshPhysicalMaterial
      bladeGlow: THREE.MeshPhysicalMaterial
      halo: THREE.ShaderMaterial
      cable: THREE.MeshStandardMaterial
    }
  >
  for (const set of Object.values(lit))
    for (const material of Object.values(set)) own.add(material)
  own.add(frost)
  let lighting: Lighting = theme.glow
    ? {
        ...LIGHTING_DEFAULT,
        all: { color: theme.glow, effect: "statisch" },
      }
    : { ...LIGHTING_DEFAULT, on: false }
  rgb.set(lighting)

  /** Zone eines Teils: der nächste Vorfahr mit Zone oder Bauteil */
  const zoneFor = (item: THREE.Object3D): ZoneId | null => {
    let fanned = false
    for (let node: THREE.Object3D | null = item; node; node = node.parent) {
      if (node.userData.zone) return node.userData.zone
      if (node.userData.fan) fanned = true
      const part = node.userData.part as PartId | undefined
      if (!part) continue
      if (part === "gehaeuse") return fanned ? "luefter" : "gehaeuse"
      if (part === "netzteil") return "gehaeuse"
      if (part === "kuehler") return "kuehler"
      if (part === "ram") return "ram"
      if (part === "grafikkarte") return "karte"
      if (part === "mainboard") return "board"
      return "gehaeuse"
    }
    return null
  }
  /** Gibt jedem leuchtenden Teil das Material seiner Zone */
  const paint = () => {
    const glowing = build.sleeve === "leucht"
    root.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return
      const was = child.userData.base ?? child.material
      const key =
        was === m.glow
          ? "glow"
          : was === m.blade
            ? "blade"
            : was === m.bladeGlow
              ? "bladeGlow"
              : was === m.halo
                ? "halo"
                : was === m.cable || was === m.cableAccent
                  ? "cable"
                  : null
      if (!key) return
      const zone = zoneFor(child)
      if (!zone || zone === ("aus" as ZoneId)) return
      child.userData.base = was
      if (key === "cable") {
        child.material = glowing && zone === "kabel" ? lit.kabel.cable : was
        return
      }
      child.material = lit[zone][key]
    })
  }

  // ---------- Teile, die in jedem PC gleich bleiben
  const chip = cpu(m)
  let kit = new THREE.Group()
  /** Oberkante eines Riegels über dem Board */
  let stickTop = 0
  const drive = ssd(m)
  const power = psu(m)

  // ---------- Teile nach Auswahl
  let build = first
  let shell: ReturnType<typeof tower>
  let plate: ReturnType<typeof board>
  let cooling: { group: THREE.Group; rotors: Rotor[]; radiator?: THREE.Group }
  let card: Card
  let wires: THREE.Group
  let bridge: THREE.Group | null = null
  let checks: Check[] = []
  const zones = new THREE.Group()
  /** Passprüfungs-Kästen zeigen, für Aufnahmen abschaltbar */
  let checked = true
  root.add(zones)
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
    return { light, share: 0, zone: "luefter" as ZoneId }
  })

  const assemble = (next: Rig) => {
    build = next
    const initial = !keys.case
    const { spec: base, format } = specOf(next)
    // Radiator in der gewählten Länge, höchstens so lang, wie das Gehäuse erlaubt
    const spec: CaseSpec = {
      ...base,
      radiator: { ...base.radiator, length: radiatorOf(next) },
    }
    const mount = mountOf(spec)
    const at = (x: number, y: number, z: number) =>
      new THREE.Vector3(mount[0] + x, mount[1] + y, mount[2] + z)
    const liquid = next.cooler === "aio"
    const split = spec.behind > 8
    const upright = next.mount === "senkrecht"
    const [hx, hy, hz] = [spec.size.x / 2, spec.size.y / 2, spec.size.z / 2]

    if (changed("case", [next.case, next.real, next.fans, liquid].join())) {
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
    const real = realParts(next)
    const newCooler = changed(
      "cooler",
      liquid ? [next.case, next.fans, spec.radiator.length].join() : next.cooler
    )
    if (newCooler) {
      drop(cooling?.group)
      cooling = liquid
        ? liquidCooler(m, spec, blow(next.fans))
        : next.cooler === "flach"
          ? flatCooler(m)
          : cooler(m)
    }
    // Echter Luftkühler: das Modell nimmt Höhe, Breite und Tiefe laut Hersteller an.
    // Achsen des Modells: x Tiefe samt Lüftern, y Breite, z Höhe ab CPU.
    cooling.group.scale.set(1, 1, 1)
    const air = real.kuehler?.typ === "luft" ? real.kuehler : undefined
    if (!liquid && air?.height) {
      const natural = next.cooler === "flach" ? FLAT_SIZE : TOWER_SIZE
      const up = air.height / natural[2]
      const fit = (value: number | undefined, size: number) =>
        THREE.MathUtils.clamp(value ? value / size : up, 0.45, 2.2)
      cooling.group.scale.set(
        fit(air.depth, natural[0]),
        fit(air.width, natural[1]),
        up
      )
    }
    place(
      "kuehler",
      cooling.group,
      at(SOCKET[0], SOCKET[1], 0.93),
      liquid ? [0, 10, 36] : [-3, 9, 33],
      newCooler && !initial
    )

    // Speicher: zwei oder vier Riegel, auf Wunsch mit Lichtleiste
    const ramHeight = real.ram?.height
    if (changed("ram", [next.ram.count, next.ram.rgb, ramHeight].join())) {
      drop(kit)
      kit = new THREE.Group()
      const slots = next.ram.count === 4 ? [0, 1, 2, 3] : [1, 3]
      for (const i of slots) {
        const stick = ram(m)
        stick.position.set(RAM_X[i] - RAM_X[2], 0, 0)
        if (!stickTop) stickTop = new THREE.Box3().setFromObject(stick).max.z
        if (next.ram.rgb) {
          add(stick, box(0.5, 12.9, 1.1, 0.22), m.glow, 0, 0, stickTop + 0.5)
          add(stick, box(0.6, 13.1, 0.16, 0.05), m.black, 0, 0, stickTop + 1.12)
        }
        // Echtes Kit: Riegel auf die Bauhöhe laut Hersteller strecken
        if (ramHeight) stick.scale.z = ramHeight / RAM_HEIGHT
        kit.add(stick)
      }
    }
    place("ram", kit, at(RAM_X[2], -8.9, 0.45), [7, 7, 26], false)
    place("ssd", drive.group, at(9.7, -15.4, 0.6), [-9, -1, 24])

    const cardKey = JSON.stringify(next.card)
    const newCard = changed("card", cardKey)
    if (newCard) {
      drop(card?.group)
      card = cardOf(m, next.card)
    }
    const [L, H, D] = card.size
    const x0 = -hx + 0.4
    // Senkrecht steht die Karte auf einem Sockel über dem Boden oder der Abdeckung
    const bottoms = spec.fans
      .filter(
        ({ role, at: p }) => role === "bottom" && p[0] > x0 && p[0] < x0 + L + 6
      )
      .map(({ at: p }) => p[1] + 1.3)
    const floorY = Math.max(split ? -hy + 0.9 : -hy + 10.87, ...bottoms)
    const yb = floorY + 2.6
    const zp = hz - 0.3 - UPRIGHT
    card.group.rotation.set(upright ? 0 : Math.PI / 2, 0, 0)
    place(
      "grafikkarte",
      card.group,
      upright
        ? new THREE.Vector3(x0, yb, zp)
        : new THREE.Vector3(x0, mount[1] + SLOT_Y, mount[2] + 1.1),
      upright ? [2, 0, 34] : [2, -6, 36],
      newCard && !initial
    )

    // Riser zwischen Slot und Sockel, Weg je nach Länge neu gelegt
    drop(bridge ?? undefined)
    bridge = null
    let path: ReturnType<typeof riserPath> | null = null
    if (upright) {
      path = riserPath(
        [mount[1] + SLOT_Y, mount[2] + 2.1],
        [yb - 0.75, zp - 1],
        next.riser.length,
        {
          // Zwischen Boden und Kühler, zwischen Board und Rückseite der Karte
          y: [floorY + 0.5, mount[1] + SOCKET[1] - 7],
          z: [mount[2] + 0.6, zp - 1],
        }
      )
      bridge = riser(m, {
        x: x0,
        path: path.points,
        card: { y: yb, z: zp, height: H },
      })
      bridge.userData.part = "grafikkarte"
      root.add(bridge)
    }

    // Netzteil: hinten bündig, je nach Länge weiter nach vorn
    // Echtes Netzteil: Länge, Breite und Höhe laut Hersteller, sonst ATX-Maß
    const psuLength = real.netzteil?.length ?? next.psu
    const psuWidth = real.netzteil?.width ?? 15
    const psuHeight = real.netzteil?.height ?? 8.6
    const [, py, pz] = psuAt(spec)
    power.group.rotation.x = split ? Math.PI / 2 : 0
    power.group.scale.set(psuLength / 15, psuHeight / 8.6, psuWidth / 15)
    place(
      "netzteil",
      power.group,
      new THREE.Vector3(-hx + 0.3 + psuLength / 2, py, pz),
      split ? [-2, -4, -34] : [-2, -8, 34]
    )

    // Kabelfarbe ändert nur das Material
    const [wire, accent] = SLEEVES[next.sleeve]
    m.cable.color.set(wire)
    m.cableAccent.color.set(accent)

    if (
      changed(
        "wires",
        [
          next.case,
          cardKey,
          next.cooler,
          next.mount,
          spec.radiator.length,
        ].join()
      )
    ) {
      drop(wires)
      wires = cables(
        m,
        routesFor(
          spec,
          card.plug,
          upright
            ? { x: x0 - mount[0], y: yb - mount[1], z: zp - mount[2] }
            : undefined
        ),
        mount
      ).group
      wires.userData.part = "gehaeuse"
      wires.userData.zone = "kabel"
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
        lead.userData.zone = "aus"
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
    const glassZ = hz - 0.3
    const state: Build = {
      spec,
      cooler: next.cooler,
      fans: next.fans,
      card,
      cardWatt: next.card.watt,
      cardResistance: resistanceOf(next.card),
      upright: upright ? { y: yb, z: zp, gap: glassZ - zp - D } : null,
    }
    climate = climateOf(state)
    flow.lay(state, climate)

    // ---------- Passt alles? Hüllkörper im Gehäuse, ohne Auseinanderziehen
    const boxOf = (item: THREE.Object3D, home: THREE.Vector3) => {
      const old = item.position.clone()
      item.position.copy(home)
      item.updateMatrixWorld(true)
      const result = new THREE.Box3()
      const skip = cooling.radiator
      item.traverse((child) => {
        if (!(child instanceof THREE.Mesh) || !child.visible) return
        for (let p = child.parent; p; p = p.parent) if (p === skip) return
        child.geometry.computeBoundingBox()
        const local = child.geometry
          .boundingBox!.clone()
          .applyMatrix4(child.matrixWorld)
        const size = local.getSize(new THREE.Vector3())
        // Schläuche der Wasserkühlung reichen bis zum Radiator, sie zählen nicht
        if (liquid && item === cooling.group && Math.max(size.x, size.y) > 9)
          return
        result.union(local)
      })
      item.position.copy(old)
      item.updateMatrixWorld(true)
      return result
    }
    const radiatorBox = () => {
      const old = cooling.group.position.clone()
      cooling.group.position.copy(parts.kuehler.home)
      cooling.group.updateMatrixWorld(true)
      const result = new THREE.Box3().setFromObject(cooling.radiator!)
      cooling.group.position.copy(old)
      cooling.group.updateMatrixWorld(true)
      return result
    }
    const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
    const cardBox = upright
      ? new THREE.Box3(v(x0 + 0.9, yb, zp - 0.65), v(x0 + L, yb + H, zp + D))
      : new THREE.Box3(
          v(x0 + 0.9, mount[1] + SLOT_Y - D, mount[2] + 1.1),
          v(x0 + L, mount[1] + SLOT_Y + 0.65, mount[2] + 1.1 + H)
        )
    const psuSize = split
      ? v(psuLength, psuWidth, psuHeight)
      : v(psuLength, psuHeight, psuWidth)
    const psuBox = new THREE.Box3().setFromCenterAndSize(
      v(-hx + 0.3 + psuLength / 2, py, pz),
      psuSize
    )
    checks = fitOf({
      spec,
      liquid,
      vertical: upright,
      card: cardBox,
      slots: Math.ceil(next.card.slots),
      cooler: boxOf(cooling.group, parts.kuehler.home),
      radiator: liquid && cooling.radiator ? radiatorBox() : null,
      ram: boxOf(kit, parts.ram.home),
      psu: psuBox,
      riser: path && {
        ...path,
        length: next.riser.length,
        from: x0 + FINGERS.from,
        to: x0 + FINGERS.to,
      },
    })
    // Rote und gelbe Kästen zeigen, wo es kracht oder eng wird
    for (const child of [...zones.children]) drop(child)
    for (const { zone, state: grade } of checks) {
      if (!zone) continue
      const size = zone.getSize(new THREE.Vector3()).max(v(0.3, 0.3, 0.3))
      const color = grade === "nein" ? "#ff4d3d" : "#ffb02e"
      const shape = new THREE.BoxGeometry(size.x, size.y, size.z)
      const fill = new THREE.Mesh(
        shape,
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: grade === "nein" ? 0.42 : 0.3,
          depthWrite: false,
          toneMapped: false,
        })
      )
      const edge = new THREE.LineSegments(
        new THREE.EdgesGeometry(shape),
        new THREE.LineBasicMaterial({ color, toneMapped: false })
      )
      const spot = new THREE.Group()
      spot.add(fill, edge)
      zone.getCenter(spot.position)
      spot.renderOrder = 10
      zones.add(spot)
    }

    // Licht sitzt dort, wo etwas leuchtet, und nirgends sonst
    const spots: [THREE.Vector3, number, ZoneId][] = []
    const bright = next.fans !== "budget"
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
          "luefter",
        ])
      }
    }
    if (next.cooler === "turm")
      spots.push([at(SOCKET[0] + 8, SOCKET[1], 10), 0.9, "kuehler"])
    if (liquid) {
      spots.push([at(SOCKET[0], SOCKET[1], 8), 0.5, "kuehler"])
      if (bright)
        spots.push([
          spec.radiator.place === "top"
            ? new THREE.Vector3(0, spec.size.y / 2 - 8.5, spec.size.z / 2 - 7)
            : new THREE.Vector3(spec.size.x / 2 - 10, 6, 0),
          0.9,
          "kuehler",
        ])
    }
    if (next.ram.rgb && spots.length < MAX_LIGHTS)
      spots.push([at(RAM_X[2], -8.9, 8), 0.45, "ram"])
    if (next.card.style === "premium")
      spots.push([
        upright
          ? v(x0 + L * 0.5, yb + H + 2, zp + D + 1)
          : at(20, SLOT_Y + 3, 15.5),
        0.5,
        "karte",
      ])
    if (next.sleeve === "leucht" && spots.length < MAX_LIGHTS)
      spots.push([at(24, -11, 7), 0.4, "kabel"])
    lamps.forEach((lamp, i) => {
      const spot = spots[i]
      lamp.share = spot ? spot[1] : 0
      lamp.zone = spot ? spot[2] : "luefter"
      if (spot) lamp.light.position.copy(spot[0])
    })
    paint()
  }

  let light = theme.light
  /** Zeit der Lichteffekte */
  let phase = 0
  const tint = new THREE.Color()
  const base = new THREE.Color()
  /** 0 Studiolicht an, 1 nur noch die Beleuchtung des PCs */
  let dark = 0
  let explode = 0
  let solo: PartId | null = null
  let stage = 0
  let airy = true
  /** Luftströme blenden noch über */
  let flowBusy = false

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
    // Kabel, Warnzonen, Scheibe und Abdeckung blenden beim Zerlegen weich aus
    const whole = solo ? 0 : 1 - ramp(e, 0, 0.12)
    const plugged = whole * (1 - ramp(parts.grafikkarte.enter, 0, 0.25))
    setFade(wires, plugged)
    if (bridge) setFade(bridge, plugged)
    setFade(zones, arriving || !checked ? 0 : whole)
    const own = !solo || solo === "gehaeuse"
    setFade(shell.glass, own && !arriving ? 1 - ramp(e, 0.45, 0.75) : 0)
    setFade(shell.cover, own ? 1 - ramp(e, 0.35, 0.6) : 0)
    shine()
  }
  /** Helligkeit der Beleuchtung und Farbe der Lampen, bei Effekten in jedem Bild neu */
  const shine = () => {
    const e = explode
    const on = lighting.on ? 1 : 0
    for (const set of Object.values(lit)) {
      set.glow.emissiveIntensity = (1.35 + dark * 0.75) * on
      set.blade.emissiveIntensity = (0.42 + dark * 0.5) * on
      set.bladeGlow.emissiveIntensity = (1.1 + dark * 0.6) * on
      set.cable.emissiveIntensity = (0.75 + dark * 0.35) * on
      set.halo.uniforms.haloPower.value = (0.32 + dark * 0.45) * on
      set.halo.visible = !!on
    }
    rgb.time.value = phase
    for (const { light: lamp, share, zone } of lamps) {
      const { color, effect } = zoneOf(lighting, zone)
      colorAt(effect, base.set(color), phase, tint)
      const strength = Math.max(tint.r, tint.g, tint.b)
      const power = m.shell.metalness < 0.1 ? 26 : 70
      lamp.intensity =
        lighting.on && !solo
          ? share *
            power *
            (1 + dark * 1.1) *
            (1 - e * 0.7) *
            strength *
            lighting.level
          : 0
      if (strength > 0) lamp.color.copy(tint).multiplyScalar(1 / strength)
    }
  }
  assemble(first)
  layout()

  return {
    root,
    parts,
    setBuild: (next: Rig) => {
      assemble(next)
      plate.post(stage)
      layout()
    },
    /** Schätzwerte zur aktuellen Zusammenstellung */
    climate: () => climate,
    /** Ergebnis der Passprüfung */
    checks: () => checks,
    /** Halbmesser der Kugel, in die das Gehäuse passt */
    reach: () => {
      const { x, y, z } = specOf(build).spec.size
      return Math.hypot(x, y, z) * 0.46
    },
    /** Rote und gelbe Passprüfungs-Kästen ein- oder ausblenden */
    showChecks: (on: boolean) => {
      checked = on
      layout()
    },
    /** Maße des Gehäuses */
    size: () => specOf(build).spec.size,
    /** Lage und Blickrichtung aller Lüfter in Weltkoordinaten, für Kamerafahrten */
    fans: () => {
      root.updateWorldMatrix(true, true)
      return rotors.map(({ item }) => ({
        at: item.getWorldPosition(new THREE.Vector3()),
        normal: item.getWorldDirection(new THREE.Vector3()),
      }))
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
    /** Gehäusefarbe. Die Beleuchtung steuert `setLighting`. */
    setTheme: (next: Theme) => {
      if (next.light === light) return
      applyTheme(m, next)
      light = next.light
      layout()
    },
    /** Farben und Effekte aller Zonen */
    setLighting: (next: Lighting) => {
      lighting = next
      rgb.set(next)
      layout()
    },
    /** Läuft ein Lichteffekt, der neue Bilder braucht? */
    animated: () => lightingMoves(lighting) || flowBusy,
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
      if (lightingMoves(lighting)) {
        phase += seconds
        shine()
      }
      for (const { item, speed } of rotors)
        item.rotation.z += speed * 2.2 * rate * seconds
      flowBusy = flow.tick(
        seconds * (0.25 + 0.75 * rate),
        airy && !solo ? rate * (1 - ramp(explode, 0, 0.15)) : 0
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

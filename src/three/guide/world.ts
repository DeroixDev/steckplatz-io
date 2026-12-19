import * as THREE from "three"

import {
  cpu,
  HOLES,
  mainboard,
  ram,
  RAM_X,
  SLOT_Y,
  SOCKET,
  ssd,
} from "../board"
import { add, box, type Materials, type Rotor, screw } from "../kit"
import { cables, CASE, cooler, gpu, psu, tower } from "../parts"

import {
  airArrow,
  badge,
  bracket,
  carton,
  createWorkshopMaterials,
  driver,
  fanLead,
  keyboard,
  monitor,
  mouse,
  panelPlug,
  powerCord,
  rearLoom,
  syringe,
  table,
  videoPlug,
} from "./props"

type P3 = [number, number, number]
export const [HX, HY, HZ] = [CASE.x / 2, CASE.y / 2, CASE.z / 2]
const FLAT = -Math.PI / 2
const [SX, SY] = SOCKET

/**
 * Alle beweglichen Teile der Bauanleitung. `rig` ist das Mainboard mit allem,
 * was darauf sitzt, `pc` das Gehäuse. Beide hängen in `frame`, das liegt oder
 * steht. Jeder Schritt beginnt mit `reset`, danach ist jede Pose nur von der
 * Zeit abhängig. So lässt sich frei vor- und zurückspulen.
 */
export const createWorld = (m: Materials) => {
  const s = createWorkshopMaterials()
  const space = new THREE.Group()
  const frame = new THREE.Group()
  const rig = new THREE.Group()
  const pc = new THREE.Group()
  const mat = table()
  space.add(mat, frame)
  frame.add(rig, pc)
  const rotors: Rotor[] = []
  const homes = new Map<
    THREE.Object3D,
    {
      position: THREE.Vector3
      rotation: THREE.Euler
      scale: THREE.Vector3
      visible: boolean
    }
  >()
  /** Merkt sich die Ausgangslage und hängt das Teil ein */
  const actor = <T extends THREE.Object3D>(
    parent: THREE.Object3D,
    item: T,
    at: P3 = [0, 0, 0],
    visible = false
  ): T => {
    item.position.set(...at)
    item.visible = visible
    if (item.parent !== parent) parent.add(item)
    homes.set(item, {
      position: item.position.clone(),
      rotation: item.rotation.clone(),
      scale: item.scale.clone(),
      visible,
    })
    return item
  }
  /** Teil eines Modells, behält seine Lage */
  const part = <T extends THREE.Object3D>(item: T, visible = true): T =>
    actor(item.parent!, item, item.position.toArray() as P3, visible)

  // ---------- Mainboard und alles darauf
  const model = mainboard(m)
  const board = actor(rig, model.group)
  part(model.frame)
  part(model.lever)
  part(model.cap, false)
  model.latches.flat().forEach((item) => part(item))
  model.screws.forEach((item) => part(item, false))
  const chip = actor(rig, cpu(m), [SX, SY, 0.5])
  const blob = actor(
    rig,
    new THREE.Mesh(
      new THREE.SphereGeometry(
        1,
        40,
        20,
        0,
        Math.PI * 2,
        0,
        Math.PI / 2
      ).rotateX(Math.PI / 2),
      m.paste
    ),
    [SX, SY, 0.92]
  )
  const tubeTool = syringe(m, s)
  const paste = actor(rig, tubeTool.group, [SX, SY, 1])
  part(tubeTool.plunger)

  const tall = cooler(m)
  rotors.push(...tall.rotors)
  const tower_ = actor(rig, tall.group, [SX, SY, 0.93])
  part(tall.front)
  part(tall.foil, false)
  tall.screws.forEach((item) => part(item))

  const sticks = [RAM_X[1], RAM_X[3]].map((x) =>
    actor(rig, ram(m), [x, -8.9, 0.45])
  )
  const drive = ssd(m)
  const m2 = actor(rig, drive.group, [9.7, -15.4, 0.6])
  part(drive.stick)
  drive.sink.position.z = 0.28
  part(drive.sink)
  part(drive.foil, false)
  const m2Screw = actor(rig, screw(m, 0.26, 0.5), [13.8, -15.4, 0.66])

  const brackets = [-4.2, 4.2].map((y) =>
    actor(rig, bracket(m), [SX, SY + y, 0.16])
  )
  const bracketScrews = (
    [
      [-2.9, 4.2],
      [2.9, -4.2],
      [2.9, 4.2],
      [-2.9, -4.2],
    ] as const
  ).map(([x, y]) => actor(rig, screw(m, 0.36, 0.9), [SX + x, SY + y, 1.56]))
  const lead = actor(rig, fanLead(m), [14.58, -1, 0.3])
  const hints = [RAM_X[1], RAM_X[3]].map((x) =>
    actor(rig, new THREE.Mesh(box(0.8, 13.8, 1.5, 0.1), s.hint), [
      x,
      -8.9,
      0.85,
    ])
  )
  const plugs = {
    power: actor(
      rig,
      panelPlug(m, "PWR_SW", "#1c2022", 1),
      [20.635, -29.2, 0.36]
    ),
    reset: actor(
      rig,
      panelPlug(m, "RESET", "#2563c9", -1),
      [20.635, -29.454, 0.36]
    ),
    hdd: actor(
      rig,
      panelPlug(m, "HDD_LED", "#c8201f", -1),
      [20.127, -29.454, 0.36]
    ),
    led: actor(
      rig,
      panelPlug(m, "PWR_LED", "#1f9d55", 1),
      [20.127, -29.2, 0.36]
    ),
  }
  const arrows = [-3.6, 0, 3.6, -3.6, 0, 3.6].map((y) =>
    actor(rig, airArrow(s), [SX, SY + y, 10])
  )
  const rigTool = driver(m, s)
  const tool = actor(rig, rigTool.group)
  part(rigTool.turn)

  // ---------- Gehäuse
  const shell = tower(m)
  rotors.push(...shell.rotors)
  const caseBody = actor(pc, shell.group)
  const glass = actor(pc, shell.glass)
  const cover = actor(pc, shell.cover)
  part(shell.shield)
  part(shell.backPanel)
  part(shell.lid)
  part(shell.shelf)
  shell.covers.forEach((item) => part(item, false))
  const power = psu(m)
  rotors.push(...power.rotors)
  const supply = actor(pc, power.group, [-HX + 7.8, -HY + 5.3, -0.9])
  const supplyScrews = (
    [
      [7, 3.85],
      [-7, -3.85],
      [-7, 3.85],
      [7, -3.85],
    ] as const
  ).map(([z, y]) => {
    const item = screw(m, 0.36, 0.7)
    item.rotation.y = -Math.PI / 2
    return actor(pc, item, [-HX - 0.26, -HY + 5.3 + y, -0.9 + z])
  })
  const looms = cables(m)
  const loom = actor(pc, looms.group)
  ;[looms.atx, looms.eps, looms.gpu].forEach((item) => part(item, false))
  // Rastclips, an ihnen erkennt man die richtige Richtung
  add(
    looms.atx,
    box(0.3, 1.5, 1.2, 0.06),
    m.black,
    -HX + 1.6 + 22.32,
    HY - 3.6 - 9,
    -HZ + 3.4 + 1.5
  )
  add(
    looms.eps,
    box(0.9, 0.22, 1.1, 0.05),
    m.black,
    -HX + 1.6 + 4.9,
    HY - 3.6 - 1.58,
    -HZ + 3.4 + 1.45
  )
  add(
    looms.gpu,
    box(1, 0.2, 1.3, 0.05),
    m.black,
    -HX + 1.6 + 16,
    HY - 3.6 - 17.62,
    -HZ + 3.4 + 13.7
  )
  const card = gpu(m)
  rotors.push(...card.rotors)
  card.group.rotation.x = Math.PI / 2
  const graphics = actor(pc, card.group, [
    -HX + 0.4,
    HY - 3.6 + SLOT_Y,
    -HZ + 4.5,
  ])
  const cardScrews = [0, 1].map((i) =>
    actor(pc, screw(m, 0.34, 0.6), [
      -HX + 0.7,
      HY - 22.7 - i * 2.05,
      -HZ + 15.2,
    ])
  )
  const back = rearLoom(m, s, [HX, HY, HZ])
  const rear = actor(pc, back.group)
  back.ties.forEach((item) => part(item))
  const video = actor(pc, videoPlug(m, s), [-HX - 0.5, HY - 22.65, -HZ + 6.5])
  const cord = actor(pc, powerCord(m), [-HX - 1.4, -HY + 3.1, 3.5])
  const good = actor(pc, badge(s, true), [-HX - 1.2, HY - 22.65, -HZ + 13.8])
  const bad = actor(pc, badge(s, false), [-HX - 1.2, HY - 11, -HZ + 1.2])
  for (const item of [good, bad]) {
    item.rotation.y = -Math.PI / 2
    homes.get(item)!.rotation.copy(item.rotation)
  }
  const caseTool = driver(m, s)
  const tool2 = actor(pc, caseTool.group)
  part(caseTool.turn)

  // ---------- Rundherum
  const packing = actor(space, carton(s))
  packing.rotation.x = FLAT
  homes.get(packing)!.rotation.copy(packing.rotation)
  const screen = monitor(m)
  const desk = actor(space, new THREE.Group())
  screen.group.position.set(34, 0, -16)
  screen.group.rotation.y = -0.22
  const keys = keyboard(m)
  keys.position.set(30, 0, 18)
  keys.rotation.y = -0.1
  const mouse_ = mouse(m)
  mouse_.position.set(57, 0, 19)
  mouse_.rotation.y = -0.15
  desk.add(screen.group, keys, mouse_)

  // Ausgelegte Teile für den ersten Schritt, teilen sich Formen und Farben
  const layout = actor(space, new THREE.Group())
  const lay = (item: THREE.Object3D, at: P3, rotation: P3 = [FLAT, 0, 0]) => {
    const copy = item.clone(true)
    copy.traverse((child) => {
      const home = homes.get(item)
      if (child === copy || home) child.visible = true
    })
    copy.position.set(...at)
    copy.rotation.set(...rotation)
    const holder = new THREE.Group()
    holder.add(copy)
    layout.add(holder)
    return holder
  }
  const laid: THREE.Object3D[] = []

  const reset = () => {
    for (const [item, home] of homes) {
      item.position.copy(home.position)
      item.rotation.copy(home.rotation)
      item.scale.copy(home.scale)
      item.visible = home.visible
    }
    frame.rotation.set(0, 0, 0)
    rig.rotation.set(0, 0, 0)
    pc.position.set(0, 0, 0)
  }

  /** Grundstellung: Werkbank, liegendes oder stehendes Gehäuse */
  const stage = (kind: "bank" | "liegend" | "stehend") => {
    if (kind === "bank") {
      frame.rotation.x = FLAT
      frame.position.set(0, 0, 0)
      rig.position.set(-12.2, 15.25, 5.4)
      packing.visible = true
    } else {
      rig.position.set(-HX + 1.6, HY - 3.6, -HZ + 3.4)
      tilt(kind === "liegend" ? 1 : 0)
    }
  }
  /** 0 steht auf den Füßen, 1 liegt auf der Rückseite */
  const tilt = (k: number) => {
    frame.rotation.x = FLAT * k
    frame.position.set(
      0,
      THREE.MathUtils.lerp(HY + 2.5, HZ + 0.4, k) + Math.sin(k * Math.PI) * 5,
      0
    )
  }

  reset()
  // Gehäuse mit Scheibe, Board und so weiter als Kopien auslegen
  const whole = new THREE.Group()
  whole.add(
    shell.group.clone(true),
    shell.glass.clone(true),
    shell.cover.clone(true)
  )
  whole.traverse((child) => (child.visible = true))
  whole.children[0].visible = true
  laid.push(
    lay(whole, [-41, HY + 2.5, -22], [0, 0.45, 0]),
    lay(model.group, [-13, 0.1, -32]),
    lay(chip, [24, 0.05, -27]),
    lay(tall.group, [41, 0, -24]),
    (() => {
      const pair = new THREE.Group()
      for (const i of [0, 1]) {
        const stick = sticks[0].clone(true)
        stick.visible = true
        stick.matrixAutoUpdate = false
        stick.matrix
          .makeBasis(
            new THREE.Vector3(0, 1, 0),
            new THREE.Vector3(0, 0, 1),
            new THREE.Vector3(1, 0, 0)
          )
          .setPosition(i * 6.5, 0.35, 0)
        pair.add(stick)
      }
      pair.position.set(20, 0, -4)
      layout.add(pair)
      return pair
    })(),
    lay(m2, [41, 0.1, 0]),
    lay(graphics, [-17, 0.7, 24]),
    lay(supply, [30, 4.4, 21], [0, -0.35, 0]),
    lay(tool, [-52, 1.45, 24], [0, Math.PI / 2, 0.25])
  )

  return {
    m,
    s,
    space,
    frame,
    rig,
    pc,
    rotors,
    reset,
    stage,
    tilt,
    layout,
    laid,
    packing,
    board,
    socket: { frame: model.frame, lever: model.lever, cap: model.cap },
    latches: model.latches,
    boardScrews: model.screws,
    cpu: chip,
    blob,
    paste,
    plunger: tubeTool.plunger,
    cooler: tower_,
    coolerFan: tall.front,
    coolerFoil: tall.foil,
    coolerScrews: tall.screws,
    ram: sticks,
    ssd: m2,
    stick: drive.stick,
    sink: drive.sink,
    sinkFoil: drive.foil,
    m2Screw,
    brackets,
    bracketScrews,
    lead,
    hints,
    plugs,
    arrows,
    tool,
    caseBody,
    glass,
    cover,
    shield: shell.shield,
    backPanel: shell.backPanel,
    lid: shell.lid,
    shelf: shell.shelf,
    covers: shell.covers,
    psu: supply,
    psuScrews: supplyScrews,
    loom,
    atx: looms.atx,
    eps: looms.eps,
    gpuCable: looms.gpu,
    gpu: graphics,
    cardScrews,
    rear,
    runs: back.runs,
    ties: back.ties,
    video,
    cord,
    good,
    bad,
    tool2,
    desk,
    screen,
    holes: HOLES,
  }
}

export type World = ReturnType<typeof createWorld>

import * as THREE from "three"

import {
  COOLER_NUTS,
  cpu,
  HOLES,
  mainboard,
  ram,
  RAM_X,
  SLOT_Y,
  SOCKET,
  ssd,
} from "../board"
import { CASE, MOUNT, SLOT_PITCH, SLOT_TOP, tower } from "../case"
import { clearFade, ramp, setFade } from "../fade"
import type { Rotor } from "../fans"
import { box, type Materials, plate, screw, setGlow, shapeOf } from "../kit"
import {
  type CableId,
  cables,
  type CableState,
  cooler,
  gpu,
  psu,
  PSU_HOLES,
} from "../parts"

import { ghost, type Glow } from "./highlight"
import {
  airArrow,
  badge,
  bracket,
  carton,
  createWorkshopMaterials,
  driver,
  fanLead,
  frontAudioPlug,
  frontUsbPlug,
  keyboard,
  LEADS,
  monitor,
  mouse,
  panelPlug,
  powerCord,
  strapSet,
  strayLead,
  syringe,
  videoPlug,
} from "./props"
import { table } from "./table"

type P3 = [number, number, number]
export const [HX, HY, HZ] = [CASE.x / 2, CASE.y / 2, CASE.z / 2]
const FLAT = -Math.PI / 2
const [SX, SY] = SOCKET
/** Standplatz des Gehäuses und des Mainboard-Kartons auf der Platte */
export const CASE_AT: P3 = [-53, 0, -14]
const BENCH_AT: P3 = [-12.2, 5.4, -23.25]

type Pose = {
  position: THREE.Vector3
  quaternion: THREE.Quaternion
  scale: THREE.Vector3
  visible: boolean
}
type Actor = THREE.Object3D
type Park = { position: THREE.Vector3; quaternion: THREE.Quaternion }
export type Snapshot = {
  poses: Map<Actor, Pose & { parked: boolean }>
  values: Values
  /** Lage des Boards im Gehäuse, sobald es eingebaut ist */
  seat: Park | null
}
/** Zustände, die keine Lage sind */
type Values = {
  /** Schutzfolien: 0 klebt, 1 ist abgezogen */
  sinkFilm: number
  coolerFilm: number
  glow: number
  /** Selbsttest auf dem Board, siehe `postPanel` */
  post: number
  /** Kabel hinter dem Träger: 0 hängen in Schlaufen, 1 sind gebündelt */
  tidy: number
} & Record<`${CableId}${"Grow" | "Feed" | "Plug"}`, number>
const CABLES = ["atx", "eps", "gpu"] as const
const START: Values = {
  sinkFilm: 0,
  coolerFilm: 0,
  glow: 0,
  tidy: 0,
  post: 0,
  atxGrow: 0,
  atxFeed: 0,
  atxPlug: 0,
  epsGrow: 0,
  epsFeed: 0,
  epsPlug: 0,
  gpuGrow: 0,
  gpuFeed: 0,
  gpuPlug: 0,
}

const quat = (x: number, y = 0, z = 0) =>
  new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z))
const basis = (x: P3, y: P3, z: P3) =>
  new THREE.Quaternion().setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(
      new THREE.Vector3(...x),
      new THREE.Vector3(...y),
      new THREE.Vector3(...z)
    )
  )

/**
 * Eine durchgehende Werkstatt: Alle Teile liegen von Anfang an auf der Platte
 * und wandern Schritt für Schritt an ihren Platz. `rig` ist das Mainboard mit
 * allem darauf, `pc` das Gehäuse. Jede Pose hängt nur von Schritt und Zeit ab,
 * so lässt sich frei vor- und zurückspulen. Was ein Schritt nicht einbaut,
 * liegt an seinem Parkplatz.
 */
export const createWorld = (m: Materials) => {
  const s = createWorkshopMaterials()
  const space = new THREE.Group()
  /** Dreht das Gehäuse auf der Platte */
  const base = new THREE.Group()
  base.position.set(...CASE_AT)
  const frame = new THREE.Group()
  const rig = new THREE.Group()
  const pc = new THREE.Group()
  space.add(table(), base, rig)
  base.add(frame)
  frame.add(pc)
  const rotors: Rotor[] = []
  const actors: Actor[] = []
  const homes = new Map<Actor, Pose>()
  const parks = new Map<Actor, Park>()
  const parked = new Set<Actor>()
  const values: Values = { ...START }
  /** Was gerade hervorgehoben wird, jeder Schritt füllt das neu */
  const glows: Glow[] = []
  const glow = (power: number, ...items: Actor[]) => {
    if (power > 0.01)
      for (const item of items) glows.push({ item, power, skip: parked })
  }

  const actor = <T extends Actor>(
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
      quaternion: item.quaternion.clone(),
      scale: item.scale.clone(),
      visible,
    })
    actors.push(item)
    return item
  }
  /** Teil eines Modells, behält seine Lage */
  const part = <T extends Actor>(item: T, visible = true): T =>
    actor(item.parent!, item, item.position.toArray() as P3, visible)

  // Reihenfolge zählt beim Mischen: erst das Gehäuse, dann das Board darin
  for (const item of [base, frame, pc, rig])
    actor(item.parent!, item, item.position.toArray() as P3, true)

  // ---------- Mainboard und alles darauf
  const model = mainboard(m)
  actor(rig, model.group, [0, 0, 0], true)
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
  tall.clips.forEach((item) => part(item))
  part(tall.foil, true)
  tall.screws.forEach((item) => part(item))

  const sticks = [RAM_X[1], RAM_X[3]].map((x) =>
    actor(rig, ram(m), [x, -8.9, 0.45])
  )
  const drive = ssd(m)
  drive.group.position.set(9.7, -15.4, 0.6)
  rig.add(drive.group)
  part(drive.stick, false)
  drive.sink.position.z = 0.28
  part(drive.sink, false)
  part(drive.foil, true)
  const m2Screw = actor(rig, screw(m, 0.26, 0.5), [13.8, -15.4, 0.66])

  const brackets = [-4.2, 4.2].map((y) =>
    actor(rig, bracket(m), [SX, SY + y, 0.16])
  )
  // Reihenfolge der Schrauben: erst eine Seite, dann gegenüber
  const bracketScrews = [1, 2, 3, 0].map((i) =>
    actor(rig, screw(m, 0.36, 0.9), [...COOLER_NUTS[i], 1.56])
  )
  const leads = LEADS.map(({ at, way }) => actor(rig, fanLead(m, way), at))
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
  // Vorn am Gehäuse: USB und Audio, nur im Suchbild zu sehen
  const frontUsb = actor(rig, frontUsbPlug(m), [21.727, -16.043, 0.36])
  const frontAudio = actor(rig, frontAudioPlug(m), [2.308, -29.327, 0.36])
  // Ein Kabel, das im Suchbild vor dem vorderen Kühlerlüfter hängt. Es sitzt
  // am Board statt am Kühler, so bleibt es vorn, auch wenn der Kühler im
  // Suchbild verdreht ist.
  const stray = strayLead(m)
  const strayLoose = actor(rig, stray.loose, [SX, SY, 0.93])
  const strayNeat = actor(rig, stray.neat, [SX, SY, 0.93])
  // Je drei Bahnen: kühl hinein, warm hinaus
  const arrows = [false, true].map((warm) =>
    Array.from({ length: 9 }, () => actor(rig, airArrow(s, warm), [SX, SY, 10]))
  )

  // ---------- Gehäuse
  const shell = tower(m)
  rotors.push(...shell.rotors)
  actor(pc, shell.group, [0, 0, 0], true)
  const glass = actor(pc, shell.glass)
  const cover = actor(pc, shell.cover)
  part(shell.shield, false)
  part(shell.backPanel)
  part(shell.lid)
  part(shell.shelf, false)
  shell.covers.forEach((item) => part(item, false))
  const power = psu(m)
  rotors.push(...power.rotors)
  const PSU_AT: P3 = [-HX + 7.8, -HY + 5.3, -0.9]
  const supply = actor(pc, power.group, PSU_AT)
  // Über Kreuz: oben links, unten rechts, oben rechts, unten links
  const supplyScrews = [1, 2, 0, 3].map((i) => {
    const [z, y] = PSU_HOLES[i]
    const item = screw(m, 0.36, 0.7)
    item.rotation.y = -Math.PI / 2
    return actor(pc, item, [-HX - 0.26, PSU_AT[1] + y, PSU_AT[2] + z])
  })
  const looms = cables(m)
  pc.add(looms.group)
  const cable = (id: CableId, { grow, feed, plug }: CableState) => {
    values[`${id}Grow`] = grow
    values[`${id}Feed`] = feed
    values[`${id}Plug`] = plug
  }
  const card = gpu(m)
  rotors.push(...card.rotors)
  card.group.rotation.x = Math.PI / 2
  const graphics = actor(pc, card.group, [
    -HX + 0.4,
    MOUNT[1] + SLOT_Y,
    MOUNT[2] + 1.1,
  ])
  const cardScrews = [0, 1].map((i) =>
    actor(pc, screw(m, 0.34, 0.6), [
      -HX + 0.72,
      SLOT_TOP - i * SLOT_PITCH,
      -HZ + 15.34,
    ])
  )
  const straps = strapSet(m, s)
  straps.group.position.set(...MOUNT)
  pc.add(straps.group)
  straps.ties.forEach((item) => part(item, false))
  const portY = MOUNT[1] + SLOT_Y - 0.55
  const video = actor(pc, videoPlug(m, s), [-HX - 0.45, portY, MOUNT[2] + 3.6])
  const cord = actor(pc, powerCord(m), [-HX - 1.2, PSU_AT[1] - 2.75, 3.2])
  const good = actor(pc, badge(s, true), [-HX - 1.2, portY, -HZ + 1.4])
  const bad = actor(pc, badge(s, false), [-HX - 1.2, HY - 8.5, -HZ + 1.2])
  for (const item of [good, bad]) {
    item.rotation.y = -Math.PI / 2
    homes.get(item)!.quaternion.copy(item.quaternion)
  }

  // ---------- Stellen, die nur als Umriss aufleuchten
  const spot = (
    parent: THREE.Object3D,
    geometry: THREE.BufferGeometry,
    at: P3 = [0, 0, 0]
  ) => {
    const item = ghost(geometry)
    item.position.set(...at)
    parent.add(item)
    return item
  }
  const corner = (k: number) =>
    plate(
      shapeOf([
        [0, 0],
        [k, 0],
        [0, k],
      ]),
      0.03,
      0
    )
  const spots = {
    cpuCorner: spot(chip, corner(0.5), [-1.98, -1.98, 0.14]),
    socketCorner: spot(rig, corner(0.42), [SX - 2.34, SY - 2.34, 0.55]),
    posts: new THREE.Group(),
    slotLatch: spot(rig, box(0.9, 0.9, 1.3, 0.1), [15.35, -18, 0.85]),
    button: spot(shell.lid, new THREE.CylinderGeometry(0.95, 0.95, 0.3, 40), [
      HX - 1.2,
      HY + 0.8,
      HZ - 2.4,
    ]),
  }
  pc.add(spots.posts)
  for (const [x, y] of HOLES)
    spot(
      spots.posts,
      new THREE.CylinderGeometry(0.36, 0.36, 0.5, 6).rotateX(Math.PI / 2),
      [MOUNT[0] + x, MOUNT[1] + y, MOUNT[2] - 0.22]
    )

  // ---------- Rundherum
  const packing = actor(space, carton(s), [0, 0, -8], true)
  packing.rotation.x = FLAT
  homes.get(packing)!.quaternion.copy(packing.quaternion)
  const handTool = driver(m, s)
  const tool = actor(space, handTool.group)
  part(handTool.turn)
  const screen = monitor(m)
  const desk = actor(space, new THREE.Group())
  screen.group.position.set(8, 0, -60)
  screen.group.rotation.y = -0.16
  const keys = keyboard(m)
  keys.position.set(2, 0, -33)
  const mouse_ = mouse(m)
  mouse_.position.set(27, 0, -32)
  mouse_.rotation.y = -0.15
  desk.add(screen.group, keys, mouse_)

  // ---------- Lage setzen und umrechnen
  const matrix = new THREE.Matrix4()
  const inverse = new THREE.Matrix4()
  const spare = new THREE.Vector3()
  const setWorld = (
    item: Actor,
    position: THREE.Vector3,
    quaternion: THREE.Quaternion
  ) => {
    item.parent!.updateWorldMatrix(true, false)
    inverse.copy(item.parent!.matrixWorld).invert()
    matrix
      .compose(position, quaternion, spare.set(1, 1, 1))
      .premultiply(inverse)
    const scale = item.scale.clone()
    matrix.decompose(item.position, item.quaternion, spare)
    item.scale.copy(scale)
  }
  const getWorld = (item: Actor): Park => {
    item.updateWorldMatrix(true, false)
    const pose = {
      position: new THREE.Vector3(),
      quaternion: new THREE.Quaternion(),
    }
    item.matrixWorld.decompose(pose.position, pose.quaternion, spare)
    return pose
  }

  let seat: Park | null = null
  /** Was gerade überblendet ist; zu Beginn jedes Bilds wieder deckend */
  const faded = new Set<THREE.Object3D>()
  /** Blendet ein Teil weich ein (1) oder aus (0) */
  const fade = (item: THREE.Object3D, amount: number) => {
    setFade(item, amount)
    if (amount < 0.997) faded.add(item)
  }
  const reset = () => {
    for (const item of faded) clearFade(item)
    faded.clear()
    seat = null
    for (const [item, home] of homes) {
      item.position.copy(home.position)
      item.quaternion.copy(home.quaternion)
      item.scale.copy(home.scale)
      item.visible = home.visible
    }
    parked.clear()
    Object.assign(values, START)
    glows.length = 0
    tilt(0)
    bench()
  }

  /** 0 steht auf den Füßen, 1 liegt auf der Rückseite */
  const tilt = (k: number) => {
    frame.rotation.set(FLAT * k, 0, 0)
    frame.position.set(
      0,
      THREE.MathUtils.lerp(HY + 2.5, HZ + 0.2, k) + Math.sin(k * Math.PI) * 5,
      0
    )
  }
  /** Board liegt auf dem Karton */
  const bench = () => {
    rig.position.set(...BENCH_AT)
    rig.rotation.set(FLAT, 0, 0)
  }
  /** Board sitzt im Gehäuse, um `offset` und `swing` daneben beim Einsetzen */
  const mount = (offset: P3 = [0, 0, 0], swing = 0) => {
    seat = {
      position: new THREE.Vector3(...MOUNT).add(new THREE.Vector3(...offset)),
      quaternion: quat(0, swing),
    }
    sit(seat)
  }
  /** Das Board folgt dem Gehäuse, auch wenn es kippt oder sich dreht */
  const sit = ({ position, quaternion }: Park) => {
    pc.updateWorldMatrix(true, false)
    matrix
      .compose(position, quaternion, spare.set(1, 1, 1))
      .premultiply(pc.matrixWorld)
    matrix.decompose(rig.position, rig.quaternion, spare)
  }

  // ---------- Parkplätze
  /** Legt ein Teil gedreht ab: Mitte bei (x, z), Unterkante auf `lift` */
  const park = (
    item: Actor,
    [x, z]: [number, number],
    turn: THREE.Quaternion,
    lift = 0.05
  ) => {
    const shown: Actor[] = []
    let up: Actor | null = item
    while (up) {
      if (!up.visible) shown.push(up)
      up.visible = true
      up = up.parent
    }
    setWorld(item, new THREE.Vector3(), turn)
    item.updateWorldMatrix(true, true)
    const bounds = new THREE.Box3().setFromObject(item, true)
    const middle = bounds.getCenter(new THREE.Vector3())
    parks.set(item, {
      position: new THREE.Vector3(
        x - middle.x,
        lift - bounds.min.y,
        z - middle.z
      ),
      quaternion: turn.clone(),
    })
    shown.forEach((entry) => (entry.visible = false))
  }
  reset()
  space.updateMatrixWorld(true)
  const lying = quat(FLAT)
  const onSide = basis([0, 1, 0], [1, 0, 0], [0, 0, -1])
  park(chip, [30, -25], lying)
  park(tower_, [48, -23], lying)
  park(tall.front, [68, -26], lying)
  park(sticks[0], [33, -10], onSide)
  park(sticks[1], [33, -4], onSide)
  park(drive.stick, [50, -6], lying)
  park(drive.sink, [50, -2], lying)
  park(brackets[0], [29, 4], lying)
  park(brackets[1], [29, 7], lying)
  park(paste, [46, 6], quat(0, Math.PI / 2))
  park(graphics, [46, 24], lying)
  park(supply, [70, 1], quat(0, -0.35))
  park(tool, [-30, 24], quat(0, Math.PI / 2, 0.25))
  park(shell.shield, [23, 14], basis([0, -1, 0], [1, 0, 0], [0, 0, 1]))
  park(glass, [-53, -84], lying)
  park(cover, [-53, -84], lying, 1)
  park(shell.shelf, [-53, -84], quat(0), 1.6)
  shell.covers.forEach((item, i) =>
    park(item, [-28, 34 + i * 3], basis([0, -1, 0], [0, 0, -1], [1, 0, 0]))
  )
  /** Das Board selbst liegt anfangs vorn auf der Matte */
  const boardPark: Park = {
    position: new THREE.Vector3(-12.2, 0.75, 14),
    quaternion: quat(FLAT),
  }

  /** Was der Schritt nicht einbaut, liegt an seinem Platz */
  const settle = () => {
    for (const [item, pose] of parks)
      if (!item.visible) {
        item.visible = true
        setWorld(item, pose.position, pose.quaternion)
        parked.add(item)
      }
  }
  /** Führt ein Teil vom Parkplatz im Bogen an die eben gesetzte Lage */
  const bring = (item: Actor, k: number, arc = 12) => {
    const from = item === rig ? boardPark : parks.get(item)
    if (!from || k >= 1) return
    const to = getWorld(item)
    item.visible = true
    setWorld(
      item,
      from.position
        .clone()
        .lerp(to.position, k)
        .add(new THREE.Vector3(0, Math.sin(k * Math.PI) * arc, 0)),
      from.quaternion.clone().slerp(to.quaternion, k)
    )
  }

  /** Lage einer Schraube, um `rise` aus dem Gewinde gehoben */
  const above = (item: Actor, rise: number): Park => {
    const home = homes.get(item)!
    item.parent!.updateWorldMatrix(true, false)
    const turn = new THREE.Quaternion()
    item.parent!.matrixWorld.decompose(new THREE.Vector3(), turn, spare)
    turn.multiply(home.quaternion)
    return {
      position: home.position
        .clone()
        .applyMatrix4(item.parent!.matrixWorld)
        .add(new THREE.Vector3(0, 0, rise).applyQuaternion(turn)),
      quaternion: turn,
    }
  }

  /** Kurzes Aufleuchten ab `from` */
  const flash = (t: number, from: number, hold = 0.35) => {
    const k = t - from
    if (k < -0.15 || k > hold + 1.1) return 0
    if (k < 0.1) return (k + 0.15) / 0.25
    return k < hold ? 1 : Math.max(0, 1 - (k - hold) / 1.1) ** 1.5
  }

  type Job = {
    from: number
    to: number
    /** Lage der Werkzeugspitze, k läuft beim Drehen von 0 bis 1 */
    at: (k: number) => Park
    /** Schraube, die das Werkzeug mitbringt */
    item?: Actor
    turns?: number
  }
  const ease = (v: number) => {
    const k = THREE.MathUtils.clamp(v, 0, 1)
    return k * k * (3 - 2 * k)
  }
  /** Achse des Werkzeugs: aus dem Loch heraus */
  const axisOf = (pose: Park) =>
    new THREE.Vector3(0, 0, 1).applyQuaternion(pose.quaternion)

  /**
   * Weg von Loch zu Loch: erst gerade heraus, bis die Spitze frei ist, dann
   * im Bogen hinüber und gerade hinein. Die Ecken sind gerundet, und über den
   * ganzen Weg läuft das Tempo weich an und aus. So fährt die Klinge nie quer
   * durch den Kühler.
   */
  const hop = (
    from: Park,
    to: Park,
    clear: number,
    c: number,
    /** Aus einem Loch heraus oder in eines hinein; der Ablageplatz zählt nicht */
    { out = true, into = true } = {}
  ): Park => {
    const corners = [from.position.clone()]
    if (out)
      corners.push(from.position.clone().addScaledVector(axisOf(from), clear))
    if (into)
      corners.push(to.position.clone().addScaledVector(axisOf(to), clear))
    corners.push(to.position.clone())
    const lens = corners
      .slice(1)
      .map((point, i) => point.distanceTo(corners[i]))
    const dense: THREE.Vector3[] = [corners[0].clone()]
    for (let i = 1; i < corners.length - 1; i++) {
      // Rundung: knapp die Hälfte der angrenzenden Stücke, an den Löchern
      // bleibt ein gerades Stück, damit die Klinge gerade heraus- und hineinfährt
      const r = Math.min(clear * 0.45, lens[i - 1] * 0.45, lens[i] * 0.45)
      const corner = corners[i]
      const start = corner
        .clone()
        .add(corners[i - 1].clone().sub(corner).setLength(r))
      const end = corner
        .clone()
        .add(corners[i + 1].clone().sub(corner).setLength(r))
      dense.push(start)
      for (let j = 1; j <= 12; j++) {
        const k = j / 12
        dense.push(
          start
            .clone()
            .multiplyScalar((1 - k) * (1 - k))
            .addScaledVector(corner, 2 * (1 - k) * k)
            .addScaledVector(end, k * k)
        )
      }
    }
    dense.push(corners[corners.length - 1].clone())
    const length = [0]
    for (let i = 1; i < dense.length; i++)
      length.push(length[i - 1] + dense[i].distanceTo(dense[i - 1]))
    const want = ease(c) * length[length.length - 1]
    let i = 1
    while (i < dense.length - 1 && length[i] < want) i++
    const span = length[i] - length[i - 1] || 1
    const position = dense[i - 1]
      .clone()
      .lerp(dense[i], (want - length[i - 1]) / span)
    // Gedreht wird nur im Bogen, solange die Spitze frei ist
    const turn = ease((c - 0.2) / 0.6)
    return {
      position,
      quaternion: from.quaternion.clone().slerp(to.quaternion, turn),
    }
  }

  /** Schraubendreher arbeitet eine Liste ab und geht danach zurück */
  const operate = (t: number, jobs: Job[], arc = 9) => {
    const rest = parks.get(tool)!
    const travel = 1
    let pose = rest
    let spin = 0
    for (const [i, job] of jobs.entries()) {
      const before = i ? jobs[i - 1].at(1) : rest
      const begin = Math.max(job.from - travel, i ? jobs[i - 1].to : -9)
      if (t < begin) break
      const raw = THREE.MathUtils.clamp((t - begin) / (job.from - begin), 0, 1)
      const come = ease(raw)
      // Drehen läuft weich an und weich aus, so wie die Schraube selbst
      const k = ease((t - job.from) / (job.to - job.from))
      const goal = job.at(k)
      pose = raw >= 1 ? goal : hop(before, goal, arc, raw, { out: i > 0 })
      spin = k * Math.PI * 2 * (job.turns ?? 4)
      if (job.item) {
        // Die Schraube erscheint am Bit, weich statt schlagartig
        job.item.visible = true
        const size = ease((come - 0.3) / 0.45)
        setWorld(
          job.item,
          pose.position
            .clone()
            .add(
              new THREE.Vector3(0, 0, -0.16).applyQuaternion(pose.quaternion)
            ),
          pose.quaternion
        )
        job.item.rotateZ(spin)
        job.item.scale.setScalar(0.7 + 0.3 * size)
        fade(job.item, size)
      }
    }
    const last = jobs[jobs.length - 1]
    if (t > last.to) {
      const go = THREE.MathUtils.clamp((t - last.to) / 1.2, 0, 1)
      pose = hop(last.at(1), rest, arc, go, { into: false })
    }
    // Kurz aufleuchten, sobald eine Schraube sitzt
    for (const { item, to } of jobs) if (item) glow(flash(t, to), item)
    tool.visible = true
    setWorld(tool, pose.position, pose.quaternion)
    tool.rotateZ(spin)
  }
  /** Schrauben nacheinander eindrehen */
  const drive_ = (
    t: number,
    items: Actor[],
    start: number,
    pace = 1.9,
    rise = 1.5
  ) =>
    operate(
      t,
      items.map((item, i) => ({
        from: start + i * pace,
        to: start + i * pace + pace * 0.5,
        item,
        at: (k) => above(item, rise * (1 - k) + 0.16),
      }))
    )

  /** Folien und Licht nach den Werten stellen */
  const apply = () => {
    drive.peel(values.sinkFilm)
    drive.foil.visible = values.sinkFilm < 0.995
    tall.peel(values.coolerFilm)
    tall.foil.visible = values.coolerFilm < 0.995
    for (const id of CABLES) {
      const state = {
        grow: values[`${id}Grow`],
        feed: values[`${id}Feed`],
        plug: values[`${id}Plug`],
      }
      looms[id].group.visible = state.grow > 0.001
      if (state.grow > 0.001) looms[id].set(state, values.tidy)
    }
    setGlow(m, values.glow)
    model.post(Math.round(values.post))
  }

  const snapshot = (): Snapshot => ({
    poses: new Map(
      actors.map((item) => [
        item,
        {
          position: item.position.clone(),
          quaternion: item.quaternion.clone(),
          scale: item.scale.clone(),
          visible: item.visible,
          parked: parked.has(item),
        },
      ])
    ),
    values: { ...values },
    seat,
  })
  /** Mischt die aktuelle Lage mit einer früheren: 0 ist früher, 1 ist jetzt */
  const mix = (old: Snapshot, k: number) => {
    for (const item of actors) {
      const was = old.poses.get(item)!
      if (item === rig && seat && old.seat) {
        sit({
          position: old.seat.position.clone().lerp(seat.position, k),
          quaternion: old.seat.quaternion.clone().slerp(seat.quaternion, k),
        })
        continue
      }
      if (was.parked && parked.has(item)) {
        const pose = parks.get(item)!
        setWorld(item, pose.position, pose.quaternion)
        continue
      }
      if (!was.visible && !item.visible) continue
      if (was.visible && item.visible) {
        item.position.lerpVectors(was.position, item.position, k)
        // Wer zwischen Tisch und PC wechselt, wird im Bogen getragen
        if (was.parked !== parked.has(item)) {
          item.parent!.updateWorldMatrix(true, false)
          spare
            .set(0, Math.sin(k * Math.PI) * 14, 0)
            .applyQuaternion(
              item.parent!.getWorldQuaternion(new THREE.Quaternion()).invert()
            )
          item.position.add(spare)
        }
        item.quaternion.slerp(was.quaternion, 1 - k)
        item.scale.lerpVectors(was.scale, item.scale, k)
        continue
      }
      // Kleinteile und Kabel blenden weich ein oder aus, mit einem Hauch Größe
      const show = item.visible ? ramp(k, 0.3, 1) : 1 - ramp(k, 0, 0.6)
      if (!item.visible) {
        item.position.copy(was.position)
        item.quaternion.copy(was.quaternion)
        item.scale.copy(was.scale)
      }
      item.scale.multiplyScalar(0.94 + 0.06 * show)
      fade(item, show)
    }
    for (const key of Object.keys(values) as (keyof Values)[])
      values[key] = THREE.MathUtils.lerp(old.values[key], values[key], k)
  }

  reset()
  settle()
  apply()

  return {
    m,
    space,
    base,
    frame,
    rig,
    pc,
    rotors,
    actors,
    parks,
    values,
    reset,
    settle,
    apply,
    snapshot,
    mix,
    tilt,
    bench,
    mount,
    bring,
    fade,
    operate,
    drive: drive_,
    above,
    setWorld,
    getWorld,
    packing,
    socket: {
      frame: model.frame,
      lever: model.lever,
      cap: model.cap,
      catcher: model.catcher,
    },
    latches: model.latches,
    boardScrews: model.screws,
    cpu: chip,
    blob,
    paste,
    plunger: tubeTool.plunger,
    cooler: tower_,
    coolerFan: tall.front,
    coolerScrews: tall.screws,
    clips: tall.clips,
    sinkFoil: drive.foil,
    coolerFoil: tall.foil,
    ram: sticks,
    stick: drive.stick,
    sink: drive.sink,
    m2Screw,
    brackets,
    bracketScrews,
    leads,
    hints,
    plugs,
    frontUsb,
    frontAudio,
    strayLoose,
    strayNeat,
    arrows,
    glass,
    cover,
    shield: shell.shield,
    backPanel: shell.backPanel,
    shelf: shell.shelf,
    covers: shell.covers,
    psu: supply,
    psuScrews: supplyScrews,
    cable,
    cablePlugs: {
      atx: looms.atx.plug,
      eps: looms.eps.plug,
      gpu: looms.gpu.plug,
    },
    glows,
    glow,
    parked,
    flash,
    spots,
    gpu: graphics,
    cardScrews,
    ties: straps.ties,
    video,
    cord,
    good,
    bad,
    tool,
    desk,
    screen,
    holes: HOLES,
    /** Läuft in Echtzeit weiter, für Luftstrom und Lüfter */
    clock: 0,
  }
}

export type World = ReturnType<typeof createWorld>

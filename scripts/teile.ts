/**
 * Baut aus den Tabellen in daten/teile/<Datenstand>/ die Daten für die Seite.
 *
 *   pnpm teile            neuester Datenstand
 *   pnpm teile 2026-12    bestimmter Datenstand
 *
 * Jede Tabelle ist Tab-getrennt, erste Zeile die Spaltennamen. Jede Zeile
 * braucht eine Quelle (Spalte src), sonst bricht das Skript ab. Ergebnis:
 * src/data/teile/generiert/*.json, die eingecheckt werden. So baut die Seite
 * auch ohne dieses Skript.
 */
import fs from "fs"
import path from "path"

const ROOT = path.join(process.cwd(), "daten/teile")
const OUT = path.join(process.cwd(), "src/data/teile/generiert")

const stand =
  process.argv[2] ??
  fs
    .readdirSync(ROOT)
    .filter((name) => /^\d{4}-\d{2}$/.test(name))
    .sort()
    .at(-1)
if (!stand) throw new Error("Kein Datenstand in daten/teile gefunden")
const DIR = path.join(ROOT, stand)

type Row = Record<string, string>
const problems: string[] = []

const read = (file: string): Row[] => {
  const full = path.join(DIR, file)
  if (!fs.existsSync(full)) return []
  const [head, ...lines] = fs
    .readFileSync(full, "utf-8")
    .split(/\r?\n/)
    .filter((line) => line.trim())
  const keys = head.split("\t").map((key) => key.trim())
  return lines.map((line, i) => {
    const cells = line.split("\t")
    const row: Row = { _line: `${file}:${i + 2}` }
    keys.forEach((key, k) => (row[key] = (cells[k] ?? "").trim()))
    if (!/^https:\/\//.test(row.src ?? ""))
      problems.push(`${row._line}: Quelle fehlt oder ist keine https-Adresse`)
    return row
  })
}

const num = (value: string | undefined) => {
  if (!value) return undefined
  const n = Number(value.replace(",", "."))
  return Number.isFinite(n) ? n : undefined
}
const list = (value: string | undefined) =>
  value
    ? value
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean)
    : []
const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[™®]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
/** Leere Felder fallen weg, damit das JSON klein bleibt */
const clean = <T extends object>(entry: T) =>
  Object.fromEntries(
    Object.entries(entry).filter(
      ([, value]) =>
        value !== undefined &&
        value !== "" &&
        !(Array.isArray(value) && !value.length)
    )
  ) as T

const unique = <T extends { id: string }>(entries: T[], what: string) => {
  const seen = new Set<string>()
  return entries.filter((entry) => {
    if (seen.has(entry.id)) {
      problems.push(
        `${what}: doppelte Id ${entry.id}, zweite Zeile übersprungen`
      )
      return false
    }
    seen.add(entry.id)
    return true
  })
}

// ---------- Grafikchips
const chips = unique(
  read("chips.tsv").map((r) =>
    clean({
      id: r.id,
      name: r.name,
      hersteller: r.vendor,
      serie: r.series,
      shader: num(r.shader),
      boostGhz: num(r.boostGhz),
      vramGb: num(r.vramGb),
      vramTyp: r.vramTyp,
      busBit: num(r.busBit),
      watt: num(r.watt),
      netzteil: num(r.psu),
      stecker: r.stecker,
      src: r.src,
    })
  ),
  "chips"
)
const chipIds = new Set(chips.map(({ id }) => id))

// ---------- Grafikkarten
/** Stromanschluss in die Stufen, die der Planer prüft */
const plugOf = (power: string) => {
  const p = power.toLowerCase()
  if (/16-pin|12v-2x6|12vhpwr/.test(p)) return "12v-2x6"
  const eights = Number(p.match(/(\d)x 8-pin/)?.[1] ?? 0)
  const sixes = Number(p.match(/(\d)x 6-pin/)?.[1] ?? 0)
  const cables = eights + sixes
  if (!cables) return undefined
  return `${Math.min(3, cables)}x8`
}
const kartenIds = new Set<string>()
const karten = unique(
  read("karten.tsv").map((r) => {
    // Gleiche Namen bei verschiedenen Chips bekommen den Chip in die Id
    let id = slug(
      `${r.brand} ${r.name.replace(/GeForce RTX|AMD Radeon RX|Radeon RX|Intel Arc/gi, "")}`
    )
    if (kartenIds.has(id)) id = slug(`${r.brand} ${r.chip} ${r.name}`)
    kartenIds.add(id)
    const thickness = num(r.T)
    if (!chipIds.has(r.chip))
      problems.push(`${r._line}: Chip ${r.chip} fehlt in chips.tsv`)
    return clean({
      id: slug(
        `${r.brand} ${r.name.replace(/GeForce RTX|AMD Radeon RX|Radeon RX|Intel Arc/gi, "")}`
      ),
      chip: r.chip,
      name: r.name.replace(/[™®]/g, "").replace(/\s+/g, " ").trim(),
      brand: r.brand,
      length: num(r.L),
      height: num(r.H),
      thickness,
      slots:
        num(r.slots) ??
        (thickness ? Math.round((thickness / 20.32) * 10) / 10 : undefined),
      watt: num(r.watt),
      psu: num(r.psu),
      plug: plugOf(r.power ?? ""),
      stecker: r.power,
      src: r.src,
    })
  }),
  "karten"
).filter((card) => {
  if (card.length && card.height) return true
  problems.push(`karten: ${card.id} ohne Länge oder Höhe übersprungen`)
  return false
})

// ---------- Gehäuse
const gehaeuse = unique(
  read("gehaeuse.tsv").map((r) =>
    clean({
      id: r.id || slug(`${r.brand} ${r.name}`),
      name: r.name,
      brand: r.brand,
      boards: list(r.boards).map((board) =>
        board.toLowerCase().replace("-", "")
      ),
      gpuMax: num(r.gpuMax),
      gpuHinweis: r.gpuNote,
      coolerMax: num(r.coolerMax),
      coolerHinweis: r.coolerNote,
      psuMax: num(r.psuMax),
      psuForm: r.psuForm,
      radiator: clean({
        vorn: num(r.radFront),
        oben: num(r.radTop),
        seite: num(r.radSide),
        unten: num(r.radBottom),
      }),
      zweiKammern: r.twoChamber === "ja" || undefined,
      size:
        num(r.L) && num(r.W) && num(r.H)
          ? { l: num(r.L)!, w: num(r.W)!, h: num(r.H)! }
          : undefined,
      src: r.src,
    })
  ),
  "gehaeuse"
)

// ---------- Kühler
const kuehler = unique(
  read("kuehler.tsv").map((r) =>
    clean({
      id: r.id || slug(`${r.brand} ${r.name}`),
      name: r.name,
      brand: r.brand,
      typ: r.type === "aio" ? "aio" : "luft",
      height: num(r.height),
      width: num(r.width),
      depth: num(r.depth),
      fans: num(r.fans),
      fanSize: num(r.fanSize),
      radiator: num(r.radiator),
      radDicke: num(r.radThickness),
      ramFrei: num(r.ramClearance),
      sockets: list(r.sockets),
      tdp: num(r.tdp),
      src: r.src,
    })
  ),
  "kuehler"
)

// ---------- Netzteile
const netzteile = unique(
  read("netzteile.tsv").map((r) =>
    clean({
      id: r.id || slug(`${r.brand} ${r.name}`),
      name: r.name,
      brand: r.brand,
      watt: num(r.watt),
      form: r.form,
      length: num(r.length),
      width: num(r.width),
      height: num(r.height),
      atx: r.atx,
      pin12v2x6: num(r.pin12v2x6),
      pcie8: num(r.pcie8),
      effizienz: r.efficiency,
      modular: r.modular,
      src: r.src,
    })
  ),
  "netzteile"
)

// ---------- Prozessoren
const cpus = unique(
  [...read("cpus-amd.tsv"), ...read("cpus-intel.tsv")].map((r) =>
    clean({
      id: r.id,
      name: r.name,
      hersteller: r.vendor,
      sockel: r.socket,
      kerne: num(r.cores),
      pKerne: num(r.pcores),
      eKerne: num(r.ecores),
      threads: num(r.threads),
      baseGhz: num(r.baseGhz),
      boostGhz: num(r.boostGhz),
      cacheMb: num(r.l3Mb ?? r.cacheMb),
      tdp: num(r.tdp),
      maxWatt: num(r.ppt || r.maxTurbo),
      speicher: list(r.memory),
      grafik: r.igpu && r.igpu !== "nein" ? r.igpu : undefined,
      start: r.launch,
      src: r.src,
    })
  ),
  "cpus"
)

if (problems.length) {
  console.error(problems.join("\n"))
  if (problems.some((p) => p.includes("Quelle fehlt"))) process.exit(1)
}

fs.mkdirSync(OUT, { recursive: true })
const write = (name: string, data: unknown) =>
  fs.writeFileSync(path.join(OUT, `${name}.json`), JSON.stringify(data) + "\n")
write("stand", { stand })
write("chips", chips)
write("karten", karten)
write("gehaeuse", gehaeuse)
write("kuehler", kuehler)
write("netzteile", netzteile)
write("cpus", cpus)

console.log(
  `Datenstand ${stand}: ${chips.length} Chips, ${karten.length} Karten, ${gehaeuse.length} Gehäuse, ${kuehler.length} Kühler, ${netzteile.length} Netzteile, ${cpus.length} CPUs`
)

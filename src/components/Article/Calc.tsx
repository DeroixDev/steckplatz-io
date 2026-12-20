"use client"

import { type ReactNode, useState } from "react"

import Panel, { Pick, Range, Value } from "./Panel"

const de = (value: number, digits = 0) =>
  value.toLocaleString("de-DE", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })

const Result = ({ children }: { children: ReactNode }) => (
  <dl
    aria-live="polite"
    className="m-0 mt-5 grid grid-cols-2 gap-4 border-t pt-5 sm:grid-cols-3"
  >
    {children}
  </dl>
)
const Fields = ({ children }: { children: ReactNode }) => (
  <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">{children}</div>
)

const Strom = () => {
  const [play, setPlay] = useState(400)
  const [hours, setHours] = useState(2)
  const [idle, setIdle] = useState(70)
  const [rest, setRest] = useState(3)
  const [cents, setCents] = useState(37)
  const year = ((play * hours + idle * rest) * 365) / 1000
  return (
    <Panel
      title="Was kostet dein PC im Jahr?"
      note="37 Cent je Kilowattstunde war 2026 der Durchschnitt für Haushalte laut BDEW. Deinen Preis findest du auf der Stromrechnung."
    >
      <Fields>
        <Range
          label="Verbrauch beim Spielen"
          value={play}
          min={100}
          max={900}
          step={10}
          show={`${play} W`}
          onChange={setPlay}
        />
        <Range
          label="Spielzeit am Tag"
          value={hours}
          min={0}
          max={12}
          step={0.5}
          show={`${de(hours, 1)} Std.`}
          onChange={setHours}
        />
        <Range
          label="Verbrauch im Alltag"
          value={idle}
          min={20}
          max={200}
          step={5}
          show={`${idle} W`}
          onChange={setIdle}
        />
        <Range
          label="Alltag am Tag"
          value={rest}
          min={0}
          max={12}
          step={0.5}
          show={`${de(rest, 1)} Std.`}
          onChange={setRest}
        />
        <Range
          label="Strompreis"
          value={cents}
          min={20}
          max={50}
          show={`${cents} ct/kWh`}
          onChange={setCents}
        />
      </Fields>
      <Result>
        <Value label="Im Jahr" strong>
          {de((year * cents) / 100)} €
        </Value>
        <Value label="Im Monat">{de((year * cents) / 1200)} €</Value>
        <Value label="Energie">{de(year)} kWh</Value>
      </Result>
    </Panel>
  )
}

const SIZES = [450, 550, 650, 750, 850, 1000, 1200, 1600]
const Netzteil = () => {
  const [gpu, setGpu] = useState(250)
  const [cpu, setCpu] = useState(140)
  const base = gpu + cpu + 75
  const goal = base * 1.3
  return (
    <Panel
      title="Wie viel Watt braucht dein Netzteil?"
      note="Gerechnet mit 75 W für Board, RAM, Laufwerke und Lüfter und 30 Prozent Reserve. Nennt der Kartenhersteller mehr, gilt sein Wert."
    >
      <Fields>
        <Range
          label="Grafikkarte (Board Power)"
          value={gpu}
          min={0}
          max={600}
          step={10}
          show={`${gpu} W`}
          onChange={setGpu}
        />
        <Range
          label="CPU (höchste Leistungsaufnahme)"
          value={cpu}
          min={45}
          max={300}
          step={5}
          show={`${cpu} W`}
          onChange={setCpu}
        />
      </Fields>
      <Result>
        <Value label="Passende Größe" strong>
          {SIZES.find((size) => size >= goal - 25) ?? 1600} W
        </Value>
        <Value label="Last im Ernstfall">{base} W</Value>
        <Value label="Mit Reserve">{de(goal)} W</Value>
      </Result>
    </Panel>
  )
}

const FpsEuro = () => {
  const [a, setA] = useState([800, 100])
  const [b, setB] = useState([1000, 118])
  const score = ([price, fps]: number[]) => price / fps
  const best = score(a) <= score(b) ? "Karte A" : "Karte B"
  const row = (
    name: string,
    value: number[],
    set: (value: number[]) => void
  ) => (
    <div>
      <p className="m-0 mb-2 font-bold">{name}</p>
      <Range
        label="Preis"
        value={value[0]}
        min={150}
        max={2500}
        step={10}
        show={`${de(value[0])} €`}
        onChange={(n) => set([n, value[1]])}
      />
      <Range
        label="FPS im Test"
        value={value[1]}
        min={20}
        max={300}
        show={`${value[1]}`}
        onChange={(n) => set([value[0], n])}
      />
    </div>
  )
  return (
    <Panel
      title="Euro pro FPS vergleichen"
      note="Nimm für beide Karten die FPS aus demselben Test, in deiner Auflösung und mit denselben Einstellungen."
    >
      <Fields>
        {row("Karte A", a, setA)}
        {row("Karte B", b, setB)}
      </Fields>
      <Result>
        <Value label="Karte A">{de(score(a), 2)} € je FPS</Value>
        <Value label="Karte B">{de(score(b), 2)} € je FPS</Value>
        <Value label="Mehr fürs Geld" strong>
          {Math.abs(score(a) - score(b)) < 0.05 ? "Gleichstand" : best}
        </Value>
      </Result>
    </Panel>
  )
}

const TbPreis = () => {
  const [price, setPrice] = useState(240)
  const [size, setSize] = useState<"500" | "1000" | "2000" | "4000">("2000")
  const [tbw, setTbw] = useState(1200)
  const [daily, setDaily] = useState(40)
  return (
    <Panel
      title="Preis pro Terabyte und Haltbarkeit"
      note="TBW ist die Schreibmenge, bis zu der der Hersteller Garantie gibt. Übliche PCs schreiben 10 bis 50 GB am Tag."
    >
      <Pick
        label="Kapazität"
        value={size}
        onChange={setSize}
        options={[
          ["500", "500 GB"],
          ["1000", "1 TB"],
          ["2000", "2 TB"],
          ["4000", "4 TB"],
        ]}
      />
      <div className="mt-4">
        <Fields>
          <Range
            label="Preis"
            value={price}
            min={30}
            max={1000}
            step={5}
            show={`${price} €`}
            onChange={setPrice}
          />
          <Range
            label="TBW laut Datenblatt"
            value={tbw}
            min={100}
            max={3000}
            step={50}
            show={`${de(tbw)} TB`}
            onChange={setTbw}
          />
          <Range
            label="Geschrieben am Tag"
            value={daily}
            min={5}
            max={300}
            step={5}
            show={`${daily} GB`}
            onChange={setDaily}
          />
        </Fields>
      </div>
      <Result>
        <Value label="Pro Terabyte" strong>
          {de((price / Number(size)) * 1000)} €
        </Value>
        <Value label="TBW erreicht nach">
          {de((tbw * 1000) / daily / 365)} Jahren
        </Value>
      </Result>
    </Panel>
  )
}

const PIXELS = {
  fhd: [1920, 1080],
  wqhd: [2560, 1440],
  uwqhd: [3440, 1440],
  uhd: [3840, 2160],
} as const
type Screen = keyof typeof PIXELS
const SCREENS: [Screen, string][] = [
  ["fhd", "Full HD"],
  ["wqhd", "WQHD"],
  ["uwqhd", "UWQHD"],
  ["uhd", "4K"],
]

const Ppi = () => {
  const [screen, setScreen] = useState<Screen>("wqhd")
  const [inch, setInch] = useState(27)
  const [w, h] = PIXELS[screen]
  const ppi = Math.hypot(w, h) / inch
  return (
    <Panel
      title="Wie scharf ist dein Monitor?"
      note="Bei üblichem Sitzabstand von 60 bis 80 cm. Über etwa 110 ppi wird Schrift ohne Skalierung schnell klein."
    >
      <Pick
        label="Auflösung"
        value={screen}
        options={SCREENS}
        onChange={setScreen}
      />
      <div className="mt-4">
        <Range
          label="Diagonale"
          value={inch}
          min={21}
          max={49}
          show={`${inch} Zoll`}
          onChange={setInch}
        />
      </div>
      <Result>
        <Value label="Pixeldichte" strong>
          {de(ppi)} ppi
        </Value>
        <Value label="Eindruck">
          {ppi < 80
            ? "Grob"
            : ppi < 95
              ? "In Ordnung"
              : ppi < 125
                ? "Scharf"
                : "Sehr scharf"}
        </Value>
        <Value label="Pixel">{de((w * h) / 1e6, 1)} Mio.</Value>
      </Result>
    </Panel>
  )
}

/** Nutzbare Datenrate in Gbit/s, also nach Abzug der Leitungskodierung */
const CABLES: [name: string, rate: number][] = [
  ["HDMI 2.0", 14.4],
  ["DisplayPort 1.4", 25.9],
  ["HDMI 2.1", 42.6],
  ["DisplayPort 2.1 (UHBR20)", 77.4],
]
const Kabel = () => {
  const [screen, setScreen] = useState<Screen>("wqhd")
  const [hz, setHz] = useState<"60" | "120" | "144" | "165" | "240" | "360">(
    "165"
  )
  const [bits, setBits] = useState<"24" | "30">("30")
  const [w, h] = PIXELS[screen]
  // Rund 7 Prozent kommen für die Austastlücken dazu
  const need = (w * h * Number(hz) * Number(bits) * 1.07) / 1e9
  return (
    <Panel
      title="Schafft dein Kabel die Bildrate?"
      note="DSC ist eine Kompression, die man im Alltag nicht sieht. Grafikkarte, Monitor und Kabel müssen sie alle beherrschen. Werte gerundet."
    >
      <div className="flex flex-col gap-3">
        <Pick
          label="Auflösung"
          value={screen}
          options={SCREENS}
          onChange={setScreen}
        />
        <Pick
          label="Bildrate"
          value={hz}
          onChange={setHz}
          options={[
            ["60", "60 Hz"],
            ["120", "120 Hz"],
            ["144", "144 Hz"],
            ["165", "165 Hz"],
            ["240", "240 Hz"],
            ["360", "360 Hz"],
          ]}
        />
        <Pick
          label="Farbtiefe"
          value={bits}
          onChange={setBits}
          options={[
            ["24", "8 Bit"],
            ["30", "10 Bit (HDR)"],
          ]}
        />
      </div>
      <ul aria-live="polite" className="m-0 mt-5 list-none divide-y border-t">
        {CABLES.map(([name, rate]) => {
          const state =
            need <= rate
              ? ["Reicht", "text-success"]
              : name !== "HDMI 2.0" && need <= rate * 3
                ? ["Nur mit DSC", "text-copper-700 dark:text-copper-400"]
                : ["Reicht nicht", "text-error"]
          return (
            <li key={name} className="m-0 flex justify-between gap-4 py-3">
              <span>
                {name}
                <span className="block text-sm text-body-medium">
                  bis {de(rate, 1)} Gbit/s
                </span>
              </span>
              <span className={`shrink-0 font-bold ${state[1]}`}>
                {state[0]}
              </span>
            </li>
          )
        })}
      </ul>
      <p className="m-0 mt-3 text-sm">
        Nötig sind rund <strong>{de(need, 1)} Gbit/s</strong>.
      </p>
    </Panel>
  )
}

const Latenz = () => {
  const [rate, setRate] = useState(6000)
  const [cl, setCl] = useState(30)
  return (
    <Panel
      title="Echte Latenz ausrechnen"
      note="CL zählt Takte, nicht Zeit. Erst mit dem Takt zusammen wird eine Wartezeit daraus."
    >
      <Fields>
        <Range
          label="Datenrate"
          value={rate}
          min={2400}
          max={8400}
          step={200}
          show={`${de(rate)} MT/s`}
          onChange={setRate}
        />
        <Range
          label="CL"
          value={cl}
          min={14}
          max={46}
          step={2}
          show={`CL${cl}`}
          onChange={setCl}
        />
      </Fields>
      <Result>
        <Value label="Wartezeit" strong>
          {de((cl * 2000) / rate, 1)} ns
        </Value>
        <Value label="Bandbreite, zwei Kanäle">
          {de((rate * 16) / 1000)} GB/s
        </Value>
      </Result>
    </Panel>
  )
}

const KINDS = {
  strom: Strom,
  netzteil: Netzteil,
  "fps-euro": FpsEuro,
  "tb-preis": TbPreis,
  ppi: Ppi,
  kabel: Kabel,
  latenz: Latenz,
}

/** Rechner im Artikel: `<Calc kind="strom" />` */
const Calc = ({ kind }: { kind: keyof typeof KINDS }) => {
  const Kind = KINDS[kind]
  if (!Kind) throw new Error(`Unbekannter Rechner: ${kind}`)
  return <Kind />
}

export default Calc

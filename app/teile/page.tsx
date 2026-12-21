import PageHero from "@/components/Hero/PageHero"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import InlineLink from "@/components/ui/Link"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema } from "@/lib/utils/schema"

import {
  BOARDS,
  CPUS,
  DATENSTAND,
  DATENSTAND_TEXT,
  GEHAEUSE,
  GPU_CHIPS,
  GRAFIKKARTEN,
  KUEHLER,
  NETZTEILE,
  RAM_KITS,
  shortName,
  SSDS,
} from "@/data/teile"

const META = {
  path: "/teile/",
  title: "Teiledatenbank",
  description: `Grafikchips, Grafikkarten mit Herstellermaßen und Gehäuse mit ihren Grenzen, jede Zeile mit Quelle. Stand ${DATENSTAND_TEXT}.`,
}

export const metadata = getMetadata(META)

const th = "px-3 py-2 text-start text-xs font-bold uppercase tracking-wide"
const td = "px-3 py-2 align-top"
const num = `${td} text-end tabular-nums`

const Quelle = ({ href }: { href: string }) => (
  <a href={href} target="_blank" rel="noreferrer" className="underline">
    Quelle
  </a>
)

const Table = ({
  caption,
  head,
  children,
}: {
  caption: string
  head: string[]
  children: React.ReactNode
}) => (
  <div
    className="overflow-x-auto rounded-2xl border"
    tabIndex={0}
    role="region"
    aria-label={caption}
  >
    <table className="w-full min-w-[40rem] border-collapse text-sm">
      <caption className="sr-only">{caption}</caption>
      <thead className="bg-background-highlight">
        <tr>
          {head.map((cell) => (
            <th key={cell} scope="col" className={th}>
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  </div>
)

const Page = () => (
  <MainArticle>
    <JsonLd data={pageSchema({ ...META, type: "CollectionPage" })} />
    <PageHero
      breadcrumbs={{ path: "/teile/" }}
      title="Teiledatenbank"
      description={`Echte Teile mit den Werten der Hersteller. Planer und 3D-Sandkasten rechnen damit. Datenstand ${DATENSTAND}, jede Zeile verlinkt ihre Quelle.`}
      variant="no-divider"
      className="[&>div]:pb-0!"
    />
    <div className="space-y-14 px-page py-page lg:max-w-7xl">
      <p className="max-w-3xl text-body-medium">
        Maße stehen so da, wie der Hersteller sie angibt. Achte bei Gehäusen auf
        Einschränkungen, etwa weniger Platz mit Radiator vorn. Ausprobieren geht
        im <InlineLink href="/planer/">PC-Planer</InlineLink> und im{" "}
        <InlineLink href="/3d-pc/">3D-Sandkasten</InlineLink>. Die Datenbank
        wächst: neue Teile kommen mit dem nächsten Datenstand dazu.
      </p>

      <nav aria-label="Kategorien" className="flex flex-wrap gap-2">
        {[
          ["grafikkarten", "Grafikkarten", GRAFIKKARTEN.length],
          ["gehaeuse", "Gehäuse", GEHAEUSE.length],
          ["kuehler", "Kühler", KUEHLER.length],
          ["netzteile", "Netzteile", NETZTEILE.length],
          ["prozessoren", "Prozessoren", CPUS.length],
          ["mainboards", "Mainboards", BOARDS.length],
          ["ram", "Arbeitsspeicher", RAM_KITS.length],
          ["ssds", "SSDs", SSDS.length],
          ["chips", "Grafikchips", GPU_CHIPS.length],
        ]
          .filter(([, , count]) => count)
          .map(([id, label, count]) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-full border px-3 py-1.5 text-sm font-bold no-underline hover:border-primary"
            >
              {label} <span className="text-body-medium">{count}</span>
            </a>
          ))}
      </nav>

      <section className="space-y-4">
        <h2 className="text-2xl font-black" id="grafikkarten">
          Grafikkarten ({GRAFIKKARTEN.length})
        </h2>
        <Table
          caption="Grafikkarten mit Herstellermaßen"
          head={[
            "Chip",
            "Modell",
            "Länge mm",
            "Höhe mm",
            "Dicke mm",
            "Slots",
            "Watt",
            "Stecker",
            "Quelle",
          ]}
        >
          {GPU_CHIPS.flatMap((chip) =>
            GRAFIKKARTEN.filter((card) => card.chip === chip.id)
              .sort((a, b) => a.length - b.length)
              .map((card) => (
                <tr key={card.id} className="border-t" id={card.id}>
                  <td className={td}>{chip.name.replace("GeForce ", "")}</td>
                  <td className={td}>
                    {card.brand} {shortName(card)}
                  </td>
                  <td className={num}>{card.length}</td>
                  <td className={num}>{card.height}</td>
                  <td className={num}>{card.thickness ?? ""}</td>
                  <td className={num}>{card.slots.toLocaleString("de-DE")}</td>
                  <td className={num}>{card.watt ?? chip.watt}</td>
                  <td className={td}>
                    {card.plug === "12v-2x6"
                      ? "12V-2x6"
                      : (card.plug?.replace("x8", "x 8-Pin") ?? "")}
                  </td>
                  <td className={td}>
                    <Quelle href={card.src} />
                  </td>
                </tr>
              ))
          )}
        </Table>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-black" id="gehaeuse">
          Gehäuse ({GEHAEUSE.length})
        </h2>
        <Table
          caption="Gehäuse mit Grenzen laut Hersteller"
          head={[
            "Modell",
            "Boards",
            "Grafikkarte bis mm",
            "Kühler bis mm",
            "Netzteil bis mm",
            "Außenmaße mm",
            "Quelle",
          ]}
        >
          {GEHAEUSE.map((item) => (
            <tr key={item.id} className="border-t" id={item.id}>
              <td className={td}>
                {item.brand} {item.name}
              </td>
              <td className={td}>
                {item.boards
                  .map((board) =>
                    board === "eatx"
                      ? "E-ATX"
                      : board === "matx"
                        ? "mATX"
                        : board.toUpperCase()
                  )
                  .join(", ")}
              </td>
              <td className={num}>
                {item.gpuMax}
                {item.gpuHinweis && (
                  <span className="block text-xs text-body-medium">
                    {item.gpuHinweis}
                  </span>
                )}
              </td>
              <td className={num}>{item.coolerMax}</td>
              <td className={num}>{item.psuMax ?? ""}</td>
              <td className={num}>
                {item.size
                  ? `${item.size.l} x ${item.size.w} x ${item.size.h}`
                  : ""}
              </td>
              <td className={td}>
                <Quelle href={item.src} />
              </td>
            </tr>
          ))}
        </Table>
      </section>

      {KUEHLER.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-black" id="kuehler">
            CPU-Kühler ({KUEHLER.length})
          </h2>
          <Table
            caption="CPU-Kühler mit Maßen laut Hersteller"
            head={[
              "Modell",
              "Art",
              "Höhe mm",
              "Radiator mm",
              "RAM-Freiraum mm",
              "Sockel",
              "Quelle",
            ]}
          >
            {KUEHLER.map((item) => (
              <tr key={item.id} className="border-t" id={item.id}>
                <td className={td}>
                  {item.brand} {item.name}
                </td>
                <td className={td}>
                  {item.typ === "aio" ? "Wasser (AIO)" : "Luft"}
                </td>
                <td className={num}>{item.height ?? ""}</td>
                <td className={num}>{item.radiator ?? ""}</td>
                <td className={num}>{item.ramFrei ?? ""}</td>
                <td className={td}>{item.sockets?.join(", ")}</td>
                <td className={td}>
                  <Quelle href={item.src} />
                </td>
              </tr>
            ))}
          </Table>
        </section>
      )}

      {NETZTEILE.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-black" id="netzteile">
            Netzteile ({NETZTEILE.length})
          </h2>
          <Table
            caption="Netzteile mit Maßen und Anschlüssen laut Hersteller"
            head={[
              "Modell",
              "Watt",
              "Format",
              "Tiefe mm",
              "12V-2x6",
              "PCIe 8-Pin",
              "Effizienz",
              "Quelle",
            ]}
          >
            {[...NETZTEILE]
              .sort((a, b) => a.watt - b.watt)
              .map((item) => (
                <tr key={item.id} className="border-t" id={item.id}>
                  <td className={td}>
                    {item.brand} {item.name}
                  </td>
                  <td className={num}>{item.watt}</td>
                  <td className={td}>{item.form ?? ""}</td>
                  <td className={num}>{item.length ?? ""}</td>
                  <td className={num}>{item.pin12v2x6 ?? ""}</td>
                  <td className={num}>{item.pcie8 ?? ""}</td>
                  <td className={td}>{item.effizienz ?? ""}</td>
                  <td className={td}>
                    <Quelle href={item.src} />
                  </td>
                </tr>
              ))}
          </Table>
        </section>
      )}

      {CPUS.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-black" id="prozessoren">
            Prozessoren ({CPUS.length})
          </h2>
          <Table
            caption="Desktop-Prozessoren laut AMD und Intel"
            head={[
              "Modell",
              "Sockel",
              "Kerne",
              "Threads",
              "Boost GHz",
              "TDP W",
              "Max. W",
              "Grafik",
              "Quelle",
            ]}
          >
            {CPUS.map((item) => (
              <tr key={item.id} className="border-t" id={item.id}>
                <td className={td}>{item.name}</td>
                <td className={td}>{item.sockel}</td>
                <td className={num}>
                  {item.kerne ?? ""}
                  {item.pKerne
                    ? ` (${item.pKerne}P + ${item.eKerne ?? 0}E)`
                    : ""}
                </td>
                <td className={num}>{item.threads ?? ""}</td>
                <td className={num}>
                  {item.boostGhz?.toLocaleString("de-DE") ?? ""}
                </td>
                <td className={num}>{item.tdp ?? ""}</td>
                <td className={num}>{item.maxWatt ?? ""}</td>
                <td className={td}>{item.grafik ?? "keine"}</td>
                <td className={td}>
                  <Quelle href={item.src} />
                </td>
              </tr>
            ))}
          </Table>
        </section>
      )}

      {BOARDS.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-black" id="mainboards">
            Mainboards ({BOARDS.length})
          </h2>
          <Table
            caption="Mainboards laut Hersteller"
            head={[
              "Modell",
              "Sockel",
              "Chipsatz",
              "Format",
              "RAM",
              "Slots",
              "M.2",
              "SATA",
              "WLAN",
              "Quelle",
            ]}
          >
            {BOARDS.map((item) => (
              <tr key={item.id} className="border-t" id={item.id}>
                <td className={td}>
                  {item.brand} {item.name}
                </td>
                <td className={td}>{item.sockel}</td>
                <td className={td}>{item.chipsatz ?? ""}</td>
                <td className={td}>
                  {item.format === "matx"
                    ? "mATX"
                    : item.format === "eatx"
                      ? "E-ATX"
                      : (item.format?.toUpperCase() ?? "")}
                </td>
                <td className={td}>{item.speicher ?? ""}</td>
                <td className={num}>{item.ramSlots ?? ""}</td>
                <td className={num}>{item.m2 ?? ""}</td>
                <td className={num}>{item.sata ?? ""}</td>
                <td className={td}>{item.wlan ? "ja" : ""}</td>
                <td className={td}>
                  <Quelle href={item.src} />
                </td>
              </tr>
            ))}
          </Table>
        </section>
      )}

      {RAM_KITS.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-black" id="ram">
            Arbeitsspeicher ({RAM_KITS.length})
          </h2>
          <Table
            caption="RAM-Kits laut Hersteller"
            head={[
              "Kit",
              "Typ",
              "GB",
              "MT/s",
              "CL",
              "Höhe mm",
              "RGB",
              "Quelle",
            ]}
          >
            {RAM_KITS.map((item) => (
              <tr key={item.id} className="border-t" id={item.id}>
                <td className={td}>
                  {item.brand} {item.name}
                </td>
                <td className={td}>{item.typ}</td>
                <td className={num}>
                  {item.kitGb ?? ""}
                  {item.riegel && item.kitGb
                    ? ` (${item.riegel}x${item.kitGb / item.riegel})`
                    : ""}
                </td>
                <td className={num}>{item.mts ?? ""}</td>
                <td className={num}>{item.cl ?? ""}</td>
                <td className={num}>{item.height ?? ""}</td>
                <td className={td}>{item.rgb ? "ja" : ""}</td>
                <td className={td}>
                  <Quelle href={item.src} />
                </td>
              </tr>
            ))}
          </Table>
        </section>
      )}

      {SSDS.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-black" id="ssds">
            SSDs ({SSDS.length})
          </h2>
          <Table
            caption="SSDs laut Hersteller"
            head={[
              "Modell",
              "GB",
              "Bauform",
              "Anschluss",
              "Lesen MB/s",
              "Schreiben MB/s",
              "TBW",
              "Quelle",
            ]}
          >
            {SSDS.map((item) => (
              <tr key={item.id} className="border-t" id={item.id}>
                <td className={td}>
                  {item.brand} {item.name}
                </td>
                <td className={num}>{item.gb ?? ""}</td>
                <td className={td}>{item.form ?? ""}</td>
                <td className={td}>{item.anschluss ?? ""}</td>
                <td className={num}>
                  {item.lesen?.toLocaleString("de-DE") ?? ""}
                </td>
                <td className={num}>
                  {item.schreiben?.toLocaleString("de-DE") ?? ""}
                </td>
                <td className={num}>{item.tbw ?? ""}</td>
                <td className={td}>
                  <Quelle href={item.src} />
                </td>
              </tr>
            ))}
          </Table>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="text-2xl font-black" id="chips">
          Grafikchips ({GPU_CHIPS.length})
        </h2>
        <Table
          caption="Grafikchips mit Herstellerangaben"
          head={[
            "Chip",
            "Shader",
            "Boost GHz",
            "Speicher",
            "Bus",
            "Watt",
            "Netzteil",
            "Stecker",
            "Quelle",
          ]}
        >
          {GPU_CHIPS.map((chip) => (
            <tr key={chip.id} className="border-t" id={chip.id}>
              <td className={td}>{chip.name}</td>
              <td className={num}>{chip.shader?.toLocaleString("de-DE")}</td>
              <td className={num}>{chip.boostGhz?.toLocaleString("de-DE")}</td>
              <td className={td}>
                {chip.vramGb} GB {chip.vramTyp}
              </td>
              <td className={num}>{chip.busBit} Bit</td>
              <td className={num}>{chip.watt}</td>
              <td className={num}>{chip.netzteil}</td>
              <td className={td}>{chip.stecker}</td>
              <td className={td}>
                <Quelle href={chip.src} />
              </td>
            </tr>
          ))}
        </Table>
      </section>
    </div>
  </MainArticle>
)

export default Page
